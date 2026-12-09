const toggle = document.getElementById("protection-toggle");
const overviewToggle = document.getElementById("overview-toggle");
const instagramToggle = document.getElementById("instagram-toggle");
const youtubeShortsToggle = document.getElementById("youtube-shorts-toggle");
const tiktokToggle = document.getElementById("tiktok-toggle");
const pornToggle = document.getElementById("porn-toggle");
const status = document.getElementById("status");
const overviewStatus = document.getElementById("overview-status");
const instagramStatus = document.getElementById("instagram-status");
const youtubeShortsStatus = document.getElementById("youtube-shorts-status");
const tiktokStatus = document.getElementById("tiktok-status");
const pornStatus = document.getElementById("porn-status");
const count = document.getElementById("blocked-count");

function render(enabled) {
  toggle.checked = enabled;
  status.textContent = enabled
    ? "AI website blocking is active"
    : "AI website blocking is paused";
  document.body.classList.toggle("paused", !enabled);
}

function renderOverview(enabled) {
  overviewToggle.checked = enabled;
  overviewStatus.textContent = enabled
    ? "Hidden from search results"
    : "Shown in search results";
}

function renderSite(toggleElement, statusElement, enabled) {
  toggleElement.checked = enabled;
  statusElement.textContent = enabled ? "Blocked" : "Allowed";
}

chrome.storage.local
  .get([
    "siteBlockingEnabled",
    "protectionEnabled",
    "aiOverviewEnabled",
    "instagramBlockingEnabled",
    "youtubeShortsBlockingEnabled",
    "tiktokBlockingEnabled",
    "pornBlockingEnabled",
    "blockedCount"
  ])
  .then((settings) => {
    const siteBlockingEnabled =
      settings.siteBlockingEnabled ?? settings.protectionEnabled ?? true;
    const aiOverviewEnabled = settings.aiOverviewEnabled ?? true;
    const instagramBlockingEnabled =
      settings.instagramBlockingEnabled ?? true;
    const youtubeShortsBlockingEnabled =
      settings.youtubeShortsBlockingEnabled ?? true;
    const tiktokBlockingEnabled = settings.tiktokBlockingEnabled ?? true;
    const pornBlockingEnabled = settings.pornBlockingEnabled ?? true;

    render(siteBlockingEnabled);
    renderOverview(aiOverviewEnabled);
    renderSite(
      instagramToggle,
      instagramStatus,
      instagramBlockingEnabled
    );
    renderSite(
      youtubeShortsToggle,
      youtubeShortsStatus,
      youtubeShortsBlockingEnabled
    );
    renderSite(tiktokToggle, tiktokStatus, tiktokBlockingEnabled);
    renderSite(pornToggle, pornStatus, pornBlockingEnabled);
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

instagramToggle.addEventListener("change", async () => {
  const instagramBlockingEnabled = instagramToggle.checked;
  renderSite(instagramToggle, instagramStatus, instagramBlockingEnabled);
  await chrome.storage.local.set({ instagramBlockingEnabled });
});

youtubeShortsToggle.addEventListener("change", async () => {
  const youtubeShortsBlockingEnabled = youtubeShortsToggle.checked;
  renderSite(
    youtubeShortsToggle,
    youtubeShortsStatus,
    youtubeShortsBlockingEnabled
  );
  await chrome.storage.local.set({ youtubeShortsBlockingEnabled });
});

tiktokToggle.addEventListener("change", async () => {
  const tiktokBlockingEnabled = tiktokToggle.checked;
  renderSite(tiktokToggle, tiktokStatus, tiktokBlockingEnabled);
  await chrome.storage.local.set({ tiktokBlockingEnabled });
});

pornToggle.addEventListener("change", async () => {
  const pornBlockingEnabled = pornToggle.checked;
  renderSite(pornToggle, pornStatus, pornBlockingEnabled);
  await chrome.storage.local.set({ pornBlockingEnabled });
});
