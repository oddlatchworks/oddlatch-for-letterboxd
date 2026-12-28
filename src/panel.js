// Adds the Oddlatch icon to Letterboxd's header and the settings panel it opens.
(async () => {
  const api = globalThis.browser ?? globalThis.chrome;
  const { make } = OddlatchSettings;
  const PROJECT = 'https://github.com/oddlatchworks/oddlatch-for-letterboxd';
  // Lookups that Oddlatch can do again. Settings and films you sorted are not in here.
  const CACHED = ['awards', 'choices', 'collections', 'criterion', 'genres', 'lengths', 'roles', 'runtimes', 'wanted', 'watched'];
  // The Oddlatch mark in Letterboxd's colors: a disc in three bands. The middle one is the bolt.
  const BANDS = [
    ['#ff8000', 'M1.39 8.1A10 10 0 0 1 19.81 8.1Z'],
    ['#00e054', 'M1.03 9.1H20.17A10 10 0 0 1 20.17 14.9H1.03A10 10 0 0 1 1.03 9.1Z', 'oddlatch-bolt'],
    ['#40bcf4', 'M1.39 15.9A10 10 0 0 0 19.81 15.9Z'],
  ];

  if (document.querySelector('.oddlatch-panel')) return;

  function icon() {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'oddlatch-icon');
    svg.setAttribute('viewBox', '0 -.5 25 25');
    svg.setAttribute('aria-hidden', 'true');
    for (const [color, shape, name] of BANDS) {
      const band = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      band.setAttribute('fill', color);
      band.setAttribute('d', shape);
      if (name) band.setAttribute('class', name);
      svg.append(band);
    }
    return svg;
  }

  function button(className, label, onClick) {
    const element = make('button', className, label);
    element.type = 'button';
    element.addEventListener('click', onClick);
    return element;
  }

  function link(label, href) {
    const element = make('a', 'oddlatch-panel-action', label);
    element.href = href;
    element.target = '_blank';
    element.rel = 'noopener';
    return element;
  }

  const panel = make('section', 'oddlatch-panel');
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-label', 'Oddlatch settings');
  panel.tabIndex = -1;

  const title = make('h2', 'oddlatch-panel-title');
  title.append(icon(), 'Oddlatch');
  const close = button('oddlatch-panel-close', '×', () => setOpen(false));
  close.setAttribute('aria-label', 'Close settings');
  const top = make('div', 'oddlatch-panel-top');
  top.append(title, close);

  const clear = button('oddlatch-panel-action', 'Clear cached data', async () => {
    await api.storage.local.remove(CACHED);
    clear.textContent = 'Cached data cleared';
    setTimeout(() => { clear.textContent = 'Clear cached data'; }, 2500);
  });
  clear.title = 'Your settings and the films you sorted are kept';
  const actions = make('div', 'oddlatch-panel-actions');
  // Keep these in alphabetical order.
  actions.append(clear, link('Contribute (GitHub)', PROJECT), link('Report bug / Suggest feature', `${PROJECT}/issues`));

  const version = make('p', 'oddlatch-panel-version', `Version ${api.runtime.getManifest().version}`);
  panel.append(top, await OddlatchSettings.build(), actions, version);
  document.body.append(panel);

  // The header icon, lined up using the classes that Letterboxd's own plain links share.
  function buildHeaderItem() {
    const links = ['films', 'lists', 'members', 'journal']
      .map((name) => document.querySelector(`header li > a[href="/${name}/"]`))
      .filter(Boolean);
    if (!links.length) return null;
    const items = links.map((element) => element.parentElement);
    const shared = (elements) => (elements.length < 2 ? [] : [...elements[0].classList]
      .filter((name) => elements.every((element) => element.classList.contains(name))));
    const item = make('li', 'oddlatch-header');
    item.classList.add(...shared(items));
    const toggle = make('a', 'oddlatch-header-toggle');
    toggle.classList.add(...shared(links));
    toggle.href = '#';
    toggle.title = 'Oddlatch settings';
    toggle.setAttribute('role', 'button');
    toggle.setAttribute('aria-label', 'Oddlatch settings');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.append(icon());
    toggle.addEventListener('click', (event) => {
      event.preventDefault();
      setOpen(!isOpen());
    });
    toggle.addEventListener('keydown', (event) => {
      if (event.key !== ' ') return;
      event.preventDefault();
      toggle.click();
    });
    item.append(toggle);
    items.at(-1).after(item);
    return item;
  }
  const header = buildHeaderItem();

  const isOpen = () => panel.classList.contains('oddlatch-open');
  function setOpen(open) {
    if (open === isOpen()) return;
    const hadFocus = panel.contains(document.activeElement);
    panel.classList.toggle('oddlatch-open', open);
    const toggle = header?.firstChild;
    toggle?.setAttribute('aria-expanded', String(open));
    if (open) panel.focus({ preventScroll: true });
    else if (hadFocus) toggle?.focus({ preventScroll: true });
  }

  // The panel stays open while you use the page, so you can watch your changes happen.
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setOpen(false);
  });
  api.runtime.onMessage.addListener((message, sender, reply) => {
    if (message !== 'toggle-settings') return;
    setOpen(!isOpen());
    reply(true);
  });

  const showIcon = ({ menu }) => { if (header) header.hidden = !menu; };
  OddlatchFeatures.watch(showIcon);

  // The open search bar pushes the menu left, so the icon steps aside to keep it off the logo.
  const SEARCH = '#search-q, header input[name="q"], header input[type="search"]';
  const isShown = (box) => box.checkVisibility({ opacityProperty: true, visibilityProperty: true })
    && box.getBoundingClientRect().width > 1;
  const makeRoom = (away) => header?.classList.toggle('oddlatch-header-away', away);
  const box = document.querySelector(SEARCH);
  // When the bar opens from a button, it can stay open after you click elsewhere.
  const opens = Boolean(box) && !isShown(box);
  const searching = () => {
    const focused = document.activeElement;
    return Boolean(focused?.matches?.(SEARCH)) || (opens && box.isConnected && isShown(box));
  };
  document.addEventListener('focusin', () => makeRoom(searching()));
  for (const type of ['focusout', 'click', 'transitionend']) {
    document.addEventListener(type, () => setTimeout(() => makeRoom(searching())));
  }
  showIcon(await OddlatchFeatures.load());
})().catch((error) => console.warn('Oddlatch could not add its settings:', error));
