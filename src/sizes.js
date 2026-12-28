// "List size" on pages that show many lists: hides the ones with more or fewer films than you want.
// Your limits are kept, so they work on every page of lists until you clear them.
(async () => {
  const LISTS = 'article.list-summary';
  const COUNT = /^\s*(\d[\d,.]*)\s*films?\s*$/i;
  const api = globalThis.browser ?? globalThis.chrome;
  const { make } = OddlatchSettings;

  // Your own lists are never hidden.
  const [owner] = location.pathname.split('/').filter(Boolean);
  if (owner?.toLowerCase() === OddlatchWatched.username()?.toLowerCase()) return;

  // How many films a list has, or null if it doesn't say. A list can also be called "100 films".
  function sizeOf(list) {
    for (const part of list.querySelectorAll('*')) {
      if (part.children.length || part.closest('h1, h2, h3, h4, .posterlist, .body-text')) continue;
      const count = part.textContent.match(COUNT)?.[1];
      if (count) return Number(count.replace(/\D/g, ''));
    }
    return null;
  }

  // The row around a list, unless it holds other lists too.
  function rowOf(list) {
    const row = list.closest('.listitem, .search-result');
    return row && row.querySelectorAll(LISTS).length === 1 ? row : list;
  }

  let limits = { from: null, to: null };
  let on = false;
  let peek = false; // Shows the hidden lists on this page only.
  const card = make('section', 'oddlatch-card oddlatch-filters oddlatch-sizes');
  card.setAttribute('aria-label', 'List size');
  const field = (key, name) => {
    const label = make('label', '', name);
    const input = make('input', 'oddlatch-filter-input');
    input.type = 'text';
    input.inputMode = 'numeric';
    input.maxLength = 6;
    input.placeholder = 'Any';
    input.addEventListener('keydown', (event) => event.stopPropagation()); // Letterboxd has shortcuts on some keys.
    input.addEventListener('input', () => {
      input.value = input.value.replace(/\D/g, '');
      limits[key] = Number(input.value) || null;
      peek = false;
      apply();
      save();
    });
    label.append(input);
    return { label, input };
  };
  const to = field('to', 'At most');
  const from = field('from', 'At least');
  const fields = make('div', 'oddlatch-sizes-fields');
  fields.append(from.label, to.label, make('span', '', 'films'));
  const note = make('p', 'oddlatch-filter-note');
  note.setAttribute('role', 'status');
  const show = make('button', 'oddlatch-clear', 'Show them');
  show.type = 'button';
  show.addEventListener('click', () => {
    peek = !peek;
    apply();
  });
  card.append(make('h3', 'oddlatch-title', 'List size'), fields, note, show);

  let timer;
  function save() {
    clearTimeout(timer);
    timer = setTimeout(() => {
      api.storage.local.set({ listSize: limits })
        .catch((error) => console.warn('Oddlatch could not save the list size:', error));
    }, 300);
  }

  function apply() {
    const lists = [...document.querySelectorAll(LISTS)];
    let out = 0;
    for (const list of lists) {
      const size = sizeOf(list);
      const wrong = on && size !== null && ((limits.from && size < limits.from) || (limits.to && size > limits.to));
      if (wrong) out += 1;
      rowOf(list).classList.toggle('oddlatch-out', Boolean(wrong) && !peek);
    }
    const backwards = limits.from && limits.to && limits.from > limits.to;
    note.textContent = backwards ? 'At least is more than At most, so nothing fits.'
      : out ? `${out} of ${lists.length} lists on this page ${out === 1 ? 'doesn’t' : 'don’t'} fit.`
        : limits.from || limits.to ? 'Every list on this page fits.' : '';
    show.hidden = !out;
    show.textContent = peek ? 'Hide them' : 'Show them';
  }

  // Some pages give the lists the full width, which pushes the right column below them. This makes
  // room for it, as on Letterboxd's other pages. sizes.css has the widths.
  let column = null;
  function makeRoom(side) {
    const lists = document.querySelector(LISTS);
    column = [...side.parentElement.children].find((part) => part !== side && part.contains(lists));
    const below = column && side.getBoundingClientRect().top >= column.getBoundingClientRect().bottom - 1;
    if (below) column.classList.add('oddlatch-sizes-beside');
  }

  function place() {
    const first = document.querySelector(LISTS);
    if (!on || !first) {
      card.remove();
      column?.classList.remove('oddlatch-sizes-beside');
      return;
    }
    if (card.isConnected) return;
    const side = document.querySelector('aside.sidebar') ?? document.querySelector('.sidebar');
    if (side) {
      // Below Letterboxd's own panel, like Oddlatch's other cards.
      if (side.firstElementChild) side.firstElementChild.after(card);
      else side.append(card);
      makeRoom(side);
    } else rowOf(first).parentElement.before(card);
  }

  const fill = (saved) => {
    limits = { from: saved?.from || null, to: saved?.to || null };
    from.input.value = limits.from ?? '';
    to.input.value = limits.to ?? '';
  };
  const start = ({ listSize }) => {
    on = listSize;
    place();
    apply();
    page.disconnect();
    if (on) page.observe(document.querySelector('#content') ?? document.body, { childList: true, subtree: true });
  };
  // Another tab may change the limits. The box you are typing in is left alone.
  api.storage.onChanged.addListener((changes, area) => {
    if (area !== 'local' || !changes.listSize || card.contains(document.activeElement)) return;
    fill(changes.listSize.newValue);
    apply();
  });
  // Search results arrive after the page does, and can be replaced without a new page.
  let wait;
  const page = new MutationObserver((changes) => {
    if (changes.every(({ target }) => card.contains(target))) return;
    clearTimeout(wait);
    wait = setTimeout(() => {
      place();
      apply();
    }, 50);
  });
  fill((await api.storage.local.get('listSize')).listSize);
  OddlatchFeatures.watch(start);
  start(await OddlatchFeatures.load());
})().catch((error) => console.warn('Oddlatch could not add the list size filter:', error));
