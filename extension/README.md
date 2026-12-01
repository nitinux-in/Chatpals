# Chatpals: browser extension (ChatGPT + Gemini)

Chatpals is a customisable companion that lives beside the chat composer and reacts to what is actually happening on the page.

## Load it (Chrome, Edge, Brave, Arc)
1. Run `sh build.sh` in this folder. It copies the shared engine and characters from `../poc/sidekicks`.
2. Open `chrome://extensions` and turn on **Developer mode**.
3. Click **Load unpacked** and choose this `extension` folder.
4. Open chatgpt.com or gemini.google.com. Click the toolbar icon to pick and customise your sidekick.

After changing files, click the reload icon on the extension card, then refresh the chat tab.

## What drives each state (all real page events)
| State | Signal |
|---|---|
| noticed | typing in the composer |
| moving | message sent, waiting for the reply to start (a quick question stays in *noticed*) |
| working | the site's Stop button is visible, so the reply is streaming |
| task type | first from your prompt's keywords, then corrected from what appears in the reply (code block, image, table, links, length) |
| complete | the Stop button goes away (a quick question returns to idle with a quiet line) |
| interrupted | you clicked the site's Stop button |

If no reply starts within 15 seconds, the sidekick goes back to idle. It never pretends work is happening.

## Privacy
Everything runs locally. The extension reads page structure (is there a Stop button? a code block?) and matches your prompt against keywords in the page. It never stores or sends conversation text anywhere. Settings are kept in `chrome.storage.sync`.

## When a site changes its markup
All site-specific selectors live in `content/adapters.js`. On a chat page, press **Alt+Shift+K** to open the debug panel, which shows whether the composer and Stop button were found and the current phase, task and state. Fix the selector list for that site and reload.

## Files
- `content/adapters.js`: per-site selectors (the only site-specific code)
- `content/main.js`: overlay (shadow DOM, never takes clicks), placement, theme, event-driven state machine
- `content/settings.js`: shared settings for the content script and popup
- `popup/`: character picker, state preview, customisation, per-site on/off
- `lib/`: copied from `poc/sidekicks` by `build.sh` (engine, task flows, characters)
- `test/mock.html`: offline test page that mimics both sites (`?site=chatgpt|gemini&auto=1&dark=1&char=cat`)
