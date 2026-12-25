// Works out what a credit means. No page access here, so it is easy to test.
var OddlatchRoles = (() => {
  // "Self", "Self - Host", "Himself (uncredited)", "Self in Cannes", "Narrator (voice)".
  // Not "Selfish Giant", "Self-Righteous Man" or "The Narrator" (a named character).
  const END = String.raw`(?:$|\s*[–—:,…]|\s+-|-\s|\s+(?:in|at)\b)`;
  const NOT_ACTING = new RegExp(
    `^(?:self|himself|herself|themself|themselves|narrator|narration)${END}`, 'i');
  const ARCHIVE = /\barchiv(?:e|al)\s+(?:footage|sound|audio|recording)\b/i;
  const CUT_ARCHIVE = /\(arch[a-z ]*…$/i;
  const KEYWORDS = ['self', 'himself', 'herself', 'themself', 'themselves', 'narrator', 'narration', 'archive'];

  // Hover text looks like "Casper (1995) as Clint Eastwood (uncredited)", but Letterboxd
  // cuts it at about 60 characters and ends it with "…". `cut` says the role is incomplete.
  function parse(tooltip, filmName) {
    const text = (tooltip || '').trim();
    const name = (filmName || '').trim();
    const cut = /(?:…|\.{3})$/.test(text) && text !== name;
    let role = '';
    if (name && text.startsWith(name)) {
      const rest = text.slice(name.length);
      if (rest.startsWith(' as ')) role = rest.slice(4).trim();
    } else {
      const match = text.match(/\(\d{4}\) as (.+)$/);
      if (match) role = match[1].trim();
    }
    return { role: cut ? role.replace(/\.{3}$/, '…') : role, cut };
  }

  // Returns "self", "performance" or "unknown".
  function classify(role, cut = false) {
    if (!role) return 'unknown';
    if (ARCHIVE.test(role) || CUT_ARCHIVE.test(role)) return 'self';
    const parts = role
      .replace(/\([^)]*(?:\)|$)/g, ' ')
      .split('/')
      .map((part) => part.trim())
      .filter((part) => part && part !== '…');
    if (!parts.length) return 'unknown'; // Only a note such as "(voice)", so no role.
    if (cut && parts.length === 1) {
      const start = parts[0].replace(/…$/, '').trim().toLowerCase();
      // "Se…" could still turn out to be "Self".
      if (KEYWORDS.some((word) => word !== start && word.startsWith(start))) return 'unknown';
    }
    // A film where they play a character AND themselves still counts as a performance.
    const notActing = (part) => NOT_ACTING.test(part) || /^archive$/i.test(part);
    return parts.every(notActing) ? 'self' : 'performance';
  }

  const NARRATOR = new RegExp(`^(?:narrator|narration)${END}`, 'i');
  const isNarrator = (role) => {
    const parts = role.replace(/\([^)]*(?:\)|$)/g, ' ').split('/').map((part) => part.trim()).filter(Boolean);
    return parts.length > 0 && parts.every((part) => NARRATOR.test(part));
  };

  // True when knowing whether the film is a documentary would change the answer.
  function needsGenre(role, cut) {
    return classify(role, cut) === 'unknown' || (!ARCHIVE.test(role) && isNarrator(role));
  }

  // Same as classify, but uses the genre when it is known (true or false, else undefined).
  function classifyWithGenre(role, cut, documentary) {
    const kind = classify(role, cut);
    if (documentary === undefined || !needsGenre(role, cut)) return kind;
    if (documentary) return 'self';
    // Narrators in fiction are acting ("Fight Club"). A cut-off role in fiction is almost
    // always a character too. A truly blank one stays unknown.
    return kind === 'self' || cut ? 'performance' : 'unknown';
  }

  return { parse, classify, needsGenre, classifyWithGenre };
})();
if (typeof module !== 'undefined') module.exports = OddlatchRoles;
