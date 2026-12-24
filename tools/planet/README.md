# A very small planet (cloudcinder.com/showcase/planet/)

A chinchilla walks once around a planet 18 metres wide. The scroll turns the ground under it; day, sunset, night and morning
pass on the way. Four places, one per app: a tree with words on lanterns (Translator Pro), reeds that move to the music (Music
Player), a pond that makes bubbles (Fidget Toys), a path of piano keys that sound under its feet (Piano Learning). Press and
hold and the cloud rains; flowers grow where it rained and stay.

| Where | What |
|---|---|
| `index.html` | the words (`data-a` / `data-b` = where on the scroll), the links, `#dock` = the names under the phones at the end |
| `src/main.js` | the walk (`WALK`: scroll to angle), camera (`KEY`), sun (`SUN`), phones on the ground (`PHONE`) and at the end (`LANDW` wide, `PORT` phones), what a touch does |
| `src/globe.js` | air, sky, ground, grass, flowers; `PH` = the angle of every place, `POND`, `KEYS` |
| `src/things.js` | tree, lanterns, reeds, bubbles, keys, fireflies. `frame(angle, z)` gives a place on the globe |
| `src/sound.js` | music and small sounds |

The top of the globe is always the origin and the chinchilla never leaves it: a thing at angle `a` is on top when the walk is at `a`.
Shared parts and tests: `tools/shared/README.md`.
