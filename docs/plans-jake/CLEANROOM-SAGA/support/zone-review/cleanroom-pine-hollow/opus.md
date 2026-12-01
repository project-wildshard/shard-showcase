# Pine Hollow, clean room: opus review

> Written by: Claude (opus reviewer, blind)

- **Zone:** Pine Hollow
- **Side:** clean room
- **Repo:** `/Users/raynos/projects/game-demos/pine-hollow-clean-room`
- **SHA:** `3602db843b9a5bd51addbb7f8dad2ca7a76cbd60` (origin/main =
  HEAD, `git status -sb` clean: `## main...origin/main`)
- **Author:** opus
- **Date:** 2026-12-01
- **Scratch:** `tmp/zone-review/pine-hollow-cleanroom-opus/` (below,
  `S/`); play log `S/playlog.md`, captures `S/shots/`, contact sheets
  `S/sheets/`, bot-run captures `S/shots/bot/`
- **Media package:** `docs/media/` in the zone repo (below, `M/`)

## How it was run

| Step                    | Command / note                           | Worked |
|-------------------------|------------------------------------------|--------|
| Scratch copy            | `git archive <sha>` into `S/src`         | yes    |
| node_modules            | per-package symlinks to the repo's own   | yes    |
| Dev server              | `PH_NOHMR=1 PH_PORT=5260 npx vite`       | yes    |
|                         | `--port 5260 --strictPort` from `S/src`  |        |
| Browser                 | `agent-browser --session`                | yes    |
|                         | `zr-pine-hollow-cleanroom-opus`          |        |
| Bot                     | the zone's `scripts/bot.js`, eval'd in   | yes    |
|                         | page, `window.__slot='best'`             |        |

Notes on driving it:

- `agent-browser keydown` sends no `KeyboardEvent.code`, and the game
  keys on `code`, so keys were sent as dispatched `KeyboardEvent`s with
  `code` set. Turning the camera was done by setting the game's own rig
  yaw (the stand-in for a thumb drag); firing by holding the game's own
  fire input (`__ph.dbg.fire`, the same path the zone's bot uses) with
  the aim held on the nearest enemy. Movement, interact, holster,
  weapon slots, reload, shop, board, journal, map and bag were all
  driven through the game's own input or DOM.
- The session was paused 45 min mid-play by the coordinator. The dev
  server died during the pause and the save was lost, so the zone's
  bot was used for about 2 min to walk back to the same point (Hollow
  Lodge, main quest 3, level 4). Hand play then resumed.
- A fresh bot run (`?new`, no god mode) was played at desktop size for
  the band fights: it reached level 13 and main quest 8 of 9 (the
  Taproot Engine) in 16 min before a second coordinator pause closed
  the browser and lost it.
- The Hollow King was then reached with the zone's own debug start:
  `?new&all&lvl=14&skip=mq1_tracks,...,mq8_seed` (all weapons, level
  14, main quests 1-8 marked done). **This is a debug-boosted run.**
  The bot walked the Heartwood to the crown at portrait size; I fought
  the King myself for about 2 min, died, and let the bot finish him.
- Landscape shots were taken with `?new&ui=landscape` at 874×402.
- Server (my own pid) and browser were stopped at the end.

## Score table

Scores in rubric order. `?` = not measured. Full notes follow.

| Id  | Score | One line                                                |
|-----|------:|---------------------------------------------------------|
| G1  | 6     | Sunlit misty pinewood is lovely; painterly, not photo   |
| G2  | 5     | Forest floor dressed; halls, decks, mines plain boxes   |
| G3  | 7     | Low sun shafts, fog, shadows, rain shift: the best part |
| G4  | 4     | Camera boom buries itself in walls, rocks and boughs    |
| G5  | 7     | Forest, Hush, mines, crystal, canopy, heartwood differ  |
| G6  | 5     | Decals, numbers, dissolves, rain; hits lack punch       |
| W1  | 7     | Track to lodge in 85 s, hook, a happening at 2 min      |
| W2  | 7     | 3 realms, 5 sub-zones, 40+ named places, 3 dungeons     |
| W3  | 7     | 9-part main quest with real dialogue, 11 sides          |
| W4  | 7     | 20 types, rare variant each, 10 legends as soft gates   |
| W5  | 6     | 3 story bosses on set-piece arenas; boss hard to read   |
| W6  | 6     | Timed waves, bounties, elite hunts, landing dungeons    |
| W7  | 6     | Lift, cart, canoe, zipline, collectibles; no puzzles    |
| W8  | 5     | 24 lore pickups with motes; no caches or secrets seen   |
| W9  | 6     | Busy first 7 min, then a long dry stretch               |
| W10 | 4     | Snagged in the pond, on boulders, on the lodge roof     |
| W11 | 6     | Timers, waves, cooldowns; fail is a quiet timeout       |
| W12 | 7     | The Heartpine and the stacked realms are its pillars    |
| M1  | 2     | NPCs stand still; no adventurers, no chat               |
| M2  | 7     | Levels 1-15, banded zone cards, ! and ? givers          |
| M3  | 7     | Hollow Lodge: warden, huntmaster, vendor, board         |
| M4  | 6     | Accept, track, turn in, buy, sell all work; no chat     |
| M5  | 6     | Silver, materials to sell, tonics, guns, charms         |
| M6  | 6     | Fight, level, better gun; 15 min ends on a legend kill  |
| M7  | 4     | 3-5 wolves on you; elite kills in 10 s unread           |
| M8  | 4     | Run, sprint, swim; no mount, no climb, snags            |
| M9  | 6     | D35 done (drawn = first person); RMB aim is hold        |
| M10 | 7     | Coverage: 7 music states, ~100 SFX, 5 ambiences         |
| M11 | 4     | No day/night; passing rain; hunts, happenings return    |
| M12 | 5     | Would try the next zone for the forest, not the fights  |
| A1  | 4     | Hooded cloak reads; plain, gear never shows on body     |
| A2  | 4     | Stride, swim, paddle, hang poses; stiff, no slopes      |
| A3  | 5     | Recoil, lever cycle, shell reload, numbers; no hitstop  |
| A4  | 3     | Wolves and men are boxy low-poly; King reads as wood    |
| A5  | 4     | Windup, strafe, lunge telegraphs, dissolve; stiff legs  |
| A6  | 3     | Faceless sphere-head bipeds, told apart by tint         |
| A7  | 2     | Idle pose and turn-to-face only; no talk, no routine    |
| A8  | 4     | No mounts; canoe, cart, zipline, lift rigs are simple   |
| U1  | 7     | Serif title over the live dock; clean two buttons       |
| U2  | 3     | The title card with a bar; nothing to look at           |
| U3  | 6     | Lean, but HP bar and tracker always on                  |
| U4  | ?     | Emulated only (rule); layout notes below                |
| U5  | 5     | Clean, sparse; no action bar, chat or target frame      |
| U6  | 7     | Gold ring, N, enemy dots, givers, quest diamond, water  |
| U7  | 5     | 4 layers, legend, zoom; flat green field, no fog/roads  |
| U8  | 7     | Bag grid, inspect, loadout, charms, arsenal: polished   |
| U9  | 8     | Next step always on screen, waypoint, rich journal      |
| U10 | 4     | Shop quick and clear; chat does not exist               |
| U11 | 4     | Permanent key list on desktop; "E" badge on phone       |
| P1  | 5     | Square plank posts, plain halls; no grids or grey       |
| P2  | 5     | One palette, but toy creatures in a photo-textured wood |
| P3  | 5     | Heartpine orbit holds; boom inside rocks shows backs    |
| P4  | 3     | Respawn on a roof, pinned on boulders, wolves at eave   |
| P5  | 6     | No page errors seen; soft locks by geometry             |
| P6  | ?     | 16.7-18.7 ms headless; 2.4-4.3 M tris, 540-910 calls    |
| P7  | 6     | Fresh bot run to quest 8; debug start to the King; card |

## Criteria in full

### G: Graphics

**G1 Look and feel: 6.** Strength: the first frame after New Journey is
a real "oh": a dirt track under tall pines in low gold sun, god rays and
drifting motes, a signpost and lanterns (`S/shots/04-newgame-4s.png`,
`S/shots/50-desktop-start.png`). The Heartpine from below is a true wow
(`S/sheets/clips-c.jpg`, from `M/clips/round-the-heartpine.mp4`).
Weakness: the brief asked for photoreal, and the trees are flat
painterly cards with cartoon birch marks (`S/shots/42-elite.png`); the
creatures and people are toy-like and drop the style the light sets. It
reads as a pretty indie forest, not a nailed style.

**G2 Detail of the zone: 5.** Strength: the forest floor is dense:
ferns, grass, logs, stumps, lanterns, signposts, docks, cabins with lit
windows, a watermill, a beaver weir, a sawmill (`S/sheets/zone-0.jpg`,
`S/sheets/zone-16.jpg`, `S/sheets/zone-24.jpg`). Weakness: the dwarven
halls are empty brown brick rooms and the elven decks are bare plank
rings (`S/sheets/zone-32.jpg`, `M/golden/the-great-forge.jpg`,
`M/golden/the-market-hall.jpg`); the dock posts are square bark-mapped
boxes (`S/shots/15-after-happening.png`).

**G3 Light and image: 7.** Strength: the low sun through trunks, dawn
mist that burns off, soft shadows and a rain shift that greys the
light all sit things in the world (`S/shots/06-walk-10s.png`,
`M/features/dawn-mist-p.jpg`, `M/features/rain-p.jpg`). Each realm
has its own light: crystal blues, forge brown, heartwood gold-on-black
(`S/sheets/golden.jpg`). Weakness: there is one fixed sun angle and no
time of day; interiors go near black above lantern height (NEXT.md says
so; `M/features/the-glimmerdeep-line.jpg`).

**G4 Composition: 4.** Strength: views down the roads are framed well,
with the track leading the eye to a lit cabin or a waterfall
(`M/zone/alder-watermill.jpg`, `M/zone/mossfall.jpg`). Weakness: in
play the camera boom pulls into whatever is behind the hunter, so
frames fill with a log wall, a boulder or sky (`S/shots/08-walk.png`,
`S/shots/11-to-dock.png`, `S/shots/21-bess.png`,
`S/shots/48-bounty-done.png`); the media captions admit boughs fill
half of many stills. Boss frames hide the boss behind the hunter
(`S/sheets/bosses.jpg`).

**G5 Biomes look distinct: 7.** Strength: the realms read at a glance:
green-gold pinewood, grey misty Greywood, brown brick halls, violet
crystal Glimmerdeep, timber decks in the crowns, the black-and-gold
heartwood (`S/sheets/zone-8.jpg`, `S/sheets/zone-32.jpg`,
`S/sheets/golden.jpg`). Weakness: the forest-floor sub-zones
(Stillwater, Ashridge, the Hush) blur into one another by shape and
colour; Ashridge's crag and the Hush differ mostly by fog.

**G6 Effects: 5.** Strength: bullet holes and arrows stick in wood,
damage numbers, a dissolve on death, glowing motes on pickups, a
waterfall, rain streaks, boss amber cracks
(`S/shots/15-after-happening.png`, `S/sheets/elite-fight.jpg`,
`S/sheets/clips-a.jpg`). Weakness: hits have no flash, spark or
blood-substitute on the body and no hit-stop (none in `src/main.ts` or
`src/fx/fx.ts`); rain barely shows at phone size (the media's own
"Weak:" note); there is no fire.

### W: Good zone, good content, good world

**W1 First five minutes: 7.** Strength: a zone card, a clear track and
a 126 m waypoint; Hollow Lodge at 1:25; Maren's hook ("a forest that's
going wrong", wolves with bark on their backs) at 1:30; a timed wave
happening at the dock at 1:55; level 3 by 4:20 (`S/playlog.md`,
`S/shots/04`-`16`). Weakness: wolves stand 13 m off the opening track
and 25 m from the hub; the talk camera never shows Maren
(`S/shots/09-talk-maren.png`).

**W2 Zone depth: 7.** Strength: three stacked realms, five banded
sub-zones (1-3 to 13-15), 47 named places in the media, three mini
dungeons (Cinder Lookout landing by landing, the deep mine, the
Heartwood) and the Heartpine (`M/zone/README.md`,
`src/game/data/zones.ts`, bot log in `S/playlog.md`). Weakness: I played
band 1-3 by hand and the rest through the bot and media; many interiors
are thin rooms rather than places, so some of the 47 are filler.

**W3 Zone quests: 7.** Strength: a nine-quest main line from the pond
to the Hollow King's crown, each with steps, written dialogue and a
weapon or charm payoff, plus 11 side quests with named givers
(`src/game/data/quests.ts`, `S/shots/25-journal-p.png`). The writing has
a voice ("Poachers with ledgers."). Weakness: steps lean on "go to X,
kill N"; I saw no choice or branch, and dialogue is a text box with no
NPC on screen.

**W4 Zone enemies: 7.** Strength: 20 enemy types across the bands, each
with a named rare variant (Amber-Eyed Wolf seen in play,
`S/shots/12-drawn.png`), 10 legends on the hunting board that work as
soft gates: Old Whitemuzzle killed me at level 4 in about 10 s
(`S/playlog.md`). Weakness: band 1-3 is only wolves, boars and stags;
bands 13-15 (stalkers, a level-15 stag) roam 76-82 m from the starter
lodge.

**W5 Special bosses: 6.** Strength: three story bosses on built arenas
(Garrick Vane on the lookout's top landing, the Taproot Engine, the
Hollow King on the Heartpine crown) plus three level-15 world bosses
and named legends with their own bars and taunts
(`S/shots/bot/013616.png`, `S/sheets/bosses.jpg`). None is met by
accident. The King is a giant bark-skinned elk with green-glowing
antlers and a red arc telegraph on the crown (`S/sheets/king.jpg`).
Weakness: all three are hold-fire damage races against huge pools
(5 200, 16 000, 32 000 hp): I took 2 min to strip the King by half and
died; the bot then needed 5 more deaths, the King healing back less
each time (`S/sheets/king.jpg`, bot section). At point blank he fills
the screen as a brown wall.

**W6 Combat activities: 6.** Strength: eight timed happenings (defend
waves or kill counts), ten hunting-board bounties including elite
hunts, three world bosses and landing-by-landing dungeons
(`src/game/data/quests.ts`, `S/shots/24-huntboard-p.png`,
`S/shots/16-happening-result.png`). Weakness: in play they all reduce
to "stand and shoot the pack"; a defend and a hunt felt the same. No
arena, race or escort variant.

**W7 Non-combat activities: 6.** Strength: real traversal toys: the
Whisper Lift into the crowns, the Glimmerdeep mine cart, the Alder
canoe, the Fire-Line zipline, rope bridges, plus 24 lore pickups in
three sets (`S/sheets/clips-b.jpg`, `S/sheets/clips-c.jpg`,
`M/features/README.md`). Weakness: no puzzles, races or fishing; I did
not ride any by hand (cap 6), and the rides are on-rails watches.

**W8 Exploring pays: 5.** Strength: journal pages, rune-stones and
songleaves glow with motes and add to a lore set in the journal
(`M/features/a-journal-page.jpg`, `S/sheets/panels-p.jpg`). Weakness: no
chests, caches, hidden paths or secret rewards were seen; the lore set
pays text, not gear. Not explored by hand beyond the first sub-zone.

**W9 Density and flow: 6.** Strength: the first seven minutes are
dense: a new notice every 30-60 s and an interaction about every
minute, with a set piece (the dock happening) at 1:55 (table below).
Weakness: from 7:10 to 13:30 there was one new notice (rain) while I
was stuck on the lodge roof and walking back; the second set piece came
at 13:35. It ebbs, but the ebb is dead time, not calm.

**W10 Built well: 4.** Strength: the tracks are signposted and lit,
roads lead to places, and the waypoint is always right
(`S/shots/06-walk-10s.png`). Weakness: walking from the den to the
lodge put me in the pond and pinned me on the dock boulders twice
(`S/shots/17-to-root.png`, `S/shots/48-bounty-done.png`); after death I
respawned on the lodge roof, 3.8 m up, with wolves stuck under the
eaves and no shot (`S/shots/35-lodge-fight.png`,
`S/shots/36-lever-fight.png`).

**W11 Happenings: 6.** Strength: Howl over Stillwater announced itself
("Howling on the pond!"), ran a 150 s clock with three waves and paid
30 silver and a level (`S/shots/11-to-dock.png`,
`S/shots/16-happening-result.png`); eight such events with cooldowns.
Weakness: the fail branch is a quiet timeout (the second Howl just
ended); the signal from afar is a chat-style text line, not smoke or a
horn you can see.

**W12 Pillars and signature: 7.** Strength: the Heartpine rising
through all three realms is a true signature, and the stacked
forest/mines/crowns with lifts between them is the zone's own pillar
(`M/golden/the-heartpine.jpg`, `S/sheets/clips-c.jpg`). Weakness: the
elven city, which should be the "moment", reads as plank decks; the
charm is in the light more than in the places.

### M: Good and fun MMO

**M1 Feels alive: 2.** Strength: happenings fire on their own and the
hunting board refreshes. Weakness: every NPC stands on one spot in one
idle pose and turns to face you (`src/world/actors.ts`); there are no
other adventurers, no chat, no traffic on the roads
(`S/shots/bot/013344.png`).

**M2 Levels and con: 7.** Strength: levels 1-15 from kills and quests;
zone cards and the minimap carry the band ("Levels 1 - 3"); nameplates
carry the level; "!" and "?" givers on the minimap
(`S/shots/04-newgame-4s.png`, `S/shots/48-bounty-done.png`). Weakness:
no con colour by threat (names are white or rare-blue regardless), and
high-band mobs wander near the starter hub.

**M3 Hub: 7.** Strength: Hollow Lodge has the warden (main quest), the
huntmaster and his board, and the quartermaster's shop, all within
10 m (`S/shots/22-shop-p.png`, `S/shots/24-huntboard-p.png`).
Weakness: the NPCs are static mannequins; the hub has no bustle and
wolves walk into it.

**M4 Systems work: 6.** Strength: accept, track, retrack, turn in,
buy, sell, sell-all and abandon all work in play
(`S/shots/22`-`29`, `S/playlog.md`). Weakness: chat does not exist; the
bounty turn-in needs a walk back to the board's NPC.

**M5 Loot and economy: 6.** Strength: silver drops, sellable
materials (pelts, tusks, antlers), tonics, a 720-silver pistol and
120-silver charms to save for (`S/shots/22-shop-p.png`,
`S/shots/23-sell-p.png`, `S/sheets/elite-fight.jpg`). Weakness: drops
are loot lines, not things on the ground; guns are a short ladder
(8 weapons) and charms are small percentages.

**M6 Core loop: 6.** Strength: fight, level (L4 at 6 min), better gun
(revolver, lever), harder fight (the legend); my 15 minutes ended on
killing Old Whitemuzzle and a bounty (`S/sheets/elite-fight.jpg`).
Weakness: the jump from pack to legend is a wall rather than a curve,
and the payoff needs a walk back.

**M7 Combat is fun: 4.** Strength: first-person guns with crosshair,
weak-point multipliers, line telegraphs on lunges and charges, a
damage-direction marker (`src/game/data/enemies.ts`,
`src/ui/hud.ts`). Weakness: the attack-token cap is 2 melee plus 2
ranged (`src/game/ai/tuning.ts`), so 3-5 wolves bit at once; the
legend took me from full to dead in about 10 s with nothing I could
read; a bow at 2 m and a one-shell-at-a-time lever reload are clumsy
in a pack (`S/shots/13-fight-3.png`, `S/playlog.md`). In landscape,
four wolves stacked their plates mid-screen within a minute of the
start (`S/sheets/landscape.jpg`). Bosses are long damage sponges won by
attrition (W5).

**M8 Movement and mounts: 4.** Strength: run about 5.5 m/s, sprint,
jump, swim, crouch, and rides (lift, cart, canoe, zipline). Weakness:
no mount and no climbing; I snagged on dock boulders and in the pond
twice, and slid nowhere (`S/shots/48-bounty-done.png`).

**M9 Camera: 6.** Strength: D35 is met: drawing any weapon goes to
first person with a smooth blend, holstering returns to third person
(`src/game/rig.ts`, `S/shots/12-drawn.png` vs `S/shots/17-to-root.png`).
Weakness: on desktop right-click aim is hold, not toggle
(`src/core/input.ts` mouse handlers); the talk camera frames sky or
wall (camera collision itself scored in G4/P4).

**M10 Audio: 7 (coverage; the sound is `?`).** Strength: a generative
score with seven states (explore, tension, combat, boss, victory,
elven, dwarven), about 100 SFX ids from bow draw to anvil, and an
ambience bed per space (forest, cave, hall, canopy, interior) driven by
rain, wind, water, fire and height (`src/audio/types.ts`,
`src/audio/music.ts`). Weakness: all procedural; nothing heard; music
by place is three realm moods, not per sub-zone.

**M11 World systems and return: 4.** Strength: passing rain showers
and a dawn mist that burns off; repeatable bounties, happenings on
cooldowns, three level-15 world bosses and "legends still roam" after
the ending (`M/features/the-ending.jpg`). Weakness: no day and night
(the sun is fixed, per the media README); no seasons, events or
anything that changes the world itself.

**M12 Verdict: 5.** Strength: the forest, the Heartpine and the rides
would bring me to the next zone. Weakness: the fights, the static town
and the toy creatures would not; the King fight I played was two
minutes of holding fire on a brown wall, then a death, then a bot
grinding him down over five more deaths. Reached with a debug start
(cap 6).

### A: Well animated, well detailed

**A1 Main character model: 4.** Strength: the hooded green cloak with a
bow and quiver reads well against the forest; first-person arms and guns
are decent (`S/shots/04-newgame-4s.png`, `S/shots/36-lever-fight.png`).
Weakness: it is a cone of cloth with no face; gear never shows on the
body (the bow is always on the back).

**A2 Main character motion: 4.** Strength: stride, swim, paddle,
zipline hang and a landing dip exist (`src/game/avatar.ts`,
`S/sheets/clips-b.jpg`). Weakness: under the cloak there is little
motion to see; no foot placement on slopes, no climb, and the hunter
floats over rocks rather than stepping.

**A3 Combat animations: 5.** Strength: recoil kick and roll, lever
cycling, shell-by-shell reload, bow draw, damage numbers, dissolve
deaths (`src/game/arsenal.ts`, `S/sheets/elite-fight.jpg`). Weakness:
no hit-stop, no stagger I could see on wolves; deaths fade rather than
fall.

**A4 Enemy models: 3.** Strength: each type has a distinct silhouette
(wolf, boar, stag, bear, crawler, bat, automaton, owl, treant) and an
amber "hollowed" glow (`S/sheets/combat-a.jpg`,
`S/sheets/combat-b.jpg`). Weakness: up close they are boxes: the wolf's
head is an octagon on a cylinder snout (`S/shots/12-drawn.png`,
`S/sheets/elite-fight.jpg`); the poachers are blocky men with orange
masks; Garrick Vane is a white block man (`S/shots/bot/013847.png`);
the King is a big elk with bark texture and stick legs that reads as
carved wood, as NEXT.md admits (`S/sheets/king.jpg`).

**A5 Enemy animations: 4.** Strength: idle, wander, chase, strafe,
windup, lunge and recover states; line telegraphs; dissolve on death
(`S/st.js` readouts in `S/playlog.md`). Weakness: legs swing stiffly;
I saw no hit reaction; the treant walk is a slow slide
(`S/sheets/clips-a.jpg`).

**A6 NPC models: 3.** Strength: each named NPC has a name and title
plate and a tint (red sawyer, green warden) (`S/shots/bot/013344.png`).
Weakness: they are low-poly bipeds with sphere heads and painted
beards, much the same shape as the poachers you shoot.

**A7 NPC animations: 2.** Strength: they breathe in an idle and turn to
face you within 8 m (`src/world/actors.ts`). Weakness: no talk gesture,
no routine, no reaction to a fight in the hub; dialogue is a text box
over a camera that is not on them.

**A8 Mounts and creatures: 4.** Strength: the canoe, cart, zipline
pulley and lift cage are built and ridden with fitting poses
(`S/sheets/clips-b.jpg`, `S/sheets/clips-c.jpg`). Weakness: there is no
mount; the creatures are the boxy ones of A4.

### U: UI and HUD

**U1 Title screen: 7.** Strength: a serif "Pine Hollow" with a gold
rule and "Something is hollowing out the old wood", painted before any
script, then the live dock fades in behind it; Continue and New
Journey only (`S/shots/01-title-0s.png`, `S/shots/02-title-5s.png`).
Weakness: the world behind it is dark and muddy; Continue shows even on
a fresh profile (a level-1 save is written on load).

**U2 Loading screen: 3.** Strength: it is short (about 5 s) and on
brand. Weakness: it is the title card with a thin bar and "WAKING THE
FOREST", then 1-3 s of black after New Journey
(`S/shots/03-newgame-1s.png`); nothing to look at (OB8 wants detail).

**U3 HUD minimal: 6.** Strength: one tracker, one toast column, a
minimap with three round buttons; zone cards fade; combat buttons only
appear with a weapon drawn (`S/shots/04-newgame-4s.png` vs
`S/shots/12-drawn.png`). Weakness: HP and XP bars are always on, the
tracker grows to two blocks during a happening, and loot lines and
toasts stack three deep at the left (`S/shots/11-to-dock.png`).

**U4 HUD on the phone: `?`** (rule). Notes from emulation at 402×874
and `M/hud/*-l.jpg`: the left stick, tonic and aim button sit in the
left thumb zone; the right thumb has fire (large, about 17 % of the
portrait width), reload, ADS, swap, jump and crouch, seven buttons in a
fight; nothing overlaps; the prompt shows a keyboard "E" badge on the
touch layout (`S/shots/08-walk.png`). Landscape (874×402, my own
shots `S/sheets/landscape.jpg`) moves the minimap and tracker top left,
HP and the weapon bar bottom centre, the stick bottom left, fire and
six smaller buttons bottom right; the waypoint diamond overlaps the
tracker text, and four enemy plates stack in the screen's middle.

**U5 HUD on desktop: 5.** Strength: clean GW2-like layout: bars and a
numbered weapon row bottom centre, minimap and tracker right, boss bar
top (`S/shots/50-desktop-start.png`, `S/shots/bot/013616.png`).
Weakness: not a full MMO HUD: no action or skill bar, no target or
party frame, no chat, no buffs; a key list sits top-left forever.

**U6 Minimap: 7.** Strength: a gold-ringed disc with north, view cone,
red enemy dots, givers, the quest diamond and water tint, with the
place and band under it (`S/shots/11-to-dock.png`). Weakness: no
roads or paths, and dots overlap in a fight.

**U7 Zone map: 5** (single-zone cap 8). Strength: forest, mines,
canopy and heartwood layers, a legend (you, quest, person, merchant,
landmark), zoom and centre (`S/sheets/panels-p.jpg`,
`S/sheets/hud-d1.jpg`). Weakness: a flat green grid with brown dots;
no fog, no roads or terrain, few labels: hard to plan a route.

**U8 Character and inventory: 7.** Strength: a 40-slot bag with item
inspect, a loadout with four quick slots, three charm slots and an
arsenal list with locked "Undiscovered" weapons
(`S/shots/27-bag-p.png`, `S/shots/28-loadout-p.png`). Weakness: no
character sheet beyond health, tonics and charms; stats of guns are
not compared side by side.

**U9 Quest HUD and log: 8.** Strength: the next step is always one
line on screen with a distance diamond in the world; the journal
lists main, hunts and lore sets with steps, giver and rewards and a
track button (`S/shots/25-journal-p.png`, `S/shots/29-journal-hunt.png`,
`M/hud/journal-d.jpg`). Weakness: the waypoint diamond sits mid-screen
and can hide a target (`S/shots/42-elite.png`).

**U10 Chat and shop: 4.** Strength: the shop is fast: one tap buys,
"Sell" and "All" per row, prices coloured when you can't afford them
(`S/shots/22-shop-p.png`, `S/shots/23-sell-p.png`). Weakness: there is
no chat UI at all (no file in `src/` mentions chat), so half the row
is missing.

**U11 Hints once, no dev chrome: 4.** Strength: no FPS or debug
overlay for players. Weakness: the desktop key list is always on
screen (`src/ui/hud.css` `.ph-keys`, `S/shots/50-desktop-start.png`);
the touch prompt shows a keyboard "E"; there is no first-time hint
flow.

### P: Polished, no slop

**P1 No placeholder: 5.** Strength: no grids, stencils or grey boxes;
everything has a texture. Weakness: square posts and box crates at the
dock, plain brick halls, and box-built creatures and people sit on the
edge of stand-in (`S/shots/15-after-happening.png`,
`S/shots/bot/013344.png`).

**P2 No slop: 5.** Strength: one palette and one light language hold
the whole zone. Weakness: photo-textured logs and rocks next to toy
wolves and faceless NPCs is style drift; dark interiors are half done
by NEXT.md's own account.

**P3 Every m² polished: 5.** Strength: the orbit round the Heartpine
holds up all the way round (`S/sheets/clips-c.jpg`). Weakness: the boom
regularly puts the camera inside boulders and walls, showing their
backs (`S/shots/11-to-dock.png`, `S/shots/48-bounty-done.png`).

**P4 Physics: 3.** Strength: enemies are held off the player, arrows
stick, the canoe and cart follow their paths. Weakness: respawned onto
the lodge roof with the pack stuck under the eaves (no LOS either way,
`S/shots/35-lodge-fight.png`); pinned on the dock boulders twice;
camera clips into rock.

**P5 Stability: 6.** Strength: no page errors or crashes across about
45 min of play and a full bot run; save, death and respawn worked.
Weakness: two geometry soft-locks (roof, boulder) needed manual
wriggling; the dev server's save is lost on a reload of a fresh
profile.

**P6 Frame rate: `?`.** Headless at 402×874: 16.7-18.7 ms a frame; at
1440×900: 16.7 ms with 536-914 draw calls and 2.4-4.3 M triangles
(`S/playlog.md`, bot readouts). Under shared load and not a phone, so
`?`; the triangle count is high for an iPhone.

**P7 Sanity check of done: 6.** Strength: all three parts were seen.
A fresh run with no god mode (the zone's bot, teleport travel) went
from level 1 to level 13 and main quest 8 of 9 in 16 min, beating
Garrick Vane on the way, before the browser was closed on me; the
King was then reached with the debug start (`?all&lvl=14&skip=...`)
and beaten. Death and restart work: respawn at Hollow Lodge, and a
boss fight resumes with the boss healed back less each fall. The
"zone complete" card is there: "The Heartpine Wakes", level, tales
finished, legends still roaming, Keep Wandering
(`S/shots/65-ending.png`). The zone's own QA record (NEXT.md) says its
bot plays level 1 to the ending in about 24 min with no god mode.
Weakness: the death respawn put me on the lodge roof; the bot died 3
times to Vane, 3+ to the Engine and 5 to the King, so the run works
by attrition, not by skill.

## Category scores

| Category                         | Score | `?` |
|----------------------------------|------:|----:|
| G Graphics                       | 5.7   | 0   |
| W Zone, content, world           | 6.2   | 0   |
| M Good and fun MMO               | 5.3   | 0   |
| A Animated and detailed          | 3.6   | 0   |
| U UI and HUD                     | 5.6   | 1   |
| P Polished, no slop              | 5.0   | 1   |
| **Overall**                      | 5.2   | 2   |

## W9 timings

Game clock, minutes from New Journey. Session 2 resumed at 4:45
(see "How it was run").

| Time  | Kind        | What                                          |
|-------|-------------|-----------------------------------------------|
| 0:00  | notice      | Stillwater Woods card, South Track            |
| 0:37  | notice      | The Birch Run: bridge over the river          |
| 1:25  | notice      | Hollow Lodge and its NPCs                     |
| 1:30  | interaction | Maren's hook, five lines                      |
| 1:55  | set piece   | Howl over Stillwater: 3 waves, 150 s clock    |
| 2:15  | notice      | Amber-Eyed Wolf, a rare                       |
| 4:20  | payoff      | Happening complete, level 3                   |
| 4:45  | notice      | Tanner's Camp Raid in the tracker             |
| 5:25  | interaction | Maren sends you to Barrow                     |
| 5:45  | interaction | Shop: buy a tonic, sell a draught             |
| 6:05  | interaction | Hunting board: accept Old Whitemuzzle         |
| 6:52  | notice      | Greyjaw Den                                   |
| 7:00  | interaction | Pack and legend; death                        |
| 7:10  | notice      | Rain shower; the Howl fires again at the lodge|
| 7:10  | dead time   | Stuck on the lodge roof, about 3 min          |
| 10:00 | interaction | Off the roof, pack cleared                    |
| 13:35 | set piece   | Old Whitemuzzle killed, legend bar, loot      |
| 14:40 | interaction | Chased at the dock, pinned on a boulder       |

Counts: 8 notices (one per 30-60 s in the first 7 min, then one in
6 min), 8 interactions (about one per 1.9 min), 2 set pieces (1:55 and
13:35).

## Bot run (P7, bands, boss)

Two runs, both with the zone's own bot (`scripts/bot.js`, eval'd in
the page with `window.__slot='best'`; it teleports between steps and
holds fire on the nearest enemy). Game clock in seconds.

**Run 1: fresh, no god mode, desktop 1440×900** (`S/shots/bot/*.png`,
`S/mon2.log`, `S/sheets/bot-a.jpg`, `S/sheets/bot-b.jpg`).

| t     | Lvl | Band  | What                                        |
|-------|----:|-------|---------------------------------------------|
| 70    | 2   | 1-3   | Hunters' Blind, revolver unlocked           |
| 121   | 4   | 4-6   | Barrow Sawmill defend; lever rifle          |
| 171   | 4   | 4-6   | Ashcloak Camp; bot died once                |
| 272   | 5   | 4-6   | Cinder Lookout; Garrick Vane, 5 200 hp      |
| 423   | 6   | 4-6   | Vane down after 2 more deaths               |
| 474   | 7   | 7-9   | Glimmerdeep cart ride                       |
| 524   | 8   | 7-9   | Great Forge defend, crawlers                |
| 595   | 9   | 10-12 | Whisper Lift up into Silverbough            |
| 656   | 10  | 10-12 | Wardpost; Thunderbore                       |
| 716   | 12  | 13-15 | Old Greybark legend; bot died               |
| 777   | 12  | 13-15 | Deep mine galleries, automatons             |
| 837   | 13  | 13-15 | Taproot Engine, 16 000 hp; 3+ deaths        |
| 960   | 13  | 13-15 | Browser closed by coordinator pause         |

Vane healed back less after each fall (5 160, 2 680, 1 720, 800);
the Engine the same (14 248, 5 512, 4 696). Draw calls 313-942,
triangles 0.19-4.37 M, frame 16.7 ms throughout at desktop headless.

**Run 2: debug start to the King, portrait 402×874.** URL
`?new&all&lvl=14&skip=mq1_tracks,mq2_tanner,mq3_barrow,mq4_lookout,`
`mq5_seal,mq6_forge,mq7_silverbough,mq8_seed`: the zone's own test
flags give all eight weapons, level 14 and main quests 1-8 done. This
run is debug-boosted and is said so in P7.

- 0:10 Spawned at South Track with "Bring the heart-seed to the
  Speaker". The bot took it through the Root Hall (step 3, about
  40 s), the Upper Rings (step 6, a fight, HP 256 to 153) and up to
  the Crown of the Heartpine (step 8, level 15) in about 64 s.
- I fought the King myself with the Starstring bow and tonics (aim
  held on him, fire held): about 2 min, 30 914 to 16 616 hp, while he
  closed to 4-8 m and filled the screen. The red arc telegraph and
  damage numbers read; his body did not (`S/sheets/king.jpg`). I died.
- The bot then finished him over about 5 min and 5 more deaths, the
  King healing back less each time (29 738, 26 151, 22 712, 17 373,
  then dead).
- Ending card: "The Hollow King is fallen / The Heartpine Wakes", two
  lines of epilogue, "Level 15 · 9 tales finished · 10 legends still
  roam", Keep Wandering (`S/shots/65-ending.png`). The game then hands
  you back to the world with the next side quest tracked.
- No console errors seen.

## Top five strengths

1. **Light.** Low sun, mist and rain in a tall pinewood make the first
   frame and most road views beautiful (G1, G3).
2. **The Heartpine and the stacked realms.** A true signature, with
   lifts, a cart, a canoe and a zipline joining them (W12, W7).
3. **Quest content and UI.** A nine-part main line with a voice, 11
   sides, 10 bounties, 8 happenings, and a quest HUD and journal that
   always show the next step (W3, U9).
4. **Menus.** Bag, loadout, journal, shop and hunting board are
   polished, readable and quick on a phone (U8, U10 shop half).
5. **A real level curve.** Levels 1-15 with banded sub-zones, rares
   and legends that gate (M2, W4).

## Top ten gaps

Ranked by how much fixing each would raise W and M.

1. **Fair fights (M7, W4, W6).** Cap attackers at 2, telegraph the
   legend's big hits, give the bow a close-range answer. Today a pack
   or a legend just deletes you.
2. **A living hub and road (M1, A7).** NPC routines, a few passing
   hunters, barks in a fight, any chat. The lodge is mannequins.
3. **Camera and geometry snags (W10, P4, G4).** Respawn on the ground,
   collide the boom softly, smooth the dock and pond edges.
4. **Creature and people models (A4, A6, A5).** The boxy wolves and
   faceless men are what you look at in every fight.
5. **Dead time between set pieces (W9, W11).** Visible signals from
   afar (smoke, horns), a real fail branch, more finds on the walk.
6. **Exploration rewards (W8).** Caches, hidden paths and gear, not
   only lore pages.
7. **World systems (M11).** A day and night cycle and events that
   change places.
8. **Desktop HUD (U5, U11).** An action bar, target frame, chat; hide
   the key list after first use.
9. **Movement (M8, A2).** A mount on the roads and some climbing would
   suit a 500 m cube.
10. **Zone map and loading (U7, U2).** Roads, terrain, fog; a loading
    screen worth looking at.

## Fix first

- **P4 3, physics:** death respawns the hunter on the Hollow Lodge
  roof (y 13.5, ground 9.7) where wolves can't be shot; the dock
  boulders and pond edge pin the hunter.
- **Broken mechanic:** attack tokens allow 4 attackers (2 melee, 2
  ranged); the rubric's fair-fight line is 2.
- **Broken mechanic:** the touch prompt shows a keyboard "E".

## Verdict

Pine Hollow is a real zone with a real arc: a sunlit, misty
pinewood that climbs from wolf trails through a dwarven mine and an
elven canopy to the Heartpine crown, with nine main quests, eleven
sides, ten bounties, eight happenings and an ending card that lands.
Its light and its stacked-realm layout are the best things in it, and
the menus are near shipping quality. What holds it at 5 is the part
you spend most time doing: fights are hold-fire damage races against
boxy wolves and block-men, packs and legends kill you before you can
read them, and the three story bosses are sponges won by dying until
they heal back too little. The hub is mannequins, there is no day and
night, the camera buries itself in walls and the respawn can drop you
on a roof. Fix the fights (attacker cap, legible telegraphs, boss
phases instead of hit-point walls) and the respawn, then the creature
models, and this zone moves into the 6s.

```json
{"zone": "Pine Hollow", "side": "cleanroom", "sha": "3602db843b9a5bd51addbb7f8dad2ca7a76cbd60", "author": "opus", "scores": {"G1": 6, "G2": 5, "G3": 7, "G4": 4, "G5": 7, "G6": 5, "W1": 7, "W2": 7, "W3": 7, "W4": 7, "W5": 6, "W6": 6, "W7": 6, "W8": 5, "W9": 6, "W10": 4, "W11": 6, "W12": 7, "M1": 2, "M2": 7, "M3": 7, "M4": 6, "M5": 6, "M6": 6, "M7": 4, "M8": 4, "M9": 6, "M10": 7, "M11": 4, "M12": 5, "A1": 4, "A2": 4, "A3": 5, "A4": 3, "A5": 4, "A6": 3, "A7": 2, "A8": 4, "U1": 7, "U2": 3, "U3": 6, "U4": null, "U5": 5, "U6": 7, "U7": 5, "U8": 7, "U9": 8, "U10": 4, "U11": 4, "P1": 5, "P2": 5, "P3": 5, "P4": 3, "P5": 6, "P6": null, "P7": 6}}
```
