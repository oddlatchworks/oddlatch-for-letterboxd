# Oddlatch for Letterboxd

See what an actor actually performed in.

Letterboxd's actor pages list everything a person is credited in, including documentaries, archive footage and behind-the-scenes shorts. If you are working through a filmography, those can keep you from ever reaching 100%. Oddlatch sorts them out and shows your real progress.

Oddlatch is in early development. It works in Firefox today, and a Chrome version is planned.

## What it does

On any Letterboxd actor page, Oddlatch adds a **Roles** card to the right column:

- **Filter by role.** Show, fade or hide films where the actor appears as themselves, as a documentary narrator, or in archive footage. Films with no role listed have their own setting.
- **True completion.** See how much of an actor's work you have watched, counting performances only.
- **Clickable counts.** Click a count to see only those films, along with your progress for that group.
- **Your call.** Hover over a poster to count a film as a performance or take it out. Your choices always win and can be undone.

Point at a poster and the **hover label** puts the character front and center. Its color shows how the film is counted: green for a performance, orange for self, narrator or archive, and blue for no role listed.

On film pages, the **film length** is also shown in hours and minutes. Choose in the settings whether it is always there or appears when you point at it.

## Settings

Click the Oddlatch icon at the top of Letterboxd to slide the settings in from the right. Every feature has its own switch, and changes show right away without a refresh. You can hide the icon and use the Oddlatch button in the browser toolbar instead.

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

Oddlatch has no server, no analytics and no ads. Your settings and choices stay in your browser. See [PRIVACY.md](PRIVACY.md) for the details, including the two Letterboxd pages it may load.

## Development

There is no build step. The extension is the `src` folder as it stands. With [Node.js](https://nodejs.org) installed, run the role tests with:

```
node test/roles.test.js
```

## License

[MIT](LICENSE)

Oddlatch is an independent project. It is not affiliated with or endorsed by Letterboxd.
