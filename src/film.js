// Film pages show the full role. When an actor page had a role cut short, this remembers
// the full one from the film page you are already on. It never loads any pages itself.
(async () => {
  const api = globalThis.browser ?? globalThis.chrome;
  const slug = location.pathname.match(/^\/film\/([^/]+)\/?$/)?.[1];
  if (!slug) return;
  const { completion, hoverLabel, roleFilter } = await OddlatchFeatures.load();
  if (!completion && !hoverLabel && !roleFilter) return;
  const { wanted = {}, roles = {} } = await api.storage.local.get(['wanted', 'roles']);
  let changed = false;
  for (const link of document.querySelectorAll('a[href*="/actor/"]')) {
    const actor = link.getAttribute('href').match(/\/actor\/([^/]+)/)?.[1];
    const key = `${actor}/${slug}`;
    if (!wanted[key]) continue;
    const role = (link.getAttribute('data-original-title') || link.getAttribute('title') || '').trim();
    if (roles[key] !== role && !(role === '' && key in roles)) {
      roles[key] = role;
      changed = true;
    }
  }
  if (changed) await api.storage.local.set({ roles });
})().catch((error) => console.warn('Oddlatch could not read this cast list:', error));
