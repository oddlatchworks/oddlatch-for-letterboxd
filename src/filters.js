// "Filter this list": a card in the right column of lists and watchlists. Letterboxd already
// understands these filters in a list's address, so this only builds the address and opens it.
(() => {
  const PANEL = 'aside .actions-panel, .sidebar .actions-panel';
  const MONTH = 30 * 864e5;
  // `words` is what the address calls it. `source` is Letterboxd's own page listing every choice,
  // and `list` has the choices when there is no such page. A choice is written "country/iceland".
  const FILTERS = [
    { words: ['country'], name: 'Country', prompt: 'Type a country', source: '/countries/', least: 50 },
    { words: ['language'], name: 'Language', prompt: 'Type a language', source: '/countries/', least: 50 },
    { words: ['theme', 'mini-theme'], name: 'Theme', prompt: 'Type a theme', list: OddlatchThemes,
      headings: { theme: 'Themes', 'mini-theme': 'Mini-themes' } },
  ];
  const api = globalThis.browser ?? globalThis.chrome;
  const { make } = OddlatchSettings;

  // The list itself, and the filters after it. A watchlist works the same way as a list.
  const LIST = /^(\/[\w-]+\/(?:list\/[^/]+|watchlist)\/(?:detail\/)?)(.*)$/;
  const isWatchlist = /^\/[\w-]+\/watchlist\//.test(location.pathname);

  // Splits the address in two. Null when this isn't a list.
  function readAddress() {
    const [, base, rest] = location.pathname.match(LIST) ?? [];
    if (!base || /^(?:comments|edit|export|likes|share|stats)\//.test(rest)) return null;
    return { base, rest: rest.replace(/(?:^|(?<=\/))page\/\d+\/$/, '') };
  }
  const partOf = ({ words }) => new RegExp(`(^|/)((?:${words.join('|')})/[^/]+)/`);
  const chosen = ({ rest }, filter) => rest.match(partOf(filter))?.[2] ?? null;
  // The same list with this filter changed, or taken off. Every other filter stays.
  function addressOf({ base, rest }, filter, choice) {
    return `${base}${choice ? `${choice}/` : ''}${rest.replace(partOf(filter), '$1')}`;
  }

  const fromSlug = (slug) => slug.split('-').map((part) => part[0].toUpperCase() + part.slice(1)).join(' ');
  // Letterboxd names the filter above the films.
  function nameOf({ list }, choice) {
    const known = list?.find(([value]) => value === choice)?.[1];
    if (known) return known;
    const link = document.querySelector(`main a[href$="/films/${choice}/"]`);
    return link?.textContent.trim() || fromSlug(choice.split('/')[1]);
  }

  // Countries and languages share a page, so it is only loaded once.
  const pages = new Map();
  function loadSource(source) {
    if (!pages.has(source)) {
      const page = OddlatchWatched.loadText(source);
      pages.set(source, page);
      page.catch(() => pages.delete(source));
    }
    return pages.get(source);
  }

  // Reads every choice from Letterboxd's own page: [choice, name], by name.
  async function download({ words: [word], source, least }) {
    const text = await loadSource(source);
    const page = new DOMParser().parseFromString(text, 'text/html');
    const names = new Map();
    const address = new RegExp(`/films/${word}/([a-z0-9-]+)/`);
    for (const link of page.querySelectorAll(`a[href*="/films/${word}/"]`)) {
      const slug = link.getAttribute('href').match(address)?.[1];
      // Some links also show how many films there are.
      const name = link.textContent.replace(/\s+/g, ' ').replace(/[\s(]*\d[\d,.]*\s*(?:films?)?\)?\s*$/i, '').trim();
      if (slug && !names.get(slug)) names.set(slug, name);
    }
    // The page may also keep them in its map's data.
    for (const [, slug] of text.replaceAll('\\/', '/').matchAll(new RegExp(address, 'g'))) {
      if (!names.has(slug)) names.set(slug, '');
    }
    if (names.size < least) throw new Error(`Only ${names.size} choices at ${source}`);
    return [...names].map(([slug, name]) => [`${word}/${slug}`, name || fromSlug(slug)]).sort((a, b) => a[1].localeCompare(b[1], 'en'));
  }

  const loading = new Map();
  let queue = Promise.resolve(); // Saves run one after another, so two lists can't overwrite each other.
  async function choices(filter) {
    if (filter.list) return filter.list;
    const [word] = filter.words;
    if (!loading.has(word)) {
      loading.set(word, (async () => {
        const { choices: saved = {} } = await api.storage.local.get('choices');
        const known = saved[word];
        const age = Date.now() - known?.at;
        if (age >= 0 && age < MONTH && known.list[0]?.[0].includes('/')) return known.list;
        const list = await download(filter);
        queue = queue.then(async () => {
          const { choices: latest = {} } = await api.storage.local.get('choices');
          await api.storage.local.set({ choices: { ...latest, [word]: { at: Date.now(), list } } });
        }).catch((error) => console.warn('Oddlatch could not save that list:', error));
        return list;
      })().catch((error) => {
        loading.delete(word); // Opening the menu again tries again.
        throw error;
      }));
    }
    return loading.get(word);
  }

  // "cote" finds "Côte d'Ivoire".
  const plain = (text) => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

  // One row of the card: its name, what is chosen, a way to clear it, and an empty menu under it.
  function frame({ id, name, value, clear }) {
    const box = make('div', 'oddlatch-filter');
    const head = make('div', 'oddlatch-filter-head');
    const toggle = make('button', 'oddlatch-filter-toggle');
    toggle.type = 'button';
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-controls', `oddlatch-filter-${id}`);
    toggle.append(make('span', '', name), ' ', make('strong', '', value ?? 'Any'));
    head.append(toggle);
    if (value) {
      box.classList.add('-on');
      toggle.title = value;
      const link = make('a', 'oddlatch-filter-clear', '×');
      link.href = clear.href;
      link.title = clear.title;
      link.setAttribute('aria-label', clear.title);
      head.append(link);
    }
    const menu = make('div', 'oddlatch-filter-menu');
    menu.id = `oddlatch-filter-${id}`;
    menu.hidden = true;
    box.append(head, menu);
    const open = (yes) => {
      menu.hidden = !yes;
      toggle.setAttribute('aria-expanded', String(yes));
      if (!yes) return;
      // One menu at a time, so the card stays short.
      box.parentElement.querySelectorAll('.oddlatch-filter-toggle[aria-expanded="true"]').forEach((other) => {
        if (other !== toggle) other.click();
      });
      menu.dispatchEvent(new Event('oddlatch-open'));
    };
    toggle.addEventListener('click', () => open(menu.hidden));
    menu.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape') return;
      open(false);
      toggle.focus();
    });
    return { box, menu, open, toggle };
  }

  function buildFilter(address, filter) {
    const { words: [word], name, prompt, headings } = filter;
    const now = chosen(address, filter);
    const { box, menu, open, toggle } = frame({
      id: word,
      name,
      value: now && nameOf(filter, now),
      clear: now && { href: addressOf(address, filter, null), title: `Show any ${name.toLowerCase()}` },
    });
    // The page may not name the filter, but a list saved by the menu does: "USA" instead of "Usa".
    if (now && !filter.list) {
      api.storage.local.get('choices').then(({ choices: saved = {} }) => {
        const known = saved[word]?.list?.find(([value]) => value === now)?.[1];
        if (known) [toggle.querySelector('strong').textContent, toggle.title] = [known, known];
      }).catch((error) => console.warn('Oddlatch could not read the filter names:', error));
    }
    const input = make('input', 'oddlatch-filter-input');
    input.type = 'text';
    input.placeholder = prompt;
    const rows = make('div', 'oddlatch-filter-rows');
    rows.id = `${menu.id}-rows`;
    rows.tabIndex = -1;
    rows.setAttribute('role', 'listbox');
    rows.setAttribute('aria-label', name);
    const about = { role: 'combobox', autocomplete: 'off', 'aria-label': prompt, 'aria-autocomplete': 'list', 'aria-controls': rows.id, 'aria-expanded': 'true' };
    for (const [key, value] of Object.entries(about)) input.setAttribute(key, value);
    const note = make('p', 'oddlatch-filter-note');
    note.setAttribute('role', 'status');
    menu.append(input, rows, note);

    let all = [];
    let active = -1;
    let options = [];
    function highlight(index) {
      options[active]?.classList.remove('-active');
      active = index;
      const row = options[index];
      if (!row) return input.removeAttribute('aria-activedescendant');
      row.classList.add('-active');
      input.setAttribute('aria-activedescendant', row.id);
      // Scrolls the menu only, never the page.
      if (row.offsetTop < rows.scrollTop) rows.scrollTop = index ? row.offsetTop : 0;
      const end = row.offsetTop + row.offsetHeight - rows.clientHeight;
      if (end > rows.scrollTop) rows.scrollTop = end;
    }
    function show() {
      const typed = plain(input.value.trim());
      const starts = all.filter(([, label]) => plain(label).startsWith(typed));
      const others = all.filter(([, label]) => !plain(label).startsWith(typed) && plain(label).includes(typed));
      let found = [...starts, ...others];
      if (headings) found = filter.words.flatMap((kind) => found.filter(([value]) => value.startsWith(`${kind}/`)));
      options = found.map(([value, label], index) => {
        const row = make('a', '', label);
        row.id = `${rows.id}-${index}`;
        row.href = addressOf(address, filter, value);
        row.tabIndex = -1;
        row.setAttribute('role', 'option');
        row.setAttribute('aria-selected', String(value === now));
        return row;
      });
      rows.replaceChildren(...options.flatMap((row, index) => {
        const kind = found[index][0].split('/')[0];
        if (!headings || found[index - 1]?.[0].startsWith(`${kind}/`)) return [row];
        const heading = make('div', 'oddlatch-filter-heading', headings[kind]);
        heading.setAttribute('role', 'presentation');
        return [heading, row];
      }));
      rows.hidden = !options.length;
      note.textContent = rows.hidden ? 'No match' : '';
      rows.scrollTop = 0;
      active = -1;
      highlight(typed && !rows.hidden ? 0 : -1);
    }
    menu.addEventListener('oddlatch-open', async () => {
      input.value = '';
      rows.hidden = true;
      note.textContent = 'Loading…';
      input.focus({ preventScroll: true });
      try {
        all = await choices(filter);
        show();
      } catch (error) {
        console.warn(`Oddlatch could not load the ${word} list:`, error);
        note.textContent = 'The list didn’t load. Close this and open it again to retry.';
      }
    });
    input.addEventListener('input', () => { if (all.length) show(); });
    input.addEventListener('keydown', (event) => {
      event.stopPropagation(); // Letterboxd has shortcuts on some keys.
      const last = options.length - 1;
      if (event.key === 'ArrowDown') highlight(active < last ? active + 1 : 0);
      else if (event.key === 'ArrowUp') highlight(active > 0 ? active - 1 : last);
      else if (event.key === 'Enter') options[active]?.click();
      else if (event.key === 'Escape') {
        open(false);
        toggle.focus();
      } else return;
      event.preventDefault();
    });
    return box;
  }

  // Letterboxd's own menus should keep these filters. If a link in one leaves them out, put them back.
  function keepFilters(address) {
    document.addEventListener('click', (event) => {
      const link = event.target.closest?.('.smenu-menu a[href], .sorting-selects a[href]');
      if (!link || link.origin !== location.origin) return;
      const list = address.base.replace(/detail\/$/, '');
      if (!link.pathname.startsWith(list)) return;
      const missing = FILTERS.filter((filter) => chosen(address, filter) && !partOf(filter).test(link.pathname.slice(list.length)));
      if (!missing.length) return;
      const [, base, rest] = link.pathname.match(LIST);
      link.pathname = `${base}${missing.map((filter) => `${chosen(address, filter)}/`).join('')}${rest}`;
    }, true);
  }

  (async () => {
    const address = readAddress();
    const panel = document.querySelector(PANEL);
    if (!address || !panel) {
      OddlatchBusy.hide();
      return;
    }
    const title = `Filter this ${isWatchlist ? 'watchlist' : 'list'}`;
    let card = null;
    keepFilters(address);
    const apply = ({ listFilters }) => {
      if (!listFilters) {
        card?.remove();
        card = null;
        OddlatchRuntime.stop();
      } else if (!card) {
        card = make('section', 'oddlatch-card oddlatch-filters');
        card.setAttribute('aria-label', title);
        const runtime = OddlatchRuntime.build(address, frame);
        // Keep these in alphabetical order.
        card.append(make('h3', 'oddlatch-title', title),
          ...['Country', 'Language', 'Runtime', 'Theme'].map((name) => {
            const filter = FILTERS.find((entry) => entry.name === name);
            return filter ? buildFilter(address, filter) : runtime.box;
          }));
        (document.querySelector('.oddlatch-picker') ?? panel).after(card);
        if (runtime.start) runtime.start();
        else OddlatchBusy.hide();
      }
    };
    OddlatchFeatures.watch(apply);
    apply(await OddlatchFeatures.load());
  })().catch((error) => {
    OddlatchBusy.hide();
    console.warn('Oddlatch could not add the list filters:', error);
  });
})();
