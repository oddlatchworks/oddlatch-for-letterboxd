// "Collections" pages: how much of each collection you have watched, in a bar under its name.
// Letterboxd puts only three posters of a collection on the page, so for a longer one this loads
// the list of its films once and keeps it. Only collections near the visible part are looked up.
(async () => {
  const COLLECTION = '.list-grid > .list';
  const MONTH = 30 * 864e5;
  const MAX_PAGES = 5;
  const AT_ONCE = 3;
  const api = globalThis.browser ?? globalThis.chrome;
  const { make } = OddlatchSettings;
  if (!OddlatchWatched.username()) return; // Nothing to show when you are signed out.

  const states = new Map(); // What we know about each collection on the page.
  const watched = new Set();
  const asked = new Set();
  let features = {};

  const readFilms = (root) => [...root.querySelectorAll('[data-item-slug]')].flatMap((poster) => {
    const id = poster.dataset.posteredIdentifier?.match(/film:\d+/)?.[0];
    const year = Number(poster.dataset.itemName?.match(/\((\d{4})\)\s*$/)?.[1]) || null;
    return id ? [[id, year]] : [];
  });

  // Loads a few at a time, in the order they came into view.
  const waiting = [];
  let running = 0;
  function inTurn(job) {
    return new Promise((resolve, reject) => {
      waiting.push(() => job().then(resolve, reject));
      next();
    });
  }
  function next() {
    while (running < AT_ONCE && waiting.length) {
      running += 1;
      waiting.shift()().finally(() => {
        running -= 1;
        next();
      });
    }
  }

  async function loadFilms(href, size) {
    const path = href.replace('/films/in/', '/csi/films/films-browser-list/in/');
    const films = new Map();
    for (let number = 1; number <= MAX_PAGES && films.size < size; number += 1) {
      const text = await OddlatchWatched.loadText(number > 1 ? `${path}page/${number}/` : path);
      const before = films.size;
      readFilms(new DOMParser().parseFromString(text, 'text/html')).forEach(([id, year]) => films.set(id, year));
      if (films.size === before) break;
    }
    return [...films];
  }

  let saving = Promise.resolve();
  function save(name, films) {
    const write = async () => {
      const { collections = {} } = await api.storage.local.get('collections');
      collections[name] = { at: Date.now(), films };
      await api.storage.local.set({ collections });
    };
    saving = saving.then(write).catch((error) => console.warn('Oddlatch could not save a collection:', error));
  }

  async function filmsOf({ box, href, size }) {
    const here = readFilms(box);
    if (here.length === size) return here;
    const name = href.match(/\/in\/([^/]+)/)[1];
    const { collections = {} } = await api.storage.local.get('collections');
    const saved = collections[name];
    if (saved?.films.length === size && Date.now() - saved.at < MONTH) return saved.films;
    const films = await inTurn(() => loadFilms(href, size));
    if (films.length === size) save(name, films);
    return films;
  }

  // Asks about the films of several collections together.
  let gathering = null;
  function look(ids) {
    gathering ??= { ids: new Set(), done: new Promise((resolve) => { setTimeout(resolve, 100); }).then(async () => {
      const batch = [...gathering.ids].filter((id) => !asked.has(id));
      gathering = null;
      const found = batch.length ? await OddlatchWatched.whichWatched(batch) : new Set();
      batch.forEach((id) => asked.add(id));
      found.forEach((id) => watched.add(id));
    }) };
    ids.forEach((id) => gathering.ids.add(id));
    return gathering.done;
  }

  function draw({ box, films, size, failed, parts }) {
    const { count, percent, bar, fill } = parts;
    let complete = false;
    let share = 0;
    bar.hidden = failed;
    count.title = '';
    if (failed) {
      count.textContent = 'Couldn’t check';
      count.title = 'Letterboxd did not list every film. Reload the page to try again. A filter in Letterboxd’s eye menu can also cause this.';
      percent.textContent = '';
    } else {
      // Films that aren't out yet don't count, so they can't keep you from finishing.
      const out = films.filter(([id, year]) => watched.has(id) || (year && year <= new Date().getFullYear()));
      const seen = out.filter(([id]) => watched.has(id)).length;
      const later = size - out.length;
      complete = out.length > 0 && seen === out.length;
      share = out.length ? Math.floor((seen / out.length) * 100) : 0;
      count.textContent = out.length ? `${seen} of ${out.length} watched` : 'Not out yet';
      percent.textContent = out.length ? `${share}%` : '';
      if (later && out.length) count.title = later === 1 ? '1 more film isn’t out yet' : `${later} more films aren’t out yet`;
    }
    fill.style.width = `${share}%`;
    box.classList.toggle('oddlatch-complete', complete);
    box.classList.toggle('oddlatch-faded', complete && features.collectionsDone === 'fade');
  }

  async function check(state) {
    try {
      state.films ??= await filmsOf(state);
      state.failed = state.films.length !== state.size;
      if (!state.failed) await look(state.films.map(([id]) => id));
    } catch (error) {
      state.failed = true;
      console.warn('Oddlatch could not check a collection:', error);
    }
    if (state.failed) state.films = null;
    state.ready = true;
    if (states.has(state.box)) draw(state);
  }

  const near = new IntersectionObserver((entries) => {
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting) continue;
      near.unobserve(target);
      if (states.has(target)) check(states.get(target));
    }
  }, { rootMargin: '600px' });

  function add(box) {
    const title = box.querySelector('h3');
    const href = title?.querySelector('a[href^="/films/in/"]')?.getAttribute('href');
    const size = Number(title?.querySelector('.value')?.textContent.replace(/\D/g, ''));
    if (!href || !size) return;
    const row = make('div', 'oddlatch-collection');
    const bar = make('div', 'oddlatch-collection-bar');
    const fill = make('div');
    const count = make('span');
    const percent = make('span');
    bar.append(fill);
    row.append(bar, count, percent);
    title.after(row);
    box.classList.add('oddlatch-has-collection');
    states.set(box, { box, href, size, parts: { row, bar, fill, count, percent } });
    near.observe(box);
  }

  function scan() {
    for (const box of states.keys()) {
      if (box.isConnected) continue;
      near.unobserve(box);
      states.delete(box);
    }
    document.querySelectorAll(COLLECTION).forEach((box) => { if (!states.has(box)) add(box); });
  }

  function clear() {
    near.disconnect();
    for (const { box, parts } of states.values()) {
      parts.row.remove();
      box.classList.remove('oddlatch-has-collection', 'oddlatch-complete', 'oddlatch-faded');
    }
    states.clear();
  }

  // Marking a film as watched on this page counts right away.
  const page = new MutationObserver((changes) => {
    let marked = false;
    for (const { type, target, oldValue } of changes) {
      if (type !== 'attributes' || !target.dataset.productionUid) continue;
      if (target.dataset.watched === 'true') watched.add(target.dataset.productionUid);
      else if (oldValue === 'true') watched.delete(target.dataset.productionUid);
      else continue;
      marked = true;
    }
    if (marked) states.forEach((state) => { if (state.ready) draw(state); });
    if (changes.some(({ type }) => type === 'childList')) scan();
  });

  const start = (state) => {
    features = state;
    page.disconnect();
    if (!features.collections) {
      clear();
      return;
    }
    scan();
    states.forEach((known) => { if (known.ready) draw(known); });
    page.observe(document.querySelector('#content') ?? document.body, {
      childList: true, subtree: true, attributes: true, attributeFilter: ['data-watched'], attributeOldValue: true,
    });
  };
  // Going back to this page can bring up an old copy of it, so look again.
  addEventListener('pageshow', ({ persisted }) => {
    if (!persisted) return;
    asked.clear();
    watched.clear();
    states.forEach((state) => { if (state.ready) check(state); });
  });
  OddlatchFeatures.watch(start);
  start(await OddlatchFeatures.load());
})().catch((error) => console.warn('Oddlatch could not add collection progress:', error));
