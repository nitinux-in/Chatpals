/* Builds one store image per ?shot= value, with every pal frozen in a chosen pose and speech bubble. */
(function () {
  const S = window.Sidekick;
  const root = document.getElementById('root');
  const shot = new URLSearchParams(location.search).get('shot') || '1';
  const ICON = '../../extension/icons/icon128.png';
  const h = html => { root.innerHTML = html; };

  // place a frozen pal into a host element: state + moment in time + optional bubble line
  function pal(host, id, state, t, cfg, line, anchor) {
    const def = S.characters[id];
    const a = new S.Avatar(host, def, cfg || {});
    a.svg.setAttribute('preserveAspectRatio', anchor || 'xMidYMax meet');
    a.def.apply(a.r, a.def.pose(state, t, a.cfg), a);
    a.frame = () => {};                       // freeze: stop the shared loop from repainting this one
    if (line) requestAnimationFrame(() => a.say(line, Infinity));
    return a;
  }
  const $ = s => root.querySelector(s);

  if (shot === '1') {   // hero: all four pals
    h(`<div class="frame navy" style="padding:64px 72px">
      <div class="brand"><img src="${ICON}" alt="">Chatpals</div>
      <h1 style="margin-top:24px;max-width:900px">A little pal for your <span class="yellow">AI chats</span></h1>
      <div class="sub" style="max-width:760px">Pick one. It sits on your chat box and reacts while you chat.</div>
      <div style="position:absolute;left:60px;right:60px;bottom:44px;display:grid;grid-template-columns:repeat(4,1fr);gap:20px;align-items:end">
        <div><div class="pal" id="p1" style="height:400px;padding-top:70px"></div><div class="label">Bruno</div></div>
        <div><div class="pal" id="p2" style="height:400px;padding-top:70px"></div><div class="label">Dex</div></div>
        <div><div class="pal" id="p3" style="height:400px;padding-top:70px"></div><div class="label">Mochi</div></div>
        <div><div class="pal" id="p4" style="height:400px;padding-top:70px"></div><div class="label">Biscuit</div></div>
      </div></div>`);
    pal($('#p1'), 'bear', 'idle', 300, {}, 'Mm, cozy.');
    pal($('#p2'), 'dino', 'noticed', 600, {}, 'On it!');
    pal($('#p3'), 'cat', 'idle', 300, {}, 'Do not disturb.');
    pal($('#p4'), 'dog', 'idle', 300, {}, 'Best day ever!');
  }

  if (shot === '2') {   // in action on a (generic, unbranded) chat page
    h(`<div class="frame cream" style="display:grid;grid-template-columns:430px 1fr;gap:40px;padding:64px 56px 0 72px">
      <div style="padding-top:60px">
        <h2>Lives on your <span style="color:#2F4FA3">chat box</span></h2>
        <div class="sub">Notices you typing, gets busy while the reply is written, and celebrates when it’s done.</div>
      </div>
      <div style="position:relative;background:#fff;border-radius:28px 28px 0 0;box-shadow:0 20px 60px rgba(20,30,60,.14);padding:40px 44px">
        <div style="margin-left:auto;width:fit-content;max-width:70%;background:#EEF1F7;border-radius:20px;padding:14px 20px;font:20px/1.4 system-ui">Write a short poem about Monday mornings</div>
        <div style="margin-top:26px;font:20px/1.6 system-ui;color:#3a3f52;max-width:560px">
          <div style="height:14px;width:92%;background:#E9ECF2;border-radius:7px;margin:10px 0"></div>
          <div style="height:14px;width:84%;background:#E9ECF2;border-radius:7px;margin:10px 0"></div>
          <div style="height:14px;width:88%;background:#E9ECF2;border-radius:7px;margin:10px 0"></div>
          <div style="height:14px;width:56%;background:#E9ECF2;border-radius:7px;margin:10px 0"></div>
        </div>
        <div style="position:absolute;left:44px;right:44px;bottom:48px;height:76px;border-radius:38px;border:2px solid #E3E6EE;background:#fff;display:flex;align-items:center;padding:0 14px 0 28px;font:20px system-ui;color:#9AA0B0">
          Message…<span style="margin-left:auto;width:48px;height:48px;border-radius:50%;background:#1D2132;display:grid;place-items:center">
          <svg width="20" height="20" viewBox="0 0 20 20"><rect x="5" y="5" width="10" height="10" rx="2" fill="#fff"/></svg></span></div>
        <div class="pal" id="p1" style="position:absolute;right:96px;bottom:118px;width:190px;height:260px"></div>
      </div></div>`);
    pal($('#p1'), 'bear', 'working', 150, {}, 'Writing it down…');
  }

  if (shot === '3') {   // reactions
    h(`<div class="frame navy" style="padding:64px 60px">
      <h2 style="text-align:center">Reacts to <span class="yellow">every moment</span></h2>
      <div class="sub" style="text-align:center">Each pal has its own personality and its own way of reacting.</div>
      <div style="position:absolute;left:40px;right:40px;bottom:48px;display:grid;grid-template-columns:repeat(4,1fr);gap:20px;align-items:end">
        <div><div class="pal" id="p1" style="height:440px;padding-top:80px"></div><div class="label">You type</div><div class="hint">Biscuit perks up</div></div>
        <div><div class="pal" id="p2" style="height:440px;padding-top:80px"></div><div class="label">It works</div><div class="hint">Dex types at full speed</div></div>
        <div><div class="pal" id="p3" style="height:440px;padding-top:80px"></div><div class="label">Reply is done</div><div class="hint">Bruno celebrates</div></div>
        <div><div class="pal" id="p4" style="height:440px;padding-top:80px"></div><div class="label">You press Stop</div><div class="hint">Mochi is not amused</div></div>
      </div></div>`);
    pal($('#p1'), 'dog', 'noticed', 600, {}, 'Yes? Yes?!');
    pal($('#p2'), 'dino', 'working', 110, {}, 'Shipping code…');
    pal($('#p3'), 'bear', 'complete', 1600, {}, 'All done. Snack?');
    pal($('#p4'), 'cat', 'interrupted', 300, {}, 'Rude.');
  }

  if (shot === '4') {   // make it yours
    h(`<div class="frame cream" style="padding:64px 60px">
      <h2 style="text-align:center">Make it <span style="color:#2F4FA3">yours</span></h2>
      <div class="sub" style="text-align:center">Colours, accessories, expressions, size, even a name tag.</div>
      <div style="position:absolute;left:110px;right:110px;bottom:34px;display:grid;grid-template-columns:repeat(3,1fr);gap:6px 40px;align-items:end">
        ${[1, 2, 3, 4, 5, 6].map(i => `<div class="pal" id="v${i}" style="height:280px;padding-top:44px"></div>`).join('')}
      </div></div>`);
    pal($('#v1'), 'bear', 'idle', 300, { fur: '#5FA6E6', hatColor: '#E2504C', glasses: true, face: 'joy' });
    pal($('#v2'), 'cat', 'idle', 300, { palette: 'tuxedo' });
    pal($('#v3'), 'dog', 'idle', 0, { coat: '#A8683C', collarColor: '#3F7FD8', tagName: 'Max' }, 'I’m Max!');
    pal($('#v4'), 'dino', 'idle', 300, { skin: '#A07BE0', spots: '#FFFFFF', tieColor: '#D64545' });
    pal($('#v5'), 'cat', 'idle', 300, { palette: 'oat' });
    pal($('#v6'), 'bear', 'idle', 300, { fur: '#E56C8F', hat: false, face: 'sleepy' });
  }

  if (shot === '5') {   // privacy
    const check = t => `<div style="display:flex;align-items:center;gap:18px;font-size:32px;font-weight:800;margin:18px 0">
      <span style="width:44px;height:44px;border-radius:50%;background:#3FAF6B;display:grid;place-items:center;flex:none">
      <svg width="26" height="26" viewBox="0 0 16 16"><path d="m4.2 8.3 2.4 2.4 5.2-5.2" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${t}</div>`;
    h(`<div class="frame navy" style="display:grid;grid-template-columns:1fr 470px;gap:30px;padding:80px 70px 40px 90px">
      <div>
        <h2>Private <span class="yellow">by design</span></h2>
        <div style="margin-top:36px">${check('Stays on your device')}${check('Never saves your chats')}${check('No account, tracking or ads')}</div>
        <div class="sub" style="margin-top:40px;font-size:20px">Works with ChatGPT, Gemini, Claude, Copilot, Perplexity, DeepSeek, Le Chat and Grok.</div>
      </div>
      <div class="pal" id="p1" style="height:640px;padding-top:110px;align-self:end"></div>
    </div>`);
    pal($('#p1'), 'dog', 'idle', 0, {}, 'Your secrets are safe!');
  }

  if (shot === 'tile') {   // 440x280 small promo tile
    h(`<div class="navy" style="width:440px;height:280px;position:relative;overflow:hidden;padding:30px 28px">
      <img src="${ICON}" alt="" style="width:40px;height:40px;border-radius:10px">
      <div style="font-size:40px;font-weight:800;letter-spacing:-.6px;margin-top:12px;line-height:1">Chatpals</div>
      <div style="font-size:17px;opacity:.82;margin-top:8px;max-width:170px;line-height:1.3;font-family:ui-sans-serif,system-ui,sans-serif">A little pal for your AI chats</div>
      <div class="pal" id="t1" style="position:absolute;right:112px;bottom:10px;width:150px;height:200px"></div>
      <div class="pal" id="t2" style="position:absolute;right:6px;bottom:10px;width:130px;height:225px"></div>
    </div>`);
    pal($('#t1'), 'dino', 'idle', 300, {});
    pal($('#t2'), 'dog', 'idle', 0, {});
  }
})();
