# Zone review: Nine Dragon Stack (Wildshard), merged

> Written by: Claude (merger lane)

- **Zone:** Nine Dragon Stack (`nine-dragon-stack`), slug `nine-dragon`
- **Side:** wildshard
- **Repo:** `/Users/raynos/projects/games/wildshard/shard-nine-dragon`
- **SHA:** `ef30ac6350f26b744fd8af7fad6373dab1178e38` (`origin/main`;
  both drafts reviewed this SHA)
- **Authors:** opus (`opus.md`) and codex (`codex.md`), merged by Claude
- **Date:** 2026-12-01

## Build scored

Both lanes, and this merge, scored **staging**, not a local build. The
local `wildshard dev` build of the SHA froze the player in both lanes
(see Launch and P5). Staging carries Nine Dragon Stack 0.0.12, revision
13, built from `ddf7160`, on shell V0.1.111 and cook 1.37.0; the loaded
index hash matches `src/published.json`. Between `ddf7160` and the
reviewed SHA the shipped source changed by one comment in
`src/generators/floorBoxes.ts`; the rest is Blender targets, checks,
repo scripts and tests. The content scored is the reviewed SHA's.

Codex's desktop play at 1440×900 ran with staging still on its phone
graphics tier (the Desktop tier stalled on Reloading); opus's desktop
readings (159 draws, 1.6-1.8 M triangles) are the desktop tier. The G
rows lean on both.

The zone is what its own README says it is: *"A prototype fragment: the
square, the Well's rim and the stair-street"*, with no species or
encounters. It has no quests, NPCs who talk, levels, loot, enemies or
boss, and every W and M row is scored on that.

Evidence paths: `o/` is
`tmp/zone-review/nine-dragon-wildshard-opus/cap/` and `c/` is
`tmp/zone-review/nine-dragon-wildshard-codex/`. A name with no extension
is a `.png`. "Zone repo" paths are in the shard repo at the SHA.

## Score table

| Id  | Opus | Codex | Merged | Key evidence                           |
|-----|-----:|------:|-------:|----------------------------------------|
| G1  |    5 |     7 |      6 | o/diag-hide-g0, o/s-07-walk            |
| G2  |    6 |     8 |      6 | o/s-18-gate, o/s-26-stall-E            |
| G3  |    6 |     7 |      7 | o/s-06-loading2, o/s-26-stall-E        |
| G4  |    5 |     5 |      5 | o/s-18-gate, o/s-60-rimB               |
| G5  |    4 |     6 |      5 | o/s-26-stall-E, o/s-32-stairtop-view   |
| G6  |    5 |     7 |      6 | o/s-07-walk, o/s-20-portalface         |
| W1  |    3 |     6 |      4 | o/s-06-loading2, o/s-17-journal        |
| W2  |    2 |     4 |      3 | o/s-11-map2x, o/s-31-stair4            |
| W3  |    0 |     0 |      0 | o/s-17-journal                         |
| W4  |    0 |     0 |      0 | c/source-audit.md                      |
| W5  |    0 |     0 |      0 | c/source-audit.md, c/stage-gate-clear  |
| W6  |    0 |     0 |      0 | c/stage-jian-and-dodge.webm            |
| W7  |    3 |     7 |      5 | c/stage-stair-grapple.webm             |
| W8  |    1 |     3 |      2 | o/s-32-stairtop-view, o/s-60-rimB      |
| W9  |    2 |     3 |      3 | W9 table; c/hand-play.md               |
| W10 |    3 |     5 |      4 | o/s-28-stair-up, o/s-32-stairtop-view  |
| W11 |    0 |     0 |      0 | c/source-audit.md, c/hand-play.md      |
| W12 |    4 |     8 |      6 | o/s-60-rimB, o/s-73-fallen             |
| M1  |    5 |     4 |      4 | o/s-07-walk, o/s-76-swing2             |
| M2  |    0 |     0 |      0 | o/s-12-gear, c/staging-play-states.txt |
| M3  |    0 |     2 |      1 | o/s-26-stall-E                         |
| M4  |    2 |     1 |      2 | o/p-14-portrait-chat, o/p-15-chat-sent |
| M5  |    0 |     0 |      0 | o/s-13-pack, c/stage-pack-portrait     |
| M6  |    0 |     1 |      0 | c/hand-play.md                         |
| M7  |    0 |     2 |      1 | o/s-75-swing1, o/s-76-swing2           |
| M8  |    4 |     7 |      6 | c/staging-play-states.txt              |
| M9  |    2 |     3 |      2 | o/s-07-walk, o/s-09-lookdown           |
| M10 |    5 |     8 |      7 | src/generators/audio.ts (zone repo)    |
| M11 |    1 |     2 |      2 | c/hand-play.md, c/source-audit.md      |
| M12 |    2 |     ? |      2 | c/hand-play.md                         |
| A1  |    1 |     2 |      1 | o/s-07-walk, o/diag-hide-g0            |
| A2  |    ? |     5 |      ? | c/staging-play-states.txt              |
| A3  |    1 |     3 |      2 | o/s-75-swing1, o/s-76-swing2           |
| A4  |    0 |     0 |      0 | c/source-audit.md                      |
| A5  |    0 |     0 |      0 | c/source-audit.md                      |
| A6  |    5 |     5 |      5 | o/s-07-walk, o/s-19-gate2              |
| A7  |    4 |     1 |      1 | c/stage-crowd-watch.webm               |
| A8  |    1 |     5 |      3 | o/s-71-hover-move                      |
| U1  |    4 |     7 |      4 | o/s-01-title, o/s-04-zonecard          |
| U2  |    3 |     5 |      4 | o/s-05-loading, o/p-01-title           |
| U3  |    5 |     5 |      5 | o/s-07-walk, o/s-44-g2-ready           |
| U4  |    ? |     ? |      ? | o/p-12-portrait-touch                  |
| U5  |    2 |     4 |      3 | o/s-07-walk, o/s-81-south-arcade       |
| U6  |    4 |     5 |      4 | o/s-07-walk, o/p-12-portrait-touch     |
| U7  |    3 |     6 |      4 | o/s-10-map, o/s-11-map2x               |
| U8  |    3 |     4 |      3 | o/s-12-gear, o/s-13-pack               |
| U9  |    0 |     0 |      0 | o/s-17-journal                         |
| U10 |    3 |     3 |      3 | o/p-14-portrait-chat, o/p-15-chat-sent |
| U11 |    3 |     4 |      3 | o/s-06-loading2, o/p-01-title          |
| P1  |    2 |     2 |      2 | o/s-07-walk, o/diag-hide-g0            |
| P2  |    3 |     4 |      3 | o/s-58-feet-west, o/s-31-stair4        |
| P3  |    3 |     4 |      3 | o/s-54-south-edge                      |
| P4  |    4 |     5 |      4 | o/s-58-feet-west, o/s-59-jumpover      |
| P5  |    3 |     3 |      3 | o/d-01-spawn, o/d-05-walk              |
| P6  |    ? |     ? |      ? | c/headless-frame-sample.json           |
| P7  |    0 |     2 |      1 | c/stage-return-landing                 |

## Criteria, with strength and weakness

### G: Graphics

**G1 Look and feel: 6** (opus 5, codex 7). *Strength:* The Jiehua Neon
style is its own and lands from the first frame at range: ink outlines,
wet granite with neon streaked across it, umbrellas in the rain, the
cinnabar paifang and landscape-scroll banners strung over a deep canyon
of tenements. With the viewmodel hidden, the spawn frame is a real wow.
*Weakness:* A huge flat grey untextured slab, the Neon Jian viewmodel
drawn at the wrong scale, covers 25-45 % of the top of every frame on
desktop, portrait and landscape, and changes shape on a swing. The first
frame a player sees is half grey, and from some angles the grade washes
the distant towers out. *Evidence:* o/diag-hide-g0, o/s-07-walk,
o/p-12-portrait-touch, o/l-05-landscape-fresh, o/s-77-swing3,
c/stage-first-look, c/stage-beyond-gate, c/stage-jian-and-dodge.webm.

**G2 Detail of the zone: 6** (opus 6, codex 8). *Strength:* At range and
at walking height the dressing is dense: facades with lit windows,
balconies, laundry and AC units, calligraphy signs, lantern strings,
carved rails, lion guardians, canopy trim, layered roof tiles, noodle
and mahjong stalls and steam. *Weakness:* Up close it thins: flat
single-colour orange and salmon planes, low-poly cube plants, blotchy
wall textures, a black void doorway at the stair top, and faceted stone
lions and finials. Storefronts beyond the gate repeat at regular
intervals, and side views show flat or streaked surfaces behind the
strong fronts. *Evidence:* o/s-18-gate, o/s-26-stall-E, o/s-38-hookscan,
o/s-19-gate2, o/s-31-stair4, o/s-33-stairtop-north, c/stage-first-look,
c/stage-gate-clear, c/stage-beyond-gate, c/stage-storefront-interact.

**G3 Light and image: 7** (opus 6, codex 7). *Strength:* Light is the
zone's strongest asset: multicoloured neon streaks across the dark wet
paving, warm windows and lanterns against cool rain pick out people and
stairs, and fog and haze layer the Well and the crossings into readable
depth. The grade is consistent. *Weakness:* Screen-space reflections
break into blocky black stair-steps on the floor. The sky at the zone's
edges is a flat pale wash, the road deck and the street end flatten
toward grey, contact shadows are weak close up, and the grey viewmodel
hides lit architecture at the top of the frame. *Evidence:*
o/s-06-loading2, o/s-26-stall-E, o/s-58-feet-west,
o/s-33-stairtop-north, c/stage-first-look, c/stage-stair-overlook,
c/stage-street-limit, c/stage-road-deck.

**G4 Composition: 5** (opus 5, codex 5). *Strength:* The authored views
are framed: spawn down the balustrade to the gate, the lantern street
through the paifang to a vanishing point, the Well from the south rim,
and the stair landing looking back over the square. *Weakness:* The
edges fall apart: south and west show an empty pale sky with other grid
tiles floating in it and flat salmon and purple walls, and the portal
drops you on a bare grey road deck with long flat stretches. The
first-person slab cuts into the top of every view, even while turning.
*Evidence:* o/s-18-gate, o/s-60-rimB, o/s-32-stairtop-view,
o/s-54-south-edge, o/s-55-southwest-edge, o/s-71-hover-move,
o/s-22-portal-after, c/stage-gate-clear, c/stage-stair-overlook,
c/stage-road-deck.

**G5 Biomes distinct: 5** (opus 4, codex 6). *Strength:* The tight
market crowd, the long straight neon street, the lit stair flights and
the deep cool void of the Well read differently at a glance by
silhouette and density. *Weakness:* These are precincts of one fragment:
one neon tenement city in rain, one time of day and one material palette
everywhere. The long street repeats its lighting and facade rhythm, and
the upper stair-street just goes duller. *Evidence:* o/s-26-stall-E,
o/s-32-stairtop-view, o/s-60-rimB, o/s-73-fallen, c/stage-first-look,
c/stage-beyond-gate, c/stage-stair-foot, c/stage-desktop-over-well.

**G6 Effects: 6** (opus 5, codex 7). *Strength:* Drizzle, steam over the
stalls, wet-road reflections and the portal's swirling cyan-magenta ring
fit the style. The Fei Zhua has a full chain of effects: a cyan
filament, a gold dragon claw in flight, and lock, cast and landing
feedback. *Weakness:* There is no combat, so no hit, spell or death
effects exist, and the Jian's swing reads poorly through the grey slab.
There is no fire or water effect, and the rain and wet sheen never
change. *Evidence:* o/s-07-walk, o/s-20-portalface, o/s-41-grapple-fire,
o/s-66-g6-fire, c/stage-square-side, c/stage-stair-grapple.webm,
c/stage-jian-and-dodge.webm.

### W: Zone, content, world

**W1 First five minutes: 4** (opus 3, codex 6). *Strength:* The hook is
the vista: you spawn on a rain-soaked rail above a vertical city, the
gate and market draw you forward and the stair is a short turn away. The
glowing ring gives a road-deck trip and a working return within the
first minutes. *Weakness:* The way is not clear: there is no objective,
prompt, giver or tracker, and the only hint is the voice-chat tip. The
portal is found by walking into it, the grapple is taught only in the
Gear and Controls screens, and the Journal key does nothing. *Evidence:*
o/s-06-loading2, o/s-17-journal, c/stage-first-look,
c/stage-return-landing, c/stage-gear-portrait, c/stage-controls,
c/staging-play-states.txt.

**W2 Zone depth: 3** (opus 2, codex 4). *Strength:* Six places are named
in source, and the square, the night market, the gate and its 120 m
lantern street, the stair-street, the rim walk, a south arcade and the
road deck are walkable. Height and the visible Well levels make the
fragment feel bigger than its footprint. *Weakness:* The walkable part
is a small cross with hard ends: the stair-street stops at a black door
and a short landing, the street ends at z -120.6 with no destination,
and the Well galleries are reached only by the grapple. There is no
level-range content behind any of it. *Evidence:* o/s-11-map2x,
o/s-31-stair4, o/s-73-fallen, c/stage-map-portrait,
c/stage-street-limit, c/stage-stair-landing, c/source-audit.md.

**W3 Zone quests: 0** (opus 0, codex 0). *Strength:* None as quests. The
ledger holds two one-off feats, Lantern Square for a portal ride and
Over the Well for a grapple crossing, each tied to an action in the
world. *Weakness:* There is no main quest, side quest or turn-in. The
live quest and adventure arrays stayed empty through 15 minutes, and J
opens no journal. *Evidence:* o/s-17-journal, c/stage-journal-attempt,
c/source-audit.md, src/data/ledger.json (zone repo).

**W4 Zone enemies: 0** (opus 0, codex 0). *Strength:* None. The opening
walk is safe, which leaves time to learn the movement tools. *Weakness:*
state() lists no creatures, the manifest's species, encounters and
spawns are empty, and the README says "no creatures yet". There are no
bands, rares or elites. *Evidence:* c/source-audit.md,
c/staging-play-states.txt, opus play log.

**W5 Special bosses: 0** (opus 0, codex 0). *Strength:* None. The gate
and the stair landing are clear scene changes that could frame an
encounter. *Weakness:* There is no final boss and no named elite, so
there is no entrance, fight or end state to play. *Evidence:*
c/source-audit.md, c/stage-gate-clear, c/stage-stair-landing.

**W6 Combat activities: 0** (opus 0, codex 0). *Strength:* None in the
city. The Jian swings and dodges on demand, and source holds a timed
grapple practice course (grappleCourse.json, practiceCard.json).
*Weakness:* There are no arenas, waves, contracts or hunts, and the
practice course was not offered anywhere in play, staging's Developer
mode included. *Evidence:* c/stage-jian-and-dodge.webm,
c/stage-dev-zone-card, c/stage-dev-debug, c/source-audit.md.

**W7 Non-combat activities: 5** (opus 3, codex 7). *Strength:* Three
traversal toys work, plus the vistas: the Fei Zhua zipped the player 8 m
along and 2.45 m up the stair from a locked ring, the hoverboard mounts
at once and descends the stair at about 14 m/s, and the two-way portal
swaps the square for a road deck far below. *Weakness:* The grapple's
signature use, a crossing over the Well, did not land in either lane's
play: every Well and open-air shot (opus 7 of 7, codex's Well and
upper-market tries) fired with no ring locked and never moved the
player. The board runs into the boundary walls, and there are no races
or puzzles once the toys are tried. *Evidence:*
c/stage-stair-grapple.webm, c/stage-stair-hook-lock,
c/stage-stair-hook-land, c/stage-stair-descent, c/stage-return-landing,
c/stage-well-grapple.webm, o/s-41-grapple-fire, o/s-45-g2-zip,
o/s-66-g6-fire, o/s-71-hover-move.

**W8 Exploring pays: 2** (opus 1, codex 3). *Strength:* Climbing the
stair-street, turning round at its landing and vaulting the balustrade
onto the rim walk reward you with views. The ring reveals the road deck
and the under-city, and the ledger holds two named feats. *Weakness:*
There are no secrets, caches or finds, and nothing at the street's end.
The Lantern Square feat showed no toast on either of opus's rides, and
nothing helps you choose a grapple route that leads anywhere.
*Evidence:* o/s-32-stairtop-view, o/s-60-rimB, c/stage-stair-overlook,
c/stage-under-city, c/stage-street-limit, c/stage-gear-portrait.

**W9 Density and flow: 3** (opus 2, codex 3). *Strength:* The first four
to five minutes sit inside the notice band: the gate, umbrellas,
mahjong, ring, road deck, stair flights, overlook and the lantern canyon
arrive about every 30 s, and the first stair zip adds a second burst.
*Weakness:* After about minute five the zone has little new: about one
notice a minute overall, an interaction every 3-4 minutes, and no event,
fight or boss as a set piece. The late minutes are repeated portal,
board and hook attempts (W9 table). *Evidence:* W9 table;
c/hand-play.md, c/staging-play-states.txt, opus play log.

**W10 Built well: 4** (opus 3, codex 5). *Strength:* The square's paths
read, the open stair climbs cleanly from y 125 to y 146, the ring
teleports both ways, and after sidestepping the hawker stand you can
walk the gate and the whole street. *Weakness:* Posed crowd figures and
stale player avatars block like walls, at spawn too, and an invisible
wall runs along the balustrade, so the rim is reached only by vaulting
it. The rim approach stopped against narrow collision bands twice, the
stall stops a straight walk at z -1, and the stair-street and the street
both dead-end. *Evidence:* o/s-28-stair-up, o/s-32-stairtop-view,
o/s-81-south-arcade, o/s-82-south2, o/l-05-landscape-fresh,
o/s-58-feet-west, o/s-59-jumpover, o/s-31-stair4,
c/staging-play-states.txt, c/stage-street-limit.

**W11 Happenings: 0** (opus 0, codex 0). *Strength:* None as happenings.
Rain and the portal make the square feel active, and source has a
separate timed practice course. *Weakness:* There is no timer, no fail
branch and no event signalled from afar. The rain never changes, and the
portal is not a public happening. *Evidence:* c/source-audit.md,
c/hand-play.md, opus play log.

**W12 Pillars and signature moment: 6** (opus 4, codex 8). *Strength:*
The pillars are clear and belong to one idea: the vertical neon city,
the Yamen Well and the Fei Zhua. The Well from the south rim is a real
signature view, and locking a stair hook and rising onto the next flight
under lanterns is the strongest playable form of it. *Weakness:* The
signature moment, a grapple crossing over the Well, did not happen in
either lane's play, though the shard's own CI lands it headless. With no
quests, inhabitants or encounters behind it, the identity rests on looks
and one zip. *Evidence:* o/s-60-rimB, o/s-73-fallen, o/s-66-g6-fire,
c/stage-stair-grapple.webm, c/stage-well-grapple.webm,
test/ci/well-crossing.test.mjs (zone repo).

### M: Good and fun MMO

**M1 Feels alive: 4** (opus 5, codex 4). *Strength:* A large umbrella
crowd, seated mahjong players and a cook fill the square and the stairs,
and other players with nameplates and chat share the zone. Source also
animates a monorail train, a cable gondola and drones
(src/behaviour/movers.as). *Weakness:* The crowd is posed instanced
figures, not walkers: they held their places through a 12.6 s watch and
act as solid obstacles. Nobody talks or reacts, there are no events, and
some "players" were stale copies of the reviewers' own earlier sessions.
*Evidence:* o/s-07-walk, o/s-76-swing2, o/l-05-landscape-fresh,
o/s-81-south-arcade, c/stage-crowd-watch.webm, c/stage-chat-portrait,
src/generators/crowd.ts (zone repo).

**M2 Levels and bands: 0** (opus 0, codex 0). *Strength:* None. The
opening is open to anyone, with no level gate. *Weakness:* state() has
level: [], and there are no kills, XP, bands, con colours or "!" givers.
*Evidence:* o/s-12-gear, c/staging-play-states.txt, c/source-audit.md.

**M3 A hub: 1** (opus 0, codex 2). *Strength:* Lantern Square is an
obvious meeting point, with the ring, the stalls and sheltered groups,
and the market looks like a hub. *Weakness:* It is scenery: E or
Interact at the noodle stall, a storefront and the crowd opened nothing,
and there are no givers, vendors or contract board. *Evidence:*
o/s-26-stall-E, c/stage-market-stall-door, c/stage-storefront-interact,
c/source-audit.md.

**M4 Quests, chat and shops as systems: 2** (opus 2, codex 1).
*Strength:* Chat works as a system: it opens from an icon, and a sent
line shows as "Reviewer#6520: hello from the rail". *Weakness:* No quest
can be accepted, tracked or turned in, and there is no shop to buy or
sell in. *Evidence:* o/p-14-portrait-chat, o/p-15-chat-sent,
c/stage-chat-portrait, c/stage-journal-attempt.

**M5 Loot and economy: 0** (opus 0, codex 0). *Strength:* The Gear view
makes the starting sword and tools easy to identify. *Weakness:* The
pack is 0 / 12 with nothing to fill it. There is no drop, currency, sink
or upgrade. *Evidence:* o/s-13-pack, c/stage-pack-portrait,
c/source-audit.md.

**M6 Core loop: 0** (opus 0, codex 1). *Strength:* The portal ride and
the first stair zip are two short payoffs in a walk. *Weakness:* There
is no fight, reward or growth. A 15-minute session ends with the starter
loadout and health it began with. *Evidence:* c/hand-play.md,
c/stage-stair-grapple.webm, opus play log.

**M7 Combat is fun: 1** (opus 0, codex 2). *Strength:* The Jian has a
light and a charged heavy input and a distinct dodge that moves the
player, and Controls list lock-on options. *Weakness:* There is nothing
to fight, so swings hit air and scenery, and no telegraph, pressure,
attacker limit or off-screen warning can be judged. *Evidence:*
o/s-75-swing1, o/s-76-swing2, o/s-77-swing3,
c/stage-jian-and-dodge.webm, c/stage-controls.

**M8 Movement and mounts: 6** (opus 4, codex 7). *Strength:* Walking is
about 4.3 m/s and sprinting about 7 m/s, the jump clears the balustrade,
dodge moves you and stairs step cleanly. The hoverboard mounts at once
and reaches about 14 m/s on the stair descent, and the grapple zips from
a locked ring onto higher treads. *Weakness:* Posed crowd figures, props
and rails cause silent stops, and the Well-side "READY" prompt promises
a traversal that never came. There is no climbing, and the board makes
the fragment feel small. *Evidence:* c/staging-play-states.txt,
c/stage-stair-descent, c/stage-stair-grapple.webm,
c/stage-portrait-touch-hover, o/s-59-jumpover, o/s-71-hover-move,
o/s-81-south-arcade.

**M9 Camera controls: 2** (opus 2, codex 3). *Strength:* Mouse look and
the phone look pad steer promptly and smoothly, the crosshair is clean,
and settings expose sensitivity, swing sensitivity and lock-follow
options. *Weakness:* The camera is first person only, so D35's
third-person camera and its swaps are missing. The loadout has no ranged
weapon, so the draw to first person and the right-click aim toggle can't
be tried, and a grey slab sits in the view. *Evidence:* o/s-07-walk,
o/s-09-lookdown, o/s-76-swing2, c/stage-controls, c/stage-gear-portrait.

**M10 Audio: 7** (opus 5, codex 8). *Strength:* Coverage only (the sound
is `?` until Jake listens), and it is broad: market, Well and fight
music slots, two ambience beds with a distance crossfade, a positional
lantern hum, a gust chime by the Well, footsteps by surface (wood,
metal, stone), Jian swing, heavy and surface hits, five Fei Zhua cues
(fire, bite, reel, dock, zip), and chunk, death and pickup stings.
*Weakness:* The fight slot has no fights to play over, a flesh hit
routes to an unhandled voice, and no rain, crowd or mover sound is
listed beyond the beds. Settings credits the music and SFX to generators
(MiniMax, MOSS, Stable Audio). *Evidence:* src/generators/audio.ts (zone
repo), c/source-audit.md, c/local-dev.log, opus dev.log, o/s-80-sound.

**M11 World systems and return: 2** (opus 1, codex 2). *Strength:*
Constant rain sets the mood, the road portal gives the fragment a place
in the world, and two feats are a reason to try it again. *Weakness:*
There is no day and night, no change of weather, no rotating event or
reset, and no third reason to come back. The feats did not toast in
opus's play. *Evidence:* c/hand-play.md, c/source-audit.md,
c/stage-road-deck, opus play log.

**M12 Verdict: 2** (opus 2, codex ?). *Strength:* The city and the stair
zip make you want to see what comes next, and give Nine Dragon a reason
to sit beside the other zones. *Weakness:* There is no boss to finish
and no loop to keep you: both lanes ran out of new things within five to
ten minutes. The boss is missing, not unseen, so the row is scored low
rather than `?`; Jake's own play overrules it. *Evidence:*
c/hand-play.md, c/stage-stair-grapple.webm, both lanes' whole play.

### A: Animated and detailed

**A1 Main character model: 1** (opus 1, codex 2). *Strength:* The Jian,
the grapple and the board have named slots and illustrations, a hand rig
exists in the camera, and the board's cyan shell shows below the camera
when ridden. *Weakness:* In first person the player's own model is a
giant flat grey untextured slab that hides the weapon and the hands. No
full player body is ever seen, and other players see a generic blocky
low-poly avatar, off the zone's style. *Evidence:* o/s-07-walk,
o/diag-hide-g0, o/s-77-swing3, o/l-05-landscape-fresh,
c/stage-gear-portrait, c/stage-stair-descent.

**A2 Main character motion: ?** (opus ?, codex 5). *Strength:* Starts
and stops respond at once, walk, jump and dodge move the camera
differently, and a grapple landing shows a clean change of height. That
camera-side feel is scored under M8. *Weakness:* The camera is first
person only, and neither lane ever saw the player's body, so foot
planting, turns, slopes and climbs can't be judged. *Evidence:*
c/staging-play-states.txt, c/stage-portrait-touch-jump,
c/stage-stair-grapple.webm, o/s-07-walk.

**A3 Combat animations: 2** (opus 1, codex 3). *Strength:* Light, a
charged heavy and dodge have different movement and timing, and a sweep
across the screen is visible. *Weakness:* What moves on a swing is the
grey slab, which hides the blade's path. There is no hit-stop, reaction
or death, because there is no target. *Evidence:* o/s-75-swing1,
o/s-76-swing2, o/s-77-swing3, c/stage-jian-and-dodge.webm.

**A4 Enemy models: 0** (opus 0, codex 0). *Strength:* None. The crowd's
silhouettes show a style that enemies could share. *Weakness:* Missing:
there are no enemies. *Evidence:* c/source-audit.md, opus state()
creatures [].

**A5 Enemy animations: 0** (opus 0, codex 0). *Strength:* None.
*Weakness:* Missing: there is no enemy idle, move, telegraph, hit or
death to judge. *Evidence:* c/source-audit.md, opus state() creatures
[].

**A6 NPC models: 5** (opus 5, codex 5). *Strength:* The crowd is on
style: ink-outlined figures in long coats, uniforms and flat caps under
black, blue, oxblood and paper umbrellas, seated mahjong players and a
cook, each telling a story by pose and prop at street distance.
*Weakness:* Up close they are crude: faceted low-poly faces, slab coats
and a repeated set of umbrella silhouettes. None is a named,
recognisable individual. *Evidence:* o/s-07-walk, o/s-19-gate2,
o/s-28-stair-up, o/s-81-south-arcade, c/stage-first-look,
c/stage-desktop-over-well.

**A7 NPC animations: 1** (opus 4, codex 1). *Strength:* The poses imply
walking, sheltering and mahjong play, and that reads from a distance.
*Weakness:* The figures are instanced poses with no animation: they held
still through a 12.6 s watch and on the stair through the grapple clip.
There is no talk, routine or reaction, and they block you rather than
step aside. *Evidence:* c/stage-crowd-watch.webm,
c/stage-stair-grapple.webm, src/generators/crowd.ts (zone repo),
c/source-audit.md, o/s-81-south-arcade.

**A8 Mounts and creatures: 3** (opus 1, codex 5). *Strength:* The
hoverboard has a clean glowing cyan nose, tilts along the stair descent,
and its rise, glide and settle differ from walking. *Weakness:* Only the
board's front is ever seen, with no rider body, and it is a plain shape.
There are no creatures or creature mounts at all. *Evidence:*
o/s-71-hover-move, c/stage-stair-descent, c/stage-portrait-touch-hover.

### U: UI and HUD

**U1 Title screen: 4** (opus 4, codex 7). *Strength:* The Zone select
card's own hero art is striking and makes the vertical neon city clear
before you enter, with a direct Enter Zone. *Weakness:* The title is the
shared Wildshard title, not the zone's, with a stray DEV switch and
version chip. The card's caption reads "SIGNAL DUNES · DESERT DUNES AT
DUSK" over Nine Dragon's art in both lanes' captures, and in dev "Exit
to title" went to a 404. *Evidence:* o/s-01-title, o/s-04-zonecard,
c/staging-card-phone, c/stage-phone-title.

**U2 Loading screen: 4** (opus 3, codex 5). *Strength:* Start, Download
and Load show separate, honest progress with an elapsed clock and
expandable detail. Staging loads in about 10 s, and the phone view says
what it is waiting on. *Weakness:* It is a dark status panel with
generic copy and little of the city's art or lore. File and program
messages read as diagnostics, and the dev one prints "58 / 179 draws
warmed · 50 programs". *Evidence:* o/s-05-loading, o/p-01-title,
c/staging-loading, c/stage-phone-loading.

**U3 HUD minimal: 5** (opus 5, codex 5). *Strength:* The desktop HUD is
minimal: a minimap, a bag button, chat, a crosshair and one toast slot.
HP never shows on the sampled route, and the middle is mostly open while
exploring. *Weakness:* The voice-chat hint pops on every entry, desktop
chat and mic hold fixed space, and the phone HUD has several labelled
permanent controls with a big bottom-centre attack. The grey viewmodel
owns the top of the middle, and "GRAPPLE READY" shows for shots that
then miss. *Evidence:* o/s-07-walk, o/s-44-g2-ready, o/s-45-g2-zip,
o/p-12-portrait-touch, c/stage-first-look, c/stage-portrait-touch-clear,
c/stage-landscape-touch-clear.

**U4 HUD on the phone: ?** (opus ?, codex ?). *Strength:* `?` for every
lane (pilot anchor). Measured in emulation, portrait 402×874: a move
stick, ATTACK about 96 px, a LOOK pad, DODGE and JUMP about 60 px, LOCK,
a 38 px-wide side HOVER tab, mic, chat and settings, about seven thumb
targets. The move and look pads, jump and hover all worked from pointer
input, and LOCK, DODGE and JUMP stay above the look and attack row in
both orientations. *Weakness:* Every control carries a text label. The
bottom band takes about 15 % of portrait and 25 % of landscape height.
In landscape 874×402 ATTACK is about 112 px against the 18 % target of
about 72 px, the minimap ring overlaps DODGE and JUMP, and a nameplate
draws over SETTINGS. A live portrait-to-landscape resize stalled the
renderer; a fresh landscape load was fine. *Evidence:*
o/p-12-portrait-touch, o/l-02-landscape, o/l-03-landscape,
o/l-05-landscape-fresh, c/phone-portrait-clean.json,
c/phone-landscape-clean.json, c/stage-portrait-touch-clear,
c/stage-landscape-touch-clear.

**U5 HUD on desktop: 3** (opus 2, codex 4). *Strength:* The minimap, bag
and chat are easy to find at 1440×900, controls and key bindings are
reachable in the session, and the HUD stays out of the way. *Weakness:*
It is not a full MMO HUD: there is no action bar, target frame, quest
tracker, party, buffs or progression. With ?touch=1, desktop shows the
phone HUD. *Evidence:* o/s-07-walk, o/s-81-south-arcade,
c/stage-desktop-square, c/stage-controls.

**U6 Minimap: 4** (opus 4, codex 5). *Strength:* It reads at a glance:
the grey street plan, a facing arrow, a north mark and pink pins for
other players give quick bearings on the square, the stair and the
street. *Weakness:* Nothing that matters is shown: no place names,
portal, hooks or POIs. Vertical routes flatten into one top-down
silhouette, so the Well and the road deck are hard to read. *Evidence:*
o/s-07-walk, o/p-12-portrait-touch, c/stage-first-look,
c/stage-road-deck.

**U7 World and zone map: 4** (opus 3, codex 6). *Strength:* The map
works as a system: neighbouring world cells (Nalati, Night Market) are
named, there are fit to 2× zoom steps, a you-arrow and a POI/You legend,
and the zoomed zone outlines its T of streets and the stair. *Weakness:*
The zone's tile is a dark field with a small grey cross. None of the six
named places is labelled, there are no pins or fog, and the legend's POI
has none drawn. You can't tell the floor or plan a hook route from it.
*Evidence:* o/s-10-map, o/s-11-map2x, c/stage-desktop-world-map,
c/stage-desktop-map-zoom, c/stage-desktop-zone-map.

**U8 Character and inventory: 3** (opus 3, codex 4). *Strength:* Gear
and Pack have clear tabs, a figure outline, the tools on the left and
the held Jian on the right, and they are easy to scan. *Weakness:* There
are no stats or progression, the Pack is twelve empty cells (huge on
desktop), and the grapple is labelled with the zone's name, "NINE DRAGON
STACK", instead of its own. *Evidence:* o/s-12-gear, o/s-13-pack,
c/stage-gear-portrait, c/stage-pack-portrait.

**U9 Quest HUD and log: 0** (opus 0, codex 0). *Strength:* None.
Controls list a Journal binding, and the HUD has room for an objective
chip. *Weakness:* Missing: no tracker and no log. J opened nothing on
desktop or in portrait, and there are no quests to show. *Evidence:*
o/s-17-journal, c/stage-journal-attempt,
c/stage-desktop-journal-attempt, c/stage-controls.

**U10 Chat and shop UI: 3** (opus 3, codex 3). *Strength:* On the phone
chat is an icon that opens a light panel with an empty state, Close, a
text field and a mic, and a sent line shows. *Weakness:* On desktop a
permanent "Say something" field and mic sit in the corner at rest. There
is no shop UI. *Evidence:* o/p-14-portrait-chat, o/p-15-chat-sent,
o/s-07-walk, c/stage-chat-portrait, c/stage-desktop-square.

**U11 Hints once, no dev chrome: 3** (opus 3, codex 4). *Strength:*
In-game dev chrome is mostly hidden, the voice tip can be dismissed, and
a jump-to-fire line appears when the grapple is armed, with the Gear
text pointing to the same two steps. *Weakness:* The voice hint repeats
on every entry, and the Graphics picker pops over the world on the
phone. Version, DEV and diagnostic chrome show on title, loading and
reconnect, and nothing in play teaches where the grapple's rings are.
*Evidence:* o/s-06-loading2, o/p-01-title, o/p-12-portrait-touch,
c/stage-first-look, c/stage-portrait-touch-idle,
c/stage-stair-hook-lock, c/stage-phone-title.

### P: Polished, no slop

**P1 No placeholder: 2** (opus 2, codex 2). *Strength:* Most world
surfaces are authored and textured, and the gate, stair, square and
stalls are built from a consistent set of models. *Weakness:* The grey
untextured viewmodel slab is in every frame, sometimes filling much of
the screen. Flat single-colour planes at the stair top and the edges, a
black void doorway and large undecorated panels on the road deck read as
stand-ins. *Evidence:* o/s-07-walk, o/diag-hide-g0, o/s-22-portal-after,
o/s-31-stair4, o/s-71-hover-move, c/stage-first-look,
c/stage-jian-and-dodge.webm, c/stage-road-deck.

**P2 No slop: 3** (opus 3, codex 4). *Strength:* One palette of
outlines, lanterns, neon and wet stone holds across the square, the
market and the street, and the board and grapple borrow its colours.
*Weakness:* Close up the style drifts into cube plants and faceted
props, storefronts show long diagonal streaks and isolated flat panels,
and the reflections break up. The grey slab and the grapple's "NINE
DRAGON STACK" label sit outside the style. *Evidence:* o/s-58-feet-west,
o/s-31-stair4, o/s-19-gate2, o/s-12-gear, c/stage-storefront-interact,
c/stage-jian-and-dodge.webm.

**P3 Every seen m², 360° orbit: 3** (opus 3, codex 4). *Strength:* A
full turn on the square and on the rim holds up, the stair landing has
detail into the distance east and west, and the gate and first market
block hold on the walk back. *Weakness:* Turn south or west and the
illusion ends in empty sky, floating grid tiles and flat walls. The
stair top is a blank wall, the 360° stair orbit shows abrupt blank and
repeated faces, and the hard street end and thin road deck show how fast
the dressing runs out. *Evidence:* o/s-54-south-edge,
o/s-55-southwest-edge, o/s-60-rimB, o/s-73-fallen, o/s-31-stair4,
c/contact-desktop.jpg, c/stage-street-limit, c/stage-road-deck.

**P4 Physics: 4** (opus 4, codex 5). *Strength:* Nothing jitters or
floats: jumping the balustrade lands cleanly, stairs hold both running
and the board, a grapple zip lands on solid treads, and you can't fall
into the Well. *Weakness:* Crowd figures act as solid walls, and
invisible walls stop you over the Well and on the rim approach while
velocity still reports input. You can stand on top of the balustrade
over the void, and a road-deck rail hop dropped the player below the
deck until a walk back recovered. *Evidence:* o/s-58-feet-west,
o/s-59-jumpover, o/s-73-fallen, o/s-81-south-arcade,
c/stage-stair-grapple.webm, c/stage-road-edge-hop, c/stage-under-city,
c/staging-play-states.txt.

**P5 Stability: 3** (opus 3, codex 3). *Strength:* Staging ran the whole
circuit with no console errors and no falls through the world, and
rejoined a saved stair position after a transient reconnect. *Weakness:*
The local `wildshard dev` build froze the player and the crowd on every
load in both lanes (linked SDK 0.9.1 against a pinned 0.9.3), went blank
once and stopped listening, its "Exit to title" 404ed, and its walk
proof returned nothing in four minutes. On staging a live resize to
landscape stalled rendering, and the Desktop graphics tier stuck on
Reloading, then Loading. *Evidence:* o/d-01-spawn, o/d-05-walk,
o/l-03-landscape, c/local-retry-movement.json, c/local-walk-proof.log,
c/stage-desktop-reload-stalled, c/stage-portrait-touch-idle.

**P6 Frame rate: ?** (opus ?, codex ?). *Strength:* Read from the zone's
perf readout: desktop 1440×900 at 60 fps, a 16 ms frame (slow 22 ms),
159 draws and 1.6-1.8 M triangles; phone tier at 402×874, a 33 ms frame
(its 30 fps budget), 138 draws and 1.0 M triangles. A six-second
landscape sample averaged about 60 rAF/s with 105 draws, about 525 k
triangles and about 260 MB of JS heap. *Weakness:* None of it is the
phone's: shared desktop Chromium under load from other reviewers, and
the overlay's FPS line held stale data around pause and reload. The
build log shows props tiles far over their caps (one at 357 k triangles
and 61 draws), and the overlay showed a 1.1 GB memory figure.
*Evidence:* c/headless-frame-sample.json, c/stage-phone-perf-overlay,
c/stage-phone-perf-overlay.txt, opus dev.log.

**P7 Sanity check of done: 1** (opus 0, codex 2). *Strength:* A fresh
guest can enter, ride to the road deck and back, and reach the upper
stairs. The zone's own QA (test/ci/product-play.test.mjs) covers routes
and resume, and staging resumed a stair pose after a reload. *Weakness:*
The boss run and the zone-complete moment are missing, not unseen: there
is no boss and no completion. Death and restart were not seen (a road
drop took HP to 93 and recovered) and the zone's QA holds no record of
them; even the two feats did not toast for opus. *Evidence:*
c/stage-return-landing, c/stage-road-edge-hop, c/hand-play.md,
c/source-audit.md, opus play log.

## Category scores

| Category                  | Score | `?` count |
|---------------------------|------:|----------:|
| G Graphics                |  5.83 |         0 |
| W Zone, content, world    |  2.25 |         0 |
| M Good and fun MMO        |  2.25 |         0 |
| A Animated and detailed   |  1.71 |         1 |
| U UI and HUD              |  3.30 |         1 |
| P Polished, no slop       |  2.67 |         1 |
| **Overall**               |  3.00 |         3 |

A `?` row is left out of its category's mean. The overall score is the
mean of the six category means, before rounding.

## W9 timings

Game-clock time on staging, tool pauses and loads left out. Codex timed
the full 15 minutes; opus timed about 11 minutes over five sessions,
because the browser was killed four times from outside the lane. A
notice is something new to look at or hear about (the pilot anchor);
repeats, menus and failed inputs are not counted.

| Window       | Lane  | Notices | Interact. | Set pieces |
|--------------|-------|--------:|----------:|-----------:|
| 0:00-4:00    | opus  |       8 |         3 |          0 |
| 4:00-11:00   | opus  |       2 |         1 |          0 |
| 0:00-5:00    | codex |      10 |         3 |          2 |
| 5:00-10:00   | codex |       3 |         1 |          1 |
| 10:00-15:00  | codex |       2 |         0 |          0 |
| Mean, codex  |       |    60 s |     225 s |      300 s |
| Band         |       | 20-40 s |  60-120 s |  300-900 s |

Opus's working interactions were the portal ride, the hoverboard, a sent
chat line and the grapple arming, plus seven grapple misses. Codex's
were the portal out and back, the board descent and one stair zip. Codex
counted the portal ride, the stair reveal and the first zip as its three
set pieces; none is an event, fight, boss or happening, so the merge
reads the set-piece rate as at best one small moment per five minutes,
and none after minute eight.

Read together: notices are in band for the first four to five minutes,
then fall to about one a minute; interactions run at one per three to
four minutes, below the band; the session never ebbs back up.

## Disagreements

| Id  | Opus | Codex | Merged | Settled by                         |
|-----|-----:|------:|-------:|------------------------------------|
| W1  |    3 |     6 |      4 | same opening seen; way not clear   |
| W7  |    3 |     7 |      5 | grapple works from a locked ring   |
| W12 |    4 |     8 |      6 | no lane landed the Well crossing   |
| M8  |    4 |     7 |      6 | grapple works; stops, no climbing  |
| M10 |    5 |     8 |      7 | audio.ts read; coverage only       |
| M12 |    2 |     ? |      2 | boss missing, not unseen           |
| A2  |    ? |     5 |      ? | no body seen; camera feel is M8    |
| A7  |    4 |     1 |      1 | crowd clip, frames and crowd.ts    |
| A8  |    1 |     5 |      3 | both captures; no creatures        |
| U1  |    4 |     7 |      4 | both card captures: Signal Dunes   |
| U7  |    3 |     6 |      4 | both lanes' map captures           |

### The grapple: settled from captures and code

Opus fired the Fei Zhua seven times and missed seven; codex says the
stair grapple works. Both are right about what they fired, and no
browser was needed to settle it.

- **It works from a locked ring.** Codex's state trace
  (`c/staging-play-states.txt`) has the player at the stair foot (18.04,
  125.02, 5.90). Z arms it ("GRAPPLE READY · JUMP TO FIRE"), Space shows
  the shard's own "◆ LOCKED · JUMP" chip, mid-flight the player is at y
  129.22 rising at 18 m/s, and it lands at (26.08, 127.47, 5.06): 8 m
  along and 2.45 m up, with no movement key held.
  `c/stage-stair-grapple.webm` and the `c/stage-stair-hook-lock`,
  `-flight` and `-land` frames show the chip and the gold claw in
  flight, and the view arriving higher up the stair.
- **Every miss fired with no ring locked.** In all seven of opus's shots
  (`o/s-40` to `o/s-69`) and in codex's Well shot at (0.91, 125.02,
  13.92) and its upper-market retry, the HUD showed READY but never the
  LOCKED chip, and the player never moved; where the toast was caught it
  read "GRAPPLE MISSED · REELING". Codex's draft calls the Well shot a
  "confirmed lock", but its own trace shows only READY, which means
  armed.
- **The code agrees.** `src/data/grappleProfile.json` lets the claw bite
  only a ring 2.5-38 m away inside an aim window, and puts a guard cap
  over the Well (clearance plane z 11.2, top 128.2) that stops a walk or
  a jump. The shard's CI test `test/ci/well-crossing.test.mjs` lands the
  crossing headless: from the south rim, lock the ring over the humped
  timber bridge, and the Fei Zhua lifts over the cap, lands on the deck
  and files Over the Well once.
- **Verdict.** The grapple works. What fails is finding it: READY shows
  when no ring is in reach, the Well's rings are hard to find from the
  rim, and neither lane landed the signature crossing in play. W7, W12
  and M8 rise from opus's scores but stop short of codex's; the missed
  shots move from a broken mechanic to misleading feedback in the
  fix-first list.

### The other rows

- **W1** (3 / 6 to 4): Both lanes saw the same opening: a strong vista
  and portal, and no goal, giver or tracker. Codex's 6 credited the draw
  forward and opus's 3 the missing way. The row asks for a hook and a
  clear way, and only the hook is there, so 4.
- **W7** (3 / 7 to 5): Opus's 3 rested on the grapple never connecting,
  which the stair zip disproves. But the Well crossing never landed in
  play, and there are no races or puzzles, so codex's 7 (solid) is too
  high; 5.
- **W12** (4 / 8 to 6): Both see clear pillars and a real signature
  view. The signature moment, the Well crossing, did not happen for
  either lane; the stair zip is real. 6 sits between.
- **M8** (4 / 7 to 6): The working grapple lifts opus's 4. Crowd and
  prop stops, a promise of READY that didn't hold at the Well, and no
  climbing keep it below codex's 7.
- **M10** (5 / 8 to 7): Read `src/generators/audio.ts` at the SHA:
  footsteps by surface, Jian cues and five Fei Zhua cues exist, so
  opus's "no SFX for the grapple" is wrong. There is no rain, crowd or
  mover layer beyond the beds, and the fight slot has no fight, so 7 for
  coverage.
- **M12** (2 / ? to 2): Codex left it `?` because no boss exists. As
  with P7, the boss is missing, not unseen, and both lanes played the
  zone out, so it is scored, low. Jake's own play overrules it.
- **A2** (? / 5 to ?): Codex's 5 scored how the camera moves, which is
  M8. Neither lane saw the player's body in first person, so the
  animation is unmeasured and the row stays `?`.
- **A7** (4 / 1 to 1): Opus said the crowd walks routes. Codex's 12.6 s
  crowd clip, compared at 0.5 s and 12 s, shows every figure in place;
  the stair grapple clip shows the same; and source deals the crowd out
  as instanced posed figures (`src/generators/crowd.ts`). Only the
  train, gondola and drones move (`src/behaviour/movers.as`), and they
  are not NPCs. Codex's 1 stands.
- **A8** (1 / 5 to 3): Both lanes' captures show only the board's
  glowing nose. Codex's tilt and glide on the stair descent is real
  motion, and there are no creatures at all, so 3.
- **U1** (4 / 7 to 4): Both lanes' card captures (`o/s-04-zonecard`,
  `c/staging-card-phone`) caption Nine Dragon's art "SIGNAL DUNES ·
  DESERT DUNES AT DUSK". Codex's 7 credited a Nine Dragon name the
  capture doesn't show; with the shared title and the DEV chip, opus's 4
  stands.
- **U7** (3 / 6 to 4): Opened both lanes' map captures. The map system
  works (neighbours, zoom, legend, you-arrow), but the zone's own tile
  has no labels, pins, POIs or fog, so 4.

Rows within 2 took the score the stronger evidence supports. P7 (0 / 2)
took 1 by the pilot anchor: the boss run and the zone-complete moment
are missing, death and restart unseen, and a fresh guest's entry, travel
and resume were seen.

## Launch

1. Scratch copy: `git archive ef30ac6 | tar -x -C
   tmp/zone-review/nine-dragon-wildshard-<lane>/src`, with
   `node_modules` linked to the zone repo's own. Worked.
2. `pnpm exec wildshard dev src 5320` (opus) and `... 5321` (codex)
   built and served `http://127.0.0.1:<port>/?skipintro`, but **the
   player froze** on every load and the walk proof (`pnpm exec wildshard
   prove src ../market.walk.mjs --base ...`) returned nothing. The
   linked tree is SDK 0.9.1; the SHA pins 0.9.3. Not usable for play.
3. **What worked:** staging. `https://staging.wildshard.io`, then Zone
   Select, the Nine Dragon Stack card (captioned Signal Dunes), Enter
   Zone. `https://staging.wildshard.io/?tier=phone&touch=1` gives the
   phone HUD; `?tier=desktop` stalled on Loading.
4. Browser: `agent-browser --session <session> --webgpu`. `agent-browser
   keydown` sends no key code, so keys went through Playwright's
   `connectOverCDP` on the same browser (opus) or DOM events with full
   key codes (codex). Viewports: desktop 1440×900, phone portrait
   402×874, phone landscape 874×402.
5. This merge started no server and no browser: the grapple and the
   other splits were settled from the lanes' captures and the shard's
   code.

## Top five strengths

1. A style of its own that lands at range: ink outlines, neon on wet
   granite, rain, umbrellas and landscape-scroll banners over a vertical
   canyon (o/diag-hide-g0, o/s-38-hookscan, c/stage-first-look).
2. Light with real depth: neon on wet paving, warm windows in cool rain,
   and fog down the Well; the Well from the south rim is a signature
   view (o/s-60-rimB, c/stage-stair-overlook).
3. Traversal with real height: a 21 m stair climb, a hoverboard descent
   at about 14 m/s and a two-way portal to a road deck far below
   (c/stage-stair-descent, c/stage-return-landing).
4. A grapple that changes the route when it locks: the Fei Zhua lifts
   the player 8 m along and 2.45 m up the stair, with a full
   claw-and-filament effect chain (c/stage-stair-grapple.webm).
5. A sound plan per place (market, Well and fight music, two beds,
   lantern hum, footsteps by surface, grapple cues) and a quiet desktop
   HUD with one toast slot, both waiting for content
   (src/generators/audio.ts, o/s-07-walk).

## Top ten gaps (ranked by what fixing them would add to W and M)

1. No content: no quests, NPCs who talk, enemies, levels, loot or boss
   (W3-W6 and M2-M7 at 0-1). A main quest through the six named places,
   a fight per band and a boss over the Well is the zone's missing half.
2. No hub: make the market's cook and stall-keepers givers and vendors,
   and add a contract board (M3, M4, M5).
3. The Well crossing doesn't land in play: show the rings from the rim,
   and say READY only when a ring is in reach, so the signature moment
   happens (W7, W12, M8).
4. No happenings or set piece: a timed event (a lantern festival, a
   chase over the Well), a fail branch and a signal seen from afar (W9,
   W11, M11).
5. The grey slab viewmodel covers the top of every frame on every device
   and kills the first impression (G1, P1, A1).
6. No third-person camera (D35) and no ranged weapon, so no draw or aim
   toggle (M9, A2).
7. A small, dead-ended walkable area: the stair-street and the street
   dead-end, the rim is reached only by vaulting a rail, and the posed
   crowd and stale avatars body-block the paths (W2, W10).
8. No quest HUD or log and no map labels: J is a dead key; label the six
   places and pin the portal and rings (W1, U7, U9).
9. The crowd is posed statues: give a few named people routines, talk
   and reactions (M1, A7).
10. The edges and the road deck break the vertical-city illusion: pale
    sky, floating tiles, flat walls, bare panels (G4, P3).

## Fix-first list

- P1 = 2: the grey untextured Neon Jian viewmodel slab across the view
  (o/s-07-walk, o/diag-hide-g0, o/s-77-swing3,
  c/stage-jian-and-dodge.webm).
- P7 = 1: no boss and no zone-complete moment; death and restart
  unverified, with no QA record.
- Broken: the local `wildshard dev` build freezes the player and the
  crowd, its "Exit to title" is a 404, and the walk proof returns
  nothing; recheck with the pinned SDK 0.9.3
  (c/local-retry-movement.json, o/d-05-walk).
- Misleading: the grapple says "READY · JUMP TO FIRE" with no ring in
  reach, and every Well shot in both lanes missed; the crossing passes
  headless (test/ci/well-crossing.test.mjs), so the gap is in showing
  and aiming at rings in play.
- Broken: J is listed in Controls as the Journal and opens nothing.
- Broken: the Lantern Square feat showed no toast on two portal rides;
  check that it files.
- Broken: a live portrait-to-landscape resize stalls the renderer
  (o/l-03-landscape), and staging's Desktop graphics tier sticks on
  Reloading (c/stage-desktop-reload-stalled).
- Mislabels: the grapple is named "NINE DRAGON STACK" in Gear, and the
  Zone select card captions Nine Dragon as "SIGNAL DUNES" (platform).

## Verdict

Nine Dragon Stack is not a fun MMO zone at the bar. It is a beautiful,
playable diorama: from the rail and the Well's rim it has one of the
most distinctive looks of any zone, a rain-soaked neon tenement canyon
with an umbrella crowd, and its stair, board, portal and Fei Zhua let
you play with its height. But it has none of a zone's content: no
quests, no one to talk to, nothing to fight, no levels, loot, boss or
end, and the crowd is posed scenery. The grapple works from a locked
ring, yet neither reviewer could land its signature crossing over the
Well, because READY shows with no ring in reach. A grey untextured
viewmodel slab hides the top of every frame, the camera is first person
only, and the local dev build freezes the player. What stops it is the
content: fill the market with givers and vendors, run a quest line with
a fight per band through the six named places, end it with a boss over
the Well, make the rings findable, and fix the viewmodel. The look is
already there to carry that.

```json
{
 "zone": "Nine Dragon",
 "side": "wildshard",
 "sha": "ef30ac6350f26b744fd8af7fad6373dab1178e38",
 "author": "merged",
 "scores": {
  "G1": 6,
  "G2": 6,
  "G3": 7,
  "G4": 5,
  "G5": 5,
  "G6": 6,
  "W1": 4,
  "W2": 3,
  "W3": 0,
  "W4": 0,
  "W5": 0,
  "W6": 0,
  "W7": 5,
  "W8": 2,
  "W9": 3,
  "W10": 4,
  "W11": 0,
  "W12": 6,
  "M1": 4,
  "M2": 0,
  "M3": 1,
  "M4": 2,
  "M5": 0,
  "M6": 0,
  "M7": 1,
  "M8": 6,
  "M9": 2,
  "M10": 7,
  "M11": 2,
  "M12": 2,
  "A1": 1,
  "A2": null,
  "A3": 2,
  "A4": 0,
  "A5": 0,
  "A6": 5,
  "A7": 1,
  "A8": 3,
  "U1": 4,
  "U2": 4,
  "U3": 5,
  "U4": null,
  "U5": 3,
  "U6": 4,
  "U7": 4,
  "U8": 3,
  "U9": 0,
  "U10": 3,
  "U11": 3,
  "P1": 2,
  "P2": 3,
  "P3": 3,
  "P4": 4,
  "P5": 3,
  "P6": null,
  "P7": 1
 },
 "opus": {
  "G1": 5,
  "G2": 6,
  "G3": 6,
  "G4": 5,
  "G5": 4,
  "G6": 5,
  "W1": 3,
  "W2": 2,
  "W3": 0,
  "W4": 0,
  "W5": 0,
  "W6": 0,
  "W7": 3,
  "W8": 1,
  "W9": 2,
  "W10": 3,
  "W11": 0,
  "W12": 4,
  "M1": 5,
  "M2": 0,
  "M3": 0,
  "M4": 2,
  "M5": 0,
  "M6": 0,
  "M7": 0,
  "M8": 4,
  "M9": 2,
  "M10": 5,
  "M11": 1,
  "M12": 2,
  "A1": 1,
  "A2": null,
  "A3": 1,
  "A4": 0,
  "A5": 0,
  "A6": 5,
  "A7": 4,
  "A8": 1,
  "U1": 4,
  "U2": 3,
  "U3": 5,
  "U4": null,
  "U5": 2,
  "U6": 4,
  "U7": 3,
  "U8": 3,
  "U9": 0,
  "U10": 3,
  "U11": 3,
  "P1": 2,
  "P2": 3,
  "P3": 3,
  "P4": 4,
  "P5": 3,
  "P6": null,
  "P7": 0
 },
 "codex": {
  "G1": 7,
  "G2": 8,
  "G3": 7,
  "G4": 5,
  "G5": 6,
  "G6": 7,
  "W1": 6,
  "W2": 4,
  "W3": 0,
  "W4": 0,
  "W5": 0,
  "W6": 0,
  "W7": 7,
  "W8": 3,
  "W9": 3,
  "W10": 5,
  "W11": 0,
  "W12": 8,
  "M1": 4,
  "M2": 0,
  "M3": 2,
  "M4": 1,
  "M5": 0,
  "M6": 1,
  "M7": 2,
  "M8": 7,
  "M9": 3,
  "M10": 8,
  "M11": 2,
  "M12": null,
  "A1": 2,
  "A2": 5,
  "A3": 3,
  "A4": 0,
  "A5": 0,
  "A6": 5,
  "A7": 1,
  "A8": 5,
  "U1": 7,
  "U2": 5,
  "U3": 5,
  "U4": null,
  "U5": 4,
  "U6": 5,
  "U7": 6,
  "U8": 4,
  "U9": 0,
  "U10": 3,
  "U11": 4,
  "P1": 2,
  "P2": 4,
  "P3": 4,
  "P4": 5,
  "P5": 3,
  "P6": null,
  "P7": 2
 },
 "notes": {
  "G1": {
   "s": "The Jiehua Neon style is its own and lands from the first frame at range: ink outlines, wet granite with neon streaked across it, umbrellas in the rain, the cinnabar paifang and landscape-scroll banners strung over a deep canyon of tenements. With the viewmodel hidden, the spawn frame is a real wow.",
   "w": "A huge flat grey untextured slab, the Neon Jian viewmodel drawn at the wrong scale, covers 25-45 % of the top of every frame on desktop, portrait and landscape, and changes shape on a swing. The first frame a player sees is half grey, and from some angles the grade washes the distant towers out.",
   "e": "o/diag-hide-g0, o/s-07-walk, o/p-12-portrait-touch, o/l-05-landscape-fresh, o/s-77-swing3, c/stage-first-look, c/stage-beyond-gate, c/stage-jian-and-dodge.webm"
  },
  "G2": {
   "s": "At range and at walking height the dressing is dense: facades with lit windows, balconies, laundry and AC units, calligraphy signs, lantern strings, carved rails, lion guardians, canopy trim, layered roof tiles, noodle and mahjong stalls and steam.",
   "w": "Up close it thins: flat single-colour orange and salmon planes, low-poly cube plants, blotchy wall textures, a black void doorway at the stair top, and faceted stone lions and finials. Storefronts beyond the gate repeat at regular intervals, and side views show flat or streaked surfaces behind the strong fronts.",
   "e": "o/s-18-gate, o/s-26-stall-E, o/s-38-hookscan, o/s-19-gate2, o/s-31-stair4, o/s-33-stairtop-north, c/stage-first-look, c/stage-gate-clear, c/stage-beyond-gate, c/stage-storefront-interact"
  },
  "G3": {
   "s": "Light is the zone's strongest asset: multicoloured neon streaks across the dark wet paving, warm windows and lanterns against cool rain pick out people and stairs, and fog and haze layer the Well and the crossings into readable depth. The grade is consistent.",
   "w": "Screen-space reflections break into blocky black stair-steps on the floor. The sky at the zone's edges is a flat pale wash, the road deck and the street end flatten toward grey, contact shadows are weak close up, and the grey viewmodel hides lit architecture at the top of the frame.",
   "e": "o/s-06-loading2, o/s-26-stall-E, o/s-58-feet-west, o/s-33-stairtop-north, c/stage-first-look, c/stage-stair-overlook, c/stage-street-limit, c/stage-road-deck"
  },
  "G4": {
   "s": "The authored views are framed: spawn down the balustrade to the gate, the lantern street through the paifang to a vanishing point, the Well from the south rim, and the stair landing looking back over the square.",
   "w": "The edges fall apart: south and west show an empty pale sky with other grid tiles floating in it and flat salmon and purple walls, and the portal drops you on a bare grey road deck with long flat stretches. The first-person slab cuts into the top of every view, even while turning.",
   "e": "o/s-18-gate, o/s-60-rimB, o/s-32-stairtop-view, o/s-54-south-edge, o/s-55-southwest-edge, o/s-71-hover-move, o/s-22-portal-after, c/stage-gate-clear, c/stage-stair-overlook, c/stage-road-deck"
  },
  "G5": {
   "s": "The tight market crowd, the long straight neon street, the lit stair flights and the deep cool void of the Well read differently at a glance by silhouette and density.",
   "w": "These are precincts of one fragment: one neon tenement city in rain, one time of day and one material palette everywhere. The long street repeats its lighting and facade rhythm, and the upper stair-street just goes duller.",
   "e": "o/s-26-stall-E, o/s-32-stairtop-view, o/s-60-rimB, o/s-73-fallen, c/stage-first-look, c/stage-beyond-gate, c/stage-stair-foot, c/stage-desktop-over-well"
  },
  "G6": {
   "s": "Drizzle, steam over the stalls, wet-road reflections and the portal's swirling cyan-magenta ring fit the style. The Fei Zhua has a full chain of effects: a cyan filament, a gold dragon claw in flight, and lock, cast and landing feedback.",
   "w": "There is no combat, so no hit, spell or death effects exist, and the Jian's swing reads poorly through the grey slab. There is no fire or water effect, and the rain and wet sheen never change.",
   "e": "o/s-07-walk, o/s-20-portalface, o/s-41-grapple-fire, o/s-66-g6-fire, c/stage-square-side, c/stage-stair-grapple.webm, c/stage-jian-and-dodge.webm"
  },
  "W1": {
   "s": "The hook is the vista: you spawn on a rain-soaked rail above a vertical city, the gate and market draw you forward and the stair is a short turn away. The glowing ring gives a road-deck trip and a working return within the first minutes.",
   "w": "The way is not clear: there is no objective, prompt, giver or tracker, and the only hint is the voice-chat tip. The portal is found by walking into it, the grapple is taught only in the Gear and Controls screens, and the Journal key does nothing.",
   "e": "o/s-06-loading2, o/s-17-journal, c/stage-first-look, c/stage-return-landing, c/stage-gear-portrait, c/stage-controls, c/staging-play-states.txt"
  },
  "W2": {
   "s": "Six places are named in source, and the square, the night market, the gate and its 120 m lantern street, the stair-street, the rim walk, a south arcade and the road deck are walkable. Height and the visible Well levels make the fragment feel bigger than its footprint.",
   "w": "The walkable part is a small cross with hard ends: the stair-street stops at a black door and a short landing, the street ends at z -120.6 with no destination, and the Well galleries are reached only by the grapple. There is no level-range content behind any of it.",
   "e": "o/s-11-map2x, o/s-31-stair4, o/s-73-fallen, c/stage-map-portrait, c/stage-street-limit, c/stage-stair-landing, c/source-audit.md"
  },
  "W3": {
   "s": "None as quests. The ledger holds two one-off feats, Lantern Square for a portal ride and Over the Well for a grapple crossing, each tied to an action in the world.",
   "w": "There is no main quest, side quest or turn-in. The live quest and adventure arrays stayed empty through 15 minutes, and J opens no journal.",
   "e": "o/s-17-journal, c/stage-journal-attempt, c/source-audit.md, src/data/ledger.json (zone repo)"
  },
  "W4": {
   "s": "None. The opening walk is safe, which leaves time to learn the movement tools.",
   "w": "state() lists no creatures, the manifest's species, encounters and spawns are empty, and the README says \"no creatures yet\". There are no bands, rares or elites.",
   "e": "c/source-audit.md, c/staging-play-states.txt, opus play log"
  },
  "W5": {
   "s": "None. The gate and the stair landing are clear scene changes that could frame an encounter.",
   "w": "There is no final boss and no named elite, so there is no entrance, fight or end state to play.",
   "e": "c/source-audit.md, c/stage-gate-clear, c/stage-stair-landing"
  },
  "W6": {
   "s": "None in the city. The Jian swings and dodges on demand, and source holds a timed grapple practice course (grappleCourse.json, practiceCard.json).",
   "w": "There are no arenas, waves, contracts or hunts, and the practice course was not offered anywhere in play, staging's Developer mode included.",
   "e": "c/stage-jian-and-dodge.webm, c/stage-dev-zone-card, c/stage-dev-debug, c/source-audit.md"
  },
  "W7": {
   "s": "Three traversal toys work, plus the vistas: the Fei Zhua zipped the player 8 m along and 2.45 m up the stair from a locked ring, the hoverboard mounts at once and descends the stair at about 14 m/s, and the two-way portal swaps the square for a road deck far below.",
   "w": "The grapple's signature use, a crossing over the Well, did not land in either lane's play: every Well and open-air shot (opus 7 of 7, codex's Well and upper-market tries) fired with no ring locked and never moved the player. The board runs into the boundary walls, and there are no races or puzzles once the toys are tried.",
   "e": "c/stage-stair-grapple.webm, c/stage-stair-hook-lock, c/stage-stair-hook-land, c/stage-stair-descent, c/stage-return-landing, c/stage-well-grapple.webm, o/s-41-grapple-fire, o/s-45-g2-zip, o/s-66-g6-fire, o/s-71-hover-move"
  },
  "W8": {
   "s": "Climbing the stair-street, turning round at its landing and vaulting the balustrade onto the rim walk reward you with views. The ring reveals the road deck and the under-city, and the ledger holds two named feats.",
   "w": "There are no secrets, caches or finds, and nothing at the street's end. The Lantern Square feat showed no toast on either of opus's rides, and nothing helps you choose a grapple route that leads anywhere.",
   "e": "o/s-32-stairtop-view, o/s-60-rimB, c/stage-stair-overlook, c/stage-under-city, c/stage-street-limit, c/stage-gear-portrait"
  },
  "W9": {
   "s": "The first four to five minutes sit inside the notice band: the gate, umbrellas, mahjong, ring, road deck, stair flights, overlook and the lantern canyon arrive about every 30 s, and the first stair zip adds a second burst.",
   "w": "After about minute five the zone has little new: about one notice a minute overall, an interaction every 3-4 minutes, and no event, fight or boss as a set piece. The late minutes are repeated portal, board and hook attempts (W9 table).",
   "e": "W9 table; c/hand-play.md, c/staging-play-states.txt, opus play log"
  },
  "W10": {
   "s": "The square's paths read, the open stair climbs cleanly from y 125 to y 146, the ring teleports both ways, and after sidestepping the hawker stand you can walk the gate and the whole street.",
   "w": "Posed crowd figures and stale player avatars block like walls, at spawn too, and an invisible wall runs along the balustrade, so the rim is reached only by vaulting it. The rim approach stopped against narrow collision bands twice, the stall stops a straight walk at z -1, and the stair-street and the street both dead-end.",
   "e": "o/s-28-stair-up, o/s-32-stairtop-view, o/s-81-south-arcade, o/s-82-south2, o/l-05-landscape-fresh, o/s-58-feet-west, o/s-59-jumpover, o/s-31-stair4, c/staging-play-states.txt, c/stage-street-limit"
  },
  "W11": {
   "s": "None as happenings. Rain and the portal make the square feel active, and source has a separate timed practice course.",
   "w": "There is no timer, no fail branch and no event signalled from afar. The rain never changes, and the portal is not a public happening.",
   "e": "c/source-audit.md, c/hand-play.md, opus play log"
  },
  "W12": {
   "s": "The pillars are clear and belong to one idea: the vertical neon city, the Yamen Well and the Fei Zhua. The Well from the south rim is a real signature view, and locking a stair hook and rising onto the next flight under lanterns is the strongest playable form of it.",
   "w": "The signature moment, a grapple crossing over the Well, did not happen in either lane's play, though the shard's own CI lands it headless. With no quests, inhabitants or encounters behind it, the identity rests on looks and one zip.",
   "e": "o/s-60-rimB, o/s-73-fallen, o/s-66-g6-fire, c/stage-stair-grapple.webm, c/stage-well-grapple.webm, test/ci/well-crossing.test.mjs (zone repo)"
  },
  "M1": {
   "s": "A large umbrella crowd, seated mahjong players and a cook fill the square and the stairs, and other players with nameplates and chat share the zone. Source also animates a monorail train, a cable gondola and drones (src/behaviour/movers.as).",
   "w": "The crowd is posed instanced figures, not walkers: they held their places through a 12.6 s watch and act as solid obstacles. Nobody talks or reacts, there are no events, and some \"players\" were stale copies of the reviewers' own earlier sessions.",
   "e": "o/s-07-walk, o/s-76-swing2, o/l-05-landscape-fresh, o/s-81-south-arcade, c/stage-crowd-watch.webm, c/stage-chat-portrait, src/generators/crowd.ts (zone repo)"
  },
  "M2": {
   "s": "None. The opening is open to anyone, with no level gate.",
   "w": "state() has level: [], and there are no kills, XP, bands, con colours or \"!\" givers.",
   "e": "o/s-12-gear, c/staging-play-states.txt, c/source-audit.md"
  },
  "M3": {
   "s": "Lantern Square is an obvious meeting point, with the ring, the stalls and sheltered groups, and the market looks like a hub.",
   "w": "It is scenery: E or Interact at the noodle stall, a storefront and the crowd opened nothing, and there are no givers, vendors or contract board.",
   "e": "o/s-26-stall-E, c/stage-market-stall-door, c/stage-storefront-interact, c/source-audit.md"
  },
  "M4": {
   "s": "Chat works as a system: it opens from an icon, and a sent line shows as \"Reviewer#6520: hello from the rail\".",
   "w": "No quest can be accepted, tracked or turned in, and there is no shop to buy or sell in.",
   "e": "o/p-14-portrait-chat, o/p-15-chat-sent, c/stage-chat-portrait, c/stage-journal-attempt"
  },
  "M5": {
   "s": "The Gear view makes the starting sword and tools easy to identify.",
   "w": "The pack is 0 / 12 with nothing to fill it. There is no drop, currency, sink or upgrade.",
   "e": "o/s-13-pack, c/stage-pack-portrait, c/source-audit.md"
  },
  "M6": {
   "s": "The portal ride and the first stair zip are two short payoffs in a walk.",
   "w": "There is no fight, reward or growth. A 15-minute session ends with the starter loadout and health it began with.",
   "e": "c/hand-play.md, c/stage-stair-grapple.webm, opus play log"
  },
  "M7": {
   "s": "The Jian has a light and a charged heavy input and a distinct dodge that moves the player, and Controls list lock-on options.",
   "w": "There is nothing to fight, so swings hit air and scenery, and no telegraph, pressure, attacker limit or off-screen warning can be judged.",
   "e": "o/s-75-swing1, o/s-76-swing2, o/s-77-swing3, c/stage-jian-and-dodge.webm, c/stage-controls"
  },
  "M8": {
   "s": "Walking is about 4.3 m/s and sprinting about 7 m/s, the jump clears the balustrade, dodge moves you and stairs step cleanly. The hoverboard mounts at once and reaches about 14 m/s on the stair descent, and the grapple zips from a locked ring onto higher treads.",
   "w": "Posed crowd figures, props and rails cause silent stops, and the Well-side \"READY\" prompt promises a traversal that never came. There is no climbing, and the board makes the fragment feel small.",
   "e": "c/staging-play-states.txt, c/stage-stair-descent, c/stage-stair-grapple.webm, c/stage-portrait-touch-hover, o/s-59-jumpover, o/s-71-hover-move, o/s-81-south-arcade"
  },
  "M9": {
   "s": "Mouse look and the phone look pad steer promptly and smoothly, the crosshair is clean, and settings expose sensitivity, swing sensitivity and lock-follow options.",
   "w": "The camera is first person only, so D35's third-person camera and its swaps are missing. The loadout has no ranged weapon, so the draw to first person and the right-click aim toggle can't be tried, and a grey slab sits in the view.",
   "e": "o/s-07-walk, o/s-09-lookdown, o/s-76-swing2, c/stage-controls, c/stage-gear-portrait"
  },
  "M10": {
   "s": "Coverage only (the sound is `?` until Jake listens), and it is broad: market, Well and fight music slots, two ambience beds with a distance crossfade, a positional lantern hum, a gust chime by the Well, footsteps by surface (wood, metal, stone), Jian swing, heavy and surface hits, five Fei Zhua cues (fire, bite, reel, dock, zip), and chunk, death and pickup stings.",
   "w": "The fight slot has no fights to play over, a flesh hit routes to an unhandled voice, and no rain, crowd or mover sound is listed beyond the beds. Settings credits the music and SFX to generators (MiniMax, MOSS, Stable Audio).",
   "e": "src/generators/audio.ts (zone repo), c/source-audit.md, c/local-dev.log, opus dev.log, o/s-80-sound"
  },
  "M11": {
   "s": "Constant rain sets the mood, the road portal gives the fragment a place in the world, and two feats are a reason to try it again.",
   "w": "There is no day and night, no change of weather, no rotating event or reset, and no third reason to come back. The feats did not toast in opus's play.",
   "e": "c/hand-play.md, c/source-audit.md, c/stage-road-deck, opus play log"
  },
  "M12": {
   "s": "The city and the stair zip make you want to see what comes next, and give Nine Dragon a reason to sit beside the other zones.",
   "w": "There is no boss to finish and no loop to keep you: both lanes ran out of new things within five to ten minutes. The boss is missing, not unseen, so the row is scored low rather than `?`; Jake's own play overrules it.",
   "e": "c/hand-play.md, c/stage-stair-grapple.webm, both lanes' whole play"
  },
  "A1": {
   "s": "The Jian, the grapple and the board have named slots and illustrations, a hand rig exists in the camera, and the board's cyan shell shows below the camera when ridden.",
   "w": "In first person the player's own model is a giant flat grey untextured slab that hides the weapon and the hands. No full player body is ever seen, and other players see a generic blocky low-poly avatar, off the zone's style.",
   "e": "o/s-07-walk, o/diag-hide-g0, o/s-77-swing3, o/l-05-landscape-fresh, c/stage-gear-portrait, c/stage-stair-descent"
  },
  "A2": {
   "s": "Starts and stops respond at once, walk, jump and dodge move the camera differently, and a grapple landing shows a clean change of height. That camera-side feel is scored under M8.",
   "w": "The camera is first person only, and neither lane ever saw the player's body, so foot planting, turns, slopes and climbs can't be judged.",
   "e": "c/staging-play-states.txt, c/stage-portrait-touch-jump, c/stage-stair-grapple.webm, o/s-07-walk"
  },
  "A3": {
   "s": "Light, a charged heavy and dodge have different movement and timing, and a sweep across the screen is visible.",
   "w": "What moves on a swing is the grey slab, which hides the blade's path. There is no hit-stop, reaction or death, because there is no target.",
   "e": "o/s-75-swing1, o/s-76-swing2, o/s-77-swing3, c/stage-jian-and-dodge.webm"
  },
  "A4": {
   "s": "None. The crowd's silhouettes show a style that enemies could share.",
   "w": "Missing: there are no enemies.",
   "e": "c/source-audit.md, opus state() creatures []"
  },
  "A5": {
   "s": "None.",
   "w": "Missing: there is no enemy idle, move, telegraph, hit or death to judge.",
   "e": "c/source-audit.md, opus state() creatures []"
  },
  "A6": {
   "s": "The crowd is on style: ink-outlined figures in long coats, uniforms and flat caps under black, blue, oxblood and paper umbrellas, seated mahjong players and a cook, each telling a story by pose and prop at street distance.",
   "w": "Up close they are crude: faceted low-poly faces, slab coats and a repeated set of umbrella silhouettes. None is a named, recognisable individual.",
   "e": "o/s-07-walk, o/s-19-gate2, o/s-28-stair-up, o/s-81-south-arcade, c/stage-first-look, c/stage-desktop-over-well"
  },
  "A7": {
   "s": "The poses imply walking, sheltering and mahjong play, and that reads from a distance.",
   "w": "The figures are instanced poses with no animation: they held still through a 12.6 s watch and on the stair through the grapple clip. There is no talk, routine or reaction, and they block you rather than step aside.",
   "e": "c/stage-crowd-watch.webm, c/stage-stair-grapple.webm, src/generators/crowd.ts (zone repo), c/source-audit.md, o/s-81-south-arcade"
  },
  "A8": {
   "s": "The hoverboard has a clean glowing cyan nose, tilts along the stair descent, and its rise, glide and settle differ from walking.",
   "w": "Only the board's front is ever seen, with no rider body, and it is a plain shape. There are no creatures or creature mounts at all.",
   "e": "o/s-71-hover-move, c/stage-stair-descent, c/stage-portrait-touch-hover"
  },
  "U1": {
   "s": "The Zone select card's own hero art is striking and makes the vertical neon city clear before you enter, with a direct Enter Zone.",
   "w": "The title is the shared Wildshard title, not the zone's, with a stray DEV switch and version chip. The card's caption reads \"SIGNAL DUNES · DESERT DUNES AT DUSK\" over Nine Dragon's art in both lanes' captures, and in dev \"Exit to title\" went to a 404.",
   "e": "o/s-01-title, o/s-04-zonecard, c/staging-card-phone, c/stage-phone-title"
  },
  "U2": {
   "s": "Start, Download and Load show separate, honest progress with an elapsed clock and expandable detail. Staging loads in about 10 s, and the phone view says what it is waiting on.",
   "w": "It is a dark status panel with generic copy and little of the city's art or lore. File and program messages read as diagnostics, and the dev one prints \"58 / 179 draws warmed · 50 programs\".",
   "e": "o/s-05-loading, o/p-01-title, c/staging-loading, c/stage-phone-loading"
  },
  "U3": {
   "s": "The desktop HUD is minimal: a minimap, a bag button, chat, a crosshair and one toast slot. HP never shows on the sampled route, and the middle is mostly open while exploring.",
   "w": "The voice-chat hint pops on every entry, desktop chat and mic hold fixed space, and the phone HUD has several labelled permanent controls with a big bottom-centre attack. The grey viewmodel owns the top of the middle, and \"GRAPPLE READY\" shows for shots that then miss.",
   "e": "o/s-07-walk, o/s-44-g2-ready, o/s-45-g2-zip, o/p-12-portrait-touch, c/stage-first-look, c/stage-portrait-touch-clear, c/stage-landscape-touch-clear"
  },
  "U4": {
   "s": "`?` for every lane (pilot anchor). Measured in emulation, portrait 402×874: a move stick, ATTACK about 96 px, a LOOK pad, DODGE and JUMP about 60 px, LOCK, a 38 px-wide side HOVER tab, mic, chat and settings, about seven thumb targets. The move and look pads, jump and hover all worked from pointer input, and LOCK, DODGE and JUMP stay above the look and attack row in both orientations.",
   "w": "Every control carries a text label. The bottom band takes about 15 % of portrait and 25 % of landscape height. In landscape 874×402 ATTACK is about 112 px against the 18 % target of about 72 px, the minimap ring overlaps DODGE and JUMP, and a nameplate draws over SETTINGS. A live portrait-to-landscape resize stalled the renderer; a fresh landscape load was fine.",
   "e": "o/p-12-portrait-touch, o/l-02-landscape, o/l-03-landscape, o/l-05-landscape-fresh, c/phone-portrait-clean.json, c/phone-landscape-clean.json, c/stage-portrait-touch-clear, c/stage-landscape-touch-clear"
  },
  "U5": {
   "s": "The minimap, bag and chat are easy to find at 1440×900, controls and key bindings are reachable in the session, and the HUD stays out of the way.",
   "w": "It is not a full MMO HUD: there is no action bar, target frame, quest tracker, party, buffs or progression. With ?touch=1, desktop shows the phone HUD.",
   "e": "o/s-07-walk, o/s-81-south-arcade, c/stage-desktop-square, c/stage-controls"
  },
  "U6": {
   "s": "It reads at a glance: the grey street plan, a facing arrow, a north mark and pink pins for other players give quick bearings on the square, the stair and the street.",
   "w": "Nothing that matters is shown: no place names, portal, hooks or POIs. Vertical routes flatten into one top-down silhouette, so the Well and the road deck are hard to read.",
   "e": "o/s-07-walk, o/p-12-portrait-touch, c/stage-first-look, c/stage-road-deck"
  },
  "U7": {
   "s": "The map works as a system: neighbouring world cells (Nalati, Night Market) are named, there are fit to 2× zoom steps, a you-arrow and a POI/You legend, and the zoomed zone outlines its T of streets and the stair.",
   "w": "The zone's tile is a dark field with a small grey cross. None of the six named places is labelled, there are no pins or fog, and the legend's POI has none drawn. You can't tell the floor or plan a hook route from it.",
   "e": "o/s-10-map, o/s-11-map2x, c/stage-desktop-world-map, c/stage-desktop-map-zoom, c/stage-desktop-zone-map"
  },
  "U8": {
   "s": "Gear and Pack have clear tabs, a figure outline, the tools on the left and the held Jian on the right, and they are easy to scan.",
   "w": "There are no stats or progression, the Pack is twelve empty cells (huge on desktop), and the grapple is labelled with the zone's name, \"NINE DRAGON STACK\", instead of its own.",
   "e": "o/s-12-gear, o/s-13-pack, c/stage-gear-portrait, c/stage-pack-portrait"
  },
  "U9": {
   "s": "None. Controls list a Journal binding, and the HUD has room for an objective chip.",
   "w": "Missing: no tracker and no log. J opened nothing on desktop or in portrait, and there are no quests to show.",
   "e": "o/s-17-journal, c/stage-journal-attempt, c/stage-desktop-journal-attempt, c/stage-controls"
  },
  "U10": {
   "s": "On the phone chat is an icon that opens a light panel with an empty state, Close, a text field and a mic, and a sent line shows.",
   "w": "On desktop a permanent \"Say something\" field and mic sit in the corner at rest. There is no shop UI.",
   "e": "o/p-14-portrait-chat, o/p-15-chat-sent, o/s-07-walk, c/stage-chat-portrait, c/stage-desktop-square"
  },
  "U11": {
   "s": "In-game dev chrome is mostly hidden, the voice tip can be dismissed, and a jump-to-fire line appears when the grapple is armed, with the Gear text pointing to the same two steps.",
   "w": "The voice hint repeats on every entry, and the Graphics picker pops over the world on the phone. Version, DEV and diagnostic chrome show on title, loading and reconnect, and nothing in play teaches where the grapple's rings are.",
   "e": "o/s-06-loading2, o/p-01-title, o/p-12-portrait-touch, c/stage-first-look, c/stage-portrait-touch-idle, c/stage-stair-hook-lock, c/stage-phone-title"
  },
  "P1": {
   "s": "Most world surfaces are authored and textured, and the gate, stair, square and stalls are built from a consistent set of models.",
   "w": "The grey untextured viewmodel slab is in every frame, sometimes filling much of the screen. Flat single-colour planes at the stair top and the edges, a black void doorway and large undecorated panels on the road deck read as stand-ins.",
   "e": "o/s-07-walk, o/diag-hide-g0, o/s-22-portal-after, o/s-31-stair4, o/s-71-hover-move, c/stage-first-look, c/stage-jian-and-dodge.webm, c/stage-road-deck"
  },
  "P2": {
   "s": "One palette of outlines, lanterns, neon and wet stone holds across the square, the market and the street, and the board and grapple borrow its colours.",
   "w": "Close up the style drifts into cube plants and faceted props, storefronts show long diagonal streaks and isolated flat panels, and the reflections break up. The grey slab and the grapple's \"NINE DRAGON STACK\" label sit outside the style.",
   "e": "o/s-58-feet-west, o/s-31-stair4, o/s-19-gate2, o/s-12-gear, c/stage-storefront-interact, c/stage-jian-and-dodge.webm"
  },
  "P3": {
   "s": "A full turn on the square and on the rim holds up, the stair landing has detail into the distance east and west, and the gate and first market block hold on the walk back.",
   "w": "Turn south or west and the illusion ends in empty sky, floating grid tiles and flat walls. The stair top is a blank wall, the 360° stair orbit shows abrupt blank and repeated faces, and the hard street end and thin road deck show how fast the dressing runs out.",
   "e": "o/s-54-south-edge, o/s-55-southwest-edge, o/s-60-rimB, o/s-73-fallen, o/s-31-stair4, c/contact-desktop.jpg, c/stage-street-limit, c/stage-road-deck"
  },
  "P4": {
   "s": "Nothing jitters or floats: jumping the balustrade lands cleanly, stairs hold both running and the board, a grapple zip lands on solid treads, and you can't fall into the Well.",
   "w": "Crowd figures act as solid walls, and invisible walls stop you over the Well and on the rim approach while velocity still reports input. You can stand on top of the balustrade over the void, and a road-deck rail hop dropped the player below the deck until a walk back recovered.",
   "e": "o/s-58-feet-west, o/s-59-jumpover, o/s-73-fallen, o/s-81-south-arcade, c/stage-stair-grapple.webm, c/stage-road-edge-hop, c/stage-under-city, c/staging-play-states.txt"
  },
  "P5": {
   "s": "Staging ran the whole circuit with no console errors and no falls through the world, and rejoined a saved stair position after a transient reconnect.",
   "w": "The local `wildshard dev` build froze the player and the crowd on every load in both lanes (linked SDK 0.9.1 against a pinned 0.9.3), went blank once and stopped listening, its \"Exit to title\" 404ed, and its walk proof returned nothing in four minutes. On staging a live resize to landscape stalled rendering, and the Desktop graphics tier stuck on Reloading, then Loading.",
   "e": "o/d-01-spawn, o/d-05-walk, o/l-03-landscape, c/local-retry-movement.json, c/local-walk-proof.log, c/stage-desktop-reload-stalled, c/stage-portrait-touch-idle"
  },
  "P6": {
   "s": "Read from the zone's perf readout: desktop 1440×900 at 60 fps, a 16 ms frame (slow 22 ms), 159 draws and 1.6-1.8 M triangles; phone tier at 402×874, a 33 ms frame (its 30 fps budget), 138 draws and 1.0 M triangles. A six-second landscape sample averaged about 60 rAF/s with 105 draws, about 525 k triangles and about 260 MB of JS heap.",
   "w": "None of it is the phone's: shared desktop Chromium under load from other reviewers, and the overlay's FPS line held stale data around pause and reload. The build log shows props tiles far over their caps (one at 357 k triangles and 61 draws), and the overlay showed a 1.1 GB memory figure.",
   "e": "c/headless-frame-sample.json, c/stage-phone-perf-overlay, c/stage-phone-perf-overlay.txt, opus dev.log"
  },
  "P7": {
   "s": "A fresh guest can enter, ride to the road deck and back, and reach the upper stairs. The zone's own QA (test/ci/product-play.test.mjs) covers routes and resume, and staging resumed a stair pose after a reload.",
   "w": "The boss run and the zone-complete moment are missing, not unseen: there is no boss and no completion. Death and restart were not seen (a road drop took HP to 93 and recovered) and the zone's QA holds no record of them; even the two feats did not toast for opus.",
   "e": "c/stage-return-landing, c/stage-road-edge-hop, c/hand-play.md, c/source-audit.md, opus play log"
  }
 },
 "verdict": "Nine Dragon Stack is not a fun MMO zone at the bar. It is a beautiful, playable diorama: from the rail and the Well's rim it has one of the most distinctive looks of any zone, a rain-soaked neon tenement canyon with an umbrella crowd, and its stair, board, portal and Fei Zhua let you play with its height. But it has none of a zone's content: no quests, no one to talk to, nothing to fight, no levels, loot, boss or end, and the crowd is posed scenery. The grapple works from a locked ring, yet neither reviewer could land its signature crossing over the Well, because READY shows with no ring in reach. A grey untextured viewmodel slab hides the top of every frame, the camera is first person only, and the local dev build freezes the player. What stops it is the content: fill the market with givers and vendors, run a quest line with a fight per band through the six named places, end it with a boss over the Well, make the rings findable, and fix the viewmodel. The look is already there to carry that.",
 "top_strengths": [
  "A style of its own that lands at range: ink outlines, neon on wet granite, rain, umbrellas and landscape-scroll banners over a vertical canyon (o/diag-hide-g0, o/s-38-hookscan, c/stage-first-look).",
  "Light with real depth: neon on wet paving, warm windows in cool rain, and fog down the Well; the Well from the south rim is a signature view (o/s-60-rimB, c/stage-stair-overlook).",
  "Traversal with real height: a 21 m stair climb, a hoverboard descent at about 14 m/s and a two-way portal to a road deck far below (c/stage-stair-descent, c/stage-return-landing).",
  "A grapple that changes the route when it locks: the Fei Zhua lifts the player 8 m along and 2.45 m up the stair, with a full claw-and-filament effect chain (c/stage-stair-grapple.webm).",
  "A sound plan per place (market, Well and fight music, two beds, lantern hum, footsteps by surface, grapple cues) and a quiet desktop HUD with one toast slot, both waiting for content (src/generators/audio.ts, o/s-07-walk)."
 ],
 "top_gaps": [
  "No content: no quests, NPCs who talk, enemies, levels, loot or boss (W3-W6 and M2-M7 at 0-1). A main quest through the six named places, a fight per band and a boss over the Well is the zone's missing half.",
  "No hub: make the market's cook and stall-keepers givers and vendors, and add a contract board (M3, M4, M5).",
  "The Well crossing doesn't land in play: show the rings from the rim, and say READY only when a ring is in reach, so the signature moment happens (W7, W12, M8).",
  "No happenings or set piece: a timed event (a lantern festival, a chase over the Well), a fail branch and a signal seen from afar (W9, W11, M11).",
  "The grey slab viewmodel covers the top of every frame on every device and kills the first impression (G1, P1, A1).",
  "No third-person camera (D35) and no ranged weapon, so no draw or aim toggle (M9, A2).",
  "A small, dead-ended walkable area: the stair-street and the street dead-end, the rim is reached only by vaulting a rail, and the posed crowd and stale avatars body-block the paths (W2, W10).",
  "No quest HUD or log and no map labels: J is a dead key; label the six places and pin the portal and rings (W1, U7, U9).",
  "The crowd is posed statues: give a few named people routines, talk and reactions (M1, A7).",
  "The edges and the road deck break the vertical-city illusion: pale sky, floating tiles, flat walls, bare panels (G4, P3)."
 ],
 "fix_first": [
  "P1 = 2: the grey untextured Neon Jian viewmodel slab across the view (o/s-07-walk, o/diag-hide-g0, o/s-77-swing3, c/stage-jian-and-dodge.webm).",
  "P7 = 1: no boss and no zone-complete moment; death and restart unverified, with no QA record.",
  "Broken: the local `wildshard dev` build freezes the player and the crowd, its \"Exit to title\" is a 404, and the walk proof returns nothing; recheck with the pinned SDK 0.9.3 (c/local-retry-movement.json, o/d-05-walk).",
  "Misleading: the grapple says \"READY · JUMP TO FIRE\" with no ring in reach, and every Well shot in both lanes missed; the crossing passes headless (test/ci/well-crossing.test.mjs), so the gap is in showing and aiming at rings in play.",
  "Broken: J is listed in Controls as the Journal and opens nothing.",
  "Broken: the Lantern Square feat showed no toast on two portal rides; check that it files.",
  "Broken: a live portrait-to-landscape resize stalls the renderer (o/l-03-landscape), and staging's Desktop graphics tier sticks on Reloading (c/stage-desktop-reload-stalled).",
  "Mislabels: the grapple is named \"NINE DRAGON STACK\" in Gear, and the Zone select card captions Nine Dragon as \"SIGNAL DUNES\" (platform)."
 ]
}
```
