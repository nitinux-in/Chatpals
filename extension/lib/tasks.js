/* Task choreography: which states a sidekick goes through for each kind of task, and where it goes.
 * Every flow starts with `noticed` while the user types, and any flow can end early in `interrupted` (Stop).
 * Durations here only drive the simulation in the Studio. In the real app each step ends on a real event
 * (e.g. `working` lasts until the response finishes streaming). */
(function () {
  const S = window.Sidekick;

  S.tasks = {
    quick: {
      label: 'Quick question',
      where: 'Stays home by the composer. No travel, no celebration.',
      flow: [['working', 1400], ['idle', 0, 'complete']],      // ends with a quiet line, not the big complete animation
    },
    writing: {
      label: 'Writing',
      where: 'Walks alongside the response as the text streams in, then taps the finished text.',
      flow: [['moving', 900], ['working', 3000], ['complete', 0]],
    },
    research: {
      label: 'Research',
      where: 'Visits the source cards and highlights them as they arrive.',
      flow: [['moving', 900], ['working', 3200], ['complete', 0]],
    },
    image: {
      label: 'Image',
      where: 'Goes to the canvas and paints while the image generates.',
      flow: [['moving', 900], ['working', 3400], ['complete', 0]],
    },
    coding: {
      label: 'Coding',
      where: 'Visits the code block and reacts as code is produced.',
      flow: [['moving', 900], ['working', 3000], ['complete', 0]],
    },
    data: {
      label: 'Data analysis',
      where: 'Points at the chart and highlights the values it finds.',
      flow: [['moving', 900], ['working', 3000], ['complete', 0]],
    },
  };

  // first match wins, so "write code" is coding, not writing
  const KEYWORDS = [
    ['image', /\b(image|picture|draw|paint|illustrat\w*|logo|photo|sketch|poster)\b/i],
    ['coding', /\b(code|function|bug|script|regex|api|sql|python|javascript|typescript|css|html|component)\b/i],
    ['data', /\b(data|chart|graph|csv|spreadsheet|analy[sz]\w*|statistics?|trend|metrics?)\b/i],
    ['research', /\b(research|find|search|sources?|compare|look up|news|latest)\b/i],
    ['writing', /\b(write|draft|essay|email|letter|story|poem|blog|rewrite|summari[sz]e)\b/i],
  ];
  S.detectTask = text => (KEYWORDS.find(([, re]) => re.test(text)) || ['quick'])[0];

  // pick a line in the character's voice for a state (optionally specific to a task); avoids immediate repeats
  const last = {};
  S.line = (def, key, task = 'default') => {
    let entry = def.lines && def.lines[key];
    if (!entry) return null;
    if (!Array.isArray(entry)) entry = entry[task] || entry.default;
    if (!entry || !entry.length) return null;
    const id = def.id + key + task;
    let i = Math.floor(Math.random() * entry.length);
    if (entry.length > 1 && i === last[id]) i = (i + 1) % entry.length;
    last[id] = i;
    return entry[i];
  };
})();
