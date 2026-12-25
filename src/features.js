// Every feature that can be turned on or off. The settings sort these by name,
// so new ones can be added in any order. A feature is on unless you turned it off.
var OddlatchFeatures = (() => {
  const LIST = [
    { id: 'hoverLabel', group: 'Actor pages', name: 'Hover label',
      about: 'Point at a poster to see who the actor plays, colored by how the film is counted.' },
    { id: 'roleFilter', group: 'Actor pages', name: 'Role filter',
      about: 'Show, fade or hide films where the actor appears as themselves, as a narrator or in archive footage.' },
    { id: 'completion', group: 'Actor pages', name: 'True completion',
      about: 'See how many of an actor\'s performances you have watched. Needs you to be signed in.' },
    { id: 'posterButtons', group: 'Actor pages', name: 'Poster buttons',
      about: 'Hover over a poster to count a film as a performance or take it out. Changes you already made still count when this is off.' },
    { id: 'menu', group: 'Header', name: 'Oddlatch icon',
      about: 'Show the Oddlatch icon at the top of Letterboxd. When it is off, open these settings with the Oddlatch button in the browser toolbar.' },
  ];

  const api = globalThis.browser ?? globalThis.chrome;

  const read = (features = {}) => Object.fromEntries(LIST.map(({ id }) => [id, features[id] !== false]));

  async function load() {
    return read((await api.storage.local.get('features')).features);
  }

  // Saves run one after another, so quick clicks can't overwrite each other.
  let queue = Promise.resolve();
  function set(id, on) {
    const save = async () => {
      const { features = {} } = await api.storage.local.get('features');
      await api.storage.local.set({ features: { ...features, [id]: on } });
    };
    queue = queue.then(save, save);
    return queue;
  }

  // Calls back with every feature's state when one changes, in any open tab.
  function watch(callback) {
    api.storage.onChanged.addListener((changes, area) => {
      if (area === 'local' && changes.features) callback(read(changes.features.newValue));
    });
  }

  return { LIST, load, set, watch };
})();
