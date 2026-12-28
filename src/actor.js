(() => {
  const api = globalThis.browser ?? globalThis.chrome;
  const root = document.documentElement;
  const MODES = ['show', 'fade', 'hide'];
  const actor = location.pathname.split('/')[2];
  // Remembers a clicked count for this actor until the tab is closed.
  const GENRE_DAYS = 90;
  const GENRE_VERSION = 2; // Goes up when saved answers need checking again.
  const ONLY_KEY = `oddlatch-only:${actor}`;

  // Each setting controls one kind of credit and is saved under its key.
  const SETTINGS = [
    { kind: 'host', key: 'hostMode', label: 'Host or presenter', initial: 'show' },
    { kind: 'unknown', key: 'unknownMode', label: 'No role listed', initial: 'fade' },
    { kind: 'self', key: 'selfMode', label: 'Self, narrator & archive', initial: 'hide' },
  ];
  const TALLIES = [
    { kind: 'performance', one: 'performance', many: 'performances', noun: ['performance', 'performances'] },
    { kind: 'host', one: 'as host or presenter', many: 'as host or presenter',
      noun: ['film as host or presenter', 'films as host or presenter'] },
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
    const count = { self: 0, host: 0, performance: 0, unknown: 0, changed: 0 };
    for (const { item, slug, key, role, stillCut } of credits) {
      const chosen = overrides[key];
      const kind = chosen ?? OddlatchRoles.classifyWithGenre(role, stillCut, genres[slug], key);
      item.toggleAttribute('data-oddlatch-changed', Boolean(chosen));
      if (chosen) count.changed += 1;
      item.dataset.oddlatchKind = kind;
      count[kind] += 1;
    }
    return count;
  }

  // Loads this actor's documentary list, usually one page, only when a role can't be settled without it.
  // The answers are saved, so the same actor isn't loaded again for GENRE_DAYS days.
  async function lookUpGenres(slugs) {
    const documentaries = new Set();
    for (let number = 1; number <= 5; number += 1) {
      const more = number > 1 ? `page/${number}/` : '';
      const page = await OddlatchWatched.loadPage(`/actor/${actor}/genre/documentary/by/name/${more}`);
      const before = documentaries.size;
      for (const film of page.querySelectorAll('li.griditem [data-item-slug]')) documentaries.add(film.dataset.itemSlug);
      if (documentaries.size === before || !page.querySelector('a.next')) break;
    }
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

  // Rebuilds Letterboxd's own hover label: the film on top, the role below, and a color
  // for how the film is counted. `label` is { box, item, bottom, center } from openLabel.
  function fillLabel({ box, item, bottom, center }, learned) {
    const [{ role, stillCut }] = readCredits([item], learned);
    // A role that is only "…" was cut off before its first letter.
    const text = /[^\s…]/.test(role) ? role : stillCut ? 'Role cut short' : 'No role listed';
    const inner = box.querySelector('.twipsy-inner');
    inner.replaceChildren(make('span', 'oddlatch-label-film', filmOf(item).dataset.itemName), make('strong', '', text));
    if (item.hasAttribute('data-oddlatch-changed')) inner.append(make('span', 'oddlatch-label-changed', 'Changed by you'));
    box.classList.add('oddlatch-hover');
    box.dataset.kind = item.dataset.oddlatchKind;

    // The size is different now, so line it up with the poster again and keep it on screen.
    const room = document.documentElement.clientWidth - box.offsetWidth - 8;
    const shift = Math.max(8, Math.min(center.screen - box.offsetWidth / 2, room)) - center.screen;
    box.style.left = `${center.page + shift}px`;
    if (bottom !== null) box.style.top = `${bottom - box.offsetHeight}px`;
    const arrow = box.querySelector('.twipsy-arrow');
    if (arrow) arrow.style.left = `${-shift}px`;
  }

  // Finds the poster a new label belongs to. Labels for anything else are left alone.
  function openLabel(box) {
    const text = box.querySelector('.twipsy-inner')?.textContent.trim();
    const matches = findItems().filter((item) => item.dataset.oddlatchKind
      && (item.getAttribute('data-original-title') || item.title).trim() === text);
    const item = matches.find((match) => match.matches(':hover')) ?? matches[0];
    if (!text || !item) return null;
    const poster = item.getBoundingClientRect();
    const screen = poster.left + poster.width / 2;
    const place = box.getBoundingClientRect();
    const top = parseFloat(box.style.top);
    return {
      box,
      item,
      // Never lower than the top of the poster, which can happen when the old text wrapped.
      bottom: box.classList.contains('above') ? top + Math.min(box.offsetHeight, poster.top - place.top) : null,
      center: { screen, page: parseFloat(box.style.left) + screen - place.left },
    };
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

  // Scrolls up past the films you were looking at, then fades to the new ones at the top.
  // `swap` changes the films. It always runs, even if you take over the scrolling.
  let endGlide = null;
  function glide(grid, swap) {
    endGlide?.(false);
    const from = scrollY;
    const length = Math.min(1400, 500 + from / 5);
    const takeOver = ['wheel', 'touchmove', 'keydown'];
    let frame;
    let fade;
    let begin;
    const fadeTo = (opacity, duration) => grid.animate(
      { opacity: [1 - opacity, opacity] }, { duration, easing: 'ease', fill: 'forwards' });
    const end = (swapNow = true) => {
      cancelAnimationFrame(frame);
      fade?.cancel();
      for (const type of takeOver) removeEventListener(type, takeIt, true);
      endGlide = null;
      if (swapNow) swap();
    };
    const takeIt = () => end();
    const arrive = () => {
      end();
      fadeTo(1, 260).onfinish = ({ target }) => target.cancel();
    };
    endGlide = end;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      scrollTo({ top: 0, behavior: 'instant' });
      end();
      return;
    }
    for (const type of takeOver) addEventListener(type, takeIt, true);
    const step = (now) => {
      begin ??= now;
      const time = now - begin;
      const part = from > 0 ? Math.min(1, time / length) : 1;
      if (from > 0) scrollTo({ top: from * (1 + Math.cos(Math.PI * part)) / 2, behavior: 'instant' });
      // The old films fade as the scroll settles.
      const left = from > 0 ? length - time : 0;
      if (!fade && left <= 140) fade = fadeTo(0, 140);
      if (part < 1 || fade.playState !== 'finished') frame = requestAnimationFrame(step);
      else arrive();
    };
    frame = requestAnimationFrame(step);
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
  let labels = null;

  async function start(features) {
    const items = findItems();
    const modes = {};
    let learned = {};
    let genres = {};
    let overrides = {};
    let only = null;
    let tracker = null;
    let label = null;

    async function load() {
      const saved = await api.storage.local.get([...SETTINGS.map(({ key }) => key), 'roles', 'genres', 'overrides']);
      for (const { kind, key, initial } of SETTINGS) {
        modes[kind] = MODES.includes(saved[key]) ? saved[key] : initial;
      }
      learned = saved.roles ?? {};
      overrides = saved.overrides ?? {};
      const known = saved.genres?.[actor];
      if (known?.version === GENRE_VERSION && Date.now() - known.at < GENRE_DAYS * 864e5) genres = known.films;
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
        endGlide?.();
        modes[kind] = mode;
        only = null;
        saveOnly(null);
        render();
        api.storage.local.set({ [SETTINGS.find((s) => s.kind === kind).key]: mode });
      },
      onOnly(kind) {
        only = only === kind ? null : kind;
        saveOnly(only);
        glide(grid, showFilms);
        render();
      },
    });

    const left = await OddlatchLeft.create({
      person: actor,
      unseenOf: (group) => (tracker ? OddlatchLeft.unseen(itemsIn(group).map(filmOf), tracker) : []),
      settle: () => OddlatchLeft.settle(findItems().map(filmOf), tracker),
      onDraw: () => {
        card.hidden = !features.roleFilter && left.element.hidden && card.querySelector('.oddlatch-progress').hidden;
      },
    });
    card.querySelector('.oddlatch-progress').after(left.element);

    // The clicked count, which only matters while the filter is on.
    const view = () => (features.roleFilter ? only : null);

    const itemsIn = (group) => findItems().filter((item) => (group === 'changed'
      ? item.hasAttribute('data-oddlatch-changed')
      : item.dataset.oddlatchKind === group));

    // Your completion: performances normally, or the group whose count you clicked.
    function renderProgress() {
      const section = card.querySelector('.oddlatch-progress');
      const group = view() ?? 'performance';
      const items = itemsIn(group);
      const [one, many] = TALLIES.find(({ kind }) => kind === group).noun;
      const countable = Boolean(tracker && items.length);
      section.hidden = !features.completion || !countable;
      left.show(features.runtimeLeft && countable ? group : null);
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

    // Tells the styles which films to show.
    function showFilms() {
      root.dataset.oddlatchSelf = features.roleFilter ? modes.self : 'show';
      root.dataset.oddlatchHost = features.roleFilter ? modes.host : 'show';
      root.dataset.oddlatchUnknown = features.roleFilter ? modes.unknown : 'show';
      if (view()) root.dataset.oddlatchOnly = only;
      else delete root.dataset.oddlatchOnly;
    }

    function render() {
      const current = readCredits(findItems(), learned);
      const totals = tag(current, genres, overrides);
      if (features.posterButtons && (features.roleFilter || features.completion || features.runtimeLeft)) {
        addSwitches(current, overrides, switchFilm);
      } else {
        grid.querySelectorAll('.oddlatch-switch').forEach((button) => button.remove());
      }
      if (only && !totals[only]) { // That group is empty now, so leave the view.
        only = null;
        saveOnly(null);
      }
      if (!endGlide) showFilms(); // Otherwise the films change when the scroll arrives.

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
      if (label?.box.isConnected && features.hoverLabel) fillLabel(label, learned);
    }

    // Checks for documentaries once, the first time a feature needs the kind of credit.
    let settling = false;
    async function settle() {
      if (settling) return;
      settling = true;
      const unsettled = credits
        .filter(({ slug, role, stillCut }) => slug && !(slug in genres) && OddlatchRoles.needsGenre(role, stillCut, actor))
        .map(({ slug }) => slug);
      if (!unsettled.length) return;
      try {
        genres = { ...genres, ...await lookUpGenres(unsettled) };
        render();
        const { genres: all = {} } = await api.storage.local.get('genres');
        all[actor] = { version: GENRE_VERSION, at: Date.now(), films: genres };
        await api.storage.local.set({ genres: all });
      } catch (error) {
        // The filter still works, just without the genre check.
        console.warn('Oddlatch could not check for documentaries:', error);
      }
    }

    place(card, grid);
    let tracking = false;
    refresh = () => {
      render();
      if (features.roleFilter || features.completion || features.runtimeLeft) settle();
      if (!(features.completion || features.runtimeLeft) || tracking) return;
      tracking = true;
      OddlatchWatched.track({ api, actor, grid, onChange: renderProgress })
        .then((result) => { tracker = result; renderProgress(); })
        .catch((error) => console.warn('Oddlatch could not count watched films:', error));
    };
    refresh();
    new MutationObserver(render).observe(grid, { childList: true });
    // Letterboxd adds its hover label to the end or start of the page each time it shows one.
    labels = new MutationObserver((changes) => {
      if (!features.hoverLabel) return;
      for (const node of changes.flatMap(({ addedNodes }) => [...addedNodes])) {
        if (!node.isConnected || !node.matches?.('.twipsy')) continue;
        label = openLabel(node);
        if (label) fillLabel(label, learned);
      }
    });
    labels.observe(document.body, { childList: true });
    // Going back can restore the page as it was left, so pick up anything new.
    addEventListener('pageshow', async (event) => {
      if (!event.persisted) return;
      await load();
      render();
    });
  }

  function shutOff(error) {
    refresh = null;
    endGlide?.(false);
    labels?.disconnect();
    for (const name of ['oddlatchSelf', 'oddlatchHost', 'oddlatchUnknown', 'oddlatchOnly']) delete root.dataset[name];
    document.querySelectorAll('.oddlatch-card, .oddlatch-note, .oddlatch-switch').forEach((element) => element.remove());
    console.warn('Oddlatch turned itself off on this page:', error);
  }

  // Starts when a feature here is on, and follows the switches from then on.
  (async () => {
    const features = await OddlatchFeatures.load();
    let started = false;
    const apply = () => {
      if (started) refresh?.();
      else if (features.hoverLabel || features.roleFilter || features.completion || features.runtimeLeft) {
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
