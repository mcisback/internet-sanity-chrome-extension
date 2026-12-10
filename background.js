chrome.runtime.onInstalled.addListener(async ({ reason }) => {
  if (reason === "install") {
    await chrome.storage.local.set({
      extensionEnabled: true,
      siteBlockingEnabled: true,
      aiOverviewEnabled: true,
      instagramBlockingEnabled: true,
      youtubeShortsBlockingEnabled: true,
      tiktokBlockingEnabled: true,
      pornBlockingEnabled: true,
      blockedCount: 0
    });
    return;
  }

  const settings = await chrome.storage.local.get([
    "extensionEnabled",
    "siteBlockingEnabled",
    "protectionEnabled",
    "aiOverviewEnabled",
    "instagramBlockingEnabled",
    "youtubeShortsBlockingEnabled",
    "tiktokBlockingEnabled",
    "pornBlockingEnabled"
  ]);

  const updates = {};
  if (settings.extensionEnabled === undefined) {
    updates.extensionEnabled = true;
  }
  if (settings.siteBlockingEnabled === undefined) {
    updates.siteBlockingEnabled = settings.protectionEnabled ?? true;
  }
  if (settings.aiOverviewEnabled === undefined) {
    updates.aiOverviewEnabled = true;
  }
  if (settings.instagramBlockingEnabled === undefined) {
    updates.instagramBlockingEnabled = true;
  }
  if (settings.youtubeShortsBlockingEnabled === undefined) {
    updates.youtubeShortsBlockingEnabled = true;
  }
  if (settings.tiktokBlockingEnabled === undefined) {
    updates.tiktokBlockingEnabled = true;
  }
  if (settings.pornBlockingEnabled === undefined) {
    updates.pornBlockingEnabled = true;
  }

  if (Object.keys(updates).length > 0) {
    await chrome.storage.local.set(updates);
  }
});

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message.type === "AI_BAN_BLOCKED") {
    chrome.storage.local.get({ blockedCount: 0 }).then(({ blockedCount }) => {
      const nextCount = blockedCount + 1;
      chrome.storage.local
        .set({ blockedCount: nextCount })
        .then(() => sendResponse({ blockedCount: nextCount }));
    });
    return true;
  }
});

chrome.tabs.onActivated.addListener(({ tabId }) => {
  chrome.tabs
    .sendMessage(tabId, { type: "AI_BAN_CHECK_PAGE" })
    .catch(() => {
      // Chrome internal pages and tabs loaded before installation have no
      // content script to receive the message.
    });
});
