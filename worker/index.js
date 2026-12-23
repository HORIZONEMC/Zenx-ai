const MODEL = "@cf/black-forest-labs/flux-1-schnell";
const MAX_PROMPT_LENGTH = 1800;

function corsHeaders(origin) {
  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Vary": "Origin"
  };
}

function json(data, status, origin) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...corsHeaders(origin), "Content-Type": "application/json; charset=utf-8" }
  });
}

export default {
  async fetch(request, env) {
    const configuredOrigin = env.ALLOWED_ORIGIN || "*";
    const requestOrigin = request.headers.get("Origin") || "";
    const origin = configuredOrigin === "*" ? "*" : configuredOrigin;

    if (configuredOrigin !== "*" && requestOrigin !== configuredOrigin) {
      return json({ error: "This website is not allowed to use the image API." }, 403, configuredOrigin);
    }

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders(origin) });
    }

    const url = new URL(request.url);
    if (url.pathname !== "/api/generate" || request.method !== "POST") {
      return json({ error: "Route not found." }, 404, origin);
    }

    // Per-IP request cap. Configure the Cloudflare Rate Limiting binding in wrangler.toml.
    const ip = request.headers.get("CF-Connecting-IP") || "unknown";
    if (env.LIMITER) {
      const { success } = await env.LIMITER.limit({ key: ip });
      if (!success) return json({ error: "Too many requests. Please wait one minute and try again." }, 429, origin);
    }

    let body;
    try {
      body = await request.json();
    } catch {
      return json({ error: "Please send a valid JSON request." }, 400, origin);
    }

    const prompt = typeof body.prompt === "string" ? body.prompt.trim() : "";
    const quality = body.quality;
    const steps = quality === "High" ? 6 : quality === "Ultra" ? 8 : 4;

    if (!prompt) return json({ error: "Enter an image description first." }, 400, origin);
    if (prompt.length > MAX_PROMPT_LENGTH) {
      return json({ error: `Prompt must be ${MAX_PROMPT_LENGTH} characters or fewer.` }, 400, origin);
    }

    try {
      const result = await env.AI.run(MODEL, { prompt, steps });
      if (!result || !result.image) {
        return json({ error: "The image provider returned an empty result. Please try again." }, 502, origin);
      }

      return json({
        image: `data:image/jpeg;base64,${result.image}`,
        model: MODEL,
        steps
      }, 200, origin);
    } catch (error) {
      console.error("ZENX image generation failed:", error);
      return json({ error: "Image generation failed. Check your Cloudflare AI setup and try again." }, 502, origin);
    }
  }
};
