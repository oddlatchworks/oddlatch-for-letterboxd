# Oddlatch for Letterboxd

Oddlatch adds the small things Letterboxd is missing, each with its own on and off switch.

It started with actor pages. They list everything a person is credited in, including documentaries, archive footage and behind-the-scenes shorts, which can keep you from ever reaching 100% of a filmography. Oddlatch sorts those out and shows your real progress.

Oddlatch works in Firefox, Chrome, Edge and Brave.

## Install

- **Firefox:** [get Oddlatch from Firefox Add-ons](https://addons.mozilla.org/firefox/addon/oddlatch-for-letterboxd/)
- **Chrome, Edge or Brave:** [get Oddlatch from the Chrome Web Store](https://chromewebstore.google.com/detail/oddlatch-for-letterboxd/bkcmpaaijhmcaicdiioblehdmcomkeml). Edge may ask you to allow extensions from other stores first.

Then open [Letterboxd](https://letterboxd.com). The Oddlatch icon is in the menu at the top. New versions install by themselves.

You need a computer with Firefox 142 or newer, or Chrome, Edge or Brave 121 or newer.

<details>
<summary><b>Install it by hand instead</b></summary>

If you loaded Oddlatch by hand before, remove that copy when you install it from a store, so you don't have it twice.

### Chrome, Edge or Brave

1. **[Download oddlatch-chrome.zip](https://github.com/oddlatchworks/oddlatch-for-letterboxd/releases/latest/download/oddlatch-chrome.zip)** and extract it. Put the `oddlatch-chrome` folder somewhere it can stay, such as Documents.
2. Open a new tab, paste `chrome://extensions` into the address bar and press Enter.
3. Turn on **Developer mode**.
4. Click **Load unpacked** and choose the `oddlatch-chrome` folder.
5. Open [Letterboxd](https://letterboxd.com). The Oddlatch icon is in the menu at the top.

**Good to know**

- Oddlatch stays installed when you close the browser. If you move or delete the folder, it stops working.
- To update, download the zip again, replace the files in the folder with the new ones, and click the reload arrow on the Oddlatch card in `chrome://extensions`. Your settings are kept.
- If the browser says the manifest file is missing, choose the folder that has `manifest.json` directly inside it.

### Firefox

1. **[Download oddlatch.zip](https://github.com/oddlatchworks/oddlatch-for-letterboxd/releases/latest/download/oddlatch.zip)** and leave it zipped.
2. Open a new tab, paste `about:debugging#/runtime/this-firefox` into the address bar and press Enter.
3. Click **Load Temporary Add-on** and choose the `oddlatch.zip` you downloaded.
4. Open [Letterboxd](https://letterboxd.com). The Oddlatch icon is in the menu at the top.

**Good to know**

- Firefox removes add-ons loaded this way when it closes. To get Oddlatch back, repeat steps 2 and 3.
- To update, download the zip again and repeat the steps.
- If Firefox says the file "does not contain a valid manifest", you have the source code from the green **Code** button. Use the link in step 1 instead.

</details>

## Features

### Actor pages

![The Roles card with true completion and runtime left, and hover labels for a performance and a narrator](images/actor-pages.png)

- **Role filter.** A **Roles** card in the right column shows, fades or hides films where the actor appears as themselves, as a narrator, or in archive footage. Hosting and films with no role listed each have their own setting. Click a count to see only those films, along with your progress for that group.
- **True completion.** See how much of an actor's work you have watched, counting performances only.
- **Poster buttons.** Hover over a poster to count a film as a performance or take it out. Your choices always win and can be undone.
- **Hover label.** Point at a poster and the character is front and center. The color shows how the film is counted: green for a performance, orange for self, narrator or archive, purple for host or presenter, and blue for no role listed.

### Browsing

![The list filters, the official lists and a random film pick](images/browsing.png)

![Collections with their progress, the finished ones faded](images/collections.png)

![The List size card on a page of popular lists, hiding lists over 150 films](images/list-size.png)

- **List filters.** Filter any list or watchlist by country, language, runtime and theme from a card in its right column, together with Letterboxd's own filters, and pick a random film from what is left. The settings can hide any of Letterboxd's own list filters you don't use.
  - *Why does Runtime load for a while and then reload the page?* Letterboxd can sort a list by length, but it has no filter for it, so Oddlatch has to work out which films fit. Sorted by shortest or longest first, that takes a few quick lookups. With any other sort, those films are spread all over the list, so Oddlatch goes through its pages and gathers them. Then it reloads the page once, because Letterboxd only draws its posters while a page is loading. A message shows how far along it is, and the × beside Runtime cancels it.
  - *How long does it take?* Short lists take a moment. On a list with thousands of films, it can take half a minute or so. What it found is remembered for ten minutes, so the next pages are quicker.
  - *Why only one country, language or theme at a time?* That is all Letterboxd accepts.
- **Collection progress.** See how much of each collection you have watched, right on the [Collections](https://letterboxd.com/collections/popular/) page. Films that aren't out yet don't count, and collections you have finished fade. You can turn the fading off.
- **List size.** Hide lists with more films than you want on popular lists, search results and other pages of lists, so "every film ever made" stays out of the way. You can set a minimum too. Your limits are kept, and your own lists always stay.
- **Official lists.** The **Rating** menu on the Films page gets more of Letterboxd's official top lists: most fans, highest heart rate, and the best by decade, director, format and genre. Each official list also gets a card in the right column with all of them, so you can go straight from one to the next.
- **Random film.** Pick a random film on your watchlist, on lists, and on cast and crew pages, and see its poster right there. Choose from all films, only unwatched ones, or only ones you have watched. Your own watchlist just has the button. On actor pages it sticks to performances.

### Cast and crew pages

![The runtime left card and a chart of your ratings](images/cast-and-crew.png)

- **Runtime left.** Click **Add up runtime left** to see how many hours it would take to watch the rest of a person's films. On actor pages it follows the role filter, so it counts performances only.
  - *Why is it a button, and why is it slow?* Letterboxd only gives a film's length one film at a time. To go easy on it, Oddlatch looks up about two a second, only when you ask, and stops if Letterboxd wants it to slow down. For someone with 200 films, that takes a couple of minutes the first time. Lengths are kept, so films are never looked up twice, and you can stop and continue later.
- **Your ratings.** A chart of how you rated the films of an actor, director or anyone else in the cast or crew, with your average. On actor pages it follows the role filter, so documentaries and archive footage don't skew it.

### Film pages

![Parasite with its age, Criterion number, award wins, list of Oscars and length in hours and minutes](images/film-pages.png)

- **Age rating.** See a film's age rating in your country beside its year, such as PG-13 in the USA or 15 in the UK. It goes by your browser's language, and you can pick another country in the settings. If a film has no rating there, you see the American one, marked USA. The ratings come from the film's own Releases tab, so nothing is looked up.
- **Award wins.** See how many Oscars, Golden Globes, Critics' Choice, BAFTA, Cannes and Actor Awards a film won, and its Razzies for the worst films, under its poster. Point at an icon to see what for, with a top prize in gold. New winners are downloaded once a week in awards season (January to June) and once a month after that, and [the sources are listed here](data/awards-sources.md).
- **Criterion spine number.** See a film's number in the Criterion Collection, under its poster. Films that only come in a box set show the number of the set. Click it to open the film on criterion.com. The list comes from Wikidata, and new numbers are downloaded once a week.
- **Film length.** See the length in hours and minutes. Choose in the settings whether it is always there or appears when you point at it.
- **Link colors.** The IMDb and TMDB links are in their own colors, on cast and crew pages too, and the flag for reporting a film is red.
- **Release anniversary.** See how many years ago a film came out, under its poster. The cake is green for this year's films, silver at 25 years, gold at 50, diamond blue at 75 and a rainbow shimmer at 100. On the anniversary itself, it glows.

### Header

![Film suggestions while typing "alien" in the search bar](images/search.png)

- **Search suggestions.** See matching films as you type in the search bar at the top, and go straight to the one you want.

### Network

![People who follow you back on a Following page](images/network.png)

- **Follows you.** See who follows you back, right beside their follower counts on Following and Followers pages.

### Writing

![The text toolbar above the review box](images/writing.png)

- **Text toolbar.** Format reviews, comments, list descriptions and list notes with buttons for bold, italic, links and quotes, or with Ctrl+B, Ctrl+I and Ctrl+K. Preview them before you save.

## Settings

![The settings panel with a switch for each feature](images/settings.png)

Click the Oddlatch icon at the top of Letterboxd to slide the settings in from the right. Changes show right away without a refresh. You can hide the icon and use the Oddlatch button in the browser toolbar instead.

## How films are sorted

| Credit | Documentary | Not a documentary |
|---|---|---|
| A character | Performance | Performance |
| Self, narrator, or archive footage | Self, narrator & archive | Self, narrator & archive |
| Host or presenter | Host or presenter | Host or presenter |
| The actor's own name | Self, narrator & archive | Performance |
| Role cut short by Letterboxd | Self, narrator & archive | Performance, unless the visible part says "Self" |
| No role listed | Self, narrator & archive | No role listed |

A character who is only called "Narrator", like the lead in Fight Club, still counts as a performance. If Oddlatch gets another one wrong, the button on the poster fixes it.

## Roadmap

Ideas for future versions, grouped by how much work they take. The order can change, and there are no dates.

### Small touches

- **Hide ratings until you've watched.** Keep a film's average and its ratings chart out of sight until you have seen it.
- **Thoughtful reviews first.** Set a minimum length, so one-line jokes don't crowd out the reviews you want to read. Your friends' reviews always stay.
- **Clickable ratings chart.** Click a bar in the chart of your ratings on cast and crew pages to see the films you gave that rating.
- **A smoother Runtime filter.** Apply it without reloading the page.
- **Search from anywhere.** Highlight a film title on any website and right-click to find it on Letterboxd, or right-click an IMDb link to go straight to the film.

### New features

- **People in search suggestions.** Find actors, directors and other cast and crew as you type in the search bar, not only films.
- **Search inside lists and tags.** Find a film in a long list without scrolling through it.
- **Friends' average.** See the average rating from the people you follow on film pages.
- **Not interested.** Hide films you never want to see from lists and browsing pages.

### Bigger projects

- **Review rescue.** Get your text back if the page closes or crashes while you are writing.
- **Watchlist notes.** Add a private note to a film, so you remember why it's on your watchlist.
- **Filter by list.** Pick a few lists and see which films on your watchlist, or among your watched films, are on them, and which are on the most.
- **Ratings from other sites.** See a film's IMDb, Rotten Tomatoes and Metacritic scores under its Letterboxd rating. Optional, and off until you turn it on.

Have an idea? [Open an issue](https://github.com/oddlatchworks/oddlatch-for-letterboxd/issues).

## Privacy

Oddlatch has no server, no analytics and no ads. Your settings and choices stay in your browser. See [PRIVACY.md](PRIVACY.md) for the details, including what it may load from Letterboxd and GitHub.

## Development

For Firefox, the extension is the `src` folder as it stands. For Chrome, `python tools/chrome.py` packs the same code into `oddlatch-chrome.zip` with a Chrome manifest and icons. With [Node.js](https://nodejs.org) installed, run the role tests with:

```
node test/roles.test.js
```

## License

[MIT](LICENSE)

Oddlatch is an independent project. It is not affiliated with or endorsed by Letterboxd.
