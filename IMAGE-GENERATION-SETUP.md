# ZENX AI — Image generation setup

The first image engine uses Cloudflare Workers AI with the hosted FLUX.1 schnell model. The API key is not placed in browser code: the Worker uses its Cloudflare AI binding.

## What's implemented

- `POST /api/generate` accepts a prompt and quality.
- The Worker validates prompt length and input.
- Standard / High / Ultra select 4 / 6 / 8 inference steps.
- The Worker returns a JPEG data URL for the website preview.
- A per-IP rate limiter is configured for 5 requests per 60 seconds. Cloudflare documents that this limiter is approximate and local to each Cloudflare location.
- The frontend only calls the Worker after its URL is configured.

## Deploy from the Cloudflare dashboard (phone-friendly)

1. Sign in to your Cloudflare account.
2. Open **Workers & Pages** and create a Worker named `zenx-ai-image-api`.
3. Open its **Edit code** screen.
4. Replace the starter code with the full contents of `worker/index.js` from this repository.
5. In the Worker's settings, add the **Workers AI** binding named `AI` (binding type AI, variable name `AI`).
6. Add the rate-limiting binding named `LIMITER`, using namespace ID `1001`, limit `5`, period `60`. If the dashboard does not offer this binding, deploy with Wrangler using this repository's `wrangler.jsonc`.
7. Set the variable `ALLOWED_ORIGIN` to `*` for the first smoke test. After the site is published, change it to the exact website origin (for example, the GitHub Pages origin) and redeploy.
8. Deploy the Worker and copy its `workers.dev` URL.

## Connect the website

Open `app.js` and replace:

```js
const IMAGE_API_URL = "https://YOUR-WORKER-NAME.YOUR-SUBDOMAIN.workers.dev";
```

with the actual Worker URL. Commit the change. Open the website, choose **Image**, enter a prompt, and press **Generate**.

## Important

- Cloudflare Workers AI usage is subject to account availability, current pricing, and usage limits. Check the Cloudflare dashboard before repeated testing.
- The 5-per-minute rate limit is a basic abuse guard, not a strict global quota.
- This first milestone does not yet deduct the planned 200 user credits because account authentication and the database ledger are not connected.
- Do not add Cloudflare API tokens or secrets to `app.js`, HTML, or any public GitHub file.
- The first FLUX.1 schnell integration generates a square image. Aspect-ratio controls will be wired to a model that supports explicit dimensions in a later improvement.
