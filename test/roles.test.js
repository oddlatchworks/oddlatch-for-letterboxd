const R = require('../src/roles.js');
const A = require('assert');

const check = (role, kind, cut) => A.equal(R.classify(role, cut), kind, role);
for (const role of ['Self', 'Self (archive footage)', 'Archive / Himself', 'Self - in Cannes',
  'Harry Callahan (archive footage)', 'Self / Narrator', 'Self - Narrator (voice)',
  'Narrator', 'Narrator (voice)', 'Narrator (voice) (uncredited)', 'Supplemental Narrator (voice)', 'Trailer Narrator',
  'Narrator "The Scorpion and the Frog"', 'Narrator: English version', 'Narrator #2', 'The Narrator (voice)',
  'Voice of the Narrator', 'Opening Narration']) check(role, 'self');
for (const role of ['Mike Milo', 'Clint Eastwood (uncredited)', 'Narrator / Bob', 'Narrator / Nag / Chuchundra (voice)',
  'The Narrator', "Narrator's Wife", 'Selfish Giant', 'Self-Righteous Man', 'Archive Clerk', 'Voice On Tape',
  'Robin Masters (voice)', 'Hostess', 'Host at Party', 'Host / Othello', 'Talk Show Host', 'Orson Welles']) check(role, 'performance');
for (const role of ['Host', 'Self - Host', 'Self, Host', 'Self - Presenter', 'Host: Orson Welles', 'Co-Host', 'Self - Guest Host',
  'Presenter / Narrator (voice)', 'Host (uncredited)']) check(role, 'host');
check('Host (archive footage)', 'self');
for (const role of ['', '(voice)', '(uncredited)']) check(role, 'unknown');
check('Self…', 'self', true);
check('Self (archi…', 'self', true);
check('Dirty Harry (archive fo…', 'self', true);
check('Supplemental Narrat…', 'self', true);
check('Se…', 'unknown', true);
check('Narr…', 'unknown', true);
check('…', 'unknown', true);
check('Luther Wh…', 'performance', true);

const parse = (text, name, role, cut) => A.deepEqual(R.parse(text, name), { role, cut });
const long = "Don't Say No Until I Finish Talking: The Story of Richard D. Zanuck (2013)";
parse("Don't Say No Until I Finish Talking: The Story of Richard D.…", long, '', true);
parse('Denn sie (2006) as Se…', 'Denn sie (2006)', 'Se…', true);
parse('Casper (1995) as X', 'Casper (1995)', 'X', false);
parse('Wait… (1999) as X', 'Wait… (1999)', 'X', false);
console.log('roles PASS');

const genre = (role, cut, documentary, kind, key) =>
  A.equal(R.classifyWithGenre(role, cut, documentary, key), kind, [role, cut, documentary, key].join());
for (const documentary of [true, false, undefined]) {
  genre('Narrator', false, documentary, 'self', 'orson-welles/twelfth-night');
  genre('Narrator', false, documentary, 'performance', 'edward-norton/fight-club');
  genre('Self', false, documentary, 'self');
}
genre('', false, true, 'self');
genre('', false, false, 'unknown');
genre('', true, false, 'performance');
genre('', true, true, 'self');
genre('(voice)', false, true, 'self');
genre('Bob', false, true, 'performance');
genre('Host', false, true, 'host');
genre('Host', false, false, 'host');
genre('Orson Welles', false, true, 'self', 'orson-welles/x');
genre('Orson Welles (uncredited)', false, false, 'performance', 'orson-welles/x');
genre('Samuel L. Jackson', false, true, 'self', 'samuel-l-jackson/x');
genre('Penélope Cruz', false, true, 'self', 'penelope-cruz/x');
A.equal(R.needsGenre('Narrator', false, 'x'), false);
A.equal(R.needsGenre('Orson Welles', false, 'orson-welles'), true);
A.equal(R.needsGenre('Harry Lime', false, 'orson-welles'), false);
console.log('genre PASS');
