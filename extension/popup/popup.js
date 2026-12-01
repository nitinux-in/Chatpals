/* Popup: preview and pick your pal, then tweak it in collapsible sections (one open at a time).
 * Every change is saved to chrome.storage.sync and applies live to open chat tabs. */
(async function () {
  const S = window.Sidekick;
  const store = window.SidekickSettings;
  const $ = id => document.getElementById(id);
  let settings = await store.load();
  const cfgOf = id => S.withDefaults(S.characters[id], settings.configs[id]);
  const save = () => store.save(settings);

  // ---------- shown as the in-page panel: add a close button and Esc ----------
  if (new URLSearchParams(location.search).has('embed')) {
    document.body.classList.add('embed');
    const close = () => parent.postMessage('chatpals-close', '*');
    $('close').hidden = false;
    $('close').addEventListener('click', close);
    addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
    // tell the panel how tall the content is, so it hugs it (grows when a section opens)
    // measure the body itself (not the scroll height, which never drops below the panel's current height)
    const report = () => parent.postMessage({ type: 'chatpals-height', h: Math.ceil(document.body.getBoundingClientRect().height) }, '*');
    new ResizeObserver(report).observe(document.body);
    document.addEventListener('toggle', () => requestAnimationFrame(report), true);   // a section opened or closed
    report();
  }

  // show focus rings only while navigating with the keyboard
  addEventListener('keydown', e => { if (e.key === 'Tab' || e.key.startsWith('Arrow')) document.body.classList.add('kbd'); }, true);
  addEventListener('pointerdown', () => document.body.classList.remove('kbd'), true);

  // ---------- accordion: only one section open (native via <details name>, with a fallback) ----------
  const sections = [...document.querySelectorAll('details.acc')];
  sections.forEach(d => d.addEventListener('toggle', () => {
    if (d.open) sections.forEach(o => { if (o !== d) o.open = false; });
  }));

  // ---------- sites ----------
  const updateSitesVal = () => {
    const all = window.SidekickAdapters, on = all.filter(s => settings.sites[s.id] !== false).length;
    $('sitesVal').textContent = on === all.length ? 'All' : `${on} of ${all.length}`;
  };
  window.SidekickAdapters.forEach(site => {
    const lab = document.createElement('label');
    const inp = Object.assign(document.createElement('input'), { type: 'checkbox', className: 'switch', checked: settings.sites[site.id] !== false });
    inp.addEventListener('change', () => { settings.sites[site.id] = inp.checked; save(); updateSitesVal(); });
    lab.append(document.createTextNode(site.name), inp);
    $('sites').appendChild(lab);
  });
  updateSitesVal();

  // ---------- size ----------
  const sizeLabel = () => (Object.entries(store.SIZES).find(([, v]) => v === (+settings.size || 1)) || ['Medium'])[0];
  Object.entries(store.SIZES).forEach(([label, value], i) => {
    const inp = Object.assign(document.createElement('input'), {
      type: 'radio', name: 'size', id: `size-${i}`, value, checked: (+settings.size || 1) === value,
    });
    const lab = document.createElement('label'); lab.htmlFor = inp.id; lab.textContent = label;
    inp.addEventListener('change', () => { settings.size = value; save(); $('sizeVal').textContent = label; });
    $('sizes').append(inp, lab);
  });
  $('sizeVal').textContent = sizeLabel();

  // ---------- pal picker ----------
  const thumbs = {};
  S.order.forEach(id => {
    const def = S.characters[id];
    const b = document.createElement('button');
    b.className = 'pick'; b.type = 'button'; b.setAttribute('role', 'radio'); b.dataset.id = id;
    b.innerHTML = `<div class="thumb"></div>${def.name}`;
    b.addEventListener('click', () => select(id));
    b.addEventListener('keydown', e => {
      const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (!d) return;
      e.preventDefault();
      const next = S.order[(S.order.indexOf(id) + d + S.order.length) % S.order.length];
      select(next); $('picker').querySelector(`[data-id="${next}"]`).focus();
    });
    $('picker').appendChild(b);
    thumbs[id] = new S.Avatar(b.querySelector('.thumb'), def, cfgOf(id));
  });

  // ---------- hero preview ----------
  let avatar = null;
  // one "Play" button runs a short preview of the reactions instead of six separate state buttons
  let demo = [];
  const playBtn = $('play');
  const stopDemo = () => {
    demo.forEach(clearTimeout); demo = [];
    playBtn.classList.remove('on'); playBtn.querySelector('span').textContent = 'Play';
  };
  playBtn.addEventListener('click', () => {
    if (demo.length) { stopDemo(); avatar.setState('idle'); return; }
    playBtn.classList.add('on'); playBtn.querySelector('span').textContent = 'Stop';
    let at = 0;
    [['noticed', 1500], ['moving', 1400], ['working', 2300], ['complete', 2300]].forEach(([s, ms]) => {
      demo.push(setTimeout(() => avatar.setState(s), at)); at += ms;
    });
    demo.push(setTimeout(stopDemo, at));
  });
  function onState(s) {
    $('stage').setAttribute('aria-label', `${avatar.def.name}, ${s}`);
    if (s !== 'idle') avatar.say(S.line(avatar.def, s), 2000); else avatar.say(null);
  }

  function select(id) {
    stopDemo();
    settings.selected = id; save();
    [...$('picker').children].forEach(b => {
      const on = b.dataset.id === id;
      b.setAttribute('aria-checked', String(on)); b.tabIndex = on ? 0 : -1;
    });
    if (avatar) avatar.destroy();
    const def = S.characters[id];
    avatar = new S.Avatar($('stage'), def, cfgOf(id));
    avatar.onState = onState;
    onState('idle');
    $('palName').innerHTML = '';
    $('palName').append(def.name, Object.assign(document.createElement('small'), { textContent: def.species }));
    buildOptions(def);
    updateLookVal(def);
  }

  // the "Look" row shows the main colour choice (e.g. "Juicy" or "Tangerine"), so it reads without opening
  function updateLookVal(def) {
    const o = def.options.find(x => x.type === 'palette' || x.type === 'color');
    const v = cfgOf(def.id)[o.key];
    const name = o.type === 'palette' ? (o.choices[v] || {}).label : (Object.entries(o.choices).find(([, c]) => c === v) || [])[0];
    $('lookVal').textContent = name || '';
  }

  // ---------- options for the selected pal (generated from its definition) ----------
  function buildOptions(def) {
    const box = $('options'); box.innerHTML = '';
    const cfg = cfgOf(def.id);
    const update = (key, val) => {
      settings.configs[def.id] = { ...cfgOf(def.id), [key]: val }; save();
      const c = cfgOf(def.id);
      avatar.setConfig(c); thumbs[def.id].setConfig(c); updateLookVal(def);
      box.querySelectorAll('[data-depends]').forEach(el => el.classList.toggle('off', !c[el.dataset.depends]));
    };
    def.options.filter(o => o.type !== 'toggle').forEach(o => {
      const fs = document.createElement('fieldset');
      fs.innerHTML = `<legend>${o.label}</legend>`;
      if (o.type === 'text') {
        const inp = Object.assign(document.createElement('input'), { type: 'text', value: cfg[o.key] || '', maxLength: o.maxLength || 20, className: 'textopt' });
        inp.setAttribute('aria-label', o.label);
        if (o.dependsOn) { inp.dataset.depends = o.dependsOn; inp.classList.toggle('off', !cfg[o.dependsOn]); }
        let timer = 0;
        inp.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(() => update(o.key, inp.value.trim()), 300); });
        fs.appendChild(inp); box.appendChild(fs);
        return;
      }
      const row = document.createElement('div');
      const swatch = o.type === 'color' || o.type === 'palette';
      row.className = 'row ' + (swatch ? 'swatches' : 'seg');
      if (o.dependsOn) { row.dataset.depends = o.dependsOn; row.classList.toggle('off', !cfg[o.dependsOn]); }
      Object.entries(o.choices).forEach(([k, v], i) => {
        const val = o.type === 'color' ? v : k, text = o.type === 'color' ? k : o.type === 'palette' ? v.label : v;
        const id = `${def.id}-${o.key}-${i}`;
        const inp = Object.assign(document.createElement('input'), { type: 'radio', name: `${def.id}-${o.key}`, id, value: val, checked: cfg[o.key] === val });
        const lab = document.createElement('label'); lab.htmlFor = id;
        if (swatch) {
          lab.style.setProperty('--c', o.type === 'palette' ? `linear-gradient(135deg, ${v.fur} 0 52%, ${v.yarn} 52% 76%, ${v.patch} 76%)` : val);
          lab.title = text; lab.innerHTML = `<span class="sr">${text}</span>`;
        } else lab.textContent = text;
        inp.addEventListener('change', () => update(o.key, val));
        row.append(inp, lab);
      });
      fs.appendChild(row); box.appendChild(fs);
    });
    const toggles = def.options.filter(o => o.type === 'toggle');
    if (toggles.length) {
      const fs = document.createElement('fieldset');
      fs.innerHTML = `<legend>Accessories</legend>`;
      const row = document.createElement('div'); row.className = 'row'; row.style.gap = '18px';
      toggles.forEach(o => {
        const lab = document.createElement('label'); lab.className = 'check';
        const inp = Object.assign(document.createElement('input'), { type: 'checkbox', className: 'switch', checked: !!cfg[o.key] });
        inp.addEventListener('change', () => update(o.key, inp.checked));
        lab.append(inp, document.createTextNode(o.label));
        row.appendChild(lab);
      });
      fs.appendChild(row); box.appendChild(fs);
    }
  }

  // ---------- privacy: pause on the chat this panel was opened from ----------
  let chatKey = new URLSearchParams(location.search).get('chat');
  const renderPause = () => {
    $('pauseRow').hidden = !chatKey;
    if (chatKey) $('pause').checked = (settings.paused || []).includes(chatKey);
  };
  $('pause').addEventListener('change', () => {
    let list = (settings.paused || []).filter(k => k !== chatKey);
    if ($('pause').checked) list = [chatKey, ...list].slice(0, store.MAX_PAUSED);
    settings.paused = list; save();
  });
  // the page sends the current chat when the panel reopens (chat sites change URL without reloading)
  addEventListener('message', e => {
    if (e.data && e.data.type === 'chatpals-chat' && typeof e.data.key === 'string' && e.data.key.length < 300) {
      chatKey = e.data.key; renderPause();
    }
  });
  renderPause();

  select(S.characters[settings.selected] ? settings.selected : 'bear');
})();
