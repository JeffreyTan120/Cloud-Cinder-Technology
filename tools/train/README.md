# The night train (cloudcinder.com/showcase/train/)

A table at the window of a night train, a chinchilla, and one phone per app along the line: rain in the country, a city whose
signs are words (Translator Pro), northern lights that follow the music (Music Player), a misted window with drops to pop
(Fidget Toys), birds on wires like notes at sunrise (Piano Learning). A tunnel hides every change of scene.

| Where | What |
|---|---|
| `index.html` | the words (`data-a` / `data-b` = where on the scroll), the links, `#dock` = the names under the phones at the end |
| `src/main.js` | camera (`KEY`), tunnels (`TUN`), light per scene (`LIGHT`), the birds' tune (`TUNE`), where the phones stand (`SEATS`), what a touch does |
| `src/room.js` | the carriage: pictures lit by lamp, window, phone and sun, mixed live; shadows and reflections of what stands on the table |
| `src/glass.js` | the window: rain, mist that can be wiped, the reflection of the carriage |
| `src/out.js` | what goes by outside, one scene per number |
| `src/sound.js` | music and rails |
| `bake/` | the carriage as a Blender script and its packing. Needed only when the carriage changes |

Things to touch: wipe the window, the lamp, the chinchilla, the big drops, the birds.
Shared parts and tests: `tools/shared/README.md`.
