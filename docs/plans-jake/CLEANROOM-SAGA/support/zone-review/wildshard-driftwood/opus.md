# Driftwood: zone review (opus draft)

> Written by: Claude (Opus 5.5, reviewer lane `opus`)

| Field   | Value                                               |
|---------|-----------------------------------------------------|
| Zone    | Driftwood (Driftwood Isle, `driftwood-isle`)        |
| Side    | wildshard                                           |
| Repo    | `~/projects/games/wildshard/shard-driftwood`        |
| SHA     | `95c2db713c2f0dd294ad6916cd4882019579c5b1`          |
| Author  | opus                                                |
| Date    | 2026-12-01 (play 2026-11-30 23:58 to 00:25 EST)     |
| Scratch | `tmp/zone-review/driftwood-wildshard-opus/`         |

Evidence paths below are relative to the scratch folder. `shots/p-*`
are the local dev build, phone portrait. `shots/s-p-*`, `s-l-*` and
`s-d-*` are staging in portrait, landscape and desktop. `s-ip-*` is
staging with iPhone 14 emulation. `playlog.txt` holds the timed play
log.

**Launch, and whether it worked.**

1. `git fetch origin` in the zone repo, then pin
   `origin/main` = `95c2db7` ("chore(kit): sync repo-kit v3.1.1").
   The tree was clean apart from an untracked `public/`. By the end of
   the review `origin/main` had moved 3 commits further on.
2. `git archive 95c2db7` into `src/`, with `node_modules` linked to
   the repo's own. This worked.
3. `node_modules/.bin/wildshard dev src 5230`. The server started; it
   built 18 audio recordings and the world child.
   **The page did not work:** it fatals with `Packs book unavailable
   (404)` for `/assets/spawn/packs-<build>.json` (`dev.log`,
   `shots/p-title-4s.png`, `p-load-12s.png`). I stubbed the packs
   book with `agent-browser network route`. The page then loaded to
   the name prompt and the pier, but the player stayed frozen at
   (0, 0.5, -194). The server reverted a harness pose teleport. The
   same happened in plain Playwright (`shots/p-walk1..3.png`,
   `pwtest*.mjs`).
4. `wildshard prove src walks/probe.walk.mjs` hung and was killed at
   180 s. The repo has no walk proofs and no `src/proof.json` of its
   own.
5. **Fallback, which worked:** all play is on
   `https://staging.wildshard.io/slug/driftwood-isle`, build 0.0.12
   r13, commit `7cac7d2`, client v0.1.107. That is 32 commits behind
   the pinned SHA: chores, plus `f315b56` "carry all zone art in its
   pack", which is the likely cause of the dev 404. The scores below
   are for what staging plays, checked against the pinned source
   where the source says more.

Input went through my own CDP driver (`keys.mjs`), because
agent-browser key events carry no `code`. I steered by script, but
every fight, talk and pickup was done by hand. About 27 minutes of
staging play in all.

## Score table

| Id  | Score | Criterion (short)                       |
|-----|------:|-----------------------------------------|
| G1  |     7 | Look and feel                           |
| G2  |     7 | Detail of the zone                      |
| G3  |     6 | Light and image                         |
| G4  |     6 | Composition                             |
| G5  |     5 | Biomes look distinct                    |
| G6  |     4 | Effects                                 |
| W1  |     5 | First five minutes                      |
| W2  |     6 | Zone depth                              |
| W3  |     4 | Zone quests                             |
| W4  |     5 | Zone enemies                            |
| W5  |     ? | Special bosses                          |
| W6  |     2 | Combat activities                       |
| W7  |     7 | Non-combat activities                   |
| W8  |     7 | Exploring pays                          |
| W9  |     5 | Density and flow                        |
| W10 |     3 | Built well, traverse cleanly            |
| W11 |     3 | Happenings                              |
| W12 |     7 | Pillars, signature moment               |
| M1  |     3 | Feels alive like an MMO                 |
| M2  |     0 | Levels, bands, con colours              |
| M3  |     4 | A hub                                   |
| M4  |     4 | Quests, chat, shops as systems          |
| M5  |     5 | Loot and economy                        |
| M6  |     4 | Core loop                               |
| M7  |     4 | Combat is fun                           |
| M8  |     5 | Movement and mounts                     |
| M9  |     2 | Camera controls (D35)                   |
| M10 |     6 | Audio (coverage only)                   |
| M11 |     5 | World systems and return                |
| M12 |     ? | Verdict after the boss                  |
| A1  |     4 | Main character model                    |
| A2  |     ? | Main character motion                   |
| A3  |     4 | Combat animations                       |
| A4  |     6 | Enemy models                            |
| A5  |     ? | Enemy animations                        |
| A6  |     7 | NPC models                              |
| A7  |     ? | NPC animations                          |
| A8  |     ? | Mounts and creatures                    |
| U1  |     6 | Title screen                            |
| U2  |     3 | Loading screen                          |
| U3  |     6 | HUD minimal                             |
| U4  |     ? | HUD on the phone                        |
| U5  |     4 | HUD on desktop                          |
| U6  |     7 | Minimap                                 |
| U7  |     7 | World map and zone map                  |
| U8  |     5 | Character and inventory screens         |
| U9  |     5 | Quest HUD and quest log                 |
| U10 |     3 | Chat and shop UI                        |
| U11 |     6 | Hints once, no dev chrome               |
| P1  |     6 | No placeholder                          |
| P2  |     5 | No slop                                 |
| P3  |     4 | Every seen m² polished                  |
| P4  |     4 | Physics works                           |
| P5  |     2 | Stability                               |
| P6  |     ? | Frame rate                              |
| P7  |     2 | Sanity check of done                    |

## Category scores

| Cat | Score | `?` | Criteria scored |
|-----|------:|----:|----------------:|
| G   |  5.83 |   0 |            6/6  |
| W   |  4.91 |   1 |           11/12 |
| M   |  3.82 |   1 |           11/12 |
| A   |  5.25 |   4 |            4/8  |
| U   |  5.20 |   1 |           10/11 |
| P   |  3.83 |   1 |            6/7  |
| All |  4.81 |   8 |           48/56 |

## Criteria in detail

### G: Graphics

**G1 Look and feel: 7.**
Strength: the faceted toon look is a real style and it holds. Bright
cyan water, chunky low-poly palms and rocks, puffy faceted clouds and
a ringed planet in the sky give a Wind Waker-ish wow from the first
frame on the pier.
Weakness: the neighbour shards on the horizon read as a flat grey
slab, and the camera often clips into rocks, showing black and purple
interiors that break the look. It is a clear style, not yet a nailed
one.
Evidence: `shots/s-p-0014-pier.png`, `s-ip-portrait-hud.png`,
`s-d-wreck-approach.png`, `s-d-east2.png`.

**G2 Detail of the zone: 7.**
Strength: set dressing is dense where it counts. The hut interior has
shelves of jars, a map table, a candle, trophy plaques and a chest.
The wreck has seaweed fringes, rigging, a torn sail, barrels and
crates. The beach carries shells, starfish, tide pools and
driftwood.
Weakness: away from the authored sites the ground is open sand and
grass with scattered pebbles. The rock masses are large undivided
facets with no surface detail.
Evidence: `shots/s-d-chest.png`, `s-d-hut-in.png`,
`s-d-wreck-breach.png`, `s-d-cave-back.png`.

**G3 Light and image: 6.**
Strength: sun shadows ground props and creatures, and the bloom and
sky gradient suit the toon style. The settings offer a High preset
with 2× pixel density and sun shadows.
Weakness: inside the wreck hold the frame is flat dark brown with a
flat green seaweed card filling a third of the screen. There is no
interior light that sells the space. Golden hour and night exist in
the data, but I only played in the day.
Evidence: `shots/s-d-hold2.png`, `s-d-sailor-grid.png`,
`s-ip-portrait-play.png`, `src/src/data/skyDay.json`.

**G4 Composition: 6.**
Strength: some views are clearly framed. The pier points straight at
the stairs and the hut on the hill. The wooden stairs between rope
fences make a strong leading line. The cove opens on the wreck with
a rock arch beyond it.
Weakness: off the path the frames fall apart into rock pens and fence
corners, and the horizon slab spoils the sea views. From the gully
under the rope bridge you see only rock walls.
Evidence: `shots/s-d-path-entry.png`, `s-d-east2.png`,
`s-d-wreck-approach.png`, `s-d-gully1.png`, `s-d-plateau.png`.

**G5 Biomes look distinct: 5.**
Strength: the pier and beach, the jungle path, the hut plateau and
the wreck cove each read at a glance by shape. The cove's dark
tide-pool stone against sand is a good change.
Weakness: it is one island palette throughout: sand, green, grey
rock. I did not reach the shrine, the waterfall or the lookout, so I
cannot say they bring a new colour or light.
Evidence: `shots/s-d-around-grid.png`, `s-d-top.png`,
`s-d-cave1.png`, `s-d-map2x.png`.

**G6 Effects: 4.**
Strength: water has foam lines at the shore and tide-pool shading,
and kills raise a toast and a floating "16 KILL" number.
Weakness: the campfire flame is a flat cone you can stand inside. In
stills, my sword hits showed no spark, flash or impact puff, and the
crabs vanished on death with no effect.
Evidence: `shots/s-d-crab-after.png`, `s-d-harvest.png`,
`s-d-porch.png`, `s-l-crab-fight.png`.

### W: Good zone, good content, good world

**W1 First five minutes: 5.**
Strength: the hook is there from second one. The chip reads "WHO LIT
THE FIRE? | CASTAWAY 123 M", and the pier points at smoke on the
hill.
Weakness: the way is not clear on the ground. I left the beach
through bushes, took a crab ambush for 50 HP with no warning, and
lost about four minutes in a rock and fence pen before finding the
stairs. I reached the castaway only at about 7 minutes.
Evidence: `playlog.txt` (first ten minutes), `shots/s-l-look-path.png`,
`s-d-plateau.png`, `s-d-path-entry.png`.

**W2 Zone depth: 6.**
Strength: for one band the island holds plenty: pier, hut, lookout,
ring shrine, wreck, sea cave, rope bridge, zipline, waterfall and a
reef dive chest. The map counts 9 places.
Weakness: there is a single level band and one quest line, so depth
is in places rather than in content to do in them. The crab beaches
and open slopes between sites are filler.
Evidence: `shots/s-d-map.png`, `s-d-map2x.png` (PLACES 3/9),
`src/src/README.md`, `src/src/data/layout.json`.

**W3 Zone quests: 4.**
Strength: "The Sealed Ring" is a real multi-step main quest: talk to
Wendell, find three glyph shards behind three puzzles, set them at
the altar, beat the Drowned Captain, then stand in the ring at golden
hour. Wendell's lines change with each flag.
Weakness: there are no side quests at all, and a reason-and-payoff
side line is half of this criterion. I got the quest at about 7
minutes, and in 15 minutes it had paid out nothing.
Evidence: `shots/s-d-talk1.png`, `s-d-talk5.png`,
`src/src/generators/questStory.ts`, `src/src/data/questSteps.json`.

**W4 Zone enemies: 5.**
Strength: there are six types: reef crab, big reef crab (a rare
variant with barnacles), coconut monkey, drowned sailor, boar and
bear. Sailors come out only at night.
Weakness: there are no bands, so none of them acts as a soft gate.
The "big" reef crab died in a few swings beside the small ones, which
is not an elite. I met only crabs and a sailor in play.
Evidence: `shots/s-d-crab-after.png`, `s-d-hold2.png`,
`src/src/generators/enemySpecies.ts`, `src/src/data/ecology.json`.

**W5 Special bosses: ?.**
Strength: the source has a real set piece. The Drowned Captain has
320 HP and 3 phases, an arena of radius 22, wakes only when the altar
is used, and drives a finale director.
Weakness: I did not reach it, so I cannot score how it plays. There
is no named elite besides it apart from the hold sailor.
Evidence: `src/src/data/bossEncounter.json`,
`src/src/data/finaleStages.json`, `src/src/data/director.json`.

**W6 Combat activities: 2.**
Strength: the crab tide pools give a group fight, and the hold
sailor gates a key.
Weakness: there are no arenas, waves, contracts or hunts. Every fight
is a roaming creature or a quest gate, so combat has no activity of
its own.
Evidence: `playlog.txt` (t≈865 fight), `src/src/data/ecology.json`,
`src/src/generators/interactables.ts`.

**W7 Non-combat activities: 7.**
Strength: this is the zone's best content. Three hand-made puzzles
(light the beacon with flint; pump the bilge, turn the winch and open
the strongbox; hold two tide plates, one with the barrel that washed
up), 15 sea glass pieces, a reef dive chest, a vista bench, a zipline
and a rope bridge. I saw the rune plate and the barrel at the cave.
Weakness: I did not finish a puzzle in 15 minutes, partly because the
barrel's role is only hinted. The flint chest is a single E press.
Evidence: `shots/s-d-barrel-push1.png`, `s-d-cave-back.png`,
`s-d-chest-open.png`, `src/src/generators/interactables.ts`.

**W8 Exploring pays: 7.**
Strength: sea glass gives charms at 5, 10 and 15. The map shows "?"
pins and a PLACES count, a "DISCOVERED · WRECK COVE" toast lands on
arrival, and FINDS shows trophy silhouettes to earn.
Weakness: the rewards are small and mostly cosmetic, and three sea
glass pieces in 15 minutes feels thin. The FINDS tab shows the gaps,
but not where to look.
Evidence: `shots/s-d-wreck-approach.png`, `s-d-finds.png`,
`s-d-map2x.png`, `src/src/generators/economy.ts`.

**W9 Density and flow: 5.**
Strength: notices come often: gulls, crabs, toasts, place
discoveries and pickups. The cove at about 14 minutes is a good
reveal.
Weakness: interactions bunched around the hut, with gaps of 3 to 4
minutes of walking and snagging in between. In 15 minutes there was
no set piece beyond the Wendell talk (see the table below).
Evidence: the W9 table, `playlog.txt`.

**W10 Built well: 3.**
Strength: the authored paths read well once you are on them: rope
fences, wooden stairs, and a path fork at the gully with clear legs
to the lookout and the cove.
Weakness: the beach does not funnel you onto the path. Rock and
fence pens trap you, and I fell into the gully under the rope bridge.
The camera clips into rocks. Traversal is not clean.
Evidence: `playlog.txt` (beach, stairs and gully notes),
`shots/s-p-path2.png`,
`s-p-path3.png`, `s-d-leg2.png`, `s-d-leg6.png`,
`s-d-gully1.png`.

**W11 Happenings: 3.**
Strength: the day and night cycle is 40 minutes of day and 8 of
night. Drowned sailors rise only at night. The finale is tied to
golden hour, a signal you can see from anywhere.
Weakness: I saw no timed event, no fail branch and nothing that
calls you from afar. Nothing happened in the world without me.
Evidence: `src/src/data/skyDay.json`, `src/src/data/ecology.json`,
`playlog.txt`.

**W12 Pillars and signature moment: 7.**
Strength: the zone knows what it is: a castaway island, a sealed
ring, a planet hung in the ring at golden hour, and a drowned crew.
The wreck cove reveal and the hut are memorable, and the finale is a
real signature beat.
Weakness: the signature moment sits at the very end, behind the
boss, so a 15-minute session never sees it. Nothing on the way
foreshadows the ring visually.
Evidence: `shots/s-d-wreck-approach.png`, `s-d-east2.png`,
`src/src/generators/questStory.ts`, `src/src/data/finaleStages.json`.

### M: Good and fun MMO

**M1 Feels alive like an MMO: 3.**
Strength: gulls, crabs on the sand and an NPC by his fire make the
island feel lived in, and the voice and text chat are wired in.
Weakness: I saw no other player in 27 minutes. Wendell stands still,
and nothing goes on without you.
Evidence: `shots/s-d-hut-outside.png`, `s-p-0014-pier.png`,
`playlog.txt`.

**M2 Levels, bands, con colours: 0.**
Strength: nameplates carry a name and an HP bar, so the hook for a
con colour exists.
Weakness: there are no levels, no XP, no bands and no con colours.
Kills give only coins and harvest. The criterion is missing.
Evidence: `shots/s-d-crab-after.png`, `s-d-gear.png`,
`src/src/generators/economy.ts`.

**M3 A hub: 4.**
Strength: the hut plateau is a small hub. Wendell talks and gives
the quest, and the trader Maren keeps a stall there.
Weakness: two NPCs and no contract board. The trade prompt showed,
but the shop did not open on my tries.
Evidence: `shots/s-d-hut.png`, `s-d-shop.png`, `s-d-talk1.png`,
`src/src/data/traderStall.json`.

**M4 Quests, chat and shops as systems: 4.**
Strength: accept and track work: a "NEW QUEST · THE SEALED RING"
toast, a chip that retargets to the nearest objective, and flags
that persist on the server.
Weakness: there is no turn-in seen and no quest log tab. I could not
open the shop, so buy and sell are unproven. Chat is a box with no
one to talk to.
Evidence: `shots/s-d-talk-end.png`, `s-d-shop.png`,
`s-d-wreck-approach.png`, `playlog.txt`.

**M5 Loot and economy: 5.**
Strength: kills pay coins (crab 1 up to captain 25). Harvest gives
crab meat, claw and reef shell. Six goods (Whetstone I and II, Sturdy
Heart I and II, Sea chart, Sailcloth cape) are a real sink, and
trophies drop from the bear, the boar and the captain.
Weakness: the economy is tiny: 3 coins in 27 minutes against goods
priced 8 to 22. The chest's two doubloons did not show on the coin
counter, and the shop did not open.
Evidence: `shots/s-d-harvest.png`, `s-d-chest-open.png`,
`src/src/generators/economy.ts`.

**M6 Core loop: 4.**
Strength: on paper the loop closes: kill for coins, buy a whetstone
or a heart, beat the captain, earn the hat.
Weakness: at the pace the coins came, the first upgrade is far off.
My 15-minute session ended on nothing but a crab fight and a harvest
card.
Evidence: `playlog.txt`, `shots/s-d-harvest.png`,
`src/src/generators/economy.ts`.

**M7 Combat is fun: 4.**
Strength: lock-on (Z or middle mouse) works, the attacker cap is two,
and the tide-pool fight against four crabs was quick and readable,
with kill toasts.
Weakness: the first crab took 50 HP from me in the bushes with no
off-screen warning. Hits show no visible feedback in stills, and HP
refills from 50 to 85 in seconds, so danger never lasts.
Evidence: `shots/s-l-look-path.png`, `s-l-crab-fight.png`,
`s-d-crab-after.png`, `playlog.txt` (t≈167, 865).

**M8 Movement and mounts: 5.**
Strength: running and jumping are responsive. A hoverboard tool
starts in the loadout, and there is a zipline and a rope bridge.
Weakness: I snagged on rocks and fences all the time and fell into a
gully. I did not get the hoverboard working in my session, and there
is no mount.
Evidence: `shots/s-d-gear.png`, `s-d-gully1.png`, `playlog.txt`,
`src/src/generators/ziplineCable.ts`.

**M9 Camera controls: 2.**
Strength: look speed, lock-on camera and aim assist are all in
settings, and the lock frame is clear.
Weakness: the zone plays in first person with a melee sword, against
D35 (third person; first person only for a drawn ranged weapon). The
camera clips into rocks and the ship's hull, filling the screen
black, brown or green. Talk does not frame the NPC.
Evidence: `shots/s-d-hold2.png`, `s-d-sailor-grid.png`,
`s-p-path3.png`, `s-d-talk1.png`, `s-d-settings-controls.png`.

**M10 Audio, coverage only: 6.**
Strength: 18 recordings: calm and tension music, an island ambience
bed, and per-enemy SFX (crab click and snap, monkey chatter and
shriek, sailor groan and slash, coconut hit and land). There are
also gulls, a shrine hum, and master, music and voice sliders.
Weakness: music is by state (calm or tension), not by place. The
wreck, cave and shrine have no theme of their own, and player swing
and hit SFX are thin in the list. The sound itself is unheard and
stays unscored.
Evidence: `dev.log` (audio lines), `src/src/data/audioSource.json`,
`shots/s-d-settings-sound.png`.

**M11 World systems and return: 5.**
Strength: there is a day and night cycle with night-only sailors, 15
sea glass pieces with charm thresholds, trophies and cosmetics, and
server-saved flags.
Weakness: there is no weather. Once the ring is sealed, the reasons
to come back are a collection count. Re-entering under a new name
started fresh, so I could not prove saves carry across sessions.
Evidence: `src/src/data/skyDay.json`, `shots/s-d-finds.png`,
`s-d-reentry-play.png`, `playlog.txt`.

**M12 Verdict after the boss: ?.**
Strength: the island makes me want to see the shrine and the finale.
Weakness: I did not reach the boss in budget, so the question the
criterion asks cannot be answered.
Evidence: `playlog.txt`.

### A: Well animated, well detailed

**A1 Main character model: 4.**
Strength: the first-person arms are on style: faceted skin, a woven
cuff and a wooden sword with a rope grip.
Weakness: there is no body to see in first person, so gear does not
show beyond the held weapon. The cosmetics (Captain's Hat, Sailcloth
Cape) cannot be seen in play.
Evidence: `shots/s-d-wreck-approach.png`, `s-d-gear.png`.

**A2 Main character motion: ?.**
Strength: arms bob and the sword shifts with movement.
Weakness: in first person there are no feet, slopes or climbs to
judge, and stills cannot show starts and stops.
Evidence: `shots/s-d-sailor-grid.png`.

**A3 Combat animations: 4.**
Strength: the sword swings through clear arcs across frames, and
kills raise toasts and a kill counter.
Weakness: I saw no hit-stop, no impact flash and no hit reaction in
my stills, and the crabs disappear on death. The one clip I recorded
is a walk into the hold, not a fight.
Evidence: `shots/s-d-sailor-grid.png`, `s-d-crab-after.png`,
`clips/wreck-hold.webm`.

**A4 Enemy models: 6.**
Strength: the reef crab is a clean faceted silhouette with spindly
legs. The big reef crab adds barnacle chips and bigger claws, and
reads as a different animal.
Weakness: I only saw crabs close up and the sailor through a wall of
hull. The monkey, boar, bear and captain are unseen.
Evidence: `shots/s-d-crab-after.png`, `s-d-harvest.png`,
`s-d-wreck-approach.png`.

**A5 Enemy animations: ?.**
Strength: crabs scuttle about the tide pools and turn to face you.
Weakness: stills cannot show telegraphs or hit reactions. The ambush
crab hit hard with no telegraph that I saw, but that is not enough
to score.
Evidence: `shots/s-l-crab-fight.png`, `s-d-cave-back.png`.

**A6 NPC models: 7.**
Strength: Wendell is recognisable at a glance: straw hat, white
beard, striped shirt and cane, all on style.
Weakness: I did not see Maren up close, so I can vouch for only one
NPC.
Evidence: `shots/s-d-hut-outside.png`, `s-d-hutfront.png`.

**A7 NPC animations: ?.**
Strength: Wendell has a typewriter dialogue.
Weakness: I saw no idle or talk motion in stills, and the camera
does not frame him in talk, so I cannot judge.
Evidence: `shots/s-d-talk1.png`, `s-d-talk5.png`.

**A8 Mounts and creatures: ?.**
Strength: gulls overhead, and boar and bear fauna in the data.
Weakness: there is no mount, and I did not meet the boar or the bear.
Evidence: `playlog.txt`, `src/src/data/ecology.json`.

### U: UI and HUD well designed

**U1 Title screen: 6.**
Strength: the zone-select card reads "DRIFTWOOD ISLE · LOW-POLY
ISLAND, OPEN OCEAN" over a blurred island backdrop, and the start is
one tap plus a friendly name prompt.
Weakness: it is the platform's title, with a "Developer mode" toggle
and a version chip, not one that sets this zone's tone. The name
prompt can stick: on a re-entry, LET'S GO did nothing until a reload.
Evidence: `shots/s-p-title-6s.png`, `s-ip-title.png`,
`s-d-reentry1.png`, `s-d-reentry2.png`.

**U2 Loading screen: 3.**
Strength: it is honest about progress, with START, DOWNLOAD and LOAD
bars, and it takes about 16 s.
Weakness: it is a dark technical panel of module and shader lines on
black. There is nothing of the island to look at.
Evidence: `shots/s-p-load-strip.png`, `s-p-load-1..8.png`.

**U3 HUD minimal: 6.**
Strength: the exploring HUD is a minimap, one quest chip, a coin
count and chat. VITALS shows only in combat, and there is one prompt
slot at the bottom.
Weakness: the chat box sits there all the time, and kill toasts
stack four deep in the middle of the screen. A "PICKED UP" card and
the first-run graphics panel both land in the centre band.
Evidence: `shots/s-d-wreck-approach.png`, `s-d-crab-after.png`,
`s-d-harvest.png`, `s-ip-portrait-play.png`.

**U4 HUD on the phone: ?.**
Strength: at 390×844 the minimap, the chip, the chat and the coin
count all fit without overlap.
Weakness: emulated without touch, it showed "W A S D TO MOVE" and no
thumb controls, even with touch set to always on. The graphics panel
covered the middle on first entry. Touch feel waits for Jake on a
device.
Evidence: `shots/s-ip-portrait-hud.png`, `s-ip-portrait-touch.png`,
`s-p-0014-pier.png`.

**U5 HUD on desktop: 4.**
Strength: it is clean, with nothing busy and the world clear.
Weakness: it is not a full MMO HUD. There is no action bar, no
target frame beyond the nameplate, no buff or party frames, and no
XP bar, because none exist.
Evidence: `shots/s-d-wreck-approach.png`, `s-d-hud-explore.png`.

**U6 Minimap: 7.**
Strength: a round, north-up minimap painted from the terrain, with
paths, enemies as red dots and a compass ring. It reads at a glance.
Weakness: quest targets and places do not show on it; only the chip
gives the bearing. The bag icon sits on its rim.
Evidence: `shots/s-ip-portrait-hud.png`, `s-d-minimap-zoom.png`,
`s-d-wreck-approach.png`.

**U7 World map and zone map: 7.**
Strength: MAP shows the zone in the world grid with the neighbour Sky
Reach, fog-of-war that clears as you walk, "?" POI pins, quest pins
for LOOKOUT, SEA CAVE and WRECK, and a PLACES count.
Weakness: the legend has only POI and YOU, and paths are faint, so
planning a route across the gully is hard.
Evidence: `shots/s-d-map.png`, `s-d-map2x.png`.

**U8 Character and inventory screens: 5.**
Strength: GEAR has a paper-doll outline with slots for the held
weapon, tool, charm and cosmetics, plus Health and a purse. FINDS
tracks sea glass, places, shards and trophy silhouettes.
Weakness: PACK is twelve giant empty tiles at desktop size, and there
are no stats beyond Health. The doll is an outline, not your
character.
Evidence: `shots/s-d-gear.png`, `s-d-finds.png`, `s-d-pack.png`.

**U9 Quest HUD and quest log: 5.**
Strength: the chip always names the goal and the nearest step with a
live distance and arrow ("GLYPH SHARDS 0/3 | SEA CAVE 21 M").
Weakness: there is no quest log tab in the bag, and the chip picks
the nearest objective, not the order you should do them. The
journal text exists in the page but I could not find where to read
it.
Evidence: `shots/s-d-wreck-approach.png`, `s-d-questdrop.png`,
`s-d-map.png`, `src/src/data/questJournal.json`.

**U10 Chat and shop UI: 3.**
Strength: the chat is easy to find, with a mic button, a B badge and
a one-time hint.
Weakness: chat is a permanent text box, not the light icon and badge
the rubric asks for. The shop did not open for me, so buying is not
quick.
Evidence: `shots/s-ip-portrait-play.png`, `s-d-shop.png`.

**U11 Hints once, no dev chrome: 6.**
Strength: hints come once and in context: WASD to move, MMB/Z to
lock, and B to chat.
Weakness: the title shows a "Developer mode" switch and "V0.1.107 ·
RELOAD", and first entry opens a graphics settings panel over play.
On a phone it shows keyboard hints.
Evidence: `shots/s-ip-title.png`, `s-p-title-6s.png`,
`s-ip-portrait-hud.png`.

### P: Polished and detailed, no slop

**P1 No placeholder: 6.**
Strength: no grey blocks or grid floors where I walked. Even the cave
rune plate is styled.
Weakness: the horizon neighbour is a flat grey slab and the campfire
is a flat cone. The hold interior is flat, untextured colour.
Evidence: `shots/s-d-east2.png`, `s-d-cave1.png`, `s-d-hold2.png`.

**P2 No slop: 5.**
Strength: it is one style, and the props sit on the ground.
Weakness: a nameplate shows through a rock, there were stacked
toasts, and the camera half sinks into scenery.
Evidence: `shots/s-d-hud-explore.png`, `s-d-crab-after.png`,
`s-d-sailor-grid.png`.

**P3 Every seen m² polished: 4.**
Strength: the authored sites hold up when you turn around: the pier,
the hut and the cove.
Weakness: the rock interiors render black and purple, the gully floor
is bare, and fence pens off the path are unfinished corners.
Evidence: `shots/s-p-path2.png`, `s-p-path3.png`,
`s-d-leg6.png`, `s-d-gully1.png`.

**P4 Physics works: 4.**
Strength: the barrel by the cave is a pushable body, and I collided
with props.
Weakness: the camera passes through rocks and hull, I could stand
inside the fire, and I snagged often. I fell into a gully I could not
see as a drop.
Evidence: `shots/s-d-barrel-push1.png`, `s-d-hold2.png`,
`s-d-gully1.png`, `playlog.txt`.

**P5 Stability: 2.**
Strength: once in, staging ran for 27 minutes with no crash of the
game itself, and progress flags held within a session.
Weakness: at the pinned SHA the zone does not load in its own
`wildshard dev` (a fatal 404 on the packs book), and even stubbed,
the player cannot move. On staging there was a RECONNECTING banner,
the tab once dropped to about:blank, and the name prompt stuck on
re-entry.
Evidence: `dev.log`, `shots/p-title-4s.png`, `p-walk3.png`,
`s-d-hud-explore.png`, `s-d-whathappened.png`, `s-d-reentry2.png`.

**P6 Frame rate: ?.**
Strength: play felt steady in headless Chrome under shared load.
Weakness: I took no reliable measure, and the machine was shared.
Evidence: none measured.

**P7 Sanity check of done: 2.**
Strength: the quest chain is fully authored to the finale, and the
server holds the flags.
Weakness: there is no proof tape and no walk proof in the repo, and
the dev loop is broken at the pinned SHA. I could not run start to
boss. Death and restart and the "zone complete" moment are untested.
Evidence: `dev.log`, `walks/probe.walk.mjs` (hung), the repo has no
`src/proof.json`.

## W9 timings

Times are minutes and seconds since entry on staging (game clock t,
entry at t≈11).

| Time  | What happened                              | Kind        |
|------:|--------------------------------------------|-------------|
|  0:00 | Pier, chip "WHO LIT THE FIRE?", gulls      | notice      |
|  0:45 | Crab on the sand by the rope fence         | notice      |
|  1:30 | Crab ambush in the bushes, 50 HP lost      | interaction |
|  2:30 | Second crab, VITALS panel appears          | interaction |
|  3:00 | Open the bag: map, gear, finds, pack       | interaction |
|  3:30 | Lost in rock and fence pens (snag)         | dead walk   |
|  4:45 | Find the stairs between rope fences        | notice      |
|  5:00 | Sea glass 1/15 on the stairs               | interaction |
|  7:00 | Hut plateau, Wendell, new quest            | set piece?  |
|  9:10 | Chest: flint and steel, 2 doubloons        | interaction |
|  9:45 | Sea glass on the plateau                   | interaction |
| 12:40 | Rope bridge seen, fall into gully          | dead walk   |
| 13:35 | East path, sea glass 6                     | interaction |
| 13:50 | Cove reveal, "DISCOVERED · WRECK COVE"     | notice      |
| 14:15 | Tide-pool fight, 4 crabs, harvest          | interaction |

Notices came about every 30 to 60 s near sites and stopped in the
snags. Interactions came about every 1 to 2 minutes around the hut,
with 3 to 4 minute gaps elsewhere. The only candidate set piece in 15
minutes is the Wendell talk, and it is a text box. The hold sailor
and the cave puzzle came at 15 to 16 minutes, just past the window.

## Top five strengths

1. A real, coherent faceted toon style with Wind Waker charm: the
   pier, the hut and the wreck cove are good-looking places (G1, G2,
   W12).
2. Three authored, multi-step puzzles plus sea glass, a dive chest, a
   zipline and a rope bridge: non-combat content is the zone's spine
   (W7, W8).
3. A main quest with a story: an NPC whose lines track your progress,
   three shards, an altar, a 3-phase boss and a golden-hour finale
   (W3, W5 data, W12).
4. A clean, quiet HUD: a minimap, one smart chip, vitals only in
   combat, and a world map with fog and pins (U3, U6, U7, U9).
5. Broad audio coverage: calm and tension music, an ambience bed and
   per-enemy SFX (M10).

## Top ten gaps, by gain to W and M

1. **Camera (M9, W10, P3, P4):** go third person per D35 and stop the
   camera clipping into rocks and hull. This fixes the black frames,
   the snag feel and lets the character and gear show (A1).
2. **Progression (M2, M6):** add levels from kills, with bands and
   con colours, so fights have a reason and the loop has a step up.
3. **Traversal and wayfinding (W1, W10):** funnel the beach onto the
   stairs, fence off or fill the rock pens, and mark the gully drop.
   I lost about 3 to 4 of my first 15 minutes here.
4. **Side quests (W3):** two or three short, reasoned side lines
   around the hut, the wreck and the reef.
5. **Combat feel (M7, A3, G6):** hit flash and spark, hit-stop, death
   effects, an off-screen warning and slower regen.
6. **Combat activities (W6):** a crab-swarm wave at the tide pools, a
   night sailor hunt, a contract board at the hut (M3).
7. **Economy pace (M5, M6):** coins worth earning, a working shop,
   and a first upgrade reachable inside 15 minutes.
8. **Happenings (W11, M1):** a timed event at night or golden hour
   seen from afar, and Wendell and Maren on routines.
9. **Elites (W4, W5):** make the big crab and the hold sailor real
   named elites that gate places.
10. **Chat and quest log (U10, U9, M4):** shrink chat to an icon and
    badge, and add a quest log with steps in order.

## Fix first

- **P5 (2):** the zone fatals in `wildshard dev` at the pinned SHA
  (packs book 404), and even with the book stubbed the player cannot
  move. On staging: a reconnect banner, a stuck name prompt on
  re-entry, and one tab drop.
- **P7 (2):** there is no proof tape or walk proof, and no start to
  boss run is possible in the zone's own loop.
- **Broken mechanic:** "E TRADE WITH MAREN" showed, but the shop did
  not open.
- **Broken mechanic:** the chest's two doubloons did not show on the
  coin counter (it stayed 0 until kills).
- **Broken mechanic:** the camera clips into rocks and the hull
  (black, brown and green full screens).
- **D35 breach:** first-person melee.

## Verdict

Driftwood is the best-looking and most hand-made of the island
ideas: a real toon style, a castaway with something to say, three
honest puzzles and a finale with a strong image. But it is not yet a
fun MMO zone at the bar. In its own dev loop at the pinned commit it
does not load at all, and the staging build I played instead is a
first-person, single-player adventure. It has no levels, no side
quests, no combat activities, and a shop I could not open. The way
across the island fights you, with rock pens, a hidden gully and a
camera that dives into scenery. Fix the load, go third person,
smooth the paths and add a progression loop, and the charm that is
already here would carry it.

```json
{"zone": "Driftwood", "side": "wildshard", "sha": "95c2db713c2f0dd294ad6916cd4882019579c5b1", "author": "opus", "scores": {"G1": 7, "G2": 7, "G3": 6, "G4": 6, "G5": 5, "G6": 4, "W1": 5, "W2": 6, "W3": 4, "W4": 5, "W5": null, "W6": 2, "W7": 7, "W8": 7, "W9": 5, "W10": 3, "W11": 3, "W12": 7, "M1": 3, "M2": 0, "M3": 4, "M4": 4, "M5": 5, "M6": 4, "M7": 4, "M8": 5, "M9": 2, "M10": 6, "M11": 5, "M12": null, "A1": 4, "A2": null, "A3": 4, "A4": 6, "A5": null, "A6": 7, "A7": null, "A8": null, "U1": 6, "U2": 3, "U3": 6, "U4": null, "U5": 4, "U6": 7, "U7": 7, "U8": 5, "U9": 5, "U10": 3, "U11": 6, "P1": 6, "P2": 5, "P3": 4, "P4": 4, "P5": 2, "P6": null, "P7": 2}}
```
