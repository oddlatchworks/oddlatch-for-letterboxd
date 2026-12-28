// Runs while a list is still loading. When the Runtime filter has gathered films for this page,
// they go in here, before Letterboxd's own scripts turn the films on the page into posters.
// Until they are ready, a message covers the unfiltered films.
var OddlatchBusy = (() => {
  let box = null;

  // This can run before the page has anything in it.
  function attach() {
    const root = document.documentElement;
    if (root) {
      root.append(box);
      root.classList.add('oddlatch-busy');
      return;
    }
    new MutationObserver((changes, watcher) => {
      watcher.disconnect();
      if (box) attach();
    }).observe(document, { childList: true });
  }

  function show(text = '') {
    if (!box) {
      box = document.createElement('div');
      box.className = 'oddlatch-wait';
      box.setAttribute('role', 'status');
      const dots = document.createElement('i');
      dots.append(document.createElement('u'));
      const title = document.createElement('b');
      title.textContent = 'Applying filter…';
      box.append(dots, title, document.createElement('span'));
      attach();
    }
    box.lastChild.textContent = text;
  }
  function hide() {
    box?.remove();
    box = null;
    document.documentElement?.classList.remove('oddlatch-busy');
  }
  // Going back can bring up this page the way it was left, with the message still on it.
  addEventListener('pageshow', (event) => { if (event.persisted && box) location.reload(); });
  return { show, hide };
})();

(() => {
  const FILM = '[data-item-slug][data-item-link][data-item-name]';
  let range;
  let view;
  try {
    range = JSON.parse(sessionStorage.getItem('oddlatch-runtime'));
    view = JSON.parse(sessionStorage.getItem('oddlatch-runtime-view'));
  } catch { /* Then there is nothing to show. */ }
  if (range && location.pathname.startsWith(range.list)) OddlatchBusy.show();
  const number = Number(location.hash.match(/^#oddlatch-(\d+)$/)?.[1] ?? 1);
  if (!range || view?.path !== location.pathname || view.range !== range.range.join('-')) return;
  if (!location.pathname.startsWith(range.list) || !(Date.now() - view.at < 30 * 60e3)) return;
  const tiles = view.tiles?.[number];
  if (!tiles?.length) return;
  OddlatchBusy.hide(); // These films are the right ones already.

  const boxOf = (film) => film.closest('li, article') ?? film;
  // True once the page has moved on to something after this element.
  function isClosed(element) {
    for (let part = element; part && part !== document.body; part = part.parentElement) {
      if (part.nextElementSibling) return true;
    }
    return document.readyState !== 'loading';
  }
  function swap() {
    const film = [...document.querySelectorAll(FILM)].find((entry) => !entry.closest('aside, .sidebar, header'));
    const grid = film && boxOf(film).parentElement;
    if (!grid || !isClosed(grid)) return false;
    const page = new DOMParser().parseFromString(tiles.join(''), 'text/html');
    grid.replaceChildren(...[...page.body.children].map((tile) => document.importNode(tile, true)));
    globalThis.OddlatchSwapped = number;
    return true;
  }
  const watcher = new MutationObserver(() => { if (swap()) watcher.disconnect(); });
  watcher.observe(document, { childList: true, subtree: true });
  document.addEventListener('readystatechange', () => {
    if (!globalThis.OddlatchSwapped) swap();
    watcher.disconnect();
  }, { once: true });
})();
