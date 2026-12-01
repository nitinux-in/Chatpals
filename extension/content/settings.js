/* Shared settings (content script + popup). Stored in chrome.storage.sync so the sidekick follows you across devices. */
(function () {
  const KEY = 'sidekick';
  const DEFAULTS = { selected: 'bear', configs: {}, sites: { chatgpt: true, gemini: true }, size: 1, paused: [] };
  const MAX_PAUSED = 40;   // chats where the pal is paused (host + path), newest first
  // pal size on the chat page, as a multiple of the base size (88px on wide windows, 72px on narrow ones)
  const SIZES = { Small: 0.8, Medium: 1, Large: 1.3, 'Extra large': 1.6 };

  window.SidekickSettings = {
    DEFAULTS, SIZES, MAX_PAUSED,
    chatKey: (loc = location) => loc.host + loc.pathname,
    async load() {
      try {
        const got = await chrome.storage.sync.get(KEY);
        const s = got[KEY] || {};
        return { ...DEFAULTS, ...s, sites: { ...DEFAULTS.sites, ...(s.sites || {}) }, configs: { ...(s.configs || {}) },
          paused: Array.isArray(s.paused) ? s.paused : [] };
      } catch (_) {
        return { ...DEFAULTS };
      }
    },
    async save(settings) {
      try { await chrome.storage.sync.set({ [KEY]: settings }); } catch (_) {}
    },
    onChange(fn) {
      chrome.storage.onChanged.addListener((changes, area) => {
        if (area === 'sync' && changes[KEY]) fn();
      });
    },
  };
})();
