<div align="center">

# ليبرو · Libero

**A football auction party game for friends, played in Arabic on one phone.**

لعبة مزاد كورة للصحاب: لفّوا العجلة، زايدوا على الأساطير، واتفرجوا على الماتش.

[**▶ Play now**](https://mahmoud-hany-ezzat.github.io/Libero/)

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
| **1. Spin** | A wheel picks the category: the best XI in the history of Europe, Africa, the Champions League, the Europa League, the Premier League, La Liga or Serie A. |
| **2. Name the teams** | Each side enters a team name. |
| **3. Auction** | 11 lots in order: goalkeeper, 4 defenders, 3 midfielders, 3 forwards. Each team starts with **100M**. The referee taps +1 / +5 / +10 for whichever team raises, then sells. |
| **4. Free player** | The team that loses the lot gets a hidden free player from the same position. It can be a legend or a disaster. If nobody bids, both teams get a free player. |
| **5. Kick-off** | Ratings are revealed and the match is simulated minute by minute: goals, saves, woodwork, cards, stoppage time, and a penalty shootout if it ends level. |
| **6. Result** | Final score, goalscorers and player of the match. Play the return leg with the same squads or start again from the wheel. |

## Features

- **Seven categories** with around 300 players, from all-time greats to well-known flops.
- **Auction built for one phone**: large bid buttons per team, undo, and a "no one wants him" option.
- **Mystery free player**: a card flip reveals each free signing, weighted so legends happen but are not guaranteed.
- **Match engine** driven by line strength (goalkeeper, defence, midfield, attack), with red cards that weaken the team.
- **Read-aloud commentary** in large text, with ×1 / ×2 / ×4 speed and a skip-to-result button.
- **Progress survives a refresh**: game state is kept in the browser's `localStorage`.
- **Mobile first**: right-to-left layout, large touch targets, and respect for reduced-motion settings.

## Run locally

No dependencies. Serve the folder with any static server:

```powershell
python -m http.server 5173
```

Then open <http://localhost:5173>.

## Deployment

The game is hosted on GitHub Pages from the `main` branch root. Every push to `main` is published automatically at
<https://mahmoud-hany-ezzat.github.io/Libero/>.

To host a fork: **Settings → Pages → Deploy from a branch → `main` / `(root)`**.

## Customising players and categories

All data lives in [`js/data.js`](js/data.js). Each category has four lines (`GK`, `DEF`, `MID`, `FWD`), written as `Name:Rating` pairs separated by `|`:

```js
GK: 'جانلويجي بوفون:95|مانويل نوير:93|لوريس كاريوس:66'
```

- Players rated **86+** are put up for auction.
- The free-player draw leans toward lower ratings, so keep a few players under 80 in each line.
- A new category added to the array appears on the wheel automatically.

Ratings are the game's own estimates, not official figures.

## Project structure

```
index.html      Page shell and font loading
css/style.css   Layout, theme and animations
js/data.js      Categories and player pools
js/app.js       Wheel, auction, match simulation and screens
```

## Data and privacy

There is no backend. Player data ships with the site, and the current game is stored only in the browser on the device being used. Nothing is sent anywhere.
