// Shows the film's length in hours and minutes, beside it or in a tooltip.
(async () => {
  const ON = 'oddlatch-length';

  // "130" becomes "2h 10m". Nothing for films under an hour, where it wouldn't help.
  function inHours(minutes) {
    if (minutes < 60) return '';
    const rest = minutes % 60;
    return `${Math.floor(minutes / 60)}h${rest ? ` ${rest}m` : ''}`;
  }

  // The length is loose text at the start of the footer, before the IMDb link.
  function add(style) {
    for (const node of document.querySelector('.text-footer')?.childNodes ?? []) {
      const match = node.nodeType === Node.TEXT_NODE && node.data.match(/(\d[\d,]*)\s*mins?\b/);
      if (!match) continue;
      const text = inHours(Number(match[1].replaceAll(',', '')));
      if (!text) return;
      const length = node.splitText(match.index);
      length.splitText(match[0].length);
      const box = OddlatchSettings.make('span', ON);
      length.replaceWith(box);
      box.append(length, style === 'hover' ? tooltip(box, text) : ` (${text.replace(' ', '\u00a0')})`);
      return;
    }
  }

  function tooltip(box, text) {
    const label = OddlatchSettings.make('span', 'oddlatch-tip', text);
    label.id = 'oddlatch-length-label';
    label.setAttribute('role', 'tooltip');
    box.classList.add('oddlatch-length-hover', 'oddlatch-has-tip');
    box.tabIndex = 0;
    box.setAttribute('aria-describedby', label.id);
    return label;
  }

  // Puts the footer back exactly as Letterboxd wrote it.
  function remove() {
    const box = document.querySelector(`.${ON}`);
    if (!box) return;
    const footer = box.parentNode;
    box.replaceWith(box.firstChild);
    footer.normalize();
  }

  function apply({ filmLength, filmLengthStyle }) {
    remove();
    if (filmLength) add(filmLengthStyle);
  }
  OddlatchFeatures.watch(apply);
  apply(await OddlatchFeatures.load());
})().catch((error) => console.warn('Oddlatch could not show the film length:', error));
