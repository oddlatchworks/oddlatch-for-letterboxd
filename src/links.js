// Shows the IMDb and TMDB links on film, cast and crew pages in their own colors, and the flag for
// reporting a film in red. links.css does the rest.
(async () => {
  const apply = ({ linkColors }) => document.documentElement.classList.toggle('oddlatch-links', linkColors);
  OddlatchFeatures.watch(apply);
  apply(await OddlatchFeatures.load());
})().catch((error) => console.warn('Oddlatch could not color the links:', error));
