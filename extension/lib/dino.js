/* Dex the Dino: all business. Side profile (faces left); limbs are round-capped strokes on a two-joint rig. */
(function () {
  const { U } = Sidekick;
  const { TAU, n } = U;

  const LEG = cls => `
    <line y2="28" class="${cls}" stroke-width="46"/>
    <g class="knee"><line y2="22" class="${cls}" stroke-width="38"/>
      <rect x="-36" y="12" width="52" height="26" rx="13" class="${cls === 'lf' ? 'sd' : 'sk'}"/></g>`;
  const EYE = `<g class="eyeIn"><circle r="18" fill="#fff" stroke="#F2CE4B" stroke-width="4"/>
    <g class="pupil"><circle cx="-3" r="9.5" fill="#1D2B5A"/><circle cx="-6" cy="-4" r="3" fill="#fff"/></g></g>`;
  const ARM = cls => `
    <line y2="44" class="${cls}" stroke-width="30"/>
    <g class="elbow"><line y2="34" class="${cls}" stroke-width="27"/><circle cy="38" r="16" class="${cls === 'af' ? 'sd' : 'sl'}"/></g>`;

  const css = `
  .sk-dino{--sd:color-mix(in oklab,var(--skin) 80%,black);--sl:color-mix(in oklab,var(--skin) 80%,white)}
  .sk-dino .sk{fill:var(--skin)} .sk-dino .sd{fill:var(--sd)} .sk-dino .sl{fill:var(--sl)}
  .sk-dino line{stroke-linecap:round}
  .sk-dino .ln{stroke:var(--skin)} .sk-dino .lf{stroke:var(--sd)} .sk-dino .an{stroke:var(--sl)} .sk-dino .af{stroke:var(--sd)}
  .sk-dino .spot{fill:var(--spots)} .sk-dino .tie{fill:var(--tieColor)} .sk-dino .tie-s{stroke:var(--tieColor);fill:none;stroke-linecap:round}
  .sk-dino .ink{stroke:#1E3A28;fill:none;stroke-linecap:round}
  .sk-dino [data-m]{display:none}
  .sk-dino[data-mouth=smile] [data-m=smile],.sk-dino[data-mouth=open] [data-m=open]{display:inline}
  .sk-dino[data-tie=false] .tieG,.sk-dino[data-horn=false] .horn{display:none}`;

  const markup = () => `
  <ellipse class="shadow" cx="235" cy="374" rx="105" ry="9" fill="rgba(60,60,20,.15)"/>
  <g class="rig">
    <!-- turntable parts: data-x = position along the body, data-z = depth (+ toward viewer), data-r = roundness
         (how wide the part stays when seen end-on). The whole dino turns about x=235. -->
    <g class="tt" data-x="228" data-z="-32" data-r=".6"><g class="legF">${LEG('lf')}</g></g>
    <g class="tt" data-x="198" data-z="-28" data-r=".6"><g class="armF">${ARM('af')}</g></g>
    <g class="tt" data-x="330" data-z="-1" data-r=".14"><g class="tail"><path d="M262 262C300 285 345 320 404 358C352 352 300 340 252 318Z" class="sk"/></g></g>
    <g class="tt" data-x="235" data-z="0" data-r=".72"><path class="sk" d="M178 178C150 205 148 265 170 300C190 332 262 338 292 306C318 278 304 222 268 196C245 180 205 166 178 178Z"/></g>
    <g class="tt" data-x="272" data-z="2" data-r=".25" data-surface="1">
      <circle class="spot" cx="268" cy="214" r="8"/><circle class="spot" cx="284" cy="238" r="11"/>
      <circle class="spot" cx="265" cy="248" r="7"/><circle class="spot" cx="287" cy="266" r="9"/><circle class="spot" cx="254" cy="227" r="5.5"/>
    </g>
    <g class="tt" data-x="255" data-z="26" data-r=".6"><g class="legN">${LEG('ln')}</g></g>
    <g class="tt" data-x="182" data-z="4" data-head="1"><g class="head">
      <g class="headShape">
        <rect x="178" y="118" width="68" height="94" rx="32" class="sk"/>
        <rect x="112" y="60" width="140" height="88" rx="44" class="sk"/>
        <ellipse cx="150" cy="78" rx="26" ry="10" class="sl" opacity=".55"/>
        <g class="horn"><path d="M166 66C168 42 174 24 180 13C186 30 192 46 196 64Z" fill="#F3EBC8"/><path d="M180 13C186 30 192 46 196 64L183 65Z" fill="#DCD1A6"/></g>
        <circle cx="123" cy="90" r="3" class="sd"/>
        <g data-m="smile"><path class="ink" stroke-width="3.5" d="M120 122Q150 142 178 126"/><rect x="135" y="129" width="8" height="8" rx="2" fill="#fff"/></g>
        <g data-m="open"><path d="M118 118Q150 162 184 122Q150 134 118 118Z" fill="#1E3A28"/><rect x="134" y="125" width="8" height="8" rx="2" fill="#fff"/></g>
      </g>
      <g class="eyeF">${EYE}</g>
      <g class="eyeN">${EYE}</g>
    </g></g>
    <g class="tt" data-x="186" data-z="12" data-r=".8"><g class="tieG">
      <path class="tie-s" stroke-width="9" d="M176 184Q212 204 252 188"/>
      <g class="blade"><path class="tie" d="M-6 0L6 0L11 48L0 63L-11 48Z"/></g>
      <circle cx="184" cy="191" r="7.5" class="tie"/>
    </g></g>
    <g class="tt" data-x="224" data-z="32" data-r=".6"><g class="armN">${ARM('an')}</g></g>
  </g>`;

  function bind(svg) {
    const q = s => svg.querySelector(s);
    const eye = s => ({ g: q(s), inner: q(s + ' .eyeIn'), pupil: q(s + ' .pupil') });
    return {
      rig: q('.rig'), shadow: q('.shadow'), head: q('.head'), headShape: q('.headShape'),
      eyeN: eye('.eyeN'), eyeF: eye('.eyeF'),
      tail: q('.tail'), blade: q('.blade'),
      legN: q('.legN'), legNk: q('.legN .knee'), legF: q('.legF'), legFk: q('.legF .knee'),
      armN: q('.armN'), armNe: q('.armN .elbow'), armF: q('.armF'), armFe: q('.armF .elbow'),
      tt: [...svg.querySelectorAll('.tt')].map(g => ({
        g, x: +g.dataset.x, z: +g.dataset.z, r: +g.dataset.r || 1, head: !!g.dataset.head, surface: !!g.dataset.surface,
      })),
    };
  }

  function order(parent, nodes) {
    const kids = parent.children;
    let same = kids.length === nodes.length;
    for (let i = 0; same && i < nodes.length; i++) if (kids[i] !== nodes[i]) same = false;
    if (!same) nodes.forEach(x => parent.appendChild(x));
  }

  const AXIS = 235, HEAD_X = 182;
  // Turn about a vertical axis: each part slides by its depth, keeps some width (roundness), and is re-stacked by depth.
  function turntable(r, yaw) {
    const c = Math.cos(yaw), s = Math.sin(yaw), side = Math.sign(c) || 1;
    const stack = r.tt.map(o => {
      const X = o.x - AXIS;
      const dx = X * (c - 1) + o.z * s;
      if (o.head) U.tf(o.g, `translate(${n(dx)} 0)`);
      else U.tf(o.g, `translate(${n(o.x + dx)} 0) scale(${n(side * Math.max(Math.abs(c), o.r))} 1) translate(${-o.x} 0)`);
      if (o.surface) o.g.style.opacity = n(U.fade(c));
      return { g: o.g, z: -X * s + o.z * c };
    }).sort((u, v) => u.z - v.z);
    order(r.rig, stack.map(o => o.g));

    // head stays round-ish; the two eyes sit on its sides and come around as it turns
    U.tf(r.headShape, `translate(${HEAD_X} 0) scale(${n(side * Math.max(Math.abs(c), 0.75))} 1) translate(${-HEAD_X} 0)`);
    for (const [e, ez] of [[r.eyeN, 28], [r.eyeF, -28]]) {
      const ex = 32 * c + ez * s;
      U.tf(e.g, `translate(${n(HEAD_X + ex)} 96) scale(${n(side * Math.max(Math.abs(c), 0.55))} 1)`);
      // visible when its side faces us or the face is turned toward us; hidden from behind
      e.g.style.opacity = n(U.fade((Math.sign(ez) * c + 0.6 * s + 0.2) * 1.5));
    }
  }

  function apply(r, p, a) {
    a.svg.dataset.mouth = p.mouth;
    U.tf(r.rig, `translate(0 ${n(p.hop)}) rotate(${n(p.lean)} 235 372)`);
    turntable(r, p.yaw);
    const sh = 1 + p.hop / 160;
    r.shadow.setAttribute('rx', n(105 * sh));
    r.shadow.setAttribute('opacity', n(U.clamp(sh, 0.4, 1)));
    U.tf(r.legN, `translate(255 304) rotate(${n(p.nh)})`);
    U.tf(r.legNk, `translate(0 28) rotate(${n(p.nk)})`);
    U.tf(r.legF, `translate(228 300) rotate(${n(p.fh)})`);
    U.tf(r.legFk, `translate(0 28) rotate(${n(p.fk)})`);
    U.tf(r.armN, `translate(224 224) rotate(${n(p.ns)})`);
    U.tf(r.armNe, `translate(0 44) rotate(${n(p.ne)})`);
    U.tf(r.armF, `translate(198 214) rotate(${n(p.fs)})`);
    U.tf(r.armFe, `translate(0 44) rotate(${n(p.fe)})`);
    U.tf(r.head, `translate(0 30) rotate(${n(p.head)} 210 160)`);   // head sits low on a short, thick neck
    for (const e of [r.eyeN, r.eyeF]) {
      U.tf(e.inner, `scale(1 ${n(p.blink)})`);
      U.tf(e.pupil, `scale(${n(p.pupil)})`);
    }
    U.tf(r.tail, `rotate(${n(p.tail)} 262 290)`);
    U.tf(r.blade, `translate(184 194) rotate(${n(p.tie)})`);
  }

  const REST = { hop: 0, lean: 0, yaw: 0, head: 0, tie: 0, tail: 0, nh: 0, nk: 0, fh: 0, fk: 0,
    ns: 15, ne: 70, fs: 15, fe: 70, pupil: 1, blink: 1, mouth: 'smile' };

  // shared walk cycle: hip swing, knee bends on the forward swing, arms counter-swing
  function walk(p, ph, A) {
    const s = Math.sin(ph), c = Math.cos(ph);
    p.nh = A * s; p.nk = -1.3 * A * Math.max(0, c);
    p.fh = -A * s; p.fk = -1.3 * A * Math.max(0, -c);
    p.ns = 15 - A * 1.1 * s; p.fs = 15 + A * 1.1 * s;
    p.ne = 75; p.fe = 75;
    p.hop = -(A / 5) * (1 - Math.abs(s));
  }

  function pose(state, t) {
    const p = { ...REST };
    p.blink = 1 - 0.9 * U.bump(t % 3300, 3100, 3260);
    switch (state) {
      case 'idle': {                       // marching in place (reference)
        const ph = (t / 1100) * TAU;
        walk(p, ph, 26);
        p.head = 2.5 * Math.sin(ph * 2); p.tie = 10 * Math.sin(ph - 0.8); p.tail = 4 * Math.sin(ph);
        break;
      }
      case 'noticed': {                    // snaps to attention, hand up: "on it!"
        const k = U.out(U.ramp(t, 0, 260));
        p.hop = -16 * U.bump(t, 0, 360);
        p.head = 8 * k; p.pupil = 1.2; p.mouth = 'open';
        p.ns = 15 + 135 * k; p.ne = 25 + 15 * Math.sin((t / 360) * TAU) * U.ramp(t, 300, 500);
        p.fe = 60;
        p.tail = 6 * Math.sin((t / 400) * TAU);
        break;
      }
      case 'moving': {                     // power-walk, leaning in, tie flying back
        const ph = (t / 620) * TAU;
        walk(p, ph, 34);
        p.ne = 85; p.fe = 85;
        p.lean = -7; p.head = -3 + 2 * Math.sin(ph * 2);
        p.tie = -30 + 8 * Math.sin(ph * 2); p.tail = 6 * Math.sin(ph);
        break;
      }
      case 'working': {                    // typing at full speed
        const ph = (t / 220) * TAU;
        p.nh = 4; p.fh = -4;
        p.ns = 70 + 10 * Math.sin(ph); p.ne = 50 + 12 * Math.sin(ph);
        p.fs = 70 + 10 * Math.sin(ph + Math.PI); p.fe = 50 + 12 * Math.sin(ph + Math.PI);
        p.head = -6 + 1.5 * Math.sin(ph * 2); p.tail = 5 * Math.sin((t / 900) * TAU); p.tie = 5 * Math.sin(ph);
        break;
      }
      case 'complete': {                   // jump-twirl, then fist pumps
        const p1 = U.ramp(t, 0, 850), k = Math.sin(Math.PI * p1);
        p.hop = -48 * k;
        p.yaw = p1 >= 1 ? 0 : TAU * U.inOut(p1);
        p.nh = 25 * k; p.nk = -40 * k; p.fh = 10 * k; p.fk = -40 * k;
        const pump = U.ramp(t, 850, 1000);
        p.ns = 15 + 145 * pump; p.ne = 70 - (50 - 25 * Math.abs(Math.sin((t / 300) * TAU))) * pump;
        p.fs = 30; p.mouth = 'open'; p.head = 6 * pump;
        p.tail = 8 * Math.sin((t / 300) * TAU);
        break;
      }
      case 'interrupted': {                // screeches to a halt, arms flail, eyes wide
        const flail = 1 - U.ramp(t, 0, 700), down = U.ramp(t, 900, 1300);
        p.lean = 10 * U.ramp(t, 0, 120) * (1 - down);
        p.hop = -8 * U.bump(t, 0, 200);
        p.nh = 30 * (1 - down); p.fh = -18 * (1 - down);
        p.ns = U.lerp(140 + 25 * Math.sin((t / 90) * TAU) * flail, 15, down);
        p.fs = U.lerp(120 + 25 * Math.sin((t / 90) * TAU + 1) * flail, 15, down);
        p.ne = U.lerp(20, 70, down); p.fe = U.lerp(30, 70, down);
        p.pupil = 1.3; p.mouth = 'open'; p.blink = 1;
        p.tie = 25 * (1 - U.ramp(t, 0, 800)) * Math.sin(t / 60);
        break;
      }
    }
    return p;
  }

  Sidekick.register({
    id: 'dino', name: 'Dex', species: 'Dino',
    trait: 'All business. Marches in place, types at full speed, fist-pumps every win.',
    viewBox: '0 0 420 390',
    css, markup, bind, apply, pose,
    states: {
      idle: { still: 0 }, noticed: { still: 400 }, moving: { still: 150 }, working: { still: 0 },
      complete: { duration: 1700, still: 1200 },
      interrupted: { duration: 1300, still: 200 },
    },
    notes: {
      idle: 'Marches in place, ready for the next assignment.',
      noticed: 'Snaps to attention with a hand up: “On it!”',
      moving: 'Power-walks over, leaning in, tie flying back.',
      working: 'Types at full speed, head down.',
      complete: 'Jump-twirl, then fist pumps.',
      interrupted: 'Screeches to a halt, arms flailing, eyes wide.',
    },
    bubbleAt: [244, 74],
    lines: {   // clipped office-speak, always on the clock
      idle: ['Awaiting orders.', 'Inbox zero. Ready.', 'Standing by for tasks.', 'Circling back… to you.', 'Calendar: wide open.'],
      noticed: ['On it!', 'Briefing received.', 'Standing by!', 'Let’s align on this.', 'Ping received!', 'Noted. Actioning.'],
      moving: {
        default: ['En route!', 'Moving out!', 'Heading to the task.', 'Walk and talk!', 'Fast-tracking!'],
      },
      working: {
        default: ['Executing.', 'Heads down.', 'In progress.'],
        quick: ['Quick check…', 'Two-minute task.', 'On it. Briefly.'],
        writing: ['Drafting. Stand by.', 'Wordsmithing…', 'Polishing the copy…'],
        research: ['Pulling sources.', 'Doing due diligence.', 'Gathering intel…'],
        image: ['Rendering!', 'Design sprint!', 'Pixel-pushing…'],
        coding: ['Shipping code…', 'In the zone.', 'Writing the code…'],
        data: ['Crunching numbers.', 'Running analysis.', 'Reading the chart…'],
      },
      complete: {
        default: ['Done and dusted!', 'Task closed!', 'Deliverable: delivered.'],
        quick: ['Answered!', 'Quick win!', 'Closed in one.'],
        writing: ['Draft delivered.', 'Copy’s in.', 'Ready for review.'],
        research: ['Sources filed.', 'Findings ready.', 'Report’s in.'],
        image: ['Art: delivered.', 'Visuals shipped.', 'Creative is in.'],
        coding: ['Code delivered.', 'Code’s in your hands.', 'Ready for review.'],
        data: ['Report ready.', 'Numbers are in.', 'Insights delivered.'],
      },
      interrupted: ['Halting!', 'Abort. Roger.', 'Pausing the project.', 'Pivoting!', 'Copy that. Stopping.'],
    },
    options: [
      { key: 'skin', label: 'Skin', type: 'color', default: '#5DCB7A',
        choices: { Fern: '#5DCB7A', Lagoon: '#4FA9E0', Violet: '#A07BE0', Ember: '#F08A5D', Bubblegum: '#EE7FB0' } },
      { key: 'spots', label: 'Spots', type: 'color', default: '#F2CE4B',
        choices: { Sunny: '#F2CE4B', Snow: '#FFFFFF', Coral: '#FF8A65', Aqua: '#7FDBEA' } },
      { key: 'tie', label: 'Tie', type: 'toggle', default: true },
      { key: 'tieColor', label: 'Tie colour', type: 'color', default: '#1D3A8A', dependsOn: 'tie',
        choices: { Navy: '#1D3A8A', Red: '#D64545', Charcoal: '#2E2E2E', Plum: '#7D3C98' } },
      { key: 'horn', label: 'Horn', type: 'toggle', default: true },
    ],
  });
})();
