// Adds Letterboxd's official lists to the Rating menu on the Films page,
// and to a card on each official list so you can go from one to the next.
(async () => {
  const PATH = '/official/list/';
  // [label, list]. Letterboxd already has the first two in its menu.
  const NATIVE = [
    ['Top 500 Narrative Features', 'letterboxds-top-500-films'],
    ['Top 250 Documentaries', 'top-250-documentary-films'],
  ];
  const TOP = [
    ['Top 250 by Fans', 'top-250-films-with-the-most-fans'],
    ['Top 250 by Heart Rate', 'top-250-films-by-heart-rate'],
  ];
  // Groups open in place. Keep them and their lists in alphabetical order, with decades newest first.
  const GROUPS = [
    ['Top by Decade', [
      ['2020s', 'top-250-films-of-the-2020s'],
      ['2010s', 'top-250-films-of-the-2010s'],
      ['2000s', 'top-250-films-of-the-2000s'],
      ['1990s', 'top-250-films-of-the-1990s'],
      ['1980s', 'top-250-films-of-the-1980s'],
      ['1970s', 'top-250-films-of-the-1970s'],
      ['1960s', 'top-250-films-of-the-1960s'],
      ['1950s', 'top-250-films-of-the-1950s'],
      ['1940s', 'top-250-films-of-the-1940s'],
      ['1930s', 'top-250-films-of-the-1930s'],
      ['1920s', 'top-100-films-of-the-1920s'],
      ['1910s', 'top-50-films-of-the-1910s'],
    ]],
    ['Top by Director', [
      ['Black Directors', 'top-250-films-by-black-directors'],
      ['Queer Directors', 'top-250-films-by-queer-directors'],
      ['Trans Directors', 'top-100-films-by-trans-directors'],
      ['Women Directors', 'top-250-films-by-women-directors'],
    ]],
    ['Top by Format', [
      ['Comedy Specials', 'top-100-comedy-specials'],
      ['Concert Films', 'top-100-concert-films'],
      ['Miniseries', 'top-250-miniseries'],
      ['Short Films', 'top-250-short-films'],
    ]],
    ['Top by Genre', [
      ['Action', 'top-250-action-films'],
      ['Animation', 'top-250-animated-films'],
      ['Biography', 'top-250-biographical-films'],
      ['Crime', 'top-250-crime-films'],
      ['Fantasy (Live Action)', 'top-100-live-action-fantasy-films'],
      ['Film Noir', 'top-100-film-noir-films'],
      ['Horror', 'top-250-horror-films'],
      ['Musical', 'top-250-musical-films'],
      ['Mystery', 'top-250-mystery-films'],
      ['Romantic Comedy', 'top-250-romantic-comedy-films'],
      ['Science Fiction', 'top-250-science-fiction-films'],
      ['Sports', 'top-100-sports-films'],
      ['War', 'top-250-war-films'],
      ['Western', 'top-100-western-films'],
    ]],
  ];
  const MORE = ['More Lists…', '/lists/featured/'];
  const address = (slug) => `${PATH}${slug}/`;
  const { make } = OddlatchSettings;

  function link(className, label, href) {
    const element = make('a', className, label);
    element.href = href;
    return element;
  }

  // Turns a link into a heading that shows and hides its rows.
  function makeToggle(toggle, rows, open, onChange) {
    const show = (value) => {
      toggle.setAttribute('aria-expanded', String(value));
      for (const row of rows) row.hidden = !value;
    };
    toggle.setAttribute('role', 'button');
    show(open);
    toggle.addEventListener('click', (event) => {
      event.preventDefault();
      event.stopPropagation(); // Letterboxd closes its menu on clicks.
      show(toggle.getAttribute('aria-expanded') !== 'true');
      onChange?.();
    });
    toggle.addEventListener('keydown', (event) => {
      if (event.key !== ' ') return;
      event.preventDefault();
      toggle.click();
    });
  }

  // Uses Letterboxd's own class for menu items, so they look and react like the rest.
  function item(label, href) {
    const row = make('li', 'oddlatch-browse');
    row.append(link('item', label, href));
    return row;
  }

  // Long menus scroll instead of running off the bottom of the window.
  function fit(menu) {
    menu.style.maxHeight = '';
    menu.style.overflowY = '';
    const room = Math.max(200, innerHeight - menu.getBoundingClientRect().top - 12);
    if (menu.offsetHeight <= room) return;
    menu.style.maxHeight = `${room}px`;
    menu.style.overflowY = 'auto';
  }

  function group([label, lists], menu) {
    const head = item(label, '#');
    head.classList.add('oddlatch-browse-group');
    const rows = lists.map(([name, slug]) => {
      const row = item(name, address(slug));
      row.classList.add('oddlatch-browse-sub');
      return row;
    });
    makeToggle(head.firstChild, rows, false, () => {
      const { scrollTop } = menu;
      fit(menu);
      menu.scrollTop = scrollTop;
    });
    return [head, ...rows];
  }

  // The card on an official list. The group you are in starts open.
  function buildCard(current) {
    const entry = (className, label, slug) => {
      const element = link(className, label, address(slug));
      if (slug === current) element.setAttribute('aria-current', 'page');
      return element;
    };
    const card = make('nav', 'oddlatch-card oddlatch-lists');
    card.setAttribute('aria-label', 'Official lists');
    card.append(make('h3', 'oddlatch-title', 'Official lists'));
    card.append(...[...NATIVE, ...TOP].map(([label, slug]) => entry('', label, slug)));
    for (const [label, lists] of GROUPS) {
      const head = link('oddlatch-lists-group', label, '#');
      const rows = lists.map(([name, slug]) => entry('oddlatch-lists-sub', name, slug));
      makeToggle(head, rows, lists.some(([, slug]) => slug === current));
      card.append(head, ...rows);
    }
    card.append(link('', ...MORE));
    return card;
  }

  // Goes above "Tagged" in the right column, or at the end of it.
  function addCard() {
    const [, current, page] = location.pathname.match(/^\/official\/list\/([^/]+)\/(?:([^/]+)\/)?/) ?? [];
    if (!current || ['likes', 'stats'].includes(page) || document.querySelector('.oddlatch-lists')) return;
    const column = document.querySelector('main aside, .sidebar');
    if (!column) return;
    const tagged = [...column.children].find((part) => part.querySelector('a[href*="/tag/"]'));
    column.insertBefore(buildCard(current), tagged ?? null);
  }

  let on = false;
  function add() {
    if (!on) return;
    for (const menu of document.querySelectorAll('.browse-nav-smenu')) {
      if (menu.querySelector('.oddlatch-browse')) continue;
      const last = [...menu.querySelectorAll(`li > a[href*="${PATH}"]`)].at(-1)?.parentElement;
      if (!last) continue;
      last.after(
        ...TOP.map(([label, slug]) => item(label, address(slug))),
        ...GROUPS.flatMap((entry) => group(entry, menu)),
        item(...MORE),
      );
      menu.addEventListener('mouseenter', () => fit(menu), { once: true });
    }
  }

  function remove() {
    document.querySelector('.oddlatch-lists')?.remove();
    for (const row of document.querySelectorAll('.oddlatch-browse')) {
      const menu = row.parentElement;
      row.remove();
      menu.style.maxHeight = '';
      menu.style.overflowY = '';
    }
  }

  function apply({ ratingLists }) {
    on = ratingLists;
    if (on) {
      add();
      addCard();
    } else remove();
  }
  OddlatchFeatures.watch(apply);
  apply(await OddlatchFeatures.load());
  // Letterboxd can build this menu after the page has loaded.
  new MutationObserver(add).observe(document.body, { childList: true, subtree: true });
})().catch((error) => console.warn('Oddlatch could not add the official lists:', error));
