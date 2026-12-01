/* Site adapters: the only site-specific code. Each lists fallback selectors, tried in order, because these sites
 * change their markup often. If a selector stops matching, the sidekick falls back to staying home and reacting
 * to typing only. Press Alt+Shift+K on the page to see what's being detected. */
(function () {
  const visible = el => !!el && el.isConnected && (el.offsetParent !== null || el.getClientRects().length > 0);
  const first = (sels, root = document) => {
    for (const s of sels) {
      for (const el of root.querySelectorAll(s)) if (visible(el)) return el;
    }
    return null;
  };
  const last = (sels, root = document) => {
    for (const s of sels) {
      const all = root.querySelectorAll(s);
      if (all.length) return all[all.length - 1];
    }
    return null;
  };

  function make(def) {
    return {
      ...def,
      composer() { return first(def.composerSel); },
      /** the visible box around the composer, used to position the sidekick */
      frame(comp) {
        for (const s of def.frameSel) { const f = comp.closest(s); if (f && visible(f)) return f; }
        return comp.parentElement || comp;
      },
      /** searched near the composer first, so unrelated "Stop" buttons elsewhere don't count */
      stopButton(comp) {
        const near = comp && (comp.closest('form') || this.frame(comp).parentElement);
        return (near && first(def.stopSel, near)) || first(def.stopSel.slice(0, def.strictStop));
      },
      // a visible Stop button, or (where a site marks it) an element that says a reply is streaming
      isStreaming(comp) { return !!this.stopButton(comp) || !!(def.streamingSel && first(def.streamingSel)); },
      lastResponse() { return last(def.responseSel); },
      isComposerTarget(t) { return !!(t && t.closest && def.composerSel.some(s => t.closest(s))); },
      isSend(t) { return !!(t && t.closest && def.sendSel.some(s => t.closest(s))); },
      isStop(t) { return !!(t && t.closest && def.stopSel.some(s => t.closest(s))); },
    };
  }

  window.SidekickAdapters = [
    make({
      id: 'chatgpt', name: 'ChatGPT',
      match: /(^|\.)chatgpt\.com$|(^|\.)chat\.openai\.com$/,
      composerSel: ['#prompt-textarea', 'form textarea[name="prompt-textarea"]', 'form div[contenteditable="true"]'],
      frameSel: ['[data-type="unified-composer"]', 'form'],
      sendSel: ['button[data-testid="send-button"]', '#composer-submit-button', 'button[aria-label*="send" i]'],
      stopSel: ['button[data-testid="stop-button"]', 'button[aria-label*="stop streaming" i]', 'button[aria-label*="stop" i]'],
      strictStop: 2,   // page-wide search only uses the specific selectors
      responseSel: ['[data-message-author-role="assistant"]', 'article [data-message-author-role]'],
    }),
    make({
      id: 'gemini', name: 'Gemini',
      match: /(^|\.)gemini\.google\.com$/,
      composerSel: ['rich-textarea .ql-editor', '.ql-editor[contenteditable="true"]', 'div[contenteditable="true"][role="textbox"]'],
      frameSel: ['input-area-v2', '.input-area-container', '[class*="input-area"]', 'form'],
      sendSel: ['button.send-button', 'button[aria-label*="send" i]'],
      stopSel: ['button.send-button.stop', 'button[aria-label*="stop response" i]', 'button[aria-label*="stop" i]'],
      strictStop: 2,
      responseSel: ['model-response', '.model-response-text', 'message-content'],
    }),
    make({
      id: 'claude', name: 'Claude',
      match: /(^|\.)claude\.ai$/,
      composerSel: ['div.ProseMirror[contenteditable="true"]', 'fieldset div[contenteditable="true"]', 'div[contenteditable="true"][role="textbox"]'],
      frameSel: ['fieldset', '[data-testid="chat-input"]', 'form'],
      sendSel: ['button[aria-label*="send" i]'],
      stopSel: ['button[aria-label*="stop" i]'],
      strictStop: 1,
      streamingSel: ['[data-is-streaming="true"]'],
      responseSel: ['.font-claude-response', '.font-claude-message', '[data-is-streaming]'],
    }),
    make({
      id: 'copilot', name: 'Copilot',
      match: /(^|\.)copilot\.microsoft\.com$/,
      composerSel: ['textarea#userInput', 'textarea[placeholder]', 'div[contenteditable="true"][role="textbox"]'],
      frameSel: ['form', '[class*="composer" i]', '[class*="input" i]'],
      sendSel: ['button[aria-label*="submit" i]', 'button[aria-label*="send" i]'],
      stopSel: ['button[aria-label*="stop" i]', 'button[title*="stop" i]'],
      strictStop: 1,
      responseSel: ['[data-content="ai-message"]', '[class*="ai-message" i]'],
    }),
    make({
      id: 'perplexity', name: 'Perplexity',
      match: /(^|\.)perplexity\.ai$/,
      composerSel: ['#ask-input', 'textarea[placeholder*="ask" i]', 'div[contenteditable="true"][role="textbox"]', 'textarea'],
      frameSel: ['form', '[class*="rounded-2xl"]', '[class*="input" i]'],
      sendSel: ['button[aria-label*="submit" i]', 'button[aria-label*="send" i]'],
      stopSel: ['button[aria-label*="stop" i]', 'button[data-testid*="stop" i]'],
      strictStop: 2,
      responseSel: ['[id^="markdown-content"]', '.prose'],
    }),
    make({
      id: 'deepseek', name: 'DeepSeek',
      match: /(^|\.)chat\.deepseek\.com$/,
      composerSel: ['textarea#chat-input', 'textarea'],
      frameSel: ['form', '[class*="input" i]'],
      sendSel: ['button[aria-label*="send" i]'],   // DeepSeek's send control is unlabeled; Enter is still caught
      stopSel: ['button[aria-label*="stop" i]', 'div[role="button"][aria-label*="stop" i]'],
      strictStop: 1,
      responseSel: ['.ds-markdown', '[class*="markdown" i]'],
    }),
    make({
      id: 'mistral', name: 'Le Chat',
      match: /(^|\.)chat\.mistral\.ai$/,
      composerSel: ['textarea', 'div.ProseMirror[contenteditable="true"]', 'div[contenteditable="true"]'],
      frameSel: ['form', '[class*="composer" i]'],
      sendSel: ['button[aria-label*="send" i]', 'button[type="submit"]'],
      stopSel: ['button[aria-label*="stop" i]'],
      strictStop: 1,
      responseSel: ['[data-message-author-role="assistant"]', '.prose', '[class*="markdown" i]'],
    }),
    make({
      id: 'grok', name: 'Grok',
      match: /(^|\.)grok\.com$/,
      composerSel: ['textarea', 'div.ProseMirror[contenteditable="true"]', 'div[contenteditable="true"]'],
      frameSel: ['form', '[class*="query-bar" i]'],
      sendSel: ['button[type="submit"]', 'button[aria-label*="submit" i]', 'button[aria-label*="send" i]'],
      stopSel: ['button[aria-label*="stop" i]'],
      strictStop: 1,
      responseSel: ['.response-content-markdown', '.message-bubble', '[class*="markdown" i]'],
    }),
  ];
})();
