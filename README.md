# Chatpals

**A little pal you design yourself that sits on your AI chat box and reacts as you chat.**

Chatpals is a Chrome extension. Pick a pal, style it, and it lives on the prompt bar of your AI assistant: it notices when you type, gets busy while the reply is written, celebrates when it's done, and looks startled if you press Stop. Every reaction is tied to a real event on the page. It never pretends to work.

![Chatpals](store/images/screenshot-1-meet-the-pals.jpg)

## Meet the pals

| Pal | Personality |
|---|---|
| **Bruno** the bear | Cozy and unhurried. Rubs his belly while he waits. |
| **Dex** the dino | All business, tie included. Marches in place, fist-pumps every win. |
| **Mochi** the cat | Lazy and curious. Hugs a ball of yarn on a favourite cushion. |
| **Biscuit** the dog | Eager and loyal. Chases its tail on a win, and wears a name tag you can change. |

## Works with

ChatGPT, Gemini, Claude, Copilot, Perplexity, DeepSeek, Le Chat and Grok.

ChatGPT, Gemini and Claude have been tested on mock pages; the others still need testing on the live sites. Chatpals is an independent project and isn't affiliated with any of these companies.

## Try it

1. Download or clone this repository.
2. Open `chrome://extensions` in Chrome and switch on **Developer mode**.
3. Click **Load unpacked** and choose the `extension` folder.
4. Open a supported chat site and click the Chatpals icon to pick and style your pal.

## Privacy

- **Stays on your device.** The extension has no network code.
- **Never saves your chats.** Only your Chatpals settings are stored.
- **No account, tracking or ads.**

To react, it looks at the chat page on your device: where the chat box is, when a reply starts and ends, what kind of content the reply contains, and a few keywords in what you send. Full details are in the [privacy policy](extension/pages/privacy.html).

## What's in this repo

| Folder | What it is |
|---|---|
| `extension/` | The Chrome extension (load this folder in Chrome) |
| `poc/sidekicks/` | The character studio and gallery prototypes. **Source of truth** for the engine and characters |
| `poc/bear-spin.html` | The first proof of concept: the bear's fake 3D turn |
| `store/` | Chrome Web Store listing text and store images |
| `case-study.md` | Build log: every decision and version, with screenshots |
| `product-case-study.md` | Product design case study |
| `CLAUDE.md` | The original project brief |

The pals are defined in `poc/sidekicks/`. After changing anything there, run `sh extension/build.sh` to copy the latest version into the extension.

## Case studies

- [Product design case study](product-case-study.md): problem, goals, principles, trade-offs, risks and roadmap.
- [Build log](case-study.md): every decision and version, with screenshots.
