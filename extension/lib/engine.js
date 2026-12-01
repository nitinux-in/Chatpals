/* Sidekick engine: character registry, state machine, pose blending and one shared animation loop.
 * Characters only describe appearance (markup/css) and poses (pose/apply); they never own timers. */
(function () {
  'use strict';
  const TAU = Math.PI * 2;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  const U = {
    TAU, clamp,
    lerp: (a, b, k) => a + (b - a) * k,
    inOut: p => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2),
    out: p => 1 - Math.pow(1 - p, 3),
    sin: (t, period, phase = 0) => Math.sin((t / period) * TAU + phase),
    /** smooth 0→1→0 over [a, b] */
    bump(x, a, b) { if (x <= a || x >= b) return 0; const s = Math.sin(Math.PI * (x - a) / (b - a)); return s * s; },
    /** linear 0→1 over [a, b] */
    ramp: (x, a, b) => clamp((x - a) / (b - a), 0, 1),
    fade: c => clamp(c * 3, 0, 1),
    n: v => Math.round(v * 100) / 100,
    tf(el, s) { el.setAttribute('transform', s); },
  };

  const STATES = ['idle', 'noticed', 'moving', 'working', 'complete', 'interrupted'];
  const BLEND_MS = 260;
  const rmq = matchMedia('(prefers-reduced-motion: reduce)');
  const avatars = new Set();
  let raf = 0, uid = 0;

  const tick = now => {
    raf = 0;
    avatars.forEach(a => a.frame(now));
    if (avatars.size) raf = requestAnimationFrame(tick);
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };
  rmq.addEventListener('change', () => avatars.forEach(a => (a.dirty = true)));

  // numbers interpolate; anything else (face names etc.) takes the target value
  function mix(a, b, k) {
    const o = {};
    for (const key in b) {
      const va = a[key], vb = b[key];
      o[key] = typeof vb === 'number' && typeof va === 'number' ? va + (vb - va) * k : vb;
    }
    return o;
  }

  // speech bubble: sits beside the character's head (def.bubbleAt, in viewBox units), never over page content
  const BUBBLE_CSS = `
  .sk-bubble{position:absolute;left:0;top:0;transform:translate(0,-100%) scale(.92);transform-origin:12px 100%;opacity:0;
    pointer-events:none;z-index:2;width:max-content;max-width:min(220px,80%);
    background:var(--sk-bubble-bg,#fff);color:var(--sk-bubble-ink,#24201D);border:1px solid var(--sk-bubble-line,rgba(0,0,0,.1));
    border-radius:14px 14px 14px 4px;padding:6px 11px;font:600 13px/1.3 ui-sans-serif,system-ui,-apple-system,sans-serif;
    box-shadow:0 4px 14px rgba(0,0,0,.08);transition:opacity .18s ease,transform .18s ease}
  .sk-bubble.on{opacity:1;transform:translate(0,-100%) scale(1)}
  @media (prefers-reduced-motion: reduce){.sk-bubble{transition:none}}`;
  let bubbleCss = false;

  const injected = new Set();
  function injectCss(def) {
    // styles go into Sidekick.styleRoot when set (e.g. a shadow root on a host page), else the document head
    const target = Sidekick.styleRoot || document.head;
    if (!bubbleCss) {
      const b = document.createElement('style'); b.textContent = BUBBLE_CSS; target.appendChild(b); bubbleCss = true;
    }
    if (injected.has(def.id) || !def.css) return;
    const s = document.createElement('style');
    s.textContent = def.css;
    target.appendChild(s);
    injected.add(def.id);
  }

  class Avatar {
    constructor(host, def, cfg) {
      injectCss(def);
      this.def = def;
      this.host = host;
      const u = `sk${++uid}`;
      host.innerHTML = `<svg class="sk sk-${def.id}" viewBox="${def.viewBox}" aria-hidden="true" focusable="false">${def.markup(u)}</svg>`;
      this.svg = host.firstElementChild;
      this.r = def.bind(this.svg);
      this.state = 'idle';
      this.t0 = performance.now();
      this.prev = null;
      this.onState = null;
      this.setConfig(cfg || {});
      avatars.add(this);
      kick();
    }
    setConfig(cfg) {
      this.cfg = Sidekick.withDefaults(this.def, cfg);
      for (const o of this.def.options) {
        const v = this.cfg[o.key];
        if (o.type === 'color') this.svg.style.setProperty('--' + o.key, v);
        else this.svg.dataset[o.key] = String(v);
      }
      if (this.def.configure) this.def.configure(this.svg, this.cfg);
      this.dirty = true;
    }
    setState(s) {
      const st = this.def.states[s];
      if (!st) return;
      if (s === this.state && !st.duration) return;   // looping states don't restart
      const now = performance.now();
      this.prev = { state: this.state, t0: this.t0, at: now };
      this.state = s;
      this.t0 = now;
      this.dirty = true;
      if (this.onState) this.onState(s);
    }
    frame(now) {
      const st = this.def.states[this.state];
      let t = now - this.t0;
      if (Sidekick.freezeAt != null) {   // debug: ?t=ms pins every avatar at that moment of its state
        this.def.apply(this.r, this.def.pose(this.state, Sidekick.freezeAt, this.cfg), this);
        return;
      }
      if (st.duration && t >= st.duration) { this.setState(st.next || 'idle'); return this.frame(now); }
      const reduced = rmq.matches;
      if (reduced) {
        if (!this.dirty) return;          // static pose per state, render once
        this.prev = null;
        t = st.still || 0;
      }
      let p = this.def.pose(this.state, t, this.cfg);
      if (this.prev && !reduced) {
        const k = (now - this.prev.at) / BLEND_MS;
        if (k < 1) p = mix(this.def.pose(this.prev.state, now - this.prev.t0, this.cfg), p, U.out(k));
        else this.prev = null;
      }
      this.def.apply(this.r, p, this);
      this.dirty = false;
    }
    /** Show a short line in a bubble beside the head. text=null hides it. ms=Infinity keeps it up. */
    say(text, ms = 2200) {
      if (!this.bubble) {
        this.bubble = document.createElement('div');
        this.bubble.className = 'sk-bubble';
        this.bubble.setAttribute('aria-hidden', 'true');   // the page announces status separately
        if (getComputedStyle(this.host).position === 'static') this.host.style.position = 'relative';
        this.host.appendChild(this.bubble);
      }
      clearTimeout(this.bubbleTimer);
      const b = this.bubble;
      if (!text) { b.classList.remove('on'); return; }
      b.textContent = text;
      // map the head anchor from SVG units to host pixels, then keep the bubble inside the host
      const [ax, ay] = this.def.bubbleAt || [200, 40];
      const pt = this.svg.createSVGPoint(); pt.x = ax; pt.y = ay;
      const ctm = this.svg.getScreenCTM();
      const hr = this.host.getBoundingClientRect();
      let left = 0, top = 40;
      if (ctm) { const s = pt.matrixTransform(ctm); left = s.x - hr.left; top = s.y - hr.top; }
      const bw = b.offsetWidth, bh = b.offsetHeight;
      left = clamp(left, 4, Math.max(4, hr.width - bw - 4));
      top = clamp(top, bh + 4, hr.height);
      b.style.left = left + 'px'; b.style.top = top + 'px';
      b.classList.remove('on'); void b.offsetWidth; b.classList.add('on');
      if (ms !== Infinity) this.bubbleTimer = setTimeout(() => b.classList.remove('on'), ms);
    }
    destroy() { clearTimeout(this.bubbleTimer); avatars.delete(this); this.host.innerHTML = ''; this.bubble = null; }
  }

  window.Sidekick = {
    U, STATES, Avatar,
    characters: {}, order: [],
    register(def) { this.characters[def.id] = def; this.order.push(def.id); },
    withDefaults(def, cfg) {
      const o = {};
      def.options.forEach(x => (o[x.key] = cfg && cfg[x.key] !== undefined ? cfg[x.key] : x.default));
      return o;
    },
    get reducedMotion() { return rmq.matches; },
  };
})();
