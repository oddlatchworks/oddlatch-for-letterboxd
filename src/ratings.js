// "Your ratings" on cast and crew pages: a chart of how you rated this person's films.
// On actor pages it covers the same films as your completion: performances, or the count you clicked.
(() => {
  const { make } = OddlatchSettings;
  const root = document.documentElement;
  if (!document.querySelector('.actions-panel[data-component-class="ContributorSidebar"]')) return;
  if (!OddlatchWatched.username()) return; // Nothing to show when you are signed out.

  let features = {};
  let ratings = null; // Your rating of each film, from 1 to 10 half stars.
  let watched = new Set();
  let running = null;

  const findFilms = () => [...document.querySelectorAll('li [data-item-slug]')].flatMap((film) => {
    if (film.closest('aside, .sidebar, header')) return [];
    const id = film.dataset.posteredIdentifier?.match(/film:\d+/)?.[0];
    return id ? [{ id, item: film.closest('li') }] : [];
  });
  const stars = (rating) => '★'.repeat(Math.floor(rating / 2)) + (rating % 2 ? '½' : '');

  const card = make('section', 'oddlatch-ratings');
  card.setAttribute('aria-label', 'Your ratings');
  const total = make('span', 'oddlatch-ratings-total');
  const title = make('h3', 'oddlatch-ratings-title', 'Your ratings');
  title.append(total);
  const chart = make('div', 'oddlatch-ratings-chart');
  const bars = make('ol', 'oddlatch-ratings-bars');
  const columns = Array.from({ length: 10 }, (_, index) => {
    const column = make('li');
    const bar = make('span', 'oddlatch-ratings-bar');
    const words = make('span', 'oddlatch-ratings-words');
    column.append(bar, words);
    bars.append(column);
    return { rating: index + 1, column, bar, words };
  });
  const average = make('div', 'oddlatch-ratings-average');
  const mean = make('strong');
  average.append(mean, make('span', '', '★'));
  chart.append(bars, average);
  const note = make('p', 'oddlatch-ratings-note');
  note.setAttribute('role', 'status');
  const RESTING = '½ to ★★★★★';
  card.append(title, chart, note);
  let resting = RESTING;
  for (const { column, words } of columns) {
    column.addEventListener('mouseenter', () => { note.textContent = words.textContent; });
    column.addEventListener('mouseleave', () => { note.textContent = resting; });
  }

  // The films the role filter counts. Everything counts when it is off, or on other pages.
  function counts(item) {
    if (!features.roleFilter || !item.dataset.oddlatchKind) return true;
    const only = root.dataset.oddlatchOnly ?? 'performance';
    return only === 'changed' ? item.hasAttribute('data-oddlatch-changed') : item.dataset.oddlatchKind === only;
  }

  function place() {
    if (card.isConnected) return;
    const roles = document.querySelector('.oddlatch-card[aria-label="Oddlatch role filters"]');
    const above = roles ?? document.querySelector('.oddlatch-crew') ?? document.querySelector('.progress-panel');
    const column = document.querySelector('.sidebar, main aside');
    if (above) above.after(card);
    else column?.append(card);
  }

  function draw() {
    if (!features.yourRatings || !ratings?.size) {
      card.remove();
      return;
    }
    const tally = new Array(11).fill(0);
    const seen = new Set();
    for (const { id, item } of findFilms()) {
      if (seen.has(id) || !ratings.has(id) || !counts(item)) continue;
      seen.add(id);
      tally[ratings.get(id)] += 1;
    }
    const most = Math.max(...tally, 1);
    const sum = tally.reduce((all, count, rating) => all + count * rating, 0);
    for (const { rating, column, bar, words } of columns) {
      const count = tally[rating];
      bar.style.height = count ? `${Math.max(4, (count / most) * 100)}%` : '';
      column.classList.toggle('-empty', !count);
      const share = seen.size ? Math.round((count / seen.size) * 100) : 0;
      words.textContent = `${stars(rating)} ${count} ${count === 1 ? 'film' : 'films'}${count ? ` (${share}%)` : ''}`;
    }
    total.textContent = seen.size;
    average.hidden = !seen.size;
    mean.textContent = seen.size ? (sum / seen.size / 2).toFixed(1) : '';
    average.title = seen.size ? `Your average is ${(sum / seen.size / 2).toFixed(2)} stars` : '';
    resting = seen.size ? RESTING : 'You haven’t rated any of these.';
    note.textContent = resting;
    place();
  }

  async function load(ids) {
    const count = Number(document.querySelector('.progress-panel')?.dataset.count ?? NaN);
    if (!ids && count === 0) return;
    const all = ids ?? [...new Set(findFilms().map(({ id }) => id))];
    // You can only rate what you have watched, so there is no need to go on once those are all found.
    const found = await OddlatchWatched.ratingsOf(all, ids ? Infinity : count);
    ratings ??= new Map();
    all.forEach((id) => { ratings.delete(id); watched.delete(id); });
    found.ratings.forEach((rating, id) => ratings.set(id, rating));
    found.watched.forEach((id) => watched.add(id));
    draw();
  }
  const warn = (error) => console.warn('Oddlatch could not load your ratings:', error);

  // Rating a film on this page also marks it as watched, so ask about it again shortly after.
  const marked = new Set();
  let later;
  let soon;
  const page = new MutationObserver((changes) => {
    for (const { attributeName, target } of changes) {
      const id = target.dataset.productionUid;
      if (attributeName !== 'data-watched' || !id || !ratings) continue;
      if ((target.dataset.watched === 'true') === watched.has(id)) continue;
      marked.add(id);
      clearTimeout(later);
      later = setTimeout(() => {
        const ids = [...marked];
        marked.clear();
        load(ids).catch(warn);
      }, 1500);
    }
    clearTimeout(soon);
    soon = setTimeout(draw, 50);
  });

  const start = (state) => {
    features = state;
    page.disconnect();
    if (features.yourRatings) {
      const grid = findFilms()[0]?.item.parentElement;
      if (!grid) return;
      page.observe(grid, { subtree: true, childList: true, attributes: true,
        attributeFilter: ['data-watched', 'data-oddlatch-kind', 'data-oddlatch-changed'] });
      page.observe(root, { attributes: true, attributeFilter: ['data-oddlatch-only'] });
      running ??= load().catch((error) => { running = null; warn(error); });
    }
    draw();
  };
  // Going back can restore the page as it was left, so look again.
  addEventListener('pageshow', ({ persisted }) => {
    if (!persisted || !features.yourRatings) return;
    ratings = null;
    load().catch(warn);
  });
  OddlatchFeatures.watch(start);
  OddlatchFeatures.load().then(start).catch(warn);
})();
