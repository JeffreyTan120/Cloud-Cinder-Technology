# The cinder was an egg (cloudcinder.com/showcase/wings/)

A cinder on a mountain top hatches into a dragon, and the visitor flies it through four phones the size of buildings, each into
a world made from that app: a lake of lanterns with words (Translator Pro), a valley that is a visualizer (Music Player),
bubble wrap to the horizon (Fidget Toys), a grand piano it walks on (Piano Learning). Then the sun is up and all four phones
stand in the sky as links.

| Where | What |
|---|---|
| `index.html` | the words, in order (`data-a` / `data-b` = where on the scroll), the links, `#dock` = the names under the phones at the end |
| `src/main.js` | the flight: `KEY` (camera), `act` (what the dragon does), `gates` (the phones), `finale`, controls, sharpness that follows the frame time |
| `src/dragon.js` `rig.js` `fire.js` | skin and wings, its movements and blending, its fire and sparks |
| `src/worlds.js` | the list of worlds; the mountains at dusk and at dawn |
| `src/peaks.js` `nest.js` | mountains and the sea of cloud, the summit and the egg |
| `src/lanterns.js` `words.js` `pulse.js` `pop.js` `keys.js` | one file per app |
| `src/gate.js` | a phone: its screen shows the app, then opens onto the next world |
| `src/sound.js` `table.js` | music per world, the dragon, the toys (`table.js` is written by `bake/voice.py`) |
| `bake/` | makes the files in `showcase/wings/a/`. Only needed when one of them changes; each script says what it wants |

A world is an object with `root` (what to draw), `pal` (its light), `flow` (how far it has scrolled past), `update(dt, S)`,
and when it has them `tap(ray, S)`, `key(event, S)`, `low(eye)` (the ground under the camera). Forward is -Z; the dragon stays
near the middle and the world moves.

Sound is on by default. Browsers hold it back until the first tap, click or key; turning it off is remembered.

## Build and test

    cd tools/wings
    npm install                      (first time only)
    node build.mjs                   (writes ../../showcase/wings)
    WORK=<folder> node test/fly.mjs desk 1600x900 --pics 1
    WORK=<folder> node test/fly.mjs phone 390x844 --mobile 1 --dpr 3 --pics 1

- `fly.mjs` scrolls the whole page in real time and prints frames per second, the longest pause, and how loud it is at every
  step. Expect no pause above 100 ms after the start, sound between -30 and -12 dB, and a clean console.
  `--url https://cloudcinder.com/showcase/wings/` tests the real site.
- Exact moments: `OUT=<folder>/dev node build.mjs --dev`, then
  `WORK=<folder> OUT=<folder>/dev node test/shot.mjs name 1600x900 0.30:5 bench0.30` (place on the scroll, then seconds to let it
  run; `bench` gives milliseconds per frame). Never publish a `--dev` build: `grep -c __sc ../../showcase/wings/app.js` must be 0.
