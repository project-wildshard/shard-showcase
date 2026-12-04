# Mossgate Hollow, round 2: opus review

- **Zone:** Mossgate (Mossgate Hollow, "A Lamplighter's Morning")
- **Side:** cleanroom
- **Repo:** `/Users/raynos/projects/game-demos/mossgate-clean-room`
- **SHA:** `f985a3c184e6699efa2c40c6e977d073d5cd7f16`. This is round 2,
  after the V2 remaster. HEAD and origin/main were both this SHA and
  the tree was clean when I started.
- **Author:** opus (Opus 5.5 subagent, blind)
- **Date:** 2026-12-04

## Launch

I never touched the repo. Every command ran in a scratch copy.

1. `git -C <repo> archive f985a3c | tar -x -C tmp/zone-review/mossgate-r2-cleanroom-opus/src`.
   The copy's `node_modules` is a symlink to the repo's. This worked.
2. `npx vite build` built the copy in under a second. This worked.
3. `npx vite preview --port 5385 --strictPort` worked. The first copy,
   started as a background task, died with exit 144 partway through.
   The browser came back on about:blank and the save was lost, so I
   restarted the server detached and replayed chapter 1 from a fresh
   save. Both server processes are stopped.
4. I used one `agent-browser` session, `zr-mossgate-r2-cleanroom-opus`,
   at 402×874 (phone portrait), 874×402 (phone landscape) and 1440×900
   (desktop). The URL was `http://localhost:5385/`, with `?title=1` for
   the title screen. The session is closed.
5. `npx vitest run --maxWorkers=2` gave 82 files, 881 passed and
   1 skipped, in 50 s.

How I played:

- **Fresh run.** Chapters 1 to 4 by hand, then nearly all of
  chapter 5, from a new save in phone portrait. That took about 25 min
  on the game clock and reached level 8. I steered by following the
  HUD's own arrow (`g.hud.waypoint`) with key input. Attacks went
  through `g.input.press('attack')`, because headless Chrome refuses
  pointer lock.
- **Forged-save fights.** The band fights after that (bog, quarry,
  ridge, downs, deep), Mother Brindle and Old Hush all used forged
  saves from the room's media adapter (`A.story`). The hero was placed
  in the band and fought the band's own natural spawns.
- **Old Hush.** My first try at Old Hush, at level 20 with no help,
  died. The win used a debug wrapper that keeps HP at 60% or above. I
  then granted the Last Ember by hand, because the forged save skips
  the previous chapter's reward, and teleported home to Wren. That run
  is debug-boosted and is labelled as such everywhere below.

Evidence paths are relative to
`tmp/zone-review/mossgate-r2-cleanroom-opus/`:

- `shots/p-*` is the fresh run in phone portrait.
- `shots/l-*` is phone landscape.
- `shots/d-*` is desktop.
- `shots/s-*` is the forged-save band, boss and course work.
- `w9-log-full.json` is the game-bus event log for the whole session.
- `vitest.log` holds the test results.

## Score table

| Id  | Score | Criterion (short)                      |
|-----|------:|----------------------------------------|
| G1  |     8 | Look and feel, style, first-frame wow  |
| G2  |     7 | Detail: dressing, materials            |
| G3  |     7 | Light, shadow, sky                     |
| G4  |     6 | Composition, framing                   |
| G5  |     8 | Biomes distinct                        |
| G6  |     7 | Effects                                |
| W1  |     6 | First five minutes                     |
| W2  |     8 | Zone depth                             |
| W3  |     8 | Zone quests                            |
| W4  |     8 | Zone enemies                           |
| W5  |     7 | Special bosses                         |
| W6  |     7 | Combat activities                      |
| W7  |     8 | Non-combat activities                  |
| W8  |     6 | Exploring pays                         |
| W9  |     8 | Density and flow (timed)               |
| W10 |     6 | Built well, clean traversal            |
| W11 |     7 | Happenings                             |
| W12 |     9 | Own pillars, signature moment          |
| M1  |     7 | Feels alive                            |
| M2  |     7 | Levels, bands, con colours             |
| M3  |     8 | A hub                                  |
| M4  |     7 | Quests, chat, shops as systems         |
| M5  |     7 | Loot and economy                       |
| M6  |     7 | Core loop                              |
| M7  |     6 | Combat is fun and fair                 |
| M8  |     8 | Movement and mounts                    |
| M9  |     7 | Camera (D35)                           |
| M10 |     8 | Audio coverage (sound itself `?`)      |
| M11 |     8 | World systems and return               |
| M12 |     7 | Verdict: play another zone?            |
| A1  |     7 | Hero model                             |
| A2  |     6 | Hero motion                            |
| A3  |     6 | Combat animations                      |
| A4  |     8 | Enemy models                           |
| A5  |     6 | Enemy animations                       |
| A6  |     6 | NPC models                             |
| A7  |     5 | NPC animations                         |
| A8  |     8 | Mounts and creatures                   |
| U1  |     8 | Title screen                           |
| U2  |     8 | Loading screen                         |
| U3  |     6 | HUD minimal                            |
| U4  |     ? | Phone HUD (measured below)             |
| U5  |     5 | Desktop HUD                            |
| U6  |     8 | Minimap                                |
| U7  |     8 | Zone map (cap 8)                       |
| U8  |     7 | Character and inventory                |
| U9  |     7 | Quest HUD and log                      |
| U10 |     8 | Chat and shop UI                       |
| U11 |     6 | Hints once, no dev chrome              |
| P1  |     8 | No placeholder                         |
| P2  |     7 | No slop                                |
| P3  |     6 | Every m² polished                      |
| P4  |     6 | Physics and collisions                 |
| P5  |     5 | Stability, no falls                    |
| P6  |     ? | Frame rate (measured below)            |
| P7  |     6 | Sanity check of done                   |

## Category scores

| Category                          | Score | `?` |
|-----------------------------------|------:|----:|
| G Graphics                        |  7.17 |   0 |
| W Good zone, content, world       |  7.33 |   0 |
| M Good and fun MMO                |  7.25 |   0 |
| A Well animated, well detailed    |  6.50 |   0 |
| U UI and HUD                      |  7.10 |   1 |
| P Polished, no slop               |  6.33 |   1 |
| **Overall**                       |  6.95 |   2 |

The overall score is the mean of the six categories. Each category is
the mean of its scored rows, with `?` rows left out.

## The criteria, with evidence

### G: Graphics

**G1 Look and feel: 8.**

- *Strength:* The style is its own. Pencil-sketch land wakes into
  watercolour colour as each brazier is lit, with ink outlines,
  painted clouds and Ghibli-soft cottages. The first frame is a
  coloured hero in a sleeping sketch Hollow, and lighting the pond
  brazier sweeps colour across the yard. That is a real wow.
- *Weakness:* Up close, a lot of the world is chunky low-poly blobs:
  blobby tree crowns and flat cave floors with contour-line textures.
  Some interiors (the Cold Hearth) fall back to flat grey.
- *Evidence:* `shots/p-title.png`, `shots/p-001-start.png`,
  `shots/p-008-lit.png`, `shots/p-009-lit2.png`, `shots/p-082-ride.png`
  (green waking into the sketch), `shots/d-002.png`.

**G2 Detail of the zone: 7.**

- *Strength:* Dressing is dense where it counts:
  - the Lantern Market: string lights, mushroom houses, stalls;
  - the Archery Green: butts, bunting, wicker birds;
  - the quarry: scaffold, crane, wheel;
  - the Root Halls: glowworm stars and toadstools.
- *Weakness:* In between, large surfaces are bare:
  - the ridge and downs are plain green slopes;
  - cave floors are one contour texture;
  - the thicket canopy is big untextured polyhedra.
- *Evidence:* `shots/l-001-market.png`, `shots/d-002.png`,
  `shots/s-archery-2.png`, `shots/s-quarry.png`, `shots/p-064.png`,
  `shots/s-ridge.png`, `shots/s-brindle-1.png`.

**G3 Light and image: 7.**

- *Strength:* Warm pools of brazier light read well in night rain.
  Cave glows and market lanterns set the mood, and the day sky has
  painted clouds and soft shade.
- *Weakness:* Night on the meadow goes very dark and murky, under a
  red low-HP vignette. The Cold Hearth arena is flat, low-contrast
  grey even with its hearth lit.
- *Evidence:* `shots/p-075-after-ch4.png`, `shots/p-076.png`,
  `shots/p-068-market.png`, `shots/s-hush-0.png`,
  `shots/s-hush-5.png`.

**G4 Composition: 6.**

- *Strength:* Many views are framed like postcards: the Hollow from
  the boar road, the market approach, the glide over the Hollow, the
  archery line.
- *Weakness:* Camera framing breaks in the moments that matter:
  - The thicket canopy fills 60% of the frame in the Brindle fight.
  - The camera sits inside Old Hush's skirt with the hero inside his
    body.
  - Old Hush's defeat scene frames a rock rather than him.
  - Burrbeard's post-fight scene camera is at grass level.
  - The ember scene has the hero's mesh in the near foreground.
- *Evidence:* `shots/s-brindle-1.png`, `shots/s-hush-2.png`,
  `shots/s-hush-8-down.png`, `shots/p-055-burr2.png`,
  `shots/s-ember-3.png`; good views in `shots/p-082-ride.png` and
  `shots/p-077-glide.png`.

**G5 Biomes distinct: 8.**

- *Strength:* Each place reads at a glance:
  - Hollow: a warm village;
  - meadow: flowers and a mill;
  - thicket: dark canopy;
  - bog: green water and toads;
  - quarry: pale stone and scaffold;
  - Root Halls: teal glow;
  - market: amber lanterns;
  - Cold Hearth: cold grey.
- *Weakness:* The ridge and the downs are both open green slopes in
  rain and are easy to mix up. The Long Stair and the Cold Hearth
  share one palette.
- *Evidence:* `shots/p-027-meadowlit.png`, `shots/p-057-greatoak.png`,
  `shots/s-bog-2.png`, `shots/s-quarry.png`, `shots/s-ridge.png`,
  `shots/s-downs.png`, `shots/p-060-roothall.png`,
  `shots/p-068-market.png`, `shots/s-hush-0.png`.

**G6 Effects: 7.**

- *Strength:* The effects are on style:
  - stylised fire on braziers and on a carried weapon flame;
  - a fluff burst when the thistledown opens;
  - boar dust and hearts;
  - swing arcs, damage numbers, and the boss telegraph ring.
  - The hearth flare on lighting is the best of them.
- *Weakness:* Rain is thin white streaks. Hit sparks and impact
  effects read small at phone size, and the combat text stacks over
  the target.
- *Evidence:* `shots/d-002.png`, `shots/p-070.png`,
  `shots/p-077-glide.png`, `shots/p-081-boar.png`,
  `shots/p-053-burr-fight.png`, `shots/s-hush-1.png`,
  `shots/p-075-after-ch4.png`.

### W: Good zone, good content, good world

**W1 First five minutes: 6.**

- *Strength:* The hook is clear and charming. Wren hands you a
  flame, you light three Hollow braziers, and the land wakes. The
  chip, arrow and minimap always point the way.
- *Weakness:* At 1:43 into a fresh save, my level-1 hero walked along
  the south side of the well-house. He dropped into the Long Stair
  (level 18–20 Hushlings) past Wren's bar and died, twice inside
  2.5 minutes. From inside, the arrow pointed through the well-house
  wall.
- *Evidence:*
  - shots: `shots/p-001-start.png`, `shots/p-004-talk.png`,
    `shots/p-008-lit.png`, `shots/p-023-stair.png`,
    `shots/p-024-stair2.png`, `shots/p-022.png`,
    `shots/p-025-follow-stuck.png`;
  - log: `w9-log-full.json` at t 103–140.

**W2 Zone depth: 8.**

- *Strength:* This is a big zone for its level range:
  - seven surface zones and seven underground ones;
  - 56 fires and 13 main chapters;
  - 13 courses, 33 bounties, 106 secrets and 30 treasures.
  - The underground has its own hub.
- *Weakness:* I walked about half of it, and the downs and ridge felt
  like big empty slopes between their content points.
- *Evidence:* `shots/d-ui-map.png`, `shots/l-ui-map.png`,
  `shots/p-ui-map.png`, `shots/s-end-4.png` (the end card lists the
  counts).

**W3 Zone quests: 8.**

- *Strength:* The main story runs 13 chapters with real steps:
  1. wake the Hollow;
  2. wake the meadow;
  3. past Burrbeard to the Great Oak;
  4. fall into the Root Halls, light the Market Hearth, wake the root
     lift;
  5. glide, then tame a boar;
  6. on to Old Hush.

  The writing is warm and funny ("We eat mushroom, mostly.
  Apprentices only at feasts."), and the side quests have reasons
  (Moss on the Washing, Tuft's Lost Acorn Hat).
- *Weakness:* After a hand-in, accepting a side quest from the same
  giver takes the tracker. The next main chapter's giver (Fennick)
  then had no arrow. Some steps are just "go here".
- *Evidence:* `shots/p-040-teasel.png`, `shots/p-041-sidequest.png`,
  `shots/l-002.png`, `shots/p-074-wren.png`,
  `shots/p-075-after-ch4.png`, `shots/p-ui-quests.png`.

**W4 Zone enemies: 8.**

- *Strength:* Every band has distinct types:
  - mosslings and burrbacks;
  - snuffers and thornhounds;
  - gloomlings;
  - bogtoads;
  - Stone Wardens, Cobbles and Pebble Pelters;
  - Tor Rams;
  - Barrow and Road Bogles;
  - Hushlings and the Hushling Prior.

  There are rares (Goldcap, Brass Snuffer) and gate elites (Burrbeard,
  Mother Brindle).
- *Weakness:* Several packs pull three or four at once. Low-band
  mobs follow you far into higher zones.
- *Evidence:* `shots/p-031-mossling.png`, `shots/s-bog-2.png`,
  `shots/s-quarry.png`, `shots/s-ridge.png`, `shots/s-downs.png`,
  `shots/s-stair-2.png`, `shots/p-053-burr-fight.png`.

**W5 Special bosses: 7.**

- *Strength:* Old Hush is a designed fight:
  - a rest brazier before his ring;
  - a cloak that cuts damage to 30% until you light the Cold Hearth,
    which bares him for double damage;
  - snuffers sent to put the hearth out;
  - a 1.4 s lunge lane and phase barks.

  Burrbeard and Mother Brindle get boss bars, titles and summons
  ("Pups! To Mother!").
- *Weakness:*
  - The hearth rule is taught by a single toast.
  - Mother Brindle's on-screen title is "THE BRAMBLE BITCH", a hard
    tonal clash in a Totoro-soft game (`src/data/roster.ts:94`).
  - Old Hush has 28,194 HP. My debug-boosted bot took about 320 s to
    beat him, against a designed 100 s.
  - His defeat scene doesn't show him.
- *Evidence:*
  - Mother Brindle: `shots/s-brindle-1.png`, `shots/s-brindle-3.png`;
  - Old Hush: `shots/s-hush-0.png`, `shots/s-hush-5.png`,
    `shots/s-hush-6-hearth.png`, `shots/s-hush-8-down.png`;
  - log: `w9-log-full.json` at t 1898 for the hearth toast.

**W6 Combat activities: 7.**

- *Strength:* The bounty board has Hunts and Wanted tabs, with titles
  per hunt. There is a Snuffer Raid happening, plus Mistfall's hold
  and the Thornring arena on the map.
- *Weakness:* I played hunts (claimable), the raid only as far as
  accepting it, and no arena or wave fight. The hunts are all "kill
  15 of X".
- *Evidence:* `shots/d-bounty.png`; log `questAccepted
  happening_snuffer_raid` at t 1450 in `w9-log-full.json`.

**W7 Non-combat activities: 8.**

- *Strength:* There are real traversal toys:
  - Thistledown glide: about 6 m/s at a 6:1 sink, popped from the
    hilltop.
  - Boar taming: offer a treat and stand your ground through a
    charge, three times.
  - Boar riding at 16.5 m/s.
  - A root lift and 13 timed courses. I played the Archery Green and
    got a result card with the gap to bronze.
- *Weakness:* The Archery Green hands you whatever ranged weapon you
  carry; I had the kettle, a lob weapon, on an archery range. I ran
  one course of the 13.
- *Evidence:* `shots/p-077-glide.png`, `shots/p-081-boar.png`,
  `shots/p-082-ride.png`, `shots/p-072-liftride.png`,
  `shots/s-archery-2.png`, `shots/s-archery-4.png`.

**W8 Exploring pays: 6.**

- *Strength:* Every named place gives a "Discovered" card. The map
  marks zones "not yet walked", and the character sheet and end card
  count treasures and secrets (30 and 106).
- *Weakness:* I found one secret in the whole run and saw no hinted
  cache from the road. This row was barely played, so it is capped
  at 6.
- *Evidence:* `shots/p-010.png`, `shots/d-ui-map.png`,
  `shots/p-ui-bag.png`, `shots/s-end-4.png`.

**W9 Density and flow: 8.**

- *Strength:* Over the first 15 minutes there were 27 notices, one per
  33 s on average. Interactions came about once every 90 s. A set
  piece arrived every 2 to 4 minutes: pond wake, meadow wake,
  Burrbeard, Great Oak, the fall into the Root Halls.
- *Weakness:* Gaps of 88 s and 93 s came during the Burrbeard retries
  and a snuffer grind. The game clock includes some leakage from tool
  pauses, so the gaps are approximate.
- *Evidence:* the W9 table below; `w9-log-full.json`.

**W10 Built well: 6.**

- *Strength:* The arrow routes cleanly through via points. It led me
  out of the ford bowl, along the Root Halls tunnels into the market,
  and up the Long Stair. Roads lead to named places.
- *Weakness:*
  - The well-house leaves a gap that drops a fresh hero into the
    Long Stair past its bar.
  - Inside the stair, the arrow points through the well-house wall.
  - On the downs, the hero stuck on a stone wall on the straight line
    to a pack.
- *Evidence:* `shots/p-023-stair.png`, `shots/p-025-follow-stuck.png`,
  `shots/s-downs.png`.

**W11 Happenings: 7.**

- *Strength:* Snuffers put out lit braziers and the land loses its
  colour. The Thicket-edge brazier was snuffed within a second of my
  lighting it, and a toast and the minimap report it. There are rain
  fronts and a Snuffer Raid with its own quest.
- *Weakness:* I saw no signal from afar for a happening, only toasts,
  and I didn't see a timer run down.
- *Evidence:* `shots/s-downs.png` ("Snuffer put out the Toadstool
  Dell Brazier!"); `fireSnuffed` events at t 501, 723 and 1460 in
  `w9-log-full.json`.

**W12 Own pillars and signature moment: 9.**

- *Strength:* The pillars are clear and they hold up in play: you
  carry a flame, light the fires, and wake a sketched world into
  colour. It runs from the first brazier to the end card ("Morning,
  all the way down."). The flame is also a weapon buff and a key: it
  wakes the root lift and bares Old Hush.
- *Weakness:* The underground zones wake less visibly than the
  surface does.
- *Evidence:* `shots/p-008-lit.png`, `shots/p-082-ride.png`,
  `shots/p-070.png`, `shots/s-hush-6-hearth.png`, `shots/s-end-4.png`.

### M: Good and fun MMO

**M1 Feels alive: 7.**

- *Strength:* Other "adventurers" have names and levels (Lightfoot 1,
  Juniper Quickthorn 12, Hazel Thimble 4) and speak barks above their
  heads. The zone chat runs and answers you. Snuffers raid fires
  while you are elsewhere.
- *Weakness:* The adventurers are scripted, and on the roads I met
  few of them. NPCs mostly stand at their posts.
- *Evidence:* `shots/p-029-mill.png`, `shots/p-075-after-ch4.png`,
  `shots/d-chat2.png`.

**M2 Levels and bands: 7.**

- *Strength:* The bands are clear on the map index ("Levels 5 to 8")
  and on givers ("Drover · levels 7–12"). Enemy plates show levels in
  colour, and level-gated quests are greyed with "Level 5".
- *Weakness:* Most XP comes from quests: a level-1 mossling gives 1
  xp and a level-7 bogtoad gives 34. NEXT.md says gates sit a level
  short.
- *Evidence:* `shots/l-ui-map.png`, `shots/p-041-sidequest.png`,
  `shots/s-brindle-3.png`, `shots/s-downs.png`.

**M3 A hub: 8.**

- *Strength:* The Hollow has the lamplighter, the quest granny, a
  pedlar (Marigold), a kiln (Maeve), the stable, the drover, an inn
  and the bounty board. The Lantern Market is a second hub
  underground with its own elder and lift keeper.
- *Weakness:* Several Hollow NPCs stand in one clump by the gate
  brazier, so prompts and nameplates fight for the spot.
- *Evidence:* `shots/p-040-teasel.png`, `shots/p-042-marigold.png`,
  `shots/p-043-maeve.png`, `shots/p-075-after-ch4.png`,
  `shots/l-001-market.png`, `shots/d-bounty.png`.

**M4 Quests, chat and shops as systems: 7.**

- *Strength:* Accept, track, progress, turn in and reward all worked
  through four chapters. Shop buy and sell worked (a cake sold for
  +3). Chat quick replies got NPC answers.
- *Weakness:*
  - Accepting a side quest steals the tracker from the main chapter.
  - A full pack sells loot on the spot with a toast.
  - The root-lift prompt only shows within about a metre of the
    platform's centre, so I stood next to it with no prompt.
- *Evidence:* `shots/p-ui-shop.png`, `shots/p-ui-shop-sell.png`,
  `shots/d-chat2.png`, `shots/p-070.png`, `shots/p-071-lift.png`.

**M5 Loot and economy: 7.**

- *Strength:* The currency is brass acorns, and they have real sinks:
  - the kiln (acorns plus oddments);
  - weapons that unlock by level;
  - a 120-acorn bag upgrade;
  - "mending" after death, which charges 5 to 182 acorns.
- *Weakness:* The 12-slot bag fills by chapter 3, and from then on
  the HUD is busy with "Pack full! Sold…" toasts. The drops are mostly
  crafting oddments.
- *Evidence:* `shots/p-ui-kiln.png`, `shots/p-ui-bag.png`,
  `shots/p-ui-shop.png`, `shots/s-bog-2.png`; log toasts at t 1523
  and 2259.

**M6 Core loop: 7.**

- *Strength:* You fight, level, unlock a weapon (axe at 4, longbow at
  6), and push into the next band. The first 15 minutes end on the
  Great Oak and the fall into the Root Halls, and the 25-minute mark
  ends on the boar.
- *Weakness:* My hand-run hero died six times in 25 minutes. Some of
  that is bot play, but some is packs of three or four and the
  stair hole. HP refills slowly outside fights.
- *Evidence:* the `playerDied` events in `w9-log-full.json`;
  `shots/p-054-burr-after.png`.

**M7 Combat is fun: 6.**

- *Strength:* There are telegraph rings, windups and stagger states,
  a dodge roll, and a counter window ("It missed and is open: every
  blow lands double"). The Old Hush fight asks for thought.
- *Weakness:*
  - Burrbeard plus three mosslings attacked at once, and the bogles
    came four at a time; the rule is at most two.
  - In portrait, foes stand under the thumb cluster.
  - Mother Brindle (level 7) beat my level-8 hero twice, once in
    melee and once kiting with the longbow.
  - My bot is not a skilled player.
- *Evidence:* `shots/p-053-burr-fight.png`, `shots/s-downs.png`,
  `shots/p-062.png`, `shots/s-brindle-3.png`, `shots/s-brindle-4.png`.

**M8 Movement and mounts: 8.**

- *Strength:* Movement feels quick:
  - sprinting;
  - a double-jump glide;
  - the boar at 16.5 m/s;
  - the root lift ride.

  Whistling the boar from anywhere is easy.
- *Weakness:* The glide trigger (jump, then jump again in mid-air) is
  taught only by a toast. Holding jump does nothing.
- *Evidence:* `shots/p-077-glide.png`, `shots/p-082-ride.png`,
  `shots/p-072-liftride.png`.

**M9 Camera: 7.**

- *Strength:* D35 is met. Drawing the sling, the longbow or the
  kettle switches to first person with a viewmodel and crosshair, and
  holstering returns to third person.
- *Weakness:* The swap clips through the hero's head, and for a frame
  shows both body and viewmodel. I couldn't test right-click aim as a
  toggle headless.
- *Evidence:* `shots/p-046-draw-a.png`, `shots/p-047-draw-b.png`,
  `shots/p-049-draw2-a.png`, `shots/p-050-sling.png`,
  `shots/s-brindle-3.png`, `shots/s-archery-2.png`.

**M10 Audio coverage: 8 (the sound itself is `?`).**

- *Strength:* The coverage is broad:
  - a generative folk score with pieces for all 14 zones, plus
    combat, night, mist, hub, explore and under;
  - about 79 SFX across action, creature and world;
  - ambience beds with Poisson events (birds, owls, frogs, hammers,
    drips);
  - stingers for discovery and victory;
  - four volume sliders.
- *Weakness:* I can't hear it. Every sound is synthesised, with no
  recorded audio in the repo.
- *Evidence:* `src/audio/music.ts`, `src/audio/ambience.ts`,
  `src/audio/sfx-*.ts`, `shots/p-069-burdock.png` (settings).

**M11 World systems and return: 8.**

- *Strength:* Day turned to night with rain during the fresh run.
  After the end there is a lot to come back for:
  - 13 course medals, 33 bounties, 106 secrets and 30 treasures;
  - endgame quests (every fire, gold, bounties) on the end card.
- *Weakness:* Night is dark enough on the meadow to hide the path.
- *Evidence:* `shots/p-073-lifttop.png`, `shots/p-075-after-ch4.png`,
  `shots/s-end-4.png`; log `questAvailable endgame_*` at t 2456.

**M12 Verdict, play another zone: 7.**

- *Strength:* Yes. The charm, the wake mechanic and the toys make me
  want to see more.
- *Weakness:* The difficulty spikes (Brindle, packs) and the stair
  hole would sour a first evening.
- *Evidence:* everything above.

### A: Well animated, well detailed

**A1 Hero model: 7.**

- *Strength:* A gnome-hatted lamplighter with a red scarf and a long
  coat. Every weapon shows on his back, crossed, and in his hand, from
  the staff to the axe, billhooks and kettle.
- *Weakness:* It is chunky low-poly up close. The greatsword is held
  oddly flat.
- *Evidence:* `shots/p-001-start.png`, `shots/s-ridge.png`,
  `shots/s-hush-1.png`, `shots/p-082-ride.png`.

**A2 Hero motion: 6.**

- *Strength:* There are distinct poses for the glide (arms up on the
  seed head), riding, swinging and kindling the lift lantern.
- *Weakness:* I judged this mostly from stills. The hero walked
  through Wren on approach.
- *Evidence:* `shots/p-003-wren.png`, `shots/p-077-glide.png`,
  `shots/p-082-ride.png`.

**A3 Combat animations: 6.**

- *Strength:* Swings leave arcs. Hit-stop and camera shake are wired
  in (`g.hitstop` on boar rams and skids). "Dodged" pops and damage
  numbers read.
- *Weakness:* At phone size the swings read light, without much
  weight. I saw no death animations for enemies; they puff out.
- *Evidence:* `shots/p-032-fight.png`, `shots/s-hush-1.png`,
  `shots/s-hush-4.png`.

**A4 Enemy models: 8.**

- *Strength:* Every type has its own silhouette and is on style:
  - the round bogtoad;
  - the Stone Warden, a rune menhir;
  - the Tor Ram, a woolly sheep;
  - the bogles, sheet ghosts;
  - Old Hush, a candle-crowned cowl.
- *Weakness:* Old Hush lost his material in one frame, turning flat
  brown. Hushlings repeat his silhouette, smaller.
- *Evidence:* `shots/s-bog-2.png`, `shots/s-quarry.png`,
  `shots/s-ridge.png`, `shots/s-downs.png`, `shots/s-hush-1.png`,
  `shots/s-hush-2.png`.

**A5 Enemy animations: 6.**

- *Strength:* The states are rich: windup, attack, recover, strafe,
  stagger and return. Old Hush has a vanish, a lunge and a cloak.
- *Weakness:* I judged this from stills and state logs. At 30 fps,
  windups are hard to read at phone size.
- *Evidence:* the state traces in my Old Hush fight logs,
  `shots/s-hush-4.png`.

**A6 NPC models: 6.**

- *Strength:* Elder Rootwhistle (beard and crown) and Wren are
  readable characters.
- *Weakness:* Granny Teasel and Fennick share one body, robe and
  hat, and the epilogue even cut to the same figure for both lines.
  The faces are simple.
- *Evidence:* `shots/l-002.png`, `shots/s-end-1.png`,
  `shots/s-end-2.png`.

**A7 NPC animations: 5.**

- *Strength:* Some NPCs walk a round and speak a bark (Hazel
  Thimble), and they turn to talk.
- *Weakness:* Most stand still at their post. The epilogue reuses one
  shot for different speakers.
- *Evidence:* `shots/d-chat2.png`, `shots/s-end-1.png`,
  `shots/s-end-2.png`.

**A8 Mounts and creatures: 8.**

- *Strength:* The boar is the best-animated thing in the zone:
  - grazing, noticing and backing off;
  - pawing, charging, skidding, sniffing and hearts;
  - a saddle and packs when ridden.
- *Weakness:* I only saw the loaner run's banner, not the loaner.
- *Evidence:* `shots/p-081-boar.png`, `shots/p-082-ride.png`.

### U: UI and HUD

**U1 Title screen: 8.**

- *Strength:* "A Lamplighter's Morning – Mossgate Hollow" sits over
  the sleeping pencil Hollow. It sets the tone at once.
- *Weakness:* The phone shows "Click or press a key to begin", which
  is mouse wording.
- *Evidence:* `shots/p-title.png`.

**U2 Loading screen: 8.**

- *Strength:* A parchment card with a lore line, painted art and a
  "Lighting the lamps" bar.
- *Weakness:* It is short and the same each time.
- *Evidence:* `shots/p-loading.png`.

**U3 HUD minimal: 6.**

- *Strength:* One quest chip, an arrow with distance, a minimap, and
  HP that fades out of combat. Contexts swap the buttons: riding adds
  the boar button, and a course adds "Give up".
- *Weakness:*
  - The fingerpost plate sits mid-screen and over the marker.
  - Loot lines stack three deep.
  - Many "Pack full" toasts pile up.
  - In portrait, foes and nameplates sit under the thumb buttons.
- *Evidence:* `shots/p-012.png`, `shots/p-062.png`,
  `shots/s-downs.png`, `shots/s-archery-2.png`.

**U4 Phone HUD: `?`.**

- *Layout measured* at 402×874, in CSS px:
  - attack 84;
  - jump, dodge and skill 60;
  - swap 50;
  - mount 52;
  - flame item 64;
  - the minimap is 96 at the top right.
- *Budget:* six or seven thumb buttons in a fight, all above 44.
- *Landscape* (874×402) moves the minimap to the top left and the
  cluster to the bottom right.
- *Overlaps:* foes and plates under the cluster in portrait; the talk
  box covers the lower 30%.
- *Evidence:* `shots/p-062.png`, `shots/l-001-market.png`,
  `shots/s-downs.png`, `shots/p-060-roothall.png`.

**U5 Desktop HUD: 5.**

- *Strength:* It is clean: the minimap with a zone line, the quest
  chip, a book icon, and a key strip when the weapon goes away.
- *Weakness:* It is not a full MMO HUD. There is no action bar or
  party frame, and no target frame except the boss bar. The desktop
  shows less than the phone.
- *Evidence:* `shots/d-001-market.png`, `shots/d-chat2.png`.

**U6 Minimap: 8.**

- *Strength:* A painted parchment disc with paths and lit and cold
  fires. It shows red foe dots, a level badge for the band, the goal
  ring and edge arrows.
- *Weakness:* At night the disc is very bright against a dark screen.
- *Evidence:* `shots/p-062.png`, `shots/p-080.png`,
  `shots/s-quarry.png`.

**U7 Zone map: 8 (the cap).**

- *Strength:* The map has two tabs (the hills, and under the hills)
  and a zone index with level bands and fire counts. Unwalked zones
  are marked "not yet walked", and there are pins, a legend, zoom and
  a re-centre button. You can plan a route from it.
- *Weakness:* The underground map is a schematic of blobs.
- *Evidence:* `shots/p-ui-map.png`, `shots/l-ui-map.png`,
  `shots/d-ui-map.png`.

**U8 Character and inventory: 7.**

- *Strength:* The You, Weapons and Trinkets tabs are clear. There are
  wearable titles, "How you fare" stats with plain words, the morning
  % and fires lit, and the boar and time played.
- *Weakness:* The bag is 12 bare slots and fills fast. Stats are text
  rows, not gear you can see on the hero.
- *Evidence:* `shots/d-ui-char.png`, `shots/l-ui-char.png`,
  `shots/p-ui-bag.png`, `shots/d-ui-bag.png`.

**U9 Quest HUD and log: 7.**

- *Strength:* The chip always names the next step, and objective
  counters appear ("Beat 8 Hushlings 3/8"). The log groups chapters
  with progress.
- *Weakness:*
  - The tracker jumps to a newly accepted side quest.
  - One chip read "Hush Old Hush".
  - The step "Light the Cold Hearth with the last ember" completes
    with no new act if the hearth was already lit in the fight.
- *Evidence:* `shots/p-ui-quests.png`, `shots/d-ui-quests.png`,
  `shots/s-hush-5.png`, `shots/p-075-after-ch4.png`.

**U10 Chat and shop: 8.**

- *Strength:* Chat is light: a panel with six quick replies on number
  keys, with Esc to close. The shop has buy and sell tabs, with
  level-locked weapons shown greyed.
- *Weakness:* There is no free text, which is by design. The shop
  lists are long on a phone.
- *Evidence:* `shots/d-chat2.png`, `shots/p-ui-shop.png`,
  `shots/p-ui-shop-sell.png`.

**U11 Hints once: 6.**

- *Strength:* The glide and boar hints appear once, at the moment of
  use.
- *Weakness:* "Drag on the right…" shows on a mouse page, and "Click
  or press a key" shows on a phone. The Old Hush mechanic lives in a
  single toast.
- *Evidence:* `shots/p-title.png`, `shots/p-076.png`,
  `w9-log-full.json` at t 1898.

### P: Polished and detailed, no slop

**P1 No placeholder: 8.**

- *Strength:* I saw no grey blocks, grid floors or stand-ins
  anywhere I walked or fought.
- *Weakness:* Some cave floors are a single repeated contour texture.
- *Evidence:* `shots/s-hush-0.png`, `shots/p-064.png`.

**P2 No slop: 7.**

- *Strength:* It is one style throughout, and the writing is
  consistently on tone.
- *Weakness:* "THE BRAMBLE BITCH" on Mother Brindle's boss bar.
  Granny Teasel and Fennick are clones, and a kettle is used on the
  archery range.
- *Evidence:* `shots/s-brindle-1.png`, `shots/s-end-1.png`,
  `shots/s-end-2.png`, `shots/s-archery-4.png`.

**P3 Every m² polished: 6.**

- *Strength:* The places I stood in held up: the market, the Hollow,
  the quarry and the green.
- *Weakness:* I did no 360° orbit. The Cold Hearth floor and the
  downs slopes are thin.
- *Evidence:* `shots/s-hush-0.png`, `shots/s-downs.png`.

**P4 Physics: 6.**

- *Strength:* The boar charge and skid, the glide and the lift all
  behave. Nothing floated.
- *Weakness:*
  - The hero walks into NPCs (Wren).
  - The camera and hero clip inside Old Hush.
  - The hero snags on downs stone walls.
- *Evidence:* `shots/p-003-wren.png`, `shots/s-hush-2.png`,
  `shots/s-downs.png`.

**P5 Stability: 5.**

- *Strength:* There were no console errors in about 40 minutes of
  play. All 881 tests pass, and the lift, glide, boar, course and end
  card all worked.
- *Weakness:* A level-1 hero falls into the Long Stair past its bar,
  a soft-lock-adjacent fall that killed me twice. From inside, the
  route out points through a wall.
- *Evidence:* `shots/p-023-stair.png`, `shots/p-022.png`,
  `shots/p-025-follow-stuck.png`, `vitest.log`.

**P6 Frame rate: `?`.**

- *Measured:* this was headless on a shared MacBook, capped at
  30 fps. In the Hollow at 402×874 and DPR 2, over 149 frames:
  - median 33.3 ms, p95 33.4 ms, max 50 ms;
  - 493 draw calls and 1.71 M triangles.
- *Reading:* steady at the cap with one hitch. It says nothing about
  a phone.

**P7 Sanity check of done: 6.**

- *Strength:* Two of the three parts were seen:
  - **Death and restart** works: "You wake by the Ford Brazier. The
    mending cost 5 acorns." The respawn is at the nearest lit fire,
    and elites reset.
  - **A "zone complete" card** came after Old Hush: "Mossgate Hollow
    – Morning, all the way down", with time, level, fires, medals,
    bounties and secrets.
- *Weakness:* The fresh run reached chapter 5 of 13, at level 8. The
  boss came on a forged save and was debug-boosted (an HP floor and a
  granted ember). There is no death screen, only a toast.
- *Evidence:* `shots/p-054-burr-after.png`, `shots/s-hush-death.png`,
  `shots/s-end-4.png`; the `playerDied` events in `w9-log-full.json`.

## W9 timings

These are from the fresh run on the game clock. It includes some
leakage from tool pauses, so treat them as roughly ±10%.

| Window          | Notices | Mean gap | Longest gaps | Talks, mean |
|-----------------|--------:|---------:|--------------|------------:|
| 0–900 s (15 m)  |      27 |     33 s | 93, 88, 75 s |        90 s |
| 0–1505 s (25 m) |      41 |     37 s | 173, 162 s   |        89 s |

| Set piece                        | Game clock (s) |
|----------------------------------|---------------:|
| Pond brazier wakes the Hollow    |             42 |
| Meadow wakes (ford scene)        |            268 |
| Burrbeard (2 tries)              |        366–483 |
| Thicket-edge fire snuffed        |            501 |
| Great Oak brazier scene          |            631 |
| Fall into the Root Halls         |            755 |
| Lantern Market, Market Hearth    |       978–1012 |
| Root lift wakes and rises        |      1063–1092 |
| First glide                      |           1225 |
| Boar tamed                       |           1493 |

The 173 s and 162 s gaps (1235–1396 s) were walks and fights with
no new place, while I chased the thornhounds after a death.

## Top 5 strengths

1. **Waking the sketch into colour.** A carried flame lights the
   braziers and the world colours in. It is the zone's own signature,
   it is in play from minute one to the end card, and the flame is
   also a weapon buff and a key.
2. **Traversal toys that feel good.** The thistledown glide, the boar
   taming (stand your ground against a charge) and riding at
   16.5 m/s, the root lift, and 13 timed courses with medals.
3. **Writing and quest shape.** 13 chapters with real set pieces and
   warm, funny NPC lines, from Rootwhistle's jokes to Old Hush's
   "…Warm. I forgot warm."
4. **Old Hush is a designed fight.** A rest brazier, a cloak that only
   the lit Cold Hearth breaks, snuffers sent to put it out, and a lunge
   lane. Then he falls asleep by the fire and the end card plays.
5. **Breadth and return.** 14 zones above and below, a second hub,
   bounties, 106 secrets, endgame quests, a full zone map and quick
   chat.

## Top 10 gaps

Ranked by how much fixing each would raise W and M.

1. **The Long Stair hole by the well-house.** A level-1 hero drops past
   Wren's bar into level 18–20 Hushlings at minute 2 (W1, W10, P5).
2. **Pack fights break the two-attacker rule.** Burrbeard plus three,
   bogles in fours, and Brindle's pups. Elites beat an on-level hero
   (M7, M6).
3. **Old Hush's length and teaching.** 28k HP. The hearth rule is one
   toast, and the defeat camera misses him (W5, G4).
4. **Camera in fights and scenes.** Canopy occlusion, clipping inside
   the boss, and scene shots that frame a rock or the grass (G4, M7).
5. **Portrait overlap.** Foes and nameplates under the thumb cluster;
   a mid-screen fingerpost plate; stacked loot and "Pack full" toasts
   (U3, M7).
6. **The tracker steals focus.** A newly accepted side quest takes the
   arrow, so the next main chapter's giver goes unmarked (W3, U9).
7. **The 12-slot bag.** It fills by chapter 3 and auto-sells loot with
   toasts all session (M5, U3).
8. **"THE BRAMBLE BITCH."** Mother Brindle's title clashes with the
   tone (P2, W5).
9. **Exploration payoff isn't visible from the road.** One secret in
   40 minutes. Hint caches and treasures in sight (W8).
10. **The desktop HUD is thinner than the phone's.** No action bar or
    target frame (U5). NPC clones and the epilogue cuts (A6, A7).

## Fix first

- **Broken mechanic:** the well-house gap. A fresh hero walking the
  south side of the well-house near its east end (about x 27–29, z −9
  to −11) falls into the Long Stair (zone `deep`), bypassing the stair
  bar (`src/game/stairbar.ts`; the well is `WELL = [18.5, -4]` in
  `src/world/under.ts:58`). From inside, the arrow points through the
  well-house wall.
- **Tone bug:** `src/data/roster.ts:94`, `title: 'the Bramble Bitch'`.
- **Nothing scored 0–2 in P.**

## Verdict

Mossgate Hollow at round 2 is a charming, coherent zone. Its
signature, carrying a flame to wake a pencil-sketched world into
colour, runs from the first brazier to the end card. Its traversal
toys (the glide, boar taming and riding, the root lift, 13 courses)
make it more than a fight loop. It is close to the bar for a fun MMO
zone. Three things stop it:

- the hole that drops a fresh hero into the endgame stair at minute 2;
- fights that pile on three or four foes, with elites that beat an
  on-level hero;
- a camera that loses the action in the canopy, inside the final boss
  and in the scenes that should be the payoff.

Fix the hole and the pack sizes, and frame the boss scenes, and this
is a solid 7.5.

```json
{"zone": "Mossgate", "side": "cleanroom", "sha": "f985a3c184e6699efa2c40c6e977d073d5cd7f16", "author": "opus", "scores": {"G1": 8, "G2": 7, "G3": 7, "G4": 6, "G5": 8, "G6": 7, "W1": 6, "W2": 8, "W3": 8, "W4": 8, "W5": 7, "W6": 7, "W7": 8, "W8": 6, "W9": 8, "W10": 6, "W11": 7, "W12": 9, "M1": 7, "M2": 7, "M3": 8, "M4": 7, "M5": 7, "M6": 7, "M7": 6, "M8": 8, "M9": 7, "M10": 8, "M11": 8, "M12": 7, "A1": 7, "A2": 6, "A3": 6, "A4": 8, "A5": 6, "A6": 6, "A7": 5, "A8": 8, "U1": 8, "U2": 8, "U3": 6, "U4": null, "U5": 5, "U6": 8, "U7": 8, "U8": 7, "U9": 7, "U10": 8, "U11": 6, "P1": 8, "P2": 7, "P3": 6, "P4": 6, "P5": 5, "P6": null, "P7": 6}}
```
