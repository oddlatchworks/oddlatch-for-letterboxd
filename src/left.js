// "Runtime left" on cast and crew pages: how long it takes to watch the rest of a person's films.
// Letterboxd gives a film's length one film at a time, so this only starts when you click, goes slowly,
// stops at the first sign of trouble, and never asks about the same film twice.
var OddlatchLeft = (() => {
  const PAUSE = 400; // Between lookups, in milliseconds. With the wait for each answer, about two a second.
  const REST = 5 * 60e3; // No lookups for this long after Letterboxd refuses one.
  const BUSY = 15e3; // Another tab that was heard from this recently is still counting.
  const SAVE_EVERY = 5;
  const RECHECK = 30; // Days until a film without a length is looked up again.
  const api = globalThis.browser ?? globalThis.chrome;
  const { make } = OddlatchSettings;
  const today = () => Math.floor(Date.now() / 864e5);
  const wait = (time) => new Promise((resolve) => { setTimeout(resolve, time); });
  const films = (count) => `${count.toLocaleString('en-US')} ${count === 1 ? 'film' : 'films'}`;

  function asTime(minutes) {
    const hours = Math.floor(minutes / 60);
    const rest = minutes % 60;
    return hours ? `${hours.toLocaleString('en-US')}h${rest ? ` ${rest}m` : ''}` : `${rest}m`;
  }

  // `unseenOf(group)` returns the links of the films left to watch in a group, such as performances.
  // `settle()` makes sure all the films you have watched are known. `onDraw` runs after each change.
  async function create({ person, unseenOf, settle, onDraw }) {
    const saved = await api.storage.local.get(['lengths', 'runtimes']);
    // Minutes by film. A film without a length has the day it was checked instead, below zero.
    let lengths = saved.lengths ?? {};
    let progress = saved.runtimes ?? {}; // "part" or "done" for each group you started.
    let group = null; // The one that shows now. Null when this is off.
    let run = null; // { group, stopped } while counting.
    let problem = '';
    let settled = false; // Whether the films you have watched were checked on this page.

    const element = make('div', 'oddlatch-left');
    element.hidden = true;
    const start = make('button', 'oddlatch-left-start', 'Add up runtime left');
    const line = make('div', 'oddlatch-left-line');
    const total = make('span', 'oddlatch-left-total');
    const stop = make('button', 'oddlatch-left-link', 'Stop');
    line.append(total, stop);
    const note = make('div', 'oddlatch-left-note');
    const words = make('span');
    const more = make('button', 'oddlatch-left-link');
    note.append(words, ' ', more);
    element.append(start, line, note);
    for (const button of [start, stop, more]) button.type = 'button';

    const keyOf = (name) => `${person}/${name}`;
    const known = (link) => lengths[link] > 0 || lengths[link] < -today() + RECHECK;

    function draw() {
      const links = group ? unseenOf(group) : [];
      element.hidden = !links.length;
      if (links.length) {
        const checked = links.filter(known);
        const timed = checked.filter((link) => lengths[link] > 0);
        const time = asTime(timed.reduce((sum, link) => sum + lengths[link], 0));
        const missing = checked.length - timed.length;
        const waiting = links.length - checked.length;
        const running = run?.group === group && !run.stopped;
        const state = running ? 'running' : !waiting ? 'done'
          : checked.length ? progress[keyOf(group)] ?? 'new' : 'new';
        const count = `Checked ${checked.length.toLocaleString('en-US')} of ${films(links.length)}.`;
        start.hidden = state !== 'new';
        start.title = `Looks up ${films(waiting)} on Letterboxd, about two a second. You can stop at any time.`;
        line.hidden = state === 'new';
        stop.hidden = !running;
        note.hidden = state === 'new' && !problem;
        more.hidden = running || !waiting || state === 'new';
        more.textContent = state === 'done' ? `Add ${waiting} more` : 'Continue';
        if (running) {
          total.textContent = `${time} so far`;
          words.textContent = run.checking ? 'Checking what you’ve watched…' : count;
        } else if (state === 'done') {
          total.textContent = timed.length ? `${time} left to watch` : 'No lengths listed';
          words.textContent = `${films(timed.length)}.${missing ? ` ${missing} more ${missing === 1 ? 'has' : 'have'} no length listed.` : ''}`;
        } else {
          total.textContent = `At least ${time} left`;
          words.textContent = state === 'new' ? '' : count;
        }
        if (problem && !running) words.textContent = `${problem} ${words.textContent}`.trim();
        note.setAttribute('aria-live', running ? 'off' : 'polite');
      }
      onDraw();
    }

    // Reads again first, in case another tab saved something.
    const fresh = {};
    async function save() {
      const now = await api.storage.local.get(['lengths', 'runtimes']);
      lengths = { ...now.lengths, ...fresh };
      progress = { ...now.runtimes, ...progress };
      await api.storage.local.set({ lengths, runtimes: progress, lookups: { by: me, at: Date.now() } });
    }
    const me = Math.random().toString(36).slice(2);

    // Returns why not, or nothing when it is fine to go ahead.
    async function mayStart() {
      const { lookups = {}, lookupRest = 0 } = await api.storage.local.get(['lookups', 'lookupRest']);
      const minutes = Math.ceil((lookupRest - Date.now()) / 60e3);
      if (minutes > 0) return `Letterboxd needs a break. Try again in ${minutes} ${minutes === 1 ? 'minute' : 'minutes'}.`;
      if (lookups.by !== me && Date.now() - lookups.at < BUSY) return 'Another tab is counting. Try again when it’s done.';
      return '';
    }

    async function lengthOf(link) {
      let text;
      try {
        text = await OddlatchWatched.loadText(`${link}json/`);
      } catch (error) {
        if (error.status === 404) return 0;
        // No status means there was no answer at all, such as when you are offline.
        throw Object.assign(new Error(error.message), { refused: Boolean(error.status) });
      }
      try {
        return Math.round(Number(JSON.parse(text).runTime)) || 0;
      } catch (error) { // A page instead of an answer, such as a check that you are human.
        throw Object.assign(new Error(error.message), { refused: true });
      }
    }

    async function begin() {
      if (run) run.stopped = true;
      const mine = { group, stopped: false, checking: true };
      run = mine;
      problem = '';
      draw();
      let done = 0;
      try {
        problem = await mayStart();
        if (problem) return;
        mine.started = true;
        await api.storage.local.set({ lookups: { by: me, at: Date.now() } });
        if (!settled) await settle();
        settled = true;
        mine.checking = false;
        progress[keyOf(mine.group)] = 'part';
        while (!mine.stopped) {
          // Asked again each time, since you may watch or sort films in the meantime.
          const link = unseenOf(mine.group).find((film) => !known(film));
          if (!link) break;
          draw();
          const minutes = await lengthOf(link);
          fresh[link] = minutes > 0 ? minutes : -today();
          lengths[link] = fresh[link];
          done += 1;
          if (done % SAVE_EVERY === 0) await save();
          draw();
          await wait(PAUSE);
        }
        if (!mine.stopped) progress[keyOf(mine.group)] = 'done';
      } catch (error) {
        console.warn('Oddlatch stopped adding up the runtime:', error);
        problem = error.refused ? 'Letterboxd asked to slow down.' : 'Couldn’t reach Letterboxd.';
        if (error.refused) await api.storage.local.set({ lookupRest: Date.now() + REST });
      } finally {
        mine.stopped = true;
        if (run === mine) run = null;
        draw();
        if (!mine.checking) await save().catch((error) => console.warn('Oddlatch could not save film lengths:', error));
        if (!run && mine.started) await api.storage.local.remove('lookups');
      }
    }
    start.addEventListener('click', begin);
    more.addEventListener('click', begin);
    stop.addEventListener('click', () => {
      if (run) run.stopped = true;
      draw();
    });

    api.storage.onChanged.addListener((changes, area) => {
      if (area !== 'local' || !(changes.lengths || changes.runtimes) || run) return;
      // Both are empty after "Clear cached data".
      if (changes.lengths) lengths = { ...changes.lengths.newValue };
      if (changes.runtimes) progress = { ...changes.runtimes.newValue };
      if (changes.lengths && !changes.lengths.newValue) Object.keys(fresh).forEach((link) => delete fresh[link]);
      draw();
    });

    return {
      element,
      show(next) {
        if (next !== group) problem = '';
        if (!next && run) run.stopped = true; // Turned off in the settings.
        group = next;
        draw();
      },
    };
  }

  // The links of the films on this page left to watch. Films that aren't out yet don't count.
  function unseen(films, tracker) {
    const { films: watched } = tracker.read();
    const links = films.map((film) => film.dataset).filter((film) => {
      const year = Number(film.itemName?.match(/\((\d{4})\)\s*$/)?.[1]);
      return !watched.has(film.itemSlug) && year && year <= new Date().getFullYear() && /^\/film\/[^/]+\/$/.test(film.itemLink);
    }).map((film) => film.itemLink);
    return [...new Set(links)];
  }

  // Asks Letterboxd which films here you have watched, unless we already know them all.
  async function settle(films, tracker) {
    if (tracker.read().exact) return;
    const slugs = new Map(films.flatMap(({ dataset }) => {
      const id = dataset.posteredIdentifier?.match(/film:\d+/)?.[0];
      return id ? [[id, dataset.itemSlug]] : [];
    }));
    const watched = await OddlatchWatched.whichWatched([...slugs.keys()]);
    tracker.add([...watched].map((id) => slugs.get(id)).filter(Boolean));
  }

  return { create, unseen, settle };
})();
