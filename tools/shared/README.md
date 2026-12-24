# Shared by the showcase pages

| File | What |
|---|---|
| `menu.mjs` | the "Showcases" menu in every header. **A new page gets one line in `PAGES`; then rebuild every page** |
| `stage.js` | everything around a scene: canvas, sharpness that follows the frame time, scroll, captions, names under the phones, touch, the page without WebGL |
| `sound.js` | music per scene, loops, small sounds, piano, spoken-word chimes |
| `build.mjs` | the builder for `train` and `planet` (`drift` has its own) |
| `bake/quiet.py` | makes the quiet sounds (rails, night, grass, steps) and `table2.js` |
| `test/fly.mjs` `test/shot.mjs` | the tests |

Libraries come from `tools/drift/node_modules`: run `npm install` in `tools/drift` once.

    cd tools/planet                                  (or tools/train)
    node build.mjs                                   (writes ../../showcase/planet)
    PAGE=planet WORK=<folder> node ../shared/test/fly.mjs desk 1600x900 --pics 1
    PAGE=planet WORK=<folder> node ../shared/test/fly.mjs phone 390x844 --mobile 1 --dpr 3 --pics 1

Also with `--calm 1` (reduced motion) and `--nogl 1` (no WebGL: shows `a/share.jpg` and the links).
Exact moments: `PAGE=planet OUT=<folder>/dev node build.mjs --dev`, then
`PAGE=planet WORK=<folder> OUT=<folder>/dev node ../shared/test/shot.mjs name 1600x900 0.25:3 bench0.25`.
Never publish a `--dev` build: `grep -c __sc` on every `app.js` must be 0.

Rules for these pages: peaceful, nothing screams or jumps; the apps are the point, shown with their real screens; light like in
a photograph; few words. The chinchilla is the companion on every page after the first.
