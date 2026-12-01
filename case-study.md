# Chatpals: a case study

**A little pal you design yourself, living on the chat box of your AI assistant.**

Chatpals is a Chrome extension that puts an animated companion on the prompt bar of AI chat apps. The pal notices when you type, gets busy while the reply is written, celebrates when it's done, and looks startled if you press Stop. It went from a written brief to a store-ready extension in one working session (December 1, 2026): four characters, eight supported chat sites, a settings panel, privacy pages and Chrome Web Store assets.

![Store screenshots and promo tile](case-study/images/45-store-images.png)

---

## The brief

The starting point was a project brief (`CLAUDE.md`). Its core ideas:

- Keep the familiar chat layout. The pal is an addition, not a redesign.
- The pal represents **the user's digital self**, not the AI.
- It reacts to **real** events: typing, sending, replying, finishing, stopping. It never fakes work.
- Playful, not distracting. It never blocks text or controls.
- Customisable, remembered across conversations, accessible (reduced motion, keyboard), usable on small screens.
- Keep appearance, behaviour and on-screen movement separate, so the renderer can be swapped later.

---

## 1. Choosing how to draw the pals

**Options considered:** Three.js / React Three Fiber (real 3D), versus SVG with CSS 3D and a "fake" 3D turn.

**Decision:** SVG with a fake 3D turn.

**Why:** a round body looks the same from every angle, so only the face, belly, ears and accessories need to slide around it as the pal turns. That gives a convincing spin with:
- no library (versus roughly 150–200 KB for three.js);
- crisp edges at any size;
- easy colour and accessory swaps;
- a built-in still fallback for reduced motion.

| Front | Turning (35°, 90°, 130°) |
|---|---|
| ![Bear v1 front](case-study/images/02-bear-v1-front.png) | ![Bear v1 turn angles](case-study/images/03-bear-v1-turn-angles.png) |

---

## 2. The first character: Bruno the bear

The bear came from a reference clip: an orange bear in a little green beanie, rubbing its belly. *(The reference isn't reproduced here because it's another artist's work.)*

- **v1, sway:** I first read the clip as the bear swaying side to side.
- **v2, belly rub:** *Decision: match the reference.* The bear wasn't swaying, it was rubbing its belly. The body now stays planted and faces front, while the two paws circle over the belly (one up, one down) and the torso and head shift slightly from the push.

![Belly rub, four moments of one loop](case-study/images/04-bear-v2-belly-rub.png)

---

## 3. A cast of four, each with a personality

Three more reference clips became three more pals. Each clip became that pal's **idle** animation. The other five states were designed from its personality.

The references: a green dinosaur in a tie marching in place, a cat lying on its back hugging a ball of yarn, and a dog sitting, panting and wagging. *(Not reproduced here, as they're other artists' work.)*

| Pal | Trait | Idle (from the reference) | Done | Stopped |
|---|---|---|---|---|
| **Bruno** the bear | Cozy, unhurried | Rubs his belly | Spins, then paws up | Startled, then sheepish |
| **Dex** the dino | All business (wears a tie) | Marches in place | Jumping twirl, fist pumps | Skids to a halt, arms flailing |
| **Mochi** the cat | Lazy, aloof | Hugs yarn on a cushion | Big stretch, floating hearts | Puffs up, ears flat |
| **Biscuit** the dog | Eager, loyal | Pants and wags | Chases its tail | Ears flat, tail tucked |

All four share the same six states: **idle, noticed, moving, working, complete, interrupted.**

![Studio v1](case-study/images/08-studio-v1.png)

| Bear | Dino (v1) |
|---|---|
| ![Bear states](case-study/images/09-states-bear.png) | ![Dino states v1](case-study/images/10-states-dino-v1.png) |
| **Cat (v1)** | **Dog (v1)** |
| ![Cat states v1](case-study/images/11-states-cat-v1.png) | ![Dog states v1](case-study/images/12-states-dog-v1.png) |

**Architecture decision:** one small shared engine handles states, smooth blending between them, timing, and reduced motion. Each character is its own file, describing only its look and poses. Adding a fifth pal means adding one file.

![Gallery: every pal in every state](case-study/images/13-gallery-v1.png)

---

## 4. Refining the characters

### Mochi the cat: visible in dark mode
- **Problem:** the navy cat disappeared on dark backgrounds.
- **Decision:** a theme-aware outline, a lighter tint of the fur in dark mode and a darker shade in light mode, so any fur colour reads on either background.

![Cat outline in light and dark](case-study/images/14-cat-outline-light-dark.png)

### Mochi: a roll that doesn't look artificial
- **Problem:** the roll was a rigid wheel spinning at constant speed.
- **Decision:** a hop-roll: crouch, spring, a tumble that speeds up then slows, and a squash on landing. The tail swings out, the ears pin back, and the eyes squeeze shut mid-roll.

![Cat hop-roll](case-study/images/15-cat-hop-roll.png)

### Dex the dino: from paper cut-out to 3D
- **Problem:** the head sat on a long, thin neck, and the spin flipped the drawing flat like paper (see the "complete" frame in the v1 strip above).
- **Decision:** lower the head onto a short, thick neck, and build a **turntable**. Every part has a position along the body and a depth. As Dex turns, parts swing around the axis and swap drawing order, and a second eye comes round into view.

| Neck fix | 3D turn |
|---|---|
| ![Dino neck fix](case-study/images/18-dino-neck-fix.png) | ![Dino 3D turn](case-study/images/19-dino-3d-turn.png) |

### Mochi: colours inspired by a reference illustration
1. **v1:** orange by default, but the orange yarn blended into the fur. The fix was to swap the yarn colour automatically whenever it's too close to the fur.
2. **v2:** six ready-made palettes based on a reference illustration (complementary colours, softened so they're easy on the eyes). The cat also gained a cream muzzle, chest patch and paw tips.

| Orange v1 | Yarn auto-contrast |
|---|---|
| ![Cat orange v1](case-study/images/25-cat-orange-v1.png) | ![Yarn contrast](case-study/images/26-cat-yarn-auto-contrast.png) |

*The palette inspiration was an illustration of a ginger-and-white cat in a blue sweater on a cornflower-blue background (not reproduced here).*

![Six cat palettes, light and dark](case-study/images/28-cat-palettes.png)

### Biscuit the dog: happy, 3D, and named
- **A happy face in every state:** a grin, rosy cheeks, and cheeks that push up into the eyes.
- **The dino's turntable approach** for the tail-chase spin.
- **A gold name tag** on the collar, with a custom name. It was later made bigger, so long names stick out past the chest.

| Happy face | 3D turn | Name tag |
|---|---|---|
| ![Dog happy face](case-study/images/30-dog-happy-face.png) | ![Dog 3D turn](case-study/images/31-dog-3d-turn.png) | ![Dog name tag](case-study/images/32-dog-name-tag.png) |

---

## 5. Giving the pals a voice

- **Decision:** speech bubbles in each pal's own voice, short and dismissed on their own after a couple of seconds. Idle stays quiet so the pal doesn't chatter.
- **Rule:** lines describe the current state only and never claim results that didn't happen (no "tests passed").
- **Later expansion:** at least five lines per state, plus three per task type for working and done. Lines are picked at random without repeating twice in a row.

![Gallery in dark mode, with bubbles](case-study/images/16-gallery-dark-bubbles.png)

**Task flows:** which states a pal goes through for each kind of task.

| Task | States | Where it goes |
|---|---|---|
| Quick question | noticed → working → idle (quiet "done") | Stays home: no travel, no celebration |
| Writing | noticed → moving → working → complete | Alongside the reply as it streams |
| Research | noticed → moving → working → complete | The source cards |
| Image | noticed → moving → working → complete | The image canvas |
| Coding | noticed → moving → working → complete | The code block |
| Data analysis | noticed → moving → working → complete | The chart |

Any task can end early in **interrupted**.

![Studio with task flows](case-study/images/17-studio-v2-task-flows.png)

---

## 6. From prototype to Chrome extension

**Decision:** ship it as a browser extension, starting with **ChatGPT and Gemini**. Claude, Copilot, Perplexity, DeepSeek, Le Chat and Grok were added later.

**How it stays honest:** every state comes from a real page event.

| State | Real signal on the page |
|---|---|
| noticed | Typing in the chat box |
| moving | Message sent, reply not started yet |
| working | The site's Stop button is showing (the reply is streaming) |
| task type | Prompt keywords first, then corrected from what appears in the reply (code, images, tables, links, length) |
| complete | The Stop button disappears |
| interrupted | You pressed Stop |

If no reply starts within 15 seconds, the pal goes back to idle rather than pretending.

**Structure decisions:**
- **Site adapters:** a small adapter per site is the only site-specific code.
- **Isolated overlay:** the pal is drawn in its own isolated layer that never takes clicks.
- **Offline testing:** the logic was checked on mock copies of the chat sites before any live testing.

### Where the pal sits
- **v1, beside the prompt bar:** to the right of the chat box.
- **v2, on the top edge:** *decision:* perched on the prompt bar's top edge, at the right end. Because it can now cover the last line of the conversation, it fades almost away when your mouse moves over it.

| v1, beside | v2, on the top edge |
|---|---|
| ![Beside the composer](case-study/images/20-extension-v1-beside-composer.png) | ![On the top edge](case-study/images/21-extension-v2-on-top-edge.png) |

**Size:** Small, Medium, Large and Extra large. Pals are anchored to the bottom of their box, so they always sit on the edge at any size.

![Small vs extra large](case-study/images/29-size-small-vs-xl.png)

### Bug: the pal showed on top of pop-up windows
- **Problem:** on Claude's Settings window, the pal was drawn over the modal.
- **Decision:** before drawing, check whether the prompt bar is actually visible. The pal hides whenever something covers the bar, a modal is open, or a menu opens where it sits.

*Reported:* the pal was drawn on top of Claude's Settings window. *(The original screenshot isn't included because it showed personal account details.)*

![Fixed: the pal hides under a modal](case-study/images/34-modal-fix-pal-hidden.png)

---

## 7. Name and icon

- **Name: Chatpals**, chosen over "Promptlings", "Perch Pals", "Tagalong" and "Chatlings". A search found no Chrome extension with exactly that name.
- **Icon: Dex the dino peeking over a prompt bar.** It tells the story at a glance and stays readable at 16px.
  - **v1:** pale yellow background. Not contrasty enough, and not preserved.
  - **v2:** deep navy background. Much more contrast.
  - **v3:** a separate **full-bleed** version for the toolbar, because the padded icon looked small next to other extensions. The 128px store icon keeps the padding Google requires.

| Navy icon at every size | Full-bleed toolbar version |
|---|---|
| ![Dark icon](case-study/images/22-icon-dark.png) | ![Full-bleed toolbar icon](case-study/images/24-icon-full-bleed-toolbar.png) |

---

## 8. The settings window, four versions

1. **v1:** a plain popup with everything visible at once.
2. **v2:** a navy header in the icon's colours, a pal picker, and **collapsible sections, only one open at a time**.
3. **v3:** Chrome's own popup can't have rounded corners or move. So the settings became a **floating rounded panel in the top-right corner of the chat page**, closed by ×, Esc, or clicking outside, and sized to its content. The troubleshooting hint was removed. On non-chat pages, the settings open in a small window instead.
4. **v4:** decluttered using standard UX practices:
   - one "Play" button instead of six state buttons;
   - a single grouped settings list (Look · Size · Sites · Privacy) showing current values on the right;
   - "Pause in this chat" as one quiet row;
   - details behind sections and links (progressive disclosure).

| v1 | v2 (light and dark) |
|---|---|
| ![Popup v1](case-study/images/35-popup-v1.png) | ![Popup v2](case-study/images/36-popup-v2-navy-accordion.png) |

**v3: in-page panel, top right**

![Panel v3](case-study/images/38-panel-v3-in-page-top-right.png)

![v4: decluttered (closed, and "Look" open)](case-study/images/40-panel-v4-decluttered.png)

**Bug: clipped focus ring.** Clicking a row showed two stray blue lines. Chrome's focus outline was being cut off by the rounded card.
- **Decision:** no ring after mouse clicks. For keyboard users, a full ring drawn inside the row.

| Reported | Fixed (mouse vs keyboard) |
|---|---|
| ![Focus bug](case-study/images/41-user-bug-focus-ring.png) | ![Focus fix](case-study/images/42-focus-ring-fix.png) |

---

## 9. Privacy and trust

**What a code check found:** no network code at all, only the "storage" permission, and runs only on the listed chat sites. One honest catch: it reads prompt keywords and the reply's length locally, to guess the task.

**Options proposed, and what was chosen:**

| # | Option | Chosen? |
|---|---|---|
| 1 | Stop reading words entirely; guess the task only from the reply's structure | Not yet |
| 2 | Block the extension from connecting to the internet at all | Not yet |
| 3 | A Privacy section in the panel, plus a "Pause in this chat" switch | **Yes** |
| 4 | Explain Chrome's "read and change your data" warning on a welcome page and in the store listing | **Yes** |
| 5 | Publish the code openly | Not yet |
| 6 | A plain-language privacy policy and truthful Chrome Web Store privacy answers | **Yes** |

**Consequence of not choosing #1:** every promise is worded truthfully. "Stays on your device" and "Never saves your chats", rather than "never reads your messages". The privacy policy states that keywords are checked on-device at the moment of sending and then discarded.

| Privacy in the panel | Welcome v1 | Welcome v2 (decluttered) |
|---|---|---|
| ![Privacy section](case-study/images/39-panel-privacy-section.png) | ![Welcome v1](case-study/images/43-welcome-v1.png) | ![Welcome v2](case-study/images/44-welcome-v2.png) |

---

## 10. Ready for the Chrome Web Store

- **Upload file:** `store/chatpals-0.1.0.zip`. It contains only what the extension needs; test pages and design sources are excluded.
- **Listing text and privacy answers:** `store/listing.md`, ready to paste.
- **Images:** five 1280×800 screenshots and a 440×280 promo tile in `store/images/`. The chat screenshot uses a plain, unbranded chat window to avoid other companies' trademarks.

![Store images](case-study/images/45-store-images.png)

---

## Decision log

| Area | Decision | Why |
|---|---|---|
| Rendering | SVG with a fake 3D turn, no 3D library | Light, crisp, easy to customise, still fallback for reduced motion |
| Bear idle | Belly rub instead of sway | Match the reference exactly |
| Cast | Bear, dino, cat, dog; idle from each reference, other states from personality | Distinct characters users can relate to |
| Architecture | Shared engine plus one file per character | Easy to add pals or swap the renderer |
| Cat visibility | Theme-aware outline | Readable on light and dark pages |
| Cat motion | Hop-roll with anticipation and squash | The rigid spin felt artificial |
| Bubbles | Short lines in each pal's voice; idle stays quiet | Personality without chatter; never claim fake results |
| Platform | Chrome extension; ChatGPT and Gemini first, six more sites later | Meet users where they already chat |
| Honesty | States only from real page events | A core rule of the brief |
| Placement | On the prompt bar's top edge, fading on hover | Visible but never blocking |
| Name | Chatpals | Friendly; no exact match found in the store |
| Icon | Dino peeking over a prompt bar; navy; full-bleed toolbar version | Story at a glance, contrast, matches other toolbar icons |
| Cat colours | Ready-made palettes with cream patches | Contrast without harshness, inspired by a reference |
| Dog | Happy face, 3D spin, custom name tag | Personality and personal ownership |
| Settings | In-page rounded panel, top right, decluttered list | Chrome's popup can't be styled; less text, clearer choices |
| Modals | Hide when the prompt bar is covered | Never sit on top of other windows |
| Privacy | Panel section, pause switch, welcome page, policy; promises worded truthfully | Earn trust without over-claiming |

---

## Open items

- **Live testing:** most testing was on mock pages. Claude, Copilot, Perplexity, DeepSeek, Le Chat and Grok haven't been tried on the real sites.
- **Before publishing:** add a support email, and host the privacy policy at a public address (the steps are in `store/listing.md`).
- **Stronger privacy (options 1, 2, 5):** stop reading words, block internet access in the manifest, publish the code.
- **From the original brief:** pals travelling to the content they're working on (the reply, sources, canvas, code, chart) is defined in the task flows but not yet built in the extension.
