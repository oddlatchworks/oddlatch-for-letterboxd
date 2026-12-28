// "Runtime left" for directors, writers and the rest of the crew. Actor pages have it in the Roles card.
(async () => {
  const [, role, name] = location.pathname.split('/');
  if (role === 'actor' || !document.querySelector('.actions-panel[data-component-class="ContributorSidebar"]')) return;
  const panel = document.querySelector('.progress-panel'); // Missing when you are signed out.
  const findFilms = () => [...document.querySelectorAll('li [data-item-slug]')]
    .filter((film) => !film.closest('aside, .sidebar, header'));
  const grid = findFilms()[0]?.closest('li').parentElement;
  if (!panel || !grid) return;

  const { make } = OddlatchSettings;
  const card = make('section', 'oddlatch-crew');
  card.setAttribute('aria-label', 'Runtime left');
  card.hidden = true;
  let features = await OddlatchFeatures.load();
  let tracker = null;
  let tracking = false;
  const left = await OddlatchLeft.create({
    person: `${role}/${name}`,
    unseenOf: () => (tracker ? OddlatchLeft.unseen(findFilms(), tracker) : []),
    settle: () => OddlatchLeft.settle(findFilms(), tracker),
    onDraw: () => { card.hidden = left.element.hidden; },
  });
  card.append(make('h3', 'oddlatch-crew-title', 'Runtime'), left.element);
  panel.after(card);

  const draw = () => left.show(features.runtimeLeft && tracker ? 'all' : null);
  const start = (state) => {
    features = state;
    draw();
    if (!features.runtimeLeft || tracking) return;
    tracking = true;
    OddlatchWatched.track({ api: globalThis.browser ?? globalThis.chrome, role, actor: name, grid, onChange: draw })
      .then((result) => { tracker = result; draw(); })
      .catch((error) => console.warn('Oddlatch could not count watched films:', error));
  };
  OddlatchFeatures.watch(start);
  start(features);
})().catch((error) => console.warn('Oddlatch could not add runtime left:', error));
