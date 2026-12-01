# Zone review: Nine Dragon Stack (Wildshard), opus draft

> Written by: Claude (opus reviewer lane)

- **Zone:** Nine Dragon Stack (`nine-dragon-stack`)
- **Side:** wildshard
- **Repo:** `/Users/raynos/projects/games/wildshard/shard-nine-dragon`
- **SHA reviewed:** `ef30ac6350f26b744fd8af7fad6373dab1178e38`
  (`origin/main` after `git fetch`). The local checkout sat at
  `7b9185e`, behind 3, with an untracked `public/`; it was not touched.
- **Author:** opus
- **Date:** 2026-12-01
- **Evidence folder:** `tmp/zone-review/nine-dragon-wildshard-opus/cap/`
  (written `cap/` below; 109 frames).

## Launch commands and whether they worked

1. `git archive ef30ac6 | tar -x -C tmp/zone-review/nine-dragon-wildshard-opus/src`,
   with `node_modules` linked to the repo's own. Worked.
2. `wildshard dev src 5320` from the scratch copy. It built and served
   `http://127.0.0.1:5320/?skipintro`, and the page loaded (60 rAF/s).
   **The player was frozen** on two loads: the motion tick stayed at 4,
   W, Space and real CDP key presses moved nothing, and the crowd
   stood still (`cap/d-01-spawn.png`, `cap/d-05-walk.png`). "Exit to
   title" on the dev loading screen went to a 404. Scored under P5.
3. So the zone was played on **staging** (`staging.wildshard.io`, then
   Zone select, then Nine Dragon Stack, engine v0.1.111). Staging
   carries shard revision 13, v0.0.12, built from `ddf7160`. Between
   `ddf7160` and the reviewed SHA, the shipped source changed by one
   comment in `src/generators/floorBoxes.ts`, plus Blender targets and
   a clip-check script, which are tooling. The content is the same.
4. Browser: `agent-browser --session zr-nine-dragon-wildshard-opus`
   (`--webgpu`). Input went through Playwright's
   `connectOverCDP` on that same session's browser, because
   `agent-browser keydown` sends no key code.
5. Something outside this lane killed the session browser and the dev
   server four times (exit 144). Each time the lane re-entered staging
   from Zone select; the game clock resets on entry.
6. Viewports: desktop 1440×900, phone portrait 402×874 and phone
   landscape 874×402 (iPhone 16 Pro emulation with `?touch=1`).

The zone is what its own README says it is: *"A prototype fragment:
the square, the Well's rim and the stair-street"*, with *"species,
encounters: none: no creatures yet"*. It has no quests, NPCs who talk,
levels, loot, enemies or boss. Every W and M row is scored on that.

## Score table

| Id  | Score | Evidence (in `cap/`)                                  |
|-----|------:|-------------------------------------------------------|
| G1  |     5 | s-06, s-07, diag-hide-g0, p-12                        |
| G2  |     6 | s-18, s-26, s-38, s-19, s-31                          |
| G3  |     6 | s-06, s-26, s-58, s-33                                |
| G4  |     5 | s-18, s-60, s-32, s-54, s-55, s-71                    |
| G5  |     4 | s-26, s-32, s-60, s-73                                |
| G6  |     5 | s-07, s-20, s-41, s-66                                |
| W1  |     3 | s-06, s-17, play log 0:00–1:00                        |
| W2  |     2 | s-11, s-31, s-73                                      |
| W3  |     0 | s-17, src/data/ledger.json                            |
| W4  |     0 | state() creatures [], README species none             |
| W5  |     0 | play log; no boss in source or world                  |
| W6  |     0 | play log; practice course not reachable               |
| W7  |     3 | s-41, s-45, s-66, s-71, s-22                          |
| W8  |     1 | play log; ledger.json                                 |
| W9  |     2 | W9 table below                                        |
| W10 |     3 | s-31, s-56, s-58, s-81, s-82                          |
| W11 |     0 | play log                                              |
| W12 |     4 | s-60, s-73, s-66                                      |
| M1  |     5 | s-07, s-76, l-05, s-81                                |
| M2  |     0 | s-12, state() level []                                |
| M3  |     0 | s-26 (E does nothing), play log                       |
| M4  |     2 | p-14, p-15, s-17                                      |
| M5  |     0 | s-13                                                  |
| M6  |     0 | play log                                              |
| M7  |     0 | s-76, s-77                                            |
| M8  |     4 | play log speeds, s-59, s-71                           |
| M9  |     2 | s-07, s-09, s-76                                      |
| M10 |     5 | build log audio list, Settings > Sound                |
| M11 |     1 | play log                                              |
| M12 |     2 | whole play                                            |
| A1  |     1 | s-07, s-77, l-05, diag-hide-g0                        |
| A2  |     ? | first person only, no body seen                       |
| A3  |     1 | s-75, s-76, s-77                                      |
| A4  |     0 | no enemies                                            |
| A5  |     0 | no enemies                                            |
| A6  |     5 | s-07, s-19, s-28, s-81, s-82                          |
| A7  |     4 | s-07, s-26, s-81                                      |
| A8  |     1 | s-71                                                  |
| U1  |     4 | s-01-title, s-04-zonecard, dev 404 note               |
| U2  |     3 | s-05-loading, p-01-title                              |
| U3  |     5 | s-07, s-44, s-45, p-12                                |
| U4  |     ? | p-12, p-14, l-05 (layout notes below)                 |
| U5  |     2 | s-07, s-81                                            |
| U6  |     4 | s-07, s-28, p-12                                      |
| U7  |     3 | s-10-map, s-11-map2x                                  |
| U8  |     3 | s-12-gear, s-13-pack                                  |
| U9  |     0 | s-17-journal                                          |
| U10 |     3 | p-14, p-15, s-07                                      |
| U11 |     3 | s-06, p-01-title, p-12                                |
| P1  |     2 | s-07, diag-hide-g0, s-22, s-31, s-71                  |
| P2  |     3 | s-12-gear, s-58, s-31, s-19                           |
| P3  |     3 | s-54, s-55, s-71, s-31                                |
| P4  |     4 | s-58, s-59, s-73, s-81                                |
| P5  |     3 | d-05, dev note, s-41, s-66, l-03                      |
| P6  |     ? | perf overlay readings below                           |
| P7  |     0 | play log                                              |

## Criteria, with strength and weakness

### G: Graphics

**G1 Look and feel: 5.** *Strength:* the Jiehua Neon style is its own
and lands from range: ink outlines, wet granite with neon streaked
across it, umbrellas in the rain, a cinnabar gate, landscape-scroll
banners strung over a 500 m canyon of flats. With the viewmodel hidden
the spawn frame is a real wow (`diag-hide-g0.png`). *Weakness:* a huge
flat grey untextured slab, the Neon Jian viewmodel drawn at the wrong
scale (it sweeps down-left on a swing, `s-77`), covers 30–45 % of the
top of every frame on desktop, portrait and landscape. The first frame
a player sees is half grey (`s-07`, `p-12`, `l-05`).

**G2 Detail: 6.** *Strength:* at range the density is high: facades
with lit windows, laundry, AC units, signs in calligraphy, lantern
strings, noodle and mahjong stalls, steam (`s-18`, `s-26`, `s-38`).
*Weakness:* up close it thins out. There are flat single-colour
planes (orange and salmon walls), low-poly cube plants, blotchy wall
textures, a black void doorway at the stair top, and faceted stone
lions and finials (`s-19`, `s-31`, `s-33`).

**G3 Light and image: 6.** *Strength:* neon reflections on the wet
stone and the fog layering down the Well give real depth. The warm
windows against cool rain read well, and the grade is consistent
(`s-06`, `s-26`). *Weakness:* the screen-space reflections break into
blocky black stair-steps on the floor (`s-58`, `s-33`). The sky at the
zone's edges is a flat pale wash, and the grounding contact shadows
are weak close up.

**G4 Composition: 5.** *Strength:* the authored views are framed:
spawn down the balustrade to the gate, the lantern street through the
gate, the Well from the south rim, and the stair top looking back
(`s-18`, `s-60`, `s-32`). *Weakness:* the edges fall apart. South and
west you see an empty pale sky with other grid tiles floating in it,
and flat salmon and purple walls (`s-54`, `s-55`, `s-71`). The portal
drops you on a bare grey road (`s-22`).

**G5 Biomes distinct: 4.** *Strength:* the square and market, the
stair-street and the Well each read at a glance by depth and density
(`s-26`, `s-32`, `s-60`). *Weakness:* it is one place, a neon
tenement city in rain, everywhere. There is no change of light, colour
or mood between areas, and the upper stair-street just goes duller.

**G6 Effects: 5.** *Strength:* rain, steam over the stalls, the
swirling portal ring and the glowing grapple line all fit the style
(`s-07`, `s-20`, `s-41`, `s-66`). *Weakness:* there is no combat, so
no hit, spell or death effects exist, and there is no fire or water.
The weather is a constant downpour with no variation.

### W: Good zone, good content, good world

**W1 First five minutes: 3.** *Strength:* the hook is the vista: you
spawn on a rain-soaked rail above a vertical city with a crowd
streaming toward a lit gate (`s-06`). *Weakness:* the way is not clear.
There is no objective, prompt, giver or tracker, and the only hint is
"Press B to talk with players" (`s-06`). The journal key does nothing
(`s-17`).

**W2 Zone depth: 2.** *Strength:* there are six named places in source,
and the square, night market, stair-street, rim walk and a south
arcade are walkable (`s-11`). *Weakness:* the walkable part is a small
cross. The stair-street ends at a black door (`s-31`), and the Well
galleries and Crossings can only be reached by a grapple that never
connected (`s-73`). There is no level range.

**W3 Zone quests: 0.** *Strength:* none. *Weakness:* no main quest and
no side quest. The ledger holds only two achievements, for the portal
ride and a grapple crossing (`src/data/ledger.json`). J opens nothing
(`s-17`).

**W4 Zone enemies: 0.** *Strength:* none. *Weakness:* `state()` lists
no creatures, and the README says "species, encounters: none". There
are no bands, rares or elites.

**W5 Special bosses: 0.** *Strength:* none. *Weakness:* there is no
final boss and no named elite.

**W6 Combat activities: 0.** *Strength:* none. *Weakness:* there are no
arenas, waves, contracts or hunts. The "Grapple playground" practice
course in `data/practiceCard.json` was not offered anywhere in play.

**W7 Non-combat activities: 3.** *Strength:* there are real toys: the
Fei Zhua grapple (lock with Z, fire with Space), the hoverboard (H)
and the portal ring, plus the vistas (`s-41`, `s-71`, `s-22`).
*Weakness:* the grapple, the zone's signature verb, fired and reported
"GRAPPLE MISSED · REELING" seven times out of seven, from the square,
the rim and across open air (`s-45`, `s-66`). The hoverboard just runs
into the boundary walls. There are no races or puzzles.

**W8 Exploring pays: 1.** *Strength:* climbing the stair-street and
jumping the balustrade onto the rim walk reward you with views
(`s-32`, `s-60`). *Weakness:* there are no secrets, caches or finds.
The "Lantern Square" achievement for the portal ride showed no toast
on either ride.

**W9 Density and flow: 2.** *Strength:* in the first four minutes a new
thing comes into view about every 30 s, inside the band. *Weakness:*
after about minute four the zone has nothing new. Interactions are
sparse and mostly fail, and there is no set piece at all (table below).

**W10 Built well: 3.** *Strength:* the square's paths read, and the
stair-street climbs cleanly (`s-28`, `s-32`). *Weakness:* the crowd
blocks you like a wall (`s-81`, `s-82`), and stale player avatars
stand on the spawn and block it (`l-05`). An invisible wall runs along
the square's balustrade, and the rim walk is reached only by jumping
it (`s-58`, `s-59`). The stair-street dead-ends (`s-31`).

**W11 Happenings: 0.** *Strength:* none. *Weakness:* there is no
timer, no fail branch and no event signalled from afar. The rain never
changes.

**W12 Pillars and signature moment: 4.** *Strength:* the pillars are
clear in the build: a vertical neon city, the Well and the grapple. The
Well from the south rim is a genuine signature view (`s-60`, `s-73`).
*Weakness:* the signature moment, a grapple crossing over the Well,
did not happen in play (`s-66`). Without it the zone is a diorama.

### M: Good and fun MMO

**M1 Feels alive: 5.** *Strength:* a large crowd with umbrellas walks
routes through the square and up the stairs. Diners sit at mahjong
tables, a cook stands in the noodle stall, and other players with
nameplates share the zone (`s-07`, `s-76`, `l-05`). *Weakness:* nobody
reacts to you or talks to you, and the crowd is a moving obstacle
(`s-81`). There are no events, and some "players" were stale copies of
this lane's own earlier sessions.

**M2 Levels and bands: 0.** *Strength:* none. *Weakness:* `state()`
has `level: []`. There are no kills, bands, con colours or "!" givers.

**M3 A hub: 0.** *Strength:* the market looks like a hub (`s-26`).
*Weakness:* it is scenery. Nobody can be talked to (E does nothing),
and there are no givers, vendors or contract board.

**M4 Quests, chat and shops as systems: 2.** *Strength:* chat works: it
opens from an icon, and a sent line shows as `Reviewer#6520: hello
from the rail` (`p-14`, `p-15`). *Weakness:* there are no quests to
accept, track or turn in, and no shop to buy or sell in.

**M5 Loot and economy: 0.** *Strength:* none. *Weakness:* the pack is
"0 / 12" with nothing to fill it (`s-13`). There is no currency, sink
or upgrade.

**M6 Core loop: 0.** *Strength:* none. *Weakness:* there is no fight,
reward or growth. A 15-minute session ends where it began.

**M7 Combat is fun: 0.** *Strength:* the jian swings (`s-77`).
*Weakness:* there is nothing to fight, so there is no fairness,
telegraph or variety to judge.

**M8 Movement and mounts: 4.** *Strength:* walking is about 4 m/s and
sprinting about 7 m/s (timed from positions). The jump clears the
balustrade (`s-59`). The hoverboard mounts at once and moves
(`s-71`). *Weakness:* the grapple never pulled the player. The crowd
slows or stops you, and there is no climbing.

**M9 Camera controls: 2.** *Strength:* mouse look is smooth and the
crosshair is clean. *Weakness:* the camera is first person only. D35's
third-person camera is missing, so there is no swap to judge, and a
grey slab sits in the view (`s-07`, `s-09`).

**M10 Audio: 5** (coverage only; the sound itself is `?` until Jake
listens). *Strength:* the build ships calm and tension music for the
market and the Well, and fight music too. It has three stings (chunk,
death, pickup), ambience beds for the market and the Well, a lantern
hum and a one-shot bank (`dev.log` audio lines). *Weakness:* the fight
music has no fights to play over, and there is no SFX for the crowd,
rain or grapple to list. Settings credits the music and SFX to
generators (MiniMax, MOSS, Stable Audio).

**M11 World systems and return: 1.** *Strength:* constant rain sets
the mood. *Weakness:* there is no day and night, no change in weather,
and nothing to come back for besides two achievements that did not
fire.

**M12 Verdict: 2.** *Strength:* the city makes you want to see what
they do with it next. *Weakness:* there is no boss to finish and no
loop to keep you. After ten minutes there was nothing left to do, so
there is no pull toward another zone.

### A: Well animated, well detailed

**A1 Main character model: 1.** *Strength:* the hand rig exists in the
camera (sleeve, cuff and gloves, hidden). *Weakness:* in first person
the player's own model is a giant flat grey slab (`s-07`,
`diag-hide-g0`). Other players see a generic blocky low-poly avatar
that is off the zone's style (`l-05`, `s-76`).

**A2 Main character motion: ?.** *Strength:* starts and stops respond
at once. *Weakness:* the camera is first person only and no body or
feet are ever seen, so the motion can't be judged from this play.

**A3 Combat animations: 1.** *Strength:* a swing animates (`s-75` to
`s-77`). *Weakness:* the only thing that moves on a swing is the grey
slab sweeping across the screen. There is no hit-stop, reaction or
death, because there is no target.

**A4 Enemy models: 0.** Missing: there are no enemies.

**A5 Enemy animations: 0.** Missing: there are no enemies.

**A6 NPC models: 5.** *Strength:* the crowd is on style: ink-outlined
figures in coats and flat caps under coloured umbrellas, seated
mahjong players and a cook (`s-07`, `s-26`). *Weakness:* up close they
are crude: faceted low-poly faces and slab coats (`s-19`, `s-28`,
`s-81`). None is a recognisable individual.

**A7 NPC animations: 4.** *Strength:* the crowd walks with umbrellas,
climbs the stairs, and the diners sit (`s-07`, `s-28`). *Weakness:*
there is no talk, no reaction to the player and no routine beyond
walking a route. They push into you rather than step aside (`s-81`).

**A8 Mounts and creatures: 1.** *Strength:* the hoverboard has a clean
glowing nose (`s-71`). *Weakness:* there are no creatures at all. The
board is a plain shape with no rider body seen.

### U: UI and HUD well designed

**U1 Title screen: 4.** *Strength:* the zone's own hero art on the Zone
select card is striking and sets the tone (`s-04-zonecard`).
*Weakness:* the title is the shared Wildshard grid title, not the
zone's. The card's caption read "SIGNAL DUNES · DESERT DUNES AT DUSK"
over Nine Dragon's art, and in dev "Exit to title" led to a 404.

**U2 Loading screen: 3.** *Strength:* it is clean and shows honest
progress, about 10 s on staging (`s-05-loading`). *Weakness:* it is
technical bars and file counts on black. The dev one prints "58 / 179
draws warmed · 50 programs" (`p-01-title`). There is no art or zone
lore to look at.

**U3 HUD minimal: 5.** *Strength:* the desktop HUD is minimal: a
minimap, a bag button, chat, a crosshair and one toast slot for the
grapple ("GRAPPLE READY", "MISSED") (`s-44`, `s-45`). HP never shows.
*Weakness:* the voice-chat hint pops on every entry, on the phone too
(`p-12`). The middle of the screen is owned by the grey viewmodel, and
"READY" is shown for shots that then miss.

**U4 HUD on the phone: ?** (lane can't touch). Measured in emulation:
the portrait touch HUD has a move stick, a large ATTACK, a LOOK pad,
DODGE and JUMP, a side HOVER tab, mic, chat and settings. That is
seven thumb targets of 60 pt and up, but each carries a text label
(`p-12`). The bottom band takes about 15 % of portrait. In landscape
the minimap's ring overlaps DODGE and JUMP (`l-02`, `l-05`), and the
bottom band takes about 25 % of the height. A nameplate draws over the
SETTINGS chip (`l-05`). A live portrait-to-landscape resize stalled
the renderer (rAF stopped, `l-03`); a fresh landscape load was fine.

**U5 HUD on desktop: 2.** *Strength:* it is clean and stays out of the
way (`s-07`). *Weakness:* it is not a full MMO HUD. There is no action
bar, target frame, quest tracker, party or buffs, and with `?touch=1`
desktop shows the phone HUD (`s-81`).

**U6 Minimap: 4.** *Strength:* it is readable: the street plan in grey
with a facing arrow and pink pins for other players (`s-07`, `p-12`).
*Weakness:* nothing that matters is shown. There are no place names,
portal, hooks or POIs, and the art is a grey top-down render of
geometry.

**U7 World and zone map: 3.** *Strength:* the map shows the world grid
with named neighbours (Nalati, Night Market) and zoom steps
(`s-10-map`). *Weakness:* the zone's tile is a dark field with a small
grey cross (`s-11-map2x`). None of the six named places is labelled,
and there are no pins or fog. The legend lists "POI" but none are
drawn.

**U8 Character and inventory: 3.** *Strength:* the layout is clear: a
figure outline, tools on the left, the held weapon on the right
(`s-12-gear`). *Weakness:* there are no stats, and the grapple is
mislabelled with the zone's name, "NINE DRAGON STACK". On desktop the
pack is twelve huge empty cells (`s-13-pack`).

**U9 Quest HUD and log: 0.** Missing: there is no tracker and no log,
and J does nothing (`s-17-journal`).

**U10 Chat and shop UI: 3.** *Strength:* chat is an icon on the phone
and opens a light panel that works (`p-14`, `p-15`). *Weakness:* on
desktop a permanent "Say something" field sits in the corner (`s-07`).
There is no shop UI.

**U11 Hints once, no dev chrome: 3.** *Strength:* in-game dev chrome is
mostly hidden. *Weakness:* the voice hint repeats every entry. The
dev loading screen shows draw and program counts and a version/RELOAD
chip, and the Graphics picker pops over the world on the phone
(`p-12`). Nothing teaches the grapple, the zone's own verb.

### P: Polished and detailed, no slop

**P1 No placeholder: 2.** *Strength:* most world surfaces are authored
and textured (`s-18`). *Weakness:* the grey untextured slab is in every
frame. There are flat single-colour planes at the stair top and the
edges, a black void doorway, and a bare grey road beyond the portal
(`s-31`, `s-71`, `s-22`).

**P2 No slop: 3.** *Strength:* one style holds across the square and
market at range. *Weakness:* close up the style drifts into low-poly
cube plants and faceted props. The reflections break up (`s-58`), and
the grapple tool is labelled with the zone's name (`s-12-gear`).

**P3 Every seen m² polished, 360° orbit: 3.** *Strength:* a full turn on
the square and on the rim holds up (`s-60`, `s-73`). *Weakness:* turn
south or west and the illusion ends in empty sky, floating grid tiles
and flat walls (`s-54`, `s-55`, `s-71`). The stair top is a blank wall
(`s-31`).

**P4 Physics: 4.** *Strength:* no jitter, floating or falling through.
Jumping the balustrade lands cleanly, and you can't fall into the Well
(`s-59`, `s-73`). *Weakness:* crowd bodies act as solid walls
(`s-81`). Invisible walls stop you over the Well, and you can stand on
top of the balustrade over the void (`s-73`).

**P5 Stability: 3.** *Strength:* no console errors and no falls through
the world on staging. *Weakness:* the local `wildshard dev` build froze
the player and the crowd on two loads (`d-05-walk`), and its "Exit to
title" 404ed. The grapple missed 7/7. A live resize to landscape
stalled rendering (`l-03`).

**P6 Frame rate: ?.** Read from the zone's own hidden perf readout,
under load from other reviewers: desktop 1440×900, 60 fps, 16 ms frame
(slow 22 ms), 159 draw calls, 1.6–1.8 M triangles. Phone tier, 402×874:
33 ms frame (its 30 fps budget), 138 draw calls, 1.0 M triangles. The
build log reports props tiles far over their provisional caps (one
tile at 357 k triangles and 61 draws). Not the phone's numbers.

**P7 Sanity check of done: 0.** *Strength:* none. *Weakness:* all three
parts are missing, not unseen. There is no boss to run to, no way to
die and restart, and no "zone complete" moment. Even the two
achievements did not toast.

## Category scores

| Category                       | Score | ? count |
|--------------------------------|------:|--------:|
| G Graphics                     |  5.17 |       0 |
| W Zone, content, world         |  1.50 |       0 |
| M Good and fun MMO             |  1.75 |       0 |
| A Animated and detailed        |  1.71 |       1 |
| U UI and HUD                   |  3.00 |       1 |
| P Polished, no slop            |  2.50 |       1 |
| **Overall**                    |  2.61 |       3 |

## W9 timings

These are game-clock times on staging, desktop, the first session (the
game clock pauses in menus). Sessions 2–5 are added after a reset.
In all, about 11 minutes of game clock were played by hand. The zone
had nothing new to show after about four minutes, so 15 full minutes
were not reached.

| Time  | Kind        | What                                         |
|-------|-------------|----------------------------------------------|
| 0:00  | notice      | spawn vista: rail, crowd, gate, rain         |
| 1:00  | notice      | gate and the lantern street through it       |
| 1:30  | notice      | portal ring by the gate                      |
| 1:35  | interaction | portal ride to a grey road; ride back        |
| 1:50  | notice      | night market: stalls, mahjong, steam         |
| 1:55  | interaction | E at the noodle stall: nothing               |
| 2:15  | notice      | stair-street climb                           |
| 2:40  | (dead walk) | stair top: black door, blank wall            |
| 3:20  | notice      | Well overlook from the balustrade            |
| 4:20  | interaction | grapple lock and fire: missed                |
| 4:20+ | interaction | grapple again, 3 more misses, to 5:20        |
| S2 0:45 | notice    | rim walk; the Well from the south rim        |
| S2 0:50 | interaction | grapple across the Well: missed, twice     |
| S2 1:40 | interaction | hoverboard: rides into the west wall       |
| S3 0:10 | notice    | other players' nameplates on the rail        |
| S3 0:30 | interaction | chat sent and shown                        |
| set piece | none    | no event, fight, boss or reveal              |

Notices: 8 in the first 4 minutes (one per 30 s, in band), then 2 in
the next 7. Interactions: 4 that worked (portal, hoverboard, chat and
the grapple lock) in about 11 minutes, about one per 2.75 minutes,
plus 7 grapple misses. Set pieces: 0 (the band is one per 5–15 min).

## Top five strengths

1. A style of its own that lands at range: ink outlines, neon on wet
   granite, rain and landscape-scroll banners over a vertical canyon
   (`diag-hide-g0`, `s-38`).
2. The Well seen from the south rim is a real signature view, deep
   and layered (`s-60`, `s-73`).
3. A big umbrella crowd and seated diners make the square feel lived
   in, and other players and chat share it (`s-07`, `l-05`, `p-15`).
4. The desktop HUD is minimal and quiet, with one toast slot and no
   permanent HP (`s-07`, `s-44`).
5. There is a sound plan per place (calm and tension music for the
   market and the Well, ambience beds, stings) waiting for content.

## Top ten gaps (ranked by what fixing them would add to W and M)

1. **No content at all:** no quests, NPCs who talk, enemies, levels,
   loot or boss. W3–W6 and M2–M7 are 0. A main quest through the six
   named places with fights per band is the whole zone's missing half.
2. **The grapple never connects** (7/7 "MISSED"). It is the zone's
   signature verb and the only way to reach the Well galleries and the
   Crossings.
3. **No hub:** make the market's cook and stall-keepers givers and
   vendors, add a contract board.
4. **The grey slab viewmodel** covers the top of every frame on every
   device. It kills the first impression and the camera.
5. **Third-person camera (D35)** is missing; first person only.
6. **No happenings or set piece:** add a timed event (a lantern
   festival, a chase over the Well), a fail branch, a signal from afar.
7. **Small, dead-ended walkable area:** the stair-street ends at a
   black door, and the rim is reached only by vaulting a rail. The
   crowd and stale avatars body-block the paths.
8. **No quest HUD or log and no map labels:** nothing tells you where
   to go. Label the six places and pin the portal and hooks.
9. **Edges and the portal road** break the vertical-city illusion
   (pale sky, floating tiles, flat walls, a bare grey road).
10. **The local `wildshard dev` build freezes the player**, so
    authors can't play their own zone locally.

## Fix-first list

- **P1 = 2:** the grey untextured Neon Jian viewmodel slab across the
  view (`s-07`, `diag-hide-g0`, `s-77`).
- **P7 = 0:** no boss, no death and restart, no zone complete moment.
- **Broken mechanic:** Fei Zhua grapple misses every shot on staging
  desktop ("GRAPPLE READY" then "GRAPPLE MISSED · REELING") (`s-41`,
  `s-45`, `s-50`, `s-62`, `s-66`).
- **Broken mechanic:** `wildshard dev` page freezes the player and the
  crowd (motion tick stuck at 4), and dev "Exit to title" is a 404.
- **Broken mechanic:** the portal ride's "Lantern Square" achievement
  showed no toast; check that it files.
- **Mislabel:** the grapple tool is named "NINE DRAGON STACK" in Gear.
- **Platform:** the Zone select card captions Nine Dragon's art as
  "SIGNAL DUNES" (`s-04-zonecard`).

## Verdict

Nine Dragon Stack is not a fun MMO zone at the bar. It is a beautiful
diorama: from the rail and the Well's rim it has the most distinctive
look of any zone, a rain-soaked neon tenement canyon with a living
umbrella crowd. But it has none of a zone's content. There are no
quests, no one to talk to, nothing to fight, no levels, loot, boss or
end. Its one signature verb, the grapple across the Well, missed every
time I fired it, which leaves the deep galleries out of reach. On top
of that, a giant grey untextured viewmodel slab hides the top of every
frame, and the camera is first person only. What stops it is simple:
the content and the grapple. Make the grapple land, fill the market
with givers and vendors, put a quest line and a fight per band through
the six named places, end it with a boss over the Well, and fix the
viewmodel. The look is already there to carry that.

```json
{"zone": "Nine Dragon Stack", "side": "wildshard",
 "sha": "ef30ac6350f26b744fd8af7fad6373dab1178e38",
 "author": "opus",
 "scores": {"G1": 5, "G2": 6, "G3": 6, "G4": 5, "G5": 4, "G6": 5,
  "W1": 3, "W2": 2, "W3": 0, "W4": 0, "W5": 0, "W6": 0, "W7": 3,
  "W8": 1, "W9": 2, "W10": 3, "W11": 0, "W12": 4,
  "M1": 5, "M2": 0, "M3": 0, "M4": 2, "M5": 0, "M6": 0, "M7": 0,
  "M8": 4, "M9": 2, "M10": 5, "M11": 1, "M12": 2,
  "A1": 1, "A2": null, "A3": 1, "A4": 0, "A5": 0, "A6": 5, "A7": 4,
  "A8": 1,
  "U1": 4, "U2": 3, "U3": 5, "U4": null, "U5": 2, "U6": 4, "U7": 3,
  "U8": 3, "U9": 0, "U10": 3, "U11": 3,
  "P1": 2, "P2": 3, "P3": 3, "P4": 4, "P5": 3, "P6": null, "P7": 0}}
```
