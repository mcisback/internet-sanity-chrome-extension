const count = document.getElementById("blocked-count");

chrome.runtime
  .sendMessage({ type: "AI_BAN_BLOCKED" })
  .then(({ blockedCount }) => {
    count.textContent = blockedCount.toLocaleString();
  });

document.getElementById("back").addEventListener("click", () => {
  if (history.length > 1) {
    history.back();
  } else {
    location.href = "about:blank";
  }
});

document.getElementById("pause").addEventListener("click", async () => {
  await chrome.storage.local.set({ protectionEnabled: false });
  location.reload();
});
