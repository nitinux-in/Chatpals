/* Chatpals settings panel on chat pages: clicking the toolbar icon opens the settings as a floating, rounded panel
 * in the top-right corner of the page (Chrome's own popup can't be rounded or repositioned).
 * The panel is an isolated shadow root holding the extension's settings page in an iframe. */
(function () {
  if (window.__chatpalsPanel) return;
  window.__chatpalsPanel = true;

  const SRC = chrome.runtime.getURL('popup/popup.html');
  const ORIGIN = new URL(SRC).origin;
  let host = null, open = false;

  function build() {
    host = document.createElement('div');
    host.id = 'chatpals-panel-host';
    host.style.cssText = 'position:fixed;right:16px;top:16px;z-index:2147483646;';
    const root = host.attachShadow({ mode: 'open' });
    root.innerHTML = `<style>
      :host{all:initial}
      .panel{width:384px;height:560px;max-height:calc(100vh - 32px);transition:height .18s ease;border-radius:20px;overflow:hidden;background:#F5F3EF;
        border:1px solid rgba(0,0,0,.08);box-shadow:0 18px 50px rgba(10,15,40,.28),0 2px 8px rgba(10,15,40,.16);
        transform-origin:top right;animation:in .2s ease-out}
      @media (prefers-color-scheme: dark){.panel{background:#14161D;border-color:rgba(255,255,255,.09)}}
      iframe{border:0;width:100%;height:100%;display:block}
      @keyframes in{from{opacity:0;transform:translateY(-10px) scale(.97)}}
      @media (prefers-reduced-motion: reduce){.panel{animation:none;transition:none}}
    </style>
    <div class="panel" role="dialog" aria-label="Chatpals settings">
      <iframe src="${SRC}?embed=1&chat=${encodeURIComponent(location.host + location.pathname)}" title="Chatpals settings" allow=""></iframe>
    </div>`;
    document.documentElement.appendChild(host);
  }

  function show() {
    if (!host) build(); else host.style.display = '';
    open = true;
    // restart the entrance animation each time it opens
    const p = host.shadowRoot.querySelector('.panel');
    p.style.animation = 'none'; void p.offsetWidth; p.style.animation = '';
    const frame = host.shadowRoot.querySelector('iframe');
    if (frame.contentWindow) frame.contentWindow.postMessage({ type: 'chatpals-chat', key: location.host + location.pathname }, ORIGIN);
  }
  function hide() { if (host) host.style.display = 'none'; open = false; }

  chrome.runtime.onMessage.addListener((msg, _sender, reply) => {
    if (msg && msg.type === 'chatpals-toggle') { open ? hide() : show(); reply({ ok: true }); }
  });
  // the settings page asks to close (its × button or Esc)
  addEventListener('message', e => {
    if (e.origin !== ORIGIN) return;
    if (e.data === 'chatpals-close') hide();
    else if (e.data && e.data.type === 'chatpals-height' && host) {
      host.shadowRoot.querySelector('.panel').style.height = Math.min(+e.data.h || 560, 900) + 'px';
    }
  });
  // click anywhere else on the page, or Esc, closes it
  document.addEventListener('pointerdown', e => { if (open && !e.composedPath().includes(host)) hide(); }, true);
  document.addEventListener('keydown', e => { if (open && e.key === 'Escape') hide(); }, true);
})();
