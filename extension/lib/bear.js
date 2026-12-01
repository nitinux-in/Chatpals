/* Bruno the Bear: cozy and unhurried. Front-facing, fake-3D turn (features slide around a fixed body outline). */
(function () {
  const { U } = Sidekick;
  const { TAU, n } = U;
  const CX = 200;
  const BODY = 'M200 108C266 108 291 160 296 220C301 280 321 330 319 368C317 400 286 410 200 410C114 410 83 400 81 368C79 330 99 280 104 220C109 160 134 108 200 108Z';

  const EYE = `<ellipse data-e="dot" class="dk" rx="6" ry="7"/>
    <path data-e="joy" class="sd" stroke-width="3.5" d="M-7 3Q0-7 7 3"/>
    <g data-e="wow"><circle r="9" class="dk"/><circle r="3" cx="-2.5" cy="-3" fill="#fff"/></g>
    <path data-e="sleepy" class="sd" stroke-width="3.5" d="M-7 1Q0 5 7 1"/>`;
  const LEG = `<rect x="-33" width="66" height="82" rx="30" class="fur"/><path class="toes sd" stroke-width="2.6" d="M-11 74v5M0 75v5M11 74v5"/>`;
  const EAR = `<circle r="23" class="fur"/><circle class="ear-in cream" r="9" cy="1"/>`;

  const css = `
  .sk-bear{--fd:color-mix(in oklab,var(--fur) 76%,black);--fl:color-mix(in oklab,var(--fur) 82%,white);
    --hd:color-mix(in oklab,var(--hatColor) 75%,black);--hl:color-mix(in oklab,var(--hatColor) 80%,white)}
  .sk-bear .fur{fill:var(--fur)} .sk-bear .fd{fill:var(--fd)} .sk-bear .cream{fill:#FFF5EC}
  .sk-bear .dk{fill:#2B1A17} .sk-bear .sd{stroke:#2B1A17;fill:none;stroke-linecap:round;stroke-linejoin:round}
  .sk-bear .s-fl{stop-color:var(--fl)} .sk-bear .s-f{stop-color:var(--fur)} .sk-bear .s-fd{stop-color:var(--fd)}
  .sk-bear .hat{fill:var(--hatColor)} .sk-bear .hd{fill:var(--hd)} .sk-bear .hl{fill:var(--hl)}
  .sk-bear .rib{stroke:var(--hd);stroke-width:3;stroke-linecap:round}
  .sk-bear [data-e],.sk-bear [data-m]{display:none}
  .sk-bear[data-face=smile] [data-e=dot],.sk-bear[data-face=smile] [data-m=smile],
  .sk-bear[data-face=joy] [data-e=joy],.sk-bear[data-face=joy] [data-m=open],
  .sk-bear[data-face=wow] [data-e=wow],.sk-bear[data-face=wow] [data-m=o],
  .sk-bear[data-face=sleepy] [data-e=sleepy],.sk-bear[data-face=sleepy] [data-m=smile]{display:inline}
  .sk-bear[data-hat=false] .hat-g,.sk-bear[data-glasses=false] .glasses{display:none}`;

  const markup = u => `
  <defs>
    <radialGradient id="${u}g" cx="38%" cy="30%" r="80%"><stop offset="0" class="s-fl"/><stop offset=".55" class="s-f"/><stop offset="1" class="s-fd"/></radialGradient>
    <clipPath id="${u}c"><path d="${BODY}"/></clipPath>
  </defs>
  <ellipse class="shadow" cx="200" cy="454" rx="112" ry="11" fill="rgba(90,45,20,.14)"/>
  <g class="rig">
    <g class="layer-back"></g>
    <g class="legs"><g class="legL">${LEG}</g><g class="legR">${LEG}</g></g>
    <g class="earL">${EAR}</g><g class="earR">${EAR}</g>
    <path d="${BODY}" fill="url(#${u}g)"/>
    <g clip-path="url(#${u}c)">
      <g class="belly"><ellipse rx="84" ry="76" class="cream"/><ellipse rx="84" ry="76" cy="6" fill="rgba(120,70,40,.07)"/></g>
      <g class="eyeL">${EYE}</g><g class="eyeR">${EYE}</g>
    </g>
    <g class="layer-front">
      <g class="muzzle">
        <ellipse rx="52" ry="43" cx="5" cy="8" class="fd" opacity=".35"/>
        <ellipse rx="52" ry="43" class="cream"/>
        <ellipse rx="31" ry="21" cy="-11" class="dk"/>
        <ellipse rx="8" ry="4" cx="-10" cy="-19" fill="#fff" opacity=".3"/>
        <path data-m="smile" class="sd" stroke-width="3" d="M-9 17Q0 24 9 17"/>
        <path data-m="open" class="dk" d="M-12 13Q0 34 12 13Z"/>
        <ellipse data-m="o" class="dk" cy="20" rx="6" ry="7"/>
      </g>
      <g class="armL">
        <ellipse cx="5" cy="58" rx="40" ry="62" class="fd" opacity=".3"/><ellipse cy="52" rx="40" ry="62" class="fur"/>
        <path class="claws sd" stroke-width="2.6" d="M-12 100l2 6M-2 103l1 6M8 101l-1 6"/>
      </g>
      <g class="armR">
        <ellipse cx="-5" cy="58" rx="40" ry="62" class="fd" opacity=".3"/><ellipse cy="52" rx="40" ry="62" class="fur"/>
        <path class="claws sd" stroke-width="2.6" d="M-8 101l1 6M2 103l-1 6M12 100l-2 6"/>
      </g>
      <g class="tail"><circle r="18" class="fur"/><circle r="18" class="fd" opacity=".2" cx="3" cy="3"/></g>
      <g class="glasses">
        <circle cx="-26" r="17" fill="rgba(255,255,255,.25)" class="sd" stroke-width="3.5"/>
        <circle cx="26" r="17" fill="rgba(255,255,255,.25)" class="sd" stroke-width="3.5"/>
        <path class="sd" stroke-width="3.5" d="M-9-1Q0-6 9-1"/>
      </g>
    </g>
    <g class="hat-g">
      <path d="M-38 0C-38-46 38-46 38 0Z" class="hat"/>
      <line class="rib"/><line class="rib"/><line class="rib"/><line class="rib"/><line class="rib"/>
      <rect x="-42" y="-9" width="84" height="15" rx="7.5" class="hd"/>
      <circle cy="-46" r="11" class="hl"/>
    </g>
  </g>`;

  function bind(svg) {
    const q = s => svg.querySelector(s);
    const r = {
      rig: q('.rig'), shadow: q('.shadow'), legsG: q('.legs'), back: q('.layer-back'), front: q('.layer-front'),
      belly: q('.belly'), hat: q('.hat-g'), ribs: [...svg.querySelectorAll('.rib')],
    };
    r.ears = [['.earL', -0.85], ['.earR', 0.85]].map(([s, off]) => ({ g: q(s), off, inner: q(s + ' .ear-in') }));
    r.legs = [['.legL', -50], ['.legR', 50]].map(([s, lx]) => ({ g: q(s), lx, toes: q(s + ' .toes') }));
    r.eyes = [['.eyeL', -0.3], ['.eyeR', 0.3]].map(([s, off]) => ({ g: q(s), off }));
    r.parts = [
      { g: q('.muzzle'), off: 0, r: 98, y: 198, minS: 0.5 },
      { g: q('.armL'), off: -1.2, r: 104, y: 238, arm: -1 },
      { g: q('.armR'), off: 1.2, r: 104, y: 238, arm: 1 },
      { g: q('.tail'), off: Math.PI, r: 98, y: 360, minS: 0.6 },
      { g: q('.glasses'), off: 0, r: 90, y: 148, minS: 0.04 },
    ];
    r.parts.forEach(p => (p.claws = p.g.querySelector('.claws')));
    return r;
  }

  const place = (g, x, y, sx) => U.tf(g, `translate(${n(x)} ${n(y)}) scale(${n(sx)} 1)`);
  function order(parent, nodes) {
    const kids = parent.children;
    let same = kids.length === nodes.length;
    for (let i = 0; same && i < nodes.length; i++) if (kids[i] !== nodes[i]) same = false;
    if (!same) nodes.forEach(x => parent.appendChild(x));
  }

  function apply(r, p, a) {
    a.svg.dataset.face = p.face || a.cfg.face;
    const th = p.theta;
    U.tf(r.rig, `translate(0 ${n(p.hop)}) rotate(${n(p.lean)} 200 454) translate(200 454) scale(${n(p.sx)} ${n(p.sy)}) translate(-200 -454)`);
    const sh = 1 + p.hop / 140;
    r.shadow.setAttribute('rx', n(112 * sh));
    r.shadow.setAttribute('opacity', n(U.clamp(sh, 0.4, 1)));

    for (const e of r.ears) {
      const an = th + e.off, c = Math.cos(an);
      place(e.g, CX + Math.sin(an) * 66, 124, Math.max(Math.abs(c), 0.35));
      e.inner.style.opacity = U.fade(c);
    }
    const lz = r.legs.map(l => {
      place(l.g, CX + l.lx * Math.cos(th), 372 - (l.lx < 0 ? p.liftL : p.liftR), 1);
      l.toes.style.opacity = U.fade(Math.cos(th));
      return { g: l.g, z: -l.lx * Math.sin(th) };
    }).sort((x, y) => x.z - y.z);
    order(r.legsG, lz.map(o => o.g));

    const cb = Math.cos(th);
    U.tf(r.belly, `translate(${n(CX + Math.sin(th) * 100)} 318) scale(${n(Math.max(cb, 0.01))} ${n(1 + p.squish)})`);
    r.belly.style.opacity = U.fade(cb);
    for (const e of r.eyes) {
      const an = th + e.off, c = Math.cos(an);
      place(e.g, CX + Math.sin(an) * 86, 148, Math.max(Math.abs(c), 0.2));
      e.g.style.opacity = U.fade(c);
    }

    place(r.hat, CX + Math.sin(th) * 20, 116, 1);
    const ribOffs = [-1.1, -0.55, 0, 0.55, 1.1];
    r.ribs.forEach((rb, i) => {
      const an = th + ribOffs[i], x = n(Math.sin(an) * 30);
      rb.setAttribute('x1', x); rb.setAttribute('x2', x);
      rb.setAttribute('y1', -9); rb.setAttribute('y2', n(-38 + Math.abs(Math.sin(an)) * 12));
      rb.style.opacity = U.fade(Math.cos(an));
    });

    const fr = [], bk = [];
    for (const pt of r.parts) {
      const an = th + pt.off, c = Math.cos(an), x = CX + Math.sin(an) * pt.r;
      if (pt.arm) {
        let ax = x, ay = pt.y, rot = Math.sin(an) * 26 + p.swing, len = 1;
        const k = p.pk;
        if (k > 0) {
          // reach: aim the arm from a (slightly following) shoulder at a paw target in screen space
          const px = pt.arm < 0 ? p.plx : p.prx, py = pt.arm < 0 ? p.ply : p.pry;
          const shx = x + U.clamp((px - (CX + pt.arm * 20)) * 0.35, -14, 14);
          const shy = pt.y + U.clamp((py - 314) * 0.3, -12, 12);
          const dx = px - shx, dy = py - shy;
          ax += (shx - ax) * k; ay += (shy - ay) * k;
          rot += ((Math.atan2(-dx, dy) * 180) / Math.PI - rot) * k;
          len += (Math.hypot(dx, dy) / 104 - 1) * k;
        }
        U.tf(pt.g, `translate(${n(ax)} ${n(ay)}) rotate(${n(rot)}) scale(${n(0.85 + 0.15 * Math.abs(c))} ${n(len)})`);
        pt.claws.style.opacity = U.fade(c);
      } else {
        place(pt.g, x, pt.y, Math.max(Math.abs(c), pt.minS));
      }
      (c >= 0 ? fr : bk).push({ g: pt.g, z: c });
    }
    order(r.back, bk.sort((x, y) => x.z - y.z).map(o => o.g));
    order(r.front, fr.sort((x, y) => x.z - y.z).map(o => o.g));
  }

  const REST = { theta: 0, hop: 0, lean: 0, sx: 1, sy: 1, liftL: 0, liftR: 0, swing: 0, squish: 0,
    pk: 0, plx: CX - 40, ply: 320, prx: CX + 40, pry: 320, face: null };

  function pose(state, t) {
    const p = { ...REST };
    switch (state) {
      case 'idle': {                       // belly rub (reference)
        const ph = (t / 1100) * TAU;
        p.theta = -0.07 * Math.cos(ph);
        p.hop = -2.5 * (0.5 + 0.5 * Math.sin(ph * 2));
        p.squish = 0.03 * Math.sin(ph * 2);
        p.pk = 1;
        p.plx = CX - 20 - 28 * Math.cos(ph); p.ply = 314 + 30 * Math.sin(ph);
        p.prx = CX + 20 + 28 * Math.cos(ph + Math.PI); p.pry = 314 + 30 * Math.sin(ph + Math.PI);
        break;
      }
      case 'noticed': {                    // little hop, curious head tilt, "oh?"
        p.face = 'wow';
        p.hop = -16 * U.bump(t, 0, 380);
        p.sy = 1 - 0.06 * U.bump(t, 0, 160) + 0.015 * Math.sin((t / 900) * TAU) * U.ramp(t, 400, 800);
        p.lean = 6 * U.out(U.ramp(t, 250, 600));
        break;
      }
      case 'moving': {                     // waddle
        const s = Math.sin((t / 520) * TAU);
        p.lean = 6 * s; p.hop = -6 * Math.abs(s); p.theta = 0.12 * s; p.swing = 10 * s;
        p.liftL = 14 * Math.max(0, s); p.liftR = 14 * Math.max(0, -s);
        break;
      }
      case 'working': {                    // busy paw-tapping
        const s = Math.sin((t / 280) * TAU);
        p.pk = 1;
        p.plx = CX - 30; p.ply = 296 + 12 * Math.max(0, s);
        p.prx = CX + 30; p.pry = 296 + 12 * Math.max(0, -s);
        p.hop = -1.5 * Math.abs(s);
        break;
      }
      case 'complete': {                   // spin, land, hooray paws
        const p1 = U.ramp(t, 0, 1100);
        p.theta = p1 >= 1 ? 0 : TAU * U.inOut(p1);
        const k = Math.sin(Math.PI * p1);
        p.hop = -32 * k; p.sy = 1 + 0.05 * k; p.sx = 1 - 0.03 * k;
        const lk = U.bump(t, 1100, 1380);
        p.sy *= 1 - 0.1 * lk; p.sx *= 1 + 0.07 * lk;
        p.face = 'joy';
        p.pk = U.ramp(t, 1100, 1300) * (1 - U.ramp(t, 1800, 2100));
        const w = 8 * Math.sin((t / 320) * TAU);
        p.plx = CX - 110; p.ply = 165 + w; p.prx = CX + 110; p.pry = 165 - w;
        break;
      }
      case 'interrupted': {                // startle, paws up, sheepish settle
        p.face = 'wow';
        p.hop = -10 * U.bump(t, 0, 260);
        p.sy = 1 - 0.08 * U.bump(t, 0, 180);
        p.pk = 1 - U.ramp(t, 900, 1300);
        p.plx = CX - 75; p.ply = 205; p.prx = CX + 75; p.pry = 205;
        p.lean = -4 * U.ramp(t, 500, 800) * (1 - U.ramp(t, 1100, 1400));
        break;
      }
    }
    return p;
  }

  Sidekick.register({
    id: 'bear', name: 'Bruno', species: 'Bear',
    trait: 'Cozy and unhurried. Rubs his belly while he waits, spins when a job is done.',
    viewBox: '0 10 400 470',
    css, markup, bind, apply, pose,
    states: {
      idle: {}, noticed: {}, moving: {}, working: {},
      complete: { duration: 2100, still: 1600 },
      interrupted: { duration: 1400, still: 400 },
    },
    notes: {
      idle: 'Rubs his belly, content to wait.',
      noticed: 'A little hop and a curious head tilt: “oh, are we doing something?”',
      moving: 'Waddles over, swaying side to side.',
      working: 'Pats away busily with both paws.',
      complete: 'A happy spin, then paws up: hooray!',
      interrupted: 'Startles with paws up, then settles sheepishly.',
    },
    bubbleAt: [262, 92],
    lines: {   // warm, slow, a bit snacky, gently encouraging
      idle: ['Mm, cozy.', 'Belly rubs are serious work.', 'Is it snack o’clock?', 'Just resting my eyes.', 'Comfy and ready.'],
      noticed: ['Oh? Something new?', 'Mm, I’m listening.', 'Take your time.', 'Ooh, what are we making?', 'No rush, friend.', 'I’m all ears. Round ones.'],
      moving: {
        default: ['Coming, coming…', 'On my way, slowly.', 'Waddling over…', 'Hold on, short legs.', 'Almost there…'],
      },
      working: {
        default: ['Working on it…', 'Taking care of it.', 'Nearly there…'],
        quick: ['Hmm, let me think…', 'One moment…', 'Pondering…'],
        writing: ['Writing it down…', 'Choosing cozy words…', 'One line at a time…'],
        research: ['Reading the sources…', 'Turning the pages…', 'Sniffing out facts…'],
        image: ['Painting, gently…', 'Mixing colours…', 'Little brush strokes…'],
        coding: ['Tapping out code…', 'Careful paws on keys…', 'Building it bit by bit…'],
        data: ['Counting it all up…', 'Lining up numbers…', 'Peering at the chart…'],
      },
      complete: {
        default: ['All done. Snack?', 'There we go.', 'Done, and nicely too.'],
        quick: ['There you go.', 'Hope that helps.', 'Easy peasy.'],
        writing: ['Wrote it for you.', 'Words are ready.', 'All written down.'],
        research: ['Found the good bits.', 'Here’s what I found.', 'Sources are in.'],
        image: ['Look, a picture!', 'Fresh off the easel.', 'Isn’t it lovely?'],
        coding: ['Code’s ready.', 'All typed up.', 'Here’s your code.'],
        data: ['Numbers are in.', 'All counted.', 'Here’s the tally.'],
      },
      interrupted: ['Oh! Stopping.', 'Okay, paws off.', 'Whoops, stopping here.', 'Alright, pausing.', 'No problem, I’ll wait.'],
    },
    options: [
      { key: 'fur', label: 'Fur', type: 'color', default: '#F5883A',
        choices: { Tangerine: '#F5883A', Honey: '#E7AE4A', Cocoa: '#9A6A4F', Berry: '#E56C8F', Sky: '#5FA6E6', Mint: '#4FBE9C', Slate: '#5C6370' } },
      { key: 'face', label: 'Expression', type: 'choice', default: 'smile',
        choices: { smile: 'Smile', joy: 'Joy', wow: 'Wow', sleepy: 'Sleepy' } },
      { key: 'hat', label: 'Beanie', type: 'toggle', default: true },
      { key: 'hatColor', label: 'Beanie colour', type: 'color', default: '#5DBB63', dependsOn: 'hat',
        choices: { Leaf: '#5DBB63', Cherry: '#E2504C', Ocean: '#3F7FD8', Sun: '#F2C230', Grape: '#8C6AD8' } },
      { key: 'glasses', label: 'Glasses', type: 'toggle', default: false },
    ],
  });
})();
