// "Pick a random film" on watchlists, lists, and cast and crew pages.
// Shows the pick in the page, so you can pick again without leaving.
(() => {
  const PANEL = 'aside .actions-panel, .sidebar .actions-panel';
  const POSTER = '[data-item-slug][data-item-link][data-item-name]';
  const MAX_LOADS = 6; // Pages loaded for one pick.

  function make(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text) element.textContent = text;
    if (tag === 'button') element.type = 'button';
    return element;
  }

  const readFilms = (page) => [...page.querySelectorAll(POSTER)]
    .filter((film) => !film.closest('aside, .sidebar, header, .oddlatch-picker'));

  // The films on a page, without the ones the Runtime filter took out.
  const filmsOn = (number, page) => (globalThis.OddlatchListRange?.inside(number, readFilms(page)) ?? readFilms(page));

  function pageKind() {
    if (document.querySelector('.actions-panel[data-component-class="ContributorSidebar"]')) return 'person';
    if (/^\/[\w-]+\/watchlist\//.test(location.pathname)) return 'watchlist';
    if (/^\/[\w-]+\/list\/[^/]+\//.test(location.pathname)) return 'list';
    return null;
  }

  // The pages this list is split into: { current, last, pathOf(number) }.
  function readPages() {
    const links = [...document.querySelectorAll('.pagination a[href*="/page/"]')].map((link) => link.getAttribute('href'));
    const current = Number(location.pathname.match(/\/page\/(\d+)\//)?.[1] ?? 1);
    const last = Math.max(current, ...links.map((link) => Number(link.match(/\/page\/(\d+)\//)?.[1] ?? 1)));
    // The Runtime filter leaves only some pages.
    const range = globalThis.OddlatchListRange;
    const base = range?.path ?? location.pathname.replace(/page\/\d+\/$/, '');
    const numbers = range ? { first: range.first, last: range.last } : { first: 1, last };
    return { current: range?.path ? 0 : current, ...numbers, pathOf: (number) => (number > 1 ? `${base}page/${number}/` : base) };
  }

  // On actor pages with roles sorted by Oddlatch: performances, or the count you clicked.
  function rightKind(film) {
    const item = film.closest('li[data-oddlatch-kind]');
    if (!item) return true;
    const only = document.documentElement.dataset.oddlatchOnly ?? 'performance';
    return only === 'changed' ? item.hasAttribute('data-oddlatch-changed') : item.dataset.oddlatchKind === only;
  }

  function idOf(film) {
    let id;
    try { id = JSON.parse(film.dataset.posteredIdentifier).uid; } catch { /* Not every entry has one. */ }
    id ??= film.querySelector('[data-production-uid]')?.dataset.productionUid;
    return /^film:\d+$/.test(id) ? id : null;
  }
  function posterKeyOf(film) {
    try { return JSON.parse(film.dataset.resolvablePosterPath).cacheBustingKey ?? ''; } catch { return ''; }
  }
  const asPick = (film) => ({
    id: idOf(film),
    posterKey: posterKeyOf(film),
    name: film.dataset.itemFullDisplayName || film.dataset.itemName,
    link: film.dataset.itemLink,
  });

  const kind = pageKind();
  const picked = new Set(); // No repeats until every film has had a turn.
  const loaded = new Map(); // Films by page number.
  const watched = new Map(); // What Letterboxd answered, by film id.

  function shuffle(list) {
    const mixed = [...list];
    for (let index = mixed.length - 1; index > 0; index -= 1) {
      const other = Math.floor(Math.random() * (index + 1));
      [mixed[index], mixed[other]] = [mixed[other], mixed[index]];
    }
    return mixed;
  }

  // Keeps the films that fit the option you chose.
  async function fitting(films, which) {
    const usable = films.filter(({ link }) => /^\/film\/[^/]+\//.test(link));
    if (which === 'any') return usable;
    // Letterboxd can't be asked about an entry without an id, so those only come up under Any.
    const known = usable.filter(({ id }) => id);
    if (usable.length && !known.length) throw new Error('No film has an id');
    const unknown = known.filter(({ id }) => !watched.has(id));
    try {
      const answer = await OddlatchWatched.whichWatched(unknown.map(({ id }) => id));
      unknown.forEach(({ id }) => watched.set(id, answer.has(id)));
    } catch (error) {
      // On actor pages, the completion count may already know the answer.
      const slugs = await OddlatchWatched.savedFilms();
      if (!slugs) throw error;
      console.warn('Oddlatch used the watched films it already knew:', error);
      unknown.forEach(({ id, link }) => watched.set(id, slugs.has(link.split('/')[2])));
    }
    // Posters on this page show films you marked since then.
    for (const poster of document.querySelectorAll('[data-watched="true"][data-production-uid]')) {
      watched.set(poster.dataset.productionUid, true);
    }
    return known.filter(({ id }) => watched.get(id) === (which === 'watched'));
  }

  function anyOf(films) {
    if (!films.length) return null;
    let left = films.filter(({ link }) => !picked.has(link));
    if (!left.length) {
      films.forEach(({ link }) => picked.delete(link));
      left = films;
    }
    const film = left[Math.floor(Math.random() * left.length)];
    picked.add(film.link);
    return film;
  }

  // Returns { film }, or { film: null, more } where `more` says pages are left to check.
  async function pick(which) {
    const { current, first, last, pathOf } = readPages();
    if (last <= first && (last === current || last < first)) {
      const films = filmsOn(current, document).filter(rightKind).map(asPick);
      return { film: anyOf(await fitting(films, which)) };
    }
    if (current && !loaded.has(current)) loaded.set(current, filmsOn(current, document).map(asPick));
    let size = loaded.get(current)?.length ?? 0;
    let loads = 0;
    let more = false;
    let spare = [];
    for (const number of shuffle(Array.from({ length: last - first + 1 }, (_, index) => first + index))) {
      if (!loaded.has(number)) {
        if (loads === MAX_LOADS) {
          more = true;
          continue;
        }
        loads += 1;
        loaded.set(number, filmsOn(number, await OddlatchWatched.loadPage(pathOf(number))).map(asPick));
      }
      const films = loaded.get(number);
      size = Math.max(size, films.length);
      const fits = await fitting(films, which);
      // The last page is often short, so it comes up less often to keep the odds fair.
      if (fits.length && Math.random() * size >= films.length) spare = fits;
      else if (fits.length) return { film: anyOf(fits) };
    }
    return { film: anyOf(spare), more };
  }

  // Finds the poster's image addresses. Letterboxd's posters look theirs up the same way.
  async function findPoster({ link, posterKey }) {
    const answer = await OddlatchWatched.loadText(`${link}poster/std/150/?k=${encodeURIComponent(posterKey)}`);
    const urls = answer.replaceAll('\\/', '/').replaceAll('&amp;', '&')
      .match(/https:\/\/[\w.-]+\.ltrbxd\.com\/[^\s"'<>\\]+?\.(?:jpe?g|png|webp)(?:\?[\w=&.-]*)?/gi) ?? [];
    return { small: urls[0], large: urls.find((url) => url.includes('-300-')) };
  }

  // The poster and title, linked to the film. Without a poster, the title still shows.
  function showFilm(film) {
    const link = make('a');
    link.href = film.link;
    const frame = make('span', 'oddlatch-picker-poster');
    link.append(frame, make('strong', '', film.name));
    findPoster(film).then(({ small, large }) => {
      if (!small) throw new Error('No poster in the answer');
      const image = make('img');
      image.alt = '';
      image.width = 150;
      image.height = 225;
      image.addEventListener('load', () => frame.classList.add('-ready'));
      image.addEventListener('error', () => frame.remove());
      if (large) image.srcset = `${large} 2x`;
      image.src = small;
      frame.append(image);
    }).catch((error) => {
      frame.remove();
      console.warn('Oddlatch could not show the poster:', error);
    });
    return link;
  }

  // Your own watchlist is what you want to see next, so there is nothing to choose there: a film you
  // have watched is only on it because you put it back. On anyone else's, it is still useful.
  const isOwnWatchlist = () => kind === 'watchlist'
    && location.pathname.split('/')[1].toLowerCase() === OddlatchWatched.username()?.toLowerCase();
  const canChoose = () => !isOwnWatchlist()
    && Boolean(document.querySelector('.progress-panel') || OddlatchWatched.username());
  const NOTHING = {
    any: 'There are no films to pick from here.',
    unwatched: 'You have watched everything here.',
    watched: 'You have not watched any of these yet.',
  };

  function build(features) {
    const box = make('section', 'oddlatch-picker');
    box.setAttribute('aria-label', 'Random film');
    const button = make('button', 'oddlatch-picker-button', 'Pick a random film');
    const options = make('div', 'oddlatch-picker-options');
    options.setAttribute('role', 'group');
    options.setAttribute('aria-label', 'Films to pick from');
    const result = make('div', 'oddlatch-picker-result');
    result.setAttribute('role', 'status');
    result.hidden = true;

    const { choice } = OddlatchFeatures.LIST.find(({ id }) => id === 'randomFilm');
    for (const [value, text] of choice.options) {
      const option = make('button', '', text);
      option.dataset.value = value;
      option.addEventListener('click', () => {
        OddlatchFeatures.set(choice.id, value)
          .catch((error) => console.warn('Oddlatch could not save that setting:', error));
      });
      options.append(option);
    }

    button.addEventListener('click', async () => {
      const which = canChoose() ? features[choice.id] : 'any';
      button.disabled = true;
      button.textContent = 'Picking…';
      try {
        const { film, more } = await pick(which);
        if (film) {
          result.replaceChildren(showFilm(film));
        } else {
          result.replaceChildren(more ? 'None in the pages checked so far. Pick again to look further.' : NOTHING[which]);
        }
        button.textContent = film ? 'Pick another' : 'Pick a random film';
      } catch (error) {
        console.warn('Oddlatch could not pick a film:', error);
        result.replaceChildren(which === 'any' ? 'That didn’t work. Try again in a moment.'
          : 'Your watched films could not be checked. Choose Any to pick without them.');
        button.textContent = 'Pick a random film';
      }
      result.hidden = false;
      button.disabled = false;
    });

    const show = () => {
      options.hidden = !canChoose();
      for (const option of options.children) {
        option.setAttribute('aria-pressed', String(option.dataset.value === features[choice.id]));
      }
    };
    box.append(button, options, result);
    return { box, show };
  }

  (async () => {
    const panel = document.querySelector(PANEL);
    if (!kind || !panel || !readFilms(document).length) return;
    const features = await OddlatchFeatures.load();
    const { box, show } = build(features);
    const apply = () => {
      show();
      if (!features.randomFilm) box.remove();
      else if (!box.isConnected) panel.after(box); // Beside Letterboxd's own panel, never inside it.
    };
    OddlatchFeatures.watch((next) => {
      Object.assign(features, next);
      apply();
    });
    apply();
  })().catch((error) => console.warn('Oddlatch could not add the random film button:', error));
})();
