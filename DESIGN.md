# Rug Rodeo: design and validation

Stage 2 of 3: depth. Everything here is read from the final source in `src/game`. To install,
preview and rebuild, see `README.md` (`npm install`, `npm run dev`, `npm run build`).

## Overview

A meme game for a phone or a desk, played in half a minute. You stand on a living room rug in moon
pyjamas and a cowboy hat. A butler running backwards has the other end, and he wants it back.

There is one mechanic, leaning. It keeps you on the rug and it steers the rug, so every paper moon is
a small risk. "Grab" only makes that same lean reach further. Depth is the joke growing: every six
seconds somebody else comes to help the butler pull.

### The five acts

All of it comes from one table, `ACTS` in `src/game/acts.ts`.

| From | Big caption | At each pull | Who is pulling | Moon size, worth |
| --- | --- | --- | --- | --- |
| 0 s | HOLD ON! | YOINK! | the butler | 1, 50 |
| 6 s | CHEF HELPS! | DOUBLE YOINK! | and the chef | 1.2, 60 |
| 12 s | NOW GRANDMA! | TRIPLE YOINK! | and grandma | 1.45, 80 |
| 18 s | AND A HORSE! | HORSE YOINK! | and a horse in a top hat, staring back at you | 1.75, 100 |
| 24 s | BIG BUTLER! | MEGA YOINK! | and the butler swells to 1.75 times his size | 2.1, 150 |

Also growing through the round: speed (11 to 21 m/s), candle height (1 to 1.3), how often candles
fall, how high the rug is thrown, the length of the rider's arm, the camera's distance, and the music,
which speeds up, climbs a key each act and gains claps, a cowbell and hooves.

### The round

| Rule | Value | Where |
| --- | --- | --- |
| Length | 30 s, then about 1.3 s of ending | `acts.ts` `ROUND`, `index.ts` `FALL_TIME`, `WIN_TIME` |
| First 14 s | the tassels catch a rider who reaches the edge and fling them back; it costs the streak and three moons off the hat | `ride.ts` `TASSELS_HOLD` |
| After 14 s | feet past the edge, `abs(slip) > 1`, and the round is over | `ride.ts` `step()` |
| Moon | worth x streak (streak up to 5, runs out after 3.2 s) | `ride.ts` `passMoons()` |
| Pull held | +50, only if the edge was not touched | `ride.ts` `pull()` |
| Time | +10 a second, +1,000 for lasting the round | `ride.ts` `LASTED` |
| Candles | striped floor shows where one will land; a hit shoves the rider, ends the streak and knocks moons off | `course.ts`, `passCandles()` |
| No input | after 5 s of not leaning the shoves double | `stillFor` |

Ranks, by score alone, so a better score never gets a worse name (`RANKS` in `ride.ts`): Carpet Burn
0, Doormat Deputy 1,500, Lint Lassoer 3,000, Shag Wrangler 5,000, Tassel Tamer 8,000, Sheriff of
Shagpile 12,000, Rug Whisperer 17,000. A new rank is announced in the notice line during play.

The name is in the world twice: woven into the near end of the rug, always in view, and on lit gates
across the hall that swing up like a cat flap as each act begins.

## Colors

| Role | Value |
| --- | --- |
| Kit accent | `#e5383b` |
| Kit ink, surface | `#fff3d0`, `#2a1230` |
| Left candles, their light and wax | `RED` `#ff2f22`, wax `#b3101c` |
| Right candles, the same | `GREEN` `#2bff66`, wax `#0c7a3a` |
| Night and fog | `#1c0f22`, from 32 m to 118 m |
| Rug | `#a81c2e`, `#17335c`, `#f0c25a`, `#e8e0cc`, `#2f7d5b`, edge `#5a1022`, name `#fff3d0` |
| Gates | `#a81c2e`, `#7d1226`, border `#f0c25a`, name `#fff3d0` |
| Overlay words | `CREAM` `#fff3d0`, outline `INK` `#21101f` |
| Act captions | `ACT_LIGHT`: `#fff3d0`, `#ffb14a`, `#ff9ccf`, `#ffd23f`, `#ff7a5c` |
| Pulls, saves, hits | `#ff7a5c`; `#ffe07a`; red candle `#ff8a78`, green `#8dffae` |
| Lean arrow, wind-up mark | `WARN` `#ffd23f`, `#ff5a3c` |

Left is always red and right is always green. A warning is never colour alone: the arrow has a
direction, the butler crouches under a "!", and the floor where a candle will land is striped. Each
hit and each catch also throws its own colour of light over the rug (`flash` in `index.ts`).

## Typography

- Kit screens: Rubik, from the protected `shell.css`. The game sets no type there.
- Overlay canvas: one rounded system stack, weight 900, dark outline. The big caption is 104 px in a
  wide view, 64 px upright and 58 px on a phone on its side, never more than 26% of the free height,
  and shrunk to fit the width. Everything smaller is based on 34 px wide or 24 px on a phone.
- Rug and gates: a slab serif stack, drawn into the texture.
- Capitals are kept for shouts. Labels and point pops are sentence case.

## Layout

- The overlay is placed from `kit.hud.layout()` every frame and stays 6 to 8 px inside `free`.
- One big caption at a time, at the top (`Overlay.shout`). Each has a rank: countdown over act, act
  over hit, hit over pull. Smaller words keep under it and never overlap each other.
- Field of view is 50 degrees in a wide view and opens to at most 74 in a narrow one. The camera
  backs up and rises as the crowd grows.
- Title and end cameras move the people right of the card in a wide view and above it on a phone.
- The first lesson names the device: A and D, "Drag here to lean", or "Left stick to lean".
- Reduced motion: no shake, roll, lens snap, leaping flames, swaying candles or chasing bulbs;
  light on a hit is a fifth as bright; captions appear without slamming.
- Quality: shadow map 2048 or 1024 (none at low), 220 or 90 scraps. Read once, at load.

## Elevation and shapes

Depth is real: lit standard materials, most of them textured, reflect one generated room. One
directional light casts the shadows, four lamps stand for the candles, a soft fill from the camera
keeps faces readable, and one more lamp gives the flashes. People and animals are balls and capsules;
arms and legs are stretched to wherever the hands and feet have to be.

## Components

| File | What it is |
| --- | --- |
| `index.ts` | the definition, the round, the camera, the answers to each event, the endings |
| `acts.ts` | the five acts, and speed, distance and time |
| `ride.ts`, `course.ts` | the rules, with nothing drawn; where moons hang and which candles fall |
| `ballroom.ts`, `signs.ts` | the hall, candles, moons and lamps; the gates |
| `rug.ts`, `pile.ts` | the cloth; the moons stacked on the hat |
| `people.ts`, `horse.ts`, `crowd.ts` | the rider and the pullers; the horse; who is there and where they run |
| `parts.ts` | shared limbs, googly eyes and mesh fusing |
| `confetti.ts`, `overlay.ts` | scraps; captions, arrows, point pops |
| `textures.ts`, `audio.ts` | every texture and every sound |

To add something: put its timing in `ACTS`, its rule in `ride.ts` as an event, and its answer in
`events` in `index.ts` (a sound, a light, a caption, a movement). Do not add a second mechanic.

## Validation

Headless Chromium with software rendering, against the built `dist/` served under a subpath. The
scripts lived in `test/scratch` and are not delivered.

| Check | Result |
| --- | --- |
| `npx tsc --noEmit` | no errors |
| `npm run build` | source check clean (17 files), build succeeded |
| Play | the round is running on the first frames after Enter or a tap |
| No input, 14 rounds in the browser | all lost, 15.6 to 20 s long, all Carpet Burn |
| Rules alone, 1,200 rounds a bot | reacting in 0.35, 0.25, 0.18 and 0.12 s: 20%, 38%, 53% and 69% lasted; median scores 6,412, 9,449, 11,173 and 11,950 |
| Shortest round of any bot | 14.0 s of play plus 1.25 s of falling |
| Snapshot | whole scores, progress never fell |
| Keyboard and mouse | arrows, A and D, mouse drag; Space and F grab; pause, resume, play again from zero, quit |
| Touch, 390 x 844 | left thumb leans both ways, Grab with a second finger, pause button; Grab is 76 x 56 px |
| Controller (simulated) | left stick leans both ways, A grabs |
| Overlay over kit pieces | none in 313 sampled frames of a full round at each of 320 x 568, 390 x 844, 740 x 360 and 1440 x 900, and at 900 x 600 with reduced motion; also none at 1280 x 720 on the build before a last change to the phone's end camera |
| Score visible | in every sampled frame |
| Sideways scroll, console errors | none; one three.js deprecation warning from the kit's shadow setting |
| Sound | present all round, highest level 0.28 of full scale (RMS) |
| Game logic alone | held 60 frames a second with drawing left out |
| Scene | about 350 draw calls and 250,000 triangles a frame, shadow pass included |
| `taste.mjs` | every check passed but one, below |

### Better Interface review

| Domain | Coverage | Result |
| --- | --- | --- |
| Accessibility | Checked | keyboard path, focus ring on the main button, reduced motion, cues beyond colour, touch target |
| Layout | Checked at the sizes above | see fixes |
| Writing | Checked | verb labels; captions of one to three words; endings say what happened |
| Typography | Checked | captions shrink to fit at 320 px |
| Colors | Partly | probe passed text on solid colours; text over the 3D view is outlined, not measured |
| UI | Checked | one kit finding, below |

Fixed while building:

- High: a gate passed through the raised camera and filled the view; gates now swing up (`src/game/signs.ts:18`).
- Medium: scraps and a fallen candle's flame filled the view near the lens (`src/game/confetti.ts:6`, `src/game/ballroom.ts:259`).
- Medium: point pops printed over one another (`src/game/overlay.ts:145`).
- Medium: a caption swelled over the objective line as it landed (`src/game/overlay.ts:159`).
- Medium: on a phone the winner was cut off by the top of the view (`src/game/index.ts`, `look`).
- Medium: a faller could be given a worse rank than a lower score (`src/game/ride.ts`, `rankAt`).
- Low: "Missed!" showed with no moon in reach (`src/game/index.ts:196`).

### Limitations

- The probe's failed check is a border and a shadow together on the kit's card, in the protected
  `src/platform/shell.css`. The page's zoom lock is also the kit's (`index.html`).
- `index.html` is protected, so the title, description, favicon and share tags were added to
  `dist/index.html` after the build. `npm run build` writes the file without them.
- The share image is embedded as data, because the game may not add image files. Most sites that
  unfurl links ignore embedded images; a real share card needs a hosted picture.
- At 320 x 568 the end card covers most of the view, so the people behind it are mostly hidden.
- Not tested: a physical phone, a real controller, Safari or Firefox, a screen reader, sound by ear,
  how hard it feels to real players, and frame rate on a real graphics card.
