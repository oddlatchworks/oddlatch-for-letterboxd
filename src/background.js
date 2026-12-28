// The toolbar button opens the settings panel on Letterboxd, or the settings page elsewhere.
const api = globalThis.browser ?? globalThis.chrome;
api.action.onClicked.addListener(async (tab) => {
  try {
    await api.tabs.sendMessage(tab.id, 'toggle-settings');
  } catch {
    await api.runtime.openOptionsPage();
  }
});

// Film pages ask for these when a week or a month has passed. Each download is the whole
// list, so GitHub never learns which film you opened.
const PROJECT = 'https://raw.githubusercontent.com/oddlatchworks/oddlatch-for-letterboxd/main/data/';
const DAY = 24 * 60 * 60 * 1000;
const LISTS = {
  awards: { file: 'awards.txt', lines: 3000, shape: /^(tt\d{6,10}( [a-z]+:\d{1,3}(,\d{1,3})*)+|[a-z]{3,12} [^<>`]{1,9000})$/, needs: /^razzies /m }, // A list without the Razzies is older than this version.
  criterion: { file: 'criterion.txt', lines: 1400, shape: /^[1-9]\d{0,4}\*? [a-z0-9-]{1,200}( \d{1,9})?$/ },
};
const updating = {};

// Awards are given out from January to June, so after that a check a month is enough.
function nextCheck(name, now = new Date()) {
  if (name !== 'awards' || now.getUTCMonth() < 6) return now.getTime() + 7 * DAY;
  return Math.min(now.getTime() + 30 * DAY, Date.UTC(now.getUTCFullYear() + 1, 0, 1));
}

async function update(name) {
  const { file, lines: least, shape, needs } = LISTS[name];
  const { [name]: saved = {} } = await api.storage.local.get(name);
  // Set first, so that a download that fails is tried again tomorrow and not on every page.
  await api.storage.local.set({ [name]: { ...saved, next: Date.now() + DAY } });
  const response = await fetch(PROJECT + file, {
    cache: 'no-cache', credentials: 'omit', referrerPolicy: 'no-referrer', signal: AbortSignal.timeout(20000),
  });
  if (!response.ok) throw new Error(`GitHub answered ${response.status}`);
  const list = (await response.text()).trim();
  const lines = list.split('\n');
  if (lines.length < least || lines.length > 20000 || !lines.every((line) => shape.test(line)) || (needs && !needs.test(list))) throw new Error('The list is not complete');
  await api.storage.local.set({ [name]: { list: `\n${list}\n`, next: nextCheck(name) } });
}

api.runtime.onMessage.addListener((message) => {
  const name = message?.update;
  if (!Object.hasOwn(LISTS, name ?? '')) return;
  updating[name] ??= update(name)
    .catch((error) => console.warn(`Oddlatch could not get a newer ${name} list:`, error))
    .finally(() => { delete updating[name]; });
});

// A new version comes with its own lists, which may be newer than the ones downloaded before.
api.runtime.onInstalled.addListener(() => api.storage.local.remove(Object.keys(LISTS)));
