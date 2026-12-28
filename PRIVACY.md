# Privacy

Oddlatch does not collect, sell or share your data. It has no server, no analytics and no ads.

## What it stores

Everything below is saved in your browser's extension storage and never sent anywhere by Oddlatch:

- Your settings, including which features are on and your list size limits
- Films you moved in or out of performances
- Roles and documentary checks for actors you have opened, so they are not looked up again
- Your Letterboxd username and which of a person's films you have watched, used to work out your completion and the runtime left
- Letterboxd's lists of countries and languages, for the list filters
- The lengths of films you had it add up, and for which people, for runtime left
- Which films are in the collections you have come across, for collection progress
- The latest lists of award winners and Criterion spine numbers, which are the same for everyone

The count you last clicked for an actor, and the runtime you last picked for a list, are remembered until you close the tab. **Clear cached data** in the settings removes the saved roles, documentary checks, watched films, film lengths, countries, languages, collections, award winners and Criterion list, and keeps your settings and the films you moved. Removing Oddlatch deletes its extension storage.

## What it loads

Oddlatch reads the Letterboxd actor and film pages you open. When you open an actor page, it may also load these pages from letterboxd.com:

- **The actor's documentary list**, when a role is unclear. The answer is kept for 90 days.
- **Your own list of watched films with that actor**, when you are signed in. This happens at most once a day per actor unless your watched count changes. The list can span up to five pages. The same goes for directors and the rest of the crew, for runtime left.

When you click **Add up runtime left** on a cast or crew page, it asks Letterboxd which of that person's films you have watched, and then for the length of each one you haven't, about two a second, until it is done or you stop it. A length is kept, so it is not looked up again. A film without one is looked up again after 30 days at the earliest, and only when you click.

When you click **Pick a random film**, it may load up to six other pages of the watchlist or list you are on, and it may ask Letterboxd which of those films you have watched, the same way Letterboxd's own posters do. It also loads the poster of the film it picked, from Letterboxd's image server (ltrbxd.com). The answers are forgotten when you leave the page.

When you open the **Country** or **Language** menu on a list or watchlist, it loads Letterboxd's own page of countries and languages, at most once a month for each menu.

When you open a cast or crew page while signed in, it asks Letterboxd how you rated that person's films, the same way Letterboxd's own posters do. The answer is forgotten when you leave the page.

When you open a page of collections, it asks Letterboxd which of their films you have watched, the same way Letterboxd's own posters do. That answer is forgotten when you leave the page. For a collection of more than three films, it first loads the list of its films from Letterboxd, at most once a month unless a film is added. Only collections near the part of the page you are looking at are checked.

When you filter a list or watchlist by **Runtime**, it loads some pages of that list, sorted by length, and asks Letterboxd for the length of some of its films to find where your range starts and ends. That is usually about 20 to 45 requests. With any other sort, it also loads the pages it needs to note which films fit and to gather them in that order, which can be most of the list the first time. The range you picked and what it found are kept until you close the tab.

When you open someone's Following or Followers page, or your own Following page, it asks Letterboxd which of the people on the page follow you, the same way Letterboxd's own profile pages do. The answer is forgotten when you leave the page.

When you type in the search bar at the top, Oddlatch sends what you type to Letterboxd's own film lookup to get suggestions. They are forgotten when you leave the page.

When you open a film page and a week has passed (a month for award winners from July to December), it downloads the latest lists of award winners and Criterion spine numbers from Oddlatch's public project on GitHub (raw.githubusercontent.com). It downloads the whole lists, so GitHub does not learn which film you opened, and nothing from your Letterboxd account is sent. As with any download, GitHub can see your IP address and browser version. Firefox also includes the random ID it gave Oddlatch on your computer. Turn off **Award wins** and **Criterion spine number** in the settings and this never happens.

Oddlatch does not contact any other website.

## How your data is used

What Oddlatch reads and stores is used only to run the features you see on Letterboxd. It is never sold, never used for ads or to judge credit, and never passed to anyone except Letterboxd itself, as described above. The developer can't see any of it.

Oddlatch's use of this information complies with the [Chrome Web Store User Data Policy](https://developer.chrome.com/docs/webstore/program-policies/policies), including the Limited Use requirements.

## Permissions

- **Storage:** saves the items listed above.
- **Access to letterboxd.com:** adds the Oddlatch icon and settings to every page, adds the Roles card to actor pages, adds links to the Rating menu on the Films page and to official lists, adds the filter card to lists and watchlists, adds the list size card to pages of lists, adds your progress to pages of collections, adds the chart of your ratings to cast and crew pages, colors the IMDb and TMDB links on film, cast and crew pages, adds the random film button to watchlists, lists, and cast and crew pages, adds the follows you label to Following and Followers pages, adds the text toolbar to reviews, comments, list descriptions and list notes, adds suggestions to the search bar, and reads roles, the film length, the release date, the age ratings and the IMDb link on film pages. The country for age ratings comes from your browser's language setting or your pick in the settings, and stays in your browser. What you write in these boxes is never saved or sent by Oddlatch.
