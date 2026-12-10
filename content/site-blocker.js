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

const ADULT_DOMAINS = [
  // Creator subscriptions and marketplaces
  "onlyfans.com",
  "fansly.com",
  "fanvue.com",
  "loyalfans.com",
  "justfor.fans",
  "manyvids.com",
  "fancentro.com",
  "clips4sale.com",
  "iwantclips.com",
  "apclips.com",
  "admireme.vip",
  "unlockd.me",
  "mym.fans",
  "frisk.chat",
  "pocketstars.com",
  "ismygirl.com",
  "bentbox.co",
  "faphouse.com",
  "slushy.com",

  // Video and image sites
  "pornhub.com",
  "xvideos.com",
  "xnxx.com",
  "xhamster.com",
  "redtube.com",
  "youporn.com",
  "tube8.com",
  "spankbang.com",
  "eporner.com",
  "tnaflix.com",
  "drtuber.com",
  "beeg.com",
  "thumbzilla.com",
  "hqporner.com",
  "porntrex.com",
  "porn.com",
  "pornmd.com",
  "porndig.com",
  "pornone.com",
  "porn300.com",
  "gotporn.com",
  "inporn.com",
  "daftsex.com",
  "noodlemagazine.com",
  "xfreehd.com",
  "pornhat.com",
  "porntube.com",
  "sexvid.xxx",
  "upornia.com",
  "porngo.com",
  "pornflip.com",
  "fapvid.com",
  "theync.com",
  "shooshtime.com",
  "slutload.com",
  "madthumbs.com",
  "xozilla.com",
  "txxx.com",
  "netfapx.com",
  "anyporn.com",
  "pornhits.com",
  "pornhd.com",
  "hdzog.com",
  "4tube.com",
  "sunporno.com",
  "nuvid.com",
  "empflix.com",
  "fuq.com",
  "alohatube.com",
  "yourlust.com",
  "pornrox.com",
  "pornoxo.com",
  "pornmz.com",
  "lobstertube.com",
  "perfectgirls.net",
  "redgifs.com",
  "erome.com",
  "motherless.com",
  "imagefap.com",
  "sex.com",
  "fapello.com",

  // Live cams
  "chaturbate.com",
  "stripchat.com",
  "livejasmin.com",
  "myfreecams.com",
  "camsoda.com",
  "bongacams.com",
  "flirt4free.com",
  "streamate.com",
  "cam4.com",
  "jerkmate.com",
  "cams.com",
  "imlive.com",
  "skyprivate.com",
  "camwhores.tv",
  "camcontacts.com",
  "xlovecam.com",
  "camplace.com",
  "cherry.tv",
  "flirtback.com",

  // Studios and premium networks
  "brazzers.com",
  "bangbros.com",
  "realitykings.com",
  "naughtyamerica.com",
  "mofos.com",
  "digitalplayground.com",
  "twistys.com",
  "teamskeet.com",
  "babes.com",
  "adulttime.com",
  "kink.com",
  "evilangel.com",
  "playboy.com",
  "penthouse.com",
  "hustler.com",
  "dorcel.com",
  "blacked.com",
  "tushy.com",
  "vixen.com",
  "deeper.com",
  "slayed.com",
  "sexart.com",
  "metart.com",
  "heavyr.com",
  "fakehub.com",
  "family-strokes.com",
  "hardx.com",
  "newsensations.com",
  "devilsfilm.com",
  "girlfriendsfilms.com",
  "puretaboo.com",
  "adultdvdempire.com",

  // Hentai, adult comics, and adult games
  "nhentai.net",
  "hanime.tv",
  "hentaihaven.xxx",
  "hentaifox.com",
  "hentai2read.com",
  "tsumino.com",
  "hitomi.la",
  "e-hentai.org",
  "exhentai.org",
  "rule34.xxx",
  "rule34video.com",
  "gelbooru.com",
  "xbooru.com",
  "sankakucomplex.com",
  "hentai-foundry.com",
  "fakku.net",
  "doujins.com",
  "pururin.to",
  "simply-hentai.com",
  "hentaistream.com",
  "hentai.xxx",
  "hentai.name",
  "hentaihere.com",
  "hentaipros.com",
  "hentaicity.com",
  "hentaigasm.com",
  "hentaiempire.com",
  "nutaku.net",
  "f95zone.to",
  "sexlikereal.com",

  // JAV sites
  "javlibrary.com",
  "jav.guru",
  "javdb.com",
  "missav.com",
  "supjav.com",
  "javplayer.me",
  "javcl.com",
  "javbus.com",
  "javmost.com",
  "vjav.com",
  "javhd.com",

  // Adult communities and stories
  "fetlife.com",
  "literotica.com",
  "asstr.org",
  "lushstories.com",
  "sexstories.com"
];

let blockingStarted = false;
let checkInProgress = false;
let lastSeenUrl = location.href;

function hostnameMatches(hostname, domain) {
  return hostname === domain || hostname.endsWith(`.${domain}`);
}

function getBlockingSettingKey(url) {
  if (
    BLOCKED_DOMAINS.some(
      (domain) => hostnameMatches(url.hostname, domain)
    )
  ) {
    return "siteBlockingEnabled";
  }

  if (hostnameMatches(url.hostname, "instagram.com")) {
    return "instagramBlockingEnabled";
  }

  if (
    hostnameMatches(url.hostname, "youtube.com") &&
    (url.pathname === "/shorts" || url.pathname.startsWith("/shorts/"))
  ) {
    return "youtubeShortsBlockingEnabled";
  }

  if (hostnameMatches(url.hostname, "tiktok.com")) {
    return "tiktokBlockingEnabled";
  }

  if (
    ADULT_DOMAINS.some(
      (domain) => hostnameMatches(url.hostname, domain)
    )
  ) {
    return "pornBlockingEnabled";
  }

  return null;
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
  title.textContent = "Site blocked — Internet Sanity";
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

async function renderBlockedPage(settingKey) {
  window.stop();

  const htmlResponse = await fetch(
    chrome.runtime.getURL("blocked/blocked.html")
  );
  const html = await htmlResponse.text();

  const template = new DOMParser().parseFromString(html, "text/html");
  template.querySelectorAll("script").forEach((script) => script.remove());
  if (settingKey === "pornBlockingEnabled") {
    template.querySelector("h1").textContent = "Stop Jerking Off";
  }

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
  const checkedUrl = location.href;
  const settingKey = getBlockingSettingKey(new URL(checkedUrl));

  if (
    blockingStarted ||
    checkInProgress ||
    document.body?.hasAttribute("data-ai-ban-page") ||
    !settingKey
  ) {
    return;
  }

  checkInProgress = true;

  try {
    const settings = await chrome.storage.local.get(
      settingKey === "siteBlockingEnabled"
        ? ["extensionEnabled", settingKey, "protectionEnabled"]
        : ["extensionEnabled", settingKey]
    );
    const extensionEnabled = settings.extensionEnabled ?? true;
    const blockingEnabled =
      settingKey === "siteBlockingEnabled"
        ? settings.siteBlockingEnabled ?? settings.protectionEnabled ?? true
        : settings[settingKey] ?? true;

    if (extensionEnabled && blockingEnabled && location.href === checkedUrl) {
      blockingStarted = true;
      try {
        await renderBlockedPage(settingKey);
      } catch (error) {
        blockingStarted = false;
        console.error(
          "Internet Sanity could not render the blocked page.",
          error
        );
      }
    }
  } finally {
    checkInProgress = false;
  }

  if (location.href !== checkedUrl) {
    checkCurrentPage();
  }
}

chrome.runtime.onMessage.addListener((message) => {
  if (message.type === "AI_BAN_CHECK_PAGE") {
    checkCurrentPage();
  }
});

chrome.storage.onChanged.addListener((changes, areaName) => {
  const blockingSettings = [
    "siteBlockingEnabled",
    "instagramBlockingEnabled",
    "youtubeShortsBlockingEnabled",
    "tiktokBlockingEnabled",
    "pornBlockingEnabled"
  ];

  if (areaName !== "local") return;

  const blockedPage = document.body?.hasAttribute("data-ai-ban-page");
  const currentSetting = getBlockingSettingKey(new URL(location.href));

  if (changes.extensionEnabled?.newValue === false && blockedPage) {
    location.reload();
    return;
  }

  if (changes[currentSetting]?.newValue === false && blockedPage) {
    location.reload();
    return;
  }

  if (
    changes.extensionEnabled?.newValue === true ||
    blockingSettings.some((key) => changes[key]?.newValue === true)
  ) {
    checkCurrentPage();
  }
});

const routeObserver = new MutationObserver(() => {
  if (location.href === lastSeenUrl) return;

  lastSeenUrl = location.href;
  checkCurrentPage();
});

routeObserver.observe(document.documentElement, {
  childList: true,
  subtree: true
});

window.addEventListener("popstate", checkCurrentPage);

checkCurrentPage();
