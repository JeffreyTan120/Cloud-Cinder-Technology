# Inside the cinder (cloudcinder.com/showcase/inside/)

One endless fall that ends where it began: coal, carbon lattice, electron cloud, nucleus, cosmic web, galaxy, black hole, star,
planet, mountains, campfire, and the same coal again. Plain WebGL 2 and Web Audio: no library, no pictures, no models, no
recordings. `share.jpg` is only for link previews and for browsers without WebGL 2.

| Where | What |
|---|---|
| `index.html` | the words, in order. `{{KB}}` becomes the real size sent (page + code, compressed) |
| `src/main.js` | quality tiers, the list of worlds `S`, joining two worlds, controls, sharpness that follows the frame time |
| `src/gl.js` `common.js` `noise.js` `post.js` | the small WebGL layer, shared shader code, 3D noise, bloom and film finish |
| `src/cinder.js` ... `src/camp.js` | one file per world |
| `src/erode.js` | rain and rivers carve the ground at start; also the maximum-height pyramid that rays use to cross empty air |
| `src/fire.js` | the 3D air simulation of the campfire |
| `src/cosmos.js` | the matter spectrum and its collapse into threads (64 x 64 x 64, in small slices so nothing stalls) |
| `src/sound.js` | the chord that falls for ever, and each world's own air |

A world gets `uU` (0 to 1 while it is on, a little before and after), `uHold` (press and hold), `uLook` (drag), `uT` (seconds).
Sound is on by default. Browsers hold it back until the first tap, click or key; turning it off is remembered.

## Build and test

    cd tools/inside
    npm install                      (first time only)
    node build.mjs                   (writes ../../showcase/inside)
    node test/walk.mjs desk 1600x900
    node test/walk.mjs phone 390x844
    node test/walk.mjs calm 1280x720
    node test/walk.mjs nogl 1280x720

- They can run at the same time. Pictures go to `%TEMP%/inside-test`. A live address as third argument tests the real site.
- Exact moments: `OUT=<folder>/dev/showcase node build.mjs --dev`, copy `logo.svg` to `<folder>/dev`, then
  `WORK=<folder> node ../showcase/test/shot.mjs name 1600x900 0.3:2 9.4:1` (world number, then seconds to let it run).
  In that build `__sc.bench(9.4)` gives milliseconds per frame. Never publish a `--dev` build: `grep -c __sc` must print 0.
