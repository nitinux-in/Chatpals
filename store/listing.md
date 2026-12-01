# Chatpals: Chrome Web Store submission text

Copy each block into the matching field in the Chrome Web Store Developer Dashboard.
Fill in the two placeholders first: **[your support email]** and **[privacy policy URL]**.

---

## Store listing tab

**Name**
Chatpals

**Summary** (max 132 characters)
A little pal you design that sits on your AI chat box and reacts as you chat. Private by design: nothing leaves your computer.

**Category**
Fun (or Productivity)

**Description**

Meet Chatpals: a tiny companion that lives on the chat box of your favourite AI assistant.

Pick a pal, dress it up, and it reacts while you chat:
• It notices when you start typing
• It heads off to work when you send a message
• It gets busy while the reply is written: typing, painting, digging, depending on the task
• It celebrates when the reply is done
• It looks startled if you press Stop

FOUR PALS, EACH WITH A PERSONALITY
• Bruno the bear: cozy and unhurried
• Dex the dino: all business, tie included
• Mochi the cat: lazy, curious, does things on its own terms
• Biscuit the dog: eager and loyal, with a name tag you can change

Change colours, accessories and size, or pause your pal on any conversation.

WORKS WITH
ChatGPT, Gemini, Claude, Copilot, Perplexity, DeepSeek, Le Chat and Grok.

PRIVATE BY DESIGN
• Nothing leaves your computer. Chatpals has no internet connection of its own.
• No account, no tracking, no ads.
• It never saves your chats.

ABOUT CHROME'S PERMISSION WARNING
Chrome will say Chatpals can "read and change your data" on these chat sites. Chrome shows this for any extension that draws something on a website. Chatpals uses it only to find the chat box, see when a reply starts and finishes, and notice a few keywords in what you send to guess the kind of task. All of that happens on your device and is never stored or sent.

Chatpals is an independent project and is not affiliated with OpenAI, Google, Anthropic, Microsoft, Perplexity, DeepSeek, Mistral or xAI.

**Support / contact email**
[your support email]

---

## Privacy practices tab

**Single purpose description**
Chatpals shows an animated companion on the chat box of supported AI chat websites that reacts to what is happening in the chat (typing, sending, a reply being written, a reply finishing, or stopping).

**Permission justification: storage**
Saves the user's Chatpals settings (chosen character, colours, accessories, size, which sites it shows on, and conversations where it is paused). No browsing or chat data is stored.

**Permission justification: host permissions (content scripts on the listed chat sites)**
Needed to draw the companion on those pages, find the chat input box to position it, and detect when the user sends a message and when the site's reply starts and finishes, so the companion can react. The extension runs only on the listed AI chat sites. Page content is used only in the moment on the user's device and is never stored or transmitted.

**Are you using remote code?**
No, I am not using remote code. (All JavaScript is packaged with the extension. No `eval`, no scripts loaded from servers.)

**Data usage: what user data do you collect?**
Leave every category unchecked:
- Personally identifiable information: No
- Health information: No
- Financial and payment information: No
- Authentication information: No
- Personal communications: No (message text is checked for keywords on-device at the moment of sending and immediately discarded; it is never collected, stored or transmitted)
- Location: No
- Web history: No
- User activity: No
- Website content: No (read on-device only to choose the animation; never collected, stored or transmitted)

**Certifications** (tick all three)
- I do not sell or transfer user data to third parties, outside of the approved use cases
- I do not use or transfer user data for purposes that are unrelated to my item's single purpose
- I do not use or transfer user data to determine creditworthiness or for lending purposes

**Privacy policy URL**
[privacy policy URL]

---

## Hosting the privacy policy

The store needs a public web address for the policy. The page is already written: `extension/pages/privacy.html` (it also opens from the Privacy section inside the extension).

Easiest free option: create a public GitHub repository, upload `privacy.html` and `pages.css` from `extension/pages/`, and turn on GitHub Pages in the repository settings. The address will look like `https://<your-username>.github.io/<repo>/privacy.html`. Paste that into the field above.

Before publishing, replace **[your support email]** inside `privacy.html` too.
