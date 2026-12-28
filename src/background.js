// The toolbar button opens the settings panel on Letterboxd, or the settings page elsewhere.
const api = globalThis.browser ?? globalThis.chrome;
api.action.onClicked.addListener(async (tab) => {
  try {
    await api.tabs.sendMessage(tab.id, 'toggle-settings');
  } catch {
    await api.runtime.openOptionsPage();
  }
});

// Film pages ask for this when a week has passed. It downloads the whole
// list, so GitHub never learns which film you opened.
const CRITERION = 'https://raw.githubusercontent.com/oddlatchworks/oddlatch-for-letterboxd/main/data/criterion.txt';
const DAY = 24 * 60 * 60 * 1000;
let updating = null;

async function updateCriterion() {
  const { criterion = {} } = await api.storage.local.get('criterion');
  // Set first, so that a download that fails is tried again tomorrow and not on every page.
  await api.storage.local.set({ criterion: { ...criterion, next: Date.now() + DAY } });
  const response = await fetch(CRITERION, {
    cache: 'no-cache', credentials: 'omit', referrerPolicy: 'no-referrer', signal: AbortSignal.timeout(20000),
  });
  if (!response.ok) throw new Error(`GitHub answered ${response.status}`);
  const list = (await response.text()).trim();
  const lines = list.split('\n');
  const valid = lines.length >= 1400 && lines.length < 10000
    && lines.every((line) => /^[1-9]\d{0,4}\*? [a-z0-9-]{1,200}( \d{1,9})?$/.test(line));
  if (!valid) throw new Error('The list is not complete');
  await api.storage.local.set({ criterion: { list, next: Date.now() + 7 * DAY } });
}

api.runtime.onMessage.addListener((message) => {
  if (message !== 'update-criterion') return;
  updating ??= updateCriterion()
    .catch((error) => console.warn('Oddlatch could not get new Criterion numbers:', error))
    .finally(() => { updating = null; });
});

// A new version comes with its own list, which may be newer than the one downloaded before.
api.runtime.onInstalled.addListener(() => api.storage.local.remove('criterion'));
