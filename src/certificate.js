// Shows a film's age rating in your country beside its year. Letterboxd already has the ratings
// further down the page, in the Releases tab, so nothing is looked up.
(async () => {
  // What the American ratings mean. Some older films still carry X, M or GP.
  const MPA = {
    G: 'all ages', PG: 'some of it may not suit children', 'PG-13': 'some of it may not suit children under 13',
    R: 'under 17 with an adult', 'NC-17': 'adults only', X: 'adults only, now NC-17', M: 'for mature audiences, now PG', GP: 'all ages with guidance, now PG',
  };
  const UNRATED = /^(NR|N\/A|UR|not rated|unrated)$/i;

  // Every rating the film got in a country, oldest first, with cinema releases before any others.
  function ratings(name) {
    const found = [];
    for (const country of document.querySelectorAll('.release-country')) {
      if (country.querySelector('.name')?.textContent.trim() !== name) continue;
      // The tab lists releases by date and by country. Only the second one says what kind each was.
      const releases = country.closest('.listitem')?.querySelectorAll('.release-date-list .releases > .listitem') ?? [];
      for (const release of releases) {
        const rating = release.querySelector('.release-certification-badge')?.textContent.trim();
        // American TV ratings aren't film ratings.
        if (!rating || UNRATED.test(rating) || (name === 'USA' && !Object.hasOwn(MPA, rating))) continue;
        found.push({ rating, cinema: /^theatrical/i.test(release.querySelector('.type')?.textContent.trim() ?? '') });
      }
    }
    const ordered = [...found.filter(({ cinema }) => cinema), ...found.filter(({ cinema }) => !cinema)];
    return [...new Set(ordered.map(({ rating }) => rating))];
  }

  function add(home) {
    const year = document.querySelector('.details .releaseyear a, .releaseyear a, a[href^="/films/year/"]');
    if (!year) return;
    const country = [home, 'USA'].find((name) => ratings(name).length);
    if (!country) return;
    const [rating, ...others] = ratings(country);
    const { make } = OddlatchSettings;
    // A rating from somewhere else says so, since a PG isn't the same everywhere.
    const badge = make('span', 'oddlatch-certificate oddlatch-has-tip', country === home ? rating : `${country} ${rating}`);
    badge.tabIndex = 0; // So the label opens from the keyboard too.
    badge.setAttribute('role', 'img');
    const where = `${/^(USA|UK|Netherlands|Philippines)$/.test(country) ? 'the ' : ''}${country}`;
    const about = `Rated ${rating} in ${where}${country === 'USA' ? `: ${MPA[rating]}` : ''}`
      + (others.length ? `. Also rated ${others.join(' and ')}` : '');
    badge.setAttribute('aria-label', about);
    badge.append(make('span', 'oddlatch-tip', about));
    year.after(badge);
  }

  function apply(features) {
    document.querySelector('.oddlatch-certificate')?.remove();
    if (features.ageRating) add(OddlatchFeatures.country(features));
  }
  OddlatchFeatures.watch(apply);
  apply(await OddlatchFeatures.load());
})().catch((error) => console.warn('Oddlatch could not show the age rating:', error));
