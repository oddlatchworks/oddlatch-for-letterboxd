// The Runtime filter on lists and watchlists. Letterboxd can sort a list by length but not filter it. So this
// looks up a few films in the sorted list to find where your range starts and ends, and hides
// everything outside it. With any other sort, those films are all over the list: then it notes every
// film in the range, gathers them in that order, and swap.js puts them in the page as it loads.
// What you picked is forgotten when you close the tab.
var OddlatchRuntime = (() => {
  const FILM = '[data-item-slug][data-item-link][data-item-name]';
  const RANGE = 'oddlatch-runtime';
  const FOUND = 'oddlatch-runtime-found';
  const KEEP = 10 * 60e3; // The list may change, so what was found is looked up again after this.
  const VIEW = 'oddlatch-runtime-view';
  const SCROLL = 'oddlatch-runtime-scroll'; // How far down you were when another page had to load.
  const SMALL = 10; // Pages. Picking a range on a longer list sorts it by length, which is quicker.
  const ONE_PAGE = 100; // Films on a page of gathered films.
  const AT_ONCE = 3; // Pages loaded at the same time.
  const SORT = /(^|\/)by\/[^/]+\//;
  // [from, to] in minutes. Null means no limit.
  const PRESETS = [
    ['Short films (up to 40 minutes)', null, 40],
    ['Up to 90 minutes', null, 90],
    ['90 to 120 minutes', 90, 120],
    ['120 to 180 minutes', 120, 180],
    ['180 minutes or more', 180, null],
  ];
  const { make } = OddlatchSettings;

  function load(key) {
    try { return JSON.parse(sessionStorage.getItem(key)); } catch { return null; }
  }
  const save = (key, value) => sessionStorage.setItem(key, JSON.stringify(value));

  const listOf = ({ base }) => base.replace(/detail\/$/, '');
  const pageOf = (path) => Number(path.match(/\/page\/(\d+)\//)?.[1] ?? 1);
  const plain = ({ base, rest }) => `${base}${rest.replace(SORT, '$1')}`;
  const sorted = (address) => `${plain(address)}by/shortest/`;
  const sortOf = ({ rest }) => rest.match(SORT)?.[0].replace(/^\//, '') ?? '';
  // 1 for shortest first, -1 for longest first, 0 for any other sort.
  const directionOf = (address) => ({ 'by/shortest/': 1, 'by/longest/': -1 })[sortOf(address)] ?? 0;
  function lastPageHere() {
    const links = [...document.querySelectorAll('.pagination a[href*="/page/"]')];
    return Math.max(pageOf(location.pathname), ...links.map((link) => pageOf(link.getAttribute('href'))));
  }
  const PLACE = /^\/[\w-]+\/watchlist\//.test(location.pathname) ? 'watchlist' : 'list';
  const label = ([from, to]) => (from && to ? `${from} to ${to} min` : to ? `Up to ${to} min` : `${from} min or more`);
  const readFilms = (page) => [...page.querySelectorAll(FILM)]
    .filter((film) => !film.closest('aside, .sidebar, header, .oddlatch-picker'));

  // What you picked for this list.
  function current(address) {
    const saved = load(RANGE);
    return saved?.list === listOf(address) ? saved : null;
  }

  // Returns the first number from low to high that passes, or high + 1. The ones that pass come last.
  async function firstPassing(low, high, test) {
    let start = low;
    let end = high + 1;
    while (start < end) {
      const middle = Math.floor((start + end) / 2);
      if (await test(middle)) end = middle;
      else start = middle + 1;
    }
    return start;
  }

  // Finds the first and last film in the range: { first, start, last, end, count } with pages from 1
  // and places on those pages from 0. Null when no film fits. `path` is the list sorted by length.
  // With `all`, also notes which films are in it. That goes by the ones that are not, when those are fewer.
  async function search(path, direction, [from, to], all, tell) {
    const here = pageOf(location.pathname);
    const lastPage = lastPageHere();
    const pages = new Map();
    if (!readFilms(document).length) return null;
    if (location.pathname.startsWith(path)) pages.set(here, readFilms(document).map((film) => film.dataset.itemLink));
    const lengths = new Map();

    async function filmsOn(number) {
      if (!pages.has(number)) {
        const page = await OddlatchWatched.loadPage(number > 1 ? `${path}page/${number}/` : path);
        pages.set(number, readFilms(page).map((film) => film.dataset.itemLink));
      }
      const films = pages.get(number);
      if (!films.length) throw new Error(`No films on page ${number}`);
      return films;
    }
    // Films without a length go wherever Letterboxd sorts them, before or after the rest.
    let missing = Infinity;
    async function lengthAt(number, place) {
      const link = (await filmsOn(number)).at(place);
      if (!lengths.has(link)) {
        const { runTime } = JSON.parse(await OddlatchWatched.loadText(`${link}json/`));
        lengths.set(link, Number(runTime) * direction || null); // Longest first counts up in negative numbers.
      }
      return lengths.get(link) ?? missing;
    }

    if (await lengthAt(1, 0) === Infinity) missing = -Infinity;
    const limits = [from ?? 1, to ?? Number.MAX_SAFE_INTEGER];
    const [low, high] = direction > 0 ? limits : [-limits[1], -limits[0]];
    const first = await firstPassing(1, lastPage, async (number) => await lengthAt(number, -1) >= low);
    if (first > lastPage) return null;
    const start = await firstPassing(0, (await filmsOn(first)).length - 1, async (place) => await lengthAt(first, place) >= low);
    // The range ends right before the first film that is too long.
    const over = await firstPassing(first, lastPage, async (number) => await lengthAt(number, -1) > high);
    const last = Math.min(over, lastPage);
    const films = await filmsOn(last);
    const past = over > lastPage ? films.length
      : await firstPassing(0, films.length - 1, async (place) => await lengthAt(last, place) > high);
    // When a page starts with a film that is too long, the range ended on the page before it.
    const found = past || last === first
      ? { first, start, last, end: past - 1 }
      : { first, start, last: last - 1, end: (await filmsOn(last - 1)).length - 1 };
    if (found.last === first && found.end < start) return null;
    const size = Math.max(...[...pages.values()].map((page) => page.length));
    const count = (found.last - first) * size - start + found.end + 1;
    if (!all) return { ...found, count };
    const numbers = (low, high) => Array.from({ length: Math.max(0, high - low + 1) }, (_, index) => low + index);
    const within = numbers(first, found.last);
    const without = [...new Set([...numbers(1, first), ...numbers(found.last, lastPage)])];
    const except = without.length < within.length;
    const links = [];
    await inBatches(except ? without : within, filmsOn, (number, films, done) => {
      const fits = inside(found, number, films);
      links.push(...(except ? films.filter((link) => !fits.includes(link)) : fits));
      tell(`Finding these films… ${Math.round(100 * done)}%`);
    });
    return { ...found, count, links, except };
  }

  // Loads pages a few at a time and hands them over in order. `use` can return true to stop.
  async function inBatches(numbers, get, use) {
    for (let start = 0; start < numbers.length; start += AT_ONCE) {
      const batch = numbers.slice(start, start + AT_ONCE);
      const loaded = await Promise.all(batch.map(get));
      for (const [index, number] of batch.entries()) {
        if (use(number, loaded[index], (start + index + 1) / numbers.length)) return;
      }
    }
  }

  async function find(address, range, tell) {
    const direction = directionOf(address);
    const path = direction ? `${address.base}${address.rest}` : sorted(address);
    const key = `${path} ${range.join('-')} ${direction}`;
    const saved = load(FOUND);
    if (saved?.key === key && Date.now() - saved.at < KEEP) return saved.found;
    const found = await search(path, direction || 1, range, !direction, tell);
    try { save(FOUND, { key, at: Date.now(), found }); } catch { /* Out of room. It is found again next time. */ }
    return found;
  }

  const boxOf = (film) => film.closest('li, article') ?? film;

  // Fills one page with films from the range, in the order of the list, and saves it for swap.js.
  // `starts` has the place in the list where each of these pages begins: [page, place on it].
  async function gather(address, range, found, number, tell) {
    const path = `${address.base}${address.rest}`;
    const key = range.join('-');
    const saved = load(VIEW);
    const view = saved?.path === path && saved.range === key && Date.now() - saved.at < KEEP ? saved
      : { path, range: key, at: Date.now(), starts: { 1: [1, 0] }, tiles: {} };
    if (view.tiles[number]) {
      // They were ready, so swap.js should have put them in. Reloading again would never end.
      if (pageOf(location.pathname) === 1) throw new Error('The page did not take the films');
      return true;
    }
    const from = view.starts[number];
    if (!from) return false;
    const links = new Set(found.links);
    const lastPage = lastPageHere();
    // On the last page, there is no need to look further than its last film.
    const wanted = Math.min(ONE_PAGE, found.count - (number - 1) * ONE_PAGE);
    const tiles = [];
    let next = null;
    await inBatches(
      Array.from({ length: lastPage - from[0] + 1 }, (_, index) => from[0] + index),
      (page) => OddlatchWatched.loadPage(page > 1 ? `${path}page/${page}/` : path),
      (page, content) => {
        const films = readFilms(content);
        for (let place = page === from[0] ? from[1] : 0; place < films.length; place += 1) {
          if (links.has(films[place].dataset.itemLink) === found.except) continue;
          if (tiles.length === wanted) {
            next = [page, place];
            return true;
          }
          tiles.push(boxOf(films[place]).outerHTML);
        }
        tell(`Gathering ${tiles.length} of ${wanted}`);
        return tiles.length === wanted && number * ONE_PAGE >= found.count;
      },
    );
    if (next) view.starts[number + 1] = next;
    view.at = Date.now();
    // Keeps the last few pages, so going back is instant.
    const kept = [...Object.entries(view.tiles).filter(([page]) => Math.abs(page - number) < 4), [number, tiles]];
    try {
      save(VIEW, { ...view, tiles: Object.fromEntries(kept) });
    } catch {
      save(VIEW, { ...view, tiles: { [number]: tiles } }); // Out of room.
    }
    return tiles.length > 0;
  }

  const hide = (elements) => elements.forEach((element) => element.classList.add('oddlatch-out'));
  // The part of a page that is in the range, for these films in the order they are on the page.
  function inside({ first, start, last, end }, number, films) {
    if (number < first || number > last) return [];
    return films.slice(number === first ? start : 0, number === last ? end + 1 : undefined);
  }

  // The random film button picks from these. `path` is the list they are pages of.
  function setRange(found, path) {
    globalThis.OddlatchListRange = found
      ? { first: found.first, last: found.last, path, inside: (number, list) => inside(found, number, list) }
      : { first: 1, last: 0, inside: () => [] };
  }

  // Says how many films there are, above them.
  function addNote(range, found) {
    const film = readFilms(document)[0];
    if (film) boxOf(film).parentElement.before(make('p', 'oddlatch-runtime', found
      ? `${found.count.toLocaleString('en')} ${found.count === 1 ? 'film' : 'films'} in this ${PLACE}: ${label(range)}.`
      : `No films in this ${PLACE}: ${label(range)}.`));
  }

  // The page links for gathered films, in the place of Letterboxd's own.
  function showPages(address, count, number) {
    const bars = [...document.querySelectorAll('.pagination')];
    hide(bars);
    const last = Math.ceil(count / ONE_PAGE);
    if (last < 2) return;
    const nav = make('nav', 'oddlatch-pages');
    nav.setAttribute('aria-label', 'Pages');
    const link = (text, page) => {
      const element = make('a', '', text);
      element.href = `${address.base}${address.rest}#oddlatch-${page}`;
      element.addEventListener('click', (event) => {
        if (event.ctrlKey || event.metaKey || event.shiftKey) return;
        event.preventDefault();
        OddlatchBusy.show();
        scrollTo(0, 0); // Or the next page would start at the bottom.
        history.pushState(null, '', element.href);
        location.reload();
      });
      return element;
    };
    nav.append(
      number > 1 ? link('Previous', number - 1) : make('span', ''),
      make('span', '', `Page ${number} of ${last.toLocaleString('en')}`),
      number < last ? link('Next', number + 1) : make('span', ''),
    );
    const grid = boxOf(readFilms(document)[0]).parentElement;
    if (bars.length) bars.at(-1).after(nav);
    else grid.after(nav);
  }

  // Hides films and page links outside the range, and says how many are in it.
  function show(range, found) {
    const films = readFilms(document);
    const here = pageOf(location.pathname);
    const kept = new Set(found ? inside(found, here, films) : []);
    addNote(range, found);
    hide(films.filter((film) => !kept.has(film)).map(boxOf));
    for (const bar of document.querySelectorAll('.pagination')) {
      if (!found || found.first === found.last) {
        hide([bar]);
        continue;
      }
      const boxes = [...bar.querySelectorAll('a[href]')]
        .map((link) => [link.closest('li') ?? link, pageOf(link.getAttribute('href'))]);
      hide(boxes.filter(([, number]) => number < found.first || number > found.last).map(([box]) => box));
      // Dots with nothing left on one side of them.
      const row = [...bar.querySelectorAll('li')].filter((item) => !item.classList.contains('oddlatch-out'));
      while (row.length && !/\d/.test(row[0].textContent)) hide([row.shift()]);
      while (row.length && !/\d/.test(row.at(-1).textContent)) hide([row.pop()]);
    }
    setRange(found);
  }

  // Shows every film on this page again.
  function reset() {
    document.querySelector('.oddlatch-runtime')?.remove();
    document.querySelectorAll('.oddlatch-out').forEach((element) => element.classList.remove('oddlatch-out'));
    document.querySelector('.oddlatch-pages')?.remove();
    delete globalThis.OddlatchListRange;
    OddlatchBusy.hide();
  }

  function stop() {
    reset();
    sessionStorage.removeItem(VIEW);
    if (globalThis.OddlatchSwapped) location.reload(); // Brings back the films that were on this page.
  }

  // The row in the card. `frame` builds its heading and opens and closes its menu.
  function build(address, frame) {
    const now = current(address);
    // Clearing it brings back the sort you had, unless you picked another one since.
    const back = now?.before !== undefined && sortOf(address) === 'by/shortest/';
    const clear = now && { href: back ? `${plain(address)}${now.before}` : `${address.base}${address.rest}`, title: 'Show any length' };
    const { box, menu } = frame({ id: 'runtime', name: 'Runtime', value: now ? label(now.range) : null, clear });
    // Builds this row again for what is picked now, and applies it without loading the page.
    function redraw() {
      reset();
      const row = build(address, frame);
      box.replaceWith(row.box);
      row.start?.();
    }
    function leave(go) {
      OddlatchBusy.show();
      save(SCROLL, scrollY);
      go();
    }
    if (clear) {
      box.querySelector('.oddlatch-filter-clear').addEventListener('click', (event) => {
        sessionStorage.removeItem(RANGE);
        if (event.ctrlKey || event.metaKey || event.shiftKey) return;
        if (clear.href !== location.pathname || globalThis.OddlatchSwapped) return;
        event.preventDefault();
        redraw();
      });
    }

    function use(range) {
      const stay = directionOf(address) || lastPageHere() <= SMALL;
      const path = stay ? `${address.base}${address.rest}` : sorted(address);
      const before = stay ? (back ? now.before : undefined) : sortOf(address);
      save(RANGE, { list: listOf(address), range, before });
      const view = load(VIEW);
      if (path !== location.pathname) leave(() => location.assign(path));
      else if (view?.path === path && view.range === range.join('-') && view.tiles[1] && Date.now() - view.at < KEEP) {
        leave(() => (location.hash ? location.assign(path) : location.reload())); // Gathered before, so they are ready.
      } else {
        sessionStorage.removeItem(VIEW);
        if (location.hash) history.replaceState(null, '', path);
        if (globalThis.OddlatchSwapped) globalThis.OddlatchSwapped = -1; // The films here are from another range.
        redraw();
      }
    }

    const rows = make('div', 'oddlatch-filter-rows');
    for (const [text, from, to] of PRESETS) {
      const row = make('button', '', text);
      row.type = 'button';
      row.setAttribute('aria-pressed', String(Boolean(now) && now.range[0] === from && now.range[1] === to));
      row.addEventListener('click', () => use([from, to]));
      rows.append(row);
    }
    const form = make('form', 'oddlatch-runtime-form');
    const field = (name) => {
      const input = make('input', 'oddlatch-filter-input');
      input.type = 'text';
      input.inputMode = 'numeric';
      input.maxLength = 4;
      input.placeholder = name;
      input.setAttribute('aria-label', `${name}, in minutes`);
      input.addEventListener('keydown', (event) => event.stopPropagation()); // Letterboxd has shortcuts on some keys.
      return input;
    };
    const from = field('From');
    const to = field('To');
    if (now) [from.value, to.value] = now.range.map((value) => value ?? '');
    const go = make('button', '', 'Go');
    go.type = 'submit';
    const note = make('p', 'oddlatch-filter-note');
    note.setAttribute('role', 'status');
    form.append(from, to, make('span', '', 'min'), go);
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const values = [from, to].map((input) => input.value.trim());
      const [low, high] = values.map((value) => Number(value) || null);
      if (values.some((value) => !/^\d*$/.test(value))) note.textContent = 'Use whole minutes, such as 90.';
      else if (!low && !high) note.textContent = 'Type a number of minutes first.';
      else if (low && high && low > high) note.textContent = 'From is longer than To.';
      else use([low, high]);
    });
    menu.append(rows, form, note);

    async function start() {
      const path = `${address.base}${address.rest}`;
      const tell = (text) => { if (box.isConnected) OddlatchBusy.show(text); };
      tell('Finding these films…');
      const before = load(SCROLL);
      if (before && !scrollY) scrollTo(0, before);
      try {
        const found = await find(address, now.range, tell);
        if (!box.isConnected) return; // Turned off while it was looking.
        const here = pageOf(location.pathname);
        if (found && !directionOf(address)) {
          const number = Number(location.hash.match(/^#oddlatch-(\d+)$/)?.[1] ?? 1);
          if (globalThis.OddlatchSwapped === number) {
            addNote(now.range, found);
            showPages(address, found.count, number);
            setRange(found, sorted(address));
          } else {
            const ready = await gather(address, now.range, found, number, tell);
            if (!box.isConnected) return;
            if (!ready && number === 1) throw new Error('No films were gathered');
            if (here > 1 || !ready) location.replace(path);
            else location.reload();
            return;
          }
        } else if (found && (here < found.first || here > found.last)) {
          location.replace(found.first > 1 ? `${path}page/${found.first}/` : path);
          return;
        } else show(now.range, found);
      } catch (error) {
        if (!box.isConnected) return;
        console.warn('Oddlatch could not filter by length:', error);
        const problem = make('p', 'oddlatch-filter-note', 'That didn’t work, so every film is still here. Reload the page to try again.');
        problem.setAttribute('role', 'status');
        box.append(problem);
      }
      sessionStorage.removeItem(SCROLL);
      OddlatchBusy.hide();
    }
    return { box, start: now ? start : null };
  }

  // Back and forward between pages of gathered films only change the end of the address.
  addEventListener('popstate', () => { if (globalThis.OddlatchSwapped) location.reload(); });

  return { build, stop };
})();
