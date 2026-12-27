"""Updates the Criterion spine numbers from Wikidata. GitHub runs this every week.

New numbers are added on their own. Anything else that differs from our list, such as a changed or
removed number, goes in report.md for a person to check. Findings listed in
data/criterion-checked.txt have been checked already and are left out.
"""
import json, os, re, sys, time, urllib.error, urllib.parse, urllib.request

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
SCRIPT = os.path.join(ROOT, 'src', 'criterion-list.js')
DATA = os.path.join(ROOT, 'data', 'criterion.txt')
CHECKED = os.path.join(ROOT, 'data', 'criterion-checked.txt')
AGENT = 'OddlatchBot/1.0 (https://github.com/oddlatchworks/oddlatch-for-letterboxd)'
QUERY = '''SELECT ?film ?spine ?page ?letterboxd ?imdb WHERE {
  ?film wdt:P12279 ?spine .
  OPTIONAL { ?film wdt:P9584 ?page . }
  OPTIONAL { ?film wdt:P6127 ?letterboxd . }
  OPTIONAL { ?film wdt:P345 ?imdb . }
}'''
BY_HAND = 1354  # Every number up to here was checked by hand, so none are added below it.
MAX_JUMP = 25   # How far a new number may be above the highest one we have.
MAX_NEW = 20    # More new films than this at once is suspicious.
MIN_FILMS = 1200  # Fewer than this means the answer from Wikidata is incomplete.


def ask():
    url = 'https://query.wikidata.org/sparql?' + urllib.parse.urlencode({'query': QUERY, 'format': 'json'})
    request = urllib.request.Request(url, headers={'User-Agent': AGENT, 'Accept': 'application/sparql-results+json'})
    for wait in (30, 90, None):
        try:
            with urllib.request.urlopen(request, timeout=90) as answer:
                return json.load(answer)['results']['bindings']
        except (OSError, ValueError) as error:  # Includes timeouts and error pages.
            print('Wikidata did not answer:', error)
            if wait is None:
                raise
            time.sleep(wait)


def films_from(rows):
    """One entry per Wikidata item. Values that don't look right are dropped."""
    films = {}
    for row in rows:
        value = {name: cell['value'] for name, cell in row.items()}
        item = value.get('film', '').rsplit('/', 1)[-1]
        if not re.fullmatch(r'Q\d+', item):
            continue
        film = films.setdefault(item, {'spines': set(), 'pages': set(), 'slugs': set(), 'imdb': set()})
        for name, field, shape in (('spine', 'spines', r'[1-9]\d{0,4}'), ('page', 'pages', r'\d+'),
                                   ('letterboxd', 'slugs', r'[a-z0-9]+(-[a-z0-9]+)*'), ('imdb', 'imdb', r'tt\d+')):
            if re.fullmatch(shape, value.get(name, ''), re.ASCII):
                film[field].add(value[name])
    return films


def update(lines, films, checked):
    """Returns the new lines, the ones added, and what needs checking as {finding: explanation}."""
    listed = {line.split(' ')[1]: line.split(' ') for line in lines}
    highest = max(int(number.rstrip('*')) for number, *_ in listed.values())
    used = {int(number.rstrip('*')) for number, *_ in listed.values()}
    claims = {}
    for film in films.values():
        for spine in film['spines']:
            claims[spine] = claims.get(spine, 0) + 1

    seen, new, findings = set(), [], {}
    for item, film in sorted(films.items()):
        link = f'[{item}](https://www.wikidata.org/wiki/{item})'
        keys = sorted(film['slugs']) + sorted(film['imdb'])
        known = [key for key in keys if key in listed]
        seen.update(known)
        for spine in sorted(film['spines'], key=int):
            number = int(spine)
            name = f'{spine} {keys[0] if keys else item}'
            if known:
                ours = {listed[key][0].rstrip('*') for key in known}
                if spine not in ours:
                    findings[name] = f'Wikidata says #{spine}, our list says #{", #".join(sorted(ours))}: {link}'
                continue
            if not keys:
                findings[name] = f'#{spine} has no film address, so it may be a box set: {link}'
            elif number <= BY_HAND:
                findings[name] = f'#{spine} is an old number on a film we do not have: {link}'
            elif number in used or claims[spine] > 1:
                findings[name] = f'#{spine} is on more than one film: {link}'
            elif number > highest + MAX_JUMP or len(film['spines']) > 1:
                findings[name] = f'#{spine} does not look like the next number: {link}'
            else:
                page = min(film['pages'], key=int, default='')
                new += [(name, link, f'{spine} {key} {page}'.rstrip()) for key in sorted(film['slugs']) or keys[:1]]
        if known and film['pages']:
            for key in known:  # A page on criterion.com that wasn't known before.
                if len(listed[key]) == 2:
                    listed[key].append(min(film['pages'], key=int))

    if len({name for name, _, _ in new}) > MAX_NEW:
        findings.update({name: f'Held back, because too many are new at once: {link}' for name, link, _ in new})
        new = []
    for key, (number, *_) in listed.items():
        if key not in seen and not number.endswith('*'):
            findings[f'{number} {key}'] = f'#{number} is no longer on Wikidata'

    added = [line for _, _, line in new]
    result = [' '.join(parts) for parts in listed.values()] + added
    result.sort(key=lambda line: (int(line.split(' ')[0].rstrip('*')), line.split(' ')[0], line.split(' ')[1]))
    return result, added, {name: why for name, why in findings.items() if name not in checked}


def main():
    with open(SCRIPT, encoding='utf-8') as file:
        before, body, after = file.read().split('`')
    with open(CHECKED, encoding='utf-8') as file:
        checked = {line.strip() for line in file if line.strip() and not line.startswith('#')}
    films = films_from(ask())
    total = sum(bool(film['spines']) for film in films.values())
    print(total, 'numbers on Wikidata')
    if total < MIN_FILMS:
        sys.exit('That is too few, so nothing was changed.')

    lines, added, findings = update(body.strip().split('\n'), films, checked)
    text = '\n'.join(lines) + '\n'
    with open(SCRIPT, 'w', encoding='utf-8') as file:
        file.write(f'{before}`\n{text}`{after}')
    with open(DATA, 'w', encoding='utf-8') as file:
        file.write(text)
    print(len(added), 'added:', *added, sep='\n  ')
    print(len(findings), 'to check:', *findings, sep='\n  ')
    if findings:
        with open(os.path.join(ROOT, 'report.md'), 'w', encoding='utf-8') as file:
            file.write('Wikidata differs from our list here. Nothing below was changed.\n\n')
            file.writelines(f'- `{name}`: {why}\n' for name, why in sorted(findings.items(), key=lambda found: int(found[0].split(' ')[0].rstrip('*'))))
            file.write('\nFor each one, either fix `src/criterion-list.js` or add the marked text to `data/criterion-checked.txt`.\n')


if __name__ == '__main__':
    main()
