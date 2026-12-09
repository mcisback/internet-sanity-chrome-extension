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
  title.textContent = "AI site blocked — AI Ban";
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
}

if (isBlockedHostname(location.hostname)) {
  chrome.storage.local
    .get({ protectionEnabled: true })
    .then(({ protectionEnabled }) => {
      if (protectionEnabled) renderBlockedPage();
    });
}
