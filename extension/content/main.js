/* Chatpals content script: lives beside the chat composer and reacts only to real page events.
 *   typing in the composer          → noticed
 *   message sent                    → moving (or stays noticed for a quick question) until the reply starts
 *   reply streaming (Stop visible)  → working; the task type is refined from what actually appears in the reply
 *   reply finished                  → complete (quick questions: back to idle with a quiet line)
 *   you pressed Stop                → interrupted
 * Nothing here reads or sends your conversation anywhere; the prompt text is only matched against keywords locally. */
(async function () {
  const S = window.Sidekick;
  const TEST = !!window.SIDEKICK_TEST;   // set only by extension/test/mock.html
  const hostname = (TEST && window.SIDEKICK_TEST_HOST) || location.hostname;
  const site = (window.SidekickAdapters || []).find(a => a.match.test(hostname));
  if (!S || !site || document.getElementById('sidekick-ext-host')) return;

  const BUBBLE_MS = { noticed: 1800, moving: 2400, working: 2800, complete: 2400, interrupted: 2000 };
  const NO_STREAM_GIVE_UP_MS = 15000;

  // ---------- overlay in a shadow root: page styles can't reach it, it can't affect the page ----------
  const host = document.createElement('div');
  host.id = 'sidekick-ext-host';
  host.style.cssText = 'position:fixed;left:0;top:0;width:0;height:0;z-index:2147483000;pointer-events:none;';
  const root = host.attachShadow({ mode: 'open' });
  root.innerHTML = `<style>
    :host{all:initial}
    .wrap{--sk-bubble-bg:#fff;--sk-bubble-ink:#24201D;--sk-bubble-line:#E3D8CE}
    .wrap.sk-dark{--sk-bubble-bg:#3A3A3F;--sk-bubble-ink:#F4F4F5;--sk-bubble-line:#55555C}
    .box{position:fixed;left:0;top:0;width:240px;height:170px;opacity:0;transition:opacity .25s ease;pointer-events:none}
    .box.on{opacity:1}
    .box.on.peek{opacity:.18}   /* pointer is over the sidekick: get out of the way of the text behind it */
    .box svg.sk{position:absolute;left:0;bottom:0;width:var(--size,96px);height:var(--size,96px);overflow:visible}
    .box .sk-bubble{max-width:200px}
    .dbg{position:fixed;left:10px;bottom:10px;font:11px/1.45 ui-monospace,Menlo,monospace;background:rgba(20,20,24,.88);
      color:#fff;padding:8px 10px;border-radius:8px;white-space:pre;pointer-events:none}
    @media (prefers-reduced-motion: reduce){.box{transition:none}}
  </style><div class="wrap"><div class="box"></div><div class="dbg" hidden></div></div>`;
  document.documentElement.appendChild(host);
  S.styleRoot = root;
  const wrap = root.querySelector('.wrap'), box = root.querySelector('.box'), dbg = root.querySelector('.dbg');

  // ---------- settings ----------
  let settings = await window.SidekickSettings.load();
  let avatar = null;
  const chatKey = () => window.SidekickSettings.chatKey();
  const enabled = () => settings.sites[site.id] !== false && !(settings.paused || []).includes(chatKey());

  function mount() {
    const id = S.characters[settings.selected] ? settings.selected : 'bear';
    if (avatar && avatar.def.id === id) { avatar.setConfig(settings.configs[id]); return; }
    if (avatar) avatar.destroy();
    avatar = new S.Avatar(box, S.characters[id], settings.configs[id]);
    avatar.svg.setAttribute('preserveAspectRatio', 'xMidYMax meet');   // feet on the prompt bar, whatever the drawing's shape
    avatar.onState = s => {
      if (TEST) console.log(`[sidekick] state=${s} task=${task || '-'}`);
      if (s === 'idle') avatar.say(null);
      else avatar.say(S.line(avatar.def, s, task || 'default'), BUBBLE_MS[s]);
    };
  }
  window.SidekickSettings.onChange(async () => { settings = await window.SidekickSettings.load(); mount(); place(); });

  // ---------- placement: beside the composer, or perched above its right end when there's no room ----------
  let lastPos = '';
  const show = on => {
    if (box.classList.contains('on') === on) return;
    box.classList.toggle('on', on);
    if (TEST) console.log(`[sidekick] visible=${on}`);
  };

  // Our overlay sits above everything, so it must hide itself whenever the composer isn't really on screen:
  // a settings modal, a dimmed backdrop, or a menu/popover opening where the pal sits.
  const POPUP_SEL = 'dialog[open],[aria-modal="true"],[role="dialog"],[role="alertdialog"],[role="menu"],[role="listbox"]';
  const isShown = el => { const s = getComputedStyle(el); return s.display !== 'none' && s.visibility !== 'hidden' && el.getClientRects().length > 0; };
  function covered(frame, r, palX, palY) {
    // 1) is the composer itself what's on top? (our overlay ignores the pointer, so elementFromPoint looks through it)
    const y = r.top + Math.min(r.height / 2, 20);
    let seen = 0, tried = 0;
    for (const x of [r.left + r.width * 0.25, r.left + r.width * 0.5, r.right - 30]) {
      if (x < 0 || y < 0 || x >= innerWidth || y >= innerHeight) continue;
      tried++;
      const el = document.elementFromPoint(x, y);
      if (el && (frame.contains(el) || el.contains(frame))) seen++;
    }
    if (tried && !seen) return true;
    // 2) an open modal that the composer isn't part of
    for (const d of document.querySelectorAll('dialog[open],[aria-modal="true"]')) if (!d.contains(frame) && isShown(d)) return true;
    // 3) a menu or popover sitting where the pal would be drawn
    if (palX >= 0 && palY >= 0 && palX < innerWidth && palY < innerHeight) {
      const at = document.elementFromPoint(palX, palY);
      if (at && !frame.contains(at) && at.closest(POPUP_SEL)) return true;
    }
    return false;
  }

  function place() {
    const comp = site.composer();
    if (!enabled() || !comp) { show(false); return; }
    const frameEl = site.frame(comp);
    const r = frameEl.getBoundingClientRect();
    if (r.width < 50 || r.bottom < 0 || r.top > innerHeight) { show(false); return; }
    const W = innerWidth;
    // sit on the composer's top edge, near its right end, feet just overlapping the edge
    const scale = +settings.size || 1;
    const size = Math.round((W >= 900 ? 88 : 72) * scale);
    const left = r.right - size - 20;
    const bottom = r.top + 6;
    const width = Math.max(size, Math.min(size + 150, W - left - 6));   // room for the bubble to the right
    const height = size + 84;                                            // room for the bubble above
    if (covered(frameEl, r, left + size / 2, bottom - size / 2)) { show(false); return; }
    const pos = `${Math.round(left)},${Math.round(bottom)},${size},${Math.round(width)}`;
    if (pos !== lastPos) {
      lastPos = pos;
      box.style.left = left + 'px';
      box.style.top = (bottom - height) + 'px';
      box.style.width = width + 'px';
      box.style.height = height + 'px';
      box.style.setProperty('--size', size + 'px');
    }
    show(true);
  }

  // ---------- theme: follow the site's own light/dark mode ----------
  function siteIsDark() {
    const cls = (document.documentElement.className + ' ' + (document.body ? document.body.className : '')).toLowerCase();
    if (/\bdark(-theme|-mode)?\b/.test(cls)) return true;
    if (/\blight(-theme|-mode)?\b/.test(cls)) return false;
    for (const el of [document.body, document.documentElement]) {
      if (!el) continue;
      const m = getComputedStyle(el).backgroundColor.match(/[\d.]+/g);
      if (m && (m.length < 4 || +m[3] > 0.5)) return 0.299 * m[0] + 0.587 * m[1] + 0.114 * m[2] < 128;
    }
    return matchMedia('(prefers-color-scheme: dark)').matches;
  }
  const applyTheme = () => wrap.classList.toggle('sk-dark', siteIsDark());

  // ---------- behaviour, driven by real events ----------
  let phase = 'idle';            // idle | typing | submitted | streaming
  let task = null, stopClicked = false, typingTimer = 0, submitTimer = 0;
  const text = el => (el ? (el.value !== undefined ? el.value : el.innerText || '') : '').trim();
  const set = s => avatar && avatar.setState(s);

  function onTyping() {
    if (!enabled()) return;
    if (phase === 'submitted' || phase === 'streaming') return;
    clearTimeout(typingTimer);
    if (!text(site.composer())) { if (phase === 'typing') { phase = 'idle'; set('idle'); } return; }
    phase = 'typing'; set('noticed');
    typingTimer = setTimeout(() => { if (phase === 'typing') { phase = 'idle'; set('idle'); } }, 1800);
  }

  function onSubmit(prompt) {
    if (!enabled()) return;
    if (phase === 'submitted' || phase === 'streaming' || !prompt) return;
    clearTimeout(typingTimer);
    task = S.detectTask(prompt);
    stopClicked = false;
    phase = 'submitted';
    set(task === 'quick' ? 'noticed' : 'moving');
    // if no reply ever starts, don't pretend anything is happening
    submitTimer = setTimeout(() => { if (phase === 'submitted') { phase = 'idle'; task = null; set('idle'); } }, NO_STREAM_GIVE_UP_MS);
  }

  // refine the task from what has actually appeared in the reply (never downgrade a specific task)
  function refine() {
    const resp = site.lastResponse();
    if (!resp) return;
    let next = task || 'quick';
    if (resp.querySelector('pre')) next = 'coding';
    else if ([...resp.querySelectorAll('img')].some(i => i.naturalWidth >= 256 || i.width >= 200)) next = 'image';
    else if (resp.querySelector('table, canvas')) next = 'data';
    else if (resp.querySelectorAll('a[href^="http"]').length >= 3) next = 'research';
    else if (next === 'quick' && (resp.innerText || '').length > 700) next = 'writing';
    if (next !== task && (task === null || task === 'quick' || task === 'writing')) {
      task = next;
      if (avatar && avatar.state === 'working') avatar.say(S.line(avatar.def, 'working', task), BUBBLE_MS.working);
    }
  }

  function poll() {
    if (!enabled() && phase !== 'idle') { phase = 'idle'; task = null; stopClicked = false; clearTimeout(submitTimer); set('idle'); }
    const comp = site.composer();
    const streaming = enabled() && site.isStreaming(comp);
    if (streaming && phase !== 'streaming') {
      clearTimeout(submitTimer);
      if (!task) task = 'quick';            // e.g. "regenerate", which we didn't see being typed
      phase = 'streaming';
      set('working');
    }
    if (streaming) refine();
    if (!streaming && phase === 'streaming') {
      phase = 'idle';
      if (stopClicked) set('interrupted');
      else if (task === 'quick') { set('idle'); avatar && avatar.say(S.line(avatar.def, 'complete', 'quick'), BUBBLE_MS.complete); }
      else set('complete');
      task = null; stopClicked = false;
    }
    if (!dbg.hidden) {
      dbg.textContent = `Chatpals · ${site.name}\ncomposer: ${comp ? 'found' : 'NOT FOUND'}\nstop button: ${streaming ? 'visible' : '-'}\n` +
        `phase: ${phase}\ntask: ${task || '-'}\nstate: ${avatar ? avatar.state : '-'}\ntheme: ${siteIsDark() ? 'dark' : 'light'}`;
    }
  }

  // ---------- listeners (capture phase, read-only: we never block or alter the site's own handling) ----------
  document.addEventListener('input', e => { if (site.isComposerTarget(e.target)) onTyping(); }, true);
  document.addEventListener('keydown', e => {
    if (e.altKey && e.shiftKey && (e.key === 'K' || e.key === 'k')) { dbg.hidden = !dbg.hidden; return; }
    if (e.key === 'Enter' && !e.shiftKey && !e.isComposing && site.isComposerTarget(e.target)) onSubmit(text(site.composer()));
  }, true);
  document.addEventListener('click', e => {
    setTimeout(place, 60);           // clicks often open a modal or menu: re-check right away
    if (phase === 'streaming' && site.isStop(e.target)) { stopClicked = true; return; }
    if (site.isSend(e.target)) onSubmit(text(site.composer()));
  }, true);

  // the overlay never takes clicks, so watch the pointer ourselves and fade when it's over the character
  addEventListener('pointermove', e => {
    const svg = box.querySelector('svg.sk');
    if (!svg || !box.classList.contains('on')) return;
    const r = svg.getBoundingClientRect();
    const over = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
    if (box.classList.contains('peek') !== over) box.classList.toggle('peek', over);
  }, { passive: true });

  let rafPending = false;
  const schedulePlace = () => { if (!rafPending) { rafPending = true; requestAnimationFrame(() => { rafPending = false; place(); }); } };
  addEventListener('resize', schedulePlace, { passive: true });
  addEventListener('scroll', schedulePlace, { passive: true, capture: true });

  mount();
  applyTheme();
  place();
  setInterval(poll, 250);
  setInterval(place, 250);          // the composer moves as the SPA re-renders; modals open and close
  setInterval(applyTheme, 1000);
})();
