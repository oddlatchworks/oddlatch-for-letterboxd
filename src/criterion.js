// Shows a film's spine number in the Criterion Collection, under its poster.
(() => {
  // Cases standing on a shelf, with the last one leaning.
  const SHELF = 'M1 1h2.5v9H1zM4.5 0H7v10H4.5zM8.1 1.6l2.4-.65 2.3 8.6-2.4.65zM0 11h14v1H0z';

  const list = OddlatchList('criterion', OddlatchCriterion);

  function find(key) {
    for (const line of list().split('\n')) {
      const [number, film, page] = line.split(' ');
      if (film && film === key) return { spine: parseInt(number, 10), set: number.endsWith('*'), page };
    }
    return null;
  }

  function criterion() {
    const imdb = document.querySelector('.text-footer a[href*="imdb.com/title/"]')?.href.match(/tt\d+/)?.[0];
    const found = find(location.pathname.split('/')[2]) ?? (imdb && find(imdb));
    if (!found) return null;
    const { spine, set, page } = found;
    return OddlatchMarks.mark({
      name: 'criterion', href: page && `https://www.criterion.com/films/${page}`, viewBox: '0 0 14 12', path: SHELF,
      text: `Criterion #${spine}`, tip: set ? `In Criterion box set #${spine}` : `Criterion Collection spine #${spine}`,
    });
  }

  OddlatchMarks.add('criterion', criterion);
})();
