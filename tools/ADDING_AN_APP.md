# Adding or changing an app on cloudcinder.com

Every app shows on the home page and on four showcase pages. Change all five, always:

| Page | Source |
|---|---|
| home page list | `index.html` |
| The dragon in the cloud, `/showcase/` | `tools/showcase/` |
| A small cloud stopped by, `/showcase/drift/` | `tools/drift/` |
| The night train, `/showcase/train/` | `tools/train/` |
| A very small planet, `/showcase/planet/` | `tools/planet/` |

`/showcase/inside/` (source: `tools/inside/`) holds no apps: nothing to change there. `/showcase/wings/` only forwards.
`tools/` and `*.md` are not published, and the repository is public: no private paths, keys or account names in here.

## What happened, and what to change

| What happened | Home page `index.html` | Showcase `tools/showcase/index.html` | Drift, train, planet: each `index.html` |
|---|---|---|---|
| **New app** | add a card (1) | add a glass slab (3) | add a phone at the end (4), a place of its own if it is a big app |
| **"Coming soon" app goes live** | tag to `On Google Play`, add the Google Play link first in `.links` | replace the `Coming soon to Google Play` line with the link (2) | the same in its caption, and in `#dock` the `<div>` becomes `<a href="...">` with `Google Play` under the name |
| **Play title changes** | the card's `<h3>` = the full Play title | the caption's `<h2>` = the short name | the caption's `<h2>` and the name in `#dock` |
| **App does something new** | the card's one sentence, if it is now wrong | the caption's sentence, if it is now wrong | the caption's sentence; a new screen picture if the app looks different (4) |
| **App is taken down** | remove the card | remove the slab: section 3 backwards | remove its phone, place and caption: section 4 backwards |
| **Policy address changes** | the links in the card | nothing | nothing |

After any change, run the build of every page you touched (5). Never edit `index.html` or `app.js` inside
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

## 4. Drift, train, planet: one more phone

**Its screen**, once for all three: in `tools/drift`, `py bake/screens.py <two letters>=<picture of the app>` (portrait or
landscape, real screen, made-up content). It lands in `showcase/drift/a/`.

**At the end of each page, always** (small job): all apps stand together there.

| Page | Load the picture | The phone itself | Where it stands at the end |
|---|---|---|---|
| drift | the list `['tp', 'mp', 'ft', 'pl']` in `src/main.js` | a row in `gates`: picture, width, height, glow | a row in `DW` (wide) and `DP` (phones) |
| train | the same list in its `src/main.js` | a row in `gates` | a row in `SEATS.land` and `SEATS.port` |
| planet | the same list in its `src/main.js` | a row in `gates`, and one in `PHONE` for the ground | a row in `LANDW` and `PORT` |

Then in each `index.html`: one entry in `#dock`, same order (live: `<a href="...">`, coming soon: `<div>`), and correct every
sentence with a number in it: search for "four" and "Four".

**A place of its own** (a big job, a day rather than an hour):
- drift: a new file next to `src/pop.js` that returns a world, listed in `src/worlds.js` before `dawn`; a place in `GATES`,
  camera rows in `KEY`, a caption, a track in `src/sound.js`. `world(p)`, `act` and `finale` know the worlds by number.
- train: a new scene number in `src/out.js`, one more tunnel in `TUN` and `CUT`, a row in `LIGHT`, camera rows, a caption.
- planet: an angle in `PH` (`src/globe.js`) with room around it, the thing itself in `src/things.js`, two rows in `WALK`, camera
  and sun rows, a caption.

Do it when the app deserves it; otherwise the phone at the end is enough.

## 5. Build, check, publish

    cd tools/showcase
    npm install                      (first time only)
    node build.mjs                   (writes ../../showcase)
    node test/visit.mjs desk 1600x900
    node test/visit.mjs press 390x844
    node test/visit.mjs phone 390x844
    node test/visit.mjs home 1440x900

The other pages have their own commands: `tools/drift/README.md` and `tools/shared/README.md`.

- Look at the pictures the tests save. Expect `errors: none`, `4xx: none` and a steady frame rate.
- For exact moments use a test build: `OUT=<folder>/dev/showcase node build.mjs --dev`, copy `showcase/a` and `logo.svg` in, then
  `WORK=<folder> node test/shot.mjs name 1280x720 0.60:5 bench0.60`. Never publish a `--dev` build.
- `grep -c __sc showcase/app.js showcase/*/app.js` must print 0 for every file. No tool names, notes or private paths in `index.html` or `showcase/`.
- Commit, push to `main`, wait about a minute, then run a visit against the live address:
  `node test/visit.mjs phone 390x844 . https://cloudcinder.com/showcase/`. Phones may show the old page for ten minutes (cache).

## 6. A new showcase page

Copy the shape of `tools/planet` (it is the smallest), add one line to `PAGES` in `tools/shared/menu.mjs`, rebuild **all** pages so
every menu shows it, make `a/share.jpg` (1200 x 630, no words), and add the page to the table at the top of this file.

## 7. Only for some apps

- **Links from the site that open the app** (like `/listen/` for Music Player): add the app id and its signing key
  fingerprints to `.well-known/assetlinks.json`.
- **Ads**: `app-ads.txt` covers every app on the same ad account. Only a new ad network needs a new line.
- **Privacy and terms pages** are on a separate site. They must be online before the app's links go on this one.
- `seasons.html` and `cloud.html` are earlier versions of the home page and are not kept up to date.
