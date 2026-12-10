const STYLE_ID = "ai-ban-google-styles";
const HIDDEN_ATTRIBUTE = "data-ai-ban-hidden";
let cleanupObserver = null;

const knownSelectors = [
  '[data-attrid*="AIOverview" i]',
  '[data-attrid*="ai_overview" i]',
  '[aria-label="AI Overview"]',
  '[aria-label="AI overview"]',
  '[data-mcpr]',
  ".M8OgIe",
  ".hdzaWe"
];

function installStyles() {
  if (document.getElementById(STYLE_ID)) return;

  const style = document.createElement("style");
  style.id = STYLE_ID;
  style.textContent = `
    ${knownSelectors.join(",\n")},
    [${HIDDEN_ATTRIBUTE}="true"] {
      display: none !important;
      visibility: hidden !important;
    }
  `;
  (document.head || document.documentElement).appendChild(style);
}

function findOverviewContainer(element) {
  let current = element;

  for (let depth = 0; current && depth < 7; depth += 1) {
    if (
      current.matches?.(
        'section, [data-hveid], [data-attrid], [role="region"], .M8OgIe'
      ) &&
      current.getBoundingClientRect().height > 60
    ) {
      return current;
    }
    current = current.parentElement;
  }

  return element.parentElement;
}

function removeAIOverviews(root = document) {
  for (const selector of knownSelectors) {
    root.querySelectorAll?.(selector).forEach((element) => {
      element.setAttribute(HIDDEN_ATTRIBUTE, "true");
    });
  }

  const headings = root.querySelectorAll?.(
    'h1, h2, h3, [role="heading"], span, div'
  );

  headings?.forEach((element) => {
    if (element.children.length > 3) return;

    const text = element.textContent?.trim().replace(/\s+/g, " ");
    if (
      text === "AI Overview" ||
      text === "AI overview" ||
      text === "AI Overviews" ||
      text === "Generative AI is experimental"
    ) {
      const container = findOverviewContainer(element);
      container?.setAttribute(HIDDEN_ATTRIBUTE, "true");
    }
  });
}

function startCleanup() {
  if (cleanupObserver) return;

  installStyles();
  removeAIOverviews();

  cleanupObserver = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      for (const node of mutation.addedNodes) {
        if (node.nodeType === Node.ELEMENT_NODE) {
          removeAIOverviews(node);
        }
      }
    }
  });

  cleanupObserver.observe(document.documentElement, {
    childList: true,
    subtree: true
  });
}

function stopCleanup() {
  cleanupObserver?.disconnect();
  cleanupObserver = null;
  document.getElementById(STYLE_ID)?.remove();
  document.querySelectorAll(`[${HIDDEN_ATTRIBUTE}]`).forEach((element) => {
    element.removeAttribute(HIDDEN_ATTRIBUTE);
  });
}

async function syncCleanup() {
  const { extensionEnabled, aiOverviewEnabled } =
    await chrome.storage.local.get({
      extensionEnabled: true,
      aiOverviewEnabled: true
    });

  if (extensionEnabled && aiOverviewEnabled) {
    startCleanup();
  } else {
    stopCleanup();
  }
}

chrome.storage.onChanged.addListener((changes, areaName) => {
  if (
    areaName === "local" &&
    (changes.extensionEnabled || changes.aiOverviewEnabled)
  ) {
    syncCleanup();
  }
});

syncCleanup();
