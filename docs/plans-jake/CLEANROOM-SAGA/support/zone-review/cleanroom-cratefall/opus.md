# Zone review: Cratefall (the Showcase zone), clean room, opus draft

> Written by: Claude (Opus 5.5, blind reviewer)

| Field   | Value                                                     |
|---------|-----------------------------------------------------------|
| Zone    | Cratefall: The Proving Yard (Showcase zone)               |
| Side    | cleanroom                                                 |
| Repo    | ~/projects/game-demos/showcase-zone-clean-room            |
| SHA     | 26d30fcb348449077632d7ba2daedcae1879bcee (= origin/main)  |
| Status  | `## main...origin/main`, clean, level with origin         |
| Author  | opus                                                      |
| Date    | 2026-11-30 to 2026-12-01                                  |

**Launch.** `git archive <sha>` into
`tmp/zone-review/cratefall-cleanroom-opus/src`. The repo has no
`node_modules`, so `npm ci` ran in the scratch copy only (the zone repo
was not touched). `npx vite build`, then
`npx vite preview --port 5210 --strictPort`: worked. Browser:
`agent-browser`, session `zr-cratefall-cleanroom-opus`, phone portrait
402×874 (touch emulated with the zone's own
`tools/playtest/init.js`, `?pt=touch`), landscape 874×402, desktop
1440×900 (real CDP mouse clicks). The zone's own driver
`tools/playtest/pt.js` gave the stick and button taps. A notice logger
(`notice.js` in scratch) recorded every HUD text line with its time.

**How it was played.** The first 15 minutes (0 to 879 s from START)
by hand on a fresh save in portrait, with the fights driven by the
driver's clumsy fight loop. Then `?dev` checkpoints from the zone's
`tools/bot/checkpoints.js` (cheats only for the setup and the walk,
by teleport): a fight in every band (L4 Pallet Docks, L7 Plumb
Heights, L10 Slagworks, L13 Rivet Row, L16 Arc Field), the gate elite
Big Pallet (killed), Foreman Unit 7 (engaged, not killed), the Vault
Warden (killed, all three phases), and the Crate Titan twice: once
with the clumsy loop (died at 78 %, death and restart seen) and once
with the zone's own competent bot (`tools/bot/NN-*.js`, injected),
which had it at 45 % in phase 2 with no deaths after 142 game seconds
when the run was cut off. Every screen was opened: title, loading,
settings, menu hub, pack, character, map and legend, Tally Book, quest
log, chat, weapons shop (buy tabs and a real sale), conversation.

**What went wrong with the tooling.** Three times something outside
this lane killed my preview server and wiped my browser session
(exit 144, page back to `about:blank`), the last time mid-Titan. So I
did not see the Titan die or the hand-in myself. The zone's own QA
(`docs/AAA-PLAN.md`, "QA: playthrough, pacing and careless deaths")
records a fresh boosted run where the Titan died and Cratefall was
turned in; that is cited, not re-measured. A second agent was running
`tools/bot/run.mjs` on port 5211 at the same time; it was not mine.

**Evidence paths.** `S/` is
`tmp/zone-review/cratefall-cleanroom-opus/shots/` in this repo
(`p-*` portrait, `l-*` landscape, `d-*` desktop, `b2-`…`b6-` bands,
`e1-` Big Pallet, `v-` vault, `t-`/`td-` Titan, `*-strip.jpg`
contact sheets). `S/../w9-notices.tsv` is the notice log. `M/` is the
zone's media library, `docs/media/` in its repo at this SHA.

## Scores

Summary first; each criterion's paragraphs follow in rubric order.

| Id  | Score | Id  | Score | Id  | Score | Id  | Score |
|-----|------:|-----|------:|-----|------:|-----|------:|
| G1  | 8     | W5  | 8     | M3  | 8     | A3  | 7     |
| G2  | 7     | W6  | 7     | M4  | 8     | A4  | 8     |
| G3  | 8     | W7  | 6     | M5  | 7     | A5  | 7     |
| G4  | 7     | W8  | 7     | M6  | 8     | A6  | 7     |
| G5  | 8     | W9  | 6     | M7  | 7     | A7  | 6     |
| G6  | 8     | W10 | 6     | M8  | 7     | A8  | 6     |
| W1  | 8     | W11 | 8     | M9  | 8     | U1  | 8     |
| W2  | 8     | W12 | 8     | M10 | 7     | U2  | 8     |
| W3  | 8     | M1  | 8     | M11 | 8     | U3  | 5     |
| W4  | 7     | M2  | 7     | M12 | 7     | U4  | 7     |

| Id  | Score | Id  | Score | Id  | Score | Id  | Score |
|-----|------:|-----|------:|-----|------:|-----|------:|
| U5  | 8     | U9  | 7     | P2  | 7     | P6  | ?     |
| U6  | 7     | U10 | 8     | P3  | 6     | P7  | 6     |
| U7  | 8     | U11 | 6     | P4  | 6     |     |       |
| U8  | 8     | P1  | 7     | P5  | 7     |     |       |

### G: Graphics

**G1 Look and feel: 8.**
Strength: a clear, owned toy-workshop style (chunky stylised hero,
orange tile roofs, cyan neon, hazard stripes) that wows from the
title's live 3D town and the opening fly-over, and holds at night on
the neon Blast Wall. Nothing reads as AI-concept slop.
Weakness: the cliffs and crags are flat-faced low-poly blocks with a
stretched, blurry rock texture, and the west test yards fall back to
bare concrete slabs, so the style is nailed in town and thinner at the
edges.
Evidence: S/p-01-title.png, S/p-04-open-8.png, S/d-01-title.png,
S/p-35-drop.png, S/b3-strip.jpg.

**G2 Detail of the zone: 7.**
Strength: Brasswick is dense (clock tower, shop signs, stalls, string
lights, forge, chimneys, leaf litter), and the fields carry crates,
outpost stalls, derricks, smelters and signal towers.
Weakness: the west courses (physics yard, hoverboard park) are flat
grey slabs with a few props, and rocks seen close (Plumb Heights) are
a single stretched texture on a big polyhedron.
Evidence: S/p-08-quest-tracked.png, S/p-30.png, S/p-40-post2.png,
M/zone/west-physics-yard.jpg, M/zone/west-hover-park.jpg,
S/b3-strip.jpg.

**G3 Light and image: 8.**
Strength: a real day cycle (noon, dusk, night in under 10 minutes),
rain with splash rings and wet, reflective cobbles, warm lamp pools at
night and neon bloom on the wall; shadows sit the hero and robots on
the ground.
Weakness: the dusk-to-night grade swings to a heavy purple-blue that
flattens the fields, and bloom plus red low-health vignette can wash a
fight out.
Evidence: S/p-17.png, S/p-31.png, S/p-35-drop.png, S/l-02-fight.png,
S/b4-strip.jpg, S/p-34-drop.png.

**G4 Composition: 7.**
Strength: the title, the opening fly-over, the main street to the gate
and the Titan intro are framed shots; outposts read as places from the
road.
Weakness: the follow camera crams itself into geometry: inside the
weapons stall after a conversation, inside rocks in Rivet Row (hero
not visible), against container walls in the Docks and inside the
Titan's legs.
Evidence: S/p-04-open-strip.jpg, S/t-in-strip.jpg,
S/p-29-camclip.png, S/b5-strip.jpg, S/b5-f5.png, S/b2-gstrip.jpg.

**G5 Biomes look distinct: 8.**
Strength: each band reads at a glance: gold grass Crate Fields,
container stacks of Pallet Docks, orange mesas and plumb derricks of
Plumb Heights, wet black Slagworks with smelters, grey Rivet Row
crags, cyan crystal Arc Field with tesla towers; plus town, steel
vault and the Titan's hall.
Weakness: Crate Fields and Rivet Row share the same layered cliff kit,
so their backdrops blur together.
Evidence: S/p-33-strip.jpg, S/b2-gstrip.jpg, S/b3-strip.jpg,
S/b4-strip.jpg, S/b5-67.jpg, S/b6-strip2.jpg, S/v-00-01.jpg.

**G6 Effects: 8.**
Strength: slash arcs, hit sparks, BROKEN stamps, telegraph rings and
cones, laser sweeps in the vault, the supply drop's sky beam, loot
cubes, rain and puddle splashes all match the style.
Weakness: the effects stack into noise in a crowd: damage numbers
overprint each other ("+11926", "OUT OF TIME" over "BROKEN"), and
glow rings cover the target.
Evidence: S/p-12-fight-strip.jpg, S/e1-bp-strip.jpg,
S/v-w-strip.jpg, S/v-w-strip2.jpg, S/p-36-dropopen.png.

### W: Good zone, good content, good world

**W1 First five minutes: 8.**
Strength: START to control in about 8 s after a short fly-over, a
"Getting around" tip, Yardmaster Odell's yellow "!" in the first
frame, and a kill quest that has you fighting outside the gate by
2.5 minutes, level 2 at 3.5 minutes.
Weakness: Odell hands two quests at once and the tracker follows the
last one (The Grand Tour, 183 m the other way), and the first talk
prompt names Lotte Brandt, who is off screen.
Evidence: S/p-04-open-strip.jpg, S/p-06-talk.png,
S/p-08-quest-tracked.png, S/p-14-turnin.png; W9 table.

**W2 Zone depth: 8.**
Strength: six banded combat regions with outposts, eight west courses,
a four-room vault, a five-wave gauntlet, the Titan arena, storm-hour
beacons, and a Tally Book of 155 finds; levels 1–20.
Weakness: the bands are mostly the same camp fight in a new set, and
the west courses look thin beside the town.
Evidence: S/p-22-map-out.png, S/p-21-panels.jpg (Tally 155),
S/p-10-questlog.png (36 quests), M/zone/.

**W3 Zone quests: 8.**
Strength: 36 quests: a chained main line (Odell's jobs to the vault,
the gauntlet and Cratefall), side jobs with voiced reasons and
rewards, and field quests with their own verbs (scope the nests in
first person, sabotage, escort, timed lamps).
Weakness: the early jobs are plain kill/collect, and Waste Not
completed the moment I took it from salvage already in the pack.
Evidence: S/p-07-after-accept.png, S/p-10-questlog.png,
S/p-40-post2.png, M/features/field-puzzle.jpg,
M/features/field-scope.jpg.

**W4 Zone enemies: 7.**
Strength: every band mixes kinds (Docks at L4 had Pallet Jacks, Crate
Mites and Plumb Drones), with rare variants, night-shift variants that
clock on at dusk, and an elite at each gate.
Weakness: rares are far too common (the first camp at the gate was all
"Rare Crate Mite"), and the Arc Field holds only Arc Sentries.
Evidence: S/p-12-fight-strip.jpg, S/b2-gstrip.jpg, mob lists in the
play log (Arc Field: 19 sentries and Foreman Unit 7).

**W5 Special bosses: 8.**
Strength: the Crate Titan assembles from crates in a letterboxed intro
and fights in three named phases (Stacked, Unpacked, Core Exposed);
the Vault Warden runs a laser exam over three phases; Big Pallet has a
telegraphed ram; Foreman Unit 7 works to a deadline; night elites
(Sir Nibbles) are called out in chat.
Weakness: the Titan mostly shows as two crate legs over the hero's
head, so its silhouette is lost in the fight, and Foreman Unit 7 got
pulled into an Arc Sentry fight from the side.
Evidence: S/t-in-strip.jpg, S/td-strip.jpg, S/v-w-strip.jpg,
S/v-w-strip2.jpg, S/e1-bp-strip.jpg, S/b6-strip2.jpg.

**W6 Combat activities: 7.**
Strength: guarded supply drops, bounties, a kill-contract board, a
five-wave gauntlet, the vault, overtime runs and a Long Shift.
Weakness: what I played was mostly the same "kill N" in different
wrappers; the three bounties paid themselves out mid-fight without my
noticing a choice.
Evidence: S/p-34-drop.png, S/p-36-dropopen.png, S/w9-notices.tsv
(t 597–604 bounties), M/zone/gauntlet-wave.jpg,
M/features/after-hours-overtime.jpg.

**W7 Non-combat activities: 6.**
Strength: a weapon range, riding course with laps, hoverboard park,
movers run, climb yard, grapple course, zipline into town, the Rock
lookout and vistas, each with a personal best.
Weakness: I played only the range by hand; the media frames show the
courses as flat, sparsely dressed slabs, so they read as test rigs
more than toys.
Evidence: S/p-17.png, S/p-19-dummy.png, M/zone/west-*.jpg,
M/features/horse.jpg, M/features/hoverboard.jpg.

**W8 Exploring pays: 7.**
Strength: 52 brass cogs, 19 caches, 9 vistas, 5 secrets, 6 rares,
medals and signal posts, tracked in the Tally Book with hints; a cog
dropped in my first fights.
Weakness: the hints are formulaic ("Low down, tucked in beside
something, south of …" five times in a row).
Evidence: S/p-21-panels.jpg (Tally), S/w9-notices.tsv (t 605.7 Brass
Cog).

**W9 Density and flow: 6.**
Strength: never a dead stretch: an interaction every 40–90 s (talk,
accept, range, shop, drop, outpost) and a set piece every few minutes
(two supply drops, nightfall, a night-elite sighting).
Weakness: it never ebbs: 16 HUD notices a minute (7 of them chat),
never more than 17 s of quiet, far above one per 20–40 s.
Evidence: W9 table below; S/w9-notices.tsv.

**W10 Built well: 6.**
Strength: roads run from the gates to each band's outpost, signal
posts make fast travel, and the waypoint leads through town cleanly.
Weakness: the walks snag: a fence on the range path, the Blast Wall
when cutting across, a signal post, a boulder in Plumb Heights, and
narrow container alleys; the zone's own QA notes band gates can be
walked round.
Evidence: S/p-20.png, S/p-31.png, S/l-02-fight.png, S/b3-strip.jpg,
S/b2-gstrip.jpg; zone `docs/AAA-PLAN.md` "Band gates can be walked
around".

**W11 Happenings: 8.**
Strength: the Cratefall supply drop has a countdown, guards, a beam
seen across the zone and a fail branch ("The freighter reclaimed the
supply drop"); the night shift clocks on with tougher robots and night
elites; storm hour needs four beacons.
Weakness: the event card ticks every second in the tracker and repeats
"Gold Crate" banners on top of other toasts.
Evidence: S/p-28-chat.png, S/p-34-drop.png, S/w9-notices.tsv
(t 480–522 fail branch, 611 inbound, 641 night shift),
S/b2-strip.jpg, M/zone/storm-beacon.jpg.

**W12 Pillars and signature: 8.**
Strength: Cratefall itself (crates from the sky) is the signature,
echoed by the crate-stacking loading toy and a Titan made of crates;
the charm is in the names and jokes (Forklift Certified, Sir Nibbles,
"Three metres of reach welded to a bad attitude").
Weakness: the west half's charm is thinner than the east's.
Evidence: S/p-00-loading.png, S/t-in-strip.jpg, S/p-25-shop.png,
S/e1-bp-strip.jpg.

### M: Good and fun MMO

**M1 Feels alive: 8.**
Strength: 38 town and outpost NPCs, porters walking routes, simulated
adventurers with levels and titles fighting beside you ("Tilly Spanner,
Forge Tier Three"), zone/trade/group chat with LFG, "ding! grats" when
you level.
Weakness: the chat is too busy to read as people (seven lines a
minute), and the adventurers are props of one script.
Evidence: S/p-34-drop.png, S/p-28-chat.png, S/p-04-open-strip.jpg,
S/w9-notices.tsv (t 207.8, 210.7).

**M2 Levels and bands: 7.**
Strength: levels 1–20 from kills and quests, six three-level bands,
level numbers on every nameplate and band levels on the map; givers
show "!" by level.
Weakness: con colour is not obvious (names are white, rares purple),
and I never saw a grey "!" in play.
Evidence: S/p-11-walk-east.png, S/p-23-map-legend.png,
S/p-06-talk.png.

**M3 A hub: 8.**
Strength: Brasswick has three quest givers by tier, an armoury, a
tinker, a stable hand, a contract board and a trophy wall; each
conversation is a framed close-up with lines and offers.
Weakness: the givers stand in a cluster with overlapping nameplates,
so the "!" floats over the wrong NPC from a distance.
Evidence: S/p-05-odell.png, S/p-06-talk.png, S/p-24-voss.png,
S/p-30.png.

**M4 Systems work: 8.**
Strength: accept, track, turn in, buy and sell all worked through the
touch UI; a Copper Wire sale moved scrip 227 to 230 at once; chat has
quick replies and emotes.
Weakness: the tracker silently swaps to the newest quest, and bounty
turn-ins pay out on their own while saying "Ready at Tallyline Post's
board".
Evidence: S/p-10-questlog.png, S/p-26-sell.png, S/p-26b-sold.png,
S/p-27-supplies.png, S/p-28-chat.png.

**M5 Loot and economy: 7.**
Strength: scrip, salvage parts with sell prices, weapons unlocked by
level, tinker upgrades and forge tiers, tunings, epic finds.
Weakness: scrip floods (1,658 by level 3 at 15 minutes) with nothing
to spend it on that early, and "Tuning found · 2 waiting" never says
what to do.
Evidence: S/p-25-shop.png, S/p-26-sell.png, S/p-35-drop.png, play log
(scrip 1,658 at 879 s).

**M6 Core loop: 8.**
Strength: fight, loot, hand in, level, unlock a weapon, push to the
next band; my 15 minutes ended on a supply drop opened and level 3.
Weakness: early fights are no threat, and quest XP carries the
levelling more than the fighting does.
Evidence: W9 table; S/p-36-dropopen.png; zone `docs/AAA-PLAN.md`
"Combat is no threat".

**M7 Combat is fun and fair: 7.**
Strength: telegraph rings and cones, off-screen attacker arrows at the
screen edge, a stagger meter with BROKEN and a finisher, a dodge-roll,
"playing dead" mites, elite mechanics with a tell and an answer.
Weakness: four or more attackers at once was normal (gate camp, drop
guards plus a camp, Foreman plus sentries), well over the two the bar
asks for.
Evidence: S/p-12-fight-strip.jpg, S/p-34-drop.png,
S/b2-gstrip.jpg (edge arrows), S/b6-strip2.jpg, S/v-w-strip2.jpg.

**M8 Movement and mounts: 7.**
Strength: run, sprint, jump, roll, a loaner horse, a hoverboard, a
zipline and grapple; sprinting covers the town to the gate in about
10 s.
Weakness: I only ran and jumped by hand; a fence on a waypoint path
needed a jump the guide did not show.
Evidence: S/p-11-walk-east.png, S/p-20.png, M/features/horse.jpg,
M/features/hoverboard.jpg, M/clips/zipline-into-town.jpg.

**M9 Camera controls: 8.**
Strength: D35 to the letter: third person over the shoulder, first
person with arms when a bow is drawn, and on desktop the right click
is a toggle by default ("Click: stays aimed", with a hold option).
Weakness: the follow camera has weak collision: it sits inside rocks,
stalls and boss models, losing the hero entirely in Rivet Row.
Evidence: S/d-04-bow.png, S/d-05-aim.png, S/d-06-07.jpg,
S/d-03-aimsettings.png, S/b5-f5.png, S/p-29-camclip.png.

**M10 Audio: 7 (coverage; sound `?` until Jake listens).**
Strength: all synthesised Web Audio: music cues for town, explore,
night, storm, combat, boss and victory; robot, hero and world SFX; a
tells bus for every elite mechanic (tell, counter, fail); camp and
world ambience; about 5,200 lines of audio code.
Weakness: there are no recorded samples at all, and I could not hear
any of it.
Evidence: zone `docs/AUDIO.md`, `src/core/audio/` (music.ts,
sfx-robots.ts, director-mech.ts).

**M11 World systems and return: 8.**
Strength: a fast day cycle, rain and storms, night-only elites and
variants, a daily board, and after hours (backhaul orders, Overtime
under a daily rule with medals, the Long Shift).
Weakness: the after-hours menu lives in the Tally Book's Shifts tab,
where the zone's own playtest found it hard to find.
Evidence: S/p-17.png, S/b2-strip.jpg, S/l-01-post.png (Daily Board),
M/features/after-hours-overtime.jpg; zone `docs/PLAYTEST.md`
"Endgame".

**M12 Verdict: 7.**
Strength: yes, I would play another zone like it: the town, the drops
and the boss intros pull you on.
Weakness: what would stop me is the noise (chat, toasts, badges) and a
camera that keeps losing the hero in tight places.
Evidence: the whole play log; S/t-in-strip.jpg, S/b5-f5.png.

### A: Well animated, well detailed

**A1 Main character model: 7.**
Strength: Rook is a detailed chunky figure (goggles, cloth scarf that
streams, glowing backpack, layered boots), and the weapon in hand and
on the back changes with the loadout.
Weakness: armour upgrades do not show on the body, so the look is the
same at level 1 and level 20.
Evidence: S/p-04-open-8.png, S/p-21-panels.jpg, S/b6-strip.jpg,
S/td-strip.jpg.

**A2 Main character motion: 6.**
Strength: run, sprint, jump and roll poses read; the scarf and pack
follow motion.
Weakness: I saw no slope foot-planting and did not climb by hand, and
the hero got wedged into a boulder in Plumb Heights.
Evidence: S/p-16.png, S/p-33-strip.jpg, S/b3-strip.jpg.

**A3 Combat animations: 7.**
Strength: slash arcs, spear thrusts, bow draw in first person,
knockdown on a big hit, finisher prompt, enemies stagger and lie down.
Weakness: hit-stop was not measurable, and swings are hard to read
under the effect stack.
Evidence: S/p-12-fight-strip.jpg, S/v-w-strip.jpg, S/d-05-aim.png,
M/clips/sword-string-finisher.jpg.

**A4 Enemy models: 8.**
Strength: each robot has its own silhouette: crate spider mites, a
forklift Pallet Jack, a quadcopter drone, a squat Welder with a fuel
tank, a bipedal Riveter, a tripod Sentry, the Big Pallet truck, the
Warden's shielded cube, the Titan of crates.
Weakness: rares and night-shift variants are mostly a tint.
Evidence: S/e1-bp-strip.jpg, S/b4-strip.jpg, S/b5-67.jpg,
S/b6-strip2.jpg, S/v-w-strip.jpg, M/combat/robot-*.jpg.

**A5 Enemy animations: 7.**
Strength: idle hovering, scuttling, a telegraphed ram and fist slam,
a mite that plays dead, deaths into scrap and loot cubes.
Weakness: big enemies move stiffly, and the Titan's motion is mostly
hidden by the camera at its feet.
Evidence: S/e1-bp-strip.jpg, S/p-12-fight-strip.jpg,
S/t-f-strip.jpg.

**A6 NPC models: 7.**
Strength: NPCs are on style and each has a hat, a colour and a prop
(Odell's hard hat, Tally Brock's glasses, Dobbs's apron).
Weakness: the bodies share one rig, and hands are stiff claws in the
close-up.
Evidence: S/p-06-talk.png, S/p-40-post2.png, S/p-14-turnin.png.

**A7 NPC animations: 6.**
Strength: idles, a talk pose, porters walking routes through the
street, a resting adventurer on a bench.
Weakness: I saw no reactions to the player beyond the conversation
camera, and the close-up talk pose barely moves.
Evidence: S/p-04-open-strip.jpg (Dobbin Pike walking),
S/p-14-turnin.png.

**A8 Mounts and creatures: 6.**
Strength: a loaner horse with a lap course and a hoverboard.
Weakness: seen only in the media library, not ridden by me; the horse
frame is small and far.
Evidence: M/features/horse.jpg, M/features/hoverboard.jpg.

### U: UI and HUD well designed

**U1 Title screen: 8.**
Strength: the live 3D town behind a bold CRATEFALL logo, one orange
START ("Level 1 in Brasswick to the Crate Titan"), and a returning
card with level, quest and time played.
Weakness: on desktop the clock tower sits behind "THE PROVING YARD".
Evidence: S/p-01-title.png, S/d-01-title.png.

**U2 Loading screen: 8.**
Strength: a crate-stacking toy, rotating lore tips and named stage bars
with megabytes; worth watching.
Weakness: it is a dark panel stack, not a picture of the zone.
Evidence: S/p-00-loading.png.

**U3 HUD minimal: 5.**
Strength: the action set is icons, HP is a slim bar, chat is an icon
with a badge.
Weakness: it is busy: a multi-line quest tracker, chat lines printed
on the HUD, a "Tuning found" badge that stayed for 10+ minutes, a
ticking event card, a frames-per-second counter, and toasts stacked in
the middle third.
Evidence: S/p-08-quest-tracked.png, S/p-16.png, S/p-40-post2.png,
S/l-01-post.png, S/w9-notices.tsv.

**U4 HUD on the phone: 7.**
Strength: portrait and landscape use the same slots; one large attack
button, roll, jump, skills and a context button stay put; nothing
fights the stick.
Weakness: toasts collide ("GOLD CRATE" under the Tuning badge, "SET
COMPLETE" under it again), and touch feel is `?` until a real phone.
Evidence: S/p-04-open-8.png, S/l-01-post.png, S/l-02-fight.png,
S/b2-strip.jpg, S/t-intro-strip.jpg.

**U5 HUD on desktop: 8.**
Strength: a full MMO HUD: unit frame, action bar with key labels,
chat window with tabs, a quest tracker, minimap with clock, menu bar
with hotkeys, XP bar.
Weakness: text is very small at 1440×900 (tracker and minimap labels).
Evidence: S/d-02-hud.png, S/d-04-bow.png.

**U6 Minimap: 7.**
Strength: a round parchment minimap with north, quest and POI pips,
zone name and clock.
Weakness: it is small, and inside the vault it is a black disc.
Evidence: S/p-08-quest-tracked.png, S/v-00-01.jpg.

**U7 World and zone map: 8.**
Strength: a parchment zone map with fog over the unseen, pins, locks
on gates, band levels, a legend, zoom and travel; you can plan a route
on it.
Weakness: no world map beyond this zone, and the default zoom leaves
the top third empty.
Evidence: S/p-21-panels.jpg, S/p-22-map-out.png,
S/p-23-map-legend.png.

**U8 Character and inventory: 8.**
Strength: the pack is an icon grid with counts and a type sort; the
character sheet shows the portrait, loadout and every stat with its
source ("Pim's plate lining adds more").
Weakness: the pack opens at half height while the other panels are
full height.
Evidence: S/p-21-panels.jpg.

**U9 Quest HUD and log: 7.**
Strength: the log is clean (objectives with checkboxes, rewards,
Track, Map, Abandon, active/open/done tabs), and the tracker gives a
waypoint with a distance.
Weakness: the tracker switched to the last-accepted quest and once
vanished on the walk back; the waypoint path ran into a fence.
Evidence: S/p-10-questlog.png, S/p-08-quest-tracked.png, S/p-20.png.

**U10 Chat and shop UI: 8.**
Strength: chat is an icon with a badge, opening to tabs and one-tap
replies and emotes; the shop sells "1" or "ALL" per item in one tap
with prices.
Weakness: the badge sits at "9+" all the time, so it stops meaning
anything.
Evidence: S/p-28-chat.png, S/p-26-sell.png, S/p-25-shop.png.

**U11 Hints once; no dev chrome: 6.**
Strength: hints fire once at the moment they matter (Getting around,
Ranged weapons, Scope it, Gate elite, Bounties).
Weakness: a green frames-per-second number shows to players without
`?dev`, and the tips arrive several a minute in the first ten minutes.
Evidence: S/p-04-open-8.png ("60" at top), S/d-02-hud.png,
S/w9-notices.tsv.

### P: Polished and detailed, no slop

**P1 No placeholder: 7.**
Strength: no grid floors, stencils or grey boxes anywhere I went.
Weakness: the west course floors are plain slabs and some boulders are
one stretched texture, which reads close to blockout.
Evidence: M/zone/west-physics-yard.jpg, M/zone/west-hover-park.jpg,
S/b3-strip.jpg.

**P2 No slop: 7.**
Strength: one style across town, bands, vault and arena.
Weakness: half-done corners: the west yards, the stretched cliffs, and
HUD text that overprints itself.
Evidence: S/b3-strip.jpg, S/v-w-strip2.jpg, M/zone/west-*.jpg.

**P3 Every seen m² polished: 6.**
Strength: town and outposts hold up from all sides on the walks I took.
Weakness: close to the rocks it falls apart (blurry faces, camera
inside the rock), and the Docks' container walls are flat panels at
arm's length.
Evidence: S/b5-strip.jpg, S/b5-f5.png, S/b3-strip.jpg,
S/b2-gstrip.jpg.

**P4 Physics works: 6.**
Strength: knockback, lying-down robots, loot that pops and falls, no
floating props seen.
Weakness: the camera clips into geometry often, and the hero wedged
into a boulder in Plumb Heights.
Evidence: S/p-29-camclip.png, S/b3-strip.jpg, S/b5-f5.png.

**P5 Stability: 7.**
Strength: about 45 minutes of play across all bands, the vault and the
arena with no crash, soft lock or fall through the world; death
returns you safe.
Weakness: the zone's own QA records a fall through the vault floor
(caught by a safety net, cause not found); a checkpoint save written
in the vault reloaded with the vault still "entered" and no robots
outside (a dev path, not a player one).
Evidence: S/t-f-strip.jpg (DOWN, returning to safety); zone
`docs/AAA-PLAN.md` "The vault stall, found".

**P6 Frame rate: ?.**
Strength: the in-game counter read 56–60 in every frame, under load,
headless at medium quality.
Weakness: no phone reading, and I could not read draw calls or heap
before my browser was killed; `?` until Jake plays it on a device.
Evidence: S/p-04-open-8.png, S/b4-strip.jpg ("56"), S/td-strip.jpg.

**P7 Sanity check of done: 6.**
Strength: death and restart work ("DOWN · Nothing is lost"), the
competent bot had the Titan at 45 % in phase 2 with no deaths, and the
zone's own fresh boosted run killed the Titan and turned in Cratefall;
a "CRATEFALL · The Crate Titan is destroyed" banner and an AFTER HOURS
hand-over exist.
Weakness: I did not see the Titan die or the hand-in myself (session
killed), and the zone-complete moment is a banner and a strongbox, not
a moment.
Evidence: S/t-f-strip.jpg, S/td-strip.jpg; zone `docs/AAA-PLAN.md`
"Full run, boosted x10 … the Titan died"; `src/world/arena.ts` line
972; `src/systems/overtime/index.ts` lines 81–88.

## Category and overall scores

| Category                         | Score | `?` |
|----------------------------------|------:|----:|
| G Graphics                       | 7.7   | 0   |
| W Good zone, content, world      | 7.3   | 0   |
| M Good and fun MMO               | 7.5   | 0   |
| A Well animated, well detailed   | 6.8   | 0   |
| U UI and HUD                     | 7.3   | 0   |
| P Polished, no slop              | 6.5   | 1   |
| **Overall**                      | 7.2   | 1   |

## W9 timings (first 15 minutes, portrait, fresh save)

Seconds from the START tap. Before 174 s some of the clock is tool
time (about 30 s at Odell).

| t (s) | Beat                                              | Kind        |
|------:|---------------------------------------------------|-------------|
| 3     | Opening fly-over, "tap to skip"                   | notice      |
| 8     | Control; "Getting around" tip; Odell "!" visible  | notice      |
| 87    | First Day on the Yard and Grand Tour accepted     | interaction |
| 132   | Through the east gate; rare mite camp; telegraph  | notice      |
| 147   | First kill                                        | interaction |
| 178   | Camp cleared; Jackpot loot; tuning found          | notice      |
| 207   | Hand-in; level 2; chat "ding! grats"              | interaction |
| 223   | Rain rolls in                                     | notice      |
| 236   | Weapon Range found; 296 dummies knocked flat      | interaction |
| 355   | Hand-in; Trainer Bow                              | interaction |
| 420   | Armoury: browse, sell, supplies; chat opened      | interaction |
| 480   | CRATEFALL supply drop, 0:36 on the clock          | set piece   |
| 522   | Drop reclaimed (fail branch, missed)              | set piece   |
| 597   | Three bounties paid; brass cog                    | notice      |
| 611   | Second drop inbound, Crate Fields                 | set piece   |
| 641   | Night shift clocks on                             | set piece   |
| 680   | Sir Nibbles sighted                               | notice      |
| 759   | Level 3; drop guards down                         | interaction |
| 787   | Supply drop opened                                | set piece   |
| 850   | Tallyline Post; Count the Holes accepted          | interaction |

| Measure                          | Target       | Measured        |
|----------------------------------|--------------|-----------------|
| Notice                           | 1 per 20–40 s| 16 per min      |
| (of which chat lines)            |              | 7 per min       |
| Longest quiet                    |              | 16.7 s          |
| Interaction                      | 1 per 1–2 min| 1 per 40–90 s   |
| Set piece                        | 1 per 5–15 m | 1 per 2–4 min   |
| Level at 15 min                  |              | 3               |

## Top five strengths

1. A style it owns and a strong first frame: the live 3D title, the
   fly-over and Brasswick's street are the best-looking start of a
   zone I have seen at phone size (G1, U1).
2. Happenings with a clock and a fail branch: the Cratefall supply
   drop, the night shift and storm hour make the zone change without
   you (W11, W12).
3. Bosses as set pieces: the Titan's crate-assembly intro and three
   phases, the Warden's exam, elite tells with answers (W5).
4. Real MMO systems that all work by touch: givers, quest log, shop
   buy and sell, chat with replies, map with fog and travel, Tally
   Book (M3, M4, U7, U8).
5. The camera spec done right: third person, first person on a drawn
   bow, right-click aim as a toggle (M9).

## Top ten gaps (ranked by what fixing them adds to W and M)

1. **Noise, no ebb.** Sixteen HUD notices a minute, chat at seven,
   stacked toasts and badges that never clear. Cut the chat rate, let
   quiet happen, retire stale badges (W9, U3, M1, U11).
2. **Camera collision.** The camera sits inside rocks, stalls and
   boss legs and loses the hero; in Rivet Row a fight was fought
   blind (M9, P3, P4, G4).
3. **Fights are crowds.** Four or more attackers is normal; hold to
   two at a time and stagger aggro (M7).
4. **Traversal snags.** Fences on waypoint paths, the Blast Wall,
   boulders and container pockets; the guide should route round them
   (W10, M8).
5. **The west toys look like rigs.** The courses are flat slabs; dress
   them like the town so non-combat play pulls (W7, G2, P1).
6. **Economy without a sink.** 1,658 scrip at level 3 with nothing to
   buy; tie early scrip to something wanted (M5, M6).
7. **Quest hand-holding.** The tracker jumps to the newest quest;
   bounties pay themselves while saying to visit the board (U9, M4,
   W1).
8. **Enemy mix.** Rares too common, the Arc Field all sentries, night
   variants a tint (W4, A4).
9. **A zone-complete moment.** After the Titan, a banner and a box;
   make the hand-in a scene (P7, M6).
10. **Close-up terrain.** Stretched, blurry rock faces and stepped
    cliffs reused across bands (G2, G5, P3).

## Fix-first

No P criterion scored 0–2. Broken mechanics to fix first:

- The follow camera ends up inside rock in Rivet Row with the hero out
  of view during a fight (S/b5-f5.png, S/b5-strip.jpg).
- The quest tracker swaps to the newest quest on accept and once
  vanished on the walk back (S/p-08-quest-tracked.png, S/p-20.png).
- "Tuning found · 2 waiting" stays on screen for 10+ minutes and
  collides with banners (S/l-01-post.png, S/b2-strip.jpg).
- Toast and combat text overprint each other ("OUT OF TIME" over
  "BROKEN", "GOLD CRATE" under the badge) (S/v-w-strip2.jpg).
- A frames-per-second counter shows to players without `?dev`
  (S/p-04-open-8.png).

## Verdict

Cratefall is a fun MMO zone near the bar: it looks finished and
owned, the town is a real hub, the systems all work by touch, and the
supply drops, night shift and bosses give it happenings and set
pieces most zones lack. What stops it is polish under pressure, not
missing content: a HUD that never goes quiet, a camera that loses the
hero in tight places, fights that routinely pile four robots on you,
snags on the walk, and a west half whose toys look like test rigs. Fix
the noise and the camera and it reads as an AA zone; it is 7.2 now.

```json
{"zone": "Cratefall", "side": "cleanroom",
 "sha": "26d30fcb348449077632d7ba2daedcae1879bcee",
 "author": "opus",
 "scores": {"G1": 8, "G2": 7, "G3": 8, "G4": 7, "G5": 8, "G6": 8,
  "W1": 8, "W2": 8, "W3": 8, "W4": 7, "W5": 8, "W6": 7, "W7": 6,
  "W8": 7, "W9": 6, "W10": 6, "W11": 8, "W12": 8,
  "M1": 8, "M2": 7, "M3": 8, "M4": 8, "M5": 7, "M6": 8, "M7": 7,
  "M8": 7, "M9": 8, "M10": 7, "M11": 8, "M12": 7,
  "A1": 7, "A2": 6, "A3": 7, "A4": 8, "A5": 7, "A6": 7, "A7": 6,
  "A8": 6,
  "U1": 8, "U2": 8, "U3": 5, "U4": 7, "U5": 8, "U6": 7, "U7": 8,
  "U8": 8, "U9": 7, "U10": 8, "U11": 6,
  "P1": 7, "P2": 7, "P3": 6, "P4": 6, "P5": 7, "P6": null, "P7": 6}}
```
