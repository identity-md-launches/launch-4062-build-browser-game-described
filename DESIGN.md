# Rug Rodeo: design and validation

Stage 1 of 3: the world and the core loop. Everything here is read from the final source in
`src/game`. To install, preview and rebuild, see `README.md` (`npm install`, `npm run dev`,
`npm run build`).

## The idea

You stand on a living room rug in moon pyjamas and a cowboy hat. A butler running backwards has the
other end, and he wants it back. The one mechanic is leaning: it keeps you on the rug, and it also
steers the rug, so every paper moon is a small risk.

## The round

| Rule | Value | Where |
| --- | --- | --- |
| Length | 30 s, then about 1.3 s of ending | `ride.ts` `ROUND`, `index.ts` `FALL_TIME`, `WIN_TIME` |
| Speed | 11 to 18 m/s | `ride.ts` `START_SPEED`, `END_SPEED` |
| Fall | feet past the edge, `abs(slip) > 1`; not possible in the first 2.5 s | `ride.ts` `SAFE_START` |
| Pull | wind-up 0.62 to 0.42 s, pull 0.5 s, rest 2.1 to 0.95 s plus up to 0.5 s, stronger with time | `ride.ts` `pull()` |
| Moon | 50 x streak (streak up to 5, runs out after 3.2 s) | `ride.ts` `passMoons()` |
| Grab | reach 1.25 m becomes 2.4 m for 0.4 s, then a short rest | `ride.ts` `LUNGE_*` |
| Pull held | +50 | `ride.ts` |
| Time | +10 a second, +500 for lasting the round | `ride.ts` |
| Candles | the first topples about 5 s in and reaches the rug at about 8.5 s, closer together later; a hit shoves the rider and ends the streak | `course.ts`, `passCandles()` |
| No input | after 5 s of not leaning the shoves double | `stillFor` |

Ranks by score: Carpet Burn 0, Doormat Deputy 700, Lint Lassoer 1,200, Shag Wrangler 2,500,
Tassel Tamer 4,500, Rug Whisperer 7,500 (only for a rider still on the rug at 30 s).

Controls: `input.move.x` leans, `input.look.x` adds a lean that fades, `jump` (shown as "Grab") or
`primary` reaches for a moon.

## Colour tokens

| Role | Value |
| --- | --- |
| Kit accent | `#e5383b` |
| Kit ink, surface | `#fff3d0`, `#2a1230` |
| Left candles, their light and spilled wax | `RED` `#ff2f22`, wax `#b3101c` |
| Right candles, the same | `GREEN` `#2bff66`, wax `#0c7a3a` |
| Night and fog | `#1c0f22`, from 32 m to 118 m |
| Rug | `#a81c2e`, `#17335c`, `#f0c25a`, `#e8e0cc`, `#2f7d5b`, edge `#5a1022` |
| Pyjamas, moons | `#8fd3f0`, `#fff0b8` tinted `#ffe9a0` |
| Overlay words | `CREAM` `#fff3d0`, outline `INK` `#21101f` |
| Overlay warnings | arrow `WARN` `#ffd23f`, wind-up mark `#ff5a3c` |
| Overlay points | moon `#ffe07a`, pull held `#9dffb0` |

Left is always red and right is always green. A warning is never colour alone: the arrow has a
direction, the butler crouches with a "!" over his hat, and the floor where a candle will land is
striped.

## Typography

- Kit screens: Rubik, from the protected `shell.css`. The game sets no type there.
- Overlay canvas: one rounded system stack at weight 900 with a dark outline. Base size is 34 px in
  a wide view and 24 px on a phone, scaled 0.75 to about 2.2 by importance, and shrunk to fit if a
  line is wider than the free area.
- Labels are sentence case. Shouts (YOINK!, WAXED!, RUG BURN!) are capitals on purpose.

## Components

| File | What it is |
| --- | --- |
| `index.ts` | the definition, the round, the camera, the readouts, the endings |
| `ride.ts`, `course.ts` | the rules, with nothing drawn; where moons hang and which candles fall |
| `ballroom.ts` | hall, windows, candles, warning stripes, moons, lamps |
| `rug.ts` | rippling cloth and tassels; tells feet and hands where its surface is |
| `people.ts` | the rider and the butler |
| `confetti.ts` | one pool of paper, wax and dust |
| `overlay.ts` | lean arrows, the first lesson, wind-up mark, pop-up words |
| `textures.ts`, `audio.ts` | every texture and every sound |

Surfaces are lit standard materials, most of them textured, reflecting one generated room. One
directional light casts the shadows, four coloured lamps stand for the candles, and a soft fill from
the camera keeps faces readable.

## Responsive behaviour

- The overlay is placed from `kit.hud.layout()` every frame and stays 6 to 8 px inside `free`.
- Field of view is 50 degrees in a wide view and opens to at most 74 in a narrow one, so the rug and
  the butler stay in sight on an upright phone. The camera is also higher there.
- Title and end cameras move the people to the right of the card in a wide view and above it on a phone.
- The first lesson names the device: A and D, "Drag here to lean", or "Left stick to lean".
- Reduced motion: no shake, no camera roll, smaller bucks, steady arrows and stripes, no falling confetti.
- Quality: shadow map 2048 or 1024 (none at low), 220 or 90 scraps. Read once, at load.

## Validation

Run in headless Chromium with software rendering, against the built `dist/` served under a subpath.
The scripts lived in `test/scratch` and are not delivered.

| Check | Result |
| --- | --- |
| `npx tsc --noEmit` | no errors |
| `npm run build` | source check clean (11 files), build succeeded |
| No input, 12 rounds | every round lost, in 6.5 to 7.6 s including the fall |
| A balancing bot, 6 rounds | 6 of 6 lasted; the run ended at 31.4 s with progress 1 |
| Rules alone, 2,000 rounds per bot | bots reacting in 0.15, 0.23 and 0.30 s lasted 28%, 10% and 4% of rounds |
| Snapshot | whole scores, progress never fell, health stayed in 0 to 1, health 0 after a fall |
| Keyboard and mouse | Enter to play, arrows and WASD, mouse drag, pause, resume, quit to title, replay from zero |
| Touch, 390 x 844 | left thumb leans both ways, Grab works with a second finger |
| Controller (simulated) | both sticks lean, A grabs |
| Overlay over kit pieces | none in any sampled frame at 320 x 568, 390 x 844, 740 x 360, 960 x 540, 1440 x 900 |
| Sideways scroll | none at those sizes |
| Console | no errors; one three.js deprecation warning from the kit's shadow setting |
| Scene | about 295 draw calls and 180,000 triangles a frame, shadow pass included |
| `taste.mjs` | 15 of 16 |

One pixel check, that the arrows vanish when the rider falls, failed under the test's stepped clock:
Chromium kept old canvas pixels when many frames ran in one task after a screenshot. On the normal
clock all 89 samples taken during the fall were empty.

### Better Interface review

| Domain | Coverage | Result |
| --- | --- | --- |
| Accessibility | Checked | keyboard path, focus ring on the main button, reduced motion, cues beyond colour |
| Layout | Checked at the sizes above | see fixes |
| Writing | Checked | verb labels; endings say what happened |
| Typography | Checked | two one-off sizes on the title at each width |
| Colours | Partly | probe passed text on solid colours; text over the 3D view is outlined, not measured |
| UI | Checked | one kit finding, below |

Fixed while building:

- High: the end card covered the fallen rider. The end camera now frames around it (`src/game/index.ts`, `look`).
- Medium: the title card covered the rider, and hats were cut off at 390 (`src/game/index.ts`, `look`).
- Medium: "Lean!" sat on top of the rider (`src/game/overlay.ts`, `draw`).
- Medium: holding one key threw a new player off in one second; now they teeter for the first 2.5 s (`src/game/ride.ts`, `SAFE_START`).
- Low: green light made faces look ill; added a fill light (`src/game/index.ts`, `setup`).
- Low: the end card ran past a 540 px tall view; one result line removed (`src/game/index.ts`, `finish`).

### Limitations

- The probe's failed check is a border and a shadow together on the kit's card, in the protected
  `src/platform/shell.css`. The page's zoom lock is also the kit's (`index.html`).
- `index.html` is protected, so the title, description, favicon and share tags were added to
  `dist/index.html` after the build. `npm run build` writes the file without them.
- The share image is embedded as data, because the game may not add image files. Most sites that
  unfurl links ignore embedded images; a real share card needs a hosted picture.
- Not tested: a physical phone, a real controller, Safari or Firefox, a screen reader, sound by ear,
  and frame rate on a real graphics card.
