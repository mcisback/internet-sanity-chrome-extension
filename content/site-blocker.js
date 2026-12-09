const BLOCKED_DOMAINS = [
  "chatgpt.com",
  "openai.com",
  "claude.ai",
  "anthropic.com",
  "deepseek.com",
  "perplexity.ai",
  "poe.com",
  "grok.com",
  "x.ai",
  "meta.ai",
  "character.ai",
  "gemini.google.com",
  "copilot.microsoft.com",
  "chat.mistral.ai",
  "chat.qwen.ai",
  "chat.huggingface.co"
];

let blockingStarted = false;

function isBlockedHostname(hostname) {
  return BLOCKED_DOMAINS.some(
    (domain) => hostname === domain || hostname.endsWith(`.${domain}`)
  );
}

async function getBody() {
  if (document.body) return document.body;

  return new Promise((resolve) => {
    const observer = new MutationObserver(() => {
      if (document.body) {
        observer.disconnect();
        resolve(document.body);
      }
    });

    observer.observe(document.documentElement, {
      childList: true,
      subtree: true
    });
  });
}

function replaceHead() {
  const charset = document.createElement("meta");
  charset.setAttribute("charset", "UTF-8");
  charset.setAttribute("data-ai-ban-owned", "true");

  const viewport = document.createElement("meta");
  viewport.name = "viewport";
  viewport.content = "width=device-width, initial-scale=1";
  viewport.setAttribute("data-ai-ban-owned", "true");

  const title = document.createElement("title");
  title.textContent = "AI site blocked — Internet Sanity";
  title.setAttribute("data-ai-ban-owned", "true");

  document.head.replaceChildren(charset, viewport, title);

  try {
    document.adoptedStyleSheets = [];
  } catch {
    // Some pages expose adoptedStyleSheets as read-only.
  }

  const headObserver = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      for (const node of mutation.addedNodes) {
        if (
          node.nodeType === Node.ELEMENT_NODE &&
          !node.hasAttribute("data-ai-ban-owned")
        ) {
          node.remove();
        }
      }
    }
  });

  headObserver.observe(document.head, { childList: true });
}

async function renderBlockedPage() {
  window.stop();

  const htmlResponse = await fetch(
    chrome.runtime.getURL("blocked/blocked.html")
  );
  const html = await htmlResponse.text();

  const template = new DOMParser().parseFromString(html, "text/html");
  template.querySelectorAll("script").forEach((script) => script.remove());

  for (const attribute of [...document.documentElement.attributes]) {
    document.documentElement.removeAttribute(attribute.name);
  }
  document.documentElement.lang = "en";
  replaceHead();

  const body = await getBody();
  for (const attribute of [...body.attributes]) {
    body.removeAttribute(attribute.name);
  }
  body.replaceChildren(...template.body.childNodes);
  body.setAttribute("data-ai-ban-page", "true");

  const count = document.getElementById("blocked-count");
  chrome.runtime
    .sendMessage({ type: "AI_BAN_BLOCKED" })
    .then(({ blockedCount }) => {
      if (count) {
        count.textContent = blockedCount.toLocaleString();
      }
    });

  const backButton = document.getElementById("back");
  if (backButton) {
    backButton.addEventListener("click", () => {
      if (history.length > 1) {
        history.back();
      } else {
        location.href = "about:blank";
      }
    });
  }
}

async function checkCurrentPage() {
  if (
    blockingStarted ||
    document.body?.hasAttribute("data-ai-ban-page") ||
    !isBlockedHostname(location.hostname)
  ) {
    return;
  }

  const settings = await chrome.storage.local.get([
    "siteBlockingEnabled",
    "protectionEnabled"
  ]);
  const siteBlockingEnabled =
    settings.siteBlockingEnabled ?? settings.protectionEnabled ?? true;

  if (siteBlockingEnabled) {
    blockingStarted = true;
    try {
      await renderBlockedPage();
    } catch (error) {
      blockingStarted = false;
      console.error("Internet Sanity could not render the blocked page.", error);
    }
  }
}

chrome.runtime.onMessage.addListener((message) => {
  if (message.type === "AI_BAN_CHECK_PAGE") {
    checkCurrentPage();
  }
});

chrome.storage.onChanged.addListener((changes, areaName) => {
  if (
    areaName === "local" &&
    changes.siteBlockingEnabled?.newValue === true
  ) {
    checkCurrentPage();
  }
});

checkCurrentPage();
