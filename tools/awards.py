"""Builds the list of award-winning films. GitHub runs this every week in awards season, and every month after that.

New wins are added on their own. A win that is gone from the sources is kept and goes in report.md
for a person to check. Removals listed in data/awards-checked.txt have been approved.
The sources and their licenses are in data/awards-sources.md.
"""
import csv, io, json, os, re, sys, time, urllib.parse, urllib.request

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
SCRIPT = os.path.join(ROOT, 'src', 'awards-list.js')
DATA = os.path.join(ROOT, 'data', 'awards.txt')
CHECKED = os.path.join(ROOT, 'data', 'awards-checked.txt')
AGENT = 'OddlatchBot/1.0 (https://github.com/oddlatchworks/oddlatch-for-letterboxd)'
OSCARS = 'https://raw.githubusercontent.com/DLu/oscar_data/main/oscars.csv'
OTHERS = 'https://raw.githubusercontent.com/fluzao/film-awards-db/main/data/awards-db.csv'
PAGES = {'critics': ["{} Critics' Choice Awards"], 'actor': ['{} Screen Actors Guild Awards', '{} Actor Awards'],
         'razzies': ['{} Golden Raspberry Awards']}
MIN_FILMS = {'oscars': 1300, 'globes': 800, 'critics': 280, 'bafta': 850, 'cannes': 750, 'actor': 120, 'razzies': 200}  # Fewer means a source is incomplete.
MAX_NEW = 300  # More new wins than this at once is suspicious.

# The top prize of each award. These are listed first, in a color of their own.
TOP = {
    'oscars': ['Best Picture'], 'globes': ['Best Picture', 'Best Picture, Drama', 'Best Picture, Musical or Comedy'],
    'critics': ['Best Picture'], 'bafta': ['Best Film'], 'cannes': ["Palme d'Or", 'Grand Prix (top prize)'], 'actor': ['Best Cast'],
    'razzies': ['Worst Picture'],
}
OSCAR_NAMES = {
    'ACTOR IN A LEADING ROLE': 'Best Actor', 'ACTRESS IN A LEADING ROLE': 'Best Actress', 'ACTOR IN A SUPPORTING ROLE': 'Best Supporting Actor',
    'ACTRESS IN A SUPPORTING ROLE': 'Best Supporting Actress', 'BEST PICTURE': 'Best Picture', 'UNIQUE AND ARTISTIC PICTURE': 'Best Unique and Artistic Picture',
    'ANIMATED FEATURE FILM': 'Best Animated Feature', 'ART DIRECTION': 'Best Production Design', 'DIRECTING': 'Best Director', 'DOCUMENTARY (Feature)': 'Best Documentary Feature',
    'DOCUMENTARY (Short Subject)': 'Best Documentary Short', 'INTERNATIONAL FEATURE FILM': 'Best International Feature', 'SPECIAL FOREIGN LANGUAGE FILM AWARD': 'Honorary Foreign Language Film Award',
    'MUSIC (Original Score)': 'Best Original Score', 'MUSIC (Original Song Score or Adaptation Score)': 'Best Song Score or Adaptation', 'MUSIC (Original Song)': 'Best Original Song',
    'SHORT FILM (Animated)': 'Best Animated Short', 'SHORT FILM (Live Action)': 'Best Live Action Short', 'SOUND MIXING': 'Best Sound', 'SOUND RECORDING': 'Best Sound',
    'WRITING (Adapted Screenplay)': 'Best Adapted Screenplay', 'WRITING (Original Screenplay)': 'Best Original Screenplay', 'WRITING (Original Story)': 'Best Story',
    'HONORARY AWARD': 'Honorary Award', 'SPECIAL AWARD': 'Honorary Award', 'AWARD OF COMMENDATION': None,
}
CRITICS_NAMES = {
    'Best Composer': 'Best Score', 'Best Documentary Feature': 'Best Documentary', 'Best Feature Documentary': 'Best Documentary', 'Best Comedy Movie': 'Best Comedy',
    'Best Actor in a Comedy Movie': 'Best Actor in a Comedy', 'Best Actress in a Comedy Movie': 'Best Actress in a Comedy',
    'Best Screenplay Adaptation': 'Best Adapted Screenplay', 'Best Screenplay – Adaptation': 'Best Adapted Screenplay', 'Best Screenplay – Adapted': 'Best Adapted Screenplay',
    'Best Screenplay – Original': 'Best Original Screenplay', 'Best Writer': 'Best Screenplay', 'Best Makeup': 'Best Hair and Makeup', 'Best Cast': 'Best Acting Ensemble',
    'Best Casting and Ensemble': 'Best Acting Ensemble', 'Best Special Family Film Award': 'Best Family Film', 'Best Soundtrack': None,
    'Best Young Actor': 'Best Young Performer', 'Best Young Actress': 'Best Young Performer', 'Best Young Actor/Actress': 'Best Young Performer',
    'Best Child Performance': 'Best Young Performer', 'Best Child Performer': 'Best Young Performer',
}
# Winners whose category can't be read from the page.
UNNAMED = {
    ('critics', '9', 'In America (film)'): 'Best Screenplay', ('critics', '9', 'Finding Nemo'): 'Best Animated Feature', ('critics', '9', 'Capturing the Friedmans'): 'Best Documentary',
    ('critics', '9', 'Pirates of the Caribbean: The Curse of the Black Pearl'): 'Best Family Film', ('critics', '9', 'A Mighty Wind (film)'): 'Best Song', ('critics', '9', 'A Mighty Wind'): 'Best Song',
}

# Films whose IMDb number isn't on Wikidata.
NUMBERS = {
    ('razzies', '6', '?Savage Island'): 'tt0089964', ('razzies', '42', 'Diana (musical)'): 'tt12885272',
    ('razzies', '45', '?Shadow Land'): 'tt31956123', ('razzies', '45', '?Strangers'): 'tt32001482',
}

# Films named after these words didn't win. They are what the winner was copied from.
RELATED = r'(?i)rip-off|remake of|based (?:up)?on|referring to'


def ask(url, **parameters):
    request = urllib.request.Request(url, urllib.parse.urlencode(parameters).encode(), {'User-Agent': AGENT, 'Accept': 'application/json'})
    for wait in (30, 90, None):
        try:
            with urllib.request.urlopen(request, timeout=90) as answer:
                return json.load(answer)
        except (OSError, ValueError) as error:  # Includes timeouts and error pages.
            print('No answer:', error)
            if wait is None:
                raise
            time.sleep(wait)


def wikipedia(titles, **parameters):
    """Every page found, and the name each title we asked for leads to."""
    pages, names = {}, {}
    for start in range(0, len(titles), 50):
        more = {}
        while True:
            answer = ask('https://en.wikipedia.org/w/api.php', action='query', format='json', formatversion=2, redirects=1,
                         titles='|'.join(titles[start:start + 50]), **parameters, **more)
            for step in ('normalized', 'redirects'):
                names.update({change['from']: change['to'] for change in answer['query'].get(step, [])})
            for page in answer['query'].get('pages', []):
                if not page.get('missing'):
                    pages.setdefault(page['title'], {}).update(page)
            more = answer.get('continue')
            time.sleep(1)
            if not more:
                break
    return pages, names


def clean(text):
    text = re.sub(r'<!--.*?-->|<ref[^>]*/>|<ref.*?</ref>', '', text, flags=re.S)
    text = re.sub(r'\[\[(File|Image):(\[\[.*?\]\]|[^\[\]])*\]\]', '', text)
    text = re.sub(r'\{\{award category\|[^|{}]*\|([^{}]*)\}\}', r'\n@@\1\n', text, flags=re.I)
    text = re.sub(r'\{\{(?:nowrap|nobold|small|no wrap|nobreak)\|((?:[^{}]|\{\{[^{}]*\}\})*)\}\}', r'\1', text, flags=re.I)
    for _ in range(4):
        text = re.sub(r'\{\{[^{}]*\}\}', '', text)
    return re.sub(r'<br\s*/?>', ' / ', text, flags=re.I)


def plain(text):
    text = re.sub(r'\[\[(?:[^|\]]*\|)?([^\]]*)\]\]', r'\1', text)
    return re.sub(r'\s+', ' ', re.sub(r"'{2,}|<[^>]+>|&nbsp;", ' ', text)).strip(' :')


def cell(text):
    """A table cell without the settings in front of it."""
    return re.sub(r'^[^\[{|]*\|(?!\|)', '', text)


def winners(text):
    """Yields (section, category, line) for every winner on a ceremony's page."""
    section = category = ''
    headers, column, in_header, table, label = [], 0, False, False, ''
    for line in clean(text).split('\n'):
        line = line.strip()
        heading = re.fullmatch(r'(={2,})\s*(.*?)\s*\1', line)
        if heading:
            section, category = plain(heading[2]), ''
        elif line.startswith('{|'):
            headers, column, in_header, table, label = [], 0, False, True, ''
        elif line.startswith('|}'):
            table = False
        elif line.startswith('@@'):  # A category named inside the winner's cell.
            category = plain(line[2:])
        elif line.startswith('|-'):
            column, in_header = 0, False
        elif table and line.startswith('!'):
            if not in_header:
                headers, in_header = [], True
            headers += [plain(cell(part)) for part in line[1:].split('!!')]
        elif table and line.startswith('|') and not line.startswith('|+'):
            for part in line[1:].split('||'):
                category = headers[column] if column < len(headers) else ''
                column += 1
                if {'Recipient', 'Nominees'} & set(headers[1:]):  # The Razzies name the category in the first column.
                    if column == 1 and "'''" in cell(part) and "''" not in cell(part).replace("'''", ''):
                        label = plain(cell(part))
                        continue
                    category = label
                if "'''" in cell(part):
                    yield section, category, cell(part)
        elif re.match(r"\*+\s*'''[^\[\]']*'''\s*:?\s*$", line):  # "Best Actor:" with the winner on the next line.
            category = plain(line.lstrip('*'))
        elif table and "'''" in line or line.startswith('*') and not table and category:
            yield section, category, line.lstrip('* ')


def films(line, links):
    """The film titles in a line. Titles are in italics and usually link to their page."""
    line = line.replace("'''''", "''").replace("'''", '')
    for part in re.findall(r"''(.+?)''", line):
        linked = [link.split('#')[0] for link in re.findall(r'\[\[([^|\]]+)', part)]
        yield from linked or [links.get(plain(part), '?' + plain(part))]


def from_wikipedia():
    """Every winner on the ceremony pages, with the film's IMDb numbers."""
    rows = []
    for group, names in PAGES.items():
        wanted = {}
        for number in range(1, 61):
            ending = 'th' if 10 < number % 100 < 14 else {1: 'st', 2: 'nd', 3: 'rd'}.get(number % 10, 'th')
            wanted.update({name.format(f'{number}{ending}'): number for name in names})
        pages, redirects = wikipedia(list(wanted), prop='revisions', rvprop='content', rvslots='main')
        done = set()
        for title, number in wanted.items():
            page = pages.get(redirects.get(title, title))
            if not page or page['title'] in done or 'revisions' not in page:
                continue
            done.add(page['title'])
            text = page['revisions'][0]['slots']['main']['content']
            links = {plain(shown or target): target.split('#')[0] for target, shown in re.findall(r"''\[\[([^|\]]+)(?:\|([^\]]*))?\]\]''", text)}
            found = [(group, str(number), section, category, film, plain(line)[:160]) for section, category, line in winners(text)
                     for film in films(re.split(RELATED, line)[0] if group == 'razzies' else line, links)]
            print(page['title'], len(found))
            rows += found

    titles = sorted({row[4] for row in rows if not row[4].startswith('?')})
    pages, redirects = wikipedia(titles, prop='pageprops', ppprop='wikibase_item')
    items = {}
    for title in titles:
        target = redirects.get(title, title)
        page = pages.get(redirects.get(target, target))
        if page:
            items[title] = page.get('pageprops', {}).get('wikibase_item')
    ids = sorted({item for item in items.values() if item})
    imdb = {}
    for start in range(0, len(ids), 300):
        query = 'SELECT ?film ?imdb { VALUES ?film { %s } ?film wdt:P345 ?imdb }' % ' '.join(f'wd:{item}' for item in ids[start:start + 300])
        for row in ask('https://query.wikidata.org/sparql', query=query, format='json')['results']['bindings']:
            imdb.setdefault(row['film']['value'].rsplit('/', 1)[-1], set()).add(row['imdb']['value'])
        time.sleep(1)
    print(len(rows), 'wins,', len(titles), 'titles,', len(imdb), 'with an IMDb number')
    header = ['group', 'ceremony', 'section', 'category', 'film', 'imdb', 'line']
    return [dict(zip(header, [*row[:5], ' '.join(sorted(imdb.get(items.get(row[4]), ()))), row[5]])) for row in rows]


def table(address, separator=','):
    for wait in (30, 90, None):
        try:
            with urllib.request.urlopen(urllib.request.Request(address, headers={'User-Agent': AGENT}), timeout=180) as answer:
                return list(csv.DictReader(io.StringIO(answer.read().decode('utf-8')), delimiter=separator))
        except OSError as error:
            print('No answer:', error)
            if wait is None:
                raise
            time.sleep(wait)


def oscar(name):
    if name in OSCAR_NAMES:
        return OSCAR_NAMES[name]
    if name.startswith('SCIENTIFIC'):
        return None
    if name.startswith('SPECIAL ACHIEVEMENT'):
        return 'Special Achievement Award'
    base, _, kind = name.partition(' (')
    if base in OSCAR_NAMES:
        base = OSCAR_NAMES[base]
    else:
        base = 'Best ' + base.title().replace(' And ', ' and ')
    kind = kind.rstrip(')').replace('-and-', ' and ')
    return f'{base}, {kind}' if kind else base


def globe(name):
    name = name.replace('Best Motion Picture – Non-English Language', 'Best Non-English Language Film').replace('Best Motion Picture – ', 'Best Picture, ')
    return name.replace(' in a Motion Picture – ', ', ').replace(' – Motion Picture', '').replace(' in a Leading Role', '').replace(' – ', ', ').replace(' Feature Film', ' Feature')


def bafta(name):
    if name in ('60 Seconds of Fame', 'Certificate of Merit'):
        return None
    return name.replace(' in a Leading Role', '').replace('Best Actor in a Supporting Role', 'Best Supporting Actor').replace('Best Actress in a Supporting Role', 'Best Supporting Actress')


def cannes(name):
    if re.search(r'Mention|Tribute|Distinction|best selection|participation', name):
        return None
    return 'Grand Prix (top prize)' if name == 'Grand Prix du Festival International du Film' else name


def actor(name):
    if 'Stunt' in name:
        return 'Best Stunt Ensemble'
    if 'Cast' in name:
        return 'Best Cast'
    person = 'Actress' if 'Female' in name else 'Actor'
    return f'Best {person}' if 'Leading' in name else f'Best Supporting {person}' if 'Supporting' in name else name


def razzie(row):
    """The category's name, or None for awards that say nothing about this film."""
    name = re.sub(r'\s*/?\s*\([^)]*\)$|^The (?=Barry)', '', row['category']).replace(' Or ', ' or ')
    if row['section'].startswith('Box office') or re.search(r'Redeemer|Career Achievement|(Actor|Actress|Star) of the (Decade|Century)', name):
        return None
    return name


def collect(pages):
    """Returns {IMDb number: {award: {category}}}."""
    films = {}

    def add(numbers, group, category):
        for number in re.findall(r'tt\d+', numbers):
            if category:
                films.setdefault(number, {}).setdefault(group, set()).add(category)

    for row in table(OSCARS, '\t'):
        if row['Winner'] == 'True':
            add(row['FilmId'], 'oscars', oscar(row['CanonicalCategory']))
    names = {'Golden Globes': ('globes', globe), 'BAFTA': ('bafta', bafta), 'Cannes': ('cannes', cannes)}
    for row in table(OTHERS):
        if row['scope'] == 'main' and row['result'] == 'won' and row['work_type'] == 'film' and row['award'] in names:
            group, tidy = names[row['award']]
            add(row['imdb'], group, tidy(row['category']))
    for row in pages:
        if row['section'] == 'Television' or re.search(r'Series|Television|TV|Talk Show', row['category']):
            continue
        category = row['category'] or UNNAMED.get((row['group'], row['ceremony'], row['film']))
        if row['group'] == 'razzies':
            category = razzie(row)
        elif category:
            category = actor(category) if row['group'] == 'actor' else CRITICS_NAMES.get(category, category)
        add(row['imdb'] or NUMBERS.get((row['group'], row['ceremony'], row['film']), ''), row['group'], category)
    return films


ORDER = ['Picture', 'Film', 'Palme', 'Grand Prix', 'Direct', 'Actor', 'Actress', 'Supporting', 'Cast', 'Ensemble', 'Screenplay', 'Story']


def order(group, names):
    def place(name):
        kind = 'Supporting' if 'Supporting' in name else next((word for word in ORDER if word in name and 'Editing' not in name), None)
        return (name not in TOP[group], ORDER.index(kind) if kind else len(ORDER), name)
    return sorted(names, key=place)


def write(films):
    """One line per award with its categories, then one line per film with the numbers of the categories it won."""
    lines, places = [], {}
    for group in MIN_FILMS:
        names = order(group, {name for won in films.values() for name in won.get(group, ())})
        places[group] = {name: str(place) for place, name in enumerate(names)}
        lines.append(f'{group} ' + '|'.join('*' * (name in TOP[group]) + name for name in names))
    for film in sorted(films, key=lambda number: int(number[2:])):
        won = [f'{group}:' + ','.join(sorted((places[group][name] for name in films[film][group]), key=int)) for group in MIN_FILMS if films[film].get(group)]
        lines.append(' '.join([film, *won]))
    return '\n'.join(lines) + '\n'


def read(text):
    names, films = {}, {}
    for line in text.strip().split('\n'):
        first, _, rest = line.partition(' ')
        if first in MIN_FILMS:
            names[first] = [name.lstrip('*') for name in rest.split('|')]
        elif first:
            films[first] = {group: {names[group][int(place)] for place in places.split(',')} for group, places in (won.split(':') for won in rest.split(' '))}
    return films


def update(old, new, checked):
    """Adds the new wins to the old list. Returns the list, the wins added, and what needs checking."""
    result = {film: {group: set(names) for group, names in won.items()} for film, won in new.items()}
    findings = []
    for film, won in old.items():
        for group, names in won.items():
            lost = {name for name in names - new.get(film, {}).get(group, set()) if f'{film} {group} {name}' not in checked}
            if lost:  # The old wins stay as they were until a person has looked.
                result.setdefault(film, {})[group] = set(names)
                findings += [f'{film} {group} {name}' for name in sorted(lost)]
    added = [f'{film} {group} {name}' for film, won in result.items() for group, names in won.items() for name in sorted(names - old.get(film, {}).get(group, set()))]
    return result, added, findings


def main():
    if len(sys.argv) > 1:  # Winners read from Wikipedia earlier, for testing.
        with open(sys.argv[1], encoding='utf-8') as file:
            pages = list(csv.DictReader(file))
    else:
        pages = from_wikipedia()
    new = collect(pages)
    totals = {group: sum(group in won for won in new.values()) for group in MIN_FILMS}
    print(totals)
    if any(totals[group] < least for group, least in MIN_FILMS.items()):
        sys.exit('That is too few, so nothing was changed.')

    old = {}
    if os.path.exists(DATA):
        with open(DATA, encoding='utf-8') as file:
            old = read(file.read())
    with open(CHECKED, encoding='utf-8') as file:
        checked = {line.strip() for line in file if line.strip() and not line.startswith('#')}
    films, added, findings = update(old, new, checked)
    print(len(added), 'added:', *added[:300], sep='\n  ')
    print(len(findings), 'to check:', *findings, sep='\n  ')
    known = {group for won in old.values() for group in won}  # An award that is new to the list comes with all its wins.
    if old and sum(win.split(' ')[1] in known for win in added) > MAX_NEW:
        sys.exit('That is too many at once, so nothing was changed.')

    text = write(films)
    with open(DATA, 'w', encoding='utf-8') as file:
        file.write(text)
    with open(SCRIPT, encoding='utf-8') as file:
        before, _, after = file.read().split('`')
    with open(SCRIPT, 'w', encoding='utf-8') as file:
        file.write(f'{before}`\n{text}`{after}')
    if findings:
        with open(os.path.join(ROOT, 'report.md'), 'w', encoding='utf-8') as file:
            file.write('These wins are gone from the sources. They were kept in our list.\n\n')
            file.writelines(f'- `{finding}` ([IMDb](https://www.imdb.com/title/{finding.split(" ")[0]}/))\n' for finding in findings)
            file.write('\nTo remove one, add the marked text to `data/awards-checked.txt`.\n')


if __name__ == '__main__':
    main()
