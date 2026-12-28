// Lists that ship with Oddlatch and are renewed regularly from its GitHub project.
var OddlatchList = (() => {
  const api = globalThis.browser ?? globalThis.chrome;
  const LONGEST = 31 * 24 * 60 * 60 * 1000;

  // `use` is called whenever a newer list than the built-in one is there.
  // The background script downloads it, because it can do so without involving Letterboxd's page.
  async function start(name, use) {
    api.storage.onChanged.addListener((changes, area) => {
      if (area === 'local' && changes[name]) use(changes[name].newValue?.list);
    });
    const { [name]: saved } = await api.storage.local.get(name);
    use(saved?.list);
    const wait = (saved?.next ?? 0) - Date.now();
    const due = wait <= 0 || wait > LONGEST; // A longer wait means the computer's clock was wrong.
    if (due && (await OddlatchFeatures.load())[name]) await api.runtime.sendMessage({ update: name });
  }

  // `name` is both the feature and the list. Returns a function that gives the latest list.
  return function open(name, builtIn) {
    let list = builtIn;
    start(name, (latest = builtIn) => {
      if (latest === list) return;
      list = latest;
      OddlatchMarks.refresh();
    }).catch((error) => console.warn(`Oddlatch could not check for a newer ${name} list:`, error));
    return () => list;
  };
})();
