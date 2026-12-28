// Finds out which of a person's films you have watched.
// Letterboxd only marks a poster as watched once it has scrolled into view, so this also
// loads your own "watched films with this actor" page, at most once a day per actor
// unless your watched count changes. Everything stays in this browser.
var OddlatchWatched = (() => {
  const DAY = 864e5;
  const MAX_PAGES = 5;
  const BATCH = 50;

  async function loadText(path) {
    const url = location.origin + path;
    // Firefox offers the page's own fetch, which behaves like a normal visit.
    const response = await (globalThis.content?.fetch ? globalThis.content.fetch(url) : fetch(url));
    if (!response.ok) throw Object.assign(new Error(`${path} answered ${response.status}`), { status: response.status });
    return response.text();
  }

  async function loadPage(path) {
    const page = new DOMParser().parseFromString(await loadText(path), 'text/html');
    if (!page.title.includes('Letterboxd')) throw new Error(`Unexpected page at ${path}`);
    return page;
  }

  // Letterboxd's own number, from its "You've watched" panel. Null when signed out.
  function officialCount() {
    const panel = document.querySelector('.progress-panel');
    if (!panel) return null;
    const text = panel.querySelector('.js-progress-count')?.textContent ?? panel.dataset.count;
    const count = parseInt((text ?? '').replace(/\D/g, ''), 10);
    return Number.isNaN(count) ? null : count;
  }

  function username() {
    for (const link of document.querySelectorAll('header a[href], nav a[href]')) {
      const match = link.getAttribute('href').match(/^\/([\w-]+)\/watchlist\/$/);
      if (match) return match[1];
    }
    return document.cookie.match(/(?:^|;\s*)letterboxd\.signed\.in\.as=([\w-]+)/)?.[1] ?? null;
  }

  async function loadList(user, person, enough) {
    const slugs = new Set();
    for (let number = 1; number <= MAX_PAGES; number += 1) {
      const more = number > 1 ? `page/${number}/` : '';
      const page = await loadPage(`/${user}/films/with/${person}/${more}`);
      const before = slugs.size;
      for (const film of page.querySelectorAll('[data-item-slug]')) slugs.add(film.dataset.itemSlug);
      if (slugs.size === before || slugs.size >= enough || !page.querySelector('a.next')) break;
    }
    return slugs;
  }

  // Asks Letterboxd about these films or people, the same way its own pages do. `field` is what to
  // ask about. `read` gets each reply, and can return true when there is no need to go on.
  async function lookUp(field, ids, read) {
    for (let start = 0; start < ids.length; start += BATCH) {
      const plain = {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8' },
        body: ids.slice(start, start + BATCH).map((id) => `${field}=${encodeURIComponent(id)}`).join('&'),
      };
      const url = `${location.origin}/ajax/letterboxd-metadata/`;
      // Firefox keeps extension objects away from the page's own fetch unless they are copied over.
      const response = await (globalThis.content?.fetch
        ? globalThis.content.fetch(url, globalThis.cloneInto ? cloneInto(plain, globalThis.content) : plain)
        : fetch(url, plain));
      if (!response.ok) throw Object.assign(new Error(`The lookup answered ${response.status}`), { status: response.status, refused: true });
      const reply = JSON.parse(await response.text());
      const list = (name) => {
        const matches = reply[name] ?? []; // Letterboxd leaves a list out when nothing matches.
        if (!reply.result || !Array.isArray(matches)) throw new Error('The lookup gave an unexpected answer');
        return matches;
      };
      if (read(list)) break;
    }
  }
  // Which of them something is true for. `answer` is where the reply lists them.
  async function ask(field, ids, answer) {
    const found = new Set();
    await lookUp(field, ids, (list) => { list(answer).forEach((id) => found.add(id)); });
    return found;
  }
  // Your ratings, from 1 to 10 half stars, and what you watched. Stops once it has found
  // `enough` watched films.
  async function ratingsOf(ids, enough = Infinity) {
    const watched = new Set();
    const ratings = new Map();
    await lookUp('productions', ids, (list) => {
      list('watched').forEach((id) => watched.add(id));
      for (const { uid, rating } of list('ratings')) {
        if (Number.isInteger(rating) && rating >= 1 && rating <= 10) ratings.set(uid, rating);
      }
      return watched.size >= enough;
    });
    return { ratings, watched };
  }
  // Takes and returns ids such as "film:2702".
  const whichWatched = (ids) => ask('productions', ids, 'watched');

  // The films by this page's actor you have watched, if we already know all of them. Otherwise null.
  async function savedFilms() {
    const actor = location.pathname.match(/^\/actor\/([^/]+)\//)?.[1];
    if (!actor) return null;
    const { watched: store = {} } = await (globalThis.browser ?? globalThis.chrome).storage.local.get('watched');
    const saved = store[actor];
    const complete = saved && saved.user === username() && saved.count === officialCount() && saved.films.length >= saved.count;
    return complete ? new Set(saved.films) : null;
  }

  // Calls onChange whenever the answer changes. Returns { read, add }.
  async function track({ api, role = 'actor', actor, grid, onChange }) {
    const person = `${role}/${actor}`;
    const key = role === 'actor' ? actor : person;
    if (officialCount() === null) return null;
    const user = username();
    const { watched: store = {} } = await api.storage.local.get('watched');
    const saved = store[key];
    const fresh = saved && saved.user === user && saved.count === officialCount() && Date.now() - saved.at < DAY;
    // Build on what we knew unless you have watched fewer films than before.
    const usable = saved && saved.user === user && officialCount() >= saved.count;
    const seen = new Set(usable ? saved.films : []);

    const posters = () => [...grid.querySelectorAll('[data-watched="true"]')];
    const slugOf = (element) => element.closest('[data-item-slug]')?.dataset.itemSlug;
    const collect = () => posters().map(slugOf).filter(Boolean).forEach((slug) => seen.add(slug));
    const onPage = () => {
      const slugs = [...grid.querySelectorAll('[data-item-slug]')].map((film) => film.dataset.itemSlug);
      return new Set(slugs.filter((slug) => seen.has(slug)));
    };
    const read = () => {
      const films = onPage();
      return { films, exact: films.size === officialCount() };
    };

    async function save() {
      const { watched: latest = {} } = await api.storage.local.get('watched');
      latest[key] = { user, count: officialCount(), at: fresh ? saved.at : Date.now(), films: [...seen] };
      await api.storage.local.set({ watched: latest });
    }

    collect();
    let timer;
    const changed = (records) => {
      for (const { type, target, oldValue } of records) {
        // Going from true to false means you just unmarked it.
        if (type === 'attributes' && oldValue === 'true' && target.dataset.watched !== 'true') {
          seen.delete(slugOf(target));
        }
      }
      clearTimeout(timer);
      timer = setTimeout(() => {
        const size = seen.size;
        collect();
        onChange();
        if (seen.size !== size || records.some(({ type }) => type === 'attributes')) save().catch(() => {});
      }, 150);
    };
    new MutationObserver(changed).observe(grid, {
      subtree: true, childList: true, attributes: true, attributeFilter: ['data-watched'], attributeOldValue: true,
    });
    new MutationObserver(() => onChange()).observe(document.querySelector('.progress-panel'), {
      subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['data-count'],
    });

    if (!fresh && user && officialCount() > 0 && !read().exact) {
      loadList(user, person, officialCount())
        .then((films) => {
          films.forEach((slug) => seen.add(slug));
          if (read().films.size > officialCount()) { // Something we knew is out of date.
            seen.clear();
            films.forEach((slug) => seen.add(slug));
            collect();
          }
          onChange();
          return save();
        })
        .catch((error) => console.warn('Oddlatch could not load your watched films:', error));
    }
    // Films we found out about some other way.
    const add = (slugs) => {
      slugs.forEach((slug) => seen.add(slug));
      onChange();
      save().catch(() => {});
    };
    return { read, add };
  }

  return { track, loadText, loadPage, username, ask, whichWatched, ratingsOf, savedFilms };
})();
