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
| **0. Home** | The logo sits on the centre circle with the league logos circling it. Tap **المزاد** to play. The other buttons open the games below. |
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

## مين أنا؟ (Who am I?)

Two teams guess a hidden footballer from the clubs of their career, revealed one at a time in order. A right answer on the first club is worth 5 points, and each reveal takes one off, down to 1. A wrong answer locks that team out until the next reveal. Once the clubs run out, the position (when known) and the first letter follow as hints. A game is 5, 10 or 15 players, from world football or Egypt.

## الجاسوس (The spy)

For 3 to 12 people. The phone goes round and everyone privately sees the same footballer's name, except the spy. Players question each other against a timer, then vote. A caught spy gets one last chance to pick the footballer from six similar names. An escaped or correct spy scores 2; otherwise everyone else scores 1. The name is never left on screen after a refresh.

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

## The player base

Every game reads its players from one file, [`js/players-data.js`](js/players-data.js), through [`js/players.js`](js/players.js). Each of the roughly 5,100 players has one line, so a corrected name, rating or photo changes in every game at once:

```
name|English name|position|rating|photo|auction categories|grid conditions|fame|career|other spellings...
محمد صلاح|Mohamed Salah|FWD|93|209331|africa,epl|*MQhjq|106|2010-2012:المقاولون العرب,2012-2014:بازل,...|مو صلاح
```

- **Rating and position** are filled in for the players used in the auction. The rest are empty until someone rates them. Ratings are the game's own estimates, not official figures.
- **Photo** is a file in `img/players/`: an EA number for a `.png`, or a full file name. Empty shows the first letter of the name.
- **Auction categories** are the `id`s from [`js/data.js`](js/data.js). A player can differ in one category with `category:rating:position:version`, for example `epl:76::نسخة تشيلسي`; parts left empty use the player's main values. The version shows in brackets in the auction, and the commentary leaves it out.
- **Grid conditions** are single-letter codes, explained by the `keys` and `alphabet` fields at the top of the file.
- **Fame** orders the search results and sets how hard a grid board is.
- **Career** lists the clubs in order for مين أنا؟, as `years:club`. `2026-` means still there. A player with no career does not appear in that game.

To put a player in the auction, give them a position, a rating and at least one category. Players rated **86+** in a category are put up for auction. The free-player draw leans toward lower ratings, so keep a few players under 80 in each line.

A new category added to `js/data.js` appears on the wheel automatically. Its `logo` (for example `'img/leagues/epl.svg'`) is shown on the wheel and the home screen. Without one, the short `mark` text (`'PL'`) is drawn in a badge instead.

Clubs and national teams come from [Wikidata](https://www.wikidata.org) (CC0), and trophy winners from Wikipedia's category lists, collected in December 2026. For players of the Egyptian clubs in the grid, clubs were checked against the career tables on English and Arabic Wikipedia; where the two gave different clubs for the same years, English was used. Careers come from English Wikipedia. The data can have gaps.

When you change a script, the player data or the stylesheet, raise the `?v=` numbers in the HTML files so browsers fetch the new version. The player data uses the number on `js/players.js`.

## Project structure

```
index.html      Page shell and font loading
*.html          How to play, about and privacy pages (plain HTML, no script needed)
css/style.css   Layout, theme and animations
js/data.js      Auction categories
js/players.js   The shared player base: loading, lookup, name search and photos
js/players-data.js  All players, one line each
js/app.js       Wheel, auction, match simulation and screens
js/commentary.js  Match commentary lines, grouped by situation
js/xo.js        مين ينفع؟: conditions, board generator and screens
js/who.js       مين أنا؟: career reveals, scoring and screens
js/spy.js       الجاسوس: secret names, timer, vote and scores
```

## Data and privacy

There is no backend. Player data ships with the site, and the current game is stored only in the browser on the device being used. Team names and game results are never sent anywhere.

On Vercel, the site uses [Vercel Web Analytics](https://vercel.com/docs/analytics) to count visits, with details such as page, referrer, country and device type. Its script exists only on Vercel, so on GitHub Pages or a local server it returns a harmless 404 and nothing is counted.

## SEO and sharing

`index.html` carries the title, description, canonical URL, Open Graph and Twitter card tags, and `VideoGame` structured data. `robots.txt`, `sitemap.xml` and `manifest.webmanifest` sit in the root, so the game can also be added to a phone's home screen. The favicon, app icons and the 1200×630 share image (`img/og-image.png`) are drawn from the Lalezar logo. If the site moves to a new URL, update the canonical, `og:url`, `og:image`, `robots.txt` and `sitemap.xml`.

## Logos

The league and confederation logos in `img/leagues/` are trademarks of their owners (UEFA, CAF, the Premier League, LaLiga, Lega Serie A and the Egyptian Football Association). They come from Wikipedia and Wikimedia Commons and are used only to identify each category. This is an unofficial fan game with no connection to any of them.


## Player photos

Most player photos in `img/players/` are EA Sports FC and FIFA headshots, named by EA player ID. They belong to Electronic Arts. Players with no EA headshot use photos from Wikimedia Commons instead; [img/players/CREDITS.md](img/players/CREDITS.md) lists each one with its author and licence. Others, mostly Egyptian league players, were picked by hand from news sites; the same file lists their sources. A player with no photo at all shows the first letter of their name.
