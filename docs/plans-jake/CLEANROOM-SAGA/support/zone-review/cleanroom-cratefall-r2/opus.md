# Cratefall (round 2), clean room: opus review

> Written by: Claude (opus reviewer, blind)

## Header

- **Zone:** Cratefall (Highland Foundry remaster), slug `cratefall-r2`
- **Side:** clean room
- **Repo:** `/Users/raynos/projects/game-demos/showcase-zone-clean-room`
- **SHA reviewed:** `5b8326f0d9394081a4149c21d8939b447abf566d` (as the
  prompt pinned). `git fetch` showed `origin/main` already at `c016f34`,
  two commits ahead; the local checkout was
  `main...origin/main [behind 2]`, clean. This review scores `5b8326f`
  only.
- **Author:** opus
- **Date:** 2026-12-02
- **Launch:** `git archive 5b8326f` into
  `tmp/zone-review/cratefall-r2-cleanroom-opus/src`, `node_modules`
  linked to the repo's own, `npx vite build` (built in 0.3 s, worked),
  `npx vite preview --port 5230 --strictPort` (worked). Browser:
  `agent-browser --session zr-cratefall-r2-cleanroom-opus`, phone
  portrait 402×874 @2, landscape 874×402 @2, desktop 1440×900.
- **How it was played:** a fresh save from the title, by hand through
  the virtual stick, the action buttons and the real menus for the
  first ~17 minutes of save time (to level 2). My steering used small
  in-page helpers and the zone's own bot library (`tools/bot/*.js`,
  injected without its main loop) for walking and fights, with me
  choosing every goal. Later bands used the zone's own checkpoints
  (`tools/bot/checkpoints.js`, dev cheats that write a save, then a
  reload **without** `?dev`): `l4-docks`, `vault`, `gauntlet`, `titan`.
  Everything after each reload was played through the stick and
  buttons. One teleport was used, after the Titan, to reach Brask for
  the turn-in (the bot was chain-fighting in the Arc Field).
- **Evidence paths:** `shots/…` means
  `tmp/zone-review/cratefall-r2-cleanroom-opus/shots/` in this repo;
  `media/…` means `docs/media/…` in the zone repo at `5b8326f`.

## Scores at a glance

| Id  | Score | Id  | Score | Id  | Score | Id  | Score |
|-----|------:|-----|------:|-----|------:|-----|------:|
| G1  | 7     | W7  | 7     | M7  | 7     | U2  | 8     |
| G2  | 6     | W8  | 6     | M8  | 7     | U3  | 6     |
| G3  | 7     | W9  | 7     | M9  | 7     | U4  | ?     |
| G4  | 5     | W10 | 5     | M10 | 7     | U5  | 8     |
| G5  | 7     | W11 | 8     | M11 | 8     | U6  | 7     |
| G6  | 7     | W12 | 8     | M12 | 7     | U7  | 7     |
| W1  | 7     | M1  | 8     | A1  | 7     | U8  | 8     |
| W2  | 8     | M2  | 7     | A2  | 6     | U9  | 7     |
| W3  | 7     | M3  | 8     | A3  | 7     | U10 | 8     |
| W4  | 7     | M4  | 8     | A4  | 8     | U11 | 7     |
| W5  | 8     | M5  | 7     | A5  | 7     | P1  | 7     |
| W6  | 8     | M6  | 7     | A6  | 5     | P2  | 6     |
|     |       |     |       | A7  | 6     | P3  | 6     |
|     |       |     |       | A8  | 6     | P4  | 5     |
|     |       |     |       | U1  | 8     | P5  | 6     |
|     |       |     |       |     |       | P6  | ?     |
|     |       |     |       |     |       | P7  | 6     |

## Category scores

| Category                              | Score | `?` |
|---------------------------------------|------:|----:|
| G Graphics                            | 6.5   | 0   |
| W Good zone, content, world           | 7.2   | 0   |
| M Good and fun MMO                    | 7.3   | 0   |
| A Well animated, well detailed        | 6.5   | 0   |
| U UI and HUD                          | 7.4   | 1   |
| P Polished, no slop                   | 6.0   | 1   |
| **Overall**                           | **6.8** | **2** |

## G: Graphics

**G1 Look and feel: 7.** Strength: the first live frame is a real wow:
the title screen renders the brass armillary fountain over a
timber-and-stone square with a clean serif wordmark, and the intro
flyover sweeps over the smokestacks with drones carrying crates. The
Highland look (stone town, iron derricks, cranes, robots made of crates)
is coherent and has its own identity. Weakness: style drifts at the
edges: the loading screen's painted background reads like AI concept
art, NPC faces are photo-textured on low-poly bodies, and the distant
skyline is a flat painted card. The zone spec's "warm orange and cool
grey workshop palette with cyan accents" is now mostly grey stone and
blue night. Evidence: `shots/01-loading-p.png`,
`shots/02-loading-a.png`, `shots/04-intro-sheet.jpg`,
`shots/03-enter-p.png`, `media/zone/skyline-from-town-d.jpg`.

**G2 Detail of the zone: 6.** Strength: Brasswick is dense:
half-timbered houses, banners, hanging shop signs, lamps, market stalls,
barrels, leaf litter, flowers round the fountain. The bands carry their
own props (Berth Nine containers and cranes, slag ladles, Rivet Row
gantries, arc coils). Weakness: density falls off away from town: the
Training Vault is the same stone wall tiled room after room with
pixel-font words painted on the walls, the hoverboard park is bare
concrete, and the Slagworks floor reads as an open dirt plain with a few
ladles. Evidence: `shots/06-odell.png`, `shots/10-after-accept.png`,
`shots/46-vault-portal.png`, `shots/sheet-vault1.jpg`,
`shots/sheet-climb.jpg`, `media/zone/brasswick-market-d.jpg`,
`media/features/hoverboard-p.jpg`.

**G3 Light and image: 7.**
Strength: a day cycle that I watched turn to a starry night, wet
reflections on cobbles in rain, lamp pools, bloom and god rays, warm
shafts in the Titan hall; shadows ground the hero and props well.
Weakness: night goes very blue-dark and flat in the western courses
(the physics yard and riding course read as one blue tone), and daytime
far terrain is hazed and a little washed.
Evidence: `shots/sheet-torange.jpg`, `shots/sheet-physics2.jpg`,
`shots/sheet-ride2.jpg`, `shots/39-land-town.png`,
`shots/sheet-titan-intro.jpg`.

**G4 Composition: 5.** Strength: authored views are framed well: the
intro flyover, the Titan assembly cut, the east-gate road toward the
derrick, Big Pallet in front of the Plumb Heights gate sign. Weakness:
the free camera often frames walls: it jammed against the armoury, a
shipping container, a tree at the Rock and a gauntlet pillar.
Conversation shots are blocked by the hero's own weapon or a foreground
prop (Odell, Brask). The 15 m Titan is mostly framed at belly height,
and the skyline is a flat painted backdrop. Evidence:
`shots/07-talk-odell.png`, `shots/65-complete-1.png`,
`shots/36-chat-p.png`, `shots/44-bigpallet-approach.png`,
`shots/sheet-rock-orbit.jpg`, `shots/sheet-titan1.jpg`.

**G5 Biomes look distinct: 7.** Strength: each band reads at a glance:
Crate Fields' golden grass and derricks, Pallet Docks' containers, Plumb
Heights' red-orange canyon, the Slagworks' grey ladles, Rivet Row's
gantries, the Arc Field's cyan coils in storm. The west's courses each
have a sign and a shape. Weakness: the Slagworks and Arc Field share the
same grey rock walls, and the western courses at night all collapse into
one blue. Evidence: `media/zone/plumb-heights-p.jpg`,
`media/zone/rivet-row-p.jpg`, `media/zone/slagworks-p.jpg`,
`media/zone/arc-field-storm-p.jpg`, `shots/sheet-elite1.jpg`.

**G6 Effects: 7.**
Strength: swing arcs, hit sparks, crit numbers, BROKEN and DODGED tags,
landing-ring and ram telegraphs, the Warden's laser and red zones, rain
splashes, roll dust, the riding rings; the fountain's water arcs and
ripples.
Weakness: the effects lean on HUD-like decals (flat rings, flat arcs)
more than particles with volume; hit flashes are small for robots this
size.
Evidence: `shots/19-fight-4.png`, `shots/sheet-elite1.jpg`,
`shots/sheet-warden.jpg`, `shots/sheet-warden3.jpg`,
`shots/sheet-titan2.jpg`.

## W: Good zone, good content, good world

**W1 First five minutes: 7.**
Strength: title, a short skippable flyover, a one-line move hint, and a
waypoint to a "!" giver 33 m away; his first job sends you out the east
gate to break five Crate Mites, and the field outside is full of them.
Weakness: the title says "Meet Yardmaster Odell at the east gate" but he
stands in the square; the mites ambush the moment you clear the gate,
two at once, so the first fight starts before you have looked at the
band.
Evidence: `shots/01-loading-p.png`, `shots/04-intro-sheet.jpg`,
`shots/07-talk-odell.png`, `shots/sheet-tmp.jpg`,
`shots/sheet-fight1.jpg`.

**W2 Zone depth: 8.**
Strength: six bands L1–18 each with an outpost and gate elite, ten
western courses, a four-chamber dungeon, a five-wave gauntlet, the Titan
arena, 36 quests, a 155-entry Tally Book (52 cogs, 9 vistas, 19 caches,
5 secrets) and after-hours content.
Weakness: some courses are thin set-pieces (the hoverboard park is a
concrete pad), and band content leans on the same camp-and-bounty shape.
Evidence: `shots/13-map-out-p.png`, `shots/11-questlog-p.png`,
`shots/sheet-panels.jpg`, `shots/41-board-p.png`.

**W3 Zone quests: 7.**
Strength: a main chain of about twenty quests from "First Day on the
Yard" to "Cratefall", across three givers by tier, with voiced-in-text
reasons ("put them back in their boxes"), weapon and title payoffs, and
a multi-objective Grand Tour.
Weakness: some steps are chores: "Waste Not" was complete the moment I
took it (salvage already in the pack), and "Find the Weapon Range" is a
walk.
Evidence: `shots/09-accept.png`, `shots/21-turnin.png`,
`shots/11-questlog-p.png`, quest log text in the play log.

**W4 Zone enemies: 7.**
Strength: a distinct robot per band (mite, pallet jack, plumb drone,
welder, riveter, arc sentry) with rare variants (Rare Arc Sentry with a
Staticline mechanic), night variants and named elites (Gatecrasher, Big
Pallet, Shift Lead Cinder, Foreman Unit 7).
Weakness: elites as soft gates are soft: the L6 Big Pallet fell to a
level-4 character (checkpoint kit, competent bot) without taking damage,
so the gate does not gate.
Evidence: `shots/42-docks-2.png`, `shots/sheet-bp.jpg`,
`shots/sheet-riveter.jpg`, `shots/sheet-gaunt1.jpg`, bot fight log
(level 4: 34 kills, 53 damage taken).

**W5 Special bosses: 8.** Strength: the Vault Warden is a real set
piece: a named intro card, three phases, drone adds, and a phase-3
"strike the lamps in order" puzzle. The Crate Titan assembles itself
from crates in a cutscene and fights in three phases (fist planted, core
exposed after the beam, Meteor Drive overdrive) with mite adds. Both sit
behind portals; neither is met by accident. Weakness: the Titan is hard
to read at phone size: the camera holds on its legs and torso, so its
arms and the giant silhouette are mostly off-frame. Evidence:
`shots/sheet-climb.jpg`, `shots/sheet-warden.jpg`,
`shots/sheet-warden3.jpg`, `shots/sheet-titan-intro.jpg`,
`shots/sheet-titan1.jpg`, `shots/sheet-titan2.jpg`.

**W6 Combat activities: 8.**
Strength: a contract board with three rotating bounties (kill count,
timed camp clears, streaks), hunts and wanted posters, camp clears, a
supply-drop event, the gauntlet's named waves ("Swarm", "Crossfire")
with a mid elite, and after-hours modes.
Weakness: I did not finish the gauntlet (see W10), and the bounty kinds
repeat band to band.
Evidence: `shots/41-board-p.png`, `shots/sheet-gaunt1.jpg`,
`shots/sheet-afterclose.jpg`, `shots/sheet-physics.jpg`.

**W7 Non-combat activities: 7.** Strength: I played the weapon range
dummies, the physics yard's winch and timed lock-up puzzle, and a full
riding lap (12 rings, a timer, about 26 s at a gallop). The west also
has climbing, movers, grapple, zipline, hoverboard and the Rock lookout,
each with a sign and a best time. Weakness: the riding course gate post
snagged the zone's own bot on the horse, and the hoverboard park looks
bare in its frames. Evidence: `shots/23-dummy-2.png`,
`shots/sheet-physics2.jpg`, `shots/sheet-ride.jpg`,
`shots/sheet-ride2.jpg`, `media/features/hoverboard-p.jpg`,
`media/zone/west-climb-yard-p.jpg`.

**W8 Exploring pays: 6.** Strength: the Tally Book hints at each find
("High up, on top of something tall, close by Jetty's End"), there are
chests in every band and map "?" markers for unknown outposts. Weakness:
I did not find a cache or cog by hand in my play, so the payoff itself
is unplayed (capped at 6). Evidence: `shots/sheet-panels.jpg` (Tally
Book), `shots/13-map-out-p.png`.

**W9 Density and flow: 7.**
Strength: in the first ~17 minutes something new arrived often: the
flyover, the square, the gate ambush, band titles, camp clears, night
falling, rain, a night-elite sighting, the Cratefall drop timer, the
lock-up puzzle. Interactions came every one to two minutes, and the
supply drop landed as a set piece around minute 11.
Weakness: the walks between western courses are long (180–440 m
waypoints), and the flow is front-loaded with tracker and toast noise.
Evidence: W9 table below; `shots/sheet-physics2.jpg`,
`shots/sheet-ride.jpg`.

**W10 Built well: 5.**
Strength: roads read, waypoints route "via East Gate" or "via Stable
Gate", gates carry band signs with level ranges, and walks to town,
range, physics yard and the docks went through cleanly.
Weakness: in the gauntlet, the door from court II to court III wedged
the zone's own bot against a pillar for over 100 s, and my own steering
then ended outside the sealed court, with the run stuck "between waves"
and no way back in; I could not reach wave 5. The loaner horse snagged
on the riding course's gate post.
Evidence: `shots/55-gaunt-30.png`, `shots/56-gaunt-unstuck.png`,
`shots/58-courtC-b.png`, `shots/60-doorC.png`,
`shots/27-ride-lap2.png`.

**W11 Happenings: 8.**
Strength: the Cratefall supply drop runs on a visible timer with a
distance and "Guarded, 3 left", is carried in by drones you can see in
the sky, and the zone chat talks about it. Night elites are announced as
sightings; storm hour and beacons exist.
Weakness: I did not see the drop's fail branch play out, and the timer
lives only in the tracker.
Evidence: `shots/sheet-physics.jpg`, `shots/sheet-ride2.jpg`,
`shots/42-docks-2.png`, `shots/36-chat-p.png`,
`media/zone/storm-beacon-p.jpg`.

**W12 Pillars and signature: 8.**
Strength: crates are everywhere and mean something: Crate Mites, crate
drops, the Crate Titan built from crates, a crate-stacking game on the
loading screen. The tone is warm and funny (titles like "Mostly
Unbitten", "Forklift Certified").
Weakness: the Highland stone-town remaster softens the original
orange-grey workshop identity the spec asks for.
Evidence: `shots/02-loading-a.png`, `shots/sheet-titan-intro.jpg`,
`shots/42-docks-2.png`.

## M: Good and fun MMO

**M1 Feels alive: 8.**
Strength: simulated adventurers with names and titles fight beside you
("Hollis Brae, Mostly Unbitten"), zone chat runs Trade, Zone and Group
lines that react to the drop and the storm, townsfolk carry crates.
Weakness: the adventurers are scattered; I never saw a group run or one
reacting to my emote.
Evidence: `shots/42-docks-2.png`, `shots/36-chat-p.png`,
`shots/40-desk-town.png`, `media/features/adventurers-p.jpg`.

**M2 Levels and bands: 7.**
Strength: levels 1–20 from kills, six bands of three levels with gate
elites, level numbers on every nameplate, yellow "!" and "?" givers, and
"New job, level 1" tags in dialogue.
Weakness: I did not see a grey "!" for a too-high quest or clear con
colours on nameplates (levels are numbers in white).
Evidence: `shots/10-after-accept.png`, `shots/21-turnin.png`,
`shots/14-map-legend-p.png`.

**M3 A hub: 8.** Strength: Brasswick has three quest givers by tier, the
Armourer, Pim the Tinker, a stable hand, a contract board, a trophy wall
and many named folk; givers talk in short lines with personality.
Weakness: the hub is spread along streets, so a turn-in plus two shops
is several walks. Evidence: `shots/07-talk-odell.png`,
`shots/29-armourer.png`, `shots/37-tinker-p.png`,
`shots/41-board-p.png`.

**M4 Systems work: 8.** Strength: accept, track, turn in, abandon, map
pin; buy upgrades, sell one or all salvage; chat with channels and quick
replies. All worked first time through the real buttons. Weakness: the
dialogue pages one line at a time with a tap each, slow for returning
players. Evidence: `shots/09-accept.png`, `shots/30-shop-p.png`,
`shots/32-sell-p.png`, `shots/38-tinker-bought.png`,
`shots/36-chat-p.png`.

**M5 Loot and economy: 7.**
Strength: kills drop salvage that feeds tinker upgrades and forge tiers,
weapons unlock by level and show "+14 on yours", Scrip has real sinks.
Weakness: Scrip piles up fast in later bands (over 6,500 at level 18 on
the checkpoint path), so late purchases stop mattering.
Evidence: `shots/30-shop-p.png`, `shots/37-tinker-p.png`,
`shots/sheet-titan2.jpg`.

**M6 Core loop: 7.**
Strength: fight, XP, level, a new bow, a tinker upgrade, the next band;
my first session ended on level 2, a new weapon and a permanent upgrade.
Weakness: the early payoff is small and the finale is quiet (see P7),
and fights felt easy for a competent player.
Evidence: `shots/21-turnin.png`, `shots/38-tinker-bought.png`,
bot fight logs.

**M7 Combat is fun: 7.**
Strength: telegraphs on the ground before hits, off-screen red arrows,
never more than two attackers in my fights, dodge, counter, break and
finisher, per-elite mechanics with a one-line hint.
Weakness: difficulty is low for competent play: Big Pallet at level 4
and the Warden at level 10 cost almost nothing. I steered fights mostly
through the zone's competent bot, so the hand feel is lightly sampled.
Evidence: `shots/19-fight-4.png`, `shots/sheet-bp.jpg`,
`shots/sheet-riveter.jpg`, bot fight logs.

**M8 Movement and mounts: 7.**
Strength: sprint, roll, jump and climb work; the horse is fast (about
15 m/s, a lap in 26 s) with a riding HUD that drops to two buttons; a
hoverboard, zipline and grapple exist.
Weakness: snags on gate posts and pillars; mounting is a walk to the
stable before any lap.
Evidence: `shots/sheet-ride.jpg`, `shots/sheet-ride2.jpg`,
`shots/28-ride-end.png`, `shots/sheet-climb.jpg`.

**M9 Camera controls: 7.**
Strength: third person by default; on desktop, right click is a tap
toggle into a first-person scope and a second tap leaves it; the bow in
the docks fight drew into first person.
Weakness: a drawn rifle at the hip stays over the shoulder until you
aim; camera collision is cramped (scored under G4 and P4).
Evidence: `shots/sheet-desk-aim.jpg`, `shots/sheet-elite1.jpg`
(frame 5), `src/systems/shooter.ts` toggle default.

**M10 Audio: 7 (coverage; sound unheard).**
Strength: fully synthesized score with 17 music states (title, town,
wild, night, storm, dungeon, gauntlet, boss, a layer set per band with
explore, combat and elite intensity), about 134 SFX ids and 27 ambient
loops (market, fountain, clock, lake, rain on metal, docks, slag).
Weakness: everything is procedural; whether it sounds good is `?` until
Jake listens.
Evidence: `src/core/audio/music.ts`, `src/core/audio/loops.ts`,
`src/core/audio/sfx-*.ts` at `5b8326f`.

**M11 World systems and return: 8.**
Strength: day and night, rain and storm all seen; night elites; after
the Titan, "After Hours" opens backhaul orders, overtime at the portals
and the Long Shift; rotating bounties, personal bests, the Tally Book.
Weakness: I did not play an after-hours mode.
Evidence: `shots/sheet-torange.jpg`, `shots/sheet-ride2.jpg`,
`shots/sheet-afterclose.jpg`, `media/features/after-hours-*-p.jpg`.

**M12 Verdict: 7.** Strength: after the Titan I wanted to see the
after-hours modes; the zone has enough systems and charm to make a
second zone appealing. Weakness: the soft difficulty and the flat ending
would make me hesitate. Evidence: the play as a whole;
`shots/sheet-titan2.jpg`, `shots/sheet-afterclose.jpg`.

## A: Well animated, well detailed

**A1 Main character model: 7.**
Strength: Rook has a readable face, layered armour, a cloth cape, a bag,
and the loadout shows on the back (sword, spear, bow, rail rifle).
Weakness: the armour is a little plasticky up close, and the cape clips
through the back weapon.
Evidence: `shots/sheet-physics2.jpg` (front), `shots/33-char-p.png`,
`shots/56-gaunt-unstuck.png`.

**A2 Main character motion: 6.**
Strength: a lean into runs, roll dust, mounting and riding poses, climb
moves in the vault.
Weakness: wedged against walls the hero keeps a climbing pose while
rising in place, and I saw no feet adapting to slopes in my frames.
Evidence: `shots/55-gaunt-30.png`, `shots/sheet-climb.jpg`,
`shots/sheet-ride.jpg`.

**A3 Combat animations: 7.**
Strength: broad swings with trails, spear thrusts, hit numbers and
BROKEN breaks, the bow drawn in first person, death to a grey "DOWN"
screen.
Weakness: from stills, hit reactions on robots are small and hit-stop is
not obvious.
Evidence: `shots/19-fight-4.png`, `shots/sheet-elite1.jpg`,
`media/clips/sword-string-finisher.mp4`, `media/hud/death-l.jpg`.

**A4 Enemy models: 8.**
Strength: each robot has its own silhouette: a crate on spider legs, a
tracked pallet jack, a quadcopter with a plumb bob, a bulky welder, a
tripod arc sentry; the Warden and Titan are detailed and chunky.
Weakness: materials repeat (the same crate texture on many kinds).
Evidence: `shots/19-fight-4.png`, `shots/sheet-elite1.jpg`,
`shots/sheet-riveter.jpg`, `shots/sheet-warden.jpg`,
`shots/sheet-titan1.jpg`.

**A5 Enemy animations: 7.**
Strength: mites leap with a landing ring, Big Pallet winds up a ram with
a cone, sentries charge a coil, the Warden fires a tracked laser.
Weakness: judged from stills and my fights; idles and deaths are quick.
Evidence: `shots/sheet-bp.jpg`, `shots/sheet-warden3.jpg`,
`media/clips/elite-gatecrasher.mp4`.

**A6 NPC models: 5.**
Strength: each giver is recognisable (Odell's flat cap, Brask's red cap
and pauldron) and the townsfolk vary.
Weakness: faces are photo textures on low-poly heads and bodies, with a
visible seam where Odell's head meets his collar and blurry clothing
textures; Brask is toon-like beside him, so NPCs do not share one style.
Evidence: `shots/21-turnin.png`, `shots/07-talk-odell.png`,
`shots/65-complete-1.png`.

**A7 NPC animations: 6.** Strength: mouths move in dialogue, givers nod,
townsfolk walk routes carrying crates, adventurers fight. Weakness:
dialogue poses are stiff and the hero stood inside Brask during the
turn-in. Evidence: `shots/sheet-complete.jpg`,
`shots/sheet-afterclose.jpg`, `shots/06-odell.png`.

**A8 Mounts and creatures: 6.**
Strength: the loaner horse has a textured head, bridle and saddle, and
gallops at speed.
Weakness: from behind its body reads smooth and plasticky, with blocky
legs.
Evidence: `shots/sheet-ride.jpg`, `shots/28-ride-end.png`,
`media/features/horse-p.jpg`.

## U: UI and HUD well designed

**U1 Title screen: 8.**
Strength: a live render of the brass armillary over the square, a clear
"Enter Brasswick" with the first goal under it, settings and a view
toggle; it sets the tone.
Weakness: the goal line names the wrong place for Odell.
Evidence: `shots/01-loading-p.png`.

**U2 Loading screen: 8.**
Strength: detailed and worth watching: a crate-stacking mini game, tips,
and a breakdown by part (engine, cast and robots, surfaces, building the
zone) with sizes and "saved for offline play".
Weakness: the background painting reads as AI concept art.
Evidence: `shots/02-loading-a.png`, `shots/02-loading-b.png`.

**U3 HUD minimal: 6.** Strength: exploring is clean: minimap, menu, one
waypoint, the action cluster; HP appears with combat; riding drops to
two buttons. Weakness: the tracker grows to the whole Grand Tour (six
lines) plus the Cratefall timer, a bounty and loot lines; combat adds
stacked cooldown numbers round the attack button; late game the phone
cluster reaches nine to eleven buttons, over a seven-button budget.
Evidence: `shots/36-chat-p.png`, `shots/sheet-warden3.jpg`,
`shots/sheet-rock-orbit.jpg`, `shots/sheet-afterclose.jpg`.

**U4 HUD on the phone: ? (per anchor).**
Notes: portrait and landscape share slots; minimap top right (portrait)
or top left (landscape); primary attack about 150 px of 874 tall in
portrait. In landscape the waypoint label overlapped the tracker's first
line. Late game the cluster holds 9 to 11 buttons. "Esc" and "Space"
keyboard chips show on touch panels.
Evidence: `shots/39-land-town.png`, `shots/sheet-afterclose.jpg`,
`shots/sheet-rock-orbit.jpg`, `media/hud/busy-fight-l.jpg`.

**U5 HUD on desktop: 8.** Strength: a full MMO HUD: chat window with
tabs and quick replies, a hotbar with key labels, a unit frame, an XP
bar, minimap with clock and zone, tracker, a micro menu. Weakness: the
tracker text is very small at 1440×900. Evidence:
`shots/40-desk-town.png`, `media/zone/skyline-from-town-d.jpg`.

**U6 Minimap: 7.**
Strength: round, north-up, roads, buildings, quest markers, robot dots,
zone name under it.
Weakness: small at phone size and busy in town; interiors show nearly
nothing.
Evidence: `shots/06-odell.png`, `shots/19-fight-4.png`,
`shots/47-vault-a.png`.

**U7 Zone map: 7 (single zone, cap 8).**
Strength: bands with level ranges and colours, a legend, locked gates,
"?" for unknown posts, travel, zoom, the tracked quest.
Weakness: zoomed in it blurs and loses your position, and the portrait
layout leaves a large empty band.
Evidence: `shots/13-map-out-p.png`, `shots/14-map-legend-p.png`,
`shots/12-map-p.png`, `shots/59-gauntlet-map.png`.

**U8 Character and inventory: 8.**
Strength: a portrait card with title and XP, attributes that say where
each comes from, loadout, perks and records tabs; a 16-slot pack with
clear icons and a sort.
Weakness: the pack's gear tab and item details need a tap to discover.
Evidence: `shots/sheet-panels.jpg`.

**U9 Quest HUD and log: 7.**
Strength: the next step is always named with a waypoint ("via East
Gate · 38 m"), and the log shows objectives, rewards, track, map and
abandon.
Weakness: multi-step quests flood the HUD tracker; the vault tracker
showed "Vault Warden defeated" as the goal before he was.
Evidence: `shots/11-questlog-p.png`, `shots/16-eastgate.png`,
`shots/47-vault-a.png`.

**U10 Chat and shop UI: 8.**
Strength: chat is an icon that opens channel tabs and quick replies;
shops are fast with level locks, power deltas, one-tap "Sell all".
Weakness: the Supplies tab sells only one item.
Evidence: `shots/36-chat-p.png`, `shots/30-shop-p.png`,
`shots/32-sell-p.png`.

**U11 Hints once, no dev chrome: 7.**
Strength: hints appear once ("Getting around", "Cyan buttons are
skills"), elite mechanics get a one-line tip, no debug chrome.
Weakness: keyboard chips on phone panels; resuming a save in the
Slagworks or Arc Field shows a "Brasswick, The Proving Yard" place card.
Evidence: `shots/04-intro-sheet.jpg`, `shots/46-vault-portal.png`,
`shots/sheet-titan-intro.jpg` (frame 1), `shots/30-shop-p.png`.

## P: Polished and detailed, no slop

**P1 No placeholder: 7.**
Strength: no grid floors, grey blocks or stand-ins seen anywhere I
played.
Weakness: the skyline is a painted card, the vault's signs are
pixel-font text on walls, the hoverboard park is plain concrete.
Evidence: `media/zone/skyline-from-town-d.jpg`,
`shots/sheet-vault1.jpg`, `media/features/hoverboard-p.jpg`.

**P2 No slop: 6.**
Strength: one Highland look across town and bands, consistent UI.
Weakness: photo-faced NPCs beside toon ones, AI-looking loading art,
the cramped camera and the hero inside an NPC.
Evidence: `shots/21-turnin.png`, `shots/65-complete-1.png`,
`shots/02-loading-a.png`, `shots/sheet-afterclose.jpg`.

**P3 Every m² polished: 6.**
Strength: the town holds up from many angles; band entrances are
dressed.
Weakness: interiors repeat (vault), the camera could not orbit at the
Rock without filling with tree; open band floors are sparse.
Evidence: `shots/sheet-rock-orbit.jpg`, `shots/sheet-vault1.jpg`,
`shots/46-vault-portal.png`.

**P4 Physics: 5.**
Strength: horse, rolls, hits and knockback behave; nothing floated.
Weakness: the camera clips into walls and foliage; the hero clipped into
Brask; the hero wedged at the gauntlet door and then got over a sealed
court's wall; the horse snagged on a gate post.
Evidence: `shots/55-gaunt-30.png`, `shots/60-doorC.png`,
`shots/sheet-afterclose.jpg`, `shots/27-ride-lap2.png`,
`shots/44-bigpallet-approach.png`.

**P5 Stability: 6.**
Strength: about two hours of play with no console errors or page errors;
saves resumed after each reload; death returned me to town at full
health.
Weakness: the gauntlet run was left stuck between waves 4 and 5 with me
outside the sealed courts (a soft lock for that run); the place card is
wrong on resume.
Evidence: `shots/58-courtC-b.png`, `shots/60-doorC.png`, console log
check at the end of play.

**P6 Frame rate: ?**
Notes: headless Chromium, 402×874 @2, quality "medium", in town at
night: median frame 16.6 ms, p95 19.2 ms, worst 20.8 ms over 240
frames; 245 draw calls, 1.28 M triangles, 1,051 geometries, 122
textures, JS heap 471 MB. The heap is large for a phone. Not the phone.
Evidence: in-page measurement in the play log.

**P7 Sanity check of done: 6.**
Strength: death and restart work (the gate ambush killed me at level 1;
"DOWN, returning to safety", full health in town). The Titan was beaten
from the zone's `titan` checkpoint and Cratefall handed in, after which
an "After Hours" banner opened the endgame.
Weakness: my run to the boss was boosted by the zone's own checkpoint
cheats, not a fresh run; the "zone complete" moment is a quiet dialogue
plus a banner, with no card or fanfare; the gauntlet stalled for me.
Evidence: `shots/sheet-tmp.jpg`, `media/hud/death-l.jpg`,
`shots/sheet-titan2.jpg`, `shots/sheet-complete.jpg`,
`shots/sheet-afterclose.jpg`.

## W9 timings

Times are the save's play clock (`state.d.playTime`), which kept running
while my tools worked; the active time between notices was about half
the gap shown. Notices only, per the anchor.

| Play clock | What                                         | Kind        |
|-----------:|----------------------------------------------|-------------|
| 0:00       | Intro flyover: Brasswick, stacks, drones     | set piece   |
| 0:06       | The square and its armillary fountain        | notice      |
| 0:59       | Odell's first jobs                           | interaction |
| 3:50       | Main street, trophy wall, east gate          | notice      |
| 4:20       | Crate Fields title, two-mite ambush          | notice+fight|
| 6:50       | Camp cleared, streak, skills hint            | interaction |
| 8:40       | Turn-in, level 2, two new jobs               | interaction |
| 9:45       | Weapon Range title; night falls              | notice      |
| 10:25      | Dummies knocked flat                         | interaction |
| 10:50      | Physics Yard title, winch, lock-up timer     | interaction |
| 10:50      | Cratefall supply drop timer appears          | set piece   |
| 11:20      | Sighting: Sir Nibbles out in Crate Fields    | notice      |
| 11:40      | Stable, loaner horse, riding course          | interaction |
| 13:20      | Rain starts during the lap                   | notice      |
| 14:40      | Turn-ins, Armoury, Pim's upgrade             | interaction |
| 16:40      | Contract board, trophy wall                  | interaction |

Read: about 11 notices and 9 interactions in ~17 minutes of play clock,
two set pieces. Halving for tool time, that is near one notice per
40–60 s of real play, an interaction every 1–2 minutes, and a set piece
inside the 5–15 minute window.

## Top five strengths

1. A real MMO hub and loop: three tiered givers, an armoury, a tinker
   with permanent upgrades, a contract board with rotating bounties, a
   trophy wall, and every system works through real buttons.
2. Two true boss set pieces: the Vault Warden's lamp puzzle and the
   Crate Titan's crate assembly and three phases, both behind portals.
3. Alive world: named adventurers fighting beside you, chat that reacts
   to events, and a supply drop you can see coming from afar.
4. Depth: six distinct bands, ten western courses, 36 quests, a
   155-entry collection book with hinted locations, after-hours modes.
5. UI quality: title, loading screen, character, pack, quest log, map
   and shop panels are clean, consistent and quick, with a full desktop
   MMO HUD.

## Top ten gaps (ranked by how much fixing raises W and M)

1. **Traversal snags in set pieces.** The gauntlet's court II→III door
   wedged the zone's own bot for 100+ s, I ended outside the sealed
   courts and the run stuck between waves; the horse snags on the riding
   gate post (W10, W6, M8, P4, P5).
2. **Soft gates that do not gate.** Big Pallet (L6) fell to level 4
   without damage; the Warden at level 10 cost one kit. Fights need more
   bite (W4, M7, M6).
3. **Camera in tight spaces and big fights.** Walls, trees and pillars
   fill the frame; the Titan is framed at the belly; dialogue shots are
   blocked by the hero's weapon (G4, M9, W5).
4. **Phone HUD budget.** Nine to eleven thumb buttons late game, stacked
   cooldown numbers, a tracker that lists every tour step plus events,
   bounties and loot (U3, U4, M7).
5. **A quiet ending.** Handing in Cratefall is a dialogue and a banner;
   no "zone complete" card, no fanfare in town (P7, M6, M12).
6. **NPC faces and style.** Photo-textured faces on low-poly bodies with
   seams, beside toon NPCs (A6, A7, P2).
7. **Uneven dressing.** Vault rooms repeat; pixel-font wall signs; bare
   hoverboard park; sparse Slagworks; painted skyline card (G2, P3, P1).
8. **Opening polish.** Title says Odell is at the east gate (he is in
   the square); two mites jump you as you step out; "Waste Not" is done
   on accept (W1, W3).
9. **Long western walks.** 180–440 m waypoints between courses with
   little on the way (W9, W10).
10. **Wrong place card and keyboard chips.** "Brasswick" shows when a
    save resumes in the Slagworks or Arc Field; "Esc" and "Space" chips
    on phone panels (U11, P5).

## Fix-first list

- No P criterion scored 0–2.
- Broken mechanic: the gauntlet route from court II to court III (door
  by the pillar near (48, −207)): the zone's bot wedges there, and a
  player can end up outside the sealed courts mid-run with no way back
  in, leaving the gauntlet stuck "between" waves 4 and 5.
- Broken mechanic (minor): the riding course gate post near (−120, 81)
  stops a mounted rider heading for the track.
- Bug: the place card shows "Brasswick, The Proving Yard" on resume
  outside town.

## Verdict

Cratefall at `5b8326f` is a real MMO zone in miniature: a busy, charming
hub, a contract board, simulated adventurers and chat, six distinct
bands, a supply-drop happening and two boss set pieces that a player
will remember. It plays at an AA-indie bar in its systems and UI. What
stops it being nailed is polish at the seams: snags in the gauntlet and
riding course, a camera that keeps filling with walls and cannot frame
the Titan, elites that do not gate, a phone HUD that outgrows its button
budget late game, NPC faces in two styles, and an ending that whispers.
Fix the gauntlet route, the camera and the difficulty first; those move
the fun most.

```json
{"zone": "Cratefall", "side": "cleanroom", "sha": "5b8326f0d9394081a4149c21d8939b447abf566d",
 "author": "opus",
 "scores": {"G1": 7, "G2": 6, "G3": 7, "G4": 5, "G5": 7, "G6": 7,
  "W1": 7, "W2": 8, "W3": 7, "W4": 7, "W5": 8, "W6": 8, "W7": 7, "W8": 6,
  "W9": 7, "W10": 5, "W11": 8, "W12": 8,
  "M1": 8, "M2": 7, "M3": 8, "M4": 8, "M5": 7, "M6": 7, "M7": 7, "M8": 7,
  "M9": 7, "M10": 7, "M11": 8, "M12": 7,
  "A1": 7, "A2": 6, "A3": 7, "A4": 8, "A5": 7, "A6": 5, "A7": 6, "A8": 6,
  "U1": 8, "U2": 8, "U3": 6, "U4": null, "U5": 8, "U6": 7, "U7": 7,
  "U8": 8, "U9": 7, "U10": 8, "U11": 7,
  "P1": 7, "P2": 6, "P3": 6, "P4": 5, "P5": 6, "P6": null, "P7": 6}}
```
