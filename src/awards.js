// Shows which major awards a film won and how many, the Razzies for the worst films included, on a line of its own under the poster.
(() => {
  const AWARDS = [
    { id: 'oscars', name: 'Oscars',
      icon: 'M7 0.7a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0-2.5ZM5.7 3.35 4.8 5.1l.55 1.05-.8 3.05h4.9l-.8-3.05.55-1.05-.9-1.75H5.7ZM4.05 10h5.9l.45 1.3H3.6L4.05 10Z' },
    { id: 'globes', name: 'Golden Globes',
      icon: 'M7 0a4.05 4.05 0 1 0 0 8.1A4.05 4.05 0 0 0 7 0Zm-2.7 1.25 5.45 5.45a3.2 3.2 0 0 1-5.45-5.45ZM7.7 8.95h-1.4v1.05H5.1v.9h3.8V10H7.7V8.95ZM3.9 10.9h6.2V12H3.9z' },
    { id: 'critics', name: 'Critics\u2019 Choice',
      icon: 'm7 0 1.35 3.45 3.7.2-2.85 2.35.95 3.6L7 7.65 3.85 9.6l.95-3.6L1.95 3.65l3.7-.2L7 0ZM5.95 9.2h2.1v1.15h2.1v1.1h-6.3v-1.1h2.1V9.2Z' },
    { id: 'bafta', name: 'BAFTA', icon: 'M3.1 1.2 7 .35l3.9.85.65 4.1L7 9.1 2.45 5.3l.65-4.1ZM4.2 3.15l1.7.2-.2 1.05-1.7-.2-.0-1.05Zm3.9.2 1.7-.2v1.05l-1.7.2-.0-1.05ZM6.35 6.05h1.3l.5 1.1h-2.3l.5-1.1ZM6.3 9.1h1.4v1.05H6.3zM4.7 10.2h4.6v1.1H4.7z' },
    { id: 'cannes', name: 'Cannes',
      icon: 'M6.55 11.45c.1-2.15.15-4.35.25-6.5l.7-.05c-.05 2.2-.1 4.35-.2 6.55h-.75ZM6.9 5.05C4.65 4.6 2.7 3.25 1.7 1.1c2.55.25 4.35 1.45 5.2 3.65ZM7.15 4.8C7.1 2.65 8.15 1 10.25.35c.05 2.2-.95 3.9-2.8 4.95ZM7.05 5.65c1.15-1.75 2.95-2.55 5.15-2.3-.85 2.1-2.5 3.25-5.15 3.05ZM6.75 6.05C5.25 4.7 3.35 4.4 1.3 5.1c1.25 1.8 3.05 2.5 5.45 1.75Z' },
    { id: 'actor', name: 'Actor Awards (SAG)', icon: 'M.3 1.5Q3.6 1.8 6.9.2L7.2 4.3Q7.2 8.2 5 9.2 1.8 8.7.9 5.3zM1.5 4.2q.9-1.4 2-.3-.9.7-2 .3zM4.5 3.2q.8-1.3 1.7-.4-.6.7-1.7.4zM2.2 6q2.1.5 3.9-1.2-.2 2.6-1.7 2.9Q2.9 7.6 2.2 6zM8.2 2.7Q10.8 4.1 13.8 3.9L13 7.9Q11.9 11.4 9.7 11.6 7.5 10.7 7.7 7.3 8.2 6 8.2 4.3zM8.9 5.3q1-.6 1.7.5-1.1.4-1.7-.5zM11.3 6.2q1.1-.6 1.6.4-1 .5-1.6-.4zM8.8 9.3q1.7-2.4 3 .7-1.5-1.2-3-.7z' },
    { id: 'razzies', name: 'Razzies',
      icon: 'M7 3.2C5.9 3.3 4.6 3 3.6 1.9 4.8 1.6 5.7 1.7 6.4 2.1 6.3 1.3 6.5.6 7 0 7.5.6 7.7 1.3 7.6 2.1 8.3 1.7 9.2 1.6 10.4 1.9 9.4 3 8.1 3.3 7 3.2ZM3.02 4.7a1.18 1.18 0 1 0 2.36 0 1.18 1.18 0 1 0-2.36 0ZM5.82 4.7a1.18 1.18 0 1 0 2.36 0 1.18 1.18 0 1 0-2.36 0ZM8.62 4.7a1.18 1.18 0 1 0 2.36 0 1.18 1.18 0 1 0-2.36 0ZM2.17 6.7a1.18 1.18 0 1 0 2.36 0 1.18 1.18 0 1 0-2.36 0ZM4.57 6.7a1.18 1.18 0 1 0 2.36 0 1.18 1.18 0 1 0-2.36 0ZM7.07 6.7a1.18 1.18 0 1 0 2.36 0 1.18 1.18 0 1 0-2.36 0ZM9.47 6.7a1.18 1.18 0 1 0 2.36 0 1.18 1.18 0 1 0-2.36 0ZM3.42 8.75a1.18 1.18 0 1 0 2.36 0 1.18 1.18 0 1 0-2.36 0ZM5.82 8.75a1.18 1.18 0 1 0 2.36 0 1.18 1.18 0 1 0-2.36 0ZM8.22 8.75a1.18 1.18 0 1 0 2.36 0 1.18 1.18 0 1 0-2.36 0ZM4.72 10.7a1.18 1.18 0 1 0 2.36 0 1.18 1.18 0 1 0-2.36 0ZM6.92 10.7a1.18 1.18 0 1 0 2.36 0 1.18 1.18 0 1 0-2.36 0Z' },
  ];
  const SHOWN = 8; // A longer list of wins is cut short, so the label stays readable.
  const { make } = OddlatchSettings;
  const list = OddlatchList('awards', OddlatchAwards);

  // The film's wins per award, such as { oscars: ['*Best Picture', 'Best Director'] }. A star marks the top prize.
  function wins(film) {
    const text = list();
    const start = text.indexOf(`\n${film} `);
    if (start < 0) return {};
    const won = {};
    for (const part of text.slice(start + 1, text.indexOf('\n', start + 1)).split(' ').slice(1)) {
      const [award, places] = part.split(':');
      const names = text.match(new RegExp(`(?:^|\\n)${award} (.+)`))?.[1].split('|') ?? [];
      won[award] = places.split(',').map((place) => names[place]).filter(Boolean);
    }
    return won;
  }

  function label(name, names) {
    const tip = make('span', 'oddlatch-tip oddlatch-award-tip');
    tip.append(make('b', '', `${name}: ${names.length} ${names.length === 1 ? 'win' : 'wins'}`));
    const shown = names.length > SHOWN + 1 ? names.slice(0, SHOWN) : names;
    for (const won of shown) tip.append(make('span', won.startsWith('*') ? 'oddlatch-award-top' : '', won.replace('*', '')));
    if (shown.length < names.length) tip.append(make('span', '', `and ${names.length - shown.length} more`));
    return tip;
  }

  function awards() {
    const film = document.querySelector('.text-footer a[href*="imdb.com/title/"]')?.href.match(/tt\d+/)?.[0];
    const won = film ? wins(film) : {};
    const line = make('div', 'oddlatch-awards');
    for (const { id, name, icon } of AWARDS) {
      const names = won[id];
      if (!names?.length) continue;
      const mark = OddlatchMarks.mark({
        name: `award-${id}`, viewBox: '0 0 14 12', path: icon, text: String(names.length),
        tip: `${name}: ${names.map((each) => each.replace('*', '')).join('; ')}`,
      });
      mark.setAttribute('role', 'img'); // So a screen reader says the whole label and not only the number.
      mark.querySelector('.oddlatch-tip').replaceWith(label(name, names));
      line.append(mark);
    }
    return line.childElementCount ? line : null;
  }

  OddlatchMarks.add('awards', awards);
})();
