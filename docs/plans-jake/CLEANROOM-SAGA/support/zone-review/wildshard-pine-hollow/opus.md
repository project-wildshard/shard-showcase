# Pine Hollow (Wildshard): zone review, opus

> Written by: Claude (opus reviewer, blind)

| Field   | Value                                                   |
|---------|---------------------------------------------------------|
| Zone    | Pine Hollow                                             |
| Side    | wildshard                                               |
| Repo    | `~/projects/games/wildshard/shard-pine-hollow`          |
| SHA     | `3aa1ff2a0d445d685dc6a5ac40704e70ff1b3969` (origin/main) |
| Author  | opus                                                    |
| Date    | 2026-12-01                                              |
| Played  | staging.wildshard.io v0.1.111, Pine Hollow 0.0.18 r19   |

**Repo state.** `git fetch origin`; origin/main is `3aa1ff2`. The
local checkout sat at `ce71b8d`, three commits behind (repo-kit syncs
and a docs move only), with `public/` untracked. I reviewed
`origin/main` through `git archive` into
`tmp/zone-review/pine-hollow-wildshard-opus/src`, with `node_modules`
linked to the repo's own.

**Launch.** `wildshard dev src 5310` (sdk 0.9.1, engine 0.1.102)
downloads the 440 MB dev client, builds and serves on port 5310. The
page never plays:

1. It stalls at "Home region · native terrain", then DOWNLOAD FAILED:
   `/assets/pine-hollow/tex/rock_ground/diffuse.jpg` HTTP 404 twice.
   The committed folder holds only `diffuse_1k.jpg` and
   `nor_gl_1k.jpg`, while `src/manifest.json` and `bootFiles.ts` ask
   for the plain names (`shots/03-download-failed-portrait.png`).
2. With those two files copied in the scratch copy only, it loads
   further and stops on a fatal "Pine Hollow could not load · Packs
   book unavailable (404)" (`shots/40-local-stuck.png`).

Scored under P5, and I played **staging** instead: zone select, Pine
Hollow, engine v0.1.111. `published.json` puts 0.0.18 r19 on staging
from commit `23d4329`. Between `23d4329` and `3aa1ff2`, the only
change under `src/` outside scripts and tests is
`src/blender/targets.json` (Blender targets, no shipped content), so
staging carries this SHA's content. Staging runs a newer engine
(0.1.111) than the repo pins (0.1.102).

**How it was played.** The agent-browser session
`zr-pine-hollow-wildshard-opus`, headless Chromium, muted. Phone
portrait 402×874 for the first 15 minutes, phone landscape 874×402,
desktop 1440×900. Keys and mouse went in as page events from a small
helper (`helpers.js` in scratch) that also steers toward a point.
Headless pointer lock drops at random and each drop opens the pause
menu, so I pinned it as held. I ran three sessions with one fresh
player each ("Reviewer", "Opusreview"), about 45 minutes of game
clock in all. Each beat is in `playlog.md`, and every capture cited
below is in `tmp/zone-review/pine-hollow-wildshard-opus/shots/`.

**What could not be played.** The main quest never starts on staging
(W3, P5), so the lantern beats, the zipline, the stag and the dawn
payoff were out of reach. I tried the shard's own debug jump
(`__pineQuest.jump('pond')`) and the debug night: the server reverted
both within a second. I stood in the King's ring for about nine real
minutes waiting for night; the sky stayed day (the page's own clock
read 21:00), and neither the King nor the stag came. **The boss was
not seen.**

## Scores

### G: Graphics

| Id  | Score | Criterion                      |
|-----|------:|--------------------------------|
| G1  |     5 | Look and feel                  |
| G2  |     5 | Detail of the zone             |
| G3  |     6 | Light and image                |
| G4  |     5 | Composition                    |
| G5  |     6 | Biomes look distinct           |
| G6  |     4 | Effects                        |

**G1 · Look and feel · 5.**

- Strength: At its best it is a believable boreal forest: log cabins with mossy roofs, chimney smoke, dawn haze down the south road, old-growth trunks round the King's clearing. The PBR elk and the miller are on style for "photoreal".
- Weakness: No wow from the first frame: the spawn is a flat road between thin pines. Up close it drops to card-like tree crowns, sparse tiled grass clumps, low-res cliffs and flat white water sheets. It reads as a competent asset forest, not a style nailed.
- Evidence: `13-spawn-portrait.png`, `16c-ranger-cabin.png`, `82-clearing.png`, `77-lookout.png`, `57-leg-c.png`

**G2 · Detail of the zone · 5.**

- Strength: The built places are dense: Hale's cabin with fire, pot and firewood; the mill hamlet with barrels, a stone chimney, porch rails and a lit lantern; Mott's counter with a shutter and crates.
- Weakness: Between the places the ground is one dirt texture under evenly spaced grass clumps. The dam's sluice is a plain grey box, and the cliffs blur into pixel blocks at arm's length.
- Evidence: `69-mill.png`, `71-brandt.png`, `64-trader.png`, `61-died2.png`, `77-lookout.png`

**G3 · Light and image · 6.**

- Strength: A real day-night cycle (12 min) with golden dusk, a starry night, low dawn fog, sun haze and soft shadows that sit cabins and animals on the ground.
- Weakness: The bloom and haze wash out the dam and pond in daylight, and the interior of a cabin is near black. At night the sky goes deep blue while the ground stays lit flat.
- Evidence: `51-desktop.png`, `47-pitch.png`, `59-reenter-desktop.png`, `74-interior.png`

**G4 · Composition · 5.**

- Strength: The road north frames the crossroads, the cabin and the lookout tower; the clearing is framed by giant trunks and standing stones; the pond view has the waterfall as a focal point.
- Weakness: From the zone's edges you see the world grid: a glowing boundary and a neighbouring grey plot on the map. Close to the ridge the cliff is a smeared texture, and the lookout landing reads as a bare white frame.
- Evidence: `52-aim-herd.png`, `76-pond-water.png`, `81-landscape.png`, `79-map-desktop.png`

**G5 · Biomes look distinct · 6.**

- Strength: The places read apart: open pine meadow and road, the old-growth clearing with huge red trunks, the pond and waterfall under a grey cliff, the rocky ridge, the hamlet glade.
- Weakness: The meadows, the hamlet and the road share the same yellow dirt and grass, so most of the walk looks alike. The bear cave and the islet were not reached.
- Evidence: `82-clearing.png`, `76-pond-water.png`, `68-hamlet-b.png`, `78-ridge.png`

**G6 · Effects · 4.**

- Strength: There is feedback: red directional damage arcs for attackers off screen, a red hit marker, "MISS" and damage numbers, blood decals on the ground, chimney smoke, fireflies by the pond.
- Weakness: The hit effects are flat red marks with no impact burst. The waterfall is a white smear and the pond water is a flat white plane. Rain is in the data but never fell in about 45 minutes of play.
- Evidence: `45-shoot-bull.png`, `46-elk-board.png`, `76-pond-water.png`

### W: Good zone, good content, good world

| Id  | Score | Criterion                      |
|-----|------:|--------------------------------|
| W1  |     4 | First five minutes             |
| W2  |     6 | Zone depth                     |
| W3  |     2 | Zone quests                    |
| W4  |     5 | Zone enemies                   |
| W5  |     3 | Special bosses                 |
| W6  |     5 | Combat activities              |
| W7  |     5 | Non-combat activities          |
| W8  |     5 | Exploring pays                 |
| W9  |     4 | Density and flow               |
| W10 |     5 | Built well                     |
| W11 |     5 | Happenings                     |
| W12 |     4 | Pillars, signature, charm      |

**W1 · First five minutes · 4.**

- Strength: You spawn at dawn on the south road with one chip, "Find the ranger · 197 m", and an arrow; the road leads straight to Hale, whose opening ("Easy. You are not one of them.") is a real hook.
- Weakness: Talking to Hale pops "NEW QUEST" but the chip stays "Find the ranger" and talking again restarts his intro. An elite bull elk and its herd wander onto his porch and kill a new player there.
- Evidence: `13-spawn-portrait.png`, `20-hale-dialogue.png`, `22b-after-esc.png`, `42c-behind.png`

**W2 · Zone depth · 6.**

- Strength: A lot of zone: south gate, crossroads, ranger's cabin, beaver dam, pond and waterfall, fire lookout and zipline, mill hamlet, hunting lodge, King's clearing, bear cave. Four game species with rare coats, four elites, night thralls and a boss. The journal counts 11 beasts, 5 elites, 18 places and 7 trophies.
- Weakness: There are no level bands to spread it over, and much of it sits behind a quest that will not start. Between the named places the forest is filler walk.
- Evidence: `26-bag-board.png`, `79-map-desktop.png`, `24-journal-board.png`

**W3 · Zone quests · 2.**

- Strength: On paper it is strong: *The Warden's Hollow* is seven beats (dam puzzle, lookout flint, zipline, den, ghost stag, Antler King, dawn), with written reasons and a bow as the reward. The miller's night errand and Mott's swaps sit beside it.
- Weakness: On staging it is broken. Hale's `talked:ranger` flag shows for one read and is gone; the chip never moves; Brandt's `errand:asked` is lost the same way, so no quest can be done.
- Evidence: `30c-after.png`, `31b.png`, `71-brandt.png`, `playlog.md`

**W4 · Zone enemies · 5.**

- Strength: The species are distinct by silhouette (red deer, white deer, hinds, bull elk, royal bull, sow, boar, bear), with rare coats and named elites with titles ("Seven by Seven", "Terror of the Hollow").
- Weakness: The elites are not soft gates: the Imperial Bull roams the hub at the ranger's cabin. Herds of bulls gang up two and three at a time, and nothing is banded by level.
- Evidence: `15-road-b.png`, `17-talk-ranger.png`, `45-shoot-bull.png`, `54a.png`

**W5 · Special bosses · 3.**

- Strength: The Antler King is designed as a real set piece: three phases (The Warden, Lanterns Fall, The Last Light), sweeps and stomps with tells, root rings, summoned thralls and a fog wall round the ring. The named elites get full boss bars with titles.
- Weakness: The King was not reachable: night never came while I waited in the ring, and the quest that leads to him never starts. The one elite fought, the Imperial Bull, was fought by accident at the ranger's porch, three times.
- Evidence: `data/bossEncounter.json`, `generators/kingFight.ts` (repo), `84-ring-wait-end.png`, `42c-behind.png`

**W6 · Combat activities · 5.**

- Strength: The lodge's contract board is a good activity: three notices (venison, a rare coat, cull the moss-grown), each with checkboxes, a reward line, a claimed/streak/best count and "tear down ends your run". Add the miller's millrace clearing at night and the elite hunts.
- Weakness: I found the board only through the shard's debug `openBoard()`, never on foot. No contract could be filled, and the night errand died with the quest bug.
- Evidence: `72-board.png`, `71-brandt.png`

**W7 · Non-combat activities · 5.**

- Strength: The hoverboard (H) is a quick, fun traversal toy. A fire lookout, a zipline, a canoe, 30 amber resin drops, 8 carved tokens and a hunter's journal of sketches all exist. Cabin doors open.
- Weakness: The walk up to the lookout dead-ended at a cliff face. The zipline and dam puzzle sit behind the quest, and no find was picked up in play.
- Evidence: `63-board.png`, `77-lookout.png`, `74-interior.png`

**W8 · Exploring pays · 5.**

- Strength: The map hints at its secrets: "?" pins all over the zone, a journal of places (2/18) and a trophy wall that fills as you hunt. The data has a hidden log ("smells of rain and old resin").
- Weakness: None was found by walking past; the "?" pins give no clue about what or how. Unplayed, so capped.
- Evidence: `79-map-desktop.png`, `25-map-portrait.png`, `24-journal-board.png`

**W9 · Density and flow · 4.**

- Strength: Notices come at a good rate in the first three minutes: two journal pages, an elite bar, a sow, another player, then a new place every one to two minutes of travel.
- Weakness: No set piece in 15 minutes, because the quest's beats will not fire. Elite boss bars and herd fights repeat at the hub until they are noise.
- Evidence: W9 table below

**W10 · Built well · 5.**

- Strength: Roads read and lead to places: the south road to the crossroads, the cabin, the hamlet and the pond, with the minimap trail matching.
- Weakness: The steering walk snagged on the mill cabin's corner and on the ridge cliff. A server correction snapped me back 88 m to the cabin. The way up to the lookout is not clear from the pond side.
- Evidence: `70-miller.png`, `77-lookout.png`, `playlog.md` (session 3, t 30–38)

**W11 · Happenings · 5.**

- Strength: The world turns: a 12 min day and night with night-only thralls, the King and the stag at night only, and the miller's race to clear after dark. Contracts carry a streak that tearing one down breaks.
- Weakness: No signal was seen from afar (the lanterns stay dark with the quest stuck), and no timed event fired in play.
- Evidence: `47-pitch.png`, `51-desktop.png`, `72-board.png`

**W12 · Pillars, signature, charm · 4.**

- Strength: The pillars are clear and its own: three dark lanterns, a fog out of the old-growth, a pale stag that leads you at night, an Antler King in a ring of stones, dawn as the payoff.
- Weakness: Not one of the signature beats can be reached on staging. What a player meets is a forest with a trader and bull elk on the porch.
- Evidence: `wardensHollow.ts` (repo), `82-clearing.png`

### M: Good and fun MMO

| Id  | Score | Criterion                      |
|-----|------:|--------------------------------|
| M1  |     5 | Feels alive like an MMO        |
| M2  |     1 | Levels, bands, con colours     |
| M3  |     5 | A hub                          |
| M4  |     3 | Quests, chat, shops as systems |
| M5  |     4 | Loot and economy               |
| M6  |     3 | Core loop                      |
| M7  |     3 | Combat is fun                  |
| M8  |     5 | Movement and mounts            |
| M9  |     3 | Camera controls                |
| M10 |     7 | Audio (coverage)               |
| M11 |     6 | World systems and return       |
| M12 |     3 | Verdict: another zone?         |

**M1 · Feels alive like an MMO · 5.**

- Strength: Other players appear (a Guest at the cabin), with a chat box and voice. Herds graze and move, elites roam with big name bars, chimneys smoke, and the ravens, owl and woodpecker have calls.
- Weakness: The three NPCs stand still at their posts with no routines, and no event ran without me.
- Evidence: `16c-ranger-cabin.png`, `52-aim-herd.png`

**M2 · Levels, bands, con colours · 1.**

- Strength: Creature nameplates and elite tiers with titles exist.
- Weakness: There are no levels at all: no XP, no bands, no con colours, no "!" givers. Pine Hollow progresses by weapons and finishes only.
- Evidence: `45-shoot-bull.png`, `54a.png`, `26-bag-board.png`

**M3 · A hub · 5.**

- Strength: A hub of sorts: Hale at his cabin, and the mill hamlet with Brandt (errand), Mott (swaps) and the hunting lodge's contract board. Each one talks, with a written voice.
- Weakness: The hub is unsafe (the elite herd is on the cabin porch), the board is hard to find, and the givers have no markers over their heads.
- Evidence: `71-brandt.png`, `65-mott.png`, `72-board.png`, `42c-behind.png`

**M4 · Quests, chat, shops as systems · 3.**

- Strength: Talking works (paged lines, an E prompt, the speaker's name). The trade panel opens, the chip tracks a distance and arrow, and the map has an objective drop-down.
- Weakness: Accept fails (the flags do not stick), so tracking and turning in never happen. The shop shows "NEED MORE" or "FULL" with no prices and no sell.
- Evidence: `30c-after.png`, `66-trade.png`, `66b-trade-item.png`

**M5 · Loot and economy · 4.**

- Strength: A barter economy fits the place: hides, horn, amber resin and lodge ribbons swap for bolts, pitch bolts, broadheads, cartridges and finishes, and contracts pay ribbons with skins at three claims.
- Weakness: In 45 minutes I made no kill, so I saw no drop. The counter never says what an item costs, and the cartridges and rifle finish wear an assault-rifle icon.
- Evidence: `66-trade.png`, `72-board.png`

**M6 · Core loop · 3.**

- Strength: The loop is designed: hunt for the lodge, claim, earn ribbons and swaps, unlock the lever rifle and the Warden's Longbow.
- Weakness: In play the loop never closed: no kill landed for a reward. With the quest stuck and no levels, nothing got stronger, and a 15 min session ended with no payoff.
- Evidence: `46-elk-board.png`, `62-bull-*.png`, W9 table

**M7 · Combat is fun · 3.**

- Strength: Good parts: a crossbow that must be spanned (R), lock-on, damage numbers, "MISS", and red arcs that point at attackers off screen.
- Weakness: Not fair: two or three bull elk and an elite at once, charges with no wind-up, and no kill landed in about 25 bolts over three fights. The death came from behind at the quest giver's door.
- Evidence: `46-elk-board.png`, `43b.png`, `62-bull-*.png`, `42c-behind.png`

**M8 · Movement and mounts · 5.**

- Strength: Walking and sprinting are brisk (about 7 m/s). The hoverboard on H is quick and smooth over the grass, and doors open with E.
- Weakness: No animal mount. The walk caught on wall corners and the cliff, and one server correction rubber-banded the player 88 m.
- Evidence: `63-board.png`, `playlog.md`

**M9 · Camera controls · 3.**

- Strength: First person with a crossbow reads well for aiming, and lock-on (Z / middle mouse) with Follow, Gentle or Off is in Controls.
- Weakness: It is first person all the time, never third person, so D35's swap to first person on a drawn ranged weapon is not there. Right-click "Heavy / Aim" as a toggle was not proven.
- Evidence: `28-controls.png`, `37-shot1.png`, `51-desktop.png`

**M10 · Audio (coverage) · 7.**

- Strength: Coverage is broad: 14 zoned ambience beds (hollow, forest, old-growth, pond, creek, waterfall, ridge, cave, mill, cabin interior, dawn, night, night fog, rain on canopy and open). Calm and tension music for day and night, boss stems, stings for dawn, death and pickups, NPC barks, creature calls, King roars and stomps, and lever, longbow and zipline sounds.
- Weakness: Not heard: the sound itself is Jake's to judge.
- Evidence: `src/static/assets/pine-hollow/sfx/sfx.json`, `music/pine-hollow-piano/`

**M11 · World systems and return · 6.**

- Strength: Day and night on a 12 min cycle was seen, with weather (rain) in the data. Reasons to return: the contract streak, 30 resin, 8 tokens, 19 feats, a 7-trophy wall, the journal and skins.
- Weakness: Rain never fell in play, and the return reasons were not played.
- Evidence: `51-desktop.png`, `24-journal-board.png`, `72-board.png`

**M12 · Verdict: another zone? · 3.**

- Strength: The forest, the miller and the contract board make you want it to work.
- Weakness: As it stands on staging (no quest, no kills landing, elites on the porch), I would not queue another zone on the strength of this one.
- Evidence: whole play log

### A: Well animated, well detailed

| Id  | Score | Criterion                      |
|-----|------:|--------------------------------|
| A1  |     4 | Main character model           |
| A2  |     ? | Main character motion          |
| A3  |     4 | Combat animations              |
| A4  |     6 | Enemy models                   |
| A5  |     4 | Enemy animations               |
| A6  |     7 | NPC models                     |
| A7  |     5 | NPC animations                 |
| A8  |     5 | Mounts and creatures           |

**A1 · Main character model · 4.**

- Strength: The crossbow has a wood stock, steel prod and cord; the hands wear gloves.
- Weakness: It is first person only, and the crossbow is low-poly with flat-shaded parts. The Gear screen shows a wireframe mannequin, not your hunter, so no gear shows on a body.
- Evidence: `37-shot1.png`, `26-bag-board.png`

**A2 · Main character motion · ?.**

- Weakness: No body is ever seen (first person only), so starts, stops and feet on slopes cannot be judged.

**A3 · Combat animations · 4.**

- Strength: The crossbow tilts and spans on reload (SPANNING, then LOADED), with red hit markers and damage numbers.
- Weakness: No visible kick or hit-stop, and no hit reaction on the elk was caught. No death was seen.
- Evidence: `46-elk-board.png`, `45-shoot-bull.png`

**A4 · Enemy models · 6.**

- Strength: The elk are the best things in the zone: coat texture, a rack of antlers, a pale rump; the royal bull and the bull read apart, and the deer and boar have distinct silhouettes.
- Weakness: Old Ironhide read as a dark blob at range, and at a metre the elk coat shows low-res smearing.
- Evidence: `54a.png`, `59-reenter-desktop.png`, `17-talk-ranger.png`

**A5 · Enemy animations · 4.**

- Strength: Elk graze, walk and close in at a trot; herds move together.
- Weakness: Their charges come with no wind-up I could see (the shard's README lists "untelegraphed charges"). No hit flinch and no death was seen.
- Evidence: `44-turn-right.png`, `61-died2.png`, `src/README.md`

**A6 · NPC models · 7.**

- Strength: Brandt is well made and recognisable: flat cap, grey beard, rolled sleeves, braces and an apron. Hale sits at his fire, and Mott stands in his window.
- Weakness: Hale and Mott were seen only small or in shadow.
- Evidence: `71-brandt.png`, `64-trader.png`

**A7 · NPC animations · 5.**

- Strength: Brandt gestures with an open hand while he talks, and the NPCs idle.
- Weakness: No routines: all three stand at one spot all day and night.
- Evidence: `71-brandt.png`

**A8 · Mounts and creatures · 5.**

- Strength: The wild animals move in herds, and ravens, the owl, woodpeckers and hares are in the shard.
- Weakness: The hoverboard is not seen in first person. The small life was heard about in code more than seen.
- Evidence: `63-board.png`, `52-aim-herd.png`

### U: UI and HUD well designed

| Id  | Score | Criterion                      |
|-----|------:|--------------------------------|
| U1  |     4 | Title screen                   |
| U2  |     5 | Loading screen                 |
| U3  |     6 | HUD minimal                    |
| U4  |     ? | HUD on the phone               |
| U5  |     5 | HUD on desktop                 |
| U6  |     6 | Minimap                        |
| U7  |     6 | World and zone map             |
| U8  |     5 | Character and inventory        |
| U9  |     3 | Quest HUD and log              |
| U10 |     4 | Chat and shop UI               |
| U11 |     5 | Hints once, no dev chrome      |

**U1 · Title screen · 4.**

- Strength: The zone select shows a good Pine Hollow card (a mossy cabin at dusk, chimney smoke), and ENTER ZONE says what it loads.
- Weakness: The card's title reads **NALATI GRASSLANDS · ALPINE STEPPE** over Pine Hollow's art and "Loads Pine Hollow". The title screen itself is Wildshard's, not the zone's.
- Evidence: `11b-zone-select-portrait.png`, `10-staging-title-portrait.png`

**U2 · Loading screen · 5.**

- Strength: A detailed loading screen: the zone's name, a clock, tier, time left, and START, DOWNLOAD and LOAD rows with MB and step names, done in about 15 s on staging.
- Weakness: It is technical detail, not the zone: no art, no tip, no lore.
- Evidence: `12-load-2.png`, `12-load-3.png`

**U3 · HUD minimal · 6.**

- Strength: Mostly minimal: HP appears only after a hit, one quest chip sits under the minimap, journal toasts share one slot under it, and the weapon card is quiet.
- Weakness: Any elite nearby pins a full-width boss bar at the top that stays for minutes. The "Say something" chat box is always on, and the B hint returns each session.
- Evidence: `13-spawn-portrait.png`, `15-road-a.png`, `43b.png`

**U4 · HUD on the phone · ?.**

- Strength: Layout in emulation: portrait keeps the minimap and chip top right and chat bottom left, with the middle clear.
- Weakness: Landscape lets the weapon card take about a quarter of the height at the right. No touch controls showed in emulation.
- Evidence: `13-spawn-portrait.png`, `81-landscape.png`

**U5 · HUD on desktop · 5.**

- Strength: A clean desktop HUD: minimap and chip top right, vitals bottom left, weapon card bottom right, chat bottom left, elite bar top centre.
- Weakness: It is thin for a full MMO HUD (GW2, Black Desert): no action bar, no target frame, no XP, no buffs, no party.
- Evidence: `51-desktop.png`, `52-aim-herd.png`

**U6 · Minimap · 6.**

- Strength: A round minimap with north, roads, POI dots, skull icons for elites nearby and a quest arrow on its rim. Readable.
- Weakness: Small on phone, and the skull icons do not say which elite or how strong.
- Evidence: `43b.png`, `51-desktop.png`

**U7 · World and zone map · 6.**

- Strength: The zone map has named places, "?" pins for the unfound, a "you" arrow, zoom steps and a legend, plus an objective drop-down with a hint. It sits in the world grid with its neighbours.
- Weakness: The neighbouring plots are grey placeholder blocks. The "?" pins do not say what they are, and there are no paths of quest markers on it.
- Evidence: `79-map-desktop.png`, `25-map-portrait.png`

**U8 · Character and inventory · 5.**

- Strength: The Bag has four clear tabs (Map, Gear, Finds, Pack). Gear shows the crossbow (bolts 30/30, held) and the hoverboard; Finds is a good hunter's journal with counts; Pack has 7 slots.
- Weakness: No character screen, no stats. Gear is a wireframe mannequin, and the hoverboard wears the crossbow icon.
- Evidence: `26-bag-board.png`, `24-journal-board.png`

**U9 · Quest HUD and log · 3.**

- Strength: The chip gives the step, a distance and an arrow; the map drop-down gives the objective and a hint ("Up the south road to the crossroads, then east").
- Weakness: After meeting Hale the next step is never clear: the chip still says "Find the ranger". There is no quest log as such; J opens the bestiary.
- Evidence: `22b-after-esc.png`, `25b-map-quests.png`, `24-key-j.png`

**U10 · Chat and shop UI · 4.**

- Strength: Mott's counter is a tidy themed grid with icons, and the selected swap shows on a big button.
- Weakness: Chat is a permanent text field, not an icon and a badge. The shop never shows a price, only "NEED MORE" or "FULL", and has no sell side.
- Evidence: `66-trade.png`, `13-spawn-portrait.png`

**U11 · Hints once, no dev chrome · 5.**

- Strength: Hints come with a close ×, and key help is on F1.
- Weakness: Dev chrome is in players' view: a "Developer mode" switch on the title, "V0.1.111 · RELOAD" over the pause menu, and tier and attempt lines on the loader. The voice hint shows every session.
- Evidence: `10-staging-title-portrait.png`, `73-to-pond-a.png`, `12-load-2.png`

### P: Polished and detailed, no slop

| Id  | Score | Criterion                      |
|-----|------:|--------------------------------|
| P1  |     3 | No placeholder                 |
| P2  |     4 | No slop                        |
| P3  |     4 | Every seen m², 360° orbit      |
| P4  |     4 | Physics works                  |
| P5  |     2 | Stability                      |
| P6  |     ? | Frame rate at phone size       |
| P7  |     3 | Sanity check of done           |

**P1 · No placeholder · 3.**

- Strength: The cabins, the hamlet, the NPCs and the elk are finished assets.
- Weakness: Stand-ins show: the beaver dam's sluice is a grey box with flat stripes, the lookout landing is a bare white frame, and the dam's water is flat white sheets. The ammunition icons are a modern assault rifle in a boreal crossbow zone.
- Evidence: `61-died2.png`, `57-leg-c.png`, `52-aim-herd.png`, `66-trade.png`

**P2 · No slop · 4.**

- Strength: The core forest, the cabins and the people share one photoreal look.
- Weakness: The dam box, the white frames and the flat water break it. The cliffs and some tree crowns are lower fidelity than the elk beside them, so the style drifts by asset.
- Evidence: `61-died2.png`, `77-lookout.png`, `59-reenter-desktop.png`

**P3 · Every seen m², 360° orbit · 4.**

- Strength: The cabins hold up from all sides in the 360° sweep at Hale's fire.
- Weakness: Up close the cliffs are pixel blocks, cabin interiors are black with clipping logs, and the dam and pond water are flat planes.
- Evidence: `18-sweep-board.png`, `77-lookout.png`, `74-interior.png`

**P4 · Physics works · 4.**

- Strength: Doors swing, the player stands on slopes, and the herd stays on the ground.
- Weakness: The steering walk snagged on the mill cabin's corner and the ridge cliff. A server correction yanked the player 88 m back, and the elk walk through the player at the porch.
- Evidence: `70-miller.png`, `59-reenter-desktop.png`, `playlog.md`

**P5 · Stability · 2.**

- Strength: Staging loads in about 15 s and ran for 45 minutes with no page error in the console.
- Weakness: Local `wildshard dev` at this SHA does not play: a missing texture (404), then a fatal "Packs book unavailable (404)". On staging the quest flags from talk never persist, which soft-locks the main quest and the miller's errand.
- Evidence: `03-download-failed-portrait.png`, `40-local-stuck.png`, `30c-after.png`

**P6 · Frame rate at phone size · ?.**

- Strength: Headless at 402×874 on the desktop tier under shared load: 60 fps over 4 s, worst frame 17 ms. 165 draw calls, 3.58 M triangles, 672 MB JS heap.
- Weakness: 3.6 M triangles is heavy for a phone, and the phone tier and a real iPhone were not measured.
- Evidence: `playlog.md` (perf line)

**P7 · Sanity check of done · 3.**

- Strength: Death and restart work: "Trampled by an Imperial Bull", RESPAWN NOW, back on your feet with full HP and bolts. The shard ships a dawn sting and a "zone complete" caption.
- Weakness: The fresh run to the boss fails at its first step (the quest will not start), so no "zone complete" was seen. The respawn says "at the south gate" but puts you where you fell, next to the bull that killed you.
- Evidence: `42c-behind.png`, `30c-after.png`, `playlog.md`

## Category scores

| Category                         | Score | ? |
|----------------------------------|------:|--:|
| G  Graphics                      |  5.17 | 0 |
| W  Good zone, content, world     |  4.42 | 0 |
| M  Good and fun MMO              |  4.00 | 0 |
| A  Well animated, well detailed  |  5.00 | 1 |
| U  UI and HUD                    |  4.90 | 1 |
| P  Polished, no slop             |  3.33 | 1 |
| **Overall**                      | **4.47** | 3 |

## W9 timings

Game clock (seconds) from the first step on the road in session 1
(portrait), then the desktop session 4. Tool pauses are left out.

| Clock    | What                                         | Kind        |
|----------|----------------------------------------------|-------------|
| 0        | South road at dawn; chip "Find the ranger"   | notice      |
| +10      | Journal pages: White Deer, Red Deer          | notice      |
| +10      | Old Ironhide's elite bar (an elite nearby)   | notice      |
| +27      | A sow on the road                            | notice      |
| +39      | Hit from out of view near the cabin          | event       |
| +52      | Another player at the cabin                  | notice      |
| +59      | New place: Ranger's Cabin; Hale at his fire  | notice      |
| +89      | Talk to Hale; "NEW QUEST" toast              | interaction |
| +2 min   | Quest does not start; elk herd at the porch  | fight       |
| +3–4 min | Imperial Bull fight, death, respawn          | fight       |
| +5 min   | New place: Beaver Dam                        | notice      |
| +7 min   | Hoverboard ride south                        | interaction |
| +8 min   | New place: Mill Hamlet; trade with Mott      | interaction |
| +9 min   | Brandt's errand (asked, then lost)           | interaction |
| +11 min  | Cabin door, dark interior                    | interaction |
| +13 min  | Pond lantern post and waterfall              | notice      |
| +15 min  | Stuck at the ridge cliff below the lookout   | —           |
| +17 min  | New place: King's Clearing                   | notice      |

A notice every 10–60 s early, then one every 1–3 min while
travelling. An interaction every 1–2 min when sought. **No set piece
in 15 minutes**: the quest beats do not fire, and the elite fights
at the hub are accidents, not set pieces.

## Top five strengths

1. **The writing and the quest design.** Hale, Brandt and Mott each
   have a voice, and *The Warden's Hollow* is a real seven-beat arc
   (dam puzzle, lookout flint, zipline, den, ghost stag, Antler King,
   dawn) with reasons and a payoff.
2. **The elk and the miller.** The best-made creatures and NPC seen
   in the zone: textured coats, full racks, a recognisable miller.
3. **The contract board.** Three pinned notices, checkboxes, a
   reward line, claimed/streak/best and "tear down ends your run" is
   a good, light MMO activity.
4. **A living sky and a rich audio plan.** A 12 min day and night
   with dawn fog and starry nights, 14 zoned beds, day and night
   music and boss stems.
5. **The hunter's journal and map.** Beasts, elites, places and
   trophies as sketches with counts, and "?" pins that promise
   secrets.

## Top ten gaps (ranked by how much fixing each raises W and M)

1. **The main quest never starts on staging.** Talk flags
   (`talked:ranger`, `errand:asked`) are dropped by the server, so
   W3, W5, W12, M4, M6, P7 all collapse. Fix the server-side flag
   persistence and check the run with a walk proof on staging.
2. **Local dev does not play at this SHA.** `rock_ground` asks for
   `diffuse.jpg` and `nor_gl.jpg`, which are committed only as
   `_1k` files; then "Packs book unavailable (404)". Nobody can walk
   the shard from the repo.
3. **The Imperial Bull and its herd camp the hub.** An elite and two
   or three bulls on Hale's porch kill new players; no fight by
   accident, no enemies at spawn.
4. **No levels.** No XP, bands, con colours or "!" givers (M2): the
   KS/D32 bar is missed outright.
5. **Kills do not land.** About 25 shots over three fights made no
   kill: elk charge with no wind-up, two or three at once. Telegraph
   the charge and cap attackers at two.
6. **No third person.** First person only; D35 wants third person
   with first person on a drawn ranged weapon.
7. **Shop with no prices and no sell.** "NEED MORE" or "FULL" only.
   Show the cost in hides, horn and resin, and add a sell side.
8. **Stand-ins in the world.** The grey-box sluice, the white lookout
   landing frame, the flat white water sheets, the assault-rifle
   icons.
9. **The contract board is hard to find.** I found it only through
   the debug hook; mark it on the map and the minimap.
10. **The zone select card is titled "Nalati Grasslands".** The
    first thing a player reads about the zone is wrong.

## Fix first

- P5 (2): local `wildshard dev` fails on the missing
  `rock_ground/diffuse.jpg` and `nor_gl.jpg`, then on the packs book
  404.
- P5 (2): staging drops talk flags; the main quest and the miller's
  errand soft-lock at their first step.
- Broken mechanic: the respawn says "at the south gate" but puts you
  back by the elite that killed you.
- Broken mechanic: elites wander into the spawn hub.
- Broken label: the zone select card names Pine Hollow "Nalati
  Grasslands".

## Verdict

Not a fun MMO zone at the bar today. Pine Hollow has the bones of
a good one: a written seven-beat lantern quest with an Antler King
and dawn as the payoff, a miller and a trader with real voices, a
contract board, fine elk, a living sky and a deep audio plan. What a
player meets on staging is a forest where the quest never starts
(talk flags are dropped), an elite and its herd that kill you on the
quest giver's porch, bolts that will not land a kill, no levels, and
a shop with no prices. Stand-ins (the grey-box sluice, white frames,
flat white water) break the photoreal look. The local build at this
SHA does not load at all. Fix the flag persistence and the missing
texture first, move the elites off the hub, and telegraph and cap the
fights; most of W and M would move two or three points on those
alone.

```json
{"zone": "Pine Hollow", "side": "wildshard",
 "sha": "3aa1ff2a0d445d685dc6a5ac40704e70ff1b3969", "author": "opus",
 "scores": {
   "G1": 5, "G2": 5, "G3": 6, "G4": 5, "G5": 6, "G6": 4, "W1": 4,
   "W2": 6, "W3": 2, "W4": 5, "W5": 3, "W6": 5, "W7": 5, "W8": 5,
   "W9": 4, "W10": 5, "W11": 5, "W12": 4, "M1": 5, "M2": 1, "M3": 5,
   "M4": 3, "M5": 4, "M6": 3, "M7": 3, "M8": 5, "M9": 3, "M10": 7,
   "M11": 6, "M12": 3, "A1": 4, "A2": null, "A3": 4, "A4": 6, "A5": 4,
   "A6": 7, "A7": 5, "A8": 5, "U1": 4, "U2": 5, "U3": 6, "U4": null,
   "U5": 5, "U6": 6, "U7": 6, "U8": 5, "U9": 3, "U10": 4, "U11": 5,
   "P1": 3, "P2": 4, "P3": 4, "P4": 4, "P5": 2, "P6": null, "P7": 3}}
```
