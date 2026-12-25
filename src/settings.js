// Builds the list of switches, used by the side panel and the settings page.
// Groups and features are always in alphabetical order.
var OddlatchSettings = (() => {
  function make(tag, className, text) {
    const element = document.createElement(tag);
    element.className = className;
    if (text) element.textContent = text;
    return element;
  }

  async function build() {
    const list = make('div', 'oddlatch-settings');
    const switches = new Map();
    const show = (features) => switches.forEach((row, id) => row.setAttribute('aria-checked', String(features[id])));
    const byName = (a, b) => a.localeCompare(b, 'en');

    for (const group of [...new Set(OddlatchFeatures.LIST.map((feature) => feature.group))].sort(byName)) {
      list.append(make('h3', 'oddlatch-settings-group', group));
      const features = OddlatchFeatures.LIST
        .filter((feature) => feature.group === group)
        .sort((a, b) => byName(a.name, b.name));
      for (const { id, name, about } of features) {
        const row = make('button', 'oddlatch-setting-row');
        row.type = 'button';
        row.setAttribute('role', 'switch');
        row.setAttribute('aria-label', name);
        row.setAttribute('aria-describedby', `oddlatch-about-${id}`);
        const detail = make('span', 'oddlatch-setting-about', about);
        detail.id = `oddlatch-about-${id}`;
        row.append(make('span', 'oddlatch-setting-name', name), detail, make('span', 'oddlatch-setting-switch'));
        row.addEventListener('click', () => {
          const on = row.getAttribute('aria-checked') !== 'true';
          row.setAttribute('aria-checked', String(on));
          OddlatchFeatures.set(id, on).catch((error) => {
            row.setAttribute('aria-checked', String(!on));
            console.warn('Oddlatch could not save that setting:', error);
          });
        });
        switches.set(id, row);
        list.append(row);
      }
    }
    show(await OddlatchFeatures.load());
    OddlatchFeatures.watch(show);
    return list;
  }

  return { build, make };
})();
