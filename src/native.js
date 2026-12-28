// Hides the menus in Letterboxd's own filter row on lists and watchlists that you turned off in the settings.
// A menu that is in use always stays, so you can still see it and clear it.
(async () => {
  // [setting, name on the menu, how the address shows that it is in use]
  const MENUS = [
    ['listService', 'Service', /\/on\//],
    ['listGenre', 'Genre', /\/genre\//],
    ['listDecade', 'Decade', /\/(?:decade|year)\//],
  ];
  if (!/^\/[\w-]+\/(?:list\/[^/]+|watchlist)\//.test(location.pathname)) return;

  function readMenus() {
    const found = new Map();
    const others = [];
    for (const menu of document.querySelectorAll('.sorting-selects > .smenu-wrapper')) {
      if (menu.classList.contains('hide-toggle-menu')) found.set('listVisibility', menu);
      else if (/^\s*sort by/i.test(menu.textContent)) found.set('listSort', menu);
      else others.push(menu);
    }
    const nameOf = (menu) => menu.querySelector('label')?.textContent.trim();
    // A menu in use shows what you chose instead of its name, so then its place tells which one it is.
    others.forEach((menu, place) => {
      const known = MENUS.find(([, name]) => name === nameOf(menu)) ?? (others.length === MENUS.length ? MENUS[place] : null);
      if (known) found.set(known[0], menu);
    });
    return found;
  }

  function apply(features) {
    for (const [id, menu] of readMenus()) {
      const used = id === 'listSort' ? /\/by\//.test(location.pathname)
        : MENUS.find(([setting]) => setting === id)?.[2].test(location.pathname);
      menu.classList.toggle('oddlatch-off', !features[id] && !used);
    }
  }
  OddlatchFeatures.watch(apply);
  apply(await OddlatchFeatures.load());
})().catch((error) => console.warn('Oddlatch could not hide those filters:', error));
