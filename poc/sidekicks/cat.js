/* Mochi the Cat: lazy, curious, does things on their own terms. Lies on a cushion (its home spot) hugging yarn. */
(function () {
  const { U } = Sidekick;
  const { TAU, n } = U;

  const css = `
  .sk-cat .fur{fill:var(--fur)} .sk-cat .limb{stroke:var(--fur);stroke-linecap:round}
  .sk-cat .ln{stroke:var(--line);fill:none;stroke-linecap:round;stroke-linejoin:round}
  .sk-cat .yarn{fill:var(--yarn);stroke:color-mix(in oklab,var(--yarn) 62%,black);stroke-width:3} .sk-cat .yl{stroke:color-mix(in oklab,var(--yarn) 60%,white);fill:none;stroke-width:2.6;stroke-linecap:round}
  .sk-cat .cushion{fill:var(--cushion)} .sk-cat .cl{stroke:#fff;opacity:.6;fill:none;stroke-width:2;stroke-linecap:round}
  .sk-cat .pink{fill:#F4A3B4} .sk-cat .patch{fill:var(--patch)}
  .sk-cat .ink{stroke:#3A2E2A;fill:none;stroke-linecap:round;stroke-linejoin:round}
  /* theme-aware outline so dark fur reads on dark UIs and light fur on light UIs */
  .sk-cat{--rim:color-mix(in oklab,var(--fur) 72%,#000)}
  @media (prefers-color-scheme: dark){:root:not([data-theme=light]) .sk-cat{--rim:color-mix(in oklab,var(--fur) 52%,#fff)}}
  :root[data-theme=dark] .sk-cat,.sk-dark .sk-cat{--rim:color-mix(in oklab,var(--fur) 52%,#fff)}
  .sk-cat .rimf{flood-color:var(--rim)}
  .sk-cat .string{stroke:var(--rim)}`;

  const OPEN_EYE = `<ellipse rx="9" ry="8" fill="#fff"/><ellipse class="pup" rx="4" ry="6" fill="#1A1F33"/>`;

  const markup = u => `
  <defs>
    <clipPath id="${u}b"><path d="M108 218C104 168 150 144 202 150C258 158 302 192 302 242C302 296 258 322 198 320C140 318 112 282 108 218Z"/></clipPath>
    <filter id="${u}o" x="-10%" y="-10%" width="120%" height="120%">
      <feMorphology in="SourceAlpha" operator="dilate" radius="2.5" result="d"/>
      <feFlood class="rimf" result="c"/>
      <feComposite in="c" in2="d" operator="in" result="o"/>
      <feMerge><feMergeNode in="o"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
  </defs>
  <g class="home">
    <ellipse cx="200" cy="300" rx="150" ry="50" class="cushion"/>
    <path class="cl" d="M92 300Q118 330 160 342M205 346Q252 340 292 318M244 262Q284 270 322 292"/>
  </g>
  <ellipse class="shadow" cx="205" cy="352" rx="90" ry="8" fill="rgba(30,30,60,.13)"/>
  <g class="rig"><g filter="url(#${u}o)">
    <path class="tail limb" fill="none"/>
    <g class="leg"><line x1="262" y1="254" x2="292" y2="186" class="limb" stroke-width="30"/>
      <circle class="patch" cx="292" cy="186" r="14"/>
      <path class="ink" stroke-width="1.6" d="M285 180l4-6M292 179l2-7M299 183l3-5"/></g>
    <g class="earL"><path d="M-16 8L-12-36L18-4Z" class="fur"/></g>
    <g class="earR"><path d="M-16 4L6-36L18 6Z" class="fur"/></g>
    <path class="fur" d="M108 218C104 168 150 144 202 150C258 158 302 192 302 242C302 296 258 322 198 320C140 318 112 282 108 218Z"/>
    <g clip-path="url(#${u}b)"><ellipse class="patch" cx="168" cy="223" rx="44" ry="20"/><ellipse class="patch" cx="202" cy="294" rx="80" ry="34"/></g>
    <path class="ln" stroke-width="2" opacity=".55" d="M150 274Q176 292 210 283M226 298Q240 304 252 297M120 242Q126 258 138 264"/>
    <g class="face">
      <path class="eyeCL ln" stroke-width="3" d="M135 197Q146 188 157 197"/>
      <path class="eyeCR ln" stroke-width="3" d="M173 189Q184 180 195 189"/>
      <g class="eyeOL">${OPEN_EYE}</g>
      <g class="eyeOR">${OPEN_EYE}</g>
      <ellipse class="pink" cx="138" cy="212" rx="6" ry="3.5" opacity=".6"/><ellipse class="pink" cx="196" cy="204" rx="6" ry="3.5" opacity=".6"/>
      <path class="pink" d="M161 204L171 204L166 210Z"/>
      <path class="ink" stroke-width="1.8" d="M160 213Q163 217 166 213Q169 217 172 213"/>
    </g>
    <g class="yarn-g"><circle r="40" class="yarn"/>
      <g class="yarn-lines"><path class="yl" d="M-30-20Q0-40 30-22M-38 0Q-5-18 36 8M-30 22Q0 0 26 30M-10-38Q10 0-4 38"/></g></g>
    <g class="pawL"><line class="limb" stroke-width="24"/><g class="toes"><circle class="patch" cy="6" r="12"/><path class="ink" stroke-width="1.6" d="M-5 0v6M0-1v7M5 0v6"/></g></g>
    <g class="pawR"><line class="limb" stroke-width="24"/><g class="toes"><circle class="patch" cy="6" r="12"/><path class="ink" stroke-width="1.6" d="M-5 0v6M0-1v7M5 0v6"/></g></g>
    </g>
    <!-- thin lines stay outside the outline filter -->
    <path class="ln whiskers" stroke-width="1.4" opacity=".8" d="M130 209L96 201M130 215L94 217M198 207L232 197M198 213L234 213"/>
    <path class="string" fill="none" stroke-width="1.5"/>
  </g>
  <path class="heart h1 pink" d="M0 4C-8-4-10-10-5-12C-2-13 0-11 0-9C0-11 2-13 5-12C10-10 8-4 0 4Z"/>
  <path class="heart h2 pink" d="M0 4C-8-4-10-10-5-12C-2-13 0-11 0-9C0-11 2-13 5-12C10-10 8-4 0 4Z"/>`;

  function bind(svg) {
    const q = s => svg.querySelector(s);
    const paw = s => ({ g: q(s), line: q(s + ' line'), toes: q(s + ' .toes') });
    return {
      home: q('.home'), shadow: q('.shadow'), rig: q('.rig'), tail: q('.tail'), leg: q('.leg'),
      earL: q('.earL'), earR: q('.earR'), yarn: q('.yarn-g'), yarnLines: q('.yarn-lines'), string: q('.string'),
      eyeCL: q('.eyeCL'), eyeCR: q('.eyeCR'), eyeOL: q('.eyeOL'), eyeOR: q('.eyeOR'),
      pupils: [...svg.querySelectorAll('.pup')],
      pawL: paw('.pawL'), pawR: paw('.pawR'), h1: q('.h1'), h2: q('.h2'),
    };
  }

  const EYES = { closed: [1, 1, 0, 0], open: [0, 0, 1, 1], peek: [1, 0, 0, 1], wide: [0, 0, 1, 1] };
  const dir = a => [Math.cos(a), Math.sin(a)];

  function setPaw(pw, bx, by, tx, ty) {
    pw.line.setAttribute('x1', bx); pw.line.setAttribute('y1', by);
    pw.line.setAttribute('x2', n(tx)); pw.line.setAttribute('y2', n(ty));
    U.tf(pw.toes, `translate(${n(tx)} ${n(ty - 6)})`);
  }

  function apply(r, p, a) {
    r.home.style.opacity = n(p.home);
    const sh = 1 + p.hop / 110;             // shadow shrinks and fades as the cat leaves the ground
    r.shadow.setAttribute('rx', n(90 * sh));
    r.shadow.style.opacity = n((1 - p.home) * U.clamp(sh, 0.35, 1));
    U.tf(r.rig, `translate(0 ${n(p.hop)}) rotate(${n(p.roll)} 205 236) translate(205 236) scale(${n(p.sx)} ${n(p.sy)}) translate(-205 -236)`);

    // tail: a curve whose angle sweeps (0 = pointing right, + = down)
    const bx = 288, by = 272, L = 115;
    const [ex, ey] = dir(p.ta), [c1x, c1y] = dir(p.ta * 0.5), [c2x, c2y] = dir(p.ta * 1.25);
    const end = [bx + ex * L, by + ey * L];
    r.tail.setAttribute('d', `M${bx} ${by}C${n(bx + c1x * 55)} ${n(by + c1y * 55)} ${n(end[0] - c2x * 40)} ${n(end[1] - c2y * 40)} ${n(end[0])} ${n(end[1])}`);
    r.tail.setAttribute('stroke-width', n(p.tw));

    U.tf(r.leg, `rotate(${n(p.kick)} 262 254)`);
    U.tf(r.earL, `translate(132 162) rotate(${n(-14 - p.ear)})`);
    U.tf(r.earR, `translate(182 150) rotate(${n(8 + p.ear)})`);

    const m = EYES[p.eyes] || EYES.closed;
    [r.eyeCL, r.eyeCR, r.eyeOL, r.eyeOR].forEach((el, i) => (el.style.display = m[i] ? '' : 'none'));
    const es = p.eyes === 'wide' ? 1.3 : 1;
    U.tf(r.eyeOL, `translate(146 194) scale(${es})`);
    U.tf(r.eyeOR, `translate(184 186) scale(${es})`);
    r.pupils.forEach(pu => U.tf(pu, `translate(0 ${n(p.py)}) scale(${p.eyes === 'wide' ? 0.75 : 1})`));

    U.tf(r.yarn, `translate(215 ${n(222 + p.yy)})`);
    U.tf(r.yarnLines, `rotate(${n(p.yr)})`);
    const sw = 14 * p.string;
    r.string.setAttribute('d', `M248 ${n(240 + p.yy)}C${n(282 + sw)} 252 ${n(300 - sw)} 300 330 346`);

    setPaw(r.pawL, 168, 268, 196 + p.pLx, 232 + p.pLy + p.yy * 0.8);
    setPaw(r.pawR, 250, 262, 238 + p.pRx, 226 + p.pRy + p.yy * 0.8);

    const h = p.heart;
    [[r.h1, h, 150], [r.h2, U.clamp((h - 0.3) / 0.7, 0, 1), 222]].forEach(([el, q, x]) => {
      U.tf(el, `translate(${n(x + 8 * Math.sin(q * 6))} ${n(150 - 80 * q)}) scale(${n(1.3 + 0.4 * q)})`);
      el.style.opacity = n(q > 0 ? Math.sin(Math.PI * q) : 0);
    });
  }

  const REST = { roll: 0, hop: 0, sx: 1, sy: 1, home: 1, ta: 0.3, tw: 18, ear: 0, eyes: 'closed', py: 0,
    yr: 0, yy: 0, pLx: 0, pLy: 0, pRx: 0, pRy: 0, kick: 0, heart: 0, string: 0 };

  function pose(state, t) {
    const p = { ...REST };
    const br = Math.sin((t / 1700) * TAU);
    switch (state) {
      case 'idle': {                       // hugging yarn, slow tail swish (reference)
        p.sx = p.sy = 1 + 0.012 * br;
        p.ta = 0.2 + 1.0 * Math.sin((t / 2600) * TAU);
        p.yr = 8 * Math.sin((t / 1400) * TAU);
        p.pLy = 3 * Math.sin((t / 700) * TAU); p.pRy = -p.pLy;
        p.kick = 6 * Math.sin((t / 2600) * TAU + 1);
        p.string = Math.sin((t / 1300) * TAU);
        break;
      }
      case 'noticed': {                    // opens one eye, ears perk, tail-tip twitch. That's all.
        p.sx = p.sy = 1 + 0.012 * br;
        p.eyes = 'peek'; p.ear = -10 * U.out(U.ramp(t, 0, 220));
        p.ta = 0.5 + 0.08 * Math.sin((t / 150) * TAU);
        break;
      }
      case 'moving': {                     // hop-rolls over there: crouch → spring + tumble → squash landing → settle
        const T = 820, q = (t % T) / T;
        p.home = 0;
        // anticipation crouch
        const crouch = U.bump(q, 0, 0.2);
        // airborne tumble with ease in/out, so it accelerates then slows into the landing
        const a = U.ramp(q, 0.16, 0.74);
        const air = a > 0 && a < 1;
        p.roll = 360 * U.inOut(a);
        p.hop = air ? -44 * Math.sin(Math.PI * a) : 0;
        // spin speed (0..1) drives secondary motion
        const w = air ? Math.sin(Math.PI * a) : 0;
        // landing squash, then a small rebound
        const land = U.bump(q, 0.72, 0.92), rebound = U.bump(q, 0.88, 1);
        p.sy = 1 - 0.1 * crouch + 0.05 * w - 0.14 * land + 0.03 * rebound;
        p.sx = 1 + 0.08 * crouch - 0.03 * w + 0.11 * land - 0.02 * rebound;
        p.ta = 0.6 + 1.1 * w;              // tail flung out by the spin
        p.tw = 18 - 3 * w;
        p.ear = 30 * w;                    // ears pinned back while spinning
        p.eyes = w > 0.25 ? 'closed' : land > 0.3 ? 'wide' : 'open';
        p.pLy = 6 * w; p.pRy = 6 * w;      // paws hug the yarn tight
        p.kick = -18 * w + 8 * land;
        p.string = Math.sin(q * TAU);
        break;
      }
      case 'working': {                    // batting the yarn up and catching it
        const ph = (t % 800) / 800, up = Math.sin(Math.PI * ph);
        p.eyes = 'open'; p.py = -3; p.ear = -8;
        p.yy = -46 * up; p.yr = ph * 90;
        p.pLy = -18 * up; p.pRy = -18 * up; p.pLx = 6 * up;
        p.ta = 0.3 + 0.25 * Math.sin((t / 300) * TAU);
        p.kick = 10 * Math.sin((t / 400) * TAU);
        p.string = Math.sin((t / 400) * TAU);
        break;
      }
      case 'complete': {                   // big stretch, then purrs with floating hearts
        const s = U.bump(t, 0, 900);
        p.sx = 1 + 0.08 * s; p.sy = 1 - 0.06 * s;
        p.pLy = -22 * s; p.pRy = -22 * s; p.pLx = -10 * s; p.pRx = 10 * s; p.kick = 25 * s;
        p.heart = U.ramp(t, 500, 2000);
        p.ta = 0.2 + 0.4 * Math.sin((t / 900) * TAU);
        break;
      }
      case 'interrupted': {                // puffs up, ears flat, tail bristles straight up
        const k = U.out(U.ramp(t, 0, 120)) * (1 - U.ramp(t, 800, 1400));
        p.sx = p.sy = 1 + 0.1 * k;
        p.ear = 35 * k; p.eyes = k > 0.2 ? 'wide' : 'peek';
        p.ta = U.lerp(0.3, -1.45, k); p.tw = 18 + 8 * k;
        p.yy = 14 * k; p.hop = -10 * U.bump(t, 0, 220);
        break;
      }
    }
    return p;
  }

  // Curated palettes (fur, cream patch, yarn, cushion, line): complementary but softened, like a risograph print.
  const PALETTES = {
    juicy:    { label: 'Juicy',     fur: '#EC6A35', patch: '#FBF4EA', yarn: '#4E80D6', cushion: '#CADDF6', line: '#2F2623' },
    tuxedo:   { label: 'Tuxedo',    fur: '#2A2A30', patch: '#F6F1E8', yarn: '#EE6C3B', cushion: '#F3D6C4', line: '#FFFFFF' },
    blueberry:{ label: 'Blueberry', fur: '#6F86C9', patch: '#F7F1E6', yarn: '#F2A93B', cushion: '#F5E2B5', line: '#FFFFFF' },
    oat:      { label: 'Oat milk',  fur: '#E7D6BC', patch: '#FFFDF8', yarn: '#6BA77A', cushion: '#F2C6B6', line: '#4A3A34' },
    apricot:  { label: 'Apricot',   fur: '#F2A25C', patch: '#FFF6EA', yarn: '#7B63C6', cushion: '#DDD4F3', line: '#3A2E2A' },
    midnight: { label: 'Midnight',  fur: '#2D3A66', patch: '#F3EEE4', yarn: '#F1C04E', cushion: '#E9C3C8', line: '#FFFFFF' },
  };

  Sidekick.register({
    id: 'cat', name: 'Mochi', species: 'Cat',
    trait: 'Lazy, curious, does things on their own terms. Hugs a ball of yarn on a favourite cushion.',
    viewBox: '0 60 400 310',
    css, markup, bind, apply, pose,
    configure(svg, cfg) {
      const pal = PALETTES[cfg.palette] || PALETTES.juicy;
      for (const k of ['fur', 'patch', 'yarn', 'cushion', 'line']) svg.style.setProperty('--' + k, pal[k]);
    },
    states: {
      idle: { still: 0 }, noticed: { still: 300 }, moving: { still: 220 }, working: { still: 400 },
      complete: { duration: 2000, still: 1200 },
      interrupted: { duration: 1400, still: 300 },
    },
    notes: {
      idle: 'Lies on the cushion hugging yarn, tail swishing slowly.',
      noticed: 'Opens one eye. Ears perk. Tail tip twitches. That’s all you get.',
      moving: 'Rolls over there like a ball and leaves the cushion behind.',
      working: 'Bats the yarn up and catches it, again and again.',
      complete: 'A big stretch, then purrs with floating hearts.',
      interrupted: 'Puffs up, ears flat, tail bristling straight up.',
    },
    bubbleAt: [212, 122],
    lines: {   // aloof, minimal effort, secretly proud
      idle: ['Zzz…', 'Do not disturb.', 'Nap in progress.', 'This yarn is mine.', '*purrs quietly*'],
      noticed: ['…mrrp?', 'Hm. You again.', '*one eye opens*', 'What now.', 'If you insist.', 'Listening. Barely.'],
      moving: {
        default: ['Fine. Rolling…', 'Ugh. Coming.', 'Only because I want to.', 'Rolling, not walking.', 'Don’t rush me.'],
      },
      working: {
        default: ['Doing it. Slowly.', 'Concentrating. Shh.', 'Busy. Very busy.'],
        quick: ['Thinking. Ish.', 'Hmm. Fine.', 'Considering it.'],
        writing: ['Pawing at words…', 'Knocking words into place…', 'Writing. Don’t watch.'],
        research: ['Sniffing the sources…', 'Pouncing on facts…', 'Investigating. Suspiciously.'],
        image: ['Batting colours around…', 'Making art. Obviously.', 'Swatting paint…'],
        coding: ['Walking on the keyboard…', 'Coding with my paws.', 'Chasing bugs…'],
        data: ['Swatting numbers…', 'Batting at the chart…', 'Counting. Ugh.'],
      },
      complete: {
        default: ['Done. Nap time.', 'There. You may thank me.', 'Finished. Obviously.'],
        quick: ['There. Happy?', 'Answered. Now shoo.', 'Done. Easy.'],
        writing: ['Words. Delivered.', 'I wrote a thing.', 'Read it. I’ll wait.'],
        research: ['Found stuff.', 'Brought you facts.', 'Caught some sources.'],
        image: ['Masterpiece. Obviously.', 'Behold.', 'Art. You’re welcome.'],
        coding: ['Code. You’re welcome.', 'Done coding. Treats?', 'There. Code.'],
        data: ['Numbers. Sorted.', 'Chart, conquered.', 'Counted. Nap now.'],
      },
      interrupted: ['Hss! Fine.', 'Rude.', 'Excuse me?!', 'Fine. Whatever.', 'I was busy, you know.'],
    },
    options: [
      { key: 'palette', label: 'Colours', type: 'palette', default: 'juicy', choices: PALETTES },
    ],
  });
})();
