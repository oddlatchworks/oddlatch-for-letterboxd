// Shows a film's spine number in the Criterion Collection, under its poster.
(() => {
  // Cases standing on a shelf, with the last one leaning.
  const SHELF = 'M1 1h2.5v9H1zM4.5 0H7v10H4.5zM8.1 1.6l2.4-.65 2.3 8.6-2.4.65zM0 11h14v1H0z';

  const api = globalThis.browser ?? globalThis.chrome;
  const WEEK = 7 * 24 * 60 * 60 * 1000;
  let list = OddlatchCriterion; // The built-in list, until a newer one has been downloaded.

  function find(key) {
    for (const line of list.split('\n')) {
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

  function use(saved) {
    const latest = saved?.list ?? OddlatchCriterion;
    if (latest === list) return;
    list = latest;
    OddlatchMarks.refresh();
  }

  // The background script downloads the list, because it can do so without involving Letterboxd's page.
  async function start() {
    const { criterion: saved } = await api.storage.local.get('criterion');
    use(saved);
    const wait = (saved?.next ?? 0) - Date.now();
    const due = wait <= 0 || wait > WEEK; // A longer wait means the computer's clock was wrong.
    if (due && (await OddlatchFeatures.load()).criterion) await api.runtime.sendMessage('update-criterion');
  }

  OddlatchMarks.add('criterion', criterion);
  api.storage.onChanged.addListener((changes, area) => {
    if (area === 'local' && changes.criterion) use(changes.criterion.newValue);
  });
  start().catch((error) => console.warn('Oddlatch could not check for new Criterion numbers:', error));
})();
