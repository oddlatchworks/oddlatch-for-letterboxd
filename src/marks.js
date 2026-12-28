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

  // Labels open in the browser's top layer, because Letterboxd draws its cast buttons over everything in the poster column.
  function openTip(element) {
    closeTip();
    const tip = element.querySelector('.oddlatch-tip');
    tip.popover = 'manual';
    tip.showPopover();
    const mark = element.getBoundingClientRect();
    const middle = mark.left + mark.width / 2;
    const { width, height } = tip.getBoundingClientRect();
    const start = element.closest('.oddlatch-awards') ? mark.left : middle - width / 2;
    const left = Math.max(8, Math.min(start, document.documentElement.clientWidth - width - 8));
    const below = mark.top - height - 7 < 0; // No room above, so it opens under the icon.
    tip.classList.toggle('oddlatch-tip-below', below);
    tip.style.left = `${left}px`;
    tip.style.top = `${below ? mark.bottom + 7 : mark.top - height - 7}px`;
    tip.style.setProperty('--oddlatch-arrow', `${middle - left - 5}px`);
  }

  function closeTip() {
    document.querySelector('.oddlatch-mark .oddlatch-tip:popover-open')?.hidePopover();
  }
  addEventListener('scroll', closeTip, { capture: true, passive: true });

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
    element.addEventListener('pointerenter', () => openTip(element));
    element.addEventListener('pointerleave', () => { if (!element.matches(':focus-visible')) closeTip(); });
    element.addEventListener('focus', () => { if (element.matches(':focus-visible')) openTip(element); });
    element.addEventListener('blur', closeTip);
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
