# Every clean-room still in portrait, landscape and desktop (MV)

> Written by: Claude

> **State:** done, 2026-12-01: every row is done; archived the same
> day.
> Jake: *"hey brasscap media is ready right ?"*, *"so that means you
> can use a subagent to run the media in 3 viewports plan to
> completion ?"*. MV9 closed on his ruling: Cratefall's zone and golden
> in three views, its HUD, combat and features as round two shot
> them. Ask: A30.

Saga: [cleanroom saga](../../docs/plans-jake/CLEANROOM-SAGA/2026-11-26-opus-cleanroom-saga-master-PLAN.md),
phase 1. It follows the
[cleanroom media plan](2026-11-30-opus-cleanroom-media-PLAN.md) (CM),
which made every room's `docs/media/`. Surveyed 2026-12-01, read-only,
against the rooms' checkouts in `~/projects/game-demos/` and the kit
in [support/media/kit/](../../docs/plans-jake/CLEANROOM-SAGA/support/media/kit/README.md).

## Why

Jake, 2026-12-01 (A30): *"we have cleanroom media in 8/9 of the
cleanrooms. But it appears to all be goldens ( desktop ) and then
portrait screenshots, Can we have landscape HUD, desktop HUD, can we
re-take all the images once in portrait, once in desktop, once in
landscape ? Show all three for each ?"*

He is right. The kit shoots a still in portrait only unless its shot
names more views (`shoot.mjs`: `item.views || ['p']`). Only the HUD
section names them, and not on every shot. The survey, counting
stills by size (p = portrait 402x874, l = landscape 874x402, d =
desktop 1440x900):

| Room         | zone      | golden | hud p/l/d | combat    | features      |
|--------------|-----------|--------|-----------|-----------|---------------|
| Cratefall    | 41 p, 1 d | 25 p   | 35/13/11  | 27 p      | 29 p          |
| Nalati       | 44 p      | 17 l   | 21/14/13  | 25 l      | 21 l          |
| Sky Reach    | 53 p      | 18 l   | 19/16/16  | 31 p      | 23 p, 9 l     |
| Signal Dunes | 52 p      | 25 l   | 25/22/20  | 29 p      | 21 p, 1 l     |
| Pine Hollow  | 44 p, 3 o | 16 l   | 18/18/18  | 27 p      | 16 p, 3 l, 3 d|
| Nine Dragon  | 46 p      | 18 l   | 22/19/15  | 27 p, 1 l | 22 p          |
| Driftwood    | 56 p      | 20 l   | 25/20/18  | 32 p      | 18 p, 4 l     |
| Mossgate     | 50 p      | 18 p   | 25/14/15  | 34 p      | 23 p          |
| Brasscap     | 48 p      | 19 p   | 18/15/15  | 31 p      | 20 p          |

(`o` is other sizes. Brasscap's library is CM9's, still being shot.)

So about 1,300 stills, and only the HUD section has any desktop take.
The goldens Jake reads as desktop are landscape phone frames (874x402)
with the HUD off. Everything else is a portrait phone frame with the
HUD on.

The fix: every still is shot three times, once per layout, each with
that layout's own HUD, and the three are shown side by side. Clips and
trailers are not touched: Jake asked about images.

## Context a fresh executor needs

Read in this order:

1. The CM plan's "Every lane, in the room" list and the lessons from
   Run 2: the same rules hold here, above all the **standalone rule**
   (nothing in a room names or links this repo, Wildshard, or a plan
   or ask id).
2. [support/media/lane-brief.md](../../docs/plans-jake/CLEANROOM-SAGA/support/media/lane-brief.md), as
   MV1 leaves it.
3. The room's `tools/media/README.md`, `shots.js` and adapter: how its
   shots are staged.
4. The room's `docs/media/hud/README.md`: what a three-view shot looks
   like today.

## Rows

| Row  | Work                                        | State           |
|------|---------------------------------------------|-----------------|
| MV1  | The kit shoots, checks and shows 3 views    | done `063d178`  |
| MV2  | Nalati                             | done `d00a931`–`67c24b9` |
| MV3  | Sky Reach                          | done `d9f83cd`–`6471a38` |
| MV4  | Signal Dunes                       | done `b970912`–`48708d7` |
| MV5  | Pine Hollow                        | done `8f0c51c`–`e167901` |
| MV6  | Nine Dragon                        | done `6a309fb`–`5aba34b` |
| MV7  | Driftwood                          | done `809b6b8`–`1df6973` |
| MV8  | Mossgate                           | done `6614527`–`4891818` |
| MV9  | Cratefall (the Showcase room)      | done `8aab767`–`4a343a0` |
| MV10 | Brasscap                           | done `f110873`–`549e32a` |
| MV11 | The showcase site shows the three together  | done `4a609d7`  |

### MV1 The kit shoots, checks and shows three views (here)

**Done** 2026-12-01, `063d178`. All four done-when checks were run;
the commit body has the evidence.

- **Mossgate fails.** The new checker names 139 stills under "takes"
  (all 151 shots but the 12 HUD shots with three takes), run read-only
  from a `$TMPDIR` copy. It fails on all eight kit rooms, with 109 to
  139 stills each.
- **The fixture passes.** It also fails on seven breaks, each named.
  The fixture is
  [three-view-fixture.mjs](../../docs/plans-jake/CLEANROOM-SAGA/support/media/three-view-fixture.mjs), to
  re-run after any checker change.
- **One row on GitHub.** The GitHub render shows each shot as one row
  of three takes 180 px high, 770 px wide.
- **The standalone grep over `kit/` is empty.**

What a room lane needs to know:

- **Shot floors.** A still floor now counts shots, and each view's
  floor counts its takes. HUD is 15 shots, not 40 stills.
- **`views` keeps its shape** (an array) but needs `single`. A shot may
  add `lens: { d: {...} }`; the runner has `M.v` and `M.lens`.
- **The copy list** and per-room notes are in
  [lane-brief.md](../../docs/plans-jake/CLEANROOM-SAGA/support/media/lane-brief.md), "Three-view re-shoot".
  Pine Hollow's features are 19 shots against 20, and its clone has
  three dirty zone stills.

In `support/media/kit/`:

- **`shoot.mjs`:** a still with no `views` is shot as `['p', 'l',
  'd']`, named `-p`, `-l`, `-d`. A shot may still name fewer, but only
  with a `single: '<reason>'` field. Clips keep their own `views`, with
  portrait as the default.
- **`shots.template.js` and the adapter template:** a lens may take
  per-view overrides (`{ p: {...}, l: {...}, d: {...} }` for camera,
  fov and hero spot), because a lens framed for a tall phone can show
  the map's edge, or lose the subject, on a wide screen.
- **`readme.mjs`:** a shot's three takes are shown together, in one
  row, all at one height, in the order portrait, landscape, desktop.
  Each links to its full-size file.
- **`check.mjs`:** every still has all three takes at the right sizes.
  A missing take fails, unless the shot carries `single` and the
  room's `docs/media/README.md` lists it under "Single-view shots"
  with the same reason. `floors.template.json` gets per-view floors
  for every still section.
- **`PARITY.md` and `lane-brief.md`:** the three-view rule, the
  `single` escape hatch, and a size note. A desktop take is about
  200 KB against 70 KB for a phone take, so a room's library grows by
  roughly 40 MB, to about 110 MB.

Done when:

- the new `check.mjs`, run on Mossgate's current `docs/media/`, fails
  and names every still that is missing a take;
- it passes on a fixture with three takes per still, plus one
  `single` shot listed in its README;
- `readme.mjs` on that fixture writes each shot's takes on one line,
  and the line renders as one row in a GitHub markdown preview (a
  screenshot is in the commit body);
- a grep for the names the standalone rule bans, run over `kit/`,
  comes back empty.

### MV2–MV10 One room each

Each lane works in its room, as a CM lane did (idle check, a scratch
build of HEAD, push only when level with `origin`). Never the mini:
no ssh, no fast-forward (Jake, 2026-12-01). In the room:

1. Copy MV1's changed kit files into `tools/media/`. Move the room's
   floors to per-view floors.
2. In `shots.js`, drop the `views` fields that limit a still to fewer
   than three. Add per-view lens overrides where a take frames badly.
   Golden stills keep `hud: false` (Jake's pick, 2026-12-01).
3. Re-shoot the still sections: zone, golden, combat, features, hud.
   Shoot by section and view, in runs under 40 shots (`shoot.mjs`
   stalls past that, as Pine Hollow found). **Look at every take.**
   A wide take that shows the map's edge or a missing subject gets a
   lens override, not a pass.
4. Run `readme.mjs` and `check.mjs`. Commit each section by pathspec
   when it passes. Captions stay per shot; when a take differs (say a
   window that docks in landscape), say so under **Where**.
5. Update the room's line in this repo's
   [support/media/README.md](../../docs/plans-jake/CLEANROOM-SAGA/support/media/README.md) (the CM10 index):
   the new commit and the counts.

| Row  | Room         | Special work                                  |
|------|--------------|-----------------------------------------------|
| MV2  | Nalati       | never `?dev`; combat and features are wide    |
| MV3  | Sky Reach    | `?nogov` on, or the governor blurs desktop    |
| MV4  | Signal Dunes | moods stand in for hours, as in CM4           |
| MV5  | Pine Hollow  | boughs crowd wide lenses: long views          |
| MV6  | Nine Dragon  | streaming timers stay stepped, as in CM6      |
| MV7  | Driftwood    | undersea stills need wide lenses as well      |
| MV8  | Mossgate     | desktop riding and gliding: shoot or `single` |
| MV9  | Cratefall    | its own pre-kit tooling: port the 3 changes   |
| MV10 | Brasscap     | CM9 landed at `6bb9a5f`; shoot from there     |

MV9 is the odd one: Cratefall's `tools/media/` came before the kit,
so the lane ports MV1's three changes into its `lib.js`, shoot and
readme scripts by hand, and its checker is the kit's.

Done when, per room:

- `node tools/media/check.mjs` passes in the room under MV1's rules;
- every still in zone, golden, combat, features and hud has a `-p`,
  `-l` and `-d` take, or is listed under "Single-view shots" with a
  reason;
- the commits are on the room's `origin/main`, or Jake was asked
  about the push;
- the room's index line here has the new commit and counts.

Each row is one lane. A room has about 150 stills, so about 450 takes
to shoot and look at: likely 1.5 hours, past the one-hour lane rule, as
CM's rooms were (Jake allowed one lane per room there). The lane
commits section by section, so a stopped lane resumes from the
checker's list of missing takes.

**MV2 Nalati: done** 2026-12-01, `d00a931`–`67c24b9` in the room, on
its `origin/main` (mini fast-forwarded); `check.mjs` passes. 44
zone, 17 golden, 21 HUD, 25 combat and 21 features: 128 shots, each
in p, l and d, so 384 takes (about 99 MB with the untouched clips and
trailers). No single-view shots: the eight HUD stills that had one or
two views (naming the horse, the fall, low health, a discovery, level
up, the barrow, the race, the ending) read fine in all three. Twelve
shots got per-view overrides. Seven zone over-the-shoulder lenses
open to 60° in landscape and desktop, where the wide default of 46°
cut the rider off at the bottom. In portrait, the camera turns toward
the foe for the bow shot, Parthian Fan and Kara Bek, and toward the
rider at the barrow door; the Faceless rider is turned into every
view, so its Weak is gone. Every golden frame also opens to 72° in
portrait, where the landscape lens was a narrow slice. Weakest:
Parthian Fan (one or two thieves in frame, now marked Weak), the
glacier lake's wide takes (the vista prompt over the rider, marked
Weak) and the title card, where poplars still hide the rider. About
an hour of agent time.

**MV3 Sky Reach: done** 2026-12-01, `d9f83cd`–`6471a38` in the room,
on its `origin/main` (mini fast-forwarded); `check.mjs` passes. 53
zone, 18 golden, 19 HUD, 31 combat and 23 features: 144 shots, each
in p, l and d, so 432 takes (about 100 MB with the untouched clips
and trailers). No single-view shots: the three portrait-only HUD
stills (discovery, quest complete, respawn) have all three now too.
Lens fixes on twelve shots. Eight got per-view overrides: the wide
takes of Kitewick square and the Rootvault door turn or step off a
roof and a bush; Stormcrows, Skyrender and Red Jory pull back or turn
so the foe stays in a wide frame; Old Butterhorn's portrait; and the
portrait of two goldens (glow bridge, Old Mossback). Four needed a new
lens in every view: the Rootvault gallery, Reach from the Crown, Down
from the Crown and Old Butterhorn. Weakest: Old Butterhorn (small
behind a stone, now marked Weak) and the flying elites, which read
small on desktop. About an hour of agent time.

**MV4 Signal Dunes: done** 2026-12-01, `b970912`–`48708d7` in the
room, on its `origin/main` (mini fast-forwarded; Jake's uncommitted
`ZONE-DESCRIPTION.md` edit kept, as no pulled commit touched it);
`check.mjs` passes. 52 zone, 25 golden, 25 HUD, 29 combat and 22
features: 153 shots, each in p, l and d, so 459 takes (about 85 MB
with the untouched clips and trailers). Moods stand in for hours as
in CM4; the adapter's mood pin needed no change. No single-view
shots: the six HUD stills with one or two views and the landscape
Singer ride read fine in all three. Every golden frame opens to 72°
in portrait. Lens fixes on 22 shots, all in landscape and desktop
only. The usual fault was the hero hidden behind the wide HUD's
health bar: the six Erg mood stills, exploring and level up (the
same Razor lens), Farseer Rock, Kite-Mother's Roost, the Listeners,
the sandstorm front, the waterskin and the kite migration look
lower or step closer. The Sleeper and the boss dusk turn off a near
banner. Greyfin and Heartstone pitch so the elite is in frame, the
carrion kites and the whip grapple pull back, Uzur-Tor opens to
75–80°, and the Red Gate stands the hero 16 m back so the arch is
in frame. Weakest: the Red Gate (still marked Weak), the whip
grapple (the hero is under the frame in every view, now marked
Weak) and the waterskin, where the wide HUD still covers the hero.
About 1.2 hours of agent time.

**MV5 Pine Hollow: done** 2026-12-01, `8f0c51c`–`e167901` in the
room, on its `origin/main` (mini fast-forwarded); `check.mjs` passes.
47 zone, 16 golden, 18 HUD, 27 combat and 20 features: 128 shots,
each in p, l and d, so 384 takes (about 98 MB with the untouched
clips and trailers). Jake's three uncommitted 2464x1328 zone stills
were shot over and only their removal was committed. Features had 19
shots against 20: a new one, swimming in the Stillwater, fills it
(the CM lane had dropped it with the hunter out of frame; a raised
boom looking down and away from the sun shows him). No single-view
shots: the three portrait-and-landscape weather stills and the three
desktop-only panels read fine in all three. Golden portraits already
open to 72° in the adapter, and the game's rig sets its own field of
view per layout, so most lenses needed nothing. The adapter now
honours `fov` on a rig hold too. Lens fixes on 10 shots. Boughs and
rocks: the Hunters' Blind moves to a north-west approach in every
view (the long lens tried first hit a trunk), Stillwater Dock opens
to 70° and tips up in the wide takes, and Greywood Deep turns off a
near bough there; the Old Bridge and Silverbough Plaza goldens turn
in portrait onto the bridge and a pavilion. Foes hidden behind the
hunter: Sootpaw and Unit Seven turn (Unit Seven also spawns closer)
in every view, the Thornwarden and Garrick Vane in the wide ones,
and the Starstring moves to the Aerie, where the gloomwing sits on
the crosshair in open boughs (the plaza lens was blocked in all
three, as was the old portrait). Weakest: Greyjaw Den (boughs over
the top, still Weak), Unit Seven (small among the station's lamps,
now Weak), swimming (the body is lost under the water, Weak) and the
Starstring (Weak kept). About 1.2 hours of agent time.

**MV6 Nine Dragon: done** 2026-12-01, `6a309fb`–`5aba34b` in the
room, on its `origin/main` (mini fast-forwarded); `check.mjs` passes.
46 zone, 18 golden, 22 HUD, 28 combat and 22 features: 136 shots,
each in p, l and d, so 408 takes (about 107 MB with the untouched
clips and trailers). The streaming and boss-end timers stay on the
stepped clock through the adapter's `setTimeout` patch, unchanged;
blue hour is fixed. No single-view shots: the eight HUD stills with
one or two views (interact prompt, grapple reticle, area banner,
level up, blackout, low health, defeated, ending) read fine in all
three, and the landscape-only dragon still became
`combat/dragon-close`, a second dragon shot in all three views.
Golden portraits already open to 72° in the adapter. The adapter now
honours `fov` on a rig hold, and every staging helper resolves
`p`/`l`/`d` options (`MS.stand` also takes a per-view `stand`
spot). Lens fixes on 8 shots. Wide takes only: the Leap steps the
Courier forward from under an awning, the Needle Tower opens to 74°
and looks up the tower instead of at its wall, the Scrapyard swings
off a heap that pulled the camera onto his back, Under the Pagoda
turns so the pagoda stands beside him, the fort gate turns onto the
gold-lit stall its caption names (a stall wall filled the frame),
and the levels-below lens moves inside the railing to look straight
down the well. Portrait only: the Coffin Row golden turns onto the
lit coffin wall. Weakest: the Drowned General, Madam Xu, the zone's
Golden Carp lane, the Fort Gate golden and the perfect dodge (all
Weak kept); the Slag King is now Weak in portrait only. About 1.1
hours of agent time.

**MV7 Driftwood: done** 2026-12-01, `809b6b8`–`1df6973` in the room,
on its `origin/main` (mini fast-forwarded; Jake's untracked
`items2.png` left alone); `check.mjs` passes. 56 zone, 20 golden, 25
HUD, 32 combat and 22 features: 155 shots, each in p, l and d, so 465
takes (about 99 MB with the untouched clips and trailers). The
accumulator snap and the game's own storm-front starter are kept. No
single-view shots: the eight HUD stills with one or two views and
the four landscape-only day frames read fine in all three. Every
golden frame opens to 72° in portrait. The adapter now honours `fov`
on a rig hold (it holds the rig's fov kick), and every staging
helper resolves `p`/`l`/`d` options, so a shot-level `lens` can move
a helper's boom (`up`, `back`, `lookUp`) as well as the camera. Lens
fixes on 11 shots. Undersea and Dry Deep, all in the wide takes:
Stormglass Quarry and the Standing Kelp raise the boom and look down
(a crystal and the kelp hid the hero), Emberroot Forge comes in
closer and higher past a rock, the Sunken Palace and Maelstrom Keep
look lower so the hero clears the HUD, and Old Hunger turns and pulls
in off a pillar that took half the frame. Elsewhere: the Mossback
ruins and Old Pincer pitch down off the health bar, the Gale-Rider
pitches up so the bird is in frame, and the Sandpiper turns off a
Crown Stone. In every view, the Bonefields roster turns toward the
foes. A staging fix too: the underwater harpoon's Tigerfin, spawned
at the old depth, now sank through to the Dry Deep and left an
empty sea in all three takes, so it spawns higher. Captain Scuttle now reads in every
view, so his Weak is gone. Weakest: Rustjaw, Greatmaw, Cindermaw and
the Mother of Lures (still small or hidden, Weak kept), the Bonefields
roster (the hound behind the hero, still Weak) and the Sunken Palace
(dim, Weak). About 1.3 hours of agent time.

**MV10 Brasscap: done** 2026-12-01, `f110873`–`549e32a` in the room,
on its `origin/main` (mini fast-forwarded); `check.mjs` passes. Shot
from `6bb9a5f` (the game code is the same as CM9's `61b5ae6`). 48
zone, 19 golden, 18 HUD, 31 combat and 20 features: 136 shots, each
in p, l and d, so 408 takes (about 89 MB with the untouched clips and
trailers). Sunset is fixed and the dust storm stays the only weather.
No single-view shots: the three portrait-only HUD stills (level up,
the storm card, the death card) read fine in all three. CM9 framed
its goldens in portrait at fov 55, so the portraits were kept byte
for byte (fov 55 vertical opens wide on a wide screen, which suits
most of them) and only wide takes got lenses. The adapter now honours
`fov` and a `dyaw` turn on a rig hold, and the staging helpers
resolve `p`/`l`/`d` options (spot, orbit and the fixed lens take
`turn`, `at`, `look`, `dist`, `deg`, `from`). Lens fixes on 8 shots,
all in the wide takes. Zone: the livery brings the boom in past a
dark eave, the Needles comes in closer and turns off a spire, Hollis
stands back on a short boom so the drifter clears the fence and tree,
and Underhalt stands back beside the boxcar so the post no longer
crosses the drifter. Golden: the Needles aims west at fov 42 off a
spire beside the lens, the Pump House and the Mother Lode narrow to
fov 40 so the cave fills the frame. Features: the Longrope turns off
a red pennant on the wire. Three shots hide the trailing horse
(mission gate, Perdition street, the wyrms). Weakest: the dust wyrms
(now Weak: the nearer one hides the drifter), the Sump, Tinplate
Crowe and the stampede (Weak kept), and Underhalt (Weak now portrait
only). About 1.1 hours of agent time.

**MV8 Mossgate: done** 2026-12-01, `6614527`–`4891818` in the room,
on its `origin/main` (mini fast-forwarded); `check.mjs` passes. Shot
from `6614527` (the game code is the same as CM8's `cd66428`). 50
zone, 18 golden, 26 HUD, 34 combat and 23 features: 151 shots, each
in p, l and d, so 453 takes (about 97 MB with the untouched clips and
trailers). The hour clock and weather are the game's own, held as in
CM8. No single-view shots. Desktop riding and gliding were shot: the
boar and the thistledown work with keys, and both read well on
desktop. The twelve other HUD stills with one or two views read fine in
all three too; the Controls tab, once desktop only, lists each
layout's own controls, and its caption says so. CM8 framed its
goldens in portrait, so the portraits are kept and the wide takes
needed nothing. The adapter now honours `fov` on a boom hold (as the
rig's base fov, which the engine still widens in portrait), and the
staging helpers resolve `p`/`l`/`d` options (`over` also takes `b`,
`d`, `h`). Lens fixes on 9 shots. Zone: the ford looks from higher
(the wide frame was all cliff), the Root Halls come in past a near
root, the Updraft Hall and the Long Stair (desktop) look up less so
the hero clears the health bar. Combat: the Long Man turns off a line
of banners, the mudlurks turn so both the hero and a mudlurk show,
and the Sleeper King moves to his own King's Hall in every view (the
old barrow-door spot was a rock wall in landscape), so his Weak is
gone. Features: the Root Swings look down more past the health bar,
and the Walking Hill looks from higher in portrait and landscape (it
walks on the clock, so its caption now says each take catches it
somewhere else). Weakest: the Long Man (banners still near the hero),
Stormcaller (small over the ridge) and the rain stills (Weak kept).
About 1.2 hours of agent time.

### MV11 The showcase site shows the three together

Work in `showcase.wildshard.io`, tracked here. A zone page today shows
one tile per shot (its first still, `leadOf` in
`src/tools/zone-media.ts`) with a count, and the lightbox steps
through the rest. After MV2 lands, a shot with three takes shows all
three in its tile: portrait, landscape and desktop at one height on a
wide screen, and on a phone, the take that matches the phone's
orientation, with the other two in the lightbox. The daily pin bump
brings each room in as its MV row lands.

Done when: a pinned room with three-view media shows three takes per
tile on a desktop zone page; `pnpm check` and `pnpm test:e2e` pass
there; the e2e has a case that fails if a tile shows only one take of
a three-take shot.

**Done** 2026-12-01, showcase.wildshard.io `4a609d7`, deployed and
live, with Nalati (`67c24b9`) and Sky Reach (`6471a38`) pinned by
the pin bump (`d61f7b3`). `takes.ts` groups an item's stills by
shot and needs all three takes, so an old-format or half re-shot
room keeps its one tile. At 1440 wide a row stands 315 px high; an
upright phone shows the portrait take with "+2", a sideways one the
landscape take. The card and og:image take the desktop golden. The
e2e `takes.spec.ts` checks Nalati and every other pin; a CSS mutant
that hides two takes fails it. `pnpm check` and the e2e (78 passed)
are green. Left for Jake: one row per shot makes a zone section much
longer than the old portrait grid; two rows across start only past
about 1560 px.

**MV9 Cratefall: done** 2026-12-01, `8aab767`–`4a343a0` in the room,
on its `origin/main`; the mini was not touched. `check.mjs` passes.
Jake's ruling, relayed by the coordinator: *"Your pushing new photos
right in new layouts landscape and desktop so I say push those and
then call it done ?"* So only zone and golden are in three views: 41
zone and 25 golden shots, 198 takes, shot from `511d70c`, round two's
Highland Foundry look. HUD (36 shots in 59 files), combat (27) and
features (29) stay one view as round two shot them on `49dccb9` (the
HUD's contexts in the layouts where it differs). The room's
`floors.json` marks those three `asShot`, with the reason "three views
for zone and golden only; HUD, combat and features stay one view
(round two)", and its checker (the kit's, plus that rule and a
`sheetDirs` list for the 13 elite tell sheets) asks one file per shot
of them. Two shoots were dropped on the way. Round one was shot in
full from `7b216f4` on *"Shoot now anyway"*, but round two landed on
origin first and it would have shipped stale (tag `mv9-round1` in the
MacBook clone). A round-two pass from `511d70c` stopped after zone and
golden when the mini kept re-shooting the library; those two sections
are what was pushed (tag `mv9-r2-511d70c` marks the pre-rebase
commits). The port: `shoot.mjs` shoots three views by default, takes
`--view` and refuses a short shot without `single`; `lib.js` lays
per-view lenses over the camera hold (`G._hold`, `G.per`);
`readme.mjs` puts a shot's takes in one row and shows what is on disk.
`golden.mjs` is gone (`shoot.mjs golden/` shoots the now row) and no
README names it. The goldens keep the HUD on, against the no-HUD pick
above: Cratefall's are compared with HUD-on November start frames and
Highland concepts. Single-view shots: `hud/quick-wheel` and
`hud/lefty`, touch only, inside the as-shot HUD. Round two's look
needed no lenses; the round-one fixes (Warden hall, golden 21, the
skyline) fell away and the physics yard keeps its wide-take spot.
Weak, noted in the room's README and not fixed: the riding course
(zone and golden 19), a dark post over the left fifth of the wide
takes; the Rock lookout (zone and golden 18), foliage on the right of
the wide takes. One change outside `tools/media/`:
`tools/highland/package-review.py` reads the one-view stills the art
register names from `8aab767` (`9ffdbc2`). About 131 MB (125 MiB),
over the 120 MB cap: clips and trailers are about 85 MB, and a desktop
take averages about 280 KB. HUD, combat and features in three views,
and the two weak takes, wait for a pass once round two settles.

## Seams

- **Owns:** `support/media/kit/`, `PARITY.md`, `lane-brief.md` and the
  index here. In each room, `tools/media/` and the still sections of
  `docs/media/`. Clips and trailers are untouched.
- **CM9 (Brasscap):** landed at `6bb9a5f` and the CM plan is archived,
  so MV10 is free to start once MV1 is done.
  CM13 (the hype cut) uses trailers only, so it is not affected.
- **Jake's Fable sessions** own the rest of every room. As in CM, a
  lane never runs while a session is active in its room.
- **Zone review (ZR, t24, on `main`):** it reads the rooms' media for
  its reviews. Re-shot stills change none of its findings; nothing to
  wait on.
- **showcase.wildshard.io:** MV11 is that repo's work. Its zone pages
  read the pinned libraries, so they keep working while rooms are
  half re-shot (a shot with one take is shown as today).

## Verification

- MV1 proves the checker fails on today's libraries and passes on a
  three-view fixture.
- In each room, `check.mjs` going green is the gate. It reads real
  JPEG sizes, so a take shot at the wrong view fails.
- The lane looks at every take before it commits.
- Jake opens one room's `docs/media/zone/README.md` on GitHub and one
  zone page on the site, and sees three takes per shot.

## Sync

- **Saga master plan:** add this plan under phase 1, beside the CM
  plan.
- **CM plan:** none. It is about to archive, and this plan links back
  to it.
- **`docs/decisions.md`:** none. It is a media spec change, recorded in
  `PARITY.md`, and no standing rule moves.
- **`AGENTS.md`:** none. Nothing changes how agents work in this repo.
- **PRD:** none. The clean rooms sit outside the shard's product.

## Open decisions for Jake

Jake's picks, 2026-12-01 (question tool):

- **Goldens:** no HUD, in all three views.
- **Lanes:** two at a time, like CM's Run 2.
- **Go:** given in chat, 2026-12-01 (quoted in the State line).
- **Pine Hollow's three uncommitted zone stills** (`greyjaw-den`,
  `the-foundry`, `whisper-landing`, 2464x1328, in the MacBook clone):
  MV5 re-shoots over them in all three views (question tool,
  2026-12-01).
- **Where:** every capture runs on the MacBook, in the clones under
  `~/projects/game-demos/` (Jake, 2026-12-01: *"i expected all the
  media capturing to happen here on macbook"*). Then, later the same
  day: *"only work on the macbook, dont work on the mini."* Lanes no
  longer touch the mini at all: no ssh, no fast-forward. MV2–MV8 and
  MV10 had fast-forwarded idle mini checkouts before that word.
- **Cratefall (MV9):** a round-two rework was open on the mini.
  Jake's pick (question tool): *"Shoot now anyway"*, from `7b216f4`,
  the round-one look, on the MacBook. Round two then landed, and his
  ruling (relayed): *"Your pushing new photos right in new layouts
  landscape and desktop so I say push those and then call it done ?"*:
  zone and golden in three views from round two, the rest as shot.
