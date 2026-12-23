const IMAGE_API_URL = "https://YOUR-WORKER-NAME.YOUR-SUBDOMAIN.workers.dev";
const tabs = document.querySelectorAll(".tab");
const durationControl = document.getElementById("durationControl");
const costNote = document.getElementById("costNote");
const promptInput = document.getElementById("prompt");
const notice = document.getElementById("notice");
let mode = "image";
tabs.forEach(tab => tab.addEventListener("click", () => {
  tabs.forEach(item => item.classList.remove("active"));
  tab.classList.add("active");
  mode = tab.dataset.mode;
  durationControl.hidden = mode === "image";
  costNote.innerHTML = mode === "video" ? "Estimated cost: <b>200 credits</b>" : "Estimated cost: <b>Provider pricing pending</b>";
  promptInput.placeholder = mode === "video"
    ? "A cinematic shot of a futuristic purple city at night, glowing lights, slow camera movement..."
    : "A detailed fantasy landscape with glowing purple flowers under a starry sky...";
  notice.textContent = "Image generation is ready to connect. Configure the Cloudflare Worker URL to create images.";
}));
const generateBtn = document.getElementById("generateBtn");
const imageResult = document.getElementById("imageResult");
const generatedImage = document.getElementById("generatedImage");
const downloadImage = document.getElementById("downloadImage");

generateBtn.addEventListener("click", async () => {
  const prompt = promptInput.value.trim();
  if (!prompt) {
    notice.textContent = "Please describe your idea first.";
    promptInput.focus();
    return;
  }
  if (mode !== "image") {
    notice.textContent = "Video generation is planned for a later development phase. Image generation is the first live feature.";
    return;
  }
  if (IMAGE_API_URL.includes("YOUR-WORKER-NAME")) {
    notice.textContent = "Backend is ready in the repository. Add your deployed Cloudflare Worker URL in app.js to activate image generation.";
    return;
  }

  generateBtn.disabled = true;
  generateBtn.textContent = "Generating image...";
  notice.textContent = "ZENX AI is creating your image. This can take a little while.";
  imageResult.hidden = true;

  try {
    const response = await fetch(IMAGE_API_URL + "/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt, quality: document.getElementById("quality").value })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Image generation failed.");
    generatedImage.src = data.image;
    downloadImage.href = data.image;
    imageResult.hidden = false;
    document.getElementById("imageMeta").textContent = "FLUX.1 schnell · " + data.steps + " steps";
    notice.textContent = "Your image is ready!";
  } catch (error) {
    notice.textContent = error.message || "Could not reach the image server. Check the Worker URL and try again.";
  } finally {
    generateBtn.disabled = false;
    generateBtn.innerHTML = "✦ &nbsp; Generate <span>→</span>";
  }
});
document.getElementById("loginBtn").addEventListener("click", () => {
  notice.textContent = "Sign-in is not connected yet. Authentication will be added in the next build phase.";
  document.getElementById("studio").scrollIntoView({behavior:"smooth"});
});