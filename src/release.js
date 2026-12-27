// Shows how many years ago a film came out, under the numbers below its poster.
// The cake changes color for big anniversaries, and glows on the day itself.
(async () => {
  const { make } = OddlatchSettings;
  const ROW = 'oddlatch-marks';
  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const CAKE = 'M6.5 0h1v2h-1zM6 2.75h2V5h2.5A1.5 1.5 0 0 1 12 6.5V8q-1.25 1.2-2.5 0-1.25 1.2-2.5 0-1.25 1.2-2.5 0Q3.25 9.2 2 8V6.5A1.5 1.5 0 0 1 3.5 5H6zM2 9.3q1.25.7 2.5-.1 1.25.9 2.5 0 1.25.9 2.5 0 1.25.8 2.5.1V11h1v1H1v-1h1z';

  // Letterboxd's own earliest date, festivals included. Falls back to the year of the film.
  function released() {
    for (const { textContent } of document.querySelectorAll('script[type="application/ld+json"]')) {
      const [, year, month, day] = textContent.match(/"dateCreated":\s*"(\d{4})-(\d\d)-(\d\d)/) ?? [];
      if (!year) continue;
      const date = { year: Number(year), month: Number(month), day: Number(day) };
      // January 1 can stand in for an unknown day, so only trust it if the Releases tab agrees.
      const listed = [...document.querySelectorAll('#tab-panel-releases .date')]
        .some((element) => /^0?1 Jan/.test(element.textContent.trim()) && element.textContent.includes(year));
      return month === '01' && day === '01' && !listed ? { year: date.year } : date;
    }
    const year = document.querySelector('a[href^="/films/year/"]')?.getAttribute('href').match(/\d{4}/)?.[0];
    return year ? { year: Number(year) } : null;
  }

  // The color for a film's age, if it has one. A film keeps it until its next birthday.
  function milestone(years) {
    if (years >= 100 && years % 25 === 0) return 'shimmer';
    return { 25: 'silver', 50: 'gold', 75: 'diamond' }[years];
  }

  // What to show on a given day, or null for a film that isn't out yet.
  function describe({ year, month, day }, now) {
    let years = now.getFullYear() - year;
    let today = false;
    if (month) {
      const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      // In a year without February 29, this lands on March 1.
      const anniversary = new Date(now.getFullYear(), month - 1, day);
      if (midnight < anniversary) years -= 1;
      today = midnight.getTime() === anniversary.getTime();
    }
    if (years < 0) return null;

    const count = `${years} ${years === 1 ? 'year' : 'years'}`;
    const thisYear = year === now.getFullYear();
    const color = thisYear ? 'new' : milestone(years) ?? (today ? 'gold' : null);
    let age = `${count} old`;
    if (!years) age = thisYear ? 'Released this year' : 'Under a year old';
    if (!years && today) age = 'New today';
    if (milestone(years)) age = `${years}th anniversary${today ? '' : ' year'}`;

    let text = month ? `Came out ${day} ${MONTHS[month - 1]} ${year}` : `Came out in ${year}`;
    if (today) text = years ? `Came out ${count} ago TODAY` : 'Comes out TODAY';
    return { age, color, today, text };
  }

  // The colors for the 100 year cake, as an SVG gradient. release.css has the same ones for the text.
  function rainbow() {
    const gradient = document.createElementNS('http://www.w3.org/2000/svg', 'linearGradient');
    gradient.id = 'oddlatch-rainbow';
    ['#ff9ec7', '#ffd98a', '#9df0c0', '#8fd0ff'].forEach((color, index) => {
      const stop = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
      stop.setAttribute('offset', index / 3);
      stop.setAttribute('stop-color', color);
      gradient.append(stop);
    });
    return gradient;
  }

  function cake({ age, color, today, text }) {
    const mark = make('a', 'oddlatch-mark oddlatch-cake oddlatch-has-tip');
    if (color) mark.classList.add(`oddlatch-${color}`);
    if (today) mark.classList.add('oddlatch-today');
    mark.href = `/film/${location.pathname.split('/')[2]}/releases/`;
    mark.setAttribute('aria-label', text);
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 14 12');
    svg.setAttribute('aria-hidden', 'true');
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', CAKE);
    svg.append(path);
    if (color === 'shimmer') svg.prepend(rainbow());
    mark.append(svg, make('span', 'oddlatch-mark-text', age), make('span', 'oddlatch-tip', text));
    return mark;
  }

  let on = false;
  let row = null;
  let shownFor = null; // The numbers our row was last worked out for.
  function show() {
    row?.remove();
    row = null;
    shownFor = document.querySelector('.production-statistic-list');
    const date = on && shownFor && released();
    const found = date && describe(date, new Date());
    if (!found) return;
    row = make('div', ROW);
    row.append(cake(found));
    shownFor.after(row);
  }

  function apply({ anniversary }) {
    on = anniversary;
    show();
  }
  OddlatchFeatures.watch(apply);
  apply(await OddlatchFeatures.load());

  // Letterboxd swaps in fresh numbers after the page loads, which can wipe out our row.
  new MutationObserver(() => {
    const numbers = document.querySelector('.production-statistic-list');
    if (numbers !== shownFor || (row && row.previousElementSibling !== numbers)) show();
  }).observe(document.body, { childList: true, subtree: true });
})().catch((error) => console.warn('Oddlatch could not show the release anniversary:', error));
