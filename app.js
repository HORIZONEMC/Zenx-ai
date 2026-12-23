const tabs = document.querySelectorAll(".tab");
const durationControl = document.getElementById("durationControl");
const costNote = document.getElementById("costNote");
const promptInput = document.getElementById("prompt");
const notice = document.getElementById("notice");
let mode = "video";
tabs.forEach(tab => tab.addEventListener("click", () => {
  tabs.forEach(item => item.classList.remove("active"));
  tab.classList.add("active");
  mode = tab.dataset.mode;
  durationControl.hidden = mode === "image";
  costNote.innerHTML = mode === "video" ? "Estimated cost: <b>200 credits</b>" : "Estimated cost: <b>Provider pricing pending</b>";
  promptInput.placeholder = mode === "video"
    ? "A cinematic shot of a futuristic purple city at night, glowing lights, slow camera movement..."
    : "A detailed fantasy landscape with glowing purple flowers under a starry sky...";
  notice.textContent = "Preview only — connect a generation provider to create real media.";
}));
document.getElementById("generateBtn").addEventListener("click", () => {
  if (!promptInput.value.trim()) {
    notice.textContent = "Please describe your idea first.";
    promptInput.focus();
    return;
  }
  notice.textContent = "Your prompt is ready. Real generation will be enabled after secure provider and credit integration.";
});
document.getElementById("loginBtn").addEventListener("click", () => {
  notice.textContent = "Sign-in is not connected yet. Authentication will be added in the next build phase.";
  document.getElementById("studio").scrollIntoView({behavior:"smooth"});
});