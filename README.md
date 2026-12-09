# Internet Sanity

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
- Provides separate controls for website blocking and AI Overview removal
- Stores settings and the blocked-visit count locally

## Scope

Internet Sanity is intended to:

- Ban access to major AI websites
- Remove Google AI Overviews
- Hide reels and other short-form, infinite-scroll feeds
- Filter intrusive, low-value, and AI-generated noise
- Give people simple controls over what they want removed

AI website blocking and Google AI Overview removal are available now. Reel and
broader noise blocking are part of the planned scope.

## Blocked websites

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

## Install locally

1. Download or clone this repository.
2. Open `chrome://extensions` in Chrome.
3. Enable **Developer mode**.
4. Select **Load unpacked**.
5. Choose this project folder.

Pin **Internet Sanity** to the Chrome toolbar to access its controls. Website
blocking and Google AI Overview removal can be enabled or disabled
independently.

## How it works

Internet Sanity checks the hostname of each page against its built-in
blocklist. On a match, it stops the page, removes the original document content
and styles, and injects the local blocked-page interface.

On Google Search, a separate content script detects and hides AI Overview
containers, including results added dynamically after the page loads.

## Privacy

Internet Sanity does not collect or transmit browsing data. Settings and the
blocked visit count remain in Chrome's local extension storage.
