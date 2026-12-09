# Zone review: Driftwood Isle (clean room), round 2, opus

> Written by: Claude (Opus 5.5 reviewer lane)

- **Zone:** Driftwood Isle
- **Side:** cleanroom
- **Repo:** `/Users/raynos/projects/game-demos/driftwood-clean-room`
- **SHA:** `dca81c89a4da23c703b4d48c9bb3ecdd11f89099`
  (origin/main, level with HEAD; `git status -sb` clean:
  `## main...origin/main`)
- **Author:** opus
- **Date:** 2026-12-08
- **Blind:** written without reading `docs/REVIEW-R1.md`,
  `docs/BORROW-R1.md`, or any other review draft.

Path shorthand used below:

- `S/` is `tmp/zone-review/driftwood-r2-cleanroom-opus/shots/` in this
  repo (my own captures); `S/bot/` is the room's story bot run in my
  session; `sheets/` is the same scratch folder's contact sheets.
- `M/` is the room's `docs/media/` (shot from 1151cc4; same world).

## Launch, and how it was played

- `git archive dca81c8` into the scratch `src/`, `node_modules` linked
  to the room's own. Worked.
- `npx vite build` then `npx vite preview --port 5410 --strictPort`:
  worked, used for the first 15 minutes (phone portrait, mouse and
  keyboard).
- The room's story bot (`tools/bots/story.js`) imports
  `/src/world/ways.ts` at run time, so it needs the dev server: switched
  to `DW_PORT=5410 npx vite --port 5410 --strictPort`. Worked; the save
  carried over (same origin).
- Browser: `agent-browser --session zr-driftwood-r2-cleanroom-opus`,
  headless. Phone portrait 402x874, desktop 1440x900, then the touch
  layouts with `?touch` at 402x874 and 874x402. Closed at the end;
  server stopped.
- Input: agent-browser's `keydown` sends no `code`, and the game reads
  `e.code`, so keys were sent as page `KeyboardEvent`s with `code` and
  the attack as a pointer event on the HUD's own attack button. The
  camera was turned by setting its yaw (as a mouse look would).
- Play, in order:
  1. A fresh save from the title, by my own steering, 0 to 13 min of
     game clock (W9 timed here): L1 to L4, mq01, most of mq02, a side
     quest, a lost happening, Old Pincer (elite), 5 deaths.
  2. The room's story bot from my save, desktop: mq02 turn-in, mq03
     sailing to Lighthouse Rock, L6. It stuck for 4+ min at the
     lighthouse marker; I took over (band 4-6 fight).
  3. The room's forged save `tools/bots/saves/mq10-level13.raw`: the bot
     sailed to the Maelstrom and beat Dread Admiral Maw (45 s, 33
     telegraphs, 19 rolls), L15; then wedged on the Dry Deep floor on
     the way to the Forge Riser; I walked it out by hand.
  4. `mq12-level16.raw`: I took mq12 from Smith Brakka, died to a Bone
     Hound in the Bonefields, then (debug teleport to the sea over the
     Trench) dived the Trench from the surface by hand, and fought the
     Pearl Warden twice.
  5. `level19-final.js`: Old Hunger, by hand with an input-only loop
     aimed at its tentacles, four attempts.
  6. Every screen: title, loading, map, bag, journal, shop, chat,
     settings, in mouse mode at phone width and in touch mode.

Debug tools used, and where: `__dw.tp` / `player.teleport` for the
band 4-6 fight, the Trench approach and the Pearl Warden retry; the
room's forged saves for L13, L16 and L19. Nothing else was forced.

## Scores

Summary (details per criterion below):

| Id  | Sc | Id  | Sc | Id  | Sc | Id  | Sc | Id  | Sc | Id  | Sc |
|-----|---:|-----|---:|-----|---:|-----|---:|-----|---:|-----|---:|
| G1  | 8  | W1  | 7  | M1  | 8  | A1  | 7  | U1  | 8  | P1  | 7  |
| G2  | 6  | W2  | 7  | M2  | 7  | A2  | 6  | U2  | 8  | P2  | 6  |
| G3  | 7  | W3  | 8  | M3  | 7  | A3  | 6  | U3  | 6  | P3  | 6  |
| G4  | 6  | W4  | 7  | M4  | 8  | A4  | 7  | U4  | ?  | P4  | 5  |
| G5  | 7  | W5  | 6  | M5  | 7  | A5  | 6  | U5  | 7  | P5  | 7  |
| G6  | 8  | W6  | 7  | M6  | 6  | A6  | 7  | U6  | 7  | P6  | ?  |
|     |    | W7  | 8  | M7  | 5  | A7  | 6  | U7  | 8  | P7  | 3  |
|     |    | W8  | 7  | M8  | 7  | A8  | 7  | U8  | 7  |     |    |
|     |    | W9  | 6  | M9  | 8  | -   |    | U9  | 7  |     |    |
|     |    | W10 | 5  | M10 | 7  | -   |    | U10 | 7  |     |    |
|     |    | W11 | 8  | M11 | 8  | -   |    | U11 | 7  |     |    |
|     |    | W12 | 8  | M12 | 6  | -   |    |     |    |     |    |

### G: Graphics

**G1 Look and feel: 8**

- Strength: the style is set from the first frame. The title is a
  painted Wind Waker sky over the camp, the sail-in shows the hero on
  the Sandpiper's deck in turquoise shallows under the ringed planet,
  and sailing out of Port Barnacle past the Crown Stones reads as one
  confident toon world. Nothing looks like AI concept art.
- Weakness: the Dry Deep loses the style's warmth: blue on blue, few
  value steps, faceted rocks with nothing to read (the Forge Riser
  floor, the Trench water column). The Maelstrom Keep is a plain blue
  stone box.
- Evidence: `S/p-002-title.png`, `S/p-003-intro.png`,
  `S/bot/184547-tick.png`, `S/d-005-sail.png`, `S/bot/185317-tick.png`,
  `sheets/golden-d.jpg`.

**G2 Detail of the zone: 6**

- Strength: Castaway Camp is dense (stalls, awnings, lanterns, barrels,
  pier, flags, a zipline tower), Port Barnacle's half-timbered houses
  and market stalls are well dressed, and the meadows carry flowers and
  grass clumps.
- Weakness: much of the rock is big flat-shaded slabs and blocks with
  no surface detail (Port Barnacle's retaining walls, Lighthouse Rock's
  ledge, the Deep floor). The Trench is an empty blue column, and the
  Sunken Palace is pale lilac boxes and columns on a flat void.
- Evidence: `S/d-011-l13.png`, `S/bot/184119-tick.png`,
  `S/d-019-trench-mid.png`, `S/d-020-trench-bottom.png`,
  `S/d-016-to-trench.png`.

**G3 Light and image: 7**

- Strength: toon light with coloured shadows and a rim; a pink and
  violet sunset, a blue (never black) night with lanterns, a storm that
  darkens and rains, caustics in the shallows. Light changes the mood
  across the 15-minute day.
- Weakness: the night beach goes grey and flat, and in the Dry Deep
  the light is one blue wash with glowing props, so forms do not sit
  in it. Contact shadows under props are weak.
- Evidence: `S/p-030-pincer.png` (sunset), `S/p-032-pincer-fight.png`
  (storm at night), `S/p-035.png` (night beach),
  `S/bot/185637-tick.png` (Deep).

**G4 Composition: 6**

- Strength: from the sea and the roads the views are framed: the
  lighthouse rock across the bay from the plank beach, the volcano
  spire behind the palms, Port Barnacle's stair up to its gate.
- Weakness: the camera often fails the frame in play: it jams into the
  hero's head and backpack against rock (desktop, behind the camp
  shack), into crates, palms and a crystal at the throne, and frames a
  rock face for minutes in the Deep. In portrait at Nana's stall the
  awning fills half the screen.
- Evidence: `S/d-001-hud.png`, `S/p-037.png`, `S/p-021.png`,
  `S/d-026-hunger-2.png`, `S/bot/185637-tick.png`,
  `S/p-024.png` (good), `S/p-006.png`.

**G5 Biomes look distinct: 7**

- Strength: on the surface each place reads at a glance: the camp's
  striped awnings, the red-white lighthouse, Port Barnacle's red roofs,
  the lava-seamed Emberpeak spire, the atoll ring, Lanternroot's
  mushroom houses, the Crown Stones' obelisks.
- Weakness: below the sea the places blur into one blue: Glasswater,
  the Shell Dunes, the Bonefields and the Forge floor differ by props
  more than by shape, colour and light.
- Evidence: `sheets/zone-d.jpg` (from `M/zone/`), `sheets/golden-d.jpg`,
  `S/p-029-pincer.png`, `S/bot/185317-tick.png`, `S/d-015-map-mq12.png`.

**G6 Effects: 8**

- Strength: a storm front I sailed into had rain, a lightning bolt and
  a waterspout that threw the Sandpiper; telegraph cones and rings are
  clear and on-style; hit numbers, slash trails, the happening's light
  pillar and flares, foam and wake.
- Weakness: some fx read as flat white streaks (the water surface from
  below looks like scribbles in the sky), and the Trench and palace
  have almost no particle life.
- Evidence: `S/d-010-bruiser.png`, `S/p-032-pincer-fight.png`,
  `S/p-034-after.png`, `S/p-018-sands.png`, `M/clips/storm-at-sea.mp4`.

### W: Good zone, good content, good world

**W1 First five minutes: 7**

- Strength: a real hook: sail in, wash up, Nana Koa names the stakes
  with jokes, a clear first task, the waypoint and a route line ("Walk
  to the foot of the meadow stair"), the meadow opens on a vista of the
  whole bay, and other sailors are already fighting crabs.
- Weakness: it is punishing: I died twice in the first 5 minutes to
  crab packs and to Old Pincer (an L3 elite at 290 HP) who sits 10 m
  from the first plank on the quest route. Tips overlap the HUD in
  mouse mode at phone width.
- Evidence: `S/p-004-intro2.png`, `S/p-007-talk.png`, `S/p-012.png`,
  `S/p-014-fight.png`, `S/p-022-elite.png`, play log below.

**W2 Zone depth: 7**

- Strength: three layers (islands, sea, Dry Deep) with about 40 named
  places over bands 1-20, three dungeons, a roaming pirate ship, the
  Trench and the Throne. I crossed the camp, the Stepping Sands,
  Lighthouse Rock, Gullwing Shoals, Port Barnacle, the Maelstrom Keep,
  Emberroot Forge, the Bonefields edge, the Trench and the Throne.
- Weakness: the Deep is wide but thin: long walks over bare faceted
  floor between sites, and the Trench descent (about 240 m down) has
  one jelly in it. Some sites are a single prop group in open sea.
- Evidence: `S/d-015-map-mq12.png`, `S/t-006-map-portrait.png`,
  `S/d-019-trench-mid.png`, `sheets/zone-d.jpg`.

**W3 Zone quests: 8**

- Strength: 13 main quests with many steps each (The Tide Crown), 21
  side quests with names and jokes ("Gull-ty Pleasures"), a reward
  card on every offer (XP, sand dollars, items), turn-ins that pay
  (coconut water, the harpoon, the tide bell clapper), and a story that
  moves across all three layers.
- Weakness: the late steps are thin as content ("Dive into the
  Trench" is one long swim down an empty column) and the last two are
  walled by boss tuning (P7). The lighthouse step's marker sits on a
  ledge the hero cannot reach.
- Evidence: dialogue text in the play log; `S/p-016.png`,
  `S/t-007-journal-portrait.png`, `S/bot/184119-tick.png`,
  `S/d-020-trench-bottom.png`.

**W4 Zone enemies: 7**

- Strength: a roster of 39 kinds across six bands with rare variants
  ("Swift Trench Angler") and five elites; I met Sand Scuttlers,
  Puddle and Rainbow Jellies, Snapjaws, Biscuit Gulls, Bilge
  Deckhands, a Barnacle Bruiser, Bone Hounds, Trench Anglers and Abyss
  Jellies, each with its own silhouette.
- Weakness: Old Pincer as a soft gate sits on the first main quest's
  path, so a new player meets the elite before the first level-up
  feels earned. Packs of three crabs on the stair kill a level-4 hero.
- Evidence: `S/p-021.png`, `S/p-029-pincer.png`, `S/p-035.png`,
  `S/d-023-warden-2.png`, `sheets/combat-d.jpg`.

**W5 Special bosses: 6**

- Strength: Old Hunger is a true set piece: four tentacles at the rim,
  then the arena floods and the angler charges through it, phase
  checkpoints, a throne to set the crown in. Maw, Scuttle, Rustjaw,
  Cindermaw, the Pearl Warden each have a lair and a bar; none is met by
  accident.
- Weakness: Dread Admiral Maw is a human-sized pirate in a bare blue
  courtyard. The Pearl Warden fights in a lilac void and has 13,481 HP
  with adds; Old Hunger 17,420 HP and hits from out of frame while the
  hero sits on the throne. The fights are long and walling.
- Evidence: `S/bot/184957-tick.png`, `S/d-023-warden-2.png`,
  `S/d-028-hunger-tentacle.png`, `S/d-032-hunger-p1.png`,
  `S/d-026-hunger-2.png`.

**W6 Combat activities: 7**

- Strength: timed happenings of different kinds: Low-Tide Treasure
  (dig before the sea returns), Storm Front, Whale Song, Raid, Feeding
  Frenzy, Ghost Tide, the Flying-Fish Race, plus a bounty board with a
  joke title for every first kill.
- Weakness: from play, they blur into "go to the pillar before the
  timer runs out". The bounty titles fire as toasts in the middle of a
  fight.
- Evidence: `S/p-017.png`, `S/p-020.png`, `S/p-030-pincer.png`,
  `S/d-016-to-trench.png`, `M/clips/sword-fight.mp4`
  (`sheets/clips1.jpg`).

**W7 Non-combat activities: 8**

- Strength: sailing your own boat with fittings, swimming and diving,
  Skimmer the manta, ziplines (6), root risers (11), vents (5), a tide
  you change with a bell, a painter and a hermit to talk to, a race,
  bottle notes, shells.
- Weakness: the boat runs aground on the low-tide sandbars over and
  over ("the Sandpiper is aground; wading out to whistle her off" three
  times in two minutes, and stuck beached by Port Barnacle).
- Evidence: `S/d-005-sail.png`, `S/bot/184817-tick.png`,
  `S/bot/184907-tick.png`, `S/p-028-juno.png`,
  `S/d-018-trench-dive.png`,
  `sheets/clips2.jpg`.

**W8 Exploring pays: 7**

- Strength: 24 message bottles with two-line jokes, 40 golden shells,
  vistas and caches, "rumoured" places on the map that fill in as you
  find them, set rewards.
- Weakness: in 13 minutes of free play nothing hinted a secret to me;
  finds are listed in the journal but the world does not point at them.
  The Trench and Deep floor reward the walk with little.
- Evidence: `S/p-ui-KeyM.png` ("rumoured" names),
  `S/t-007-journal-portrait.png` (Finds tab), code
  `src/sim/quests/content/collectibles.ts`.

**W9 Density and flow: 6**

- Strength: something new turns up often: other sailors, a happening
  called with a countdown, a fail, an elite, a storm at sunset, a
  painter at her easel. A set piece (the storm, then Old Pincer at night
  in the rain) landed at 8.5 to 9.5 minutes.
- Weakness: notices came about once a minute, under the 20-40 s target,
  and the walk between them is long when you fight the route. See the
  timings table.
- Evidence: W9 table below; `S/p-017.png`, `S/p-028-juno.png`,
  `S/p-032-pincer-fight.png`.

**W10 Built well: 5**

- Strength: a route graph walks you leg by leg ("Climb the stairs to
  the lookout"), stairs and trails lead to places, and roads to the
  edge islands exist.
- Weakness: snags. The Lighthouse step's marker stands on a ledge
  above a rock face the room's own bot could not leave for 4 minutes;
  the boat beaches on low-tide bars; the bot wedged on the Deep floor
  near the Forge Riser; I wedged behind the camp's shack on a slope. The
  room's own snag audit scores islands 4 of 6.
- Evidence: `S/bot/184119-tick.png`, `S/bot/184907-tick.png`,
  `S/bot/185637-tick.png`, `S/p-018-sands.png`, `S/p-040.png`,
  `docs/NEXT.md` (room).

**W11 Happenings: 8**

- Strength: all three parts are there: a countdown chip, a fail
  branch I hit myself (Low-Tide Treasure lost as the tide came back),
  and a light pillar with flares that reads from 150 m; sailors are
  called to it and talk about it in zone chat afterwards.
- Weakness: the chip stacks on the crew list and the quest banner in
  mouse-mode portrait; the dig spots did not show from the beach.
- Evidence: `S/p-017.png`, `S/p-018-sands.png`, `S/p-020.png`,
  `S/p-040.png` (pillar), `S/d-016-to-trench.png` (Whale Song chip).

**W12 Its own pillars and signature: 8**

- Strength: the held-up sea is a real idea and the game is built on it:
  a planet-driven tide that bares reefs, a dry world under a ceiling of
  water, the Maelstrom ride down, the Trench, the Throne flood. "The sea
  is held up. Go and see what is under it." is the whole pitch.
- Weakness: the under-world half, the zone's signature, is its weakest
  looking half.
- Evidence: `S/p-002-title.png`, `S/d-019-trench-mid.png`,
  `S/d-032-hunger-p1.png`, `M/trailer/driftwood-main-45s.mp4`
  (`sheets/trailer-main.jpg`).

### M: Good and fun MMO

**M1 Feels alive: 8**

- Strength: a "Crew nearby" list of named sailors with levels and
  classes ("Kala Reef", "Sunny Pell, 8 Gunner") doing things (fighting
  a Sand Scuttler, heading to Low-Tide Treasure); zone chat in which
  they say grats on your level, warn of storms, joke; sailors in boats
  at sea; folk at their trades.
- Weakness: the sailors are simulated, and chat repeats a theme
  (storms, crabs) within a session.
- Evidence: `S/p-012.png`, `S/p-017.png`, `S/d-005-sail.png`,
  `S/bot/184547-tick.png`, `S/d-020-trench-bottom.png`.

**M2 Levels and bands: 7**

- Strength: levels 1-20 from kills, a level ring, band labels on the
  map ("Lv 10-12"), foes' level dots by colour, yellow "!" givers,
  "Lv 2" on quest cards.
- Weakness: I did not see a grey "!" for a low quest; nameplates show
  "Lv 3 Old Pincer" without a con colour I could read in play.
- Evidence: `S/p-ui-KeyM.png`, `S/d-015-map-mq12.png`,
  `S/p-032-pincer-fight.png`, `S/t-007-journal-portrait.png`.

**M3 A hub: 7**

- Strength: Castaway Camp has a giver-vendor (Nana Koa), a painter,
  quest boards and sailors; Port Barnacle has givers, traders and a
  safe haven; Lanternroot is the Deep's hub.
- Weakness: the camp hub is small and crowded for its camera; the
  bounty board was not where I met the game first.
- Evidence: `S/p-007-talk.png`, `S/p-008.png`, `S/d-011-l13.png`,
  `S/bot/183542-turnin-mq02_boat-nana.png`.

**M4 Quests, chat and shops as systems: 8**

- Strength: accept with a reward card, track with route legs, turn in
  with lines, a journal with Where/Now; chat with six quick phrases
  that get answered; a shop with Buy, Fittings and Sell tabs and
  prices.
- Weakness: in mouse mode at phone width the dialogue squeezes into a
  one-word column with the quest card overlapping the buttons; the
  tracker's route label sometimes lags the step ("Walk to the foot of
  the meadow stair" after the turn-in).
- Evidence: `S/p-008.png`, `S/p-009-shop-fittings.png`, `S/p-016.png`,
  `S/p-ui-KeyJ.png`, `S/d-005-sail.png`.

**M5 Loot and economy: 7**

- Strength: sand dollars from kills and quests, coconut water as a
  sink, boat fittings from 210 to 600 with stat lines, weapon compare
  ("Attack 10 > 14 +4") and swaps, sell values.
- Weakness: by L19 the hero sits on 2,793 sand dollars with little to
  spend them on; drops are mostly materials.
- Evidence: `S/p-009-shop-fittings.png`, `S/t-005-bag-portrait.png`,
  `M/hud/shop-p.jpg`, `M/hud/bag-landscape.jpg`.

**M6 Core loop: 6**

- Strength: fight, level, unlock a weapon or a fitting, sail somewhere
  harder: it works, and the 15 minutes ended on a payoff (the boat
  quest done, level 5, set sail).
- Weakness: the curve is spiky: five deaths in my first 13 minutes,
  then a long easy middle (Maw in 45 s), then two bosses that wall a
  level-appropriate hero.
- Evidence: play log; `S/bot/185039-complete-mq10_maelstrom.png`,
  `S/d-023-warden-2.png`, `S/d-032-hunger-p1.png`.

**M7 Combat is fun: 5**

- Strength: telegraphs drawn on the ground before the hit, an
  off-screen warning arrow, rolls that clear a blow, heavy finishers,
  weak points, boss phases.
- Weakness: not fair often enough: three crabs at once on the stair,
  the Pearl Warden plus two adds took 452 HP in about 10 s, and Old
  Hunger hits a hero seated on the throne with the boss out of frame.
  Boss HP (130 light hits) makes the end a grind.
- Evidence: `S/p-037.png`, `S/p-022-elite.png`,
  `S/d-023-warden-2.png`, `S/d-026-hunger-2.png`,
  `src/data/balance.ts` (`bossHp`).

**M8 Movement and mounts: 7**

- Strength: run, sprint, double jump, roll, swim, dive (Z) at about
  5 m/s down, sail, ride Skimmer, zipline.
- Weakness: the boat beaches often at low tide; wading out and
  whistling breaks the flow. Climbing to the lookout stalled.
- Evidence: `S/d-018-trench-dive.png`, `S/bot/184907-tick.png`,
  `S/d-005-sail.png`, `sheets/clips2.jpg`.

**M9 Camera controls: 8**

- Strength: D35 met: drawing the harpoon gun slides to first person in
  0.26 s with a crosshair and a fire button, holstering slides back;
  right-click is a toggle on desktop; fight framing keeps the foe in
  view.
- Weakness: the first-person viewmodel is a plain yellow box; the
  third-person boom is short in tight places (collision is scored
  under G4 and P4).
- Evidence: `S/t-008-aim-fp.png`, `src/game/input.ts` (`mouseButton`),
  `src/game/camera.ts`.

**M10 Audio: 7**

- Strength (coverage only, the lane cannot hear): generative music for
  11 regions in 5 modes each (day, night, under, combat, boss), a
  finale theme for Old Hunger, about 58 SFX bindings, an ambience
  module; the trailers carry the game's own score.
- Weakness: never heard by anyone yet (the room's own NEXT says every
  look ran muted); the sound itself is `?` until Jake listens.
- Evidence: `src/audio/regions.ts`, `src/audio/bindings.ts`,
  `src/game/sound.ts`.

**M11 World systems and return: 8**

- Strength: a 15-minute day with a short blue night, a planet tide
  ("High tide, low in 2:55" under the minimap), storm fronts, timed
  happenings, bounties, collectible sets, and level-20 boss echoes.
- Weakness: the tide also strands your boat, which turns a system into
  a chore.
- Evidence: `S/p-004-intro2.png`, `S/p-019-sands.png` ("Flooding"),
  `S/p-030-pincer.png`, `S/p-032-pincer-fight.png`.

**M12 Verdict: 6**

- Strength: I would come back for the world: the sailing, the chat,
  the sea held up.
- Weakness: I could not finish it; after the Pearl Warden and Old
  Hunger walls I would not queue for another zone built this way
  without a balance pass.
- Evidence: whole play log; `S/d-033-hunger.png`.

### A: Well animated, well detailed

**A1 Main character model: 7**

- Strength: a chibi castaway with spiky hair, a bedroll pack, belts and
  pouches, a red neckerchief; the sword grows by form and the anchor,
  trident and harpoon show in hand.
- Weakness: hands are simple blocks, clothing has little texture, and
  at close range the hair spikes are flat shapes.
- Evidence: `S/p-ui-KeyI.png`, `S/t-005-bag-portrait.png`,
  `S/d-027-hunger-look.png`, `S/d-001-hud.png`.

**A2 Main character motion: 6**

- Strength: run, swim and dive poses, a seated pose, a sprawled death,
  a step-up on stairs.
- Weakness: I did not see feet planted on slopes; idle reads stiff in
  dialogue; nothing I saw had a clear start or stop.
- Evidence: `S/p-022-elite.png`, `S/d-018-trench-dive.png`,
  `S/d-032-hunger-p1.png`, `M/clips/sword-fight.mp4`.

**A3 Combat animations: 6**

- Strength: swing trails, crit numbers, a heavy finisher, a whirl
  skill, hit flashes, enemy death bursts.
- Weakness: hits read light; from the frames I saw, little hit-stop or
  knock-back, and the swing arcs are short.
- Evidence: `S/p-034-after.png`, `S/d-023-warden-2.png`,
  `sheets/clips1.jpg`, `sheets/combat-d.jpg`.

**A4 Enemy models: 7**

- Strength: Sand Scuttlers with eye stalks and claws, pink jellies, the
  Pearl Warden as a plated fish with fins, Old Hunger's angler with
  lures and teeth; each reads by silhouette.
- Weakness: the human foes (deckhands, marines, Admiral Maw) are the
  hero's doll with a hat; bosses and elites read small in their stills
  (the library's own "Weak:" notes).
- Evidence: `S/p-021.png`, `S/d-023-warden-2.png`,
  `S/d-032-hunger-p1.png`, `S/bot/184957-tick.png`,
  `M/combat/README.md`.

**A5 Enemy animations: 6**

- Strength: idle, chase, telegraphed windups, flee at low hp (Old
  Pincer), phase moves.
- Weakness: little motion character between frames: crabs slide, the
  Warden hangs; hit reactions are faint.
- Evidence: `S/p-034-after.png`, `S/d-023-warden-1.png` to `-6`,
  `sheets/clips2.jpg`.

**A6 NPC models: 7**

- Strength: Nana Koa (straw hat, star-print dress, sash) is the best
  model in the game; Juno the painter, Tully, Brakka and the sailors are
  each recognisable.
- Weakness: many sailors share the hero's body; the Port Barnacle
  trader is a plain figure.
- Evidence: `S/p-007-talk.png`, `S/p-028-juno.png`, `S/d-011-l13.png`.

**A7 NPC animations: 6**

- Strength: a talk camera that frames the NPC, Juno at her easel, folk
  at the fire, sailors sailing and fighting.
- Weakness: talk is a still pose with text; I saw no gestures or
  reactions to the hero.
- Evidence: `S/p-007-talk.png`, `S/p-016.png`, `S/p-028-juno.png`.

**A8 Mounts and creatures: 7**

- Strength: the Sandpiper with its striped sail, wake and fittings;
  Skimmer the manta; dolphins, gulls, a whale.
- Weakness: Skimmer's motion is a glide with little wing beat; the
  boat's sail does not luff or fill visibly.
- Evidence: `S/d-005-sail.png`, `S/bot/184547-tick.png`,
  `sheets/clips2.jpg` (`M/clips/skimmer.mp4`).

### U: UI and HUD well designed

**U1 Title screen: 8**

- Strength: a painted title over the live world that changes with
  where you are (the camp for a new game, the Dry Deep for an L19 save),
  a save card with chapter, level, place and time played, one big
  Continue.
- Weakness: the title text covers the sky's best part; "Best with sound
  on" is the only hint for a muted browser.
- Evidence: `S/p-002-title.png`, `S/d-002-title-continue.png`,
  `S/t-002-hud.png`.

**U2 Loading screen: 8**

- Strength: worth looking at: a skip-a-stone mini game, lore cards
  ("Nobody sails to Kraken's Teeth twice"), and a checklist of world
  steps ("Raising the islands", "Waking the tide").
- Weakness: it is shown only briefly on a warm load.
- Evidence: `S/p-001-load.png`, `M/hud/loading-p.jpg`.

**U3 HUD minimal: 6**

- Strength: in touch mode the HUD is minimal: health hides out of
  combat, a quest line top left, a minimap, four menu icons, thumb
  buttons.
- Weakness: in mouse mode (desktop, and any phone-width window) health
  and level are always on; the happening chip, the crew list, the
  "Quest complete" banner and the tracker stack in the top third; loot
  lines stack on the left; the chat panel opens by default.
- Evidence: `S/t-003-hud-portrait.png`, `S/p-017.png`,
  `S/d-001-hud.png`, `S/bot/185039-complete-mq10_maelstrom.png`.

**U4 HUD on the phone: ?** (per the pilot anchor)

- Notes (measured in emulation, `?touch`): portrait 402x874 has six
  thumb buttons: attack 84 px, jump 60, skill 60, dodge 58, ranged 50,
  whistle 48; landscape 874x402: attack 74 px (18 % of the height, the
  anchor's figure), others 46 to 56 px. Both under the seven-button
  budget, icons only, nothing in the middle box but the waypoint. The
  ranged button turns the cluster into aim and fire buttons. Touch feel
  untested.
- Evidence: `S/t-003-hud-portrait.png`, `S/t-004-hud-landscape.png`,
  `S/t-008-aim-fp.png`.

**U5 HUD on desktop: 7**

- Strength: a full MMO HUD: a level ring and HP bar, a minimap with
  place and tide, a tracker with route legs, an action bar with key
  labels (LMB, V, Q, RMB, G, C, R, Tab, X), a boss bar, menu icons.
- Weakness: the zone chat panel is always open in the lower left, often
  "The channel is quiet."; no target frame for normal foes beyond the
  nameplate.
- Evidence: `S/d-005-sail.png`, `S/bot/184957-tick.png`,
  `S/d-027-hunger-look.png`.

**U6 Minimap: 7**

- Strength: readable: quest diamond, givers, foes as dots, a view cone,
  the boat, place name and tide time under it; it turns blue in the
  Deep.
- Weakness: small in mouse-mode portrait, and the foe dots crowd the
  quest marker near camp.
- Evidence: `S/p-005.png`, `S/d-005-sail.png`,
  `S/t-003-hud-portrait.png`.

**U7 Zone map: 8** (single-zone cap)

- Strength: three layer tabs (Surface, Sea, Dry Deep), fog of the
  unexplored, rumoured names, band labels, a legend, the tracked
  quest's route as a dashed line, zoom and recentre.
- Weakness: in mouse mode at phone width the map gets a narrow strip
  beside the legend.
- Evidence: `S/t-006-map-portrait.png`, `S/d-015-map-mq12.png`,
  `S/p-ui-KeyM.png`.

**U8 Character and inventory: 7**

- Strength: a turnable paper doll with melee, ranged and two charms, a
  grid of everything carried with rarity frames, a compare panel and
  one-tap swaps (touch).
- Weakness: in mouse mode at phone width the bag's right column is
  clipped ("Driftwood S"); stats are a single row with icons only.
- Evidence: `S/t-005-bag-portrait.png`, `S/p-ui-KeyI.png`,
  `M/hud/bag-landscape.jpg`.

**U9 Quest HUD and log: 7**

- Strength: the tracker names the next leg ("Climb the stairs to the
  lookout"), the log has Now and Where with distance and direction, and
  Bounties and Finds tabs.
- Weakness: the leg label lags or points at an unreachable ledge
  (Lighthouse Rock); "Pests cleared 0/5" gave no hint where the pests
  were.
- Evidence: `S/t-007-journal-portrait.png`, `S/p-ui-KeyJ.png`,
  `S/bot/184119-tick.png`.

**U10 Chat and shop UI: 7**

- Strength: chat is an icon with a badge in touch mode, with six quick
  phrases; the shop is fast with clear prices.
- Weakness: on desktop the chat is a permanent panel; the shop is a
  plain list with no item preview.
- Evidence: `S/p-004-intro2.png`, `S/p-008.png`,
  `S/t-003-hud-portrait.png`, `S/d-005-sail.png`.

**U11 Hints once, no dev chrome: 7**

- Strength: hints came once each (WALK, LOOK, ROLL, Heavy); no dev
  chrome reached a player.
- Weakness: one hint ran off both edges of the screen at phone width
  in mouse mode, and keyboard hints (WASD) show on a phone-sized window
  without touch.
- Evidence: `S/p-005.png`, `S/p-023.png`, `S/p-025.png`.

### P: Polished and detailed, no slop

**P1 No placeholder: 7**

- Strength: no stencils, no grid floors, no grey.
- Weakness: near-placeholder pieces remain: the Maelstrom Keep
  courtyard is a box of tiled blue walls, the Sunken Palace's columns
  are untextured slabs, the harpoon viewmodel is a yellow box.
- Evidence: `S/bot/184957-tick.png`, `S/d-020-trench-bottom.png`,
  `S/t-008-aim-fp.png`.

**P2 No slop: 6**

- Strength: one style holds on the surface.
- Weakness: half-assed corners: the empty Trench, the palace void, the
  blue-wash Deep floor, slab rocks at Port Barnacle beside fine
  houses.
- Evidence: `S/d-019-trench-mid.png`, `S/d-011-l13.png`,
  `S/bot/185637-tick.png`.

**P3 Every seen m², 360°: 6**

- Strength: the camp, the bay and the throne hold up from several
  angles in play.
- Weakness: where the camera jammed it showed the backs of rocks as
  big flat facets and the insides of props; the Deep's walls are bare.
- Evidence: `S/d-001-hud.png`, `S/p-040.png`, `S/bot/185637-tick.png`.

**P4 Physics: 5**

- Strength: no falls through the world; swimming and diving behave;
  respawn puts you on open ground.
- Weakness: the boat beaches and stalls; the camera clips into the hero
  and props; Old Hunger's slam hits a hero locked on the throne; Old
  Pincer's slam reaches through the bushes.
- Evidence: `S/bot/184907-tick.png`, `S/d-001-hud.png`,
  `S/d-026-hunger-2.png`, `S/p-021.png`.

**P5 Stability: 7**

- Strength: no console errors in my whole session (only three.js
  `toNonIndexed` warnings); no crash; the menu has Unstuck; saves
  reload with the world stamp rule.
- Weakness: soft stalls for a bot (lighthouse ledge 4+ min, Deep floor
  near the Forge Riser 4 min) that a player could also meet; the room's
  own record has a Deep crevice wedge.
- Evidence: `S/bot/184119-tick.png`, `S/bot/185637-tick.png`,
  `S/p-ui-Escape.png`, `docs/STORYRUN.md` finding 1 (room).

**P6 Frame rate: ?**

- Notes: headless, under machine load, the game reported 28-30 fps at
  every viewport. The perf handle (`__dw.stats()`) gave, phone tier at
  402x874: 114 draws, 497k triangles; desktop tier sailing: 186 draws,
  670k triangles, 66 textures. Not a phone measure.
- Evidence: stats in the play log.

**P7 Sanity check of done: 3**

- Fresh run to the boss: not seen. My fresh save went L1 to L6 (mq01
  to mq03); the room's own record (`docs/STORYRUN.md`) has its bot at
  mq12 on desktop, never at the ending.
- The Trench: there IS a route: from the sea surface over (160, 165)
  the hero dives straight down about 240 m into the Sunken Palace and
  the step "Enter the Trench" completes. The room's bot was stuck
  because it tried from the Dry Deep floor; nothing on the map or the
  tracker says "go back up and dive" (the map draws a straight line
  from the Forge to the Court across the Deep).
- The bosses: the Pearl Warden (L18, 13,481 HP, adds) killed my L17
  hero twice in about 10 s each, taking 3 % of its bar. Old Hunger (L20,
  17,420 HP) at L19: four attempts, all coconuts spent, reached the
  flood phase at 66 %, not beaten. With the room's own bot at 0 of 8
  and 0 of 3, the story is not finishable by a normal player.
- Death and restart: works: "Washed Up" with the killer's move named,
  "Get back up", respawn at camp or near the boss, phase checkpoints
  kept (seen about 10 times).
- Zone complete moment: not seen.
- Evidence: `S/d-018-trench-dive.png`, `S/d-019-trench-mid.png`,
  `S/d-020-trench-bottom.png`, `S/d-023-warden-*.png`,
  `S/d-026-hunger-*.png`, `S/d-032-hunger-p1.png`, `S/p-022-elite.png`.

## Category scores

| Category              | Score | ?s |
|-----------------------|------:|---:|
| G Graphics            | 7.00  | 0  |
| W Zone, content       | 7.00  | 0  |
| M MMO                 | 7.00  | 0  |
| A Animated, detailed  | 6.50  | 0  |
| U UI and HUD          | 7.20  | 1  |
| P Polished            | 5.67  | 1  |
| **Overall**           | 6.73  | 2  |

## W9 timings

Fresh save, phone portrait, by game clock (`game.time`; dialogue
pauses the clock). N notice, I interaction, S set piece.

| t (s) | What                                                     | Kind |
|------:|----------------------------------------------------------|------|
| 0-10  | Sail-in on the Sandpiper, the camp revealed              | N, S |
| 40    | Nana Koa: the first quest, jokes, the shop               | I    |
| 95    | Meadow vista: bay, stilt village, lighthouse             | N    |
| 100   | Sand Scuttlers fight; Kala Reef fighting beside me       | I, N |
| 180   | Turn-in; boat quest and a side quest offered             | I    |
| 190   | Low-Tide Treasure called, a countdown, sailors go        | N    |
| 250   | Stepping Sands: a red-sail boat, a wading sailor         | N    |
| 285   | The happening is lost to the tide (fail branch)          | N    |
| 305   | Old Pincer, the elite, telegraphs a slam (death)         | N, I |
| 350   | Plank taken; lighthouse across the bay                   | I, N |
| 415   | Juno the painter at her easel                            | N, I |
| 460   | Rainbow Jellies; the lava-seamed spire                   | I, N |
| 505   | Storm Front called at sunset                             | N, S |
| 540   | Old Pincer fought at night in the storm rain, won        | S, I |
| 630   | Map, bag, journal, settings opened                       | I    |
| 660   | Lookout stair at night, the volcano glowing              | N    |
| 790   | The storm's pillar over the camp                         | N    |

- Notices: 13 in 790 s, one per 61 s (target 20-40 s): below.
- Interactions: 10 in 790 s, one per 79 s (target 60-120 s): in.
- Set pieces: the sail-in at 0 s, the storm and elite at 505-590 s
  (target one per 5-15 min): in.
- Five deaths in the window (crabs, Old Pincer twice, crabs on the
  stair) cost about two minutes of walking back from camp.

## Top five strengths

1. A world with its own idea, built all the way down: the sea held up
   by a ringed planet, a tide you can see and change, a dry world
   under a ceiling of water, a Trench and a Throne under it.
2. It feels like an MMO zone: named sailors with levels and classes
   nearby, zone chat that reacts to you, happenings that call
   adventurers with a pillar of light and can be lost.
3. The surface look: a Wind Waker toon style that sings in the camp,
   the bay, Port Barnacle and at sea under storm and sunset.
4. Front-end polish: the title, the loading mini game and lore, the
   save card, and a clean touch HUD in both phone layouts.
5. Systems breadth: 13 main and 21 side quests, six weapons, boat
   fittings, a three-layer map with fog and rumours, bounties,
   collectibles.

## Top ten gaps (ranked by how much fixing each raises W and M)

1. **The ending is walled.** The Pearl Warden (13.5k HP, adds, 450 HP
   in about 10 s) and Old Hunger (17.4k HP) beat a level-matched hero;
   the main quest cannot be finished. Tune boss HP and damage, and
   coconut supply. (P7, M6, M7, M12, W5)
2. **The way into the Trench is not told.** The route exists (dive from
   the surface at 160, 165) but the map draws a line across the Deep
   floor and the tracker gives no "go up and dive" leg. (W10, U9, P7)
3. **Early difficulty spikes.** Old Pincer guards the first plank on
   the main path; crab packs of three kill a level-4 hero; five deaths
   in 13 minutes. (W1, M6, M7)
4. **Unfair hits.** Bosses that hit from out of frame, a throne that
   holds the hero while Old Hunger slams, adds stacking on the Warden.
   (M7, P4)
5. **The Dry Deep and Trench are thin and blue.** Long walks over bare
   faceted floor, an empty 240 m column, a palace of plain slabs.
   (W2, W8, G2, G5, P2)
6. **The boat beaches at low tide**, again and again, and stalls by
   Port Barnacle. (W7, M8, P4)
7. **Snags and markers on ledges.** The Lighthouse marker over a rock
   face, the Deep floor near the Forge Riser, the slope behind the camp
   shack. (W10, P5)
8. **Camera collision.** Jams into the hero's head, crates, palms and
   crystals; frames rock faces. (G4, P3, P4)
9. **Set-piece arenas below the bar.** Maw in a bare blue courtyard,
   the Warden in a lilac void. (W5, G2)
10. **Mouse-mode HUD at narrow widths and on desktop.** Stacked chips,
    always-on HP, an always-open chat panel, clipped bag and dialogue
    columns. (U3, U5, U8)

## Fix-first list

- No P criterion scored 0-2.
- Broken mechanics:
  - the final two bosses beat a level-matched player (story not
    finishable, P7 at 3);
  - no guidance into the Trench (the route exists, nothing shows it);
  - the Lighthouse Rock "Pests cleared" marker on an unreachable ledge;
  - Old Hunger's hit on a hero seated on the throne, boss out of frame;
  - the boat grounding on low-tide bars.

## Verdict

Driftwood Isle is the most MMO-like zone I have played in this saga:
the sea held up is a real idea, the surface looks like a shipped toon
game, and the zone talks back with sailors, chat and happenings that can
be won or lost. It is not yet a fun MMO zone at the bar, because it
cannot be finished and it is not fair: an elite on the first quest's
path and crab packs kill a new player, and the last two bosses wall a
level-matched hero (the Trench itself is reachable, by diving from the
surface, but nothing tells you so). The under-sea half, the zone's
signature, is also its thinnest and bluest. A balance pass on the
endgame and the first 15 minutes, a Trench leg on the route, and a
dressing pass on the Deep and the boss arenas would move it from a
6.7 to a solid 7.5.

```json
{"zone": "Driftwood Isle", "side": "cleanroom",
 "sha": "dca81c89a4da23c703b4d48c9bb3ecdd11f89099",
 "author": "opus",
 "scores": {"G1": 8, "G2": 6, "G3": 7, "G4": 6, "G5": 7, "G6": 8,
  "W1": 7, "W2": 7, "W3": 8, "W4": 7, "W5": 6, "W6": 7, "W7": 8,
  "W8": 7, "W9": 6, "W10": 5, "W11": 8, "W12": 8,
  "M1": 8, "M2": 7, "M3": 7, "M4": 8, "M5": 7, "M6": 6, "M7": 5,
  "M8": 7, "M9": 8, "M10": 7, "M11": 8, "M12": 6,
  "A1": 7, "A2": 6, "A3": 6, "A4": 7, "A5": 6, "A6": 7, "A7": 6,
  "A8": 7,
  "U1": 8, "U2": 8, "U3": 6, "U4": null, "U5": 7, "U6": 7, "U7": 8,
  "U8": 7, "U9": 7, "U10": 7, "U11": 7,
  "P1": 7, "P2": 6, "P3": 6, "P4": 5, "P5": 7, "P6": null, "P7": 3}}
```
