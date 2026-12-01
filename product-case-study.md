# Chatpals: adding warmth to AI chat without getting in the way

**Product design case study**

| | |
|---|---|
| **Role** | Product designer: concept, interaction, visual design, product decisions (built with an AI pair-programmer) |
| **Timeline** | One working session, December 1, 2026 |
| **Platform** | Chrome extension for ChatGPT, Gemini, Claude, Copilot, Perplexity, DeepSeek, Le Chat and Grok |
| **Status** | Store-ready (v0.1.0), not yet launched. No usage data yet. |

![Chatpals store images](case-study/images/45-store-images.png)

---

## TL;DR

AI chat tools are powerful but emotionally flat. Every conversation looks the same, and while you wait for a reply there's nothing but a spinner and streaming text. Chatpals adds a small, personal character that sits on the prompt bar and **reacts to what is really happening**: it notices you typing, works while the reply is written, and celebrates when it's done. Users don't have to switch tools.

The product bets were:
- **Keep the tool, add the feeling:** an overlay on chat apps people already use, not a new chat app.
- **Honesty as a feature:** every animation is tied to a real event, so the pal never pretends to work.
- **Personality over customisation sliders:** four characters with distinct voices, and choices kept to good-looking presets.
- **Trust by design:** runs only on chat sites, has no internet access, saves no chats, and says so in plain language.

---

## 1. The problem

**What I noticed**
- AI chat interfaces are deliberately neutral. That's good for focus, but every product feels interchangeable and impersonal.
- The wait while a reply is written is dead time. The only feedback is a spinner, a Stop button and text appearing.
- People personalise the tools they use daily (themes, wallpapers, stickers), but AI chat offers almost no room for that.

**Opportunity:** add an emotional layer, with a sense of ownership and a bit of delight, **on top of** the tools people already use, without changing how those tools work.

**Hypothesis:** if a user's own character reacts truthfully to their chat in a small, non-blocking way, AI chat will feel more personal and waiting will feel shorter, without hurting focus.

---

## 2. Who it's for

*These are assumptions to validate, not research findings.*

| Audience | Why they'd care | Risk |
|---|---|---|
| **Daily AI users** (writers, developers, students) | They spend hours in these tools, and small delights add up | Anything distracting gets turned off fast |
| **People who personalise their tools** | Self-expression and "my pal" ownership | Want lots of choice, but too much choice hurts quality |
| **Privacy-conscious users** | They'll only install something that touches their chats if they trust it | The permission warning alone can stop installs |

**Jobs to be done**
- *"Make my AI tool feel like mine."*
- *"Make waiting for a reply less dull."*
- *"Give me a quick signal of what's happening (working, done, stopped) at a glance."*

---

## 3. Goals, non-goals and how I'd measure success

**Goals**
1. Feel personal: users pick and style a pal they identify with.
2. Stay out of the way: never block text, controls or reading.
3. Be truthful: reactions match real chat events.
4. Earn trust: be clear about what the extension can and can't see.

**Non-goals (for v1)**
- Replacing or redesigning the chat app.
- Pals that talk *for* the AI or comment on the content of replies.
- Accounts, cloud sync of our own, or analytics.

**Planned success metrics (after launch)**

| Signal | What it tells us |
|---|---|
| % of users still showing a pal after 7 and 30 days | Is it delightful over time, or a novelty? |
| "Pause in this chat" and per-site off rates | Where the pal becomes annoying |
| % who customise beyond the default pal | Is ownership landing? |
| Uninstalls in the first day | First-run experience and permission anxiety |
| Store review themes (fun, trust, distraction) | Qualitative check on all of the above |

Chatpals has no analytics by design (see Privacy). So these would come from Chrome Web Store numbers, reviews and opt-in feedback, not from tracking.

---

## 4. Principles that guided every decision

1. **Familiar first.** The chat stays exactly as it is; the pal is an addition.
2. **Playful, never in the way.** Short reactions, quiet when idle, invisible behind pop-up windows.
3. **Honest motion.** Animation follows real events. No fake "thinking" or "searching".
4. **Proportionate feedback.** A quick question doesn't deserve a celebration.
5. **Personal, with a quality floor.** Meaningful choices, all of which look good.
6. **Trust is part of the product,** not just legal text.

---

## 5. Constraints that shaped the product

| Constraint | Impact |
|---|---|
| We can't change the host chat sites | The pal had to live in an isolated overlay that never takes clicks |
| Chat sites change their page structure often | Small per-site "adapters", with a safe fallback when detection fails |
| Chrome's popup can't be rounded or repositioned | The settings moved into a custom in-page panel |
| Chrome shows a scary "read and change your data" warning | Explaining it became a design task (welcome page, store copy) |
| Other companies' trademarks | Supported sites are named only as compatibility, with unbranded imagery |
| Performance on pages that are already heavy | Lightweight SVG with no 3D library; one shared animation loop |

---

## 6. Key decisions and trade-offs

### Build an overlay, not a new chat app
- **Alternatives:** our own chat client wrapping AI APIs.
- **Trade-off:** we depend on other sites' page structure, which may break, but users keep their tools, accounts and history.
- **Why:** the adoption barrier for a new chat app is huge. Adding to existing habits is far easier.

### Honest, event-driven states
- **Alternatives:** scripted animation loops on a timer.
- **Trade-off:** more engineering, plus detection that can miss on some sites.
- **Why:** a pal that "celebrates" when nothing finished breaks trust instantly. Each state maps to a real signal: typing, sent, Stop button showing, Stop button gone, Stop pressed. If no reply starts, the pal goes back to idle rather than pretending.

![States across the cast](case-study/images/16-gallery-dark-bubbles.png)

### Proportionate reactions by task type
- **Decision:** a defined flow per task. A *quick question* stays home and ends with a quiet line. *Writing, research, image, coding and data* get the full sequence: move, work, celebrate.
- **Why:** celebrating every one-line answer would quickly become noise.

![Task flows](case-study/images/17-studio-v2-task-flows.png)

### Personality over parameters
- **Alternatives:** one generic avatar with lots of sliders.
- **Decision:** four characters, each with a trait, a distinct idle (from reference animations), its own versions of the six states, and its own voice in speech bubbles.
- **Why:** personality creates attachment faster than configuration. "Mochi is not amused" is memorable; "avatar #3, hue 210°" isn't.

![Reacts to every moment](case-study/images/45-store-images.png)

### Curated palettes instead of free colour pickers
- **Problem seen:** a free fur and yarn picker produced clashing or muddy combinations (orange yarn vanishing into an orange cat).
- **Decision:** six ready-made palettes, inspired by a reference illustration, with complementary colours that are easy on the eyes.
- **Trade-off:** less freedom, but a guaranteed quality floor and fewer decisions.

| Before: clashing | After: curated palettes |
|---|---|
| ![Orange on orange](case-study/images/25-cat-orange-v1.png) | ![Palettes](case-study/images/28-cat-palettes.png) |

### Placement: visible, but never in the way
1. **v1:** beside the prompt bar. Easy to miss, and it collided with the page margins.
2. **v2:** perched on the prompt bar's top edge, where the eye already is. *Trade-off:* it can cover the last line of the conversation. The fix: it fades almost away when the mouse moves over it, and hides entirely when a modal or menu covers the bar.

| Beside (v1) | On the edge (v2) | Hidden behind a modal |
|---|---|---|
| ![v1](case-study/images/20-extension-v1-beside-composer.png) | ![v2](case-study/images/21-extension-v2-on-top-edge.png) | ![Modal fix](case-study/images/34-modal-fix-pal-hidden.png) |

### Settings: from "everything visible" to progressive disclosure
1. **v1:** all controls visible at once. Overwhelming.
2. **v2:** a navy header and collapsible sections, one open at a time.
3. **v3:** an in-page rounded panel in the top-right corner, sized to its content, because Chrome's popup can't be styled.
4. **v4:** decluttered:
   - one Play button instead of six state buttons;
   - one grouped list (Look · Size · Sites · Privacy) showing current values;
   - "Pause in this chat" as a single row;
   - long explanations moved behind links.

| v1 | v2 | v4 |
|---|---|---|
| ![v1](case-study/images/35-popup-v1.png) | ![v2](case-study/images/36-popup-v2-navy-accordion.png) | ![v4](case-study/images/40-panel-v4-decluttered.png) |

### Privacy: truthful promises over bold claims
- **What the code actually does:** no network code, one permission (storage), and it runs only on the chat sites. It does check prompt keywords and reply length **locally** to guess the task.
- **Options weighed:**
  - **Strongest promise** ("never reads your messages"): requires dropping keyword detection, so the pal gets less smart before a reply starts.
  - **Transparency now:** keep detection and describe it honestly.
- **Decision for v1:** transparency features:
  - a Privacy section in the panel;
  - a "Pause in this chat" switch;
  - a welcome page explaining Chrome's warning in plain words;
  - a plain-language policy and truthful store answers.

  Promises are worded to be exactly true: *"Stays on your device · Never saves your chats · No account, tracking or ads."*
- **Deferred:** structure-only detection, blocking internet access in the manifest, and open-sourcing the code. These are strong candidates for v1.1.

| In-product privacy | Welcome page |
|---|---|
| ![Privacy section](case-study/images/39-panel-privacy-section.png) | ![Welcome](case-study/images/44-welcome-v2.png) |

### Brand: a name and icon that work at 16px
- **Name:** *Chatpals*, chosen from several options (no exact match found in the store).
- **Icon:** the dino peeking over a prompt bar, which tells the story at a glance.
- **Iteration:**
  - pale yellow lacked contrast, so it moved to navy;
  - in the real toolbar it looked smaller than its neighbours, so a full-bleed toolbar version was made. The padded version is kept for the store, as its guidelines require.

![Full-bleed toolbar icon, matching its neighbours](case-study/images/24-icon-full-bleed-toolbar.png)

---

## 7. Iterating from what I saw

Every change came from looking at the real thing and reacting to it.

| What I saw | What changed |
|---|---|
| The bear "swayed", but the reference rubbed its belly | Planted body, circling paws |
| The navy cat vanished in dark mode | Theme-aware outline |
| The cat's roll felt like a rigid wheel | Hop-roll with crouch, squash and secondary motion |
| The dino and dog spins looked like flat paper | A turntable rig: parts swing in depth and swap order, faces slide round |
| The dog felt neutral | A happy face in every state, plus a customisable name tag |
| The pal appeared on top of Settings windows | Hide whenever the prompt bar is covered |
| The icon looked small and low-contrast | Navy background plus a full-bleed toolbar version |
| The settings felt cluttered | Progressive disclosure, grouped list, one primary action |
| Blue lines appeared after clicking a row | Focus ring only for keyboard users, drawn inside the row |

| Dino spin: before | After |
|---|---|
| ![2D](case-study/images/10-states-dino-v1.png) | ![3D](case-study/images/19-dino-3d-turn.png) |

---

## 8. The experience, end to end

1. **Install:** the welcome page introduces the four pals, gives three setup steps, and states the privacy promises. The permission explanation is one tap away.
2. **Pick a pal:** click the toolbar icon on a chat page, and the rounded panel opens in the corner. Preview with ▶ Play, choose a pal, and style it.
3. **Chat as usual:** the pal sits on the prompt bar and reacts to typing, sending, working, done and stopped, with a short line in its own voice.
4. **Stay in control:** pause it on a sensitive conversation, turn it off per site, or change its size. It disappears on its own behind pop-up windows.

| Welcome | Panel | On the chat |
|---|---|---|
| ![Welcome](case-study/images/44-welcome-v2.png) | ![Panel](case-study/images/38-panel-v3-in-page-top-right.png) | ![On the chat](case-study/images/21-extension-v2-on-top-edge.png) |

---

## 9. Risks and mitigations

| Risk | Mitigation |
|---|---|
| Chat sites update their pages and detection breaks | Per-site adapters with fallback selectors; the pal falls back to idle; a hidden debug view for diagnosis |
| The pal becomes distracting | Idle is quiet; it fades on hover; pause per chat; per-site off; four sizes |
| Install anxiety from the permission warning | A plain-language explanation on the welcome page and in the store; minimal permissions; no network code |
| Over-claiming privacy | Promises worded to match the code exactly; deeper changes planned |
| Trademark issues | Sites named only as compatibility; unbranded store imagery |
| Novelty wears off | Many lines per state with no immediate repeats; customisation and naming for ownership |

---

## 10. What's next

**Now (before launch)**
- Test on all eight live sites.
- Add a support email and host the privacy policy.

**Next (v1.1)**
- Structure-only task detection, enabling the stronger "never reads your messages" promise.
- Block internet access in the extension's manifest.
- Open-source the code and link it from the store.

**Later**
- Let pals travel to what they're working on: the reply, the source cards, the image canvas, the code block (already defined in the task flows).
- More pals, seasonal accessories, and community-suggested characters.
- Opt-in, privacy-safe feedback to measure the success signals above.

---

## 11. Reflection

- **The hardest design problem was restraint, not delight.** The most important decisions were about when the pal should *not* act: idle silence, no celebration for quick answers, hiding behind modals, fading on hover.
- **Honesty is a UX feature.** Tying every reaction to a real event, and wording privacy promises to match the code exactly, makes a playful product feel trustworthy.
- **Curation beats configuration.** Fewer, better choices (palettes, sizes, four characters) gave more personality and fewer ugly outcomes than open-ended controls.
- **Look at the real thing.** Most of the quality came from looking at real renders and screenshots and fixing what felt off: flat spins, clashing colours, clipped focus rings.

*A detailed build log with every version is in [case-study.md](case-study.md).*
