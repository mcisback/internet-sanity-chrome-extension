const toggle = document.getElementById("protection-toggle");
const status = document.getElementById("status");
const count = document.getElementById("blocked-count");
const hint = document.getElementById("hint");

function render(enabled) {
  toggle.checked = enabled;
  status.textContent = enabled ? "Protection is active" : "Protection is paused";
  hint.textContent = enabled
    ? "Browse without AI-generated distractions."
    : "AI websites and Overviews are currently allowed.";
  document.body.classList.toggle("paused", !enabled);
}

chrome.storage.local
  .get({ protectionEnabled: true, blockedCount: 0 })
  .then(({ protectionEnabled, blockedCount }) => {
    render(protectionEnabled);
    count.textContent = blockedCount.toLocaleString();
  });

toggle.addEventListener("change", async () => {
  const protectionEnabled = toggle.checked;
  render(protectionEnabled);
  await chrome.storage.local.set({ protectionEnabled });
});
