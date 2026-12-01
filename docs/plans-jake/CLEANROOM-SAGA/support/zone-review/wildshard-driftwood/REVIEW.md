# Driftwood: zone review (merged)

> Written by: Claude (Opus 5.5, merger), from the blind drafts by Opus
> and Codex.

| Field   | Value                                               |
|---------|-----------------------------------------------------|
| Zone    | Driftwood (Driftwood Isle, `driftwood-isle`)        |
| Side    | wildshard                                           |
| Repo    | `~/projects/games/wildshard/shard-driftwood`        |
| SHA     | `95c2db713c2f0dd294ad6916cd4882019579c5b1`          |
| Authors | merged; drafts `opus.md` and `codex.md`             |
| Date    | 2026-12-01                                          |

**Which build is scored.** Both lanes pinned `origin/main` = `95c2db7`.
The Opus lane could not play it locally and played staging instead:
build 0.0.12 r13, zone commit `7cac7d2`, client v0.1.107, which is 32
commits older. The Codex lane played `95c2db7` itself in local dev on
engine 0.1.99-next, after three scratch fixes. The 32 commits are
chores, SDK and Node moves, and `f315b56` "carry all zone art in its
pack", which is the likely cause of the dev packs 404; none is a
gameplay change by its message. **This merge scores the newer build,
`95c2db7`**,
and uses the staging captures where they show the same content, or
show what a player actually meets (painted minimap, loading screen,
title).

Evidence paths: `opus/...` is `tmp/zone-review/driftwood-wildshard-opus/`,
`codex/...` is `tmp/zone-review/driftwood-wildshard-codex/`, and `src/...`
is the zone repo's `src/` at `95c2db7`. In the opus folder, `s-*` shots
are staging (`s-p` portrait, `s-l` landscape, `s-d` desktop, `s-ip`
iPhone 14 emulation) and `p-*` are the failed local dev load.

No browser was opened for this merge. Every disagreement was settled
from the lanes' captures and logs and from the zone's source.

## Score table

| Id  | Merged | Opus | Codex | Criterion                        |
|-----|-------:|-----:|------:|----------------------------------|
| G1  |      7 |    7 |     8 | Look and feel                    |
| G2  |      7 |    7 |     8 | Detail of the zone               |
| G3  |      7 |    6 |     7 | Light and image                  |
| G4  |      6 |    6 |     7 | Composition                      |
| G5  |      6 |    5 |     7 | Biomes look distinct             |
| G6  |      5 |    4 |     7 | Effects                          |
| W1  |      5 |    5 |     6 | First five minutes               |
| W2  |      6 |    6 |     7 | Zone depth                       |
| W3  |      6 |    4 |     8 | Zone quests                      |
| W4  |      6 |    5 |     7 | Zone enemies                     |
| W5  |      6 |    ? |     8 | Special bosses                   |
| W6  |      3 |    2 |     5 | Combat activities                |
| W7  |      8 |    7 |     8 | Non-combat activities            |
| W8  |      7 |    7 |     8 | Exploring pays                   |
| W9  |      5 |    5 |     5 | Density and flow                 |
| W10 |      4 |    3 |     5 | Built well                       |
| W11 |      2 |    3 |     2 | Happenings                       |
| W12 |      8 |    7 |     8 | Pillars, signature moment        |
| M1  |      3 |    3 |     4 | Feels alive like an MMO          |
| M2  |      0 |    0 |     0 | Levels, bands, con colours       |
| M3  |      5 |    4 |     5 | A hub                            |
| M4  |      6 |    4 |     7 | Quests, chat, shops as systems   |
| M5  |      5 |    5 |     7 | Loot and economy                 |
| M6  |      5 |    4 |     7 | Core loop                        |
| M7  |      5 |    4 |     5 | Combat is fun                    |
| M8  |      6 |    5 |     6 | Movement and mounts              |
| M9  |      2 |    2 |     3 | Camera controls                  |
| M10 |      6 |    6 |     6 | Audio (coverage only)            |
| M11 |      5 |    5 |     5 | World systems and return         |
| M12 |      7 |    ? |     7 | Verdict after the boss           |
| A1  |      4 |    4 |     5 | Main character model             |
| A2  |      5 |    ? |     6 | Main character motion            |
| A3  |      5 |    4 |     6 | Combat animations                |
| A4  |      7 |    6 |     7 | Enemy models                     |
| A5  |      5 |    ? |     6 | Enemy animations                 |
| A6  |      7 |    7 |     7 | NPC models                       |
| A7  |      4 |    ? |     4 | NPC animations                   |
| A8  |      6 |    ? |     6 | Mounts and creatures             |
| U1  |      6 |    6 |     6 | Title screen                     |
| U2  |      4 |    3 |     5 | Loading screen                   |
| U3  |      5 |    6 |     5 | HUD minimal                      |
| U4  |      ? |    ? |     ? | HUD on the phone                 |
| U5  |      4 |    4 |     5 | HUD on desktop                   |
| U6  |      7 |    7 |     6 | Minimap                          |
| U7  |      7 |    7 |     6 | World map and zone map           |
| U8  |      5 |    5 |     6 | Character and inventory          |
| U9  |      5 |    5 |     6 | Quest HUD and log                |
| U10 |      5 |    3 |     6 | Chat and shop UI                 |
| U11 |      5 |    6 |     5 | Hints once, no dev chrome        |
| P1  |      6 |    6 |     7 | No placeholder                   |
| P2  |      5 |    5 |     6 | No slop                          |
| P3  |      4 |    4 |     5 | Every seen m2 polished           |
| P4  |      4 |    4 |     4 | Physics works                    |
| P5  |      2 |    2 |     2 | Stability                        |
| P6  |      ? |    ? |     ? | Frame rate                       |
| P7  |      5 |    2 |     6 | Sanity check of done             |

## Category scores

| Cat | Merged | `?` | Opus | `?` | Codex | `?` | Name                  |
|-----|-------:|----:|-----:|----:|------:|----:|-----------------------|
| G   |   6.33 |   0 | 5.83 |   0 |  7.33 |   0 | Graphics              |
| W   |   5.50 |   0 | 4.91 |   1 |  6.42 |   0 | Zone, content, world  |
| M   |   4.58 |   0 | 3.82 |   1 |  5.17 |   0 | Good and fun MMO      |
| A   |   5.38 |   0 | 5.25 |   4 |  5.88 |   0 | Animated and detailed |
| U   |   5.30 |   1 | 5.20 |   1 |  5.60 |   1 | UI and HUD            |
| P   |   4.33 |   1 | 3.83 |   1 |  5.00 |   1 | Polished, no slop     |
| All |   5.24 |   2 | 4.81 |   8 |  5.90 |   2 | Overall               |

The Opus and Codex columns are each draft's own scores, recomputed
here; they match the drafts' printed 4.81 and 5.90.

## Criteria in detail

### G: Graphics

**G1 Look and feel: 7** (opus 7, codex 8).
Strength: The faceted toon look is a real style and it holds from the first frame on the pier: bright cyan water, chunky palms and rocks, puffy faceted clouds and warm wood. The ringed planet in the sky gives the island its own silhouette and comes back as the finale's image, a Wind Waker-ish wow.
Weakness: Close cliff and rock frames lose the style entirely, with the camera inside black and purple rock interiors. The neighbour shards on the horizon read as a flat grey slab, and the Captain's painted coat sits apart from the flatter island figures. A clear style, not yet a nailed one.
Evidence: opus/shots/s-p-0014-pier.png, s-ip-portrait-hud.png, s-d-east2.png; codex/evidence/07-first-play.png, 49-hut-front.png, 142-captain-live-phase.png, 144-golden-hour.png

**G2 Detail of the zone: 7** (opus 7, codex 8).
Strength: Set dressing is dense at the authored sites. The hut has shelves of jars, a map table, a candle, trophy plaques and a chest; Maren's counter has rolled maps, cloth and crockery. The wreck has seaweed fringes, rigging, rope ladders, a torn sail, a bilge, a winch, barrels and crates, and the beach carries shells, starfish, tide pools and driftwood.
Weakness: Between landmarks the ground is open sand, grass and big slabs with scattered pebbles. The rock masses are large undivided facets with no surface detail, and close to the cave wall they show broad flat colour and hard intersections.
Evidence: opus/shots/s-d-chest.png, s-d-hut-in.png, s-d-wreck-breach.png; codex/evidence/51-maren-shop.png, 52-into-hut.png, 87-wreck-foot.png, 128-cave-inner.png

**G3 Light and image: 7** (opus 6, codex 7).
Strength: Sun shadows ground palms, props and creatures, and bloom and sky gradient suit the toon style. The golden-hour change at the ring payoff warms the shrine and carries on to the hut afterwards; a High preset gives 2x pixel density and sun shadows.
Weakness: Inside the wreck hold the frame goes flat dark brown with a flat green seaweed card, and the lantern washes out the sword rack. Roof shadows go near black beside very bright planks. Night was never seen in play by either lane.
Evidence: opus/shots/s-d-hold2.png, s-d-sailor-grid.png; codex/evidence/69-tower-foot.png, 97-wreck-hold-front.png, 144-golden-hour.png, 155-wendell-postboss.png; src/data/skyDay.json

**G4 Composition: 6** (opus 6, codex 7).
Strength: The pier draws a straight line from the sea to the stairs and the hut on the hill, the roped stairs are a strong leading line, and the cove opens on the wreck with a rock arch beyond. The mast, waterfall, lookout tower and stone ring each give the eye a landmark, and the north rim opens a wide coast view.
Weakness: Off the marked paths frames fall apart into rock pens, fence corners and rock faces across the whole view; from the gully under the bridge you see only walls. The horizon slab spoils sea views, and the Captain's intro holds the altar while the boss rises behind you.
Evidence: opus/shots/s-d-path-entry.png, s-d-wreck-approach.png, s-d-gully1.png, s-d-plateau.png; codex/evidence/07-first-play.png, 60-loop-around-headland.png, 77-zipline-approach.png, 133-captain-intro.png

**G5 Biomes look distinct: 6** (opus 5, codex 7).
Strength: The pier and beach, the jungle trail, the green hut plateau, the timber lookout, the wreck cove with dark tide-pool stone and the blue-shadowed sea cave read apart at a glance by shape. The shrine adds upright glyph stones and a round pool in dense foliage.
Weakness: It is one island palette throughout: sand, green and grey rock, with no place bringing its own light or colour key until the scripted golden hour. Routes between the hub, headland and shrine repeat the same grass and palm forms, and cliff faces repeat toward the far headland.
Evidence: opus/shots/s-d-around-grid.png, s-d-cave1.png; codex/evidence/35-beach-visible.png, 68-lookout-crest.png, 128-cave-inner.png, 134-captain-locked.png

**G6 Effects: 5** (opus 4, codex 7).
Strength: Water has white foam lines at the shore and tide-pool shading. Hits show damage numbers and, on the Captain, red flecks of debris; kills raise toasts, the lit beacon and the glowing sword rack fit the palette, and dead crabs stay as harvestable bodies.
Weakness: The beacon and campfire flames are flat yellow cones and spikes you can stand inside. Crab hits show little beyond a number: no spark, flash or impact puff in either lane's stills. Glare hides the rack, and no weather effect was seen.
Evidence: opus/shots/s-d-crab-after.png, s-d-porch.png; codex/evidence/72-lit-beacon.png, 110-crab-hit.png, 142-captain-live-phase.png, 86-cove-wreck.png

### W: Zone, content, world

**W1 First five minutes: 5** (opus 5, codex 6).
Strength: The hook is there from second one: the chip reads "WHO LIT THE FIRE? | CASTAWAY 123 M", the pier points at smoke on the hill, and the start is safe. Wendell starts The Sealed Ring and explains the flint and the three destinations.
Weakness: The way is not clear on the ground. The straight line to the waypoint leads into bushes and cliff; one lane lost about four minutes in rock and fence pens and took a 50 HP crab ambush, reaching Wendell at about 7 minutes (the other at 2:53 after a cliff detour). On the pinned SHA the untouched dev launch never reaches play (P5).
Evidence: opus/playlog.txt, opus/shots/s-l-look-path.png, s-d-plateau.png; codex/evidence/play.log, 32-hand-portrait-start.png, 39-trail-up.png, 45-wendell-talk.png, 02-default-load-failure.png

**W2 Zone depth: 6** (opus 6, codex 7).
Strength: A compact island with distinct uses: pier, hut, lookout, zipline, wreck, sea cave, reef dive, ring shrine, rope bridge, waterfall and a vista bench. The map counts 9 places and the completion card lists what is still to find.
Weakness: There is one band and one quest line, so depth is in places rather than in content to do in them. The crab beaches, outer edges and open slopes between sites are long stretches of similar shrubs and grass.
Evidence: opus/shots/s-d-map2x.png; codex/evidence/12-map-portrait.png, 60-loop-around-headland.png, 145-shard-complete.png; src/data/layout.json

**W3 Zone quests: 6** (opus 4, codex 8).
Strength: "The Sealed Ring" is a strong multi-step main quest, played end to end: Wendell's chest gives the flint for the beacon, the Sailor guards the hold key and the iron sword, the tide plates open the cave, the altar wakes the Captain and the ring pays off at golden hour. Wendell's lines change at every flag and he talks about the ending afterwards.
Weakness: There are no side quests. The source has one quest; the optional layer is achievement counters (Crab Rave, Barrel of Monkeys, Beachcomber), with no giver, reason or payoff of their own, and the rubric asks for both halves. The chip points at the nearest of three markers before the flint step is done.
Evidence: codex/evidence/46-wendell-instructions.png, 53-chest-open.png, 106-wreck-shard.png, 129-cave-shard.png, 145-shard-complete.png, 155-wendell-postboss.png; opus/shots/s-d-talk1.png; src/generators/questStory.ts, src/generators/questInventory.ts

**W4 Zone enemies: 6** (opus 5, codex 7).
Strength: Six types in the roster: reef crab, big reef crab with barnacles, coconut monkey, drowned sailor, boar and bear, with sailors rising only at night. Crabs, the big variant, monkeys, boars and the named Sailor were met in play, and the Sailor gates the hold and the iron sword.
Weakness: With no level bands nothing acts as a soft gate besides the Sailor. The big reef crab reads as a scale and health variant and died beside the small ones in a few swings. The cove group is hard to parse on first approach.
Evidence: opus/shots/s-d-crab-after.png; codex/evidence/62-valley-bottom.png, 101-sailor-loot.png, 111-crab-result.png, 114-big-crab-finish.png; src/generators/enemySpecies.ts, src/data/ecology.json

**W5 Special bosses: 6** (opus ?, codex 8).
Strength: The Drowned Captain is a real set piece: dormant until the three earned glyphs are set, then a letterboxed title, "the pool boils" cue, a three-segment boss bar, phase breaks and a victory that hands over to the ring. 320 HP over 3 phases in a radius-22 arena; never fought by accident.
Weakness: The only other named elite is the hold Sailor, fought half hidden behind a mast. The intro camera frames the altar, not the rise, and at striking range the Captain's mesh fills the first-person camera with clipped polygons, so the set piece is hard to read.
Evidence: codex/evidence/131-shrine-altar.png, 133-captain-intro.png, 134-captain-locked.png, 139-captain-phase-change.png, 142-captain-live-phase.png, 98-sailor-lock.png, desktop-captain-duel.txt; src/data/bossEncounter.json

**W6 Combat activities: 3** (opus 2, codex 5).
Strength: The cove crab pools, the wreck guard and the shrine fight put combat in three different places, and the Crab Rave (10 crabs) and Barrel of Monkeys (6 monkeys) feats give a thin hunt reason.
Weakness: There are no arenas, waves, contracts or repeatable hunts. Every fight is a roaming creature or a quest gate, and the hunt feats are achievement counters with no board, giver or payoff beyond a title.
Evidence: opus/playlog.txt; codex/evidence/101-sailor-loot.png, 111-crab-result.png, 145-shard-complete.png; src/generators/questInventory.ts

**W7 Non-combat activities: 8** (opus 7, codex 8).
Strength: The zone's best content. Three hand-made puzzles (light the beacon with flint; pump the bilge, turn the winch and open the strongbox; hold two tide plates, one with a washed-up barrel), a one-tap hoverboard, the deck-to-cove zipline, 15 sea glass, a vista bench and a reef dive chest the native proof swam to and surfaced from.
Weakness: The hoverboard overshoots on release and the barrel's momentum takes several corrections; its role is only hinted. The flint chest is a single E press, and the reef was proven in the simulation only, not played in a browser.
Evidence: codex/evidence/55-hover-east.png, 72-lit-beacon.png, 85-cove-dropoff.png, 117-barrel-roll.png, 127-two-plates-sluice.png, authored-proof.log; opus/shots/s-d-barrel-push1.png

**W8 Exploring pays: 7** (opus 7, codex 8).
Strength: Sea glass glints on the climbs and pays charms at 5, 10 and 15. The map has "?" pins and a PLACES count, a "DISCOVERED" toast lands on arrival, FINDS shows trophy silhouettes, Maren's Sea Chart changes the live map, and the completion card points at the reef, the vista and the missing glass.
Weakness: Rewards are small and mostly cosmetic, and several glass pieces sit on the required path, closer to pickups than secrets. The first map gives mystery pins with little route sense, and FINDS shows the gaps but not where to look.
Evidence: opus/shots/s-d-finds.png, s-d-map2x.png; codex/evidence/12-map-portrait.png, 67-lookout-stairs-side.png, 145-shard-complete.png, 148-sea-chart-bought.png, 151-chart-map.png

**W9 Density and flow: 5** (opus 5, codex 5).
Strength: Notices come often near sites (gulls, crabs, toasts, discoveries), and the hut and the lookout are busy clusters. The pinned run got the beacon and first glyph at 10:16 and the zipline and cove reveal at 13:58 inside the window.
Weakness: Notice gaps run about a minute, slower than the 20-40 s target, and stop in snags. Interactions bunch around the hut with 3-4 minute gaps elsewhere, and one lane met no set piece in 15 minutes beyond a text-box talk. See the W9 table.
Evidence: opus/playlog.txt; codex/evidence/play.log, end-of-hand-state.txt, 74-shard-taken.png, 85-cove-dropoff.png

**W10 Built well: 4** (opus 3, codex 5).
Strength: The authored routes read once you are on them: rope posts, carved arrow signs, timber stairs and a fork with clear legs to lookout, wreck and shrine. The native proof walked the stairs, wreck and altar route with no pose or grant writes.
Weakness: The beach does not funnel you onto the trail; a beeline puts the eye inside cliff meshes, rock and fence pens trap you, and both lanes ended up stuck low in the gully or ravine under the rope bridge. The lookout's last stair is very narrow, and the camera clips into rock throughout.
Evidence: opus/playlog.txt, opus/shots/s-p-path3.png, s-d-leg6.png, s-d-gully1.png; codex/evidence/39-trail-up.png, 58-lookout-approach.png, 94-ravine-desktop.png, authored-proof.log

**W11 Happenings: 2** (opus 3, codex 2).
Strength: The world reacts to you: the beacon roars up "for every ship for miles", the sluice drains, shard markers return. The data has a 40/8-minute day and night cycle with night-only sailors and a golden-hour finale.
Weakness: No player-facing timed event, fail branch or signal that calls you from afar was found by either lane. Every change is local quest progress, and nothing happens in the world without you.
Evidence: codex/evidence/72-lit-beacon.png, 127-two-plates-sluice.png; opus/playlog.txt; src/data/skyDay.json, src/data/finaleStages.json

**W12 Pillars, signature moment: 8** (opus 7, codex 8).
Strength: The zone knows what it is: a castaway, a sealed stone ring, a drowned crew and a planet framed in the ring at golden hour. The cable drop, the wreck hold and the ring reveal are memorable and specific to Driftwood.
Weakness: The signature moment sits at the very end behind the boss, so a 15-minute session never sees it, and little on the way foreshadows the ring visually. Fussy cliff, stair and barrel traversal makes the rhythm sag before it.
Evidence: codex/evidence/85-cove-dropoff.png, 106-wreck-shard.png, 144-golden-hour.png; opus/shots/s-d-wreck-approach.png; src/data/finaleStages.json

### M: Good and fun MMO

**M1 Feels alive like an MMO: 3** (opus 3, codex 4).
Strength: Gulls, crabs on the sand and off-screen wildlife, plus two named residents, make the island feel lived in. Chat and voice are wired in, and a local message went through the server under the guest's name.
Weakness: No other player was seen in 27 minutes on staging. Wendell and Maren stand at fixed spots with no routines, and nothing goes on without you.
Evidence: opus/shots/s-d-hut-outside.png, opus/playlog.txt; codex/evidence/17-chat-echo.png, 51-maren-shop.png, 155-wendell-postboss.png

**M2 Levels, bands, con colours: 0** (opus 0, codex 0).
Strength: Nameplates carry a name and an HP bar, so the hook for a con colour exists; the iron sword gate gives some difficulty step.
Weakness: There are no levels, no XP, no bands and no con colours across regular, big, named and boss kills; givers show by proximity prompt. The criterion is missing.
Evidence: opus/shots/s-d-gear.png; codex/evidence/111-crab-result.png, 142-captain-live-phase.png, 152-postboss-gear.png; src/generators/economy.ts

**M3 A hub: 5** (opus 4, codex 5).
Strength: The hut plateau is a recognisable crossroads with a carved signpost, a quest giver whose lines track progress, and Maren's decorated counter selling real upgrades and a map aid.
Weakness: Two NPCs and no contract board make it an outpost, with few reasons to linger between trips until you have money. On staging the trade prompt showed but the shop did not open for one lane (not reproduced on the pinned SHA).
Evidence: codex/evidence/44-hut-approach.png, 48-hut-steps.png, 51-maren-shop.png; opus/shots/s-d-hut.png, s-d-shop.png

**M4 Quests, chat, shops as systems: 6** (opus 4, codex 7).
Strength: Accept, track and complete all work: a NEW QUEST toast on first talk, a chip that retargets as glyphs land, server-held flags, a completion card and a follow-up from Wendell. Chat echoed through the server, and buying worked with prerequisites, purse debit and cosmetic equip.
Weakness: Accept is implicit and turn-in is a line of dialogue, not a hand-in. There is no sell, so harvested crab meat, claws and shells have no outlet, and chat has no one to talk to.
Evidence: codex/evidence/45-wendell-talk.png, 17-chat-echo.png, 145-shard-complete.png, 147-whetstone-bought.png, 153-cape-equipped.png, 154-harvest-inventory.png; opus/shots/s-d-talk-end.png, s-d-shop.png

**M5 Loot and economy: 5** (opus 5, codex 7).
Strength: Kills pay coins (crab 1 to Captain 25), harvest gives crab meat, claw and reef shell, the Sailor drops the hold key and frees the iron sword, and six goods are a real sink: three purchases took the purse from 34 to 2 and changed damage, the map and a cosmetic slot.
Weakness: The pace is tiny: 3 coins in 27 minutes on staging, 9 before the boss on the pinned run, against goods priced 8 to 22, so the first upgrade lands after the content ends. Chest doubloons go to the Pack while the purse and shop use coins, and harvest cannot be sold.
Evidence: opus/shots/s-d-harvest.png, s-d-chest-open.png; codex/evidence/101-sailor-loot.png, 103-hold-key.png, 147-whetstone-bought.png, 149-cape-bought.png, 154-harvest-inventory.png

**M6 Core loop: 5** (opus 4, codex 7).
Strength: The quest loop compounds earned items: flint to the first glyph, the Sailor's key to the iron sword, the sword to the cove fight and the Captain. The pinned 15 minutes paid a glyph and the zipline set piece, and the boss paid enough to buy several upgrades.
Weakness: Fight-for-coin-to-get-stronger barely turns: the first purchase came after the boss, and the step up mid-run is a quest item, not a reward you chose. One lane's 15 minutes ended on a crab fight and a harvest card after losing minutes to snags.
Evidence: codex/evidence/play.log, 74-shard-taken.png, 103-hold-key.png, 147-whetstone-bought.png; opus/playlog.txt, opus/shots/s-d-harvest.png

**M7 Combat is fun: 5** (opus 4, codex 5).
Strength: Lock-on (Z or middle mouse), heavy attacks, dodge, damage numbers and a segmented boss bar give usable levers. The attacker cap is two, edge chevrons point at off-screen threats, the iron sword makes a felt difference, and the four-crab tide-pool fight was quick and readable.
Weakness: Off-screen damage is still hard to read: a crab took 50 HP in the bushes, tower hits came from nowhere, and the reef pack killed one lane before its first kill. The Sailor hides behind the mast and the Captain fills the camera at striking range; HP refills from 50 to 85 in seconds.
Evidence: opus/shots/s-l-crab-fight.png, opus/playlog.txt; codex/evidence/75-tower-overlook.png, 88-crab-contact.png, 98-sailor-lock.png, 110-crab-hit.png, 134-captain-locked.png, desktop-captain-duel.txt

**M8 Movement and mounts: 6** (opus 5, codex 6).
Strength: Running, jumping and phone joystick sprint are responsive. A one-tap hoverboard carried the player about 130 m in 10 s, the zipline rides to the cove, and foot input climbs both lookout flights and enters the hut and hold.
Weakness: The board coasts about 29 m past release. Snags on rocks and fences are constant, the gully and ravine strand you, and the camera goes into rock when you correct. There is no mount besides the board.
Evidence: codex/evidence/33-hand-portrait-forward.png, 55-hover-east.png, 70-tower-stairs.png, 94-ravine-desktop.png; opus/shots/s-d-gully1.png, opus/playlog.txt

**M9 Camera controls: 2** (opus 2, codex 3).
Strength: Look drag, pointer lock and target lock work, and settings expose look speed, lock-follow and aim assist; the lock frame is clear.
Weakness: The zone plays first person with a melee sword, against D35 (third person; first person only for a drawn ranged weapon), and has no ranged weapon to test the swap. The camera clips into rocks, the hull and the Captain, filling the screen black, brown or with polygons, and talk does not frame the NPC.
Evidence: opus/shots/s-d-hold2.png, s-d-sailor-grid.png, s-d-talk1.png, s-d-settings-controls.png; codex/evidence/19-controls-portrait.png, 45-wendell-talk.png, 134-captain-locked.png

**M10 Audio (coverage only): 6** (opus 6, codex 6).
Strength: 18 recordings: calm and tension music, an island ambience bed, surf, gulls, a shrine hum, and per-enemy SFX (crab click and snap, monkey chatter and shriek, sailor groan and slash, coconut hit and land), with master, music and voice sliders.
Weakness: Music is by state, not by place: the wreck, cave and shrine have no theme of their own, and player swing and hit SFX are thin in the list. The pinned scratch client reported a synth fallback for a missing calm URL; the sound itself is unheard.
Evidence: opus/dev.log, opus/shots/s-d-settings-sound.png; codex/evidence/dev.log, console-unaltered.txt; src/data/audioSource.json

**M11 World systems and return: 5** (opus 5, codex 5).
Strength: A day and night cycle with night-only sailors, 15 sea glass with charm thresholds, trophies, cosmetics, a Sea Chart that reveals more map, and a completion card that lists what is left. Flags are server-saved and survived a reconnect.
Weakness: There is no weather. After the ring, return reasons are one-time counters and purchases with nothing rotating, and night and weather cycling were not seen in play.
Evidence: opus/shots/s-d-finds.png; codex/evidence/145-shard-complete.png, 148-sea-chart-bought.png, 151-chart-map.png; src/data/skyDay.json

**M12 Verdict after the boss: 7** (opus ?, codex 7).
Strength: After the Captain, the planet-in-the-ring shot and a "Driftwood Isle complete" card with Keep Exploring make a satisfying, voluntary stop. A quest built this tightly around its terrain makes you want the next zone.
Weakness: Before a regular MMO session it needs a clean entry and readable third-person combat, and play past the quest needs progression and social reasons to return.
Evidence: codex/evidence/144-golden-hour.png, 145-shard-complete.png, play.log, desktop-captain-duel.txt

### A: Animated and detailed

**A1 Main character model: 4** (opus 4, codex 5).
Strength: The first-person arms are on style: faceted skin, a woven cuff, and a wooden sword with a rope grip that is clearly different from the iron sword.
Weakness: There is no body to see in first person, so gear never shows on the character; the Captain's Hat and Sailcloth Cape appear only as labels in the Gear screen.
Evidence: opus/shots/s-d-gear.png; codex/evidence/07-first-play.png, 103-hold-key.png, 152-postboss-gear.png, 153-cape-equipped.png

**A2 Main character motion: 5** (opus ?, codex 6).
Strength: Arms bob and the sword shifts with running and stopping, stairs give a smooth continuous climb, and the board and zipline change the visible stance.
Weakness: In first person there are no feet, slopes, turns or jump poses to see, so half the criterion never reaches the player. The board is slow to settle and overshoots hard turns, and on steep rock the camera crosses the terrain.
Evidence: codex/evidence/55-hover-east.png, 56-lookout-upper-stairs.png, 83-zipline-over-cove.png, 94-ravine-desktop.png; opus/shots/s-d-sailor-grid.png

**A3 Combat animations: 5** (opus 4, codex 6).
Strength: Charge, swing and recovery read on both swords, and hits show damage numbers, a flinch and debris on the Captain. Kill banners land and dead crabs stay as harvestable bodies.
Weakness: No hit-stop and no impact flash were seen. Contact is ambiguous when a plank, the mast or a creature body hides the target, and light and heavy swings are nearly all the offensive variety.
Evidence: codex/evidence/89-crab-strikes.png, 99-sailor-heavy.png, 109-crab-heavy-windup.png, 110-crab-hit.png, 142-captain-live-phase.png; opus/shots/s-d-crab-after.png

**A4 Enemy models: 7** (opus 6, codex 7).
Strength: The reef crab is a clean faceted silhouette with spindly legs; the big crab adds barnacle chips and bigger claws. The Captain's tricorn, ragged blue coat, skull and glowing eyes give the boss a separate, strong silhouette.
Weakness: Small and big crab share one visual language with a size step. The Sailor was mostly hidden by the mast and hull, and monkey, boar and bear were not seen up close.
Evidence: opus/shots/s-d-crab-after.png, s-d-harvest.png; codex/evidence/108-crab-desktop-lock.png, 111-crab-result.png, 142-captain-live-phase.png, 98-sailor-lock.png

**A5 Enemy animations: 5** (opus ?, codex 6).
Strength: Crabs scuttle, turn to face you and open and close their claws. The Captain winds up, flinches and re-emerges through his phase changes, and a dead crab leaves a body to harvest.
Weakness: Telegraphs are the weak half: a crab ambush took 50 HP with no telegraph seen, small threats are hard to read off screen and in groups, the Sailor's swing was hidden, and the camera sits too close to read the Captain's pose at contact. Stills only; no fight clip.
Evidence: codex/evidence/90-crab-lock-try.png, 108-crab-desktop-lock.png, 134-captain-locked.png, desktop-captain-duel.txt; opus/shots/s-l-crab-fight.png, opus/playlog.txt

**A6 NPC models: 7** (opus 7, codex 7).
Strength: Wendell is recognisable at a glance (straw hat, white beard, blue-striped shirt, cane), and Maren reads separately at her counter with a turquoise cap, white sleeves and orange work clothes. Both are on style.
Weakness: Both have stiff faceted hands and sparse faces at prompt distance, and the talk can open with Wendell behind the porch rail.
Evidence: opus/shots/s-d-hut-outside.png, s-d-hutfront.png; codex/evidence/44-hut-approach.png, 51-maren-shop.png, 155-wendell-postboss.png

**A7 NPC animations: 4** (opus ?, codex 4).
Strength: Each resident has an idle (procedural breathing sway, head tracking) and talk gestures, and Wendell's typewriter dialogue changes with the quest.
Weakness: Both NPCs stand at fixed spots with no routines or reactions, and the talk camera does not frame them, so the little gesture work is rarely seen.
Evidence: codex/evidence/45-wendell-talk.png, 51-maren-shop.png; opus/shots/s-d-talk1.png; src/generators/npcPose.ts

**A8 Mounts and creatures: 6** (opus ?, codex 6).
Strength: The hoverboard has a crisp body, luminous trim and a riding stance, and gulls and shore creatures fit the island's shape language.
Weakness: There is no creature mount; the board is all the riding, and first person hides most of it. Boar and bear were barely seen.
Evidence: codex/evidence/55-hover-east.png, 83-zipline-over-cove.png, 108-crab-desktop-lock.png; opus/playlog.txt; src/data/ecology.json

### U: UI and HUD

**U1 Title screen: 6** (opus 6, codex 6).
Strength: Zone Select gives Driftwood a full hero card ("LOW-POLY ISLAND, OPEN OCEAN") with an explicit Enter Zone, and the start is one tap plus a friendly name prompt.
Weakness: The main title is the platform's grid, with a Developer mode toggle and a version chip, and sets no island tone. The name prompt stuck on a staging re-entry, and on the pinned dev Exit to Main hit a 404.
Evidence: opus/shots/s-p-title-6s.png, s-ip-title.png, s-d-reentry2.png; codex/evidence/157-main-title.png, 159-driftwood-zone-select.png, 20-title.png

**U2 Loading screen: 4** (opus 3, codex 5).
Strength: Progress is honest, with START, DOWNLOAD and LOAD bars, an elapsed time, an estimate and an exit; on the pinned SHA the island art shows blurred behind the panel. It takes about 16 s.
Weakness: It is a technical panel of module, shader and "tier, attempt" lines, plain black on staging; nothing of the island is worth looking at. A stale estimate sat beside the fatal packs error, which covered Exit to Title.
Evidence: opus/shots/s-p-load-strip.png; codex/evidence/06-portrait-loading.png, 02-default-load-failure.png, blocked-entry.log

**U3 HUD minimal: 5** (opus 6, codex 5).
Strength: Exploring shows a minimap, one quest chip and a coin count; VITALS appears only in combat, and explore, board and fight states change the verbs.
Weakness: Chat, mic, bag, hover and touch labels add up to a busy portrait frame. Kill and boss toasts stack three or four deep in the middle, and a PICKED UP card and the first-run graphics panel both land in the centre band.
Evidence: opus/shots/s-d-crab-after.png, s-ip-portrait-touch.png; codex/evidence/07-first-play.png, 133-captain-intro.png, 145-shard-complete.png

**U4 HUD on the phone: ?** (opus ?, codex ?).
Strength: At 390-402 px portrait the minimap, chip, chat and coin count fit; with touch the attack button is large and the joystick and look pad accept drags, with jump and dodge in fixed right-side spots.
Weakness: Landscape at 874x402 with touch shows a full-screen Rotate to Portrait gate, so there is no landscape HUD. Staging iPhone emulation showed WASD hints and no thumb controls. Touch feel waits for a device.
Evidence: codex/evidence/07-first-play.png, 15-joystick-held.png, 25-landscape-rotate.png; opus/shots/s-ip-portrait-hud.png, s-ip-portrait-touch.png

**U5 HUD on desktop: 4** (opus 4, codex 5).
Strength: Clean and quiet with the world clear: numbered weapon slots, HP in combat, minimap, objective chip and a big segmented Captain bar.
Weakness: It is not a full MMO HUD: no action bar beyond two weapons, no target frame beyond the nameplate, no buffs, party or XP. The always-on chat input takes more space than an icon, and notices crowd the boss bar.
Evidence: opus/shots/s-d-hud-explore.png; codex/evidence/103-hold-key.png, 133-captain-intro.png, 142-captain-live-phase.png

**U6 Minimap: 7** (opus 7, codex 6).
Strength: A round, north-up minimap painted from the terrain on staging, with paths, red enemy dots, POIs and a compass ring; it reads at a glance, and at the cove it showed enemies while you looked at the wreck.
Weakness: Quest targets do not show on it, only on the chip. The bag tab shares its rim and gets hit by mistake. On the pinned scratch build it rendered dark (likely the reviewer's empty packs stub), with only dots readable.
Evidence: opus/shots/s-ip-portrait-hud.png, s-d-minimap-zoom.png, s-d-porch.png; codex/evidence/07-first-play.png, 87-wreck-foot.png, 110-crab-hit.png

**U7 World map and zone map: 7** (opus 7, codex 6).
Strength: MAP shows the zone in the world grid beside Sky Reach, fog that clears as you walk, "?" POI pins, quest pins, a PLACES count, a legend and 1x/2x/4x zoom; the Sea Chart adds return targets.
Weakness: The legend is only POI and YOU, paths are faint, and "?" pins give weak route sense, so planning across the gully is hard. The world map was not reachable in the local single-zone build.
Evidence: opus/shots/s-d-map.png, s-d-map2x.png; codex/evidence/12-map-portrait.png, 29-desktop-map-key.png, 151-chart-map.png

**U8 Character and inventory: 5** (opus 5, codex 6).
Strength: GEAR separates Health, held weapons, tool, charm and cosmetics on a paper-doll outline; FINDS tracks glass, places, shards and trophies; purchases show at once (Sharpened I, cape worn).
Weakness: PACK is twelve giant tiles at desktop size, there are no stats beyond Health and no weapon comparison, and the doll is an outline, not your character. Coins and salt-crusted doubloons look like one currency but behave as two.
Evidence: opus/shots/s-d-gear.png, s-d-pack.png, s-d-finds.png; codex/evidence/14-gear-portrait.png, 152-postboss-gear.png, 154-harvest-inventory.png

**U9 Quest HUD and log: 5** (opus 5, codex 6).
Strength: The chip always names the goal, the nearest step, a live distance and an arrow ("GLYPH SHARDS 0/3 | SEA CAVE 21 M"), and it advances cleanly through shrine, Captain and ring.
Weakness: The log is a single expandable row at the top of the map tab, which one lane never found; there is no step history. The chip picks the nearest marker, not the order to do them, and points at the cave before the flint step.
Evidence: codex/evidence/13-quest-log-portrait.png, 74-shard-taken.png, 151-chart-map.png; opus/shots/s-d-wreck-approach.png, s-d-questdrop.png

**U10 Chat and shop UI: 5** (opus 3, codex 6).
Strength: In portrait chat is an icon that unfolds a compact panel, with a mic button and a one-time hint. Maren's Counter lists prices, prerequisites, budget shortfall and owned state, then confirms spend and upgrade.
Weakness: On desktop chat is a permanent "Say something" box, not an icon and badge. The shop only buys, with no sell for Pack items, and on staging it did not open for one lane.
Evidence: codex/evidence/16-chat-portrait.png, 17-chat-echo.png, 51-maren-shop.png, 147-whetstone-bought.png; opus/shots/s-d-shop.png, s-ip-portrait-play.png

**U11 Hints once, no dev chrome: 5** (opus 6, codex 5).
Strength: Hints come in context and mostly once: move, MMB/Z to lock, B to chat, a drag hint near the thumb, and dialogue in the current input language.
Weakness: The title shows a Developer mode switch and a version chip, first entry opens a graphics panel over play, and the load failure shows a long stack with internal terms. On staging iPhone emulation it showed keyboard hints, and the voice hint repeated on re-entry.
Evidence: opus/shots/s-ip-title.png, s-ip-portrait-touch.png; codex/evidence/07-first-play.png, 02-default-load-failure.png, 157-main-title.png

### P: Polished, no slop

**P1 No placeholder: 6** (opus 6, codex 7).
Strength: No grey blocks or grid floors where either lane walked. The pier, hut, tower, cove, wreck and shrine have bespoke geometry, and even the trade counter and cave rune plate are styled.
Weakness: The horizon neighbour is a flat grey slab and the flames are flat cones. The hold interior is flat colour, and large back faces and close rock seams read as interim scenery.
Evidence: opus/shots/s-d-east2.png, s-d-hold2.png; codex/evidence/51-maren-shop.png, 68-lookout-crest.png, 128-cave-inner.png

**P2 No slop: 5** (opus 5, codex 6).
Strength: One style throughout: warm wood, cool water, cyan glyphs and the ringed planet, with props sitting on the ground and the scene authored from pier to payoff.
Weakness: A nameplate shows through a rock, toasts stack, and the camera half sinks into scenery and the Captain. The Captain's painted coat drifts from the flat residents, and some cliff angles put harsh seams and oversized clipped polygons mid-frame.
Evidence: opus/shots/s-d-hud-explore.png, s-d-crab-after.png, s-d-sailor-grid.png; codex/evidence/39-trail-up.png, 134-captain-locked.png, 142-captain-live-phase.png

**P3 Every seen m2 polished: 4** (opus 4, codex 5).
Strength: The authored sites hold up when you turn around: the pier, the hut from several sides, the lookout from below and the ridge, and the wreck from beach and hold.
Weakness: Off the intended stairs the rock interiors render black and purple, giant blank facets mix with camera and terrain edges, the gully floor is bare and fence pens are unfinished corners. No formal orbit was shot.
Evidence: opus/shots/s-p-path3.png, s-d-leg6.png, s-d-gully1.png; codex/evidence/47-hut-and-yard.png, 69-tower-foot.png, 94-ravine-desktop.png

**P4 Physics works: 4** (opus 4, codex 4).
Strength: The barrel rolls, tips, resets and holds a plate; the winch and water gate make physical changes; stairs and pier carry movement and you collide with props.
Weakness: The camera passes through rocks, hull and the Captain, you can stand inside the fire, snags are frequent, and the gully and ravine catch you low against a wall with no drop warning.
Evidence: codex/evidence/117-barrel-roll.png, 126-plate-contact.png, 94-ravine-desktop.png, 134-captain-locked.png; opus/shots/s-d-barrel-push1.png, s-d-gully1.png

**P5 Stability: 2** (opus 2, codex 2).
Strength: Once in, staging ran 27 minutes with no game crash and the pinned run survived travel, a reconnect and three deaths with flags, position and glyphs intact.
Weakness: At the pinned SHA the zone does not load in its own wildshard dev: a fatal 404 on the packs book, then a wire cell mismatch (Driftwood 3 vs catalogue 1) that freezes the player, then a stale title-first class that hides the canvas. Exit to Main 404s. Staging showed a RECONNECTING banner, one drop to about:blank and a stuck name prompt.
Evidence: opus/dev.log, opus/shots/p-title-4s.png, p-walk3.png, s-d-whathappened.png, s-d-reentry2.png; codex/evidence/02-default-load-failure.png, cell-mismatch.txt, requests-unaltered.txt, 20-title.png

**P6 Frame rate: ?** (opus ?, codex ?).
Strength: Headless Chromium at 402x874 ran 181 frames in 3.01 s (16.8 ms p95, about 170 MB JS heap), and desktop sampled about 60 fps at the pier.
Weakness: The samples are short, headless and taken on a shared machine; there is no phone measure and no draw-call or triangle count under combat.
Evidence: codex/evidence/perf-portrait-headless.txt, perf-desktop-raf.txt, perf-headless-desktop.txt

**P7 Sanity check of done: 5** (opus 2, codex 6).
Strength: The repo's native witness (test/proof/driftwood-isle) ran fresh spawn to Captain to reward in 20,389 ticks with no pose or grant writes, and the reef proof passed. In the browser, death respawned at full HP with flags kept ("ATTEMPT 3"), and "Driftwood Isle Complete" with Keep Exploring closes the run.
Weakness: The zone's own dev loop cannot start a run unaided at the pinned SHA, there is no src/proof.json for the SDK, `wildshard prove` refused or hung, and the zipline mid-ride restore proof diverges. The browser completion used scratch fixes and probe teleports between some fights, and there is no level 1 to start from.
Evidence: codex/evidence/authored-proof.log, browser-completion.txt, 140-captain-retaliation.png, 145-shard-complete.png, sdk-opening-proof.log; opus/dev.log

## W9 timings

Minutes since the first move in each lane's hand window. O is the Opus
lane on staging, C is the Codex lane on the pinned SHA.

| Time  | Lane | What happened                         | Kind        |
|------:|------|---------------------------------------|-------------|
|  0:00 | O, C | Pier, chip WHO LIT THE FIRE?, gulls   | notice      |
|  0:45 | O    | Crab on the sand by the rope fence    | notice      |
|  1:30 | O    | Crab ambush in bushes, 50 HP lost     | interaction |
|  1:31 | C    | Roped trail entrance found            | notice      |
|  2:43 | C    | Stairs crest, hut and smoke reveal    | notice      |
|  2:53 | C    | Wendell, The Sealed Ring starts       | interaction |
|  3:30 | O    | Lost in rock and fence pens           | dead walk   |
|  4:44 | C    | Maren's counter, trade opened         | interaction |
|  5:10 | C    | Sea chest: flint, doubloons           | interaction |
|  6:16 | C    | Hoverboard to the lookout             | interaction |
|  6:44 | C    | Lookout discovered, sea view          | notice      |
|  7:00 | O    | Hut plateau, Wendell, new quest       | interaction |
|  9:10 | O    | Chest: flint, doubloons               | interaction |
| 10:16 | C    | Beacon lit, first glyph               | set piece   |
| 12:40 | O    | Fall into gully under bridge          | dead walk   |
| 13:50 | O    | Cove reveal, DISCOVERED toast         | notice      |
| 13:58 | C    | Zipline ride and cove reveal          | set piece   |
| 14:15 | O    | Tide-pool fight, 4 crabs, harvest     | interaction |
| 14:36 | C    | Reef crabs at the wreck, death        | interaction |

| Measure      | Opus (staging)   | Codex (pinned)     | Target      |
|--------------|------------------|--------------------|-------------|
| Notice       | 30-60 s at sites | 13, median 1:00    | 20-40 s     |
| Interaction  | 1-2 min at hut,  | 9, median 1:11     | 1-2 min     |
|              | 3-4 min gaps     |                    |             |
| Set piece    | none in 15 min   | 2 (10:16, 13:58)   | 5-15 min    |
| Dead walk    | ~4 min of snags  | 2:17 lookout loop  | ebb, flow   |

Codex also lost 0:31 to a hidden canvas and 2:12 to its own scratch
rebuild during the zipline; those are not the zone's. Both lanes put
W9 at 5.

## Top five strengths

1. A real, coherent faceted toon style with Wind Waker charm; the pier, hut, wreck cove and the planet in the ring are strong images (G1, G2, W12).
2. A main quest that gives every site a mechanic: flint for the beacon, the Sailor's key and iron sword, the tide-plate barrel, the altar and the Captain, with Wendell's lines tracking each step (W3, W5, M4).
3. Non-combat play is the spine: three hand-made puzzles, hoverboard, zipline, sea glass, a reef dive and a vista bench (W7, W8, M8).
4. A satisfying finish: a set-piece Captain with a title, segmented bar and phases, then the golden-hour ring shot and a 'Driftwood Isle Complete' card that points at what is left (W5, W12, M12).
5. A quiet HUD and good maps: one smart chip, vitals only in combat, a painted minimap, and a zone map with fog, pins and a PLACES count (U3, U6, U7, U9).

## Top ten gaps, by gain to W and M

1. Camera (M9, M7, W10, P3, P4, A1): go third person per D35 and stop the camera clipping into rock, hull and the Captain. That fixes the black frames, the unreadable close fights and the hidden gear in one move.
2. Progression (M2, M6, W4): levels from kills with bands, con colours and elites as soft gates, so fights have a reason and the loop has a step up.
3. Entry (P5, P7, W1): make the pinned SHA load and move in its own `wildshard dev` (packs book, cell ordinal, title-first class, exit route) and add an SDK proof tape.
4. Wayfinding and traversal (W1, W10, M8): funnel the beach onto the roped trail, fence or fill the rock pens, and mark or close the gully and ravine under the bridge.
5. Side quests and a contract board (W3, W6, M3): two or three short reasoned side lines around the hut, wreck and reef, and turn the hunt feats into board contracts.
6. Combat feel (M7, A3, A5, G6): hit flash and spark, hit-stop, clearer telegraphs and off-screen warnings, and slower out-of-combat regen.
7. Economy pace and sell (M5, M6, U10): coins worth earning so the first upgrade lands inside 15 minutes, one currency, and a sell button for harvest.
8. Happenings (W11, M1, M11): one timed island event with a fail branch and a signal seen from afar (the beacon, a night sailor raid, a tide), and NPC routines.
9. Combat activities (W6): a crab-swarm wave at the tide pools, a night sailor hunt or a repeatable arena.
10. HUD and chat (U3, U4, U5, U10, U11): chat as an icon and badge on desktop, one toast slot, a landscape phone HUD in place of the rotate gate, and no Developer mode or graphics panel for players.

## Fix first

- P5 (2): the pinned SHA fatals in its own `wildshard dev` on a packs-book 404; past that the server's wire cell (3) does not match the catalogue (1) and the player is frozen at spawn; a stale `title-first` class hides the canvas; Exit to Main 404s.
- P5 on staging: a RECONNECTING banner, one tab drop to about:blank, and a name prompt that stuck on re-entry until a reload.
- Broken mechanic: the camera clips into rocks, the hull and the Captain (full-screen black, brown or polygons), and the gully and ravine under the bridge strand the player.
- Broken mechanic: the native zipline mid-ride restore proof diverges (authored-proof.log).
- D35 breach: first-person melee for all play.
- Check on staging: 'E TRADE WITH MAREN' did not open the shop for the Opus lane; it works on the pinned SHA.

## Disagreements

Rows where the drafts differ by 3 or more, or one draft is `?`. U4 and
P6 are `?` in both drafts and stay `?`.

| Id  | Opus | Codex | Merged | Settled by                                 |
|-----|-----:|------:|-------:|--------------------------------------------|
| G6  |    4 |     7 |      5 | Stills: cone flames, numbers-only hits     |
| W3  |    4 |     8 |      6 | Strong main quest; no side quest in source |
| W5  |    ? |     8 |      6 | Codex fought it; framing and clipping cost |
| W6  |    2 |     5 |      3 | Source: hunt feats only, no arena or board |
| M4  |    4 |     7 |      6 | Shop works on pinned SHA; no sell          |
| M6  |    4 |     7 |      5 | First purchase came after the boss         |
| M12 |    ? |     7 |      7 | Only Codex reached the boss; kept its call |
| A2  |    ? |     6 |      5 | First person hides feet, slopes, turns     |
| A5  |    ? |     6 |      5 | Telegraphs weak in both lanes' notes       |
| A7  |    ? |     4 |      4 | Codex observed; source idle and gestures   |
| A8  |    ? |     6 |      6 | Codex observed board; nothing contradicts  |
| U10 |    3 |     6 |      5 | Shop UI good on pinned; desktop chat box   |
| P7  |    2 |     6 |      5 | Native witness passes; dev loop broken     |

- **G6.** Opus saw only crab fights on staging; Codex saw the beacon and the Captain. In both lanes' captures the beacon and campfire are flat yellow cones and spikes, crab hits show a number and little else, and only the Captain fight shows red debris flecks. Codex's "distinct debris" holds for the boss only. Opus's "crabs vanish on death" is wrong: its own s-d-crab-after.png shows a harvestable body. Merged 5: effects work and fit the palette, but they are plain.
- **W3.** Codex played the whole main quest to the ring; Opus stopped at the first shard. The source (questStory.ts, quests.ts) holds exactly one quest, and the optional layer (questInventory.ts) is ten achievement feats with no giver or story. The rubric scores both a main quest and side quests, so a near-perfect main quest with no side quests lands at 6.
- **W5.** Opus never reached the boss and marked it `?`. Codex's captures show the intro title, the pool cue, the segmented bar and the phase breaks, so the Captain is a real set piece (8 on that alone). But 134-captain-locked.png has his mesh filling the camera, 133 frames the altar instead of the rise, and the only other named elite, the Sailor, is fought behind a mast (98). Merged 6.
- **W6.** Codex counted three combat places; Opus counted no activities. The source has no arena, wave, contract or board, only the Crab Rave and Barrel of Monkeys kill-count feats. Those are thin hunts, so 3 rather than 2.
- **M4.** Opus could not open the shop on staging: its s-d-shop.png has the camera inside Maren's stall, so the failure is likely where it stood, not the system. On the pinned SHA Codex bought three goods with prerequisites and purse debit (147, 149, 153) and chat echoed (17). Turn-in is a line of dialogue and there is no sell, so 6 and not 7.
- **M6.** Both lanes agree on the facts: 3 coins in 27 minutes on staging, 9 coins before the boss on the pinned run, and goods at 8 to 22. Codex's loop is real, but it runs on quest items, and the economy step up only came after the content ended. Merged 5.
- **M12.** Only Codex reached the boss. Its completion captures (144, 145) show a satisfying, voluntary stop, and nothing in Opus's evidence contradicts that. Kept the measured 7, with both lanes' doubts (entry, camera, progression) in the weakness. Jake's play overrules it.
- **A2.** Opus marked it `?` because first person shows no body. Codex scored arm motion, stair climbs and board stance at 6. The criterion's feet on slopes, turns and jumps are never shown to the player in this camera, so that half is missing from play. Merged 5.
- **A5.** Opus marked it `?` from stills. Codex scored 6 from its fights, but its own weakness says off-screen and group threats were hard to read and the Sailor's swing was hidden, and Opus's ambush took 50 HP with no telegraph seen. The telegraphed half is weak, so 5. A fight clip would settle it (see below).
- **A7.** Opus marked it `?`. Codex observed both NPCs over the whole run at 4. The source (npcPose.ts) confirms a procedural idle sway, head tracking and talk gestures, but no routines. Kept 4.
- **A8.** Opus marked it `?` (no mount, boar and bear not met). Codex rode the hoverboard and saw gulls and shore creatures. Nothing contradicts that, so kept 6. There is still no creature mount.
- **U10.** Opus's 3 rested on a shop that did not open on staging and a permanent desktop chat box. On the pinned SHA the shop opens and is clear (51, 146, 147), and portrait chat is an icon (16). But desktop chat stays a box and there is no sell, so 5.
- **P7.** Opus found no SDK proof tape and a hung `wildshard prove`. That is true, but the repo carries a native witness (test/proof/driftwood-isle/), which Codex ran: spawn to Captain to reward with no grants passed, the reef passed and the zipline restore diverged. In the browser, death and restart and the complete card worked. The live run needed scratch fixes and probe teleports, and the zone's own dev loop can't start a run. Merged 5.

Findings from one draft that the evidence shows wrong, dropped from the
merge: "crabs vanish on death" (they leave a harvestable body),
"no off-screen warning" (edge chevrons exist, they are just hard to
read), "the repo has no proof" (it has a native witness, not an SDK
tape), and "chest doubloons did not count" (they go to the Pack as a
second currency, a UX problem and not a lost reward).

## Needs a re-check in play

- **M4, U10, M3:** does "E TRADE WITH MAREN" open the shop on staging?
  It works on `95c2db7`. On staging it failed for the Opus lane with the
  camera inside the stall.
- **A5:** enemy telegraphs need a fight clip, not stills (a crab pack
  and one Captain phase).
- **U4, U11:** staging iPhone emulation showed WASD hints and no thumb
  controls, while the pinned build with touch showed the full touch
  HUD. Landscape shows a Rotate to Portrait gate. Touch feel waits for
  a real phone.
- **P6:** frame rate on a real phone, in combat.
- **M12:** a fun call; Jake's play overrules.

## Launch

What worked, per lane:

1. **Staging (Opus lane, no fixes needed):** open
   `https://staging.wildshard.io/slug/driftwood-isle` (build 0.0.12 r13,
   zone `7cac7d2`). Agent-browser key events carry no `code`, so input
   went through a CDP driver (`opus/keys.mjs`).
2. **Pinned SHA (Codex lane, three scratch fixes):**
   - `git archive 95c2db7` into a scratch `src/`, and link the zone
     repo's `node_modules`.
   - `pnpm exec wildshard dev src 5231` (SDK 0.9.0, engine
     0.1.99-next.6385c3d0).
   - Run `python3 codex/scratch-serve.py <revision>` after each dev
     build. It writes an empty `assets/spawn/packs-<build>.json` and
     restores the catalogue's cell order so Driftwood matches the
     server's wire cell 3.
   - Remove the stale `title-first` class from the root in the tab if
     the canvas stays blank.
   - Native witness: `node --import ./src/scripts/sim-node-loader.mjs
     tmp/review-witness/runner.mjs` in the scratch copy.
   - Title and Zone Select: `python3 -m http.server 5231` over the dev
     product, with the inline shard left out of a copy of the HTML.
3. **Did not work:** a plain `wildshard dev` (packs 404, then frozen
   player), and `wildshard prove` (hung at 180 s, or refused: "Author
   proof requires data-only gameplay").

## Verdict

Driftwood is a charming, hand-made island adventure with a real toon style, a castaway with something to say, three honest puzzles, a set-piece Captain and a golden-hour ending worth reaching. It is not yet a fun MMO zone at the bar. At the pinned SHA it does not load or move in its own dev loop without scratch fixes. It plays first person with melee against D35, and the camera dives into rock, hull and boss. It has no levels, no side quests, no combat activities and no happenings, and an economy whose first upgrade lands after the boss. Fix the entry, go third person, smooth the routes off the beach and add a progression loop with a board of side work, and the charm already here would carry it.

```json
{"zone": "Driftwood", "side": "wildshard", "sha": "95c2db713c2f0dd294ad6916cd4882019579c5b1", "author": "merged", "scores": {"G1": 7, "G2": 7, "G3": 7, "G4": 6, "G5": 6, "G6": 5, "W1": 5, "W2": 6, "W3": 6, "W4": 6, "W5": 6, "W6": 3, "W7": 8, "W8": 7, "W9": 5, "W10": 4, "W11": 2, "W12": 8, "M1": 3, "M2": 0, "M3": 5, "M4": 6, "M5": 5, "M6": 5, "M7": 5, "M8": 6, "M9": 2, "M10": 6, "M11": 5, "M12": 7, "A1": 4, "A2": 5, "A3": 5, "A4": 7, "A5": 5, "A6": 7, "A7": 4, "A8": 6, "U1": 6, "U2": 4, "U3": 5, "U4": null, "U5": 4, "U6": 7, "U7": 7, "U8": 5, "U9": 5, "U10": 5, "U11": 5, "P1": 6, "P2": 5, "P3": 4, "P4": 4, "P5": 2, "P6": null, "P7": 5}, "opus": {"G1": 7, "G2": 7, "G3": 6, "G4": 6, "G5": 5, "G6": 4, "W1": 5, "W2": 6, "W3": 4, "W4": 5, "W5": null, "W6": 2, "W7": 7, "W8": 7, "W9": 5, "W10": 3, "W11": 3, "W12": 7, "M1": 3, "M2": 0, "M3": 4, "M4": 4, "M5": 5, "M6": 4, "M7": 4, "M8": 5, "M9": 2, "M10": 6, "M11": 5, "M12": null, "A1": 4, "A2": null, "A3": 4, "A4": 6, "A5": null, "A6": 7, "A7": null, "A8": null, "U1": 6, "U2": 3, "U3": 6, "U4": null, "U5": 4, "U6": 7, "U7": 7, "U8": 5, "U9": 5, "U10": 3, "U11": 6, "P1": 6, "P2": 5, "P3": 4, "P4": 4, "P5": 2, "P6": null, "P7": 2}, "codex": {"G1": 8, "G2": 8, "G3": 7, "G4": 7, "G5": 7, "G6": 7, "W1": 6, "W2": 7, "W3": 8, "W4": 7, "W5": 8, "W6": 5, "W7": 8, "W8": 8, "W9": 5, "W10": 5, "W11": 2, "W12": 8, "M1": 4, "M2": 0, "M3": 5, "M4": 7, "M5": 7, "M6": 7, "M7": 5, "M8": 6, "M9": 3, "M10": 6, "M11": 5, "M12": 7, "A1": 5, "A2": 6, "A3": 6, "A4": 7, "A5": 6, "A6": 7, "A7": 4, "A8": 6, "U1": 6, "U2": 5, "U3": 5, "U4": null, "U5": 5, "U6": 6, "U7": 6, "U8": 6, "U9": 6, "U10": 6, "U11": 5, "P1": 7, "P2": 6, "P3": 5, "P4": 4, "P5": 2, "P6": null, "P7": 6}, "notes": {"G1": {"s": "The faceted toon look is a real style and it holds from the first frame on the pier: bright cyan water, chunky palms and rocks, puffy faceted clouds and warm wood. The ringed planet in the sky gives the island its own silhouette and comes back as the finale's image, a Wind Waker-ish wow.", "w": "Close cliff and rock frames lose the style entirely, with the camera inside black and purple rock interiors. The neighbour shards on the horizon read as a flat grey slab, and the Captain's painted coat sits apart from the flatter island figures. A clear style, not yet a nailed one.", "e": "opus/shots/s-p-0014-pier.png, s-ip-portrait-hud.png, s-d-east2.png; codex/evidence/07-first-play.png, 49-hut-front.png, 142-captain-live-phase.png, 144-golden-hour.png"}, "G2": {"s": "Set dressing is dense at the authored sites. The hut has shelves of jars, a map table, a candle, trophy plaques and a chest; Maren's counter has rolled maps, cloth and crockery. The wreck has seaweed fringes, rigging, rope ladders, a torn sail, a bilge, a winch, barrels and crates, and the beach carries shells, starfish, tide pools and driftwood.", "w": "Between landmarks the ground is open sand, grass and big slabs with scattered pebbles. The rock masses are large undivided facets with no surface detail, and close to the cave wall they show broad flat colour and hard intersections.", "e": "opus/shots/s-d-chest.png, s-d-hut-in.png, s-d-wreck-breach.png; codex/evidence/51-maren-shop.png, 52-into-hut.png, 87-wreck-foot.png, 128-cave-inner.png"}, "G3": {"s": "Sun shadows ground palms, props and creatures, and bloom and sky gradient suit the toon style. The golden-hour change at the ring payoff warms the shrine and carries on to the hut afterwards; a High preset gives 2x pixel density and sun shadows.", "w": "Inside the wreck hold the frame goes flat dark brown with a flat green seaweed card, and the lantern washes out the sword rack. Roof shadows go near black beside very bright planks. Night was never seen in play by either lane.", "e": "opus/shots/s-d-hold2.png, s-d-sailor-grid.png; codex/evidence/69-tower-foot.png, 97-wreck-hold-front.png, 144-golden-hour.png, 155-wendell-postboss.png; src/data/skyDay.json"}, "G4": {"s": "The pier draws a straight line from the sea to the stairs and the hut on the hill, the roped stairs are a strong leading line, and the cove opens on the wreck with a rock arch beyond. The mast, waterfall, lookout tower and stone ring each give the eye a landmark, and the north rim opens a wide coast view.", "w": "Off the marked paths frames fall apart into rock pens, fence corners and rock faces across the whole view; from the gully under the bridge you see only walls. The horizon slab spoils sea views, and the Captain's intro holds the altar while the boss rises behind you.", "e": "opus/shots/s-d-path-entry.png, s-d-wreck-approach.png, s-d-gully1.png, s-d-plateau.png; codex/evidence/07-first-play.png, 60-loop-around-headland.png, 77-zipline-approach.png, 133-captain-intro.png"}, "G5": {"s": "The pier and beach, the jungle trail, the green hut plateau, the timber lookout, the wreck cove with dark tide-pool stone and the blue-shadowed sea cave read apart at a glance by shape. The shrine adds upright glyph stones and a round pool in dense foliage.", "w": "It is one island palette throughout: sand, green and grey rock, with no place bringing its own light or colour key until the scripted golden hour. Routes between the hub, headland and shrine repeat the same grass and palm forms, and cliff faces repeat toward the far headland.", "e": "opus/shots/s-d-around-grid.png, s-d-cave1.png; codex/evidence/35-beach-visible.png, 68-lookout-crest.png, 128-cave-inner.png, 134-captain-locked.png"}, "G6": {"s": "Water has white foam lines at the shore and tide-pool shading. Hits show damage numbers and, on the Captain, red flecks of debris; kills raise toasts, the lit beacon and the glowing sword rack fit the palette, and dead crabs stay as harvestable bodies.", "w": "The beacon and campfire flames are flat yellow cones and spikes you can stand inside. Crab hits show little beyond a number: no spark, flash or impact puff in either lane's stills. Glare hides the rack, and no weather effect was seen.", "e": "opus/shots/s-d-crab-after.png, s-d-porch.png; codex/evidence/72-lit-beacon.png, 110-crab-hit.png, 142-captain-live-phase.png, 86-cove-wreck.png"}, "W1": {"s": "The hook is there from second one: the chip reads \"WHO LIT THE FIRE? | CASTAWAY 123 M\", the pier points at smoke on the hill, and the start is safe. Wendell starts The Sealed Ring and explains the flint and the three destinations.", "w": "The way is not clear on the ground. The straight line to the waypoint leads into bushes and cliff; one lane lost about four minutes in rock and fence pens and took a 50 HP crab ambush, reaching Wendell at about 7 minutes (the other at 2:53 after a cliff detour). On the pinned SHA the untouched dev launch never reaches play (P5).", "e": "opus/playlog.txt, opus/shots/s-l-look-path.png, s-d-plateau.png; codex/evidence/play.log, 32-hand-portrait-start.png, 39-trail-up.png, 45-wendell-talk.png, 02-default-load-failure.png"}, "W2": {"s": "A compact island with distinct uses: pier, hut, lookout, zipline, wreck, sea cave, reef dive, ring shrine, rope bridge, waterfall and a vista bench. The map counts 9 places and the completion card lists what is still to find.", "w": "There is one band and one quest line, so depth is in places rather than in content to do in them. The crab beaches, outer edges and open slopes between sites are long stretches of similar shrubs and grass.", "e": "opus/shots/s-d-map2x.png; codex/evidence/12-map-portrait.png, 60-loop-around-headland.png, 145-shard-complete.png; src/data/layout.json"}, "W3": {"s": "\"The Sealed Ring\" is a strong multi-step main quest, played end to end: Wendell's chest gives the flint for the beacon, the Sailor guards the hold key and the iron sword, the tide plates open the cave, the altar wakes the Captain and the ring pays off at golden hour. Wendell's lines change at every flag and he talks about the ending afterwards.", "w": "There are no side quests. The source has one quest; the optional layer is achievement counters (Crab Rave, Barrel of Monkeys, Beachcomber), with no giver, reason or payoff of their own, and the rubric asks for both halves. The chip points at the nearest of three markers before the flint step is done.", "e": "codex/evidence/46-wendell-instructions.png, 53-chest-open.png, 106-wreck-shard.png, 129-cave-shard.png, 145-shard-complete.png, 155-wendell-postboss.png; opus/shots/s-d-talk1.png; src/generators/questStory.ts, src/generators/questInventory.ts"}, "W4": {"s": "Six types in the roster: reef crab, big reef crab with barnacles, coconut monkey, drowned sailor, boar and bear, with sailors rising only at night. Crabs, the big variant, monkeys, boars and the named Sailor were met in play, and the Sailor gates the hold and the iron sword.", "w": "With no level bands nothing acts as a soft gate besides the Sailor. The big reef crab reads as a scale and health variant and died beside the small ones in a few swings. The cove group is hard to parse on first approach.", "e": "opus/shots/s-d-crab-after.png; codex/evidence/62-valley-bottom.png, 101-sailor-loot.png, 111-crab-result.png, 114-big-crab-finish.png; src/generators/enemySpecies.ts, src/data/ecology.json"}, "W5": {"s": "The Drowned Captain is a real set piece: dormant until the three earned glyphs are set, then a letterboxed title, \"the pool boils\" cue, a three-segment boss bar, phase breaks and a victory that hands over to the ring. 320 HP over 3 phases in a radius-22 arena; never fought by accident.", "w": "The only other named elite is the hold Sailor, fought half hidden behind a mast. The intro camera frames the altar, not the rise, and at striking range the Captain's mesh fills the first-person camera with clipped polygons, so the set piece is hard to read.", "e": "codex/evidence/131-shrine-altar.png, 133-captain-intro.png, 134-captain-locked.png, 139-captain-phase-change.png, 142-captain-live-phase.png, 98-sailor-lock.png, desktop-captain-duel.txt; src/data/bossEncounter.json"}, "W6": {"s": "The cove crab pools, the wreck guard and the shrine fight put combat in three different places, and the Crab Rave (10 crabs) and Barrel of Monkeys (6 monkeys) feats give a thin hunt reason.", "w": "There are no arenas, waves, contracts or repeatable hunts. Every fight is a roaming creature or a quest gate, and the hunt feats are achievement counters with no board, giver or payoff beyond a title.", "e": "opus/playlog.txt; codex/evidence/101-sailor-loot.png, 111-crab-result.png, 145-shard-complete.png; src/generators/questInventory.ts"}, "W7": {"s": "The zone's best content. Three hand-made puzzles (light the beacon with flint; pump the bilge, turn the winch and open the strongbox; hold two tide plates, one with a washed-up barrel), a one-tap hoverboard, the deck-to-cove zipline, 15 sea glass, a vista bench and a reef dive chest the native proof swam to and surfaced from.", "w": "The hoverboard overshoots on release and the barrel's momentum takes several corrections; its role is only hinted. The flint chest is a single E press, and the reef was proven in the simulation only, not played in a browser.", "e": "codex/evidence/55-hover-east.png, 72-lit-beacon.png, 85-cove-dropoff.png, 117-barrel-roll.png, 127-two-plates-sluice.png, authored-proof.log; opus/shots/s-d-barrel-push1.png"}, "W8": {"s": "Sea glass glints on the climbs and pays charms at 5, 10 and 15. The map has \"?\" pins and a PLACES count, a \"DISCOVERED\" toast lands on arrival, FINDS shows trophy silhouettes, Maren's Sea Chart changes the live map, and the completion card points at the reef, the vista and the missing glass.", "w": "Rewards are small and mostly cosmetic, and several glass pieces sit on the required path, closer to pickups than secrets. The first map gives mystery pins with little route sense, and FINDS shows the gaps but not where to look.", "e": "opus/shots/s-d-finds.png, s-d-map2x.png; codex/evidence/12-map-portrait.png, 67-lookout-stairs-side.png, 145-shard-complete.png, 148-sea-chart-bought.png, 151-chart-map.png"}, "W9": {"s": "Notices come often near sites (gulls, crabs, toasts, discoveries), and the hut and the lookout are busy clusters. The pinned run got the beacon and first glyph at 10:16 and the zipline and cove reveal at 13:58 inside the window.", "w": "Notice gaps run about a minute, slower than the 20-40 s target, and stop in snags. Interactions bunch around the hut with 3-4 minute gaps elsewhere, and one lane met no set piece in 15 minutes beyond a text-box talk. See the W9 table.", "e": "opus/playlog.txt; codex/evidence/play.log, end-of-hand-state.txt, 74-shard-taken.png, 85-cove-dropoff.png"}, "W10": {"s": "The authored routes read once you are on them: rope posts, carved arrow signs, timber stairs and a fork with clear legs to lookout, wreck and shrine. The native proof walked the stairs, wreck and altar route with no pose or grant writes.", "w": "The beach does not funnel you onto the trail; a beeline puts the eye inside cliff meshes, rock and fence pens trap you, and both lanes ended up stuck low in the gully or ravine under the rope bridge. The lookout's last stair is very narrow, and the camera clips into rock throughout.", "e": "opus/playlog.txt, opus/shots/s-p-path3.png, s-d-leg6.png, s-d-gully1.png; codex/evidence/39-trail-up.png, 58-lookout-approach.png, 94-ravine-desktop.png, authored-proof.log"}, "W11": {"s": "The world reacts to you: the beacon roars up \"for every ship for miles\", the sluice drains, shard markers return. The data has a 40/8-minute day and night cycle with night-only sailors and a golden-hour finale.", "w": "No player-facing timed event, fail branch or signal that calls you from afar was found by either lane. Every change is local quest progress, and nothing happens in the world without you.", "e": "codex/evidence/72-lit-beacon.png, 127-two-plates-sluice.png; opus/playlog.txt; src/data/skyDay.json, src/data/finaleStages.json"}, "W12": {"s": "The zone knows what it is: a castaway, a sealed stone ring, a drowned crew and a planet framed in the ring at golden hour. The cable drop, the wreck hold and the ring reveal are memorable and specific to Driftwood.", "w": "The signature moment sits at the very end behind the boss, so a 15-minute session never sees it, and little on the way foreshadows the ring visually. Fussy cliff, stair and barrel traversal makes the rhythm sag before it.", "e": "codex/evidence/85-cove-dropoff.png, 106-wreck-shard.png, 144-golden-hour.png; opus/shots/s-d-wreck-approach.png; src/data/finaleStages.json"}, "M1": {"s": "Gulls, crabs on the sand and off-screen wildlife, plus two named residents, make the island feel lived in. Chat and voice are wired in, and a local message went through the server under the guest's name.", "w": "No other player was seen in 27 minutes on staging. Wendell and Maren stand at fixed spots with no routines, and nothing goes on without you.", "e": "opus/shots/s-d-hut-outside.png, opus/playlog.txt; codex/evidence/17-chat-echo.png, 51-maren-shop.png, 155-wendell-postboss.png"}, "M2": {"s": "Nameplates carry a name and an HP bar, so the hook for a con colour exists; the iron sword gate gives some difficulty step.", "w": "There are no levels, no XP, no bands and no con colours across regular, big, named and boss kills; givers show by proximity prompt. The criterion is missing.", "e": "opus/shots/s-d-gear.png; codex/evidence/111-crab-result.png, 142-captain-live-phase.png, 152-postboss-gear.png; src/generators/economy.ts"}, "M3": {"s": "The hut plateau is a recognisable crossroads with a carved signpost, a quest giver whose lines track progress, and Maren's decorated counter selling real upgrades and a map aid.", "w": "Two NPCs and no contract board make it an outpost, with few reasons to linger between trips until you have money. On staging the trade prompt showed but the shop did not open for one lane (not reproduced on the pinned SHA).", "e": "codex/evidence/44-hut-approach.png, 48-hut-steps.png, 51-maren-shop.png; opus/shots/s-d-hut.png, s-d-shop.png"}, "M4": {"s": "Accept, track and complete all work: a NEW QUEST toast on first talk, a chip that retargets as glyphs land, server-held flags, a completion card and a follow-up from Wendell. Chat echoed through the server, and buying worked with prerequisites, purse debit and cosmetic equip.", "w": "Accept is implicit and turn-in is a line of dialogue, not a hand-in. There is no sell, so harvested crab meat, claws and shells have no outlet, and chat has no one to talk to.", "e": "codex/evidence/45-wendell-talk.png, 17-chat-echo.png, 145-shard-complete.png, 147-whetstone-bought.png, 153-cape-equipped.png, 154-harvest-inventory.png; opus/shots/s-d-talk-end.png, s-d-shop.png"}, "M5": {"s": "Kills pay coins (crab 1 to Captain 25), harvest gives crab meat, claw and reef shell, the Sailor drops the hold key and frees the iron sword, and six goods are a real sink: three purchases took the purse from 34 to 2 and changed damage, the map and a cosmetic slot.", "w": "The pace is tiny: 3 coins in 27 minutes on staging, 9 before the boss on the pinned run, against goods priced 8 to 22, so the first upgrade lands after the content ends. Chest doubloons go to the Pack while the purse and shop use coins, and harvest cannot be sold.", "e": "opus/shots/s-d-harvest.png, s-d-chest-open.png; codex/evidence/101-sailor-loot.png, 103-hold-key.png, 147-whetstone-bought.png, 149-cape-bought.png, 154-harvest-inventory.png"}, "M6": {"s": "The quest loop compounds earned items: flint to the first glyph, the Sailor's key to the iron sword, the sword to the cove fight and the Captain. The pinned 15 minutes paid a glyph and the zipline set piece, and the boss paid enough to buy several upgrades.", "w": "Fight-for-coin-to-get-stronger barely turns: the first purchase came after the boss, and the step up mid-run is a quest item, not a reward you chose. One lane's 15 minutes ended on a crab fight and a harvest card after losing minutes to snags.", "e": "codex/evidence/play.log, 74-shard-taken.png, 103-hold-key.png, 147-whetstone-bought.png; opus/playlog.txt, opus/shots/s-d-harvest.png"}, "M7": {"s": "Lock-on (Z or middle mouse), heavy attacks, dodge, damage numbers and a segmented boss bar give usable levers. The attacker cap is two, edge chevrons point at off-screen threats, the iron sword makes a felt difference, and the four-crab tide-pool fight was quick and readable.", "w": "Off-screen damage is still hard to read: a crab took 50 HP in the bushes, tower hits came from nowhere, and the reef pack killed one lane before its first kill. The Sailor hides behind the mast and the Captain fills the camera at striking range; HP refills from 50 to 85 in seconds.", "e": "opus/shots/s-l-crab-fight.png, opus/playlog.txt; codex/evidence/75-tower-overlook.png, 88-crab-contact.png, 98-sailor-lock.png, 110-crab-hit.png, 134-captain-locked.png, desktop-captain-duel.txt"}, "M8": {"s": "Running, jumping and phone joystick sprint are responsive. A one-tap hoverboard carried the player about 130 m in 10 s, the zipline rides to the cove, and foot input climbs both lookout flights and enters the hut and hold.", "w": "The board coasts about 29 m past release. Snags on rocks and fences are constant, the gully and ravine strand you, and the camera goes into rock when you correct. There is no mount besides the board.", "e": "codex/evidence/33-hand-portrait-forward.png, 55-hover-east.png, 70-tower-stairs.png, 94-ravine-desktop.png; opus/shots/s-d-gully1.png, opus/playlog.txt"}, "M9": {"s": "Look drag, pointer lock and target lock work, and settings expose look speed, lock-follow and aim assist; the lock frame is clear.", "w": "The zone plays first person with a melee sword, against D35 (third person; first person only for a drawn ranged weapon), and has no ranged weapon to test the swap. The camera clips into rocks, the hull and the Captain, filling the screen black, brown or with polygons, and talk does not frame the NPC.", "e": "opus/shots/s-d-hold2.png, s-d-sailor-grid.png, s-d-talk1.png, s-d-settings-controls.png; codex/evidence/19-controls-portrait.png, 45-wendell-talk.png, 134-captain-locked.png"}, "M10": {"s": "18 recordings: calm and tension music, an island ambience bed, surf, gulls, a shrine hum, and per-enemy SFX (crab click and snap, monkey chatter and shriek, sailor groan and slash, coconut hit and land), with master, music and voice sliders.", "w": "Music is by state, not by place: the wreck, cave and shrine have no theme of their own, and player swing and hit SFX are thin in the list. The pinned scratch client reported a synth fallback for a missing calm URL; the sound itself is unheard.", "e": "opus/dev.log, opus/shots/s-d-settings-sound.png; codex/evidence/dev.log, console-unaltered.txt; src/data/audioSource.json"}, "M11": {"s": "A day and night cycle with night-only sailors, 15 sea glass with charm thresholds, trophies, cosmetics, a Sea Chart that reveals more map, and a completion card that lists what is left. Flags are server-saved and survived a reconnect.", "w": "There is no weather. After the ring, return reasons are one-time counters and purchases with nothing rotating, and night and weather cycling were not seen in play.", "e": "opus/shots/s-d-finds.png; codex/evidence/145-shard-complete.png, 148-sea-chart-bought.png, 151-chart-map.png; src/data/skyDay.json"}, "M12": {"s": "After the Captain, the planet-in-the-ring shot and a \"Driftwood Isle complete\" card with Keep Exploring make a satisfying, voluntary stop. A quest built this tightly around its terrain makes you want the next zone.", "w": "Before a regular MMO session it needs a clean entry and readable third-person combat, and play past the quest needs progression and social reasons to return.", "e": "codex/evidence/144-golden-hour.png, 145-shard-complete.png, play.log, desktop-captain-duel.txt"}, "A1": {"s": "The first-person arms are on style: faceted skin, a woven cuff, and a wooden sword with a rope grip that is clearly different from the iron sword.", "w": "There is no body to see in first person, so gear never shows on the character; the Captain's Hat and Sailcloth Cape appear only as labels in the Gear screen.", "e": "opus/shots/s-d-gear.png; codex/evidence/07-first-play.png, 103-hold-key.png, 152-postboss-gear.png, 153-cape-equipped.png"}, "A2": {"s": "Arms bob and the sword shifts with running and stopping, stairs give a smooth continuous climb, and the board and zipline change the visible stance.", "w": "In first person there are no feet, slopes, turns or jump poses to see, so half the criterion never reaches the player. The board is slow to settle and overshoots hard turns, and on steep rock the camera crosses the terrain.", "e": "codex/evidence/55-hover-east.png, 56-lookout-upper-stairs.png, 83-zipline-over-cove.png, 94-ravine-desktop.png; opus/shots/s-d-sailor-grid.png"}, "A3": {"s": "Charge, swing and recovery read on both swords, and hits show damage numbers, a flinch and debris on the Captain. Kill banners land and dead crabs stay as harvestable bodies.", "w": "No hit-stop and no impact flash were seen. Contact is ambiguous when a plank, the mast or a creature body hides the target, and light and heavy swings are nearly all the offensive variety.", "e": "codex/evidence/89-crab-strikes.png, 99-sailor-heavy.png, 109-crab-heavy-windup.png, 110-crab-hit.png, 142-captain-live-phase.png; opus/shots/s-d-crab-after.png"}, "A4": {"s": "The reef crab is a clean faceted silhouette with spindly legs; the big crab adds barnacle chips and bigger claws. The Captain's tricorn, ragged blue coat, skull and glowing eyes give the boss a separate, strong silhouette.", "w": "Small and big crab share one visual language with a size step. The Sailor was mostly hidden by the mast and hull, and monkey, boar and bear were not seen up close.", "e": "opus/shots/s-d-crab-after.png, s-d-harvest.png; codex/evidence/108-crab-desktop-lock.png, 111-crab-result.png, 142-captain-live-phase.png, 98-sailor-lock.png"}, "A5": {"s": "Crabs scuttle, turn to face you and open and close their claws. The Captain winds up, flinches and re-emerges through his phase changes, and a dead crab leaves a body to harvest.", "w": "Telegraphs are the weak half: a crab ambush took 50 HP with no telegraph seen, small threats are hard to read off screen and in groups, the Sailor's swing was hidden, and the camera sits too close to read the Captain's pose at contact. Stills only; no fight clip.", "e": "codex/evidence/90-crab-lock-try.png, 108-crab-desktop-lock.png, 134-captain-locked.png, desktop-captain-duel.txt; opus/shots/s-l-crab-fight.png, opus/playlog.txt"}, "A6": {"s": "Wendell is recognisable at a glance (straw hat, white beard, blue-striped shirt, cane), and Maren reads separately at her counter with a turquoise cap, white sleeves and orange work clothes. Both are on style.", "w": "Both have stiff faceted hands and sparse faces at prompt distance, and the talk can open with Wendell behind the porch rail.", "e": "opus/shots/s-d-hut-outside.png, s-d-hutfront.png; codex/evidence/44-hut-approach.png, 51-maren-shop.png, 155-wendell-postboss.png"}, "A7": {"s": "Each resident has an idle (procedural breathing sway, head tracking) and talk gestures, and Wendell's typewriter dialogue changes with the quest.", "w": "Both NPCs stand at fixed spots with no routines or reactions, and the talk camera does not frame them, so the little gesture work is rarely seen.", "e": "codex/evidence/45-wendell-talk.png, 51-maren-shop.png; opus/shots/s-d-talk1.png; src/generators/npcPose.ts"}, "A8": {"s": "The hoverboard has a crisp body, luminous trim and a riding stance, and gulls and shore creatures fit the island's shape language.", "w": "There is no creature mount; the board is all the riding, and first person hides most of it. Boar and bear were barely seen.", "e": "codex/evidence/55-hover-east.png, 83-zipline-over-cove.png, 108-crab-desktop-lock.png; opus/playlog.txt; src/data/ecology.json"}, "U1": {"s": "Zone Select gives Driftwood a full hero card (\"LOW-POLY ISLAND, OPEN OCEAN\") with an explicit Enter Zone, and the start is one tap plus a friendly name prompt.", "w": "The main title is the platform's grid, with a Developer mode toggle and a version chip, and sets no island tone. The name prompt stuck on a staging re-entry, and on the pinned dev Exit to Main hit a 404.", "e": "opus/shots/s-p-title-6s.png, s-ip-title.png, s-d-reentry2.png; codex/evidence/157-main-title.png, 159-driftwood-zone-select.png, 20-title.png"}, "U2": {"s": "Progress is honest, with START, DOWNLOAD and LOAD bars, an elapsed time, an estimate and an exit; on the pinned SHA the island art shows blurred behind the panel. It takes about 16 s.", "w": "It is a technical panel of module, shader and \"tier, attempt\" lines, plain black on staging; nothing of the island is worth looking at. A stale estimate sat beside the fatal packs error, which covered Exit to Title.", "e": "opus/shots/s-p-load-strip.png; codex/evidence/06-portrait-loading.png, 02-default-load-failure.png, blocked-entry.log"}, "U3": {"s": "Exploring shows a minimap, one quest chip and a coin count; VITALS appears only in combat, and explore, board and fight states change the verbs.", "w": "Chat, mic, bag, hover and touch labels add up to a busy portrait frame. Kill and boss toasts stack three or four deep in the middle, and a PICKED UP card and the first-run graphics panel both land in the centre band.", "e": "opus/shots/s-d-crab-after.png, s-ip-portrait-touch.png; codex/evidence/07-first-play.png, 133-captain-intro.png, 145-shard-complete.png"}, "U4": {"s": "At 390-402 px portrait the minimap, chip, chat and coin count fit; with touch the attack button is large and the joystick and look pad accept drags, with jump and dodge in fixed right-side spots.", "w": "Landscape at 874x402 with touch shows a full-screen Rotate to Portrait gate, so there is no landscape HUD. Staging iPhone emulation showed WASD hints and no thumb controls. Touch feel waits for a device.", "e": "codex/evidence/07-first-play.png, 15-joystick-held.png, 25-landscape-rotate.png; opus/shots/s-ip-portrait-hud.png, s-ip-portrait-touch.png"}, "U5": {"s": "Clean and quiet with the world clear: numbered weapon slots, HP in combat, minimap, objective chip and a big segmented Captain bar.", "w": "It is not a full MMO HUD: no action bar beyond two weapons, no target frame beyond the nameplate, no buffs, party or XP. The always-on chat input takes more space than an icon, and notices crowd the boss bar.", "e": "opus/shots/s-d-hud-explore.png; codex/evidence/103-hold-key.png, 133-captain-intro.png, 142-captain-live-phase.png"}, "U6": {"s": "A round, north-up minimap painted from the terrain on staging, with paths, red enemy dots, POIs and a compass ring; it reads at a glance, and at the cove it showed enemies while you looked at the wreck.", "w": "Quest targets do not show on it, only on the chip. The bag tab shares its rim and gets hit by mistake. On the pinned scratch build it rendered dark (likely the reviewer's empty packs stub), with only dots readable.", "e": "opus/shots/s-ip-portrait-hud.png, s-d-minimap-zoom.png, s-d-porch.png; codex/evidence/07-first-play.png, 87-wreck-foot.png, 110-crab-hit.png"}, "U7": {"s": "MAP shows the zone in the world grid beside Sky Reach, fog that clears as you walk, \"?\" POI pins, quest pins, a PLACES count, a legend and 1x/2x/4x zoom; the Sea Chart adds return targets.", "w": "The legend is only POI and YOU, paths are faint, and \"?\" pins give weak route sense, so planning across the gully is hard. The world map was not reachable in the local single-zone build.", "e": "opus/shots/s-d-map.png, s-d-map2x.png; codex/evidence/12-map-portrait.png, 29-desktop-map-key.png, 151-chart-map.png"}, "U8": {"s": "GEAR separates Health, held weapons, tool, charm and cosmetics on a paper-doll outline; FINDS tracks glass, places, shards and trophies; purchases show at once (Sharpened I, cape worn).", "w": "PACK is twelve giant tiles at desktop size, there are no stats beyond Health and no weapon comparison, and the doll is an outline, not your character. Coins and salt-crusted doubloons look like one currency but behave as two.", "e": "opus/shots/s-d-gear.png, s-d-pack.png, s-d-finds.png; codex/evidence/14-gear-portrait.png, 152-postboss-gear.png, 154-harvest-inventory.png"}, "U9": {"s": "The chip always names the goal, the nearest step, a live distance and an arrow (\"GLYPH SHARDS 0/3 | SEA CAVE 21 M\"), and it advances cleanly through shrine, Captain and ring.", "w": "The log is a single expandable row at the top of the map tab, which one lane never found; there is no step history. The chip picks the nearest marker, not the order to do them, and points at the cave before the flint step.", "e": "codex/evidence/13-quest-log-portrait.png, 74-shard-taken.png, 151-chart-map.png; opus/shots/s-d-wreck-approach.png, s-d-questdrop.png"}, "U10": {"s": "In portrait chat is an icon that unfolds a compact panel, with a mic button and a one-time hint. Maren's Counter lists prices, prerequisites, budget shortfall and owned state, then confirms spend and upgrade.", "w": "On desktop chat is a permanent \"Say something\" box, not an icon and badge. The shop only buys, with no sell for Pack items, and on staging it did not open for one lane.", "e": "codex/evidence/16-chat-portrait.png, 17-chat-echo.png, 51-maren-shop.png, 147-whetstone-bought.png; opus/shots/s-d-shop.png, s-ip-portrait-play.png"}, "U11": {"s": "Hints come in context and mostly once: move, MMB/Z to lock, B to chat, a drag hint near the thumb, and dialogue in the current input language.", "w": "The title shows a Developer mode switch and a version chip, first entry opens a graphics panel over play, and the load failure shows a long stack with internal terms. On staging iPhone emulation it showed keyboard hints, and the voice hint repeated on re-entry.", "e": "opus/shots/s-ip-title.png, s-ip-portrait-touch.png; codex/evidence/07-first-play.png, 02-default-load-failure.png, 157-main-title.png"}, "P1": {"s": "No grey blocks or grid floors where either lane walked. The pier, hut, tower, cove, wreck and shrine have bespoke geometry, and even the trade counter and cave rune plate are styled.", "w": "The horizon neighbour is a flat grey slab and the flames are flat cones. The hold interior is flat colour, and large back faces and close rock seams read as interim scenery.", "e": "opus/shots/s-d-east2.png, s-d-hold2.png; codex/evidence/51-maren-shop.png, 68-lookout-crest.png, 128-cave-inner.png"}, "P2": {"s": "One style throughout: warm wood, cool water, cyan glyphs and the ringed planet, with props sitting on the ground and the scene authored from pier to payoff.", "w": "A nameplate shows through a rock, toasts stack, and the camera half sinks into scenery and the Captain. The Captain's painted coat drifts from the flat residents, and some cliff angles put harsh seams and oversized clipped polygons mid-frame.", "e": "opus/shots/s-d-hud-explore.png, s-d-crab-after.png, s-d-sailor-grid.png; codex/evidence/39-trail-up.png, 134-captain-locked.png, 142-captain-live-phase.png"}, "P3": {"s": "The authored sites hold up when you turn around: the pier, the hut from several sides, the lookout from below and the ridge, and the wreck from beach and hold.", "w": "Off the intended stairs the rock interiors render black and purple, giant blank facets mix with camera and terrain edges, the gully floor is bare and fence pens are unfinished corners. No formal orbit was shot.", "e": "opus/shots/s-p-path3.png, s-d-leg6.png, s-d-gully1.png; codex/evidence/47-hut-and-yard.png, 69-tower-foot.png, 94-ravine-desktop.png"}, "P4": {"s": "The barrel rolls, tips, resets and holds a plate; the winch and water gate make physical changes; stairs and pier carry movement and you collide with props.", "w": "The camera passes through rocks, hull and the Captain, you can stand inside the fire, snags are frequent, and the gully and ravine catch you low against a wall with no drop warning.", "e": "codex/evidence/117-barrel-roll.png, 126-plate-contact.png, 94-ravine-desktop.png, 134-captain-locked.png; opus/shots/s-d-barrel-push1.png, s-d-gully1.png"}, "P5": {"s": "Once in, staging ran 27 minutes with no game crash and the pinned run survived travel, a reconnect and three deaths with flags, position and glyphs intact.", "w": "At the pinned SHA the zone does not load in its own wildshard dev: a fatal 404 on the packs book, then a wire cell mismatch (Driftwood 3 vs catalogue 1) that freezes the player, then a stale title-first class that hides the canvas. Exit to Main 404s. Staging showed a RECONNECTING banner, one drop to about:blank and a stuck name prompt.", "e": "opus/dev.log, opus/shots/p-title-4s.png, p-walk3.png, s-d-whathappened.png, s-d-reentry2.png; codex/evidence/02-default-load-failure.png, cell-mismatch.txt, requests-unaltered.txt, 20-title.png"}, "P6": {"s": "Headless Chromium at 402x874 ran 181 frames in 3.01 s (16.8 ms p95, about 170 MB JS heap), and desktop sampled about 60 fps at the pier.", "w": "The samples are short, headless and taken on a shared machine; there is no phone measure and no draw-call or triangle count under combat.", "e": "codex/evidence/perf-portrait-headless.txt, perf-desktop-raf.txt, perf-headless-desktop.txt"}, "P7": {"s": "The repo's native witness (test/proof/driftwood-isle) ran fresh spawn to Captain to reward in 20,389 ticks with no pose or grant writes, and the reef proof passed. In the browser, death respawned at full HP with flags kept (\"ATTEMPT 3\"), and \"Driftwood Isle Complete\" with Keep Exploring closes the run.", "w": "The zone's own dev loop cannot start a run unaided at the pinned SHA, there is no src/proof.json for the SDK, `wildshard prove` refused or hung, and the zipline mid-ride restore proof diverges. The browser completion used scratch fixes and probe teleports between some fights, and there is no level 1 to start from.", "e": "codex/evidence/authored-proof.log, browser-completion.txt, 140-captain-retaliation.png, 145-shard-complete.png, sdk-opening-proof.log; opus/dev.log"}}, "verdict": "Driftwood is a charming, hand-made island adventure with a real toon style, a castaway with something to say, three honest puzzles, a set-piece Captain and a golden-hour ending worth reaching. It is not yet a fun MMO zone at the bar. At the pinned SHA it does not load or move in its own dev loop without scratch fixes. It plays first person with melee against D35, and the camera dives into rock, hull and boss. It has no levels, no side quests, no combat activities and no happenings, and an economy whose first upgrade lands after the boss. Fix the entry, go third person, smooth the routes off the beach and add a progression loop with a board of side work, and the charm already here would carry it.", "top_strengths": ["A real, coherent faceted toon style with Wind Waker charm; the pier, hut, wreck cove and the planet in the ring are strong images (G1, G2, W12).", "A main quest that gives every site a mechanic: flint for the beacon, the Sailor's key and iron sword, the tide-plate barrel, the altar and the Captain, with Wendell's lines tracking each step (W3, W5, M4).", "Non-combat play is the spine: three hand-made puzzles, hoverboard, zipline, sea glass, a reef dive and a vista bench (W7, W8, M8).", "A satisfying finish: a set-piece Captain with a title, segmented bar and phases, then the golden-hour ring shot and a 'Driftwood Isle Complete' card that points at what is left (W5, W12, M12).", "A quiet HUD and good maps: one smart chip, vitals only in combat, a painted minimap, and a zone map with fog, pins and a PLACES count (U3, U6, U7, U9)."], "top_gaps": ["Camera (M9, M7, W10, P3, P4, A1): go third person per D35 and stop the camera clipping into rock, hull and the Captain. That fixes the black frames, the unreadable close fights and the hidden gear in one move.", "Progression (M2, M6, W4): levels from kills with bands, con colours and elites as soft gates, so fights have a reason and the loop has a step up.", "Entry (P5, P7, W1): make the pinned SHA load and move in its own `wildshard dev` (packs book, cell ordinal, title-first class, exit route) and add an SDK proof tape.", "Wayfinding and traversal (W1, W10, M8): funnel the beach onto the roped trail, fence or fill the rock pens, and mark or close the gully and ravine under the bridge.", "Side quests and a contract board (W3, W6, M3): two or three short reasoned side lines around the hut, wreck and reef, and turn the hunt feats into board contracts.", "Combat feel (M7, A3, A5, G6): hit flash and spark, hit-stop, clearer telegraphs and off-screen warnings, and slower out-of-combat regen.", "Economy pace and sell (M5, M6, U10): coins worth earning so the first upgrade lands inside 15 minutes, one currency, and a sell button for harvest.", "Happenings (W11, M1, M11): one timed island event with a fail branch and a signal seen from afar (the beacon, a night sailor raid, a tide), and NPC routines.", "Combat activities (W6): a crab-swarm wave at the tide pools, a night sailor hunt or a repeatable arena.", "HUD and chat (U3, U4, U5, U10, U11): chat as an icon and badge on desktop, one toast slot, a landscape phone HUD in place of the rotate gate, and no Developer mode or graphics panel for players."], "fix_first": ["P5 (2): the pinned SHA fatals in its own `wildshard dev` on a packs-book 404; past that the server's wire cell (3) does not match the catalogue (1) and the player is frozen at spawn; a stale `title-first` class hides the canvas; Exit to Main 404s.", "P5 on staging: a RECONNECTING banner, one tab drop to about:blank, and a name prompt that stuck on re-entry until a reload.", "Broken mechanic: the camera clips into rocks, the hull and the Captain (full-screen black, brown or polygons), and the gully and ravine under the bridge strand the player.", "Broken mechanic: the native zipline mid-ride restore proof diverges (authored-proof.log).", "D35 breach: first-person melee for all play.", "Check on staging: 'E TRADE WITH MAREN' did not open the shop for the Opus lane; it works on the pinned SHA."]}
```
