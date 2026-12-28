// Every feature that can be turned on or off. The settings sort these by name,
// so new ones can be added in any order. A feature is on unless you turned it off.
// `choice` adds a pick between options. The default is `initial`, or else the first one.
var OddlatchFeatures = (() => {
  // After an update, open pages still hold what the last version added, and none of it works
  // any more. This script runs first, so it clears that away.
  const ADDED = ['browse', 'card', 'certificate', 'collection', 'crew', 'editor', 'editor-preview', 'follows', 'header',
    'marks', 'note', 'pages', 'panel', 'picker', 'ratings', 'runtime', 'search', 'switch'];
  document.querySelectorAll(ADDED.map((name) => `.oddlatch-${name}`).join()).forEach((element) => element.remove());

  // Countries that rate films, by the names Letterboxd uses in the Releases tab.
  const COUNTRIES = {
    AR: 'Argentina', AT: 'Austria', AU: 'Australia', BE: 'Belgium', BG: 'Bulgaria', BR: 'Brazil', CA: 'Canada', CH: 'Switzerland',
    CL: 'Chile', CO: 'Colombia', CZ: 'Czechia', DE: 'Germany', DK: 'Denmark', EE: 'Estonia', ES: 'Spain', FI: 'Finland', FR: 'France',
    GB: 'UK', GR: 'Greece', HK: 'Hong Kong', HU: 'Hungary', ID: 'Indonesia', IE: 'Ireland', IL: 'Israel', IN: 'India', IS: 'Iceland',
    IT: 'Italy', JP: 'Japan', KR: 'South Korea', LT: 'Lithuania', LV: 'Latvia', MX: 'Mexico', MY: 'Malaysia', NL: 'Netherlands',
    NO: 'Norway', NZ: 'New Zealand', PE: 'Peru', PH: 'Philippines', PL: 'Poland', PT: 'Portugal', RO: 'Romania', RU: 'Russia',
    SE: 'Sweden', SG: 'Singapore', SK: 'Slovakia', TH: 'Thailand', TR: 'Turkey', TW: 'Taiwan', UA: 'Ukraine', US: 'USA',
    VN: 'Vietnam', ZA: 'South Africa',
  };

  // The country in the browser's language setting: en-GB is the UK. A plain "de" counts as Germany.
  function homeCountry() {
    const locale = new Intl.Locale(navigator.language);
    const region = locale.region ?? locale.maximize().region;
    return region in COUNTRIES ? region : 'US';
  }

  // The name of the country picked in the settings.
  function country({ ageRatingCountry }) {
    return COUNTRIES[ageRatingCountry] ?? COUNTRIES[homeCountry()];
  }

  const LIST = [
    { id: 'hoverLabel', group: 'Actor pages', name: 'Hover label',
      about: 'Point at a poster to see who the actor plays, colored by how the film is counted.' },
    { id: 'roleFilter', group: 'Actor pages', name: 'Role filter',
      about: 'Show, fade or hide films where the actor appears as themselves, as a host, as a narrator or in archive footage.' },
    { id: 'runtimeLeft', group: 'Cast and crew pages', name: 'Runtime left',
      about: 'Add up how long it takes to watch the rest of a person\'s films. On actor pages it follows the role filter. It starts when you click the button, and looks up the length of each film slowly to go easy on Letterboxd. Lengths are kept, so it gets quicker. Needs you to be signed in.' },
    { id: 'completion', group: 'Actor pages', name: 'True completion',
      about: 'See how many of an actor\'s performances you have watched. Needs you to be signed in.' },
    { id: 'posterButtons', group: 'Actor pages', name: 'Poster buttons',
      about: 'Hover over a poster to count a film as a performance or take it out. Changes you already made still count when this is off.' },
    { id: 'collections', group: 'Browsing', name: 'Collection progress',
      about: 'See how much of each collection you have watched on the Collections page. Films that aren\'t out yet don\'t count. Needs you to be signed in. When you have watched it all, a collection can fade.',
      choice: { id: 'collectionsDone', options: [['fade', 'Fade finished'], ['show', 'Don\'t fade']] } },
    { id: 'listFilters', group: 'Browsing', name: 'List filters',
      about: 'Filter any list or watchlist by country, language, runtime and theme, in a card in its right column. Works together with Letterboxd\'s own filters. Letterboxd has no filter for runtime, so Oddlatch finds those films itself. On a long list that can take half a minute, and the page reloads once to show them.' },
    { id: 'listSize', group: 'Browsing', name: 'List size',
      about: 'Hide lists that are too long or too short on pages that show many lists, such as popular lists and search results. Your limits are kept until you change them, and your own lists always stay.' },
    { id: 'ratingLists', group: 'Browsing', name: 'Official lists',
      about: 'Find Letterboxd\'s official top lists in the Rating menu on the Films page, and in a card on each official list.' },
    { id: 'randomFilm', group: 'Browsing', name: 'Random film',
      about: 'Pick a random film on your watchlist, on lists, and on cast and crew pages. Unwatched and Watched need you to be signed in. Your own watchlist has just the button, since those are films you want to see.',
      choice: { id: 'randomFilmFrom', initial: 'unwatched', options: [['any', 'Any'], ['unwatched', 'Unwatched'], ['watched', 'Watched']] } },
    { id: 'filmLength', group: 'Film pages', name: 'Film length',
      about: 'See a film\'s length in hours and minutes, beside it or when you point at it.',
      choice: { id: 'filmLengthStyle', options: [['always', 'Always there'], ['hover', 'On hover']] } },
    { id: 'yourRatings', group: 'Cast and crew pages', name: 'Your ratings',
      about: 'See a chart of how you rated a person\'s films, with your average. On actor pages it follows the role filter. Needs you to be signed in.' },
    { id: 'anniversary', group: 'Film pages', name: 'Release anniversary',
      about: 'See how many years ago a film came out, under its poster. The cake changes color for big anniversaries and glows on the day.' },
    { id: 'awards', group: 'Film pages', name: 'Award wins',
      about: 'See how many Oscars, Golden Globes, Critics\' Choice, BAFTA, Cannes and Actor Awards a film won, and its Razzies for the worst films, under its poster. Point at an icon to see what for, with a top prize in gold. New winners are downloaded once a week from January to June, and once a month after that.' },
    { id: 'criterion', group: 'Film pages', name: 'Criterion spine number',
      about: 'See a film\'s number in the Criterion Collection, under its poster. Click it to open the film on criterion.com. New numbers are downloaded once a week.' },
    { id: 'linkColors', group: 'Film pages', name: 'Link colors',
      about: 'Show the IMDb and TMDB links in their own colors, on film pages and on cast and crew pages, and the flag for reporting a film in red.' },
    { id: 'ageRating', group: 'Film pages', name: 'Age rating',
      about: 'See a film\'s age rating in your country beside its year, such as PG-13 in the USA or 15 in the UK. If it has none there, you see the American one, marked USA. Automatic goes by your browser\'s language.',
      choice: { id: 'ageRatingCountry', options: [['auto', `Automatic (${COUNTRIES[homeCountry()]})`],
        ...Object.entries(COUNTRIES).sort(([, a], [, b]) => a.localeCompare(b, 'en'))] } },
    { id: 'menu', group: 'Header', name: 'Oddlatch icon',
      about: 'Show the Oddlatch icon at the top of Letterboxd. When it is off, open these settings with the Oddlatch button in the browser toolbar.' },
    { id: 'searchSuggestions', group: 'Header', name: 'Search suggestions',
      about: 'See matching films as you type in the search bar at the top of Letterboxd.' },
    { id: 'listDecade', group: 'Letterboxd\'s list filters', name: 'Decade',
      about: 'Show Letterboxd\'s own Decade menu on lists and watchlists. A menu you are using stays until you clear it.' },
    { id: 'listGenre', group: 'Letterboxd\'s list filters', name: 'Genre',
      about: 'Show Letterboxd\'s own Genre menu on lists and watchlists.' },
    { id: 'listService', group: 'Letterboxd\'s list filters', name: 'Service',
      about: 'Show Letterboxd\'s own Service menu on lists and watchlists.' },
    { id: 'listSort', group: 'Letterboxd\'s list filters', name: 'Sort by',
      about: 'Show Letterboxd\'s own Sort by menu on lists and watchlists.' },
    { id: 'listVisibility', group: 'Letterboxd\'s list filters', name: 'Visibility',
      about: 'Show Letterboxd\'s own eye menu on lists and watchlists. Hiding it does not turn off anything you chose in it.' },
    { id: 'followsYou', group: 'Network', name: 'Follows you',
      about: 'See who follows you back on Following and Followers pages. Needs you to be signed in.' },
    { id: 'textToolbar', group: 'Writing', name: 'Text toolbar',
      about: 'Format reviews, comments, list descriptions and list notes with buttons for bold, italic, links and quotes, and preview them before you save.' },
  ];

  const api = globalThis.browser ?? globalThis.chrome;

  function read(features = {}) {
    const state = {};
    for (const { id, choice } of LIST) {
      state[id] = features[id] !== false;
      if (!choice) continue;
      const values = choice.options.map(([value]) => value);
      state[choice.id] = values.includes(features[choice.id]) ? features[choice.id] : choice.initial ?? values[0];
    }
    return state;
  }

  async function load() {
    return read((await api.storage.local.get('features')).features);
  }

  // Saves run one after another, so quick clicks can't overwrite each other.
  let queue = Promise.resolve();
  function set(id, value) {
    const save = async () => {
      const { features = {} } = await api.storage.local.get('features');
      await api.storage.local.set({ features: { ...features, [id]: value } });
    };
    queue = queue.then(save, save);
    return queue;
  }

  // Calls back with every feature's state when one changes, in any open tab.
  function watch(callback) {
    api.storage.onChanged.addListener((changes, area) => {
      if (area === 'local' && changes.features) callback(read(changes.features.newValue));
    });
  }

  return { LIST, country, load, set, watch };
})();
