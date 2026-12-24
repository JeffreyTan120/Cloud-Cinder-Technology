# Showcase (cloudcinder.com/showcase/)

One continuous scroll, drawn live with WebGL 2: the cloud opens, the dragon carries the cinder out, dives, dissolves into
grains, passes four glass slabs (one per app, each a small working toy), rises into the dawn and writes a name in embers.

- `index.html`: page, captions (`data-a` / `data-b` = where on the scroll they show), styles.
- `src/main.js`: quality tiers, camera keys (`KEY`), dragon goals (`loops`), input, frame order.
- `src/air.js` cloud, light shafts, caustics. `src/sea.js` sea, sky, ripples, splash. `src/deep.js` glass, jellyfish.
- `src/dragon.js` skin, hair and motion. `src/embers.js` grains (up to 1M, simulated on the GPU). `src/post.js` bloom and grade.
- `bake/`: turns the source models into the files in `showcase/a/` (cloud volume, dragon, noise).

**A new app, or an app that changed: follow `../ADDING_AN_APP.md`.**

Build: `npm install`, then `node build.mjs` (writes `../../showcase/index.html` and `app.js`).
Test build with the `window.__sc` hooks: `OUT=<folder> node build.mjs --dev` (never ship it).

Tests, headless, no window: `test/visit.mjs` (what a visitor does) and `test/shot.mjs` (exact moments of a test build).

Tiers: 0 touch devices, 1 integrated graphics, 2 the rest. The resolution also adapts to the measured frame time.
Without WebGL 2 the page shows `showcase/a/share.jpg`. Sound is on by default: browsers hold it
back until the first tap, click or key, so the button says "Click for sound" until something is really heard. Turning it off is
remembered (both showcase pages share the choice).
