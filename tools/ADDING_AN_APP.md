# Adding or changing an app on cloudcinder.com

Every app shows in **three places**: the home page list, the showcase (`/showcase/`, source `tools/showcase/`) and the flight
(`/showcase/wings/`, source `tools/wings/`). Change all three, always.
`/showcase/inside/` (source: `tools/inside/`) holds no apps: nothing to change there.
`tools/` and `*.md` are not published, and the repository is public: no private paths, keys or account names in here.

## What happened, and what to change

| What happened | Home page `index.html` | Showcase `tools/showcase/index.html` | Flight `tools/wings/index.html` |
|---|---|---|---|
| **New app** | add a card (1) | add a glass slab (3) | add a phone at the end (4), a world if it is a big app |
| **"Coming soon" app goes live** | tag to `On Google Play`, add the Google Play link first in `.links` | replace the `Coming soon to Google Play` line with the link (2) | the same in its caption, and in `#dock` the `<div>` becomes `<a href="...">` with `Google Play` under the name |
| **Play title changes** | the card's `<h3>` = the full Play title | the caption's `<h2>` = the short name | the caption's `<h2>` and the name in `#dock` |
| **App does something new** | the card's one sentence, if it is now wrong | the caption's sentence, if it is now wrong | the caption's sentence; a new screen picture if the app looks different (4) |
| **App is taken down** | remove the card | remove the slab: section 3 backwards | remove its phone, world and caption: section 4 backwards |
| **Policy address changes** | the links in the card | nothing | nothing |

After any change to `tools/showcase/` or `tools/wings/`, run its build (5). Never edit `index.html` or `app.js` inside
`showcase/`: the builds overwrite them.

Collect first: full Play title, short name, app id, live or coming soon, privacy and terms addresses (they must open), and one
plain sentence on what it does. Check the sentence against the app or its Play listing; don't promise what it can't do.

## 1. Home page card

In `index.html`, section `#apps`, copy the last `<div class="app">` and change:
- `.icon`: one plain character that fits the app (now: 文 ♫ ◎ ♪).
- `<h3>` full Play title (`&` is `&amp;`), then the sentence, then the tag `On Google Play` or `Coming soon to Google Play`.
- `.links`: Google Play (only when live: `https://play.google.com/store/apps/details?id=<app id>`), Privacy Policy, Terms of Use.
  **One** privacy link per app, never a second one for a translation.

## 2. Showcase caption

Live: `<a class="go" href="https://play.google.com/store/apps/details?id=<app id>">See it on Google Play</a>`
Coming soon: `<p class="hint">Coming soon to Google Play</p>`

Short name, one or two short sentences. If the toy can be played with, say so ("Go on, pop one.").

## 3. Showcase: one more glass slab

Rehearsed on 2026-12-24 with a fifth app. The apps share the scroll from `0.54` to `0.852`; nothing outside that range moves.
With `N` apps, counting `i` from 0:

    S = 0.312 / N          share of the scroll per app (4 apps: 0.078, 5 apps: 0.0624)
    A = 0.54 + i * S       where app i begins

**`src/main.js`**
1. `SY`: add the next depth, 12 lower (`-67`). `SX`: add the next side, alternating `2.7, -2.7`.
2. `KEY`: two camera keys per app, for **all** apps, because `S` changed. `s` is 1 for even `i`, -1 for odd `i`:
   - at `A + 0.40 * S`: `[3.8 * s, SY[i] + 0.6, 36], [SX[i] * 0.25, SY[i], 20], 38, 0.0`
   - at `A + 0.92 * S`: `[2.2 * s, SY[i] - 0.4, 35.6], [SX[i] * 0.25, SY[i] - 0.4, 20], 38, 0.0`
3. `loops`, the entry at `0.540`: `0.078` becomes `S`, `3.999` becomes `N - 1` plus `.999` (5 apps: `4.999`), and
   `Math.min(k + 1, 3)` becomes `Math.min(k + 1, N - 1)`.
4. The three `for (let i = 0; i < 4; i++)` loops over the slabs (one in `touchToy`, two in `world`): `4` becomes `N`.
5. The toy's behaviour: `touchToy` for touch (see `i === 2`, bubbles, and `i === 3`, keys), `toys` for what it does when nobody
   touches it. The `cells` texture has the blue and alpha channels free (red: bubbles, green: keys).

**`src/deep.js`**
6. `buildSlabs`: the loop `k < 4` becomes `k < N`.
7. The toy's picture: a `#if KIND == <i>` block in `inner(p, dark)`, which returns the light at point `p` inside the glass
   (`p.x` within 2.75, `p.y` within 3.55). To carve the surface as well, add a block in `main` next to `KIND == 2` and `3`.
8. `buildJellies`: `-7 - 56 * …` is how deep the jellyfish go. Add 12 per app, or the last slab hangs in empty water.

**`tools/showcase/index.html`**
9. One `<section class="cap l">` (even `i`) or `cap r` (odd `i`) per app, for **all** apps: `data-a` = `A + 0.30 * S`,
   `data-b` = `A + 1.18 * S`, and never above `0.862`.
10. `#track` height: add about `150vh` per app (both the `vh` and the `svh` value), so nothing scrolls past faster than before.

The toy should do in one touch what the app is about, look like light inside glass (amber on teal), and cost little: test the
frame time with `bench`. Keep loops short and read textures with `textureLod` inside them. Past six apps the dive gets long:
show the main ones there and keep the full list on the home page.

## 4. Flight: one more phone

**At the end, always** (small job): all apps stand in the sky together at `0.94` to `1`.
1. Its screen: `py bake/screens.py <two letters>=<picture of the app>` (portrait or landscape, real screen, made-up content).
2. `src/main.js`: load it (the list `['tp', 'mp', 'ft', 'pl']` and the names before it), add a row to `gates`
   (`[picture, width, height, glow colour]`), and give all phones new places: one row each in `DW` (wide screens) and `DP`
   (phones), `[x, y, z, turn, size]`.
3. `index.html`: one entry in `#dock`, same order. Live: `<a href="...">`, coming soon: `<div>`. Correct "Four doors. Four
   apps." and "Four apps, one small cinder." The number is written there.

**Its own world** (a big job, a day of work rather than an hour): a new file next to `src/pop.js` that returns a world, listed in
`src/worlds.js` before `dawn`; then a place in `GATES`, camera rows in `KEY`, a caption, and a track in `src/sound.js`. Every
number after it on the scroll moves, and `world(p)`, `act` and `finale` know the worlds by number (`4` = piano, `5` = dawn).
Do it when the app deserves it; otherwise the phone at the end is enough.

## 5. Build, check, publish

    cd tools/showcase
    npm install                      (first time only)
    node build.mjs                   (writes ../../showcase)
    node test/visit.mjs desk 1600x900
    node test/visit.mjs press 390x844
    node test/visit.mjs phone 390x844
    node test/visit.mjs home 1440x900

The flight has its own commands: `tools/wings/README.md`.

- Look at the pictures the tests save. Expect `errors: none`, `4xx: none` and a steady frame rate.
- For exact moments use a test build: `OUT=<folder>/dev/showcase node build.mjs --dev`, copy `showcase/a` and `logo.svg` in, then
  `WORK=<folder> node test/shot.mjs name 1280x720 0.60:5 bench0.60`. Never publish a `--dev` build.
- `grep -c __sc showcase/app.js showcase/wings/app.js` must print 0 for both. No tool names, notes or private paths in `index.html` or `showcase/`.
- Commit, push to `main`, wait about a minute, then run a visit against the live address:
  `node test/visit.mjs phone 390x844 . https://cloudcinder.com/showcase/`. Phones may show the old page for ten minutes (cache).

## 6. Only for some apps

- **Links from the site that open the app** (like `/listen/` for Music Player): add the app id and its signing key
  fingerprints to `.well-known/assetlinks.json`.
- **Ads**: `app-ads.txt` covers every app on the same ad account. Only a new ad network needs a new line.
- **Privacy and terms pages** are on a separate site. They must be online before the app's links go on this one.
- `seasons.html` and `cloud.html` are earlier versions of the home page and are not kept up to date.
