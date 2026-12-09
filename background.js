chrome.runtime.onInstalled.addListener(async ({ reason }) => {
  if (reason === "install") {
    await chrome.storage.local.set({
      protectionEnabled: true,
      blockedCount: 0
    });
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
