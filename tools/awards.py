"""Collects the films that won major awards from Wikidata, one line per film and category."""
import csv, io, json, os, re, sys, time, urllib.parse, urllib.request

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
DATA = os.path.join(ROOT, 'data', 'awards-wikidata.csv')
AGENT = 'OddlatchBot/1.0 (https://github.com/oddlatchworks/oddlatch-for-letterboxd)'
OSCARS = 'https://raw.githubusercontent.com/datasets/academy-award-winners/main/data/films.csv'

# Every name Wikidata may use for an award as a whole, or for whoever hands it out.
GROUPS = {
    'oscars': ['Academy Awards', 'Academy Award', 'Academy of Motion Picture Arts and Sciences'],
    'globes': ['Golden Globes', 'Golden Globe Awards', 'Golden Globe Award', 'Golden Globe', 'Hollywood Foreign Press Association'],
    'critics': ["Critics' Choice Awards", "Critics' Choice Movie Awards", "Critics' Choice Movie Award", "Critics' Choice Award",
                "Critics’ Choice Movie Awards", 'Broadcast Film Critics Association Awards', 'Broadcast Film Critics Association Award',
                'Broadcast Film Critics Association', 'Critics Choice Association'],
    'bafta': ['British Academy Film Awards', 'British Academy Film Award', 'BAFTA Awards', 'BAFTA Award', 'BAFTA Film Awards',
              'British Academy of Film and Television Arts'],
    'cannes': ['Cannes Film Festival', 'Cannes Festival'],
    'actor': ['Actor Awards', 'Screen Actors Guild Awards', 'Screen Actors Guild Award', 'SAG Awards', 'Screen Actors Guild', 'SAG-AFTRA'],
}
AWARDS = '''SELECT DISTINCT ?award ?name WHERE {
  VALUES ?label { %s }
  { ?parent rdfs:label ?label . } UNION { ?parent skos:altLabel ?label . }
  %s
  ?award rdfs:label ?name . FILTER(LANG(?name) = "en")
}'''
LINKS = ['?award wdt:P31|wdt:P279|wdt:P361|wdt:P1027 ?parent .',
         '?award wdt:P31|wdt:P279|wdt:P361 ?between . ?between wdt:P31|wdt:P279|wdt:P361 ?parent .']
WINS = '''SELECT DISTINCT ?award ?film WHERE {
  VALUES ?award { %s }
  { ?film wdt:P166 ?award . FILTER NOT EXISTS { ?film wdt:P31 wd:Q5 . } }
  UNION { ?win ps:P166 ?award ; pq:P1686 ?film . FILTER NOT EXISTS { ?win wikibase:rank wikibase:DeprecatedRank . } }
}'''
FILMS = '''SELECT ?film ?title ?letterboxd ?imdb (MIN(YEAR(?date)) AS ?year) WHERE {
  VALUES ?film { %s }
  OPTIONAL { ?film wdt:P6127 ?letterboxd . }
  OPTIONAL { ?film wdt:P345 ?imdb . }
  OPTIONAL { ?film wdt:P577 ?date . }
  OPTIONAL { ?film rdfs:label ?title . FILTER(LANG(?title) = "en") }
} GROUP BY ?film ?title ?letterboxd ?imdb'''


def ask(query):
    request = urllib.request.Request('https://query.wikidata.org/sparql', urllib.parse.urlencode({'query': query}).encode(),
                                     {'User-Agent': AGENT, 'Accept': 'application/sparql-results+json'})
    for wait in (30, 90, None):
        try:
            with urllib.request.urlopen(request, timeout=90) as answer:
                rows = json.load(answer)['results']['bindings']
                return [{name: cell['value'].rsplit('/entity/', 1)[-1] for name, cell in row.items()} for row in rows]
        except (OSError, ValueError) as error:  # Includes timeouts and error pages.
            print('Wikidata did not answer:', error)
            if wait is None:
                raise
            time.sleep(wait)


def main():
    wins = set()
    for group, names in GROUPS.items():
        labels = ' '.join(f'"{name}"@en' for name in names)
        awards = {row['award']: row['name'] for link in LINKS for row in ask(AWARDS % (labels, link))}
        print(group, len(awards), 'possible categories')
        found, listed = set(), sorted(awards)
        for start in range(0, len(listed), 40):
            rows = ask(WINS % ' '.join(f'wd:{award}' for award in listed[start:start + 40]))
            found |= {(group, row['award'], awards[row['award']], row['film']) for row in rows if re.fullmatch(r'Q\d+', row['film'])}
            time.sleep(1)
        print(group, len(found), 'wins in', len({award for _, award, _, _ in found}), 'categories')
        if not found:
            sys.exit('That is too few, so nothing was changed.')
        wins |= found

    # Our list of Oscar winners has no film addresses, so those films are looked up as well.
    with urllib.request.urlopen(urllib.request.Request(OSCARS, headers={'User-Agent': AGENT}), timeout=60) as answer:
        oscars = {row['film_id'] for row in csv.DictReader(io.StringIO(answer.read().decode('utf-8')))}
    wins |= {('oscar-list', '', '', film) for film in oscars if re.fullmatch(r'Q\d+', film)}

    ids = sorted({film for *_, film in wins}, key=lambda film: int(film[1:]))
    details = {}
    for start in range(0, len(ids), 300):
        for row in ask(FILMS % ' '.join(f'wd:{film}' for film in ids[start:start + 300])):
            film = details.setdefault(row['film'], {'title': set(), 'year': set(), 'letterboxd': set(), 'imdb': set()})
            for name, values in film.items():
                if row.get(name):
                    values.add(row[name])
        time.sleep(1)
    print(len(ids), 'films,', sum(bool(film['letterboxd']) for film in details.values()), 'with a Letterboxd address')

    with open(DATA, 'w', encoding='utf-8', newline='') as file:
        out = csv.writer(file, lineterminator='\n')
        out.writerow(['group', 'award', 'name', 'film', 'title', 'year', 'letterboxd', 'imdb'])
        for group, award, name, film in sorted(wins):
            known = details.get(film, {})
            out.writerow([group, award, name, film, *('|'.join(sorted(known.get(field, ()))) for field in ('title', 'year', 'letterboxd', 'imdb'))])


if __name__ == '__main__':
    main()
