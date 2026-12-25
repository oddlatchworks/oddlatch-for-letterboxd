// Works out what a credit means. No page access here, so it is easy to test.
var OddlatchRoles = (() => {
  // "Self", "Self - Host", "Himself (uncredited)", "Self in Cannes", "Narrator (voice)".
  // Not "Selfish Giant", "Self-Righteous Man" or "The Narrator" (a named character).
  const END = String.raw`(?:$|\s*[–—:,…"“#]|\s+-|-\s|\s+(?:in|at|of|for|\d+)\b)`;
  const SELF = new RegExp(`^(?:self|himself|herself|themself|themselves)${END}`, 'i');
  // Also "Supplemental Narrator" and "Voice of the Narrator", but not "Narrator's Wife".
  const NARRATOR = new RegExp(String.raw`^(?:[^\s,:"“]+\s+){0,3}(?:narrator|narration)${END}`, 'i');
  const NAMED_NARRATOR = /^(?:a|an|the)\s/i; // A character, unless it is only a voice.
  const CUT_NARRATOR = /^(?!(?:a|an|the)\s)(?:[^\s,:]+\s+){0,3}narrat[a-z]*…$/i;
  // "Host", "Presenter: Orson Welles", "Self - Host". Not "Hostess" or "Host at Party".
  const HOST = new RegExp(
    String.raw`^(?:(?:self|himself|herself|themself|themselves)\s*[-–—:,]\s*)?(?:guest\s+)?(?:co-?)?(?:host|presenter)`
    + String.raw`(?:$|\s*[–—:,…]|\s+-|-\s)`, 'i');
  // Characters whose only name is "Narrator".
  const LEADS = new Set(['edward-norton/fight-club']);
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

  // Letterboxd's address for a person: "Samuel L. Jackson" is "samuel-l-jackson".
  const slugOf = (name) => name.normalize('NFD').replace(/[\p{M}.'’]/gu, '')
    .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

  const partsOf = (role) => role
    .replace(/\([^)]*(?:\)|$)/g, ' ')
    .split('/')
    .map((part) => part.trim())
    .filter((part) => part && part !== '…');

  function isNotActing(part, role) {
    if (SELF.test(part) || /^archive$/i.test(part) || CUT_NARRATOR.test(part)) return true;
    return NARRATOR.test(part) && (!NAMED_NARRATOR.test(part) || /\(voice\b/i.test(role));
  }

  // The actor's own name: acting in fiction, but not in a documentary.
  const isOwnName = (part, actor) => Boolean(actor) && slugOf(part) === actor.replace(/-\d+$/, '');

  // Returns "self", "host", "performance" or "unknown".
  function classify(role, cut = false) {
    if (!role) return 'unknown';
    if (ARCHIVE.test(role) || CUT_ARCHIVE.test(role)) return 'self';
    const parts = partsOf(role);
    if (!parts.length) return 'unknown'; // Only a note such as "(voice)", so no role.
    if (cut && parts.length === 1) {
      const start = parts[0].replace(/…$/, '').trim().toLowerCase();
      // "Se…" could still turn out to be "Self".
      if (!CUT_NARRATOR.test(parts[0])
        && KEYWORDS.some((word) => word !== start && word.startsWith(start))) return 'unknown';
    }
    // A film where they play a character AND themselves still counts as a performance.
    if (!parts.every((part) => HOST.test(part) || isNotActing(part, role))) return 'performance';
    return parts.some((part) => HOST.test(part)) ? 'host' : 'self';
  }

  // True when knowing whether the film is a documentary would change the answer.
  function needsGenre(role, cut, actor) {
    const kind = classify(role, cut);
    if (kind !== 'performance') return kind === 'unknown';
    return partsOf(role).every((part) => isNotActing(part, role) || isOwnName(part, actor));
  }

  // Same as classify, but uses the genre when it is known (true or false, else undefined).
  // `key` is "actor/film", as in Letterboxd's addresses.
  function classifyWithGenre(role, cut, documentary, key = '') {
    if (LEADS.has(key)) return 'performance';
    const kind = classify(role, cut);
    if (documentary === undefined || !needsGenre(role, cut, key.split('/')[0])) return kind;
    if (documentary) return 'self';
    // A cut-off role in fiction is almost always a character. A truly blank one stays unknown.
    return kind === 'unknown' && !cut ? 'unknown' : 'performance';
  }

  return { parse, classify, needsGenre, classifyWithGenre };
})();
if (typeof module !== 'undefined') module.exports = OddlatchRoles;
