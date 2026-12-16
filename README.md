# playkliko.com

The website for Kliko, served by GitHub Pages at https://playkliko.com.
Plain HTML and CSS: no build step, no cookies, no web fonts. The one script is
`join/join.js`, on `/join/` only (below).

| Page | File | Used as |
| --- | --- | --- |
| `/` | `index.html` | the game page; App Store marketing URL |
| `/privacy/` | `privacy/index.html` | the app's privacy policy URL (App Store Connect, Play Console, TestFlight) |
| `/support/` | `support/index.html` | the App Store support URL |
| `/delete/` | `delete/index.html` | Google Play's link to delete an account and its data |
| `/join/` | `join/index.html` | a tester's invite link, `/join/#code=…&name=…` (kliko #1742) |
| any other path | `404.html` | page not found |

Shared look: `assets/site.css`. The owl: `assets/kliko-owl-384.png`
(the icon files at the root are made from it).

## Changing a page

Edit the file and commit to `main`. GitHub Pages publishes it within a
minute or two. `CNAME` names the domain; `.nojekyll` makes GitHub serve the
files as they are.

## Keep the privacy policy true

The policy describes what Kliko Playtest records, from the consent words in
original-games/kliko (`apps/kliko_playtest/lib/src/tester/records_words.dart`)
and the play-data server in original-games/kliko_platform. When the app
records something new, update `privacy/index.html` and its "Last updated"
date in the same change. Rewrite it for the released game before launch.

## The join page

Kliko Manager's invitation links a tester to
`https://playkliko.com/join/#code=maple-river-stone-07&name=Maya`. Mail and
Messages make that tappable, which they don't do for Kliko Playtest's own
`kliko-playtest://join?code=…&name=…`. The code and the first name ride in the
part after `#`, which a browser never sends to a server, so no name reaches
GitHub or anyone else. `join/join.js` reads them on the phone, shows the code
and points **Open Kliko Playtest** at the app's link. It sends, keeps and logs
nothing. Without a code, or without scripts, the page says to type the code.

When the store accounts exist: put the TestFlight and Google Play links in
"Don't have Kliko Playtest yet?", and add `/.well-known/apple-app-site-association`
and `/.well-known/assetlinks.json` so the same link opens the app directly
where it is installed.

## Reserved

`/play/` is kept free for puzzles that ads will open in the browser. Not built.
