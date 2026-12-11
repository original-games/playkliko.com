# playkliko.com

The website for Kliko, served by GitHub Pages at https://playkliko.com.
Plain HTML and CSS: no build step, no scripts, no cookies, no web fonts.

| Page | File | Used as |
| --- | --- | --- |
| `/` | `index.html` | the game page; App Store marketing URL |
| `/privacy/` | `privacy/index.html` | the app's privacy policy URL (App Store Connect, Play Console, TestFlight) |
| `/support/` | `support/index.html` | the App Store support URL |
| `/delete/` | `delete/index.html` | Google Play's link to delete an account and its data |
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

## Reserved

`/play/` is kept free for puzzles that ads will open in the browser. Not built.
