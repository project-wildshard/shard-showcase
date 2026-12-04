# Pine Hollow (round 2): Opus review

> Written by: Claude (Opus 5.5 reviewer, blind)

| Field  | Value                                                         |
|--------|---------------------------------------------------------------|
| Zone   | Pine Hollow, round 2 (after V2): `pine-hollow-r2`             |
| Side   | cleanroom                                                     |
| Repo   | `/Users/raynos/projects/game-demos/pine-hollow-clean-room`    |
| SHA    | `035c546319348579e0e05c5d80d17a75182313fe` (= origin/main)    |
| Author | opus                                                          |
| Date   | 2026-12-04                                                    |

**Launch.**
- `git archive 035c546` went into
  `tmp/zone-review/pine-hollow-r2-cleanroom-opus/src`. Its
  `node_modules` is a folder of per-entry symlinks to the repo's own,
  so Vite's cache stayed in scratch.
- `vite build` followed by `vite preview --port 5380` played fine, but
  the zone's bot imports `/src/...` modules and needs the dev server.
  I switched to
  `PH_NOHMR=1 PH_PORT=5380 npx vite --port 5380 --strictPort`, which
  worked.
- Tests: `node --test --test-concurrency=2 "tests/**/*.test.mjs"`
  passed 349 of 349 in 50 s.
- Browser: one `agent-browser` session,
  `zr-pine-hollow-r2-cleanroom-opus`. Viewports were portrait 402x874,
  landscape 874x402 and desktop 1440x900.
- The server and browser were closed at the end.

**How it was played.**
- **By hand, about 15 minutes of game time** (`?new`, portrait). I did
  the title and settings, the walk to Hollow Lodge, talked to Maren,
  then:
  - the West Reeds wolves;
  - the Wolves at the Reed Turn happening (two waves);
  - the Wounded Carter escort;
  - the board, shop, bag, journal and map;
  - the lodge horse whistle and ride;
  - Tanner's Camp: boars and a rare Ironbristle Boar, then a death and
    respawn;
  - the start of the Tanner's Camp Raid.

  I steered with the `__ph` debug stick (`dbg.my`, yaw), because
  `keydown w` did not move the hunter. Fights used a small aim helper:
  the crosshair on the nearest chest with a wobble, at the weapon's
  own fire rhythm.
- **Landscape and desktop** were checked in the Tanner's Camp Raid and
  in the forest.
- **The full story** used the zone's own `scripts/bot.js` on a fresh
  desktop game, with travel by teleport. It ran L1 to the Hollow King
  and the ending card: 1728 s of bot clock, 0 deaths. I nudged it
  twice (see P5/P7).
- **After the ending, by hand with the aim helper, at L15 in the
  Hush:** Old Greybark (legend, L14) with the Amber Hart (legend, L15)
  pulled into the same fight, and a stalker and treant pack. I died
  once and won the Greybark trophy.
- **Band fights seen:**

  | Band  | Fight                                            | Played by |
  |-------|--------------------------------------------------|-----------|
  | 1-3   | wolves and boars                                 | me        |
  | 4-6   | Ashcloak poachers, Garrick Vane                  | bot       |
  | 7-9   | gate hall crawlers, Glimmer swarm, forge waves   | bot       |
  | 10-12 | Duskmantle legend, the wardpost                  | bot       |
  | 13-15 | gallery automatons, Taproot Engine, Hollow King  | bot       |
  | 13-15 | Greybark, Amber Hart, the Hush pack              | me        |

**Evidence** is under `tmp/zone-review/pine-hollow-r2-cleanroom-opus/`.
`S/` means `shots/`, my own frames 01–84. `B/` means `story/`, which
holds frames `s-1`…`s-37` that my poller shot every 45 s during the
bot run. `w9-log.txt` is the event log of the hand-played 15 minutes.
`docs/media` was shot at 8f0c51c, and no file in it has a commit after
035c546, so none of it is cited.

## Scores

| Id  | Score | In one line                                             |
|-----|------:|---------------------------------------------------------|
| G1  | 6     | moody painterly forest; uneven models break the spell   |
| G2  | 6     | dense hubs and ferns; stretched textures, plain boxes   |
| G3  | 7     | fog, shafts, warm mine light; no day/night              |
| G4  | 6     | canopy views framed; pale slabs and foliage-cam         |
| G5  | 7     | forest, mines, canopy and crown read at a glance        |
| G6  | 6     | rain, embers, telegraphs; King's full-screen green wash |
| W1  | 6     | clear waypoint and hook; title pointer-lock trap        |
| W2  | 8     | 5 bands, 3 realms + heartwood, dense place list         |
| W3  | 7     | 9-quest main arc with reveals and weapon payoffs        |
| W4  | 7     | 19 types, rares, 10 legends; elites overlap             |
| W5  | 6     | 3 bosses + legends with entrances; two at once          |
| W6  | 7     | happenings, waves, contracts, bounties, forge hold      |
| W7  | 6     | horse, lifts, cart, canoe, zip, crafting; lightly tried |
| W8  | 6     | cache rumours, lore, trophies; none found by hand       |
| W9  | 7     | a notice every ~32 s; two 90–105 s dead stretches       |
| W10 | 6     | roads and route line; two step stalls, crowded hub      |
| W11 | 8     | herald with distance + timer, joiners, real fail branch |
| W12 | 7     | stacked realms to the crown; "The Heartpine Wakes"      |
| M1  | 7     | NPC hunters call, assist, run events without you        |
| M2  | 7     | L1→15, band banners, level on every nameplate           |
| M3  | 8     | Hollow Lodge: board, vendor, trophies, talkers          |
| M4  | 7     | accept/track/turn in, buy/sell/buyback, quick replies   |
| M5  | 6     | silver, drops, crafting and weapon work; silver piles   |
| M6  | 7     | fight→level→new weapon each quest; 15 min ends on raid  |
| M7  | 6     | telegraphs, weak points, stagger; packs of 4–6 + legends|
| M8  | 6     | sprint and horse fine; climbing barely tested           |
| M9  | 8     | drawn weapon → first person; right-click toggle default |
| M10 | 8     | coverage: place themes, layered guns, creature voices   |
| M11 | 6     | rain cycles, dailies, collections; no day/night         |
| M12 | 6     | yes, warily: content wins, the models and fights drag   |
| A1  | 6     | hooded green hunter, quiver and pouches; plain face     |
| A2  | ?     | not measured                                            |
| A3  | 5     | recoil, bolt, reload, dissolve; flat-block sights       |
| A4  | 6     | boar, treant, automaton good; plank wings, blob hart    |
| A5  | 6     | windup/attack/recover/stagger with ground telegraphs    |
| A6  | 4     | crude, clone-like humans; elves and dwarves a bit apart |
| A7  | 5     | talk gestures, walking posts; stiff                     |
| A8  | 5     | horse works and rides; blocky model                     |
| U1  | 7     | serif title over the live scene; settings trap pointer  |
| U2  | 6     | live scene, bar, flavour line; little to look at        |
| U3  | 6     | HP only in combat; chat card and toast stacks mid-left  |
| U4  | ?     | per the rubric; layout notes below                      |
| U5  | 4     | desktop is the phone HUD spread out; no MMO furniture   |
| U6  | 7     | parchment minimap: route, enemies, place and band       |
| U7  | 7     | fog, route line, legend, realm tabs, zoom (cap 8)       |
| U8  | 7     | 40-slot bag, loadout and hunter tabs, crafting sheet    |
| U9  | 8     | step + count in the tracker; journal with 7 tabs        |
| U10 | 6     | shop is quick and clean; chat is a big pop-up card      |
| U11 | 6     | no dev chrome; key hints mid-screen in portrait         |
| P1  | 4     | box wagon, red-cube forge block, flat-block sights      |
| P2  | 5     | one palette; detailed boar beside crude NPCs            |
| P3  | 5     | smeared log textures, pale slabs, empty dark galleries  |
| P4  | 6     | nothing floats or jitters seen; thin evidence           |
| P5  | 6     | no crash in ~75 min; title trap, two bot step stalls    |
| P6  | ?     | per the brief; headless numbers below                   |
| P7  | 7     | bot L1→King 0 deaths; death/respawn; ending card        |

### Category and overall

| Category                    | Score | `?` |
|-----------------------------|------:|----:|
| G  Graphics                 | 6.33  | 0   |
| W  Zone, content, world     | 6.75  | 0   |
| M  Good and fun MMO         | 6.83  | 0   |
| A  Animated and detailed    | 5.29  | 1   |
| U  UI and HUD               | 6.40  | 1   |
| P  Polished, no slop        | 5.50  | 1   |
| **Overall**                 | **6.18** | **3** |

## G: Graphics

**G1 Look and feel: 6.**
*Strength:*
- It has a real mood. Under fog, the tall red-barked pines, birches
  and fern floor make a painterly hunting wood with low gold shafts
  (S/74, S/75).
- The serif title over the live scene sets it from the first frame
  (S/02).
- The canopy wardpost, a spiral stair round a trunk, is a picture
  (B/s-25).

*Weakness:*
- The spell breaks when a model comes close. There are flat-block gun
  sights (S/80, S/78), stepped-plank wings on Duskmantle (B/s-19),
  flat neon antlers on the Hollow King (B/s-35) and crude NPCs (S/17).

*Evidence:* S/02, S/74, S/75, B/s-25, B/s-19, B/s-35, S/80.

**G2 Detail of the zone: 6.**
*Strength:*
- The hubs are dressed. The lodge has lanterns and a mossy roof (S/14).
- The Brakkenhold market hall has stalls, crates, braziers and floating
  embers (B/s-12).
- The sawmill has stacked boards and lumber (B/s-1).
- Ferns and grass are dense on the forest floor.

*Weakness:*
- Up close, materials smear: the bark on a fallen log is a stretched,
  blurry texture (B/s-28).
- The forge room's big red block is a plain textured cube (B/s-17).
- The Wounded Carter's "wagon" is a red box (S/47, S/48).

*Evidence:* S/14, B/s-12, B/s-1, B/s-28, B/s-17, S/47.

**G3 Light and image: 7.**
*Strength:*
- Light does the most work here:
  - fog depth and low sun shafts in the forest (S/74);
  - warm torch and brazier pools in the dwarven halls (B/s-6, B/s-12);
  - a pale, cool sky over Silverbough (S/76);
  - sap-gold rings on the Heartpine crown (B/s-35).
- Rain on the bridge scene is convincing (S/39).

*Weakness:*
- The sun is fixed in the morning, so there is no day/night to vary it.
- The deep mine galleries fall into murk, where the hunter sees little
  but nameplates (B/s-30).

*Evidence:* S/74, S/39, B/s-6, B/s-12, B/s-30, S/76.

**G4 Composition: 6.**
*Strength:*
- Set views are framed. These include the bridge onto the wardpost
  (B/s-25), the lookout deck with Garrick Vane under a lantern
  (B/s-3) and the plaza of Silverbough with rope bridges behind it
  (S/76).
- When a trunk blocks the hunter, a dithered hole keeps them visible
  (S/65).

*Weakness:*
- Near geometry, an occluder often renders as a pale, flat,
  washed-out slab across part of the frame (S/34, S/37, S/43, S/44).
- In dense foliage the camera ends up in branches and gives a dark,
  muddy frame (S/29).

*Evidence:* B/s-25, B/s-3, S/76, S/65, S/34, S/37, S/43, S/29.

**G5 Biomes look distinct: 7.**
*Strength:*
- The three stacked realms and the crown read at a glance:
  - green fern forest (S/74);
  - warm stone and amber mines (B/s-6);
  - violet and cyan crystal in Glimmer Drift (B/s-14);
  - a pale elven canopy (S/76, B/s-25);
  - an orange-ringed crown (B/s-35).
- Every band has its own banner and level range (B/s-2).

*Weakness:*
- At ground level, the forest bands blur into one another: Stillwater,
  Ashridge and the Greywood are all fern-and-pine (S/74, S/83).
- Only the realm changes give a hard break.

*Evidence:* S/74, B/s-6, B/s-14, S/76, B/s-35, S/83.

**G6 Effects: 6.**
*Strength:*
- Rain streaks and wet light (S/39, B/s-5).
- Embers over braziers and the forge (B/s-12, B/s-17).
- Damage numbers, a ×2 weak-point pop, and orange ground telegraph
  rings (S/83).
- Kills come apart into light, which fits the "hollowed" fiction.

*Weakness:*
- The Hollow King's attack washes the whole screen flat green (B/s-36).
- The muzzle and impact effects are small next to the oversized view
  model.

*Evidence:* S/39, B/s-5, B/s-12, B/s-17, S/83, B/s-36.

## W: Good zone, good content, good world

**W1 First five minutes: 6.**
*Strength:*
- The way is clear: a start sign, the "Stillwater Woods, Levels 1–3"
  banner, and a waypoint and route line to the lodge (S/10, S/11).
- The lodge is found at 61 s and Maren talks at 87 s.
- The first fight is at 178 s, and it ends with the hook "They came
  apart into light. Not blood. Light." (w9-log 193).

*Weakness:*
- After Title → Settings → close, the pointer stays locked to the
  canvas, so NEW JOURNEY cannot be clicked until Esc. A first-time
  desktop player hits this.
- In the crowded lodge, getting a talk prompt on Maren took fiddling.

*Evidence:* S/02, S/03, S/10, S/11, S/17, w9-log 0–193.

**W2 Zone depth: 8.**
*Strength:*
- Five level bands, across a forest, the Brakkenhold mines, the
  Silverbough canopy and the Heartpine.
- Dozens of named places, each with its own area name and band
  (Barrow Sawmill, Cinder Lookout, Gate Hall, Market Hall, Glimmer
  Drift, Great Forge, Aerie, Leaf Archive, Ward Bridge, Greywood,
  Stope Head, Root Hall, Crown).
- There are 19 regular enemy types, 10 legends and 6 bosses.
- The bot's run crossed all of it (B/s-1 to s-37).

*Weakness:*
- The bot run teleports, so the stretch between places was not felt
  past band 1–3.
- Some places on the main path are a room and a count ("Clear the
  crawlers 0/5", B/s-6).

*Evidence:* B/s-1, s-2, s-6, s-12, s-14, s-17, s-19, s-25, s-30,
s-35; `src/game/data/enemies.ts`, `quests.ts`.

**W3 Zone quests: 7.**
*Strength:*
- A nine-quest main arc (Amber in the Tracks → The Hollow King).
- Each step has a line of reveal: "Root as thick as my arm, running
  north", "Somewhere far below, a bell answers" (B/s-5).
- Every main quest pays out a new weapon (Marshal's Six, Vane's
  Windlass Crossbow, Starstring) and an item (B/s-5, B/s-28).
- There are 11 side quests besides.

*Weakness:*
- The steps lean on "kill N" counts and talk-to.
- I did not play a side quest. The bot ran only the main arc.
- I played MQ1 and half of MQ2 by hand; the rest is the bot's.

*Evidence:* S/41, S/43, B/s-5, B/s-28, w9-log 61–908.

**W4 Zone enemies: 7.**
*Strength:*
- Three to five types per band: wolf, boar and stag; hound, poacher,
  trapper and bear; crawler, bat and automaton; gloomwing, sentinel
  and wisp; stalker, treant and heartwisp.
- Each type has a rare variant; I killed a rare Ironbristle Boar, now
  a lodge trophy.
- Named legends stand as soft gates (Garrick Vane B/s-3, Duskmantle
  B/s-19, Greybark S/83).

*Weakness:*
- The legends roam close enough to stack. The Amber Hart walked into
  my Old Greybark fight, and both bars were up at once (S/83).
- Hush packs of four to six pile on together.

*Evidence:* S/66, S/67, w9-log 908, B/s-3, B/s-17, B/s-19, B/s-30,
S/80, S/83.

**W5 Special bosses: 6.**
*Strength:*
- Garrick Vane waits at the top of the Cinder Lookout with a taunt
  ("Up all those stairs, just to die at the top", B/s-3).
- The Taproot Engine has its own round arena with adds (B/s-32).
- The Hollow King is fought on the crown of the Heartpine with wisps
  and phases (B/s-35, B/s-36).
- Legends get an entrance, a trick ("Old Greybark groans and
  quickens") and a trophy.

*Weakness:*
- The King's model is a stump body with flat neon antlers, short of a
  final-boss set piece.
- The bot fought the three bosses, not me.
- I fought two legends at once by accident (S/83), which this
  criterion rules out.

*Evidence:* B/s-3, B/s-32, B/s-35, B/s-36, S/83, S/84.

**W6 Combat activities: 7.**
*Strength:*
- The fights differ:
  - two-wave road ambushes (S/33–S/39);
  - a three-wave camp raid (S/72, S/73);
  - "hold the forge while it comes up to heat, wave 2 of 3" (B/s-17);
  - the Cart Station Siege (B/s-30);
  - camp clears with NPC assists;
  - board contracts and bounties (S/52, S/53);
  - legend hunts.

*Weakness:*
- The Wounded Carter is a 54 m walk beside a box, with no threat (S/47).
- Most of the remaining variety is "kill N here".

*Evidence:* S/33–S/39, S/47, S/52, S/53, S/72, S/73, B/s-17, B/s-30.

**W7 Non-combat activities: 6.**
*Strength:*
- There is a lot:
  - the lodge horse comes on a whistle (S/62–S/64);
  - lifts, a mine cart, a canoe and a zipline (`rides.ts`), used by the
    bot;
  - herb, resin and ore gathering;
  - crafting and weapon work at benches (B/s-23);
  - puzzles, and 27 lore pieces.

*Weakness:*
- By hand I tried only the horse and the crafting sheet.
- Rides and puzzles were not felt, which caps this.

*Evidence:* S/62–S/64, B/s-23, S/58.

**W8 Exploring pays: 6.**
*Strength:*
- Hints point at secrets: "Something is hidden near here: marked on
  your map" and "Rumour of a hidden cache: written in your journal"
  (w9-log 61, 634, 698).
- The journal tracks lore 0/27, caches 0/24 and trophies 0/35 (S/58).
- Recipes say where they are hidden ("Hidden in a cache inside the
  Heartpine", B/s-23).

*Weakness:*
- I found no cache by hand, so the payoff is unplayed.
- The criterion is capped for that.

*Evidence:* S/58, B/s-23, w9-log.

**W9 Density and flow: 7.**
*Strength:*
- About 29 notices in the first ~930 s, about one every 32 s.
- An interaction every one to two minutes.
- Three set pieces in 15 minutes, a fourth starting at 928 s (table
  below).

*Weakness:*
- Two dead stretches. The walk back to Maren took 105 s, partly my own
  navigation. The ride to Tanner's Camp took 89 s with nothing new.
- The escort adds 73 s of quiet walking.

*Evidence:* w9-log.txt; S/10–S/73.

**W10 Built well: 6.**
*Strength:*
- Roads, signposts and a NAV route line lead everywhere I went by hand
  (S/10, S/59, S/60).
- The test suite checks walkable town paths and road band bleed.

*Weakness:*
- The bot stalled twice on built-world edges:
  - The gate-hall camp never spawns while the hunter stands inside its
    radius. The camp radius is 20 m, but the respawn rule needs 26 m
    from the hunter.
  - At Caelith, the archive crafting bench 1.6 m away takes the E
    prompt, so the talk opens the crafting table instead.
- The packed lodge makes NPC talk fiddly.

*Evidence:* B/s-6 to s-11 (stuck lines), B/s-23, S/16, S/17.

**W11 Happenings: 8.**
*Strength:*
- This is GW2 done right:
  - a herald with distance and countdown ("Horn to the east, 110 m:
    Wolves at the Reed Turn in 30 s, 3 hunters on their way");
  - NPC hunters who answer and join;
  - waves;
  - success and fail outcomes. I saw Howl over Stillwater and The
    Greywood Stirs fail because I ignored or lost them.

*Weakness:*
- The signal is a toast with a distance. I saw no pillar or flare in
  the world to spot from afar.
- One happening (the Carter) has no stakes.

*Evidence:* w9-log 209–332, 437–540, 648–791, 898–928; S/33–S/39,
S/72, S/73.

**W12 Pillars and signature: 7.**
*Strength:*
- The stacked realms are the signature. You go down the Cinder
  Lookout, under Brakkenhold to the Taproot Engine, up the canopy
  wardpost, and finally to the crown of the Heartpine.
- The closing card "The Heartpine Wakes / Sap runs gold again" lands
  it (S/77).
- The writing has charm.

*Weakness:*
- The signature moments are visual set-ups more than mechanics. The
  crown fight is a stand-and-shoot boss.

*Evidence:* B/s-3, s-6, s-25, s-32, s-35, S/77.

## M: Good and fun MMO

**M1 Feels alive: 7.**
*Strength:*
- About 43 named townsfolk walk between posts.
- NPC hunters radio sightings ("Saw Bears round Cinder Scree") and run
  in to assist at camps (S/24).
- Happenings start, and fail, without you.
- The lodge crowd at the board looks like a busy MMO hub (S/49).

*Weakness:*
- The "other adventurers" are simulated lines in a card, not bodies
  you meet in the field.
- The chat fires every 30–90 s regardless and reads as spam.

*Evidence:* S/24, S/33, S/49, w9-log hunterCall/campAssist.

**M2 Levels and bands: 7.**
*Strength:*
- L1 to L15 across five banded zones, with banners ("Ashridge, Levels
  4–6", B/s-2).
- The level is shown on every nameplate ("9 Cave Crawler").
- There is a level-up card (B/s-12) and "Next: …, from Aldo Fenn"
  givers (S/83).

*Weakness:*
- Most of the XP comes from quest turn-ins (+4800 xp for Above the
  Boughs). Kills feel minor.
- I saw no grey or yellow "!" convention by level.

*Evidence:* B/s-2, B/s-12, B/s-28, S/24, S/83.

**M3 A hub: 8.**
*Strength:*
- Hollow Lodge has:
  - a hunting board with contracts and bounties (S/52, S/53);
  - a vendor (S/55);
  - Maren and named NPCs who talk with reply choices;
  - a trophy wall;
  - a horse paddock.
- Second hubs exist: the Market Hall in Brakkenhold (B/s-12) and the
  Silverbough plaza (S/76).

*Weakness:*
- The lodge is crowded enough that talking to a given NPC is fiddly.
- NPCs look alike, so finding "the one" is by nameplate (S/17, S/50).

*Evidence:* S/49–S/56, B/s-12, S/76.

**M4 Quests, chat and shops work: 7.**
*Strength:*
- I accepted, tracked and turned in quests (MQ1 done at 443, MQ2
  steps).
- I bought, sold and bought back at the vendor (S/55, S/56).
- Chat quick replies ("T Thanks", B/s-2).
- Board contracts auto-accept and report "Contract done: claim it at
  the board".

*Weakness:*
- The sell "ALL" sold my tonics with the junk, and I died later without
  them.
- Contract-done toasts repeat three at a time.

*Evidence:* S/52–S/56, B/s-2, w9-log 808–908.

**M5 Loot and economy: 6.**
*Strength:*
- Silver drops and rewards, a vendor, and materials from gathering.
- A crafting sheet makes tonics and draughts, and does "weapon work"
  at 60 silver plus resin and ore (B/s-23).
- Trophies come from rares and legends.

*Weakness:*
- By the late canopy, the bot had piled up 2,144 silver with nothing
  pressing to spend it on (B/s-23).
- Gear is weapons only. Drops did not change my build.

*Evidence:* S/55, S/56, S/57, B/s-23.

**M6 Core loop: 7.**
*Strength:*
- Fight, level and get a new weapon at each main quest, then a harder
  band. The loop is visible.
- My 15-minute session ended on a payoff: a rare boar trophy, a deed,
  and the Tanner's Camp Raid starting.

*Weakness:*
- The weapon unlocks come from quests, not from fighting well.
- Mid-session, the time between payoffs is long when you walk.

*Evidence:* w9-log 443, 908; B/s-5, B/s-28.

**M7 Combat is fun: 6.**
*Strength:*
- There are:
  - ground telegraph rings and arcs (S/66, S/83);
  - weak points that do ×2;
  - stagger, recover and flee states;
  - camp assists from NPC hunters.
- The guns differ: bolt, lever, revolver, bow, crossbow, charge drum.

*Weakness:*
- More than two attackers is normal:
  - a wolf joined the boars at the camp and killed me (w9-log 834);
  - at L15, four stalkers, a treant and two legends engaged at once
    (S/80–S/84), and I died once there.
- There was no off-screen warning that I could see.

*Evidence:* S/24–S/28, S/66–S/70, S/80, S/83, S/84, w9-log 834.

**M8 Movement and mounts: 6.**
*Strength:*
- Sprint pace is fine.
- The horse arrives on a whistle, rides smoothly and shows mounted
  combat buttons (S/62–S/64).
- Rides (lift, cart, canoe, zip) exist for the vertical realms.

*Weakness:*
- I did not test jumping or climbing in any depth.
- Once at L15 the hunter would not move for some seconds while being
  attacked, cause unclear.
- I arrived at Tanner's Camp on foot without seeing a dismount.

*Evidence:* S/62–S/64, S/65.

**M9 Camera controls: 8.**
*Strength:*
- Drawing any ranged weapon goes straight to first person, as D35 asks
  (S/23, S/75).
- Right-click toggles the sights by default, with hold as a setting
  (S/03).
- The talk camera frames the speaker cleanly (B/s-1).
- Over-the-shoulder is an option.

*Weakness:*
- The first-person view model is very large and fills about 40 % of a
  portrait screen (S/24).

*Evidence:* S/03, S/23, S/24, S/75, B/s-1.

**M10 Audio: 8 (coverage; the sound itself is `?`).**
*Strength:*
- `docs/AUDIO.md` and `src/audio/` list:
  - generative calm themes by place (lodge, Stillwater, Ashridge, the
    east, the Hush, the Heartpine, elven and dwarven), plus tension,
    combat, boss and victory cues;
  - weapon shots built from four layers, and their own bolt and reload
    sounds;
  - voices for 14 creature archetypes;
  - wind-up cues timed to the telegraph;
  - impacts by surface;
  - ambience beds per space, with weather layers and positioned loops
    (river, rides, forge).

*Weakness:*
- Everything is synthesised in code, with no samples. Whether it sounds
  rich or thin is Jake's call.
- A `dodge` sound waits for an event that does not exist yet.

*Evidence:* `src/audio/*.ts`, `docs/AUDIO.md` (scratch copy).

**M11 World systems and return: 6.**
*Strength:*
- Rain cycles over the forest (S/39, B/s-5).
- Daily contracts and a streak, and 10 legends that "still roam" after
  the ending.
- Collections: 35 trophies, 27 lore pieces, 24 caches, plus puzzles
  and recipes.
- "Keep Wandering" continues the save (S/77).

*Weakness:*
- There is no day and night; the sun is fixed in the morning.
- The reasons to return are mostly checklists.

*Evidence:* S/39, S/58, S/77, B/s-5.

**M12 Verdict: 6.**
*Strength:*
- The arc from the lodge to the crown is complete and has places worth
  seeing. The happenings make the forest feel busy.

*Weakness:*
- After the boss, the pull to play another zone like it is moderate.
- The fights get crowded and the models undersell the big moments.
- I would play one more, but not eagerly.

*Evidence:* the whole run.

## A: Well animated, well detailed

**A1 Main character model: 6.**
*Strength:*
- A hooded green-cloaked hunter with a quiver, belt pouches, leather
  boots and a bow on the back (B/s-6, B/s-1). It is on style and
  readable from behind.

*Weakness:*
- The face is plain and doll-like (B/s-6).
- Gear does not visibly change as weapons and levels grow; it is the
  same cloak at L15.

*Evidence:* B/s-1, B/s-6, S/65.

**A2 Main character motion: `?`.**
- I did not capture frames that show starts, stops, turns or feet on
  slopes, and the late game is in first person.

*Evidence:* none.

**A3 Combat animations: 5.**
*Strength:*
- The view model recoils, cycles the bolt and plays a reload (B/s-30).
- Enemies stagger, kills dissolve into light, and damage numbers pop
  (B/s-19, B/s-35).

*Weakness:*
- The lever rifle's aimed view is a flat brown block over the target
  (S/80), and the Thunderbore's is a flat black block (S/78).
- The gloved hands are blocky.
- NEXT.md admits the lever problem; it is still in this build.

*Evidence:* S/24, S/78, S/80, B/s-30, B/s-19.

**A4 Enemy models: 6.**
*Strength:*
- Several models are good:
  - the boar is bristly with glowing amber cracks (S/66, S/67);
  - Old Greybark has green-veined bark (S/83);
  - the automatons are riveted and lit green (B/s-32);
  - the crawler is a clear spider shape (B/s-17).
- Silhouettes differ by type.

*Weakness:*
- Duskmantle's wings are stepped planks (B/s-19).
- The Amber Hart's body is a fuzzy blob (S/80).
- The Hollow King is a stump body with flat neon antlers (B/s-35).

*Evidence:* S/66, S/67, S/83, B/s-17, B/s-19, B/s-32, B/s-35, S/80.

**A5 Enemy animations: 6.**
*Strength:*
- The state machine shows: windup, attack, recover (a punish window),
  stagger, flee and return.
- Ground arcs and rings telegraph the attacks (S/66, S/83).
- Legends have tricks (frenzy).

*Weakness:*
- I did not look closely at idle or move cycles.
- The fliers in the bot's frames read as rigid shapes, not wingbeats
  (B/s-19).

*Evidence:* S/66, S/67, S/83, B/s-19.

**A6 NPC models: 4.**
*Strength:*
- Races differ: bearded dwarves in gold (Halvra, B/s-12) and pale
  robed elves (Ilenne, S/76).
- The humans' sawmill outfit is fine at a distance (B/s-1).

*Weakness:*
- Humans are crude, with simple faces and the same body and outfit
  again and again (S/17, S/50).
- At talk distance they look like placeholders next to the dressed
  hubs.

*Evidence:* S/17, S/50, B/s-1, B/s-12, S/76.

**A7 NPC animations: 5.**
*Strength:*
- Talkers gesture with a raised hand (B/s-1, B/s-12, S/76).
- Townsfolk walk between posts.

*Weakness:*
- The gestures are one stiff pose.
- I saw no reaction when a fight passed through the lodge or camps.

*Evidence:* B/s-1, B/s-12, S/76, S/49.

**A8 Mounts and creatures: 5.**
*Strength:*
- The lodge horse comes, carries you and runs smoothly (S/62–S/64).
- The forest creatures (stag, wolf, boar) are recognisable.

*Weakness:*
- The horse is a blocky low-poly model; its head fills the ending card
  (S/77).
- Owls and birds are flat shapes (B/s-25).

*Evidence:* S/62–S/64, S/77, B/s-25.

## U: UI and HUD well designed

**U1 Title screen: 7.**
*Strength:*
- "Pine Hollow / A forest of three realms / Something is hollowing
  out the old wood" in a moody serif, over the live forest (S/02).
- A rich settings sheet: look sensitivity, toggle or hold, aim help,
  fight view, minimap rotation, graphics tier, sound and touch help
  (S/03).

*Weakness:*
- Closing Settings leaves the pointer locked, so NEW JOURNEY is
  unclickable until Esc (S/03 → S/04).

*Evidence:* S/02, S/03, S/04, S/07.

**U2 Loading screen: 6.**
*Strength:*
- The live scene builds behind a progress bar with flavour text
  ("WAKING THE ANIMALS", S/01).

*Weakness:*
- There is little to look at: no map, art or lore page while it loads.

*Evidence:* S/01.

**U3 HUD minimal: 6.**
*Strength:*
- Exploring, the desktop HUD is only:
  - the minimap;
  - the quest tracker;
  - the weapon bar;
  - HP, which appears in combat (B/s-6 against B/s-17).
- The ending and quest cards are clean (B/s-5).

*Weakness:*
- The Hunters' Horn chat card sits mid-left over the play area in
  fights (S/24, S/33, B/s-2).
- Toasts stack three deep on a kill ("Trophy won", "Contract done",
  "Deed done", w9-log 908).
- Quest cards land at the centre during combat.

*Evidence:* S/24, S/33, S/37, B/s-2, B/s-5, B/s-6.

**U4 HUD on the phone: `?`** (per the rubric).
*Notes:*
- Landscape (S/71, S/72) has a right-hand cluster of about 8–9 thumb
  buttons, over the 7-button budget. The level diamond and HP bar
  overlap the waypoint diamond near the top right.
- Portrait shows keyboard hints mid-screen (M, J, I, "Click to fire").
- The first-person view model takes about 40 % of the portrait height
  (S/24).

*Evidence:* S/24, S/71, S/72.

**U5 HUD on desktop: 4.**
*Strength:*
- It is clean and uncluttered (S/74, S/75).

*Weakness:*
- It is the phone HUD on a big screen. There is no skill or action
  bar, no chat window, no party or target frames and no buff row.
- It is far from a GW2 or Black Desert MMO HUD.

*Evidence:* S/74, S/75, B/s-17.

**U6 Minimap: 7.**
*Strength:*
- A round parchment minimap with north, route line, quest diamonds and
  red enemy dots.
- The area name and level band are under it (B/s-2, B/s-17, B/s-30).
- It switches to floor plans underground (B/s-6).

*Weakness:*
- The icons are small, and in the busy hub the dots crowd together.

*Evidence:* B/s-2, B/s-6, B/s-17, B/s-30.

**U7 Zone map: 7 (capped 8).**
*Strength:*
- Fog of war, a route line, a legend and zoom (S/59).
- Realm tabs (forest, mines, canopy, heartwood) solve the stacked
  layers.

*Weakness:*
- Pins do not say which are open and which are done.
- Planning a route across realms still means reading the tabs one by
  one.

*Evidence:* S/59.

**U8 Character and inventory: 7.**
*Strength:*
- A 40-slot bag with loadout and hunter tabs (S/57).
- The crafting sheet is clear: owned against needed, and locked
  recipes say where they are (B/s-23).

*Weakness:*
- There are few stats to read and almost no gear beyond weapons, so
  the hunter tab has little to show.

*Evidence:* S/57, B/s-23.

**U9 Quest HUD and log: 8.**
*Strength:*
- The tracker always shows the step and its count: "Clear the first
  landing 1/4" (B/s-2), "Wave 2 of 3 · 5 left" (B/s-17), "Break the
  swarm 5/8" (B/s-14).
- The journal has tabs for the main story, hunts, lore, caches,
  puzzles, recipes and trophies (S/58).

*Weakness:*
- Some step texts run to two lines on the right edge.
- The post-ending "Next: …" line is easy to miss.

*Evidence:* B/s-2, B/s-14, B/s-17, S/58, S/83.

**U10 Chat and shop UI: 6.**
*Strength:*
- The shop is polished, with buy, sell and buyback tabs and clear
  prices (S/55, S/56).

*Weakness:*
- Chat is not "an icon and a badge". It is a card that pops into the
  play area every 30–90 s.
- The sell "ALL" includes consumables with no warning.

*Evidence:* S/24, S/33, S/55, S/56, B/s-2.

**U11 Hints once, no dev chrome: 6.**
*Strength:*
- No debug overlays reach the player.
- Hints are written in the world's voice ("Something is hidden near
  here").

*Weakness:*
- Keyboard hints sit mid-screen in the portrait layout, where they
  make no sense on a phone (S/10–S/12).
- I could not confirm they show once only.

*Evidence:* S/10, S/11, S/12.

## P: Polished and detailed, no slop

**P1 No placeholder: 4.**
*Strength:*
- The forest, the lodge and the canopy are built from finished-looking
  pieces.

*Weakness:*
- These are stand-ins:
  - the Wounded Carter's wagon is a plain red box with a lantern stick,
    and has no wheels, horse or carter (S/47, S/48);
  - the forge room has a big plain red cube (B/s-17);
  - two guns' aimed views are flat blocks (S/78, S/80).

*Evidence:* S/47, S/48, B/s-17, S/78, S/80.

**P2 No slop: 5.**
*Strength:*
- One palette and one painterly direction hold across the realms.

*Weakness:*
- The quality swings within a frame. A detailed boar stands beside a
  crude human NPC. Plank-stepped wings sit under a lovely canopy.
  Neon antlers crown a gold-lit arena.

*Evidence:* S/17, S/66, B/s-19, B/s-25, B/s-35.

**P3 Every m² polished: 5.**
*Strength:*
- The hubs and the hero views hold up (S/14, B/s-12, B/s-25).

*Weakness:*
- There are:
  - a stretched, smeared texture on a fallen log (B/s-28);
  - pale flat slabs across near geometry (S/34, S/37, S/43, S/44);
  - mine galleries that are dark voids with lights (B/s-30).

*Evidence:* B/s-28, S/34, S/37, S/43, B/s-30.

**P4 Physics works: 6.**
*Strength:*
- In about 75 minutes I saw nothing jitter, float or fall through.
- Mounting, rides and the dithered occluders behaved (S/62–S/65).

*Weakness:*
- The evidence is thin. I made no collision tests.
- One unexplained moment at L15 when the hunter would not move.

*Evidence:* S/62–S/65; the run.

**P5 Stability: 6.**
*Strength:*
- There were no errors or crashes across the hand session, the
  1728 s bot run and the post-game fights.
- 349 tests pass.

*Weakness:*
- The title pointer-lock trap.
- The bot stalled twice, and I had to nudge it:
  - **Gate hall.** The camp has a 20 m radius but spawns at least
    26 m from the hunter. A teleport into the centre left
    "Clear the crawlers 0/5" with nothing to kill for over 4 minutes.
    I moved the hunter out and back.
  - **Caelith.** The archive bench took the E prompt. I stepped to his
    other side.
- A player can step around both, but both are traps.

*Evidence:* B/s-6 to s-11, B/s-23, S/03.

**P6 Frame rate: `?`** (per the brief).
*Notes:*
- Measured headless, desktop 1440x900, under shared load, late game in
  the Greywood: 26 fps, worst frame 57 ms in 120.
- 345 draw calls, 1.23 M triangles, 2,317 geometries, 549 textures and
  about 909 MB JS heap.
- NEXT.md admits the lodge is at 677 calls.

**P7 Sanity check of done: 7.**
*Strength:*
- **Fresh run to the boss:** the zone's own bot, with teleport travel,
  went from a new game at L1 to the Hollow King and "The Heartpine
  Wakes" card at L15, with 0 deaths and 1728 s of bot clock (B/s-1 to
  s-37). This is a run boosted by the zone's own tool.
- **Death and restart:** a wolf killed me at Tanner's Camp, and I
  respawned at the camp 4 s later. A stalker killed me in the Hush,
  and I respawned at the Whisper Lift.
- **Zone complete:** the ending card lists the level, the tales done
  and the legends left (S/77).

*Weakness:*
- The run needed two hand nudges (P5).
- It was teleport travel, not a walked, human-paced run. NEXT.md
  admits none exists.

*Evidence:* B/s-1–s-37, S/77, w9-log 834–838.

## W9 timings

The game clock is the sum of the frame times, capped at 50 ms each, so
tool pauses are left out. My own slow steering still counts.

| Window   | Notices | Long gap | Interactions          | Set piece            |
|----------|--------:|---------:|-----------------------|----------------------|
| 0–180    | 9       | 40 s     | talk 87, fight 178    | none                 |
| 180–360  | 5       | 93 s*    | fight, root, waves    | Reed Turn 239–332    |
| 360–540  | 4       | 105 s    | turn-in 443, escort   | Wounded Carter 467   |
| 540–720  | 4       | 76 s     | horse, board, shop    | Howl herald 648      |
| 720–930  | 7       | 64 s*    | ride, camp, death     | Tanner's Raid 928    |
| **Total**| **29**  |          | about 1 per 1–2 min   | 4 in 15.5 min        |

\* Spent fighting, not idle.

The notices were:
- discoveries at 44, 49, 61, 127, 135, 141, 778 and 783;
- NPCs and a reveal at 87, 193 and 221;
- heralds at 209, 437, 648 and 898;
- happening starts at 239, 467, 689 and 928;
- assists at 183 and 804;
- the horse at 558;
- the death at 834;
- the rare boar at 908.

Hunter chat calls and loot or contract toasts are left out, per the
rubric.

## Top five strengths

1. **A complete stacked zone.** The forest, the Brakkenhold mines, the
   Silverbough canopy and the Heartpine crown each read at a glance.
   One L1–15 arc ties them together and ends on a real "zone
   complete" card.
2. **Happenings at GW2's level.** Heralds carry a distance and a
   countdown, NPC hunters answer and join, waves come, and the fail
   branches are real.
3. **A real MMO hub.** Hollow Lodge has the board, contracts and
   bounties, a vendor with buyback, a trophy wall, crafting and weapon
   work, plus second hubs in the mines and the canopy.
4. **Quest and map UI.** The tracker always shows the step and its
   count. The journal has seven tabs. The zone map has fog, a route
   line and realm tabs.
5. **Mood and audio coverage.** Fog, light shafts, rain and warm mine
   light sit under a generative score by place, with layered guns and
   creature voices.

## Top ten gaps (by how much fixing each raises W and M)

1. **Crowded fights.** Hush packs of four to six, and legends that
   wander into one another (Amber Hart plus Greybark), break the
   "at most two attackers" rule and caused both of my deaths. Fixing
   this raises M7, W5 and M12.
2. **The first-person guns.** Flat-block aimed views on the lever
   rifle and the Thunderbore, blocky gloves, and a view model that
   fills 40 % of a portrait screen. Fixing these raises M7, A3 and P1.
3. **Chat and toast noise in the play area.** The Hunters' Horn card
   pops every 30–90 s, and kill toasts stack three deep. Fixing this
   raises U3, U10 and M1.
4. **Weak set pieces.** The Wounded Carter is a red box on a 54 m safe
   walk; it needs a cart, a horse, a carter and an ambush. This raises
   W6, W9 and P1.
5. **Boss and legend models.** The King's neon antlers and stump body,
   Duskmantle's plank wings and the Hart's blob body undersell the
   biggest moments. Fixing them raises W5, W12 and A4.
6. **Crude, cloned human NPCs.** Fixing them raises A6, M1 and M3.
7. **Interaction traps.** These need fixing (W10, P5, W1):
   - the title pointer lock after Settings;
   - the archive bench taking the E prompt from Caelith;
   - the gate-hall camp needing the hunter 26 m away;
   - fiddly talk prompts in the packed lodge.
8. **No day and night,** and returns that are mostly checklists. This
   raises M11.
9. **Rendering artefacts.** These need fixing (G4, P3):
   - pale flat slabs across near geometry;
   - the camera in foliage;
   - smeared textures up close;
   - murky deep galleries.
10. **The desktop HUD.** It needs MMO furniture: an action bar, a chat
    window and target frames. This raises U5.

## Fix first

No P criterion scored 0–2. The broken mechanics to fix first:

- **Title:** after Settings → close, the pointer stays locked and NEW
  JOURNEY cannot be clicked until Esc.
- **Caelith and the archive bench:** the bench (reach 2.6 m, 1.6 m
  from the hunter's talk spot) takes the E prompt. "Tell Caelith what
  the moonwell showed" opens the crafting table instead, so the bot
  looped.
- **Gate-hall camp:** the camp radius is 20 m, but nothing spawns
  within 26 m of the hunter. A hunter standing at the centre gets
  "Clear the crawlers 0/5" with no crawlers.
- **The Wounded Carter wagon** is a placeholder box (P1).
- **The aimed views of the lever rifle and the Thunderbore** are flat
  blocks (P1, A3).
- **Sell "ALL"** sells tonics along with the junk.

## Verdict

Pine Hollow round 2 is a whole MMO zone, not a demo. It has five bands
across three stacked realms, a nine-quest arc to a boss on the crown,
GW2-style happenings with real fail branches, a busy lodge hub with a
board, a shop and crafting, and an ending card. The zone's own bot
finishes it from level 1 with no deaths. What stops it at the bar is
finish, not content. The guns look like blocks when aimed, NPCs and
several legends are crude, a set piece uses a box for a wagon, and the
chat card and toasts crowd the screen. The late fights pile four to
eight enemies, two legends among them, onto one hunter. Fix the fights,
the view models and the HUD noise, and this zone moves from a decent 6
to a solid 7.

```json
{"zone": "pine-hollow-r2", "side": "cleanroom", "sha": "035c546319348579e0e05c5d80d17a75182313fe",
 "author": "opus",
 "scores": {"G1": 6, "G2": 6, "G3": 7, "G4": 6, "G5": 7, "G6": 6,
  "W1": 6, "W2": 8, "W3": 7, "W4": 7, "W5": 6, "W6": 7, "W7": 6, "W8": 6,
  "W9": 7, "W10": 6, "W11": 8, "W12": 7,
  "M1": 7, "M2": 7, "M3": 8, "M4": 7, "M5": 6, "M6": 7, "M7": 6, "M8": 6,
  "M9": 8, "M10": 8, "M11": 6, "M12": 6,
  "A1": 6, "A2": null, "A3": 5, "A4": 6, "A5": 6, "A6": 4, "A7": 5, "A8": 5,
  "U1": 7, "U2": 6, "U3": 6, "U4": null, "U5": 4, "U6": 7, "U7": 7, "U8": 7,
  "U9": 8, "U10": 6, "U11": 6,
  "P1": 4, "P2": 5, "P3": 5, "P4": 6, "P5": 6, "P6": null, "P7": 7}}
```
