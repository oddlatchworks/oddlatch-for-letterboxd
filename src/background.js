// The toolbar button opens the settings panel on Letterboxd, or the settings page elsewhere.
const api = globalThis.browser ?? globalThis.chrome;
api.action.onClicked.addListener(async (tab) => {
  try {
    await api.tabs.sendMessage(tab.id, 'toggle-settings');
  } catch {
    await api.runtime.openOptionsPage();
  }
});
