# Oddlatch for Letterboxd

Oddlatch adds the small things Letterboxd is missing, each with its own on and off switch.

It started with actor pages. They list everything a person is credited in, including documentaries, archive footage and behind-the-scenes shorts, which can keep you from ever reaching 100% of a filmography. Oddlatch sorts those out and shows your real progress.

Oddlatch is in early development. It works in Firefox today, and a Chrome version is planned.

## Features

### Actor pages

- **Role filter.** A **Roles** card in the right column shows, fades or hides films where the actor appears as themselves, as a documentary narrator, or in archive footage. Films with no role listed have their own setting. Click a count to see only those films, along with your progress for that group.
- **True completion.** See how much of an actor's work you have watched, counting performances only.
- **Poster buttons.** Hover over a poster to count a film as a performance or take it out. Your choices always win and can be undone.
- **Hover label.** Point at a poster and the character is front and center. The color shows how the film is counted: green for a performance, orange for self, narrator or archive, and blue for no role listed.

### Browsing

- **Official lists.** The **Rating** menu on the Films page gets more of Letterboxd's official top lists: most fans, highest heart rate, and the best by decade, director, format and genre. Each official list also gets a card in the right column with all of them, so you can go straight from one to the next.

### Film pages

- **Film length.** See the length in hours and minutes. Choose in the settings whether it is always there or appears when you point at it.

### Header

- **Search suggestions.** See matching films as you type in the search bar at the top, and go straight to the one you want.

### Writing

- **Text toolbar.** Format a review with buttons for bold, italic, links and quotes, or with Ctrl+B, Ctrl+I and Ctrl+K. Preview it before you save.

## Settings

Click the Oddlatch icon at the top of Letterboxd to slide the settings in from the right. Changes show right away without a refresh. You can hide the icon and use the Oddlatch button in the browser toolbar instead.

## How films are sorted

| Credit | Documentary | Not a documentary |
|---|---|---|
| A character | Performance | Performance |
| Self, or archive footage | Self, narrator & archive | Self, narrator & archive |
| Narrator | Self, narrator & archive | Performance |
| Role cut short by Letterboxd | Self, narrator & archive | Performance, unless the visible part says "Self" |
| No role listed | Self, narrator & archive | No role listed |

## Try it

1. Download this project with **Code > Download ZIP** and unzip it.
2. In Firefox 142 or newer, open `about:debugging#/runtime/this-firefox`.
3. Click **Load Temporary Add-on** and choose `src/manifest.json`.
4. Open an actor page on Letterboxd.

Firefox removes temporary add-ons when it closes.

## Privacy

Oddlatch has no server, no analytics and no ads. Your settings and choices stay in your browser. See [PRIVACY.md](PRIVACY.md) for the details, including what it may load from Letterboxd.

## Development

There is no build step. The extension is the `src` folder as it stands. With [Node.js](https://nodejs.org) installed, run the role tests with:

```
node test/roles.test.js
```

## License

[MIT](LICENSE)

Oddlatch is an independent project. It is not affiliated with or endorsed by Letterboxd.
