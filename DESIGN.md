# Rug Rodeo: design and validation

Stage 3 of 3: finished. Everything here is read from the final source in `src/game`. To install,
preview and rebuild, see `README.md` (`npm install`, `npm run dev`, `npm run build`).

## Overview

A meme game for a phone or a desk, played in half a minute. You stand on a living room rug in moon
pyjamas and a cowboy hat. A butler running backwards has the other end, and he wants it back.

There is one mechanic, leaning. It keeps you on the rug and it steers the rug, so every paper moon is
a small risk. "Grab" makes that same lean reach further, but one that closes on nothing costs the
streak and some balance, so it has to be timed. Depth is the joke growing: every six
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
| Falling off | feet past the edge, `abs(slip) > 1`, and the round is over | `ride.ts` `step()` |
| Tassels | three times, and only in the first 14 s, they catch a rider who reaches the edge and fling them back; it costs the streak and three moons off the hat | `ride.ts` `TASSELS`, `TASSELS_HOLD` |
| Grab | reaches further for 0.4 s, again after 0.75 s; with no moon caught the streak ends, the rider lurches outwards and the next grab takes 1 s more | `ride.ts` `MISS_LURCH`, `MISS_REST` |
| Moon | worth x streak (streak up to 5, runs out after 3.2 s) | `ride.ts` `passMoons()` |
| Pull held | +50, only if the edge was not touched | `ride.ts` `pull()` |
| Time | +10 a second, +1,000 for lasting the round | `ride.ts` `LASTED` |
| Candles | striped floor shows where one will land; a hit shoves the rider, ends the streak and knocks moons off | `course.ts`, `passCandles()` |
| No input | after 5 s of not leaning the shoves double and a push to the nearer edge keeps growing; after 9 s the tassels let go. An untouched round is over in about 9 to 11 s | `ride.ts` `EASY_MARK`, `DOZED_OFF` |

Ranks, by score alone, so a better score never gets a worse name (`RANKS` in `ride.ts`): Carpet Burn
0, Doormat Deputy 1,500, Lint Lassoer 3,000, Shag Wrangler 5,000, Tassel Tamer 8,000, Sheriff of
Shagpile 12,000, Rug Whisperer 17,000. A new rank is announced in the notice line during play.

### What answers each event

Every event has a movement, a sound and a caption. They are wired in `events` in `src/game/index.ts`.

| Event | On the view | Movement | Sound |
| --- | --- | --- | --- |
| Buck | Boing! Hup! Bonk! Wheee! Oof! at the tassels | rug jumps, rider squashes and springs, threads fly | thump and a bedspring squeak |
| Butler winds up | HNG! growing to HNNNNG! over his hat | he squats, shivers and goes red | creak |
| Pull | YOINK! up to MEGA YOINK! | a hump cracks down the rug like a whip, pullers stretch, eyes bulge, lens snaps in | boing, low thump, everybody shouts |
| Pull held | Still on! +50 | green light | two notes up |
| Grab | Gimme! Mine! Come here! | arm stretches to the moon | swipe |
| Moon, or none | +points; Missed! or Swish! | torn paper, gold light, moon lands on the hat; a miss makes him lurch and jolts the view | chime, higher with the streak; a dull note |
| Candle falls | TIMBER! | it rocks, drops, and wax flies | boom |
| Candle hit | WAXED! | rug jumps the candle, moons fly off | splat, boing, groan |
| Tassels save you | WHOA! SO CLOSE! LAST TASSEL! | flung back on, threads fly | boing and a gasp |
| New act | the act's caption | somebody runs in, flames leap, confetti | cymbal and chord, a neigh for the horse |
| Rank up | Rank up: name (the kit's notice line) | the moons on the hat jump, gold scraps | three notes |
| Last three seconds | 3! 2! 1! | flames leap | rising beeps |
| Fall | OFF YOU GO! then RUG BURN! | somersault, pancake landing, hat spins off, pullers dance | slide whistle, thud, sad brass, the butler laughs |
| Win | YEE-HAW! | rider bounces, pullers flop, confetti | fanfare, cheering and applause |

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
- Capitals are kept for shouts. Labels, bucks, grabs and point pops are sentence case.
- Each big caption is tilted about two degrees, one way and then the other.

## Layout

- The overlay is placed from `kit.hud.layout()` every frame and stays 6 to 8 px inside `free`.
- One big caption at a time, at the top (`Overlay.shout`). Each has a rank: countdown over act, act
  over hit, hit over pull. Smaller words keep under it, never
  overlap each other and are never printed over the rider; one with no room is left out.
- Field of view is 50 degrees in a wide view and opens to at most 74 in a narrow one. The camera
  backs up and rises as the crowd grows.
- Title and end cameras move the people right of the card in a wide view, further right on a phone on
  its side, and above the card on an upright phone. Candles beside the camera duck out of the end shot,
  and a missed moon shrinks as it goes by, so nothing fills the view.
- The first lesson names the device: A and D, "Drag here to lean", or "Left stick to lean".
- Reduced motion: no shake, roll, lens snap, leaping flames, swaying candles or chasing bulbs;
  light on a hit is a fifth as bright; captions appear without slamming.
- Quality, followed whenever the player changes it (`fit` in `index.ts`): high has a 2048 shadow map, 260
  scraps, glow and 4x smoothing; medium 1024, 180, glow and 2x; low has no shadows, 90 scraps, no glow
  and two thirds of the hall.

## Elevation and shapes

Depth is real: lit standard materials, most of them textured, reflect one generated room. One
directional light casts the shadows, four lamps stand for the candles, a soft fill from the camera
keeps faces readable, and one more lamp gives the flashes. Flames,
bulbs and flashes glow through a bloom pass; highlights are capped first, so that the shiny floor does
not. A flash is placed above and in front of what it marks, so nobody is bleached by it. People and animals are balls and capsules;
arms and legs are stretched to wherever the hands and feet have to be.

## Sound

All of it is made in `src/game/audio.ts` and runs through one limiter into `kit.audio.out`.

- Bed in play: a hoedown for plucked strings, tuba and spoons, 122 to 174 beats a minute, up a key and
  up an instrument with each act, over the rumble of the rug, which roughens near the edge.
- Bed behind the menus: the same tune at 92, tuba, brushes and a soft pluck. It waits about two seconds
  after a round, for the last laugh. A browser keeps it silent until the first key or tap.
- Voices: saws through three vowel filters make the shouts, gasps, cheers and the butler's laugh.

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
scripts lived in `test/scratch` and are not delivered. Screenshots were taken with the clock stepped
30 frames to the second. Input runs were in real time with the drawing calls left out.

| Check | Result |
| --- | --- |
| `npx tsc --noEmit` | no errors |
| `npm run build` | source check clean (17 files), build succeeded |
| Looked at, 1280 x 720, 390 x 844, 844 x 390 | title, lesson, every act, pulls, hits, falls, the win and the end card |
| Keyboard, 1280 x 720 | whole rounds with the arrows and Space; pause stopped the clock, Enter went on; Enter played again |
| Touch, 390 x 844 and 844 x 390 | whole rounds with a thumb dragging and a second finger on Grab; tap to play again |
| Controller (simulated), 1280 x 720 | whole rounds, one of them won, with the left stick and A |
| Overlay over the kit's pieces or the edge of the view | none, by reading the overlay's pixels on every fifth frame at the three sizes, at 320 x 568 with reduced motion and at 1280 x 720 with reduced motion and low quality |
| No input | see the revision below |
| Sound | present all round; highest sample 0.93 of full scale, so nothing clips |
| Network | the page, its script and its style sheet, and nothing else |
| Console errors, sideways scroll | none; one three.js deprecation warning from the kit's shadow setting |
| Script time a frame | about 6 ms on a slow four-core server, drawing calls left out |
| Scene | 350 to 400 draw calls and about 250,000 triangles a frame, shadow pass included |
| `taste.mjs` | 15 of 16 checks passed on the build before the revision; the other is the kit card, below |

### Revision: no input, and the grab

Two reports were reproduced and fixed in `src/game/ride.ts`. The rules were run alone with seeded
chance, before and after the change (2,000 rounds for no input, 500 or 1,000 for each other row).

| Player | Before | After |
| --- | --- | --- |
| Touches nothing, steps of 1/20, 1/30, 1/60 and 1/144 s | 73 to 75% still riding at 15 s, the last off at 28.2 s | none past 11.2 s, middle round 9.3 s |
| Holds one direction | off at 14.0 to 14.8 s | off at 6.3 to 7.5 s |
| Only mashes Grab, middle score | 3,161 | 1,214 |
| Reacts in 0.2 s: no grab, timed grab, mashed grab, middle score | 5,870, 11,120, 10,720 | 5,870, 10,970, 7,340 |
| The same player, rounds lasted out of 500 | 437, 437, 437 | 437, 438, 377 |
| Reacts in 0.25 s and chases moons, rounds lasted: timed, mashed | 226, 224 | 230, 113 |

On the new `dist/`, in headless Chromium with the game's clock stepped by hand:

| Check | Result |
| --- | --- |
| Touching nothing, two rounds at each of the three sizes | all six over at 9.1 to 9.5 s, Carpet Burn, and Play again started a fresh round |
| Keyboard, touch (both phone sizes), simulated controller | five whole rounds, 16 to 30 s, two of them lasted |
| New caption LAST TASSEL! | seen at 844 x 390, clear of the kit's pieces; not caught in a picture at the other two sizes, where longer captions already fit |
| Network, console errors | none |

`taste.mjs` was started again and stopped at its first picture: a 30 s limit, too short for this
machine's software rendering. The title screen and the page head are the same as when it last passed.

Not repeated for this revision: the overlay pixel readings, sound levels and script time above,
which the change does not reach.

### Better Interface review

| Domain | Coverage | Result |
| --- | --- | --- |
| Accessibility | Checked | keyboard path, focus ring on the main button, reduced motion, cues beyond colour, touch target |
| Layout | Checked at the sizes above | see fixes |
| Writing | Checked | verb labels; captions of one to three words; endings say what happened |
| Typography | Checked | captions shrink to fit at 320 px |
| Colors | Partly | text over the 3D view is outlined, not measured |
| UI | Checked | one kit finding, below |

Fixed in this stage:

- High: a missed moon flew past the lens and covered the rug (`src/game/ballroom.ts:297`).
- High: flashes bleached the winner and the pullers white (`src/game/index.ts:167`).
- Medium: a candle could stand between the camera and the winner (`src/game/ballroom.ts:254`).
- Medium: point pops were printed over the rider (`src/game/overlay.ts:132`).
- Medium: the title card covered the rider on a phone on its side (`src/game/index.ts:378`).
- Medium: on an upright phone the winner's hat was cut off and the faller sat behind the card (`src/game/index.ts:388`).
- Medium: bucks and grabs had no caption (`src/game/index.ts:40`).
- Low: a faint lean arrow looked muddy over the floor (`src/game/overlay.ts:113`).
- Low: no sound behind the menus (`src/game/audio.ts:174`).
- Low: quality changes did not reach shadows and scraps until a reload (`src/game/index.ts:150`).

### Limitations

- Frame rate on a real graphics card was not measured: this machine has none. The 30 frames a second
  at 1280 x 720 is expected from the script time and the size of the scene, not proven. If a machine
  falls behind, the kit lowers the resolution, and Low quality drops shadows, glow and a third of the hall.
- Sound was measured, not listened to.
- The probe's failed check is a border and a shadow together on the kit's card, in the protected
  `src/platform/shell.css`. The page's zoom lock is also the kit's (`index.html`).
- `index.html` is protected, so the title, description, favicon and share tags were added to
  `dist/index.html` after the build. `npm run build` writes the file without them.
- The share image is embedded as data, because the game may not add image files. Most sites that
  unfurl links ignore embedded images; a real share card needs a hosted picture.
- At 320 x 568 the end card covers most of the view, so the people behind it are mostly hidden.
- Not tested: a physical phone, a real controller, Safari or Firefox, a screen reader, and how hard it
  feels to real players.
