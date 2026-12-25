// Suggests films under the search bar at the top as you type, using Letterboxd's own film lookup.
(async () => {
  const BOXES = '#search-q, header input[name="q"], header input[type="search"]';
  const LIMIT = 100;
  const make = OddlatchSettings.make;
  const found = new Map();
  let on = false;
  let box = null;
  let active = -1;
  let timer;

  const list = make('div', 'oddlatch-search');
  list.id = 'oddlatch-search';
  list.setAttribute('role', 'listbox');
  list.setAttribute('aria-label', 'Film suggestions');
  list.hidden = true;
  list.tabIndex = -1;
  // Keeps the search bar focused, and open, while a suggestion is clicked.
  list.addEventListener('mousedown', (event) => event.preventDefault());

  const typed = () => box?.value.trim().replace(/\s+/g, ' ').toLowerCase() ?? '';

  async function lookUp(text) {
    if (found.has(text)) return found.get(text);
    const url = `${location.origin}/s/autocompletefilm?q=${encodeURIComponent(text)}&limit=${LIMIT}`;
    // Firefox offers the page's own fetch, which behaves like a normal visit.
    const response = await (globalThis.content?.fetch ? globalThis.content.fetch(url) : fetch(url));
    if (!response.ok) throw new Error(`Letterboxd answered ${response.status}`);
    const { data } = JSON.parse(await response.text());
    const films = (Array.isArray(data) ? data : [])
      .filter((film) => film?.name && /^\/film\/[^/]+\/$/.test(film.url));
    found.set(text, films);
    return films;
  }

  function place() {
    if (list.hidden) return;
    const { left, bottom, width } = box.getBoundingClientRect();
    const size = Math.min(Math.max(width, 280), innerWidth - 16);
    list.style.width = `${size}px`;
    list.style.top = `${bottom + 6}px`;
    list.style.maxHeight = `${Math.max(120, Math.min(420, innerHeight - bottom - 22))}px`;
    list.style.left = `${Math.max(8, Math.min(left, innerWidth - size - 8))}px`;
    if (!width) close();
  }

  function highlight(index) {
    active = index;
    [...list.children].forEach((row, i) => row.setAttribute('aria-selected', String(i === index)));
    const row = list.children[index];
    if (row) box.setAttribute('aria-activedescendant', row.id);
    else box.removeAttribute('aria-activedescendant');
    return row;
  }
  // Moves with the arrow keys, scrolling the list to follow.
  function move(index) {
    const row = highlight(index);
    if (row) row.scrollIntoView({ block: 'nearest' });
    else list.scrollTop = 0;
  }

  function show(films) {
    if (!films.length) return close();
    list.replaceChildren(...films.map((film, i) => {
      const row = make('a', 'oddlatch-search-film');
      row.id = `oddlatch-search-${i}`;
      row.href = film.url;
      row.tabIndex = -1;
      row.setAttribute('role', 'option');
      const title = make('span', 'oddlatch-search-title', film.name);
      if (film.releaseYear) title.append(' ', make('span', 'oddlatch-search-year', String(film.releaseYear)));
      row.append(title);
      const directors = (film.directors ?? []).map(({ name }) => name).filter(Boolean).join(', ');
      if (directors) row.append(make('span', 'oddlatch-search-director', directors));
      row.addEventListener('mousemove', ({ movementX, movementY }) => {
        // Scrolling under a still mouse isn't a choice.
        if (active !== i && (movementX || movementY)) highlight(i);
      });
      return row;
    }));
    if (!list.isConnected) document.body.append(list);
    list.hidden = false;
    box.setAttribute('aria-expanded', 'true');
    list.scrollTop = 0;
    highlight(-1);
    place();
  }

  function close() {
    clearTimeout(timer);
    list.hidden = true;
    active = -1;
    box?.setAttribute('aria-expanded', 'false');
    box?.removeAttribute('aria-activedescendant');
  }

  // Marks the search bar as having suggestions, and remembers how to put it back.
  let restore = () => {};
  function use(input) {
    if (box === input) return;
    leave();
    box = input;
    const added = {
      role: 'combobox', autocomplete: 'off', 'aria-autocomplete': 'list', 'aria-controls': list.id, 'aria-expanded': 'false',
    };
    const before = Object.keys(added).map((name) => [name, input.getAttribute(name)]);
    for (const [name, value] of Object.entries(added)) input.setAttribute(name, value);
    restore = () => {
      for (const [name, value] of before) value === null ? input.removeAttribute(name) : input.setAttribute(name, value);
    };
  }
  function leave() {
    close();
    restore();
    restore = () => {};
    box = null;
  }

  const isBox = (target) => on && target instanceof HTMLInputElement && target.matches(BOXES);

  // Waits for a pause in typing, so Letterboxd isn't asked about every letter.
  function suggest() {
    clearTimeout(timer);
    const text = typed();
    if (text.length < 2) return close();
    timer = setTimeout(async () => {
      try {
        const films = await lookUp(text);
        if (on && text === typed() && document.activeElement === box) show(films);
      } catch (error) {
        close();
        console.warn('Oddlatch could not load film suggestions:', error);
      }
    }, found.has(text) ? 0 : 250);
  }

  document.addEventListener('focusin', ({ target }) => { if (isBox(target)) use(target); });
  document.addEventListener('focusout', ({ target }) => { if (target === box) close(); });
  document.addEventListener('input', ({ target }) => {
    if (!isBox(target)) return;
    use(target);
    suggest();
  });
  // Runs before Letterboxd's own keys, but only takes the ones that move through the suggestions.
  document.addEventListener('keydown', (event) => {
    if (!on || !box || event.target !== box || event.isComposing) return;
    const rows = list.children.length;
    if (list.hidden) {
      if (event.key === 'ArrowDown' && typed().length > 1) suggest();
      if (event.key === 'Enter') clearTimeout(timer);
      return;
    }
    if (event.key === 'ArrowDown') move(active + 1 < rows ? active + 1 : -1);
    else if (event.key === 'ArrowUp') move(active < 0 ? rows - 1 : active - 1);
    else if (event.key === 'Escape') close();
    else if (event.key === 'Enter' && active >= 0) list.children[active].click();
    else {
      if (event.key === 'Enter') close();
      return;
    }
    event.preventDefault();
    event.stopImmediatePropagation();
  }, true);
  addEventListener('scroll', place, { passive: true });
  addEventListener('resize', place);

  function apply({ searchSuggestions }) {
    on = searchSuggestions;
    if (!on) leave();
  }
  OddlatchFeatures.watch(apply);
  apply(await OddlatchFeatures.load());
  if (isBox(document.activeElement)) use(document.activeElement);
})().catch((error) => console.warn('Oddlatch could not add search suggestions:', error));
