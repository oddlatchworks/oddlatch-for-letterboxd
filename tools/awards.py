"""Collects Critics' Choice and Actor Award (SAG) winners from Wikipedia, one line per film and category."""
import csv, json, os, re, sys, time, urllib.parse, urllib.request

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
DATA = os.path.join(ROOT, 'data', 'awards-wikidata.csv')
AGENT = 'OddlatchBot/1.0 (https://github.com/oddlatchworks/oddlatch-for-letterboxd)'
PAGES = {'critics': ["{} Critics' Choice Awards"], 'actor': ['{} Screen Actors Guild Awards', '{} Actor Awards']}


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
    headers, column, in_header, table = [], 0, False, False
    for line in clean(text).split('\n'):
        line = line.strip()
        heading = re.fullmatch(r'(={2,})\s*(.*?)\s*\1', line)
        if heading:
            section, category = plain(heading[2]), ''
        elif line.startswith('{|'):
            headers, column, in_header, table = [], 0, False, True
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


def main():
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
            found = [(group, number, section, category, film, plain(line)[:160])
                     for section, category, line in winners(text) for film in films(line, links)]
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
    if len(rows) < 500:
        sys.exit('That is too few, so nothing was changed.')

    with open(DATA, 'w', encoding='utf-8', newline='') as file:
        out = csv.writer(file, lineterminator='\n')
        out.writerow(['group', 'ceremony', 'section', 'category', 'film', 'imdb', 'line'])
        out.writerows([*row[:5], ' '.join(sorted(imdb.get(items.get(row[4]), ()))), row[5]] for row in rows)


if __name__ == '__main__':
    main()
