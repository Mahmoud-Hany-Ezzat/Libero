<div align="center">

# ليبرو · Libero

**A football auction party game for friends, played in Arabic on one phone.**

لعبة مزاد كورة للصحاب: لفّوا العجلة، زايدوا على الأساطير، واتفرجوا على الماتش.

[**▶ Play now**](https://libero-game.vercel.app/)

![HTML](https://img.shields.io/badge/HTML-static-e34f26)
![JavaScript](https://img.shields.io/badge/JavaScript-vanilla-f7df1e)
![No build](https://img.shields.io/badge/build-none-2ea44f)
![Language](https://img.shields.io/badge/UI-Arabic%20(RTL)-0e7490)

</div>

---

## Overview

Libero is a pass-and-play game for a group sitting together, at a café or at home. One person holds the phone and acts as the referee. Two teams build an all-time XI through a live auction, then watch their squads play a simulated match with Egyptian-Arabic commentary that the referee reads out loud.

Each round takes about 10–15 minutes. It runs in any modern mobile browser, with no install, no account and no server.

## How to play

| Step | What happens |
| --- | --- |
| **0. Home** | The logo sits on the centre circle with the league logos circling it. Tap **المزاد** to play. Tap **مين ينفع؟** for the grid game below. |
| **1. Spin or choose** | A wheel picks the category, or the group chooses one from the list: the best XI in the history of Europe, Africa, the Champions League, the Europa League, the Premier League, La Liga, Serie A or the Egyptian Premier League. |
| **2. Name the teams** | Each side enters a team name. |
| **3. Auction** | 11 lots in order: goalkeeper, 4 defenders, 3 midfielders, 3 forwards. Each team starts with **100M**. The teams take turns opening: team one opens lot 1, team two opens lot 2, and so on. After the opening bid the teams raise in turn. An opener who doesn't want the player can hand the opening to the other team. |
| **4. Free player** | The team that loses the lot gets a hidden free player from the same position. It can be a legend or a disaster. If nobody bids, both teams get a free player. |
| **5. Kick-off** | Ratings are revealed and the match is simulated minute by minute: goals, saves, woodwork, cards, stoppage time, and a penalty shootout if it ends level. |
| **6. Result** | Final score, goalscorers and player of the match. Play the return leg with the same squads or start again from the wheel. |

### مين ينفع؟ (Who fits?)

Football tic-tac-toe on a 3×3 board. Every row and column carries a condition: a club, a national team or a trophy. On your turn, pick a square and name a player who fits both its row and its column. A correct answer takes the square; a wrong one passes the turn. Three in a line wins the board.

- **Two player pools**: world football, or Egyptian clubs only.
- **Turn timer**: off, 30 or 60 seconds.
- **Search in Arabic or English**, forgiving about spelling.
- **The referee has the last word** and can accept an answer the data does not have.
- After the board ends, tap any square to see who would have fitted.

## Features

- **Eight categories** with around 350 players, from all-time greats to well-known flops. Each slice of the wheel shows the league's real logo.
- **Auction built for one phone**: large bid buttons per team, undo, and a "no one wants him" option.
- **Mystery free player**: a card flip reveals each free signing, weighted so legends happen but are not guaranteed.
- **Match engine** driven by line strength (goalkeeper, defence, midfield, attack), with red cards that weaken the team.
- **Egyptian commentary that follows the match**: several hundred lines written for specific situations (late winners, comebacks, hat-tricks, a free player scoring, corners, free kicks, penalties, VAR, own goals). A line does not come back until its whole group has been used, even across matches.
- **Read-aloud text** in large type, with ×1 / ×2 / ×4 speed and a skip-to-result button.
- **Progress survives a refresh**: game state is kept in the browser's `localStorage`.
- **Works on any screen**: right-to-left layout and large touch targets on phones, a side-by-side layout on landscape phones, and a three-column auction on tablets and desktops. Respects reduced-motion settings.

## Run locally

No dependencies. Serve the folder with any static server:

```powershell
python -m http.server 5173
```

Then open <http://localhost:5173>.

## Deployment

The game is hosted on Vercel at <https://libero-game.vercel.app/>. Every push to `main` is published automatically. It is a static site with no build step; `vercel.json` sets caching and headers, and `.vercelignore` lists the files left out.

GitHub Pages also publishes `main` at <https://mahmoud-hany-ezzat.github.io/Libero/>. Its canonical link points to the Vercel address, so search engines treat that one as the main site.

## Customising players and categories

All data lives in [`js/data.js`](js/data.js). Each category has four lines (`GK`, `DEF`, `MID`, `FWD`), written as `Name:Rating` pairs separated by `|`:

```js
GK: 'جانلويجي بوفون:95|مانويل نوير:93|لوريس كاريوس:66'
```

- Players rated **86+** are put up for auction.
- The free-player draw leans toward lower ratings, so keep a few players under 80 in each line.
- A new category added to the array appears on the wheel automatically.
- Each category's `logo` (for example `'img/leagues/epl.svg'`) is shown on the wheel and the home screen. Without one, the short `mark` text (`'PL'`) is drawn in a badge instead.

Ratings are the game's own estimates, not official figures.

## Project structure

```
index.html      Page shell and font loading
*.html          How to play, about and privacy pages (plain HTML, no script needed)
css/style.css   Layout, theme and animations
js/data.js      Categories and player pools
js/app.js       Wheel, auction, match simulation and screens
js/commentary.js  Match commentary lines, grouped by situation
js/xo.js        مين ينفع؟: conditions, board generator, search and screens
js/xo-data.js   مين ينفع؟ player data, loaded only when that game opens
```

## Data and privacy

There is no backend. Player data ships with the site, and the current game is stored only in the browser on the device being used. Team names and game results are never sent anywhere.

On Vercel, the site uses [Vercel Web Analytics](https://vercel.com/docs/analytics) to count visits, with details such as page, referrer, country and device type. Its script exists only on Vercel, so on GitHub Pages or a local server it returns a harmless 404 and nothing is counted.

## SEO and sharing

`index.html` carries the title, description, canonical URL, Open Graph and Twitter card tags, and `VideoGame` structured data. `robots.txt`, `sitemap.xml` and `manifest.webmanifest` sit in the root, so the game can also be added to a phone's home screen. The favicon, app icons and the 1200×630 share image (`img/og-image.png`) are drawn from the Lalezar logo. If the site moves to a new URL, update the canonical, `og:url`, `og:image`, `robots.txt` and `sitemap.xml`.

## مين ينفع؟ player data

`js/xo-data.js` holds about 4,400 players with their clubs and national teams from [Wikidata](https://www.wikidata.org) (CC0), and trophy winners from Wikipedia's category lists, collected in December 2026. It can have gaps. To correct a player, edit the condition codes on their line; the `keys` and `alphabet` fields at the top of the file explain them.

When you change a script or the stylesheet, raise the `?v=` number in `index.html` (and in `js/xo.js` for the data file) so browsers fetch the new version.

## Logos

The league and confederation logos in `img/leagues/` are trademarks of their owners (UEFA, CAF, the Premier League, LaLiga, Lega Serie A and the Egyptian Football Association). They come from Wikipedia and Wikimedia Commons and are used only to identify each category. This is an unofficial fan game with no connection to any of them.


## Player photos

Most player photos in `img/players/` are EA Sports FC and FIFA headshots, named by EA player ID. They belong to Electronic Arts. Players with no EA headshot use photos from Wikimedia Commons instead; [img/players/CREDITS.md](img/players/CREDITS.md) lists each one with its author and licence. Others, mostly Egyptian league players, were picked by hand from news sites; the same file lists their sources. A player with no photo at all shows the first letter of their name.
