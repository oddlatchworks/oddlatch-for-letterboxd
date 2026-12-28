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
    const choices = [];
    const show = (features) => {
      switches.forEach((row, id) => row.setAttribute('aria-checked', String(features[id])));
      for (const { id, choice, buttons } of choices) {
        buttons.parentElement.hidden = !features[id];
        if (buttons.localName === 'select') {
          buttons.value = features[choice.id];
          continue;
        }
        for (const button of buttons.children) {
          button.setAttribute('aria-pressed', String(button.dataset.value === features[choice.id]));
        }
      }
    };
    // The buttons under a switch that pick between styles. They only show while it is on.
    // Too many styles for buttons go in a menu.
    function addChoice({ id, name, choice }, row) {
      const save = (value) => OddlatchFeatures.set(choice.id, value)
        .catch((error) => console.warn('Oddlatch could not save that setting:', error));
      const place = (buttons) => {
        const box = make('div', 'oddlatch-setting-choice');
        box.append(buttons);
        row.after(box);
        choices.push({ id, choice, buttons });
      };
      if (choice.options.length > 5) {
        const menu = make('select', 'oddlatch-setting-menu');
        menu.setAttribute('aria-label', `${name} options`);
        menu.append(...choice.options.map(([value, text]) => new Option(text, value)));
        menu.addEventListener('change', () => save(menu.value));
        place(menu);
        return;
      }
      const buttons = make('span', 'oddlatch-setting-options');
      buttons.setAttribute('role', 'group');
      buttons.setAttribute('aria-label', `${name} options`);
      for (const [value, text] of choice.options) {
        const button = make('button', '', text);
        button.type = 'button';
        button.dataset.value = value;
        button.addEventListener('click', () => save(value));
        buttons.append(button);
      }
      place(buttons);
    }
    const byName = (a, b) => a.localeCompare(b, 'en');

    for (const group of [...new Set(OddlatchFeatures.LIST.map((feature) => feature.group))].sort(byName)) {
      list.append(make('h3', 'oddlatch-settings-group', group));
      const features = OddlatchFeatures.LIST
        .filter((feature) => feature.group === group)
        .sort((a, b) => byName(a.name, b.name));
      for (const feature of features) {
        const { id, name, about } = feature;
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
        if (feature.choice) addChoice(feature, row);
      }
    }
    show(await OddlatchFeatures.load());
    OddlatchFeatures.watch(show);
    return list;
  }

  return { build, make };
})();
