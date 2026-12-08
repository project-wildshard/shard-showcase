# Mossgate Hollow, round 3: Opus review

> Written by: Claude (Opus 5.5 reviewer lane, blind)

- **Zone:** Mossgate Hollow (Mossgate), round 3. **Side:** cleanroom.
- **Repo:** `~/projects/game-demos/mossgate-clean-room`.
- **SHA:** `ae09faebbeda30cb0ea820b91f81305dc0e18909` (`origin/main`
  after `git fetch origin`; `git status -sb`: `## main...origin/main`,
  clean, level with origin).
- **Media library vs SHA:** `docs/media/README.md` says every frame is
  from build `7d734bd`. That is not the reviewed SHA, but the nine
  commits `7d734bd..ae09fae` are all media and captions
  (`git diff --stat 7d734bd origin/main -- src` is empty), so the
  library shows the same game code. Counted as matching.
- **Author:** opus. **Date:** 2026-12-07.
- **Evidence paths:** `cap/...` is
  `tmp/zone-review/mossgate-r3-cleanroom-opus/cap/` in this repo;
  `media/...` is `docs/media/...` in the zone repo.

**Launch (all worked):**

```sh
git archive ae09faeb | tar -x -C tmp/zone-review/mossgate-r3-cleanroom-opus/src
ln -s ~/projects/game-demos/mossgate-clean-room/node_modules .../src/node_modules
npx vite build                      # ok, 6.6 MB bundle
npx vite preview --port 5401 --strictPort
agent-browser --session mossgate-r3-opus ...   # 402x874, 874x402, 1440x900
```

The title is skipped under a driven browser (`navigator.webdriver`,
`src/game/title.ts`); `?title=1` shows it. `?hud=desktop` for desktop.
Server (pids 12120, 12151) and browser session stopped at the end.

**How it was played.**

- **First 15 minutes by hand, phone portrait, fresh save** (game clock
  0 to 833 s): talk to Wren, the three Hollow braziers, Dewfall Meadow
  (four braziers, six mosslings), Granny Teasel's hand-in and four side
  quests, the pedlar (bought one honey cake, sold one burr), Burrbeard
  (the 1–3 to 4–6 gate elite), the Oldoak Thicket snuffers, the Great
  Oak brazier, hand-in to Wren at level 5. I steered by a stick held
  toward the quest arrow (`input.auto`, the game's own stick) and
  pressed attack, roll and eat myself; a small page helper did the
  pressing in fights. Died three times (two meadow packs, three
  snuffers at the Great Oak).
- **One fight per band**, staged with the zone's own media adapter
  (`tools/media/adapter.js`, `A.story` and `A.place`, a forged save
  each): bog toads 7 (portrait, desktop), Geode Cobble pack and
  cobbles 10–11 (portrait), thornhounds and the Rosethorn rare 5
  (landscape), Hushlings 18–20 (at the Cold Hearth). Bands 13–15 and
  16–18 were not fought by me; the library's `combat/` frames cover
  them.
- **Elite:** Burrbeard (lvl 4) beaten by hand in the fresh run;
  Rubblejack (lvl 13 gate) fought at level 12 on a staged save, got
  him to 22 % and died.
- **Boss:** Old Hush, staged at level 20. First try died at 64 % of his
  health left. Second try won, **with my own page interval holding the
  hero's health at 60 % or more** (a forged boost, not the game's). The
  staged save lacked the last chapter's `last_ember` reward, so I
  granted it (`sim.grantItem`) to light the Cold Hearth; then Wren's
  hand-in and the zone-complete card played.
- **Also:** title (landscape), loading (portrait, landscape), map,
  pack, character, quest log, shop buy and sell, talk and chat
  phrases, sling first person, thistledown glide through the Drift's
  hoops, boar ride.

## Scores

| Id  | Score | Evidence (main)                                   |
|-----|------:|---------------------------------------------------|
| G1  | 8     | cap/p-09-brazier, cap/p-13, cap/d-01              |
| G2  | 7     | cap/d-01, cap/b-elite-f6, media/golden sheet      |
| G3  | 7     | cap/p-61, cap/b-bog-02, cap/sheet-golden-1        |
| G4  | 6     | cap/p-37-ford, cap/p-54, cap/boss-g9, p-26        |
| G5  | 8     | cap/d-ui-map, cap/sheet-golden-1/2                |
| G6  | 7     | cap/p-30-wake, cap/end-01, cap/p-27, b-bog-06     |
| W1  | 7     | cap/p-04..p-18, cap/p-22/p-23 (death)             |
| W2  | 8     | cap/d-ui-map, cap/end-04, cap/p-ui-quests         |
| W3  | 8     | cap/p-41-granny, cap/p-43, cap/p-ui-quests        |
| W4  | 8     | cap/p-35, b-quarry-02, l-thorn-f1, sheet-combat-1 |
| W5  | 7     | cap/boss-01, boss-f4, b-elite-f6, sheet-combat-2  |
| W6  | 6     | media/features/thornring, cap/l-thorn-f1 toast    |
| W7  | 7     | cap/d-glide-04/05, cap/d-boar-02                  |
| W8  | 6     | cap/b-elite-f6 (dewdrop), cap/d-boar-02 (chest)   |
| W9  | 8     | W9 table below                                    |
| W10 | 6     | cap/p-28 (fingerpost), cap/d-bog-f2, cap/d-crag   |
| W11 | 8     | cap/p-61, cap/l-thorn-f1, cap/d-boar-02           |
| W12 | 8     | cap/p-09-brazier, cap/p-13, cap/d-glide-04        |
| M1  | 7     | cap/p-18, cap/d-boar-02, chat phrases in log      |
| M2  | 7     | cap/p-41-granny, cap/p-ui-char, cap/b-elite-01    |
| M3  | 8     | cap/p-18, cap/p-41-granny, cap/p-50-shop-cart     |
| M4  | 8     | cap/p-07, p-43, p-51-sell, p-53-bought2           |
| M5  | 7     | cap/p-51-sell, cap/p-35 loot, cap/p-62 (cost)     |
| M6  | 7     | cap/p-65 (level 5 at 14 min, axe)                 |
| M7  | 6     | cap/p-26, p-62, b-bog-07, boss-f4, clipframes     |
| M8  | 7     | cap/d-glide-04, cap/d-boar-02                     |
| M9  | 8     | cap/p-46-sling-fp, cap/p-48-glide (back to 3rd)   |
| M10 | 7     | src/audio (coverage only; sound unheard)          |
| M11 | 8     | cap/end-04, cap/p-61 (night), cap/p-11 (rain)     |
| M12 | 7     | whole play log                                    |
| A1  | 8     | media/cast/hero-lamplighter-d, cap/d-01           |
| A2  | 6     | cap/d-glide-04, cap/d-boar-02, clipframes         |
| A3  | 7     | cap/clipframes/staff-fight, greatsword, p-26      |
| A4  | 7     | cap/sheet-combat-1, b-elite-f6, boss-01           |
| A5  | 6     | cap/boss-f4, b-quarry-03, clipframes/greatsword   |
| A6  | 6     | cap/p-04-talk, cap/p-41-granny, cap/p-49-shop     |
| A7  | 6     | cap/p-04..p-07 (talk shot), cap/p-18              |
| A8  | 6     | cap/d-boar-02, d-glide-05, media/features/walking |
| U1  | 8     | cap/l-02-title, media/golden/01-title             |
| U2  | 8     | cap/p-01-load, cap/l-01-loading                   |
| U3  | 7     | cap/p-18, p-26, p-28 (plate mid-screen)           |
| U4  | ?     | cap/l-03-start, cap/p-46, clipframes (notes)      |
| U5  | 7     | cap/d-01, cap/d-bog-f2, cap/d-boar-02             |
| U6  | 7     | cap/p-20, cap/b-quarry-03, cap/d-boar-02          |
| U7  | 8     | cap/p-ui-map, cap/l-ui-map, cap/d-ui-map          |
| U8  | 7     | cap/p-ui-char, cap/p-ui-bag, cap/d-ui-char        |
| U9  | 8     | cap/p-08b, cap/p-ui-quests, cap/p-30-wake         |
| U10 | 7     | cap/p-50-shop-cart, p-51-sell, talk chat buttons  |
| U11 | 7     | cap/p-03 (LOOK tip), p-20 (ROLL), b-bog-02 (BOAR) |
| P1  | 7     | cap/d-bog-f2, cap/b-quarry-07, features/toadstool |
| P2  | 7     | cap/sheet-golden-1/2, cap/d-crag                  |
| P3  | 6     | cap/d-bog-f2, cap/b-elite2-f1, sheet-golden-2     |
| P4  | 6     | cap/b-bog-05-fight, cap/p-37-ford, cap/b-quarry-05|
| P5  | 8     | `agent-browser errors` empty, ~35 game min        |
| P6  | ?     | frameMs 43–47 ms headless under load 10           |
| P7  | 7     | cap/p-22/p-23 death, cap/end-04, NEXT.md runs     |

### G: Graphics (7.17, 0 `?`)

- **G1 Look and feel: 8.** *Strength:* The Cel Adventure look is its
  own: chunky toon crowns, turf roofs with dormers and hanging
  flowers, and the land asleep in sepia pencil until a flame paints it.
  Lighting the first brazier (cap/p-09-brazier) and the yard waking
  (cap/p-13) are a real wow, and the desktop Hollow (cap/d-01) reads as
  a shipped indie game. *Weakness:* The wow is uneven: big pale cliff
  faces and the under-hill caves are much plainer than the surface.
  Played and captured by me.
- **G2 Detail: 7.** *Strength:* The surface is densely dressed: flower
  drifts, foxgloves, reeds, fingerposts, waymarks, chimney smoke,
  coursed towers (cap/d-01, golden sheet). *Weakness:* The quarry walls
  and the bog basin's banks are large flat grey slopes with a faint
  wash (cap/d-bog-f2, cap/b-elite-f6), and the caves are open flat
  floors under a black void (golden 15, 17, 18).
- **G3 Light and image: 7.** *Strength:* Broad cel light with sky-tinted
  shade, warm windows at night (golden 04), the hearth's ember storm
  (cap/end-01). *Weakness:* Night under rain is near black at phone
  size (cap/b-bog-02, cap/p-61); the mist of the sleeping land washes a
  glide view to blue-white (cap/d-glide-05).
- **G4 Composition: 6.** *Strength:* The golden frames are framed with
  care (towers as vistas, the Hollow from above). *Weakness:* In play
  the scripted shots miss often: the meadow's last-brazier line plays
  over a blank stone wall (cap/p-37-ford), Burrbeard's exit frames a
  rope lift with no Burrbeard (cap/p-54), Old Hush's defeat shows only
  the hero's hat (cap/boss-g9). Fights on the phone put the hero at
  the bottom edge facing trees while foes are off frame (cap/p-26).
- **G5 Biomes distinct: 8.** *Strength:* Each country has its own
  ground, road colour and air: meadow yellow-green, thicket deep green,
  bog blue water and reeds, pale quarry, blue ridge, standing stones on
  the downs (golden sheets, cap/d-ui-map). Under the hills the market,
  glowworm caves and mill read apart by colour. *Weakness:* Under the
  hills the Cold Hearth, Root Halls and Long Stair share one dark flat
  floor with crystals and mushrooms.
- **G6 Effects: 7.** *Strength:* Fire is the star: catching flare, the
  paint spreading, embers at the Cold Hearth (cap/p-30-wake,
  cap/end-01); flat telegraph rings and lanes, burning-arc ring,
  damage numbers (cap/p-27, cap/b-bog-06). *Weakness:* Rain is thin
  streaks (the library says so too); hit sparks are small next to the
  big orange telegraph shapes.

### W: Good zone, good content, good world (7.25, 0 `?`)

- **W1 First five minutes: 7.** *Strength:* A clear hook in a minute:
  Wren's note, a flame in your palms, three braziers that wake the
  yard by 2:12, the arrow and a tracker always pointing on
  (cap/p-04 to p-18). The writing is warm and funny. *Weakness:* The
  first mossling pack of four killed my level 1 hero at 3:30 and again
  at ~5:30, each time a fade and a 60 m run back (cap/p-22, p-23); the
  first five minutes end on two deaths.
- **W2 Zone depth: 8.** *Strength:* Seven countries above and seven
  below with bands 1–20, 56 fires, 13 courses, 33 bounties and 106
  secrets on the end card (cap/end-04, cap/d-ui-map). *Weakness:* I
  walked the meadow and thicket only; the under-hill land looks thinner
  than the land above in the library (golden 15, 17, 18).
- **W3 Zone quests: 8.** *Strength:* A 13-chapter main line with
  multi-step chapters, side quests from Granny with locked rows shown
  by level (cap/p-41-granny), rewards that are weapons and honey cakes.
  *Weakness:* Side quest payoffs I took were small (10–30 xp); played
  four chapters and the last.
- **W4 Zone enemies: 8.** *Strength:* 17 kinds each with a rare; I met
  mosslings, Burrback and the Silverquill rare, snuffers, thornhounds
  and Rosethorn, bog toads, mudlurks, cobbles and the Geode rare, Stone
  Wardens, Hushlings, and two gate elites as real gates (Burrbeard,
  Rubblejack). *Weakness:* Several kinds share a shape (Gloomling on
  the mossling, Road Bogle on the bogle, Hushling on the snuffer).
- **W5 Special bosses: 7.** *Strength:* Old Hush is a set piece: title
  bar, spoken lines mid-fight, adds, lane and ring telegraphs, a hearth
  lit by the last ember after (cap/boss-01, boss-f4, end-01). Elites
  carry a named title bar (cap/b-elite-f6). *Weakness:* Old Hush has
  28 194 health and took me ~7 minutes even with health held up; his
  defeat shot misses him. Not won without a boost by me.
- **W6 Combat activities: 6.** *Strength:* The Thornring wave arena,
  bounties, snuffer raids on lit braziers and a snuffer hunt exist
  (media/features/thornring, the raid toast in cap/l-thorn-f1).
  *Weakness:* Not played by me (cap 6); no arena or contract run.
- **W7 Non-combat: 7.** *Strength:* The thistledown glide off the
  ridge through the Drift's hoops, with seed spirits floating beside,
  is lovely (cap/d-glide-04); the boar rides; 13 courses with timers
  (media/features/course-*). *Weakness:* Courses not run by me; the
  Toadstool Drop is a hero over a black void (media
  features/course-toadstool).
- **W8 Exploring pays: 6.** *Strength:* Bottled dewdrops (2/30 found
  in a fight), a coffer on a meadow hillside, 106 secrets counted.
  *Weakness:* I found almost nothing by wandering in my run; the 3/106
  on the end card is all a staged save had.
- **W9 Density and flow: 8.** *Strength:* 24 notices in 833 s, one per
  ~35 s; an interaction every minute or less; set pieces at 2:12,
  7:40, 11:00 and 13:04 (table below). *Weakness:* Two dead gaps,
  both after deaths (210–300 s and 795–815 s), and a menu stretch at
  the hub.
- **W10 Built well: 6.** *Strength:* The arrow leads by road, a
  fingerpost plate names every arm with its levels (cap/p-28),
  waymarks line the roads. *Weakness:* Death in the Thicket woke me at
  the Pondside Brazier 169 m back, though the Thicket-edge Brazier was
  lit nearby (cap/p-62); staged spots and slopes left the hero on
  near-vertical grey banks (cap/d-bog-f2, cap/d-crag); mudlurks in the
  bog stood idle and unhurt beside a swimming hero (cap/b-bog-05).
- **W11 Happenings: 8.** *Strength:* Snuffers put out braziers you lit
  and a toast says which, seen from anywhere ("Snuffer put out the
  Downs Wall Brazier!", cap/l-thorn-f1); the Great Oak brazier was
  snuffed under me at nightfall (cap/p-61); notices of rain at the
  shrine and boars gathering on the downs (cap/d-boar-02). *Weakness:*
  I did not see a happening run to its end (Mistfall, stampede).
- **W12 Pillars and signature: 8.** *Strength:* "Light wakes the land"
  is a real signature you feel every few minutes: paper turns to paint
  around each fire (cap/p-09-brazier, cap/p-13); the glide and the
  boar are the other pillars. *Weakness:* The under-hill half has no
  moment I saw that matches it.

### M: Good and fun MMO (7.25, 0 `?`)

- **M1 Alive: 7.** *Strength:* Folk with jobs, other adventurers with
  names and levels ("Hazel Thimble 2", cap/p-18), shop queues,
  world notices in a corner, chat phrases (Wave, Thanks, Where was it?,
  Tell a joke, Any news?). *Weakness:* The other adventurers are few
  and mostly stand in the yard; the world felt empty out in the
  thicket.
- **M2 Levels and bands: 7.** *Strength:* Levels from kills, bands
  named on map and fingerposts, locked quest rows that say "Level 5"
  (cap/p-41-granny), elite gates that kill an under-level hero.
  *Weakness:* Nameplates print a level but I could not read a con
  colour difference between bands; the "!" grey-to-yellow wasn't seen.
- **M3 Hub: 8.** *Strength:* The Hollow has three tier givers, the
  pedlar's cart, the basket weaver, the kiln, the stable, the inn and
  a safe yard (cap/p-18, p-41, p-50). *Weakness:* I did not see the
  bounty board in use.
- **M4 Systems: 8.** *Strength:* Accept with a reward card, track,
  turn in with a reward screen (cap/p-07, p-15); buy and sell worked
  with tap and hold-to-sell-stack (cap/p-51, p-53). *Weakness:* The
  Buy button ignores a synthetic click and wants a real press; chat is
  canned phrases only.
- **M5 Loot and economy: 7.** *Strength:* Acorns, oddments with sell
  prices and kiln uses, weapons by level, death costs acorns
  (cap/p-62). *Weakness:* Acorns pile up fast (347 by 14 min, cakes
  cost 12); little to buy before level 4.
- **M6 Core loop: 7.** *Strength:* My 14-minute session ended on a
  payoff: chapter 3 handed in, level 5, the Woodsman's Axe
  (cap/p-65). *Weakness:* Two of those minutes were deaths and
  run-backs.
- **M7 Combat fun: 6.** *Strength:* Telegraphs drawn on the ground,
  off-screen "!" marks, stagger and recover states, hitstop on heavies
  (clipframes/greatsword). *Weakness:* Four mosslings and three
  snuffers attacked at once (cap/p-26, p-62), above the two-attacker
  rule; on the phone the camera does not frame the fight; Old Hush is
  a long health sponge.
- **M8 Movement and mounts: 7.** *Strength:* The glide is the best
  thing in the game (cap/d-glide-04); the boar comes at a whistle.
  *Weakness:* Running ~6 m/s and the boar ~7 m/s, not a headlong
  charge; slopes slide; climbing not tested.
- **M9 Camera: 8.** *Strength:* Drawing the sling went first person
  over the hands with a crosshair (cap/p-46-sling-fp) and holstering
  went back to third (cap/p-48); right-click toggles aim in code
  (`mouseDownAct`, `rmbAim`). *Weakness:* A real mouse could not be
  tested (pointer lock refused headless).
- **M10 Audio: 7 (coverage).** *Strength:* Music by zone key and mode
  for 14 places and by state (hub, explore, under, night, mist, combat,
  boss), ~160 SFX functions, ambience for rain, wind, mist and morning
  (`src/audio`). *Weakness:* All synthesized; the sound itself is
  unheard by this lane.
- **M11 World systems and return: 8.** *Strength:* A 26-minute day
  with real nights, rain that comes and goes, and on the end card 13
  course medals, 33 bounties, 106 secrets and the Thorn Queen
  (cap/end-04). *Weakness:* Course personal bests not seen in play.
- **M12 Verdict: 7.** *Strength:* Yes, I would play another zone: the
  waking land and the writing pull you on. *Weakness:* Deaths in the
  first packs and the fight camera would make some players stop.

### A: Well animated, well detailed (6.50, 0 `?`)

- **A1 Hero model: 8.** *Strength:* The lamplighter is an appealing
  chibi with cap, scarf, mantle and boots; staff, bow, greatsword and
  axe show on the body (media/cast/hero-lamplighter-d, cap/d-01).
  *Weakness:* Small at phone distance; gear tiers do not change the
  look. Library frame plus my own frames.
- **A2 Hero motion: 6.** *Strength:* Glide pose hangs from the
  parasol, rider leans on the boar (cap/d-glide-04, d-boar-02).
  *Weakness:* Not watched closely; no close look at starts, stops or
  feet on slopes.
- **A3 Combat animations: 7.** *Strength:* Staff chains and the
  burning arc ring, heavy greatsword with hitstop and a red hurt edge
  (clipframes/staff-fight, greatsword). *Weakness:* Deaths are a fade;
  enemy hit reactions are a stagger state but small on screen.
- **A4 Enemy models: 7.** *Strength:* Distinct silhouettes: mossling
  caps, quilled burrbacks, hooded snuffers, reed-backed toads,
  mossy-topped cobbles, candle-hatted Old Hush (cap/sheet-combat-1,
  boss-01). *Weakness:* Several kinds are palette swaps of one shape.
- **A5 Enemy animations: 6.** *Strength:* Windups show and lanes are
  drawn before a hit (cap/boss-f4, b-quarry-03). *Weakness:* Read
  mostly from states and frames; motion itself looked stiff in the
  clip sheets.
- **A6 NPC models: 6.** *Strength:* Wren, Granny Teasel and Marigold
  are each recognisable by hat and colour (cap/p-04, p-41, p-49).
  *Weakness:* Toy-like block bodies and mitten hands, the same face
  on everyone.
- **A7 NPC animations: 6.** *Strength:* A talk shot that frames the
  speaker, queues at shops (`src/game/life/paths.ts`). *Weakness:*
  Speakers stand still in talk; I saw no routine walk.
- **A8 Mounts and creatures: 6.** *Strength:* The boar, the walking
  hill (media/features/walking-hill), seed spirits on the glide.
  *Weakness:* The spirits are plain green blobs (cap/d-glide-05); the
  boar is small and plain under the rider.

### U: UI and HUD well designed (7.40, 1 `?`)

- **U1 Title: 8.** *Strength:* A slow drift round the sleeping Hollow
  in pencil and sepia with the serif title (cap/l-02-title).
  *Weakness:* Hidden in automation unless `?title=1`.
- **U2 Loading: 8.** *Strength:* A painted still of the Hollow with
  tips and lore and a named progress line (cap/p-01-load, l-01).
  *Weakness:* Short; the tip text sits mid-picture.
- **U3 HUD minimal: 7.** *Strength:* At rest only the book, tracker,
  minimap and thumbs; HP appears in combat (cap/p-18, p-26).
  *Weakness:* Loot lines stack three deep under the tracker; the
  fingerpost plate and tutorial cards sit in the middle band
  (cap/p-28, p-03).
- **U4 Phone HUD: `?`.** Notes: portrait 402x874 primary button
  ~84 px, five to six thumb buttons in one right column, icons only;
  the column covers enemy nameplates (clipframes/greatsword).
  Landscape 874x402 primary ~92 px (~23 % of height), five buttons
  (cap/l-03-start). Touch feel needs a real iPhone.
- **U5 Desktop HUD: 7.** *Strength:* A rested HUD that grows an MMO
  action bar with key letters, a target frame with level and health,
  and a centred health bar in a fight (cap/d-bog-f2). *Weakness:* No
  buff row, party frame or chat pane; it is a lean MMO HUD, not GW2.
- **U6 Minimap: 7.** *Strength:* Foes red, folk blue, fires, quest
  marks, rim ticks and the target's level ring (cap/b-quarry-03).
  *Weakness:* Busy in the Hollow with overlapping diamonds (cap/d-01).
- **U7 Zone map: 8 (cap 8).** *Strength:* A drawn map with two layers,
  an index of countries with levels and fires lit, a legend, zoom, and
  unwalked countries greyed (cap/p-ui-map, d-ui-map). *Weakness:*
  Labels crowd at phone size (cap/l-ui-map).
- **U8 Character and inventory: 7.** *Strength:* Clear pack with item
  cards, uses and prices; character sheet with titles, morning
  progress and stats (cap/p-ui-bag, d-ui-char). *Weakness:* No gear
  slots or paper doll; the hero plate is small.
- **U9 Quest HUD and log: 8.** *Strength:* Tracker with the step and
  counts, a log by chapter with progress bar and rewards
  (cap/p-ui-quests, p-30). *Weakness:* Long chapter steps truncate
  ("Light the Cold Hearth with the…").
- **U10 Chat and shop: 7.** *Strength:* Shop buy and sell in two tabs,
  hold to sell a stack, "Sell all oddments" (cap/p-51). *Weakness:*
  No chat icon or badge seen on the phone HUD; chat is canned phrases.
- **U11 Hints and dev chrome: 7.** *Strength:* One-time tip cards
  (LOOK, ROLL, THE BOAR) and no debug overlay. *Weakness:* The tip
  cards are large and sit over the scene; desktop's "Click to return"
  chip stays up when the pointer lock is refused.

### P: Polished, no slop (6.83, 1 `?`)

- **P1 No placeholder: 7.** *Strength:* No grey blocks or grids;
  everything is dressed in the style. *Weakness:* The big quarry and
  bog bank slopes are close to blank planes (cap/d-bog-f2,
  b-quarry-07); the Toadstool Drop is a black void.
- **P2 No slop: 7.** *Strength:* One style, held from title to end
  card. *Weakness:* The under-hill caves and far blue mountains are a
  plainer register than the Hollow (golden 17, cap/d-crag).
- **P3 Every m² polished: 6.** *Strength:* Roads, yard, meadow and
  thicket hold up at all three views. *Weakness:* Off the road the
  cliffs and cave floors are flat, and the camera found them often in
  fights (cap/b-elite2-f1).
- **P4 Physics: 6.** *Strength:* Rapier collisions held; no falls
  through the world in ~35 game minutes. *Weakness:* Mudlurks in the
  water ignore a hero who swims among them and take no damage
  (cap/b-bog-05-fight); the hero slides and stands on steep slopes;
  cameras end up against walls (cap/p-37-ford).
- **P5 Stability: 8.** *Strength:* No page errors or console errors
  across a fresh run, three layouts, staged saves and the ending
  (`agent-browser errors` empty, `__mg.faulted` empty). *Weakness:*
  None seen; not soak-tested.
- **P6 Frame rate: `?`.** Headless, machine load ~10 with another
  reviewer: 43–47 ms a frame; portrait Hollow 477 draw calls and
  2.47 M triangles, desktop bog 290 calls and 1.32 M; JS heap 632 MB.
  Needs a real phone.
- **P7 Done: 7.** *Strength:* Death and restart work (three deaths,
  each a fade, a wake by a fire and an acorn cost, cap/p-62); the
  zone-complete card shows time, fires, courses, bounties, secrets
  (cap/end-04). *Weakness:* My fresh run stopped at chapter 3; the
  boss win was staged and boosted by me. The zone's own record
  (NEXT.md) has a desktop and a phone run to the end card, with an
  unkillable stretch on desktop and a rebuilt save on the phone.

## Category scores

| Category                  | Score | `?` |
|---------------------------|------:|----:|
| G Graphics                | 7.17  | 0   |
| W Zone, content, world    | 7.25  | 0   |
| M Good and fun MMO        | 7.25  | 0   |
| A Animated and detailed   | 6.50  | 0   |
| U UI and HUD              | 7.40  | 1   |
| P Polished, no slop       | 6.83  | 1   |
| **Overall**               | **7.07** | **2** |

## W9 timings (fresh run, phone portrait, game clock)

| Time (s) | Notice / interaction / set piece                      |
|---------:|-------------------------------------------------------|
| 32       | Sleeping Hollow in pencil (place)                     |
| 40       | Wren Tallow, the note, talk (NPC, interaction)        |
| 75       | First flame in your palms (reveal)                    |
| 95       | Pondside brazier paints the yard (set piece start)    |
| 113      | Shrine brazier; rain comes in (event)                 |
| 132      | Gate brazier: the Hollow wakes (set piece)            |
| 185      | Chapter complete card; chapter 2 (interaction)        |
| 200      | Dewfall Meadow (place)                                |
| 210      | Mossling pack ambush, death (event)                   |
| 300      | Fingerpost plate with four arms (sighting)            |
| 330      | Mossling fight won, title "Lawn Botherer"             |
| 366      | Stile brazier wakes the meadow edge                   |
| 398      | Millpond brazier; quarry and tower vista (vista)      |
| 412      | Archery Green brazier                                 |
| 440      | Silverquill rare, loot; thistledown head (sighting)   |
| 460      | Ford brazier: daisies open (set piece, 7:40)          |
| 505      | Granny Teasel, hand-in, four side quests              |
| 600      | Marigold's cart: buy and sell                         |
| 650      | Burrbeard, gate elite (set piece, 11:00)              |
| 701      | The sleeping root lift (sighting)                     |
| 717      | Oldoak Thicket, its brazier                           |
| 750      | Snuffers, stolen wicks                                |
| 784      | Great Oak brazier; creak below; night falls          |
| 792      | Brazier snuffed, three snuffers (set piece, 13:04)    |
| 833      | Wren: chapter 3 done, level 5, axe (payoff)           |

24 notices in 833 s (one per ~35 s, inside 20–40 s); interactions
about every 60 s; set pieces at about 2, 8, 11 and 13 minutes. Gaps
over 40 s: 210–300 (death and run back), 505–600 (hub menus).

## Top five strengths

1. **Light wakes the land.** Paper to paint around every fire is a
   signature you feel every couple of minutes (G1, W12, W9).
2. **The thistledown glide** through the Drift's hoops with spirits
   beside you (W7, M8).
3. **A real zone's worth of content:** 13 chapters, 14 countries,
   17 enemy kinds with rares, gate elites, 56 fires, 13 courses,
   33 bounties (W2, W3, W4, M11).
4. **Warm, funny writing and a working hub** with tiered givers,
   shops, locked rows by level (W1, M3, M4).
5. **Clear UI:** title, loading, map with index, quest log and shop,
   one paper-and-serif language on three layouts (U1, U2, U7, U9).

## Top ten gaps (by how much fixing them raises W and M)

1. **Packs over the two-attacker rule** (4 mosslings at level 1,
   3 snuffers at a brazier): early deaths break the first five minutes
   (W1, M7, M6).
2. **The fight camera on the phone** doesn't frame the foe; the hero
   sits at the bottom edge facing trees or cliffs (M7, G4).
3. **Scripted shots miss their subject:** the Ford brazier into a wall,
   Burrbeard's exit, Old Hush's defeat (G4, W5, W12).
4. **Old Hush is a 28 k health sponge** (~3.5 min in the zone's own
   phone run, longer for me) (W5, M7).
5. **Respawn far from the fight:** dying in the Thicket woke me 169 m
   back in the Hollow with a lit brazier near (W10, M6).
6. **Exploring didn't pay in my run:** few finds off the road
   (W8).
7. **Blank cliff and bank slopes** in the quarry and bog, seen often
   in fights (G2, P1, P3).
8. **Under the hills is thinner than above:** flat dark floors, void
   ceilings, the Toadstool Drop's black shaft (W2, G2, G5).
9. **Mudlurks idle and unhurt in the bog water** beside a swimming
   hero (P4, W4).
10. **Night and mist wash out** at phone size (G3).

## Fix-first

- Nothing in P scored 0–2.
- Broken mechanics to fix first: mudlurks in the bog that neither
  fight nor take damage while the hero swims among them
  (cap/b-bog-05-fight); the respawn choosing the Pondside Brazier over
  a lit Thicket-edge Brazier after a Thicket death (cap/p-62); the
  meadow brazier's last-line camera facing a wall (cap/p-37-ford).

## Verdict

Mossgate Hollow is close to a fun MMO zone at the bar: its waking-land
idea is a real signature, its writing has charm, the hub, quests,
shops and maps work as systems, and the glide is a joy. What holds it
back is the fight: packs that swarm a new hero, a phone camera that
does not frame the foe, a final boss that is a long sponge, and
scripted shots that miss their subject. Off the roads the cliffs and
caves drop to a plainer register than the Hollow. It plays like an
MMO zone and looks like a polished indie one on the surface, at 7.07.

```json
{"zone": "Mossgate Hollow", "side": "cleanroom",
 "sha": "ae09faebbeda30cb0ea820b91f81305dc0e18909",
 "author": "opus",
 "scores": {"G1": 8, "G2": 7, "G3": 7, "G4": 6, "G5": 8, "G6": 7,
  "W1": 7, "W2": 8, "W3": 8, "W4": 8, "W5": 7, "W6": 6, "W7": 7,
  "W8": 6, "W9": 8, "W10": 6, "W11": 8, "W12": 8,
  "M1": 7, "M2": 7, "M3": 8, "M4": 8, "M5": 7, "M6": 7, "M7": 6,
  "M8": 7, "M9": 8, "M10": 7, "M11": 8, "M12": 7,
  "A1": 8, "A2": 6, "A3": 7, "A4": 7, "A5": 6, "A6": 6, "A7": 6,
  "A8": 6,
  "U1": 8, "U2": 8, "U3": 7, "U4": null, "U5": 7, "U6": 7, "U7": 8,
  "U8": 7, "U9": 8, "U10": 7, "U11": 7,
  "P1": 7, "P2": 7, "P3": 6, "P4": 6, "P5": 8, "P6": null, "P7": 7}}
```
