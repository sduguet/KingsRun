// Affichage du classement (remplace la partie HTML/PHP de pages/ladder.php)
(() => {
  const params = new URLSearchParams(location.search);
  const level = params.get('level') || '1';

  // --- État du formulaire (équivalent des "checked" générés en PHP) ---
  const radio = document.querySelector(`.select-list__input[value="${CSS.escape(level)}"]`)
    || document.querySelector('#level1');
  radio.checked = true;
  document.querySelector('.select__result').textContent =
    level === 'run' ? 'Run complète' : `Level ${radio.value}`;

  // Niveau final (8) : aucun diamant, donc pas de catégorie 100% ; on masque le switch ANY%/100%
  const FINAL_LEVEL = '8';
  if (level === FINAL_LEVEL) {
    params.delete('toggle');
    document.querySelector('.switch').style.display = 'none';
  }

  if (params.get('toggle')) document.querySelector('#toggle').checked = true;
  if (params.get('nohit')) document.querySelector('#nohit').checked = true;
  if (params.get('nodeath')) document.querySelector('#nodeath').checked = true;

  // --- Envoi du formulaire au moindre changement (comme avant) ---
  const sumbit = document.querySelector('#sumbit');
  ['#nohit', '#toggle', '#nodeath'].forEach((sel) => {
    document.querySelector(sel).addEventListener('change', () => sumbit.click());
  });
  document.querySelectorAll('.select input').forEach((input) => {
    input.addEventListener('change', () => sumbit.click());
  });

  // --- Formatage identique au switch PHP (temps stocké en MMSSCC) ---
  function formatTime(time) {
    const t = Number(time);
    const s = String(t);
    if (t > 99999) return `${s.slice(0, 2)}:${s.slice(2, 4)}:${s.slice(4, 6)}`;
    if (t > 9999) return `0${s.slice(0, 1)}:${s.slice(1, 3)}:${s.slice(3, 5)}`;
    if (t > 999) return `00:${s.slice(0, 2)}:${s.slice(2, 4)}`;
    if (t > 99) return `00:0${s.slice(0, 1)}:${s.slice(1, 3)}`;
    return `00:00:${s.padStart(2, '0')}`;
  }

  const pad = (n) => String(n).padStart(2, '0');
  function formatDate(iso, withTime) {
    const d = new Date(iso);
    const date = `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`;
    return withTime ? `${date} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}` : date;
  }

  function p(className, text) {
    const el = document.createElement('p');
    el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  }

  function fillRow(row, place, username, record, full) {
    row.append(
      p('row__place', place),
      p('row__username', username),
      p('row__time', formatTime(record.time)),
      p('row__hits', record.nbHits),
      p('row__deaths', record.nbDeaths),
    );
    const diamonds = p('row__diamonds');
    const result = document.createElement('span');
    result.className = 'row__diamonds--result';
    result.textContent = record.nbDiamonds;
    diamonds.append(result, `/${full}`);
    const date = p('row__date', formatDate(record.date, false));
    date.dataset.info = formatDate(record.date, true);
    row.append(diamonds, date);
  }

  const list = document.querySelector('.ladder-list');

  window.kingsRunMe.then(async ({ maxLevelCleared }) => {
    // L'onglet "Level 8" n'apparaît qu'une fois le niveau final atteint (pas de spoil)
    if (maxLevelCleared >= 7 || level === FINAL_LEVEL) {
      document.querySelector('.select-list__ele--final').style.display = '';
    }

    const res = await fetch(`/api/ladder?${params.toString()}`, { credentials: 'same-origin' });
    if (!res.ok) return;
    const ladder = await res.json();

    // Classement (ex-aequo = même place, comme dans le PHP)
    let i = 1;
    let j = 1;
    let previousTime = '';
    ladder.records.forEach((record) => {
      if (previousTime !== record.time) j = i;
      previousTime = record.time;

      const li = document.createElement('li');
      li.className = 'ladder-list__ele';
      if (record.author === ladder.userId) li.classList.add('ladder-list__ele--me');
      const row = document.createElement('div');
      row.className = 'row';
      fillRow(row, j, record.username, record, ladder.full);
      li.appendChild(row);
      list.appendChild(li);
      i += 1;
    });

    // Ligne "moi"
    const li = document.createElement('li');
    li.className = 'ladder-list__ele';
    const row = document.createElement('div');
    row.className = 'row row--me';
    if (ladder.pb) {
      fillRow(row, ladder.pb_rank, 'moi', ladder.pb, ladder.full);
    } else {
      row.append(p('row__place', '-'), p('row__username', 'moi'), p('row__time', 'Pas de record pour cette catégorie'));
    }
    li.appendChild(row);
    list.appendChild(li);
  });
})();
