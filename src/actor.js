(() => {
  const api = globalThis.browser ?? globalThis.chrome;
  const root = document.documentElement;
  const MODES = ['show', 'fade', 'hide'];
  const actor = location.pathname.split('/')[2];
  // Remembers a clicked count for this actor until the tab is closed.
  const GENRE_DAYS = 90;
  const ONLY_KEY = `oddlatch-only:${actor}`;

  // Each setting controls one kind of credit and is saved under its key.
  const SETTINGS = [
    { kind: 'self', key: 'selfMode', label: 'Self, narrator & archive', initial: 'hide' },
    { kind: 'unknown', key: 'unknownMode', label: 'No role listed', initial: 'fade' },
  ];
  const TALLIES = [
    { kind: 'performance', one: 'performance', many: 'performances', noun: ['performance', 'performances'] },
    { kind: 'self', one: 'self, narrator or archive', many: 'self, narrator or archive',
      noun: ['self, narrator or archive film', 'self, narrator or archive films'] },
    { kind: 'unknown', one: 'with no role listed', many: 'with no role listed',
      noun: ['film with no role listed', 'films with no role listed'] },
    { kind: 'changed', one: 'changed by you', many: 'changed by you',
      noun: ['film you changed', 'films you changed'] },
  ];

  const filmOf = (item) => item.querySelector('[data-item-name]');
  const findItems = () => [...document.querySelectorAll('li.griditem')].filter(filmOf);

  function make(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text) element.textContent = text;
    if (tag === 'button') element.type = 'button';
    return element;
  }

  // Works out the role for each poster, using full roles picked up from film pages.
  function readCredits(items, learned) {
    return items.map((item) => {
      const film = filmOf(item).dataset;
      const tooltip = item.getAttribute('data-original-title') || item.getAttribute('title');
      const { role, cut } = OddlatchRoles.parse(tooltip, film.itemName);
      const key = `${actor}/${film.itemSlug}`;
      const full = cut && key in learned;
      return { item, slug: film.itemSlug, key, cut, role: full ? learned[key] : role, stillCut: cut && !full };
    });
  }

  // Labels every poster with its kind of credit and returns the totals.
  // `overrides` holds the films you sorted yourself, which always win.
  function tag(credits, genres, overrides) {
    const count = { self: 0, performance: 0, unknown: 0, changed: 0 };
    for (const { item, slug, key, role, stillCut } of credits) {
      const chosen = overrides[key];
      const kind = chosen ?? OddlatchRoles.classifyWithGenre(role, stillCut, genres[slug]);
      item.toggleAttribute('data-oddlatch-changed', Boolean(chosen));
      if (chosen) count.changed += 1;
      item.dataset.oddlatchKind = kind;
      count[kind] += 1;
    }
    return count;
  }

  // Loads this actor's documentary list, one page, only when a role can't be settled without it.
  // The answers are saved, so the same actor isn't loaded again for GENRE_DAYS days.
  async function lookUpGenres(slugs) {
    const page = await OddlatchWatched.loadPage(`/actor/${actor}/genre/documentary/by/name/`);
    const documentaries = new Set(
      [...page.querySelectorAll('li.griditem [data-item-slug]')].map((film) => film.dataset.itemSlug));
    return Object.fromEntries(slugs.map((slug) => [slug, documentaries.has(slug)]));
  }

  // Puts a small button on each poster: + counts it as a performance, − takes it out.
  function addSwitches(credits, overrides, onSwitch) {
    for (const { item, key, slug } of credits) {
      if (!slug) continue;
      let button = item.querySelector(':scope > .oddlatch-switch');
      if (!button) {
        button = make('button', 'oddlatch-switch');
        button.addEventListener('click', (event) => {
          event.preventDefault();
          event.stopPropagation();
          onSwitch(key, item);
        });
        item.append(button);
      }
      const film = filmOf(item).dataset.itemName;
      const action = overrides[key] ? ['↺', 'Undo my change']
        : item.dataset.oddlatchKind === 'performance' ? ['−', 'Not a performance']
        : ['+', 'Count as a performance'];
      button.textContent = action[0];
      button.title = action[1];
      button.setAttribute('aria-label', `${action[1]}: ${film}`);
    }
  }

  let noteTimer;
  function showNote(text, onUndo) {
    document.querySelector('.oddlatch-note')?.remove();
    clearTimeout(noteTimer);
    const note = make('div', 'oddlatch-note');
    note.setAttribute('role', 'status');
    const undo = make('button', '', 'Undo');
    undo.addEventListener('click', () => { note.remove(); onUndo(); });
    note.append(make('span', '', text), undo);
    document.body.append(note);
    noteTimer = setTimeout(() => note.remove(), 7000);
  }

  function readOnly() {
    try { return sessionStorage.getItem(ONLY_KEY); } catch { return null; }
  }
  function saveOnly(kind) {
    try {
      if (kind) sessionStorage.setItem(ONLY_KEY, kind);
      else sessionStorage.removeItem(ONLY_KEY);
    } catch { /* Storage blocked: the view just won't be remembered. */ }
  }

  function buildCard({ onMode, onOnly }) {
    const card = make('section', 'oddlatch-card');
    card.setAttribute('aria-label', 'Oddlatch role filters');
    card.append(make('h3', 'oddlatch-title', 'Roles'));

    const progress = make('div', 'oddlatch-progress');
    progress.hidden = true;
    const bar = make('div', 'oddlatch-bar');
    bar.append(make('div'));
    progress.append(make('span', 'oddlatch-watched'), make('span', 'oddlatch-percent'), bar);
    card.append(progress);

    for (const { kind, label } of SETTINGS) {
      const group = make('div', 'oddlatch-setting');
      group.dataset.kind = kind;
      group.setAttribute('role', 'group');
      group.setAttribute('aria-label', label);
      const buttons = make('div', 'oddlatch-modes');
      for (const mode of MODES) {
        const button = make('button', '', mode[0].toUpperCase() + mode.slice(1));
        button.dataset.mode = mode;
        button.addEventListener('click', () => onMode(kind, mode));
        buttons.append(button);
      }
      group.append(make('div', 'oddlatch-label', label), buttons);
      card.append(group);
    }

    const tallies = make('div', 'oddlatch-tallies');
    for (const { kind } of TALLIES) {
      const button = make('button', 'oddlatch-tally');
      button.dataset.kind = kind;
      button.append(make('strong'), make('span'));
      button.addEventListener('click', () => onOnly(kind));
      tallies.append(button);
    }
    const clear = make('button', 'oddlatch-clear', 'Back to my settings');
    clear.addEventListener('click', () => onOnly(null));
    tallies.append(clear);
    card.append(tallies);
    return card;
  }

  // Under "You've watched" when signed in, otherwise at the end of the right column.
  function place(card, grid) {
    const progress = document.querySelector('.progress-panel');
    const column = document.querySelector('main aside, .sidebar');
    if (progress) progress.after(card);
    else if (column) column.append(card);
    else grid.before(card);
  }

  // Set once the page is ready. Applies the features as they are now.
  let refresh = null;

  async function start(features) {
    const items = findItems();
    const modes = {};
    let learned = {};
    let genres = {};
    let overrides = {};
    let only = null;
    let tracker = null;

    async function load() {
      const saved = await api.storage.local.get([...SETTINGS.map(({ key }) => key), 'roles', 'genres', 'overrides']);
      for (const { kind, key, initial } of SETTINGS) {
        modes[kind] = MODES.includes(saved[key]) ? saved[key] : initial;
      }
      learned = saved.roles ?? {};
      overrides = saved.overrides ?? {};
      const known = saved.genres?.[actor];
      if (known && Date.now() - known.at < GENRE_DAYS * 864e5) genres = known.films;
      const last = readOnly();
      only = TALLIES.some(({ kind }) => kind === last) ? last : null;
    }
    await load();

    const credits = readCredits(items, learned);
    const count = tag(credits, genres, overrides);
    // Safe shutoff: if no roles can be read, leave the page exactly as it was.
    if (!items.length || count.unknown === items.length) return;
    if (only && !count[only]) only = null;

    const missing = credits.filter(({ stillCut }) => stillCut).map(({ key }) => key);
    if (missing.length) {
      const { wanted = {} } = await api.storage.local.get('wanted');
      for (const key of missing) wanted[key] = true;
      await api.storage.local.set({ wanted });
    }

    const grid = items[0].parentElement;
    const card = buildCard({
      onMode(kind, mode) {
        modes[kind] = mode;
        only = null;
        saveOnly(null);
        render();
        api.storage.local.set({ [SETTINGS.find((s) => s.kind === kind).key]: mode });
      },
      onOnly(kind) {
        only = only === kind ? null : kind;
        saveOnly(only);
        render();
        // A short list can end above the visible area, so bring it back into view.
        if (grid.getBoundingClientRect().bottom < 200) grid.scrollIntoView();
      },
    });

    // The clicked count, which only matters while the filter is on.
    const view = () => (features.roleFilter ? only : null);

    // Your completion: performances normally, or the group whose count you clicked.
    function renderProgress() {
      const section = card.querySelector('.oddlatch-progress');
      const group = view() ?? 'performance';
      const items = findItems().filter((item) => (group === 'changed'
        ? item.hasAttribute('data-oddlatch-changed')
        : item.dataset.oddlatchKind === group));
      const [one, many] = TALLIES.find(({ kind }) => kind === group).noun;
      section.hidden = !features.completion || !tracker || !items.length;
      card.hidden = section.hidden && !features.roleFilter;
      if (section.hidden) return;
      const { films, exact } = tracker.read();
      const done = items.filter((item) => films.has(filmOf(item).dataset.itemSlug)).length;
      const percent = Math.floor((done / items.length) * 100);
      section.querySelector('.oddlatch-watched').textContent =
        `${exact ? 'You’ve watched' : 'At least'} ${done} of ${items.length} ${items.length === 1 ? one : many}`;
      section.title = exact ? '' : 'Still counting. Scrolling through the posters fills in the rest.';
      section.querySelector('.oddlatch-percent').textContent = `${percent}%`;
      section.querySelector('.oddlatch-bar > div').style.width = `${percent}%`;
    }

    async function setOverride(key, kind) {
      // Read again first, in case another tab changed something.
      overrides = (await api.storage.local.get('overrides')).overrides ?? {};
      if (kind) overrides[key] = kind;
      else delete overrides[key];
      render();
      await api.storage.local.set({ overrides });
    }

    async function switchFilm(key, item) {
      const before = overrides[key];
      const film = filmOf(item).dataset.itemName;
      const next = before ? undefined
        : item.dataset.oddlatchKind === 'performance' ? 'self' : 'performance';
      await setOverride(key, next);
      const now = item.dataset.oddlatchKind === 'performance' ? 'now counts as a performance' : 'no longer counts as a performance';
      showNote(next ? `${film} ${now}.` : `Your change to ${film} was undone.`,
        () => setOverride(key, before));
    }

    function render() {
      const current = readCredits(findItems(), learned);
      const totals = tag(current, genres, overrides);
      if (features.posterButtons && (features.roleFilter || features.completion)) {
        addSwitches(current, overrides, switchFilm);
      } else {
        grid.querySelectorAll('.oddlatch-switch').forEach((button) => button.remove());
      }
      if (only && !totals[only]) { // That group is empty now, so leave the view.
        only = null;
        saveOnly(null);
      }
      root.dataset.oddlatchSelf = features.roleFilter ? modes.self : 'show';
      root.dataset.oddlatchUnknown = features.roleFilter ? modes.unknown : 'show';
      if (view()) root.dataset.oddlatchOnly = only;
      else delete root.dataset.oddlatchOnly;

      for (const group of card.querySelectorAll('.oddlatch-setting')) {
        const { kind } = group.dataset;
        group.hidden = !features.roleFilter || totals[kind] === 0;
        for (const button of group.querySelectorAll('button')) {
          button.setAttribute('aria-pressed', String(!only && button.dataset.mode === modes[kind]));
        }
      }
      for (const { kind, one, many } of TALLIES) {
        const button = card.querySelector(`.oddlatch-tally[data-kind="${kind}"]`);
        button.hidden = totals[kind] === 0;
        button.title = only === kind ? 'Back to my settings' : 'Show only these';
        button.setAttribute('aria-pressed', String(only === kind));
        button.querySelector('strong').textContent = totals[kind];
        button.querySelector('span').textContent = totals[kind] === 1 ? one : many;
      }
      card.querySelector('.oddlatch-clear').hidden = !only;
      card.querySelector('.oddlatch-tallies').hidden = !features.roleFilter;
      renderProgress();
    }

    place(card, grid);
    let tracking = false;
    refresh = () => {
      render();
      if (!features.completion || tracking) return;
      tracking = true;
      OddlatchWatched.track({ api, actor, grid, onChange: renderProgress })
        .then((result) => { tracker = result; renderProgress(); })
        .catch((error) => console.warn('Oddlatch could not count watched films:', error));
    };
    refresh();
    new MutationObserver(render).observe(grid, { childList: true });
    // Going back can restore the page as it was left, so pick up anything new.
    addEventListener('pageshow', async (event) => {
      if (!event.persisted) return;
      await load();
      render();
    });

    const unsettled = credits
      .filter(({ slug, role, stillCut }) => slug && !(slug in genres) && OddlatchRoles.needsGenre(role, stillCut))
      .map(({ slug }) => slug);
    if (unsettled.length) {
      try {
        genres = { ...genres, ...await lookUpGenres(unsettled) };
        render();
        const { genres: all = {} } = await api.storage.local.get('genres');
        all[actor] = { at: Date.now(), films: genres };
        await api.storage.local.set({ genres: all });
      } catch (error) {
        // The filter still works, just without the genre check.
        console.warn('Oddlatch could not check for documentaries:', error);
      }
    }
  }

  function shutOff(error) {
    refresh = null;
    for (const name of ['oddlatchSelf', 'oddlatchUnknown', 'oddlatchOnly']) delete root.dataset[name];
    document.querySelectorAll('.oddlatch-card, .oddlatch-switch, .oddlatch-note').forEach((element) => element.remove());
    console.warn('Oddlatch turned itself off on this page:', error);
  }

  // Starts when a feature here is on, and follows the switches from then on.
  (async () => {
    const features = await OddlatchFeatures.load();
    let started = false;
    const apply = () => {
      if (started) refresh?.();
      else if (features.roleFilter || features.completion) {
        started = true;
        start(features).catch(shutOff);
      }
    };
    OddlatchFeatures.watch((next) => {
      Object.assign(features, next);
      apply();
    });
    apply();
  })().catch(shutOff);
})();
