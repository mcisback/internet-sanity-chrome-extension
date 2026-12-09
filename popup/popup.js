const toggle = document.getElementById("protection-toggle");
const overviewToggle = document.getElementById("overview-toggle");
const status = document.getElementById("status");
const overviewStatus = document.getElementById("overview-status");
const count = document.getElementById("blocked-count");
const hint = document.getElementById("hint");

function render(enabled) {
  toggle.checked = enabled;
  status.textContent = enabled
    ? "Website blocking is active"
    : "Website blocking is paused";
  document.body.classList.toggle("paused", !enabled);
}

function renderOverview(enabled) {
  overviewToggle.checked = enabled;
  overviewStatus.textContent = enabled
    ? "Hidden from search results"
    : "Shown in search results";
}

chrome.storage.local
  .get([
    "siteBlockingEnabled",
    "protectionEnabled",
    "aiOverviewEnabled",
    "blockedCount"
  ])
  .then((settings) => {
    const siteBlockingEnabled =
      settings.siteBlockingEnabled ?? settings.protectionEnabled ?? true;
    const aiOverviewEnabled = settings.aiOverviewEnabled ?? true;

    render(siteBlockingEnabled);
    renderOverview(aiOverviewEnabled);
    count.textContent = (settings.blockedCount ?? 0).toLocaleString();
  });

toggle.addEventListener("change", async () => {
  const siteBlockingEnabled = toggle.checked;
  render(siteBlockingEnabled);
  await chrome.storage.local.set({ siteBlockingEnabled });
});

overviewToggle.addEventListener("change", async () => {
  const aiOverviewEnabled = overviewToggle.checked;
  renderOverview(aiOverviewEnabled);
  await chrome.storage.local.set({ aiOverviewEnabled });
});
