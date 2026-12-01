/* Welcome page: show all four pals idling, each saying hello once. */
(function () {
  const S = window.Sidekick;
  const box = document.getElementById('pals');
  S.order.forEach((id, i) => {
    const def = S.characters[id];
    const cell = document.createElement('div');
    cell.innerHTML = `<div class="pal" role="img" aria-label="${def.name} the ${def.species.toLowerCase()}"></div><div class="name">${def.name}</div>`;
    box.appendChild(cell);
    const a = new S.Avatar(cell.querySelector('.pal'), def, {});
    setTimeout(() => a.say(S.line(def, 'noticed'), 2600), 600 + i * 700);
  });
})();
