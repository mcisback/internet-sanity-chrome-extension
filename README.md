# Internet Sanity

[![Release v1.4.0](https://img.shields.io/badge/release-v1.4.0-blue.svg)](https://github.com/mcisback/internet-sanity-chrome-extension/releases/tag/v1.4.0)

![Internet Sanity — Bring sanity back to the internet](assets/internet-sanity-hero.png)

**Bring sanity back to the internet.** Internet Sanity is a Chrome extension
for removing the addictive, synthetic, and distracting parts of the modern
web. Ban AI websites, short-form reels, Google AI Overviews, and other unwanted
noise.

The goal is simple: make the internet feel useful and human again.

## Current features

- Blocks major AI websites while keeping the original URL in the address bar
- Replaces blocked pages with a clean, distraction-free message
- Blocks already-open AI tabs as soon as they become active
- Removes Google AI Overviews from supported Google Search domains
- Blocks Instagram, YouTube Shorts, and TikTok with a separate control for each
- Blocks major adult websites with a dedicated porn-blocker control
- Includes a master switch to pause or resume every protection
- Provides separate controls for website blocking and AI Overview removal
- Stores settings and the blocked-visit count locally

## Scope

Internet Sanity is intended to:

- Ban access to major AI websites
- Remove Google AI Overviews
- Hide reels and other short-form, infinite-scroll feeds
- Filter intrusive, low-value, and AI-generated noise
- Block porn and adult creator-subscription platforms
- Give people simple controls over what they want removed

AI website blocking, Google AI Overview removal, and controls for Instagram,
YouTube Shorts, TikTok, and adult websites are available now. Broader noise
blocking remains part of the planned scope.

## Blocked AI websites

- ChatGPT and OpenAI
- Claude and Anthropic
- DeepSeek
- Google Gemini
- Microsoft Copilot
- Perplexity
- Poe
- Grok and xAI
- Meta AI
- Character.AI
- Mistral Le Chat
- Qwen Chat
- HuggingChat

Subdomains of these services are blocked too.

## Distraction blocking

- Instagram
- YouTube Shorts (without blocking the rest of YouTube)
- TikTok

Each service can be enabled or disabled independently from the extension
popup.

## Adult content blocking

The porn blocker covers a large built-in list of adult sites, including:

- Major tube sites such as Pornhub, XVideos, XNXX, and xHamster
- Creator platforms such as OnlyFans, Fansly, Fanvue, and LoyalFans
- Live-cam websites
- Adult studios and premium networks
- Hentai, adult comics, JAV, adult games, and adult communities

Subdomains are blocked automatically. The porn blocker can be enabled or
disabled independently from every other protection. Blocked adult sites show
the direct reminder: **“Stop Jerking Off.”**

## Install locally

1. Download or clone this repository.
2. Open `chrome://extensions` in Chrome.
3. Enable **Developer mode**.
4. Select **Load unpacked**.
5. Choose this project folder.

Pin **Internet Sanity** to the Chrome toolbar to access its controls. AI
website blocking, Google AI Overview removal, distraction blocking, and adult
content blocking can be configured independently. The master switch pauses or
resumes all protections without changing those individual preferences.

## How it works

Internet Sanity checks the hostname of each page against its built-in
blocklist. On a match, it stops the page, removes the original document content
and styles, and injects the local blocked-page interface.

On Google Search, a separate content script detects and hides AI Overview
containers, including results added dynamically after the page loads.

## Privacy

Internet Sanity does not collect or transmit browsing data. Settings and the
blocked visit count remain in Chrome's local extension storage.
