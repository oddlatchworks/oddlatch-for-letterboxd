// Adds "follows you" beside people on anyone's Following and Followers pages.
// Asks Letterboxd about everyone on the page at once, the same way its profile pages do.
(() => {
  const nameOf = (row) => row.querySelector('[data-username]')?.dataset.username
    ?? row.querySelector('a.name[href]')?.getAttribute('href').match(/^\/([\w-]+)\/$/)?.[1];

  function peopleOnPage() {
    return [...document.querySelectorAll('td.table-person .person-summary')]
      .map((summary) => ({ line: summary.querySelector('.metadata'), name: nameOf(summary.closest('tr')) }))
      .filter(({ line, name }) => line && name);
  }

  function makeLabel() {
    const label = document.createElement('span');
    label.className = 'oddlatch-follows';
    const text = document.createElement('span');
    text.textContent = 'follows you';
    label.append(', ', text);
    return label;
  }

  (async () => {
    const [, owner, kind] = location.pathname.toLowerCase().match(/^\/([\w-]+)\/(following|followers)\//) ?? [];
    const user = OddlatchWatched.username()?.toLowerCase();
    // Everyone on your own Followers page follows you, so there is nothing to add.
    if (!user || !owner || (owner === user && kind === 'followers')) return;
    const people = peopleOnPage().filter(({ name }) => name.toLowerCase() !== user);
    if (!people.length) return;

    let labels = null; // Made once, then added and removed with the switch.
    let on = false;
    const apply = async (features) => {
      on = features.followsYou;
      if (on && !labels) {
        labels = OddlatchWatched.ask('followers', people.map(({ name }) => name), 'usersFollowing').then((answer) => {
          const following = new Set([...answer].map((name) => name.toLowerCase()));
          return people.filter(({ name }) => following.has(name.toLowerCase()))
            .map(({ line }) => ({ line, label: makeLabel() }));
        });
      }
      try {
        for (const { line, label } of await labels ?? []) {
          // Right after the last link, since Letterboxd leaves a space at the end.
          if (on) (line.querySelector('a:last-of-type') ?? line.lastChild).after(label);
          else label.remove();
        }
      } catch (error) {
        labels = null;
        console.warn('Oddlatch could not check who follows you:', error);
      }
    };
    OddlatchFeatures.watch(apply);
    await apply(await OddlatchFeatures.load());
  })().catch((error) => console.warn('Oddlatch could not add "follows you":', error));
})();
