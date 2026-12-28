// The row of icons under a film's poster and numbers. Each feature adds its own mark to it.
var OddlatchMarks = (() => {
  const { make } = OddlatchSettings;
  const makers = [];
  let on = {};
  let row = null;
  let shownFor = null; // The numbers our row was last worked out for.

  function show() {
    row?.remove();
    row = null;
    shownFor = document.querySelector('.production-statistic-list');
    if (!shownFor) return;
    const marks = makers.filter(({ feature }) => on[feature]).map(({ create }) => create()).filter(Boolean);
    if (!marks.length) return;
    row = make('div', 'oddlatch-marks');
    row.append(...marks);
    shownFor.after(row);
  }

  // `create` returns a mark, or null when the film doesn't get one. Marks sit in the order they were added.
  function add(feature, create) {
    makers.push({ feature, create });
  }

  // An icon with a few words beside it and a label when you point at it. It is a link if it has somewhere to go.
  function mark({ name, href, viewBox, path, text, tip }) {
    const element = make(href ? 'a' : 'span', `oddlatch-mark oddlatch-${name} oddlatch-has-tip`);
    if (href) element.href = href;
    else element.tabIndex = 0;
    element.setAttribute('aria-label', tip);
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', viewBox);
    svg.setAttribute('aria-hidden', 'true');
    const shape = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    shape.setAttribute('d', path);
    svg.append(shape);
    element.append(svg, make('span', 'oddlatch-mark-text', text), make('span', 'oddlatch-tip', tip));
    return element;
  }

  function apply(features) {
    on = features;
    show();
  }
  OddlatchFeatures.watch(apply);
  OddlatchFeatures.load().then(apply).catch((error) => console.warn('Oddlatch could not add icons under the poster:', error));

  // Letterboxd swaps in fresh numbers after the page loads, which can wipe out our row.
  new MutationObserver(() => {
    const numbers = document.querySelector('.production-statistic-list');
    if (numbers !== shownFor || (row && row.previousElementSibling !== numbers)) show();
  }).observe(document.body, { childList: true, subtree: true });

  return { add, mark, refresh: show };
})();
