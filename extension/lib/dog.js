/* Biscuit the Dog: eager and loyal. Sits facing you; spins (chases tail) on a turntable: every part has a
 * sideways position and a depth, swings around the vertical axis, and is re-stacked by depth. Face features sit on
 * the head like a sphere, so they slide round and disappear as it turns away. */
(function () {
  const { U } = Sidekick;
  const { TAU, n } = U;
  const AXIS = 200;

  const css = `
  .sk-dog{--cd:color-mix(in oklab,var(--coat) 80%,#4a2408);--body:color-mix(in oklab,var(--coat) 94%,#6b3a10);
    --chest:color-mix(in oklab,var(--coat) 86%,#c0601a);--muz:color-mix(in oklab,var(--coat) 76%,#3a1d08);
    --tailc:color-mix(in oklab,var(--coat) 55%,#2a1405);--earin:color-mix(in oklab,var(--coat) 80%,white)}
  .sk-dog .coat{fill:var(--coat)} .sk-dog .cd{fill:var(--cd)} .sk-dog .body{fill:var(--body)} .sk-dog .chest{fill:var(--chest)}
  .sk-dog .muz{fill:var(--muz)} .sk-dog .earin{fill:var(--earin)}
  .sk-dog .tail{stroke:var(--tailc);fill:none;stroke-width:26;stroke-linecap:round}
  .sk-dog .brows{stroke:var(--cd);stroke-width:5;stroke-linecap:round;fill:none}
  .sk-dog .collar{stroke:var(--collarColor);fill:none;stroke-width:11;stroke-linecap:round}
  .sk-dog .plate{fill:#F2C14E;stroke:#C9962A;stroke-width:2}
  .sk-dog .tagText{font:800 13.5px/1 ui-rounded,"SF Pro Rounded",system-ui,sans-serif;fill:#5E3F0C;letter-spacing:.2px}
  .sk-dog .dirt{fill:var(--cd)}
  .sk-dog[data-collar=false] .collarG{display:none}`;

  // the coat-coloured crescent under each eye reads as cheeks pushed up by a smile
  const EYE = `<ellipse rx="15" ry="14" fill="#fff"/><circle class="pupil" r="6.5" fill="#141414"/>
    <ellipse class="coat" cy="14" rx="18" ry="7"/>`;

  // tt = turntable part: data-x (where it sits across the body), data-z (depth, + toward you), data-r (how much
  // width it keeps when seen edge-on). mode: surface = painted on the front (squashes + fades), slide = moves only.
  const tt = (x, z, r, inner, extra = '', cls = '') => `<g class="tt ${cls}" data-x="${x}" data-z="${z}" data-r="${r}" ${extra}>${inner}</g>`;
  // sf = feature on the head "sphere" (radius data-R around the axis)
  const sf = (x, R, inner) => `<g class="sf" data-x="${x}" data-rr="${R}">${inner}</g>`;

  const markup = () => `
  <ellipse class="shadow" cx="200" cy="357" rx="100" ry="7" fill="rgba(60,40,20,.15)"/>
  <g class="rig">
    ${tt(200, -34, 1, '<path class="tail"/>', 'data-mode="slide-mirror"')}
    ${tt(147, -12, .6, '<rect class="cd" x="120" y="284" width="54" height="72" rx="26"/>')}
    ${tt(253, -12, .6, '<rect class="cd" x="226" y="284" width="54" height="72" rx="26"/>')}
    ${tt(127, 8, .6, '<rect class="cd" x="108" y="342" width="38" height="14" rx="7"/>')}
    ${tt(273, 8, .6, '<rect class="cd" x="254" y="342" width="38" height="14" rx="7"/>')}
    ${tt(200, 0, .72, '<path class="body" d="M166 178L234 178C242 240 248 300 252 356L148 356C152 300 158 240 166 178Z"/>')}
    ${tt(200, 32, 0, '<path class="chest" d="M178 284Q200 270 222 284L226 356L174 356Z"/>', 'data-mode="surface"')}
    ${tt(175, 26, .7, '<g class="legL"><rect class="body" x="160" y="276" width="30" height="72" rx="12"/><rect class="cd" x="154" y="340" width="40" height="16" rx="8"/></g>')}
    ${tt(225, 26, .7, '<g class="legR"><rect class="body" x="210" y="276" width="30" height="72" rx="12"/><rect class="cd" x="206" y="340" width="40" height="16" rx="8"/></g>')}
    ${tt(200, 4, .78, '<path class="collar" d="M166 196Q200 216 234 196"/>', '', 'collarG')}
    ${tt(200, 40, 0, `<circle cx="200" cy="209" r="4" fill="none" stroke="#C9962A" stroke-width="2.4"/>
        <rect class="plate" x="170" y="212" width="60" height="23" rx="7"/>
        <text class="tagText" x="200" y="224" text-anchor="middle" dominant-baseline="central">Biscuit</text>`, 'data-mode="surface"', 'collarG')}
    ${tt(200, 12, 1, `<g class="head">
      ${tt(160, -8, .3, '<g class="earL"><path d="M-22 14L-6-50L24-6Z" class="cd"/><path class="earin" d="M-10 6L-4-28L12-4Z"/></g>')}
      ${tt(240, -8, .3, '<g class="earR"><path d="M22 14L6-50L-24-6Z" class="cd"/><path class="earin" d="M10 6L4-28L-12-4Z"/></g>')}
      ${tt(146, -6, .9, '<circle cx="146" cy="160" r="23" class="coat"/>')}
      ${tt(254, -6, .9, '<circle cx="254" cy="160" r="23" class="coat"/>')}
      ${tt(200, 0, 1, '<circle cx="200" cy="140" r="62" class="coat"/>')}
      ${tt(200, 60, 1, `<g class="face">
        ${sf(178, 62, '<path class="brows browL" d="M166 106L190 97"/>')}
        ${sf(222, 62, '<path class="brows browR" d="M234 106L210 97"/>')}
        ${sf(182, 62, `<g class="eyeL">${EYE}</g>`)}
        ${sf(218, 62, `<g class="eyeR">${EYE}</g>`)}
        ${sf(163, 62, '<ellipse cx="163" cy="150" rx="11" ry="6.5" fill="#F28B8B" opacity=".5"/>')}
        ${sf(237, 62, '<ellipse cx="237" cy="150" rx="11" ry="6.5" fill="#F28B8B" opacity=".5"/>')}
        ${sf(200, 72, `<circle cx="200" cy="166" r="33" class="muz"/>
          <path class="mouth" fill="#5A2418"/>
          <path class="grin" d="M181 163Q185 169 190 167M219 163Q215 169 210 167" stroke="#3A1A10" stroke-width="3" stroke-linecap="round" fill="none"/>
          <g class="tongue"><rect x="-9" width="18" height="30" rx="9" fill="#EE6F6F"/><path d="M0 5V18" stroke="#C94F4F" stroke-width="2.5" stroke-linecap="round"/></g>
          <ellipse cx="200" cy="146" rx="14" ry="10" fill="#151515"/><ellipse cx="195" cy="142" rx="4" ry="2.5" fill="#fff" opacity=".35"/>`)}
      </g>`, 'data-mode="none"')}
    </g>`, 'data-mode="slide"')}
    ${tt(200, 100, 1, '<g class="dirt"><circle r="5"/><circle r="4"/><circle r="6"/></g>', 'data-mode="none"')}
  </g>`;

  const parts = list => list.map(g => ({
    g, x: +g.dataset.x, z: +g.dataset.z, r: +g.dataset.r, mode: g.dataset.mode || 'scale',
  }));

  function bind(svg) {
    const q = s => svg.querySelector(s);
    const head = q('.head');
    return {
      rig: q('.rig'), shadow: q('.shadow'), head,
      earL: q('.earL'), earR: q('.earR'), earIn: [...svg.querySelectorAll('.earin')],
      eyeL: q('.eyeL'), eyeR: q('.eyeR'), pupL: q('.eyeL .pupil'), pupR: q('.eyeR .pupil'),
      brows: [...svg.querySelectorAll('.brows')], mouth: q('.mouth'), tongue: q('.tongue'), tail: q('.tail'),
      legL: q('.legL'), legR: q('.legR'), dirt: [...svg.querySelectorAll('.dirt circle')],
      body: parts([...q('.rig').children].filter(g => g.classList.contains('tt'))),
      headParts: parts([...head.children].filter(g => g.classList.contains('tt'))),
      features: [...svg.querySelectorAll('.sf')].map(g => ({ g, x: +g.dataset.x, R: +g.dataset.rr })),
    };
  }

  function order(parent, nodes) {
    const kids = parent.children;
    let same = kids.length === nodes.length;
    for (let i = 0; same && i < nodes.length; i++) if (kids[i] !== nodes[i]) same = false;
    if (!same) nodes.forEach(x => parent.appendChild(x));
  }

  // swing each part around the vertical axis by `yaw`, then re-stack by depth
  function turn(parent, list, yaw) {
    const c = Math.cos(yaw), s = Math.sin(yaw), side = Math.sign(c) || 1;
    const stack = list.map(o => {
      const X = o.x - AXIS, dx = X * (c - 1) + o.z * s;
      if (o.mode === 'none') { /* positioned by its own children */ }
      else if (o.mode === 'slide') U.tf(o.g, `translate(${n(dx)} 0)`);
      else {
        const sx = o.mode === 'surface' ? Math.max(c, 0.01) : o.mode === 'slide-mirror' ? side : side * Math.max(Math.abs(c), o.r);
        U.tf(o.g, `translate(${n(o.x + dx)} 0) scale(${n(sx)} 1) translate(${-o.x} 0)`);
        if (o.mode === 'surface') o.g.style.opacity = n(U.fade(c));
      }
      return { g: o.g, z: -X * s + o.z * c };
    }).sort((a, b) => a.z - b.z);
    order(parent, stack.map(o => o.g));
  }

  function apply(r, p) {
    const yaw = p.spin, c = Math.cos(yaw);
    U.tf(r.rig, `translate(0 ${n(p.hop)}) rotate(${n(p.lean)} 200 356) translate(200 356) scale(1 ${n(p.sy)}) translate(-200 -356)`);
    const sh = 1 + p.hop / 120;
    r.shadow.setAttribute('rx', n(100 * sh));
    r.shadow.setAttribute('opacity', n(U.clamp(sh, 0.4, 1)));

    turn(r.rig, r.body, yaw);
    turn(r.head, r.headParts, yaw);
    // face features ride on the head like a sphere: slide round, narrow at the edge, vanish behind
    for (const f of r.features) {
      const a = Math.asin(U.clamp((f.x - AXIS) / f.R, -1, 1)) + yaw, ca = Math.cos(a);
      U.tf(f.g, `translate(${n(AXIS + f.R * Math.sin(a))} 0) scale(${n(Math.max(ca, 0.12))} 1) translate(${-f.x} 0)`);
      f.g.style.opacity = n(U.fade(ca));
    }
    r.earIn.forEach(e => (e.style.opacity = n(U.fade(c))));   // inner ear only shows from the front

    U.tf(r.head, `translate(0 ${n(p.headY)}) rotate(${n(p.tilt)} 200 200)`);
    U.tf(r.earL, `translate(160 100) rotate(${n(p.earL)})`);
    U.tf(r.earR, `translate(240 100) rotate(${n(p.earR)})`);
    const ey = n(p.blink * p.eyeS);
    U.tf(r.eyeL, `translate(182 118) scale(${n(p.eyeS)} ${ey})`);
    U.tf(r.eyeR, `translate(218 118) scale(${n(p.eyeS)} ${ey})`);
    U.tf(r.pupL, `translate(${n(2 + p.lookX)} ${n(2 + p.lookY)}) scale(${n(p.pupil)})`);
    U.tf(r.pupR, `translate(${n(-2 + p.lookX)} ${n(2 + p.lookY)}) scale(${n(p.pupil)})`);
    r.brows.forEach(b => (b.style.opacity = n(p.brows)));
    // happy grin: wide, slightly curved top edge with a rounded bottom whose depth follows how open the mouth is
    const o = p.mouth;
    r.mouth.setAttribute('d', `M188 166Q200 171 212 166Q211 ${n(166 + o * 1.9)} 200 ${n(166 + o * 2.1)}Q189 ${n(166 + o * 1.9)} 188 166Z`);
    U.tf(r.tongue, `translate(200 172) rotate(${n(p.tongueR)}) scale(1 ${n(p.tongueS)})`);
    r.tongue.style.opacity = n(p.tongueO);

    const w = p.wag * (1 - p.tuck);
    r.tail.setAttribute('d', `M200 334Q${n(200 + w * 85)} ${n(336 + p.tuck * 10)} ${n(200 + w * 128)} ${n(302 - 22 * (1 - Math.abs(w)) + p.tuck * 48)}`);

    U.tf(r.legL, `translate(0 ${n(-p.liftL)})`);
    U.tf(r.legR, `translate(0 ${n(-p.liftR)})`);

    r.dirt.forEach((el, i) => {
      const q = (p.dirt + i / 3) % 1, side = i % 2 ? 1 : -1;
      el.setAttribute('cx', n(200 + side * (30 + 110 * q)));
      el.setAttribute('cy', n(340 - 150 * q + 170 * q * q));
      el.style.opacity = n(p.dirtOn * (1 - q));
    });
  }

  const REST = { hop: 0, lean: 0, spin: 0, sy: 1, tilt: 0, headY: 0, earL: 0, earR: 0, blink: 1, eyeS: 1,
    lookX: 0, lookY: 0, pupil: 1, mouth: 11, tongueO: 1, tongueS: 1, tongueR: 0, wag: 0, tuck: 0,
    liftL: 0, liftR: 0, dirt: 0, dirtOn: 0, brows: 0 };

  function pose(state, t) {
    const p = { ...REST };
    p.blink = 1 - 0.92 * U.bump(t % 3600, 3400, 3560);
    switch (state) {
      case 'idle': {                       // panting, wagging, the odd head tilt + tongue flop (reference)
        const ph = (t / 340) * TAU;
        p.tongueS = 0.92 + 0.1 * Math.sin(ph);
        p.mouth = 11 + 1.5 * Math.sin(ph);
        p.sy = 1 + 0.008 * Math.sin(ph);
        p.wag = Math.sin((t / 480) * TAU);
        const e = U.bump(t % 6400, 3600, 5000);
        p.tilt = 12 * e; p.tongueR = 28 * e; p.earR = 22 * e;
        p.blink = Math.min(p.blink, 1 - 0.6 * e);
        break;
      }
      case 'noticed': {                    // ears up, classic curious head tilt, tail goes fast
        const k = U.out(U.ramp(t, 0, 260));
        p.earL = -10 * k; p.earR = 10 * k;
        p.tilt = 14 * U.out(U.ramp(t, 150, 500));
        p.eyeS = 1.12; p.pupil = 1.15;
        p.tongueO = 0; p.mouth = 4;
        p.wag = Math.sin((t / 240) * TAU);
        p.hop = -12 * U.bump(t, 0, 320);
        break;
      }
      case 'moving': {                     // happy trot
        const s = Math.sin((t / 420) * TAU);
        p.hop = -10 * Math.abs(s);
        p.liftL = 14 * Math.max(0, s); p.liftR = 14 * Math.max(0, -s);
        p.earL = 10 * s; p.earR = 10 * s;
        p.tongueR = 15 * s; p.tongueS = 1.05;
        p.wag = 0.8 * Math.sin((t / 200) * TAU); p.lean = 2 * s;
        break;
      }
      case 'working': {                    // digging in, nose down
        const s = Math.sin((t / 240) * TAU);
        p.headY = 12; p.lookY = 5;
        p.liftL = 18 * Math.max(0, s); p.liftR = 18 * Math.max(0, -s);
        p.dirt = (t / 700) % 1; p.dirtOn = 1;
        p.wag = 0.5 * Math.sin((t / 700) * TAU);
        p.tongueS = 0.9; p.earL = -4; p.earR = 4;
        break;
      }
      case 'complete': {                   // chases tail twice, then happy squint + fast wag
        const p1 = U.ramp(t, 0, 1200);
        p.spin = p1 >= 1 ? 0 : TAU * 2 * U.inOut(p1);
        p.hop = -14 * Math.abs(Math.sin(p.spin)) - 8 * U.bump(t, 1250, 1500);
        p.blink = 0.45; p.tongueS = 1.1;
        p.wag = Math.sin((t / 160) * TAU);
        break;
      }
      case 'interrupted': {                // ears flat, tail tucked, sorry eyes
        const k = U.out(U.ramp(t, 0, 200)) * (1 - U.ramp(t, 1100, 1500));
        p.earL = -55 * k; p.earR = 55 * k;
        p.tuck = k; p.wag = 0;
        p.headY = 8 * k; p.brows = k;
        p.pupil = 1 + 0.35 * k; p.lookY = -3 * k;
        p.tongueO = 1 - k; p.mouth = 11 - 7 * k;
        p.sy = 1 - 0.04 * k;
        break;
      }
    }
    return p;
  }

  Sidekick.register({
    id: 'dog', name: 'Biscuit', species: 'Dog',
    trait: 'Eager and loyal. Pants, wags, tilts that head at you, chases that tail on a win.',
    viewBox: '0 20 400 350',
    css, markup, bind, apply, pose,
    configure(svg, cfg) {
      // name plate: up to 10 characters, plate grows to fit
      const name = String(cfg.tagName || '').trim().slice(0, 10) || 'Biscuit';
      svg.querySelectorAll('.tagText').forEach(el => (el.textContent = name));
      const w = Math.max(44, 18 + name.length * 8.8);   // may poke out past the chest on long names
      svg.querySelectorAll('.plate').forEach(el => { el.setAttribute('x', 200 - w / 2); el.setAttribute('width', w); });
    },
    states: {
      idle: { still: 0 }, noticed: { still: 500 }, moving: { still: 100 }, working: { still: 60 },
      complete: { duration: 1900, still: 1500 },
      interrupted: { duration: 1500, still: 600 },
    },
    notes: {
      idle: 'Sits panting and wagging, with the odd head tilt.',
      noticed: 'Ears up, the classic curious head tilt, tail on fast-forward.',
      moving: 'Trots over happily, ears bouncing.',
      working: 'Nose down, digging in with both paws.',
      complete: 'Chases tail twice, then a happy squint and fast wag.',
      interrupted: 'Ears flat, tail tucked, sorry eyes.',
    },
    bubbleAt: [262, 70],
    lines: {   // breathless enthusiasm, everything is the best
      idle: ['*pant pant*', 'Is it walk time?', 'Ready when you are!', 'Best day ever!', '*wags patiently*'],
      noticed: ['Ooh! For me?', 'Yes? Yes?!', 'I’m ready!!', 'What are we doing?!', 'A job? I love jobs!', 'Ears up!'],
      moving: {
        default: ['Coming!! Coming!!', 'Zoom zoom!', 'On my way!!', 'Wheee, running!', 'Fetching it!'],
      },
      working: {
        default: ['On the case!', 'Working hard!', 'Paws busy!'],
        quick: ['Sniffing it out!', 'Quick sniff!', 'Thinking… woof!'],
        writing: ['Fetching words!', 'So many words!', 'Wagging out sentences!'],
        research: ['Digging up sources!', 'Sniffing every link!', 'Following the scent!'],
        image: ['Painting! Wheee!', 'Paws in the paint!', 'Making it pretty!'],
        coding: ['Digging into code!', 'Typing with paws!', 'Code code code!'],
        data: ['Sniffing the numbers!', 'Chasing the chart!', 'Counting! Like treats!'],
      },
      complete: {
        default: ['I did it!! Good me?', 'Done! Treat?', 'Ta-da!!'],
        quick: ['Got it! Got it!', 'Here you go!', 'Fetched!'],
        writing: ['Words fetched!', 'Look what I wrote!', 'All done writing!'],
        research: ['Dug these up!', 'Look what I found!', 'Sources fetched!'],
        image: ['Look look look!', 'I made a picture!', 'So pretty! Right?!'],
        coding: ['Fetched your code!', 'Code’s here!', 'Did good? Did good?!'],
        data: ['Numbers fetched!', 'Got the numbers!', 'Chart fetched!'],
      },
      interrupted: ['Oops… sorry!', 'Sitting. Staying.', 'Okay! Stopping!', 'Good stop! I listen!', 'Sorry sorry!'],
    },
    options: [
      { key: 'coat', label: 'Coat', type: 'color', default: '#E8B062',
        choices: { Biscuit: '#E8B062', Chocolate: '#A8683C', Cream: '#F2DDB8', Silver: '#A3A8B0', Shadow: '#4A403B' } },
      { key: 'collar', label: 'Collar', type: 'toggle', default: true },
      { key: 'collarColor', label: 'Collar colour', type: 'color', default: '#E24B4B', dependsOn: 'collar',
        choices: { Red: '#E24B4B', Blue: '#3F7FD8', Mint: '#4FBE9C', Purple: '#8C6AD8' } },
      { key: 'tagName', label: 'Name on tag', type: 'text', default: 'Biscuit', maxLength: 10, dependsOn: 'collar' },
    ],
  });
})();
