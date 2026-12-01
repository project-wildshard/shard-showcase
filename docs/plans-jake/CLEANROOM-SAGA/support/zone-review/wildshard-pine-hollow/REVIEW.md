# Pine Hollow (Wildshard): zone review, merged

> Written by: Claude (merger, from the opus and codex blind drafts)

| Field   | Value                                                    |
|---------|----------------------------------------------------------|
| Zone    | Pine Hollow                                              |
| Side    | wildshard                                                |
| Repo    | `~/projects/games/wildshard/shard-pine-hollow`           |
| SHA     | `3aa1ff2a0d445d685dc6a5ac40704e70ff1b3969` (origin/main) |
| Authors | opus (`opus.md`), codex (`codex.md`), merged here        |
| Date    | 2026-12-01                                               |
| Scored  | staging v0.1.111, Pine Hollow 0.0.18 r19, plus proofs    |

**Same SHA.** Both drafts reviewed `origin/main` at `3aa1ff2` through
`git archive` into their scratch, with `node_modules` linked. The local
checkout sat three commits behind (repo-kit syncs and a docs move).

**Which build was scored.** Local `wildshard dev` at this SHA does not
play (P5), so both reviewers played **staging**: shell v0.1.111, Pine
Hollow 0.0.18 r19, cooked on 2026-11-27 from commit `23d4329`. Between
`23d4329` and `3aa1ff2` the only change under `src/` outside scripts
and tests is `src/blender/targets.json`, so staging carries this SHA's
content. Its engine does not match: the r19 cook was built on engine
`0.1.100-next` and format 0.82.4, the repo now pins engine 0.1.102 and
format 0.82.8, and staging's shell runs v0.1.111. The codex reviewer
also ran the repo's own CI journeys on the pinned build of `3aa1ff2`
(headless, renderer-free, engine 0.1.102); those receipts are scored
as bot evidence, capped as unplayed where the rubric says so.

**Evidence paths.** `opus:` is
`tmp/zone-review/pine-hollow-wildshard-opus/shots/` (its `playlog.md`
sits one level up), `codex:` is
`tmp/zone-review/pine-hollow-wildshard-codex/`, and `repo:` is the
shard repo at `3aa1ff2`. The JSON block spells every path out.

## The main quest on staging

The opus reviewer found the main quest forgotten within a second of
starting; the codex reviewer's pinned proof completed it through the
Antler King. **Settled from captures, proofs and code, without a
browser: the quest is sound, and the fault is staging's, not the
zone's authored content.**

1. **The content is data.** Hale's first dialogue node ends with
   `sets: ['talked:ranger']` and the quest's `startWhen` is
   `talked:ranger` (`repo:src/generators/wardensHollow.ts`). No step
   has code.
2. **The proof drives the page's own routes.** `warden-journey` boots
   the built product in a room world (`openWorld(..., {room: true})`)
   and plays only movement frames and the `[E]` press each prompt's
   net route names; it writes no flag, pose or inventory
   (`repo:test/ci/journey-rider.mjs`). It raised `talked:ranger` at
   tick 2372 and reached `lit:pond`, `lit:ridge`, `used:ph-zip`,
   `lit:den`, `followed:stag`, `dead:king`, `seen:dawn`,
   `quest:warden-done` and `paid:king` (`codex:native-proof.log`).
3. **Staging reverts every client-side flag, not just this one.** The
   talk flag shows for one read and is gone, and talking again
   restarts the no-flag intro at 2/4 (`opus:30c-after.png`). Brandt's
   `errand:asked` goes the same way. The shard's debug beat jump also
   pops NEW QUEST while the chip stays "Find the ranger"
   (`opus:80b.png`), and both reviewers saw the worker correct it. The
   debug night was reverted too, and night never came in nine minutes
   at the ring while the page's clock read 21:00. That is the room
   authority disagreeing with the page: the staging pairing of a
   v0.1.111 shell with an r19 cook from an older engine and format.
   Republishing at the pinned engine is the likely fix; it was not
   tried.
4. **The codex "simulation stall" at accept is a headless artifact,
   not this fault.** Its probe shows `"lock": false` and a stopped
   clock with the menu still answering (`codex:desktop-frozen-after.json`),
   which is the headless pointer-lock drop opening the pause menu
   that the opus reviewer documented and pinned around. Both drafts
   still saw the real fault: the chip stays "Find the ranger" after
   NEW QUEST (`codex:portrait-cabin-door.png`).

**How it is scored.** The quest's design and logic are credited from
the proof, up to the cap for unplayed W and M rows. What a player
meets is still a quest that will not start, and the local build at
this SHA fails on the zone's own missing textures, so no build a
player can reach runs the chapter today. That stays in P5 and in the
fix-first list.

## Scores

### G: Graphics

| Id  | Merged | Opus | Codex | Criterion                       |
|-----|-------:|-----:|------:|---------------------------------|
| G1  |      5 |    5 |     6 | Look and feel                   |
| G2  |      6 |    5 |     7 | Detail of the zone              |
| G3  |      6 |    6 |     7 | Light and image                 |
| G4  |      5 |    5 |     6 | Composition                     |
| G5  |      6 |    6 |     6 | Biomes look distinct            |
| G6  |      5 |    4 |     6 | Effects                         |

**G1 · Look and feel · 5.**

- Strength: At its best it is a believable boreal forest: log cabins
  with mossy roofs and chimney smoke, dawn haze down the south road, an
  unbroken horizon of pines and pale crags, old-growth trunks round the
  King's clearing. Dry needles, wood and gravel read at player height,
  and the PBR elk and the miller are on style for photoreal.
- Weakness: No wow from the first frame: the spawn is a flat road
  between thin pines, more open sky and bare road than a focal reveal.
  Up close it drops to card-like tree crowns with hard edges and dither,
  sparse tiled grass clumps, low-res cliffs and flat white water sheets:
  a competent asset forest, not a style nailed.
- Evidence: `opus:13-spawn-portrait.png`, `opus:16c-ranger-cabin.png`,
  `opus:82-clearing.png`, `opus:77-lookout.png`, `opus:57-leg-c.png`,
  `codex:portrait-opening-live.png`,
  `codex:portrait-touch-ranger-leg.png`

**G2 · Detail of the zone · 6.**

- Strength: The built places are dense: Hale's cabin with layered logs,
  plank trim, a door latch, a hanging lantern, fire, pot and firewood;
  the mill hamlet with barrels, a stone chimney, porch rails and a lit
  lantern; Mott's counter with a shutter and crates. Gravel, cloth, rope
  and walnut read as distinct materials.
- Weakness: Between the places the ground is one dirt texture under
  evenly spaced, plainly repeating grass islands. The dam's sluice is a
  plain grey box, some near prop faces flatten into untextured polygons,
  and the cliffs blur into pixel blocks at arm's length.
- Evidence: `opus:69-mill.png`, `opus:71-brandt.png`,
  `opus:64-trader.png`, `opus:61-died2.png`,
  `codex:portrait-hale-reading.png`, `codex:portrait-touch-cabin.png`,
  `codex:portrait-road-01.png`

**G3 · Light and image · 6.**

- Strength: A real 12 min day-night cycle with golden dusk, a starry
  night, low dawn fog, sun haze and soft shadows that sit cabins and
  animals on the ground. Cool light between the firs and the hearth's
  warm source make the ranger's porch read as lived in.
- Weakness: Bloom and haze wash out the dam and pond by day, a cabin
  interior is near black, and at night the sky goes deep blue while the
  ground stays lit flat. On phone, bright white highlights, foliage
  dithering and bright airborne flecks fight the quiet palette.
- Evidence: `opus:51-desktop.png`, `opus:47-pitch.png`,
  `opus:74-interior.png`, `opus:59-reenter-desktop.png`,
  `codex:portrait-hale.png`, `codex:portrait-opening-live.png`

**G4 · Composition · 5.**

- Strength: The road north frames the crossroads, the smoking cabin and
  the lookout; the near pines part to show the cabin and the road
  together; the clearing is framed by giant trunks and standing stones,
  and the pond view has the waterfall as its focal point.
- Weakness: From the zone's edges you see the world grid: a glowing
  boundary and grey neighbouring plots. Near the ridge the cliff is a
  smeared texture and the lookout landing a bare white frame; off the
  trail a leaf card can cover the whole view, and porch rails fill the
  sightline before the ranger reads.
- Evidence: `opus:52-aim-herd.png`, `opus:76-pond-water.png`,
  `opus:81-landscape.png`, `opus:79-map-desktop.png`,
  `codex:portrait-road-02.png`, `codex:portrait-cabin-approach.png`

**G5 · Biomes look distinct · 6.**

- Strength: The places read apart: open pine meadow and the low south
  road, the cabin's timber and smoke, the old-growth clearing with huge
  red trunks and standing stones, the pond and waterfall under a grey
  cliff, the rocky ridge, the hamlet glade.
- Weakness: The meadows, the hamlet and the routes between share the
  same yellow dirt, grass and tree cards, so most of the walk looks
  alike. The bear cave and the islet were not reached by hand; the
  lookout and den rest on the proof's travel.
- Evidence: `opus:82-clearing.png`, `opus:76-pond-water.png`,
  `opus:68-hamlet-b.png`, `opus:78-ridge.png`,
  `codex:desktop-entry.png`, `codex:desktop-stones-approach.png`

**G6 · Effects · 5.**

- Strength: Feedback exists: red directional arcs for attackers off
  screen, a red hit marker, MISS and damage numbers, blood decals, a
  bright track in the grass on the Bull's charge. Warm firelight, sparks
  and chimney smoke at the cabin and fireflies by the pond fit the hunt.
- Weakness: Hit effects are flat red marks with no impact burst, and the
  charge strip and orange particles look more graphic than the terrain.
  The waterfall is a white smear and the pond a flat white plane. Rain
  is in the data and in the proof's sim but never fell in about 45
  minutes of live play; the King's effects were not seen.
- Evidence: `opus:45-shoot-bull.png`, `opus:46-elk-board.png`,
  `opus:76-pond-water.png`, `codex:portrait-hale.png`,
  `codex:desktop-pond-trail.png`, `codex:proof-results/population.json`

### W: Good zone, good content, good world

| Id  | Merged | Opus | Codex | Criterion                       |
|-----|-------:|-----:|------:|---------------------------------|
| W1  |      4 |    4 |     4 | First five minutes              |
| W2  |      6 |    6 |     6 | Zone depth                      |
| W3  |      5 |    2 |     6 | Zone quests                     |
| W4  |      5 |    5 |     6 | Zone enemies                    |
| W5  |      4 |    3 |     6 | Special bosses                  |
| W6  |      5 |    5 |     5 | Combat activities               |
| W7  |      6 |    5 |     6 | Non-combat activities           |
| W8  |      5 |    5 |     6 | Exploring pays                  |
| W9  |      4 |    4 |     ? | Density and flow                |
| W10 |      5 |    5 |     5 | Built well                      |
| W11 |      4 |    5 |     4 | Happenings                      |
| W12 |      5 |    4 |     6 | Pillars, signature, charm       |

**W1 · First five minutes · 4.**

- Strength: You spawn at dawn on the south road with one chip, "Find the
  ranger · 197 m", and an arrow; the road and the cabin's smoke lead
  straight to Hale, whose opening ("Easy. You are not one of them.") and
  his story of antlers of light are a real hook.
- Weakness: Elites sit on the way in: Old Ironhide and a boar hit the
  player on the road (codex's first run died there), and the Imperial
  Bull and its herd kill a new player on Hale's porch. On staging,
  talking to Hale pops NEW QUEST but the chip stays "Find the ranger"
  and talking again restarts his intro (a staging fault; see "The main
  quest on staging").
- Evidence: `opus:13-spawn-portrait.png`, `opus:20-hale-dialogue.png`,
  `opus:22b-after-esc.png`, `opus:42c-behind.png`,
  `codex:portrait-road-02.png`, `codex:portrait-death.png`,
  `codex:portrait-cabin-door.png`

**W2 · Zone depth · 6.**

- Strength: A lot of zone: south gate, crossroads, ranger's cabin,
  beaver dam, pond and waterfall, fire lookout and zipline, mill hamlet,
  hunting lodge, King's clearing, bear cave. Four game species with rare
  coats, named elites, night thralls and a boss; the journal counts 11
  beasts, 5 elites, 18 places and 7 trophies, and the proof crosses
  waterworks, lookout and den as one chapter.
- Weakness: No level bands spread it out, and many points are visible
  long before the game gives a reason to go. Between the named places
  the forest is filler walk.
- Evidence: `opus:26-bag-board.png`, `opus:79-map-desktop.png`,
  `opus:24-journal-board.png`, `codex:desktop-crossroads.png`,
  `codex:proof-results/warden.json`

**W3 · Zone quests · 5.**

- Strength: The Warden's Hollow is a seven-beat main quest (dam puzzle
  and missing glass, lookout flint, zipline, den, ghost stag, Antler
  King, dawn) with written reasons and the Warden's Longbow as its
  payoff; the miller's night errand, Mott's swaps and the lodge notices
  sit beside it. The pinned real-input proof, which writes no flag,
  earns all three lanterns from a fresh spawn, follows the stag, kills
  the King, sees dawn and claims the bow.
- Weakness: No player can run it today: on staging the talk flags
  (talked:ranger, errand:asked) are reverted within a second, so the
  chip never moves and the miller's errand is lost the same way, and
  local dev at this SHA does not boot. Neither reviewer proved a side
  quest's turn-in.
- Evidence: `opus:30c-after.png`, `opus:31b.png`, `opus:71-brandt.png`,
  `opus:playlog.md`, `codex:portrait-cabin-door.png`,
  `codex:native-proof.log`, `codex:proof-results/warden.json`,
  `repo:src/generators/wardensHollow.ts`

**W4 · Zone enemies · 5.**

- Strength: Species read apart by silhouette (red deer, white deer,
  hinds, bull elk, royal bull, sow, boar, bear), with white, piebald and
  old variants in the population proof, night thralls, and named elites
  with titles ("Seven by Seven", "Terror of the Hollow"). The proof
  harvests deer and fights the named sow on the den approach.
- Weakness: The elites are not soft gates: Old Ironhide meets you on the
  south road and the Imperial Bull roams the hub at the ranger's cabin.
  Bull herds gang up two and three at a time, and nothing is banded by
  level or con colour.
- Evidence: `opus:15-road-b.png`, `opus:17-talk-ranger.png`,
  `opus:45-shoot-bull.png`, `opus:54a.png`,
  `codex:portrait-road-02.png`, `codex:proof-results/population.json`

**W5 · Special bosses · 4.**

- Strength: The Antler King is built as a set piece: three phases (The
  Warden, Lanterns Fall, The Last Light), sweeps and stomps with tells,
  root rings, summoned thralls and a fog wall round the ring of stones;
  the proof beats him in ten hits with no hidden respawn. Named elites
  get full boss bars with titles, and Ironhide has a Gore Charge
  callout.
- Weakness: Nobody saw the King: night never came in nine real minutes
  in the ring, and the quest that leads there never starts on staging.
  The elites actually met were fought by accident: Ironhide on the south
  road and the Imperial Bull three times at the ranger's porch.
- Evidence: `repo:src/data/bossEncounter.json`,
  `repo:src/generators/kingFight.ts`, `opus:84-ring-wait-end.png`,
  `opus:42c-behind.png`, `codex:portrait-death.png`,
  `codex:proof-results/warden.json`

**W6 · Combat activities · 5.**

- Strength: The lodge's contract board is a good light activity: three
  notices (venison, a rare coat, cull the moss-grown) with checkboxes, a
  reward line, claimed/streak/best counts and "tear down ends your run".
  Add the miller's millrace at night, the elite hunts, and the den and
  King fights that the proofs show need range and timing.
- Weakness: The board was opened only through the shard's debug helpers,
  never found on foot, and its three jobs are all "take targets, claim a
  counter". No contract was filled live, there are no arenas or waves,
  and the night errand died with the staging flag fault.
- Evidence: `opus:72-board.png`, `opus:71-brandt.png`,
  `codex:portrait-board.png`, `codex:native-proof-extra.log`

**W7 · Non-combat activities · 6.**

- Strength: The hoverboard (H) is a quick traversal toy, and the proof
  drains the dam with two levers, climbs the fire lookout for the flint
  and rides a 16.4 s zipline down. A canoe, 30 amber resin drops, 8
  carved tokens and a hunter's journal of sketches exist, and cabin
  doors open.
- Weakness: The best peaceful toys are ordered gates in the main quest,
  out of reach live. The walk to the lookout from the pond side
  dead-ended at a cliff face; the zipline is one-way and the dam has one
  solution.
- Evidence: `opus:63-board.png`, `opus:77-lookout.png`,
  `opus:74-interior.png`, `codex:native-proof-traversal.log`,
  `codex:proof-results/warden.json`

**W8 · Exploring pays · 5.**

- Strength: The map hints at secrets with "?" pins all over the zone,
  the journal counts places (2/18) and a trophy wall fills as you hunt.
  Amber resin turns up off the road and lands in the pack by name, and
  the data holds a hidden log ("smells of rain and old resin").
- Weakness: The "?" pins all look alike and say nothing of what or how,
  Finds cards stay "?" even when close, and resin can be picked up on a
  sprint with no clue what it was or what it pays. Little was found by
  walking past.
- Evidence: `opus:79-map-desktop.png`, `opus:25-map-portrait.png`,
  `opus:24-journal-board.png`, `codex:portrait-pack.png`,
  `codex:portrait-finds.png`

**W9 · Density and flow · 4.**

- Strength: Notices come fast in the first three minutes (journal pages,
  Ironhide's bar, a sow, another player, the cabin reveal), then a new
  place every one to two minutes of travel. An interaction comes every
  one to two minutes when sought (Hale, Mott, Brandt, a door).
- Weakness: No set piece in 15 minutes, because the quest beats do not
  fire on staging. Elite bars and herd fights at the hub repeat until
  they are noise. The opus timing is stitched from two sessions; codex
  could not hold a 15 min window.
- Evidence: `W9 table below`, `opus:playlog.md`, `codex:w9-play.md`

**W10 · Built well · 5.**

- Strength: Roads read and lead to places: the south road to the
  crossroads, the cabin, the hamlet and the pond, with the minimap trail
  matching; the proof walks stairs, cable, pond approach and den on
  ordinary movement.
- Weakness: The walk snagged on the mill cabin's corner and the ridge
  cliff, the way up to the lookout is not clear from the pond side, and
  the porch rail blocks a straight walk to Hale's door. A server
  correction snapped the player back 88 m on staging.
- Evidence: `opus:70-miller.png`, `opus:77-lookout.png`,
  `opus:playlog.md`, `codex:portrait-cabin-porch.png`,
  `codex:native-proof-traversal.log`

**W11 · Happenings · 4.**

- Strength: The world turns: a 12 min day and night with night-only
  thralls, the King and the stag by night, the miller's millrace after
  dark, and a contract streak that tearing down breaks. The cabin's
  smoke column is a real signal from afar, and the proof shows Hale's
  watch running day into night.
- Weakness: No happening with a visible timer and a fail branch was
  played, no event signal was seen from afar (the lanterns stay dark),
  and the clearest live warning was an elite's charge callout after the
  player had walked into it.
- Evidence: `opus:47-pitch.png`, `opus:51-desktop.png`,
  `opus:72-board.png`, `codex:portrait-road-02.png`,
  `repo:src/data/nightDirector.json`

**W12 · Pillars, signature, charm · 5.**

- Strength: The pillars are its own: three dark lanterns, a fog out of
  the old-growth, a pale stag that leads you at night, an Antler King in
  a ring of stones and dawn as the payoff, inside a hunting premise the
  lantern folklore reinforces. The proof reaches every one of them.
- Weakness: On staging a player meets none of the signature beats: what
  they meet is a forest with a trader and bull elk on the porch, so the
  identity rests on environment and dialogue.
- Evidence: `repo:src/generators/wardensHollow.ts`,
  `opus:82-clearing.png`, `codex:portrait-hale-reading.png`,
  `codex:proof-results/warden.json`

### M: Good and fun MMO

| Id  | Merged | Opus | Codex | Criterion                       |
|-----|-------:|-----:|------:|---------------------------------|
| M1  |      4 |    5 |     3 | Feels alive like an MMO         |
| M2  |      1 |    1 |     0 | Levels, bands, con colours      |
| M3  |      5 |    5 |     5 | A hub                           |
| M4  |      4 |    3 |     4 | Quests, chat, shops as systems  |
| M5  |      5 |    4 |     6 | Loot and economy                |
| M6  |      4 |    3 |     4 | Core loop                       |
| M7  |      3 |    3 |     4 | Combat is fun                   |
| M8  |      5 |    5 |     6 | Movement and mounts             |
| M9  |      3 |    3 |     4 | Camera controls                 |
| M10 |      7 |    7 |     8 | Audio (coverage)                |
| M11 |      6 |    6 |     6 | World systems and return        |
| M12 |      3 |    3 |     ? | Verdict: another zone?          |

**M1 · Feels alive like an MMO · 4.**

- Strength: Another player (a Guest at the cabin) was seen, with chat
  and voice; herds graze and move, elites roam, chimneys smoke, and
  ravens, an owl and woodpeckers have calls. The population proof shows
  animals moving and sheltering in rain.
- Weakness: The three NPCs stand still at their posts day and night, no
  event ran without the player, and chat was empty in the guest
  sessions.
- Evidence: `opus:16c-ranger-cabin.png`, `opus:52-aim-herd.png`,
  `codex:desktop-entry.png`, `codex:proof-results/population.json`

**M2 · Levels, bands, con colours · 1.**

- Strength: Creature nameplates and elite tiers with titles and skulls
  mark danger by kind.
- Weakness: There are no levels: no kill XP, player level, bands, con
  colours or level-based "!" givers, live or in the proof. Pine
  progresses by weapons, trophies and finishes only, so the D32 bar is
  missed outright.
- Evidence: `opus:45-shoot-bull.png`, `opus:26-bag-board.png`,
  `codex:portrait-gear.png`, `codex:proof-results/warden.json`

**M3 · A hub · 5.**

- Strength: A hub of sorts: Hale at his cabin, and the mill hamlet with
  Brandt (errand), Mott (swaps) and the hunting lodge's contract board,
  each with a written voice.
- Weakness: The hub is unsafe (an elite herd on the cabin porch) and
  split between an isolated porch and the hamlet; the board is hard to
  find, and the givers have no markers overhead.
- Evidence: `opus:71-brandt.png`, `opus:65-mott.png`,
  `opus:72-board.png`, `opus:42c-behind.png`,
  `codex:portrait-hale-reading.png`, `codex:portrait-board.png`

**M4 · Quests, chat, shops as systems · 4.**

- Strength: Talking works (paged lines, an E prompt, the speaker's
  name), the trade panel opens, the chip tracks a distance and arrow,
  and the map has an objective drop-down. The proof accepts the quest,
  tracks the lanterns, trades venison and resin for cartridges and
  claims the reward once.
- Weakness: On staging accept does not stick, so tracking and turn-in
  never happen live. The shop shows only NEED MORE or FULL with no
  prices and no sell side, and nobody posted in chat.
- Evidence: `opus:30c-after.png`, `opus:66-trade.png`,
  `opus:66b-trade-item.png`, `codex:portrait-shop-item.txt`,
  `codex:proof-results/warden.json`

**M5 · Loot and economy · 5.**

- Strength: A barter economy fits the place: hides, horn, venison, amber
  resin and lodge ribbons swap for bolts, pitch bolts, broadheads,
  cartridges and finishes. In the proof two deer and a resin take
  cartridges from 10 to 24 and the King pays the Warden's Longbow; resin
  dropped live.
- Weakness: The only everyday sink is ammo, with finishes for
  collectors; there is no upgrade ladder and no sell. The counter never
  states a cost, the cartridges and rifle finish wear an assault-rifle
  icon, and no kill landed live, so no drop was seen.
- Evidence: `opus:66-trade.png`, `opus:72-board.png`,
  `codex:portrait-pack.png`, `codex:proof-results/warden.json`,
  `repo:src/generators/trades.ts`

**M6 · Core loop · 4.**

- Strength: The loop is designed and proven headless: hunt, harvest,
  trade, earn the lever rifle, take the den and the King, win the
  Warden's Longbow; the lodge adds claims and streaks.
- Weakness: In live play the loop never closed: no kill landed for a
  reward, the quest stalled, nothing got stronger, and neither
  reviewer's 15 min session ended on a payoff.
- Evidence: `opus:46-elk-board.png`, `opus:62-bull-1.png`,
  `codex:portrait-death.png`, `codex:proof-results/warden.json`

**M7 · Combat is fun · 3.**

- Strength: Good parts: a crossbow that must be spanned (R), lock-on,
  damage numbers, MISS, red arcs to attackers off screen and a named
  Gore Charge callout; the den and King proofs need range and timing.
- Weakness: Not fair: two or three bull elk plus an elite at once,
  charges with no wind-up (the shard's README lists "untelegraphed
  charges"), boar damage before the attacker is in view. About 25 bolts
  over three fights made no kill, and deaths came from behind at the
  quest giver's door.
- Evidence: `opus:46-elk-board.png`, `opus:43b.png`,
  `opus:42c-behind.png`, `codex:portrait-touch-ranger-leg.png`,
  `codex:portrait-death.png`

**M8 · Movement and mounts · 5.**

- Strength: Walking and sprinting are brisk (about 7 m/s; 141 m in 20.7
  s on desktop), the hoverboard on H is quick and smooth over grass,
  doors open with E, and the proof climbs the lookout and rides the
  cable.
- Weakness: No animal mount. The walk caught on wall corners and the
  cliff, a server correction rubber-banded the player 88 m, backing up
  has a sharp speed change, and the portrait hover button sits on the
  far left edge.
- Evidence: `opus:63-board.png`, `opus:playlog.md`,
  `codex:clocked-play.log`, `codex:portrait-touch-geometry.json`,
  `codex:native-proof-traversal.log`

**M9 · Camera controls · 3.**

- Strength: First person with a crossbow reads well for aiming: mouse
  look is smooth, the sights stay raised after a click, and lock-on (Z
  or middle mouse) with Follow, Gentle or Off and a look speed are in
  Controls.
- Weakness: It is first person all the time, never third person, so
  D35's swap to first person on a drawn ranged weapon cannot happen (a
  miss under the pilot anchor). Right-click aim as a toggle was not
  proven, and it stays dead until pointer lock is captured, with no
  feedback.
- Evidence: `opus:28-controls.png`, `opus:37-shot1.png`,
  `codex:controls.png`, `codex:desktop-pond-ads.png`

**M10 · Audio (coverage) · 7.**

- Strength: Coverage is broad: 14 zoned ambience beds (hollow, forest,
  old-growth, pond, creek, waterfall, ridge, cave, mill, cabin interior,
  dawn, night, night fog, rain), calm and tension music for day and
  night, boss stems by phase, stings for dawn, death and pickups, NPC
  barks, creature calls, King roars and stomps, and lever, longbow and
  zipline sounds.
- Weakness: Music follows time and fight more than place, with no
  regional themes. Not heard: loudness, placement, weight and the mix
  are Jake's to judge.
- Evidence: `repo:src/static/assets/pine-hollow/sfx/sfx.json`,
  `repo:src/static/assets/pine-hollow/music/pine-hollow-piano/music.json`,
  `repo:src/data/audioSource.json`

**M11 · World systems and return · 6.**

- Strength: Day and night on a 12 min cycle was seen, and the population
  proof crosses natural rain with animals sheltering. Reasons to return:
  the contract streak, 30 resin, 8 tokens, 19 feats, a 7-trophy wall of
  rare coats, the journal and skins.
- Weakness: Rain never fell in live play, there is no shared event timer
  or group reason, several return loops lead back to the same hunt
  counter, and none was played through a repeat.
- Evidence: `opus:51-desktop.png`, `opus:24-journal-board.png`,
  `codex:proof-results/population.json`, `codex:portrait-board.png`,
  `repo:src/data/forestWeather.json`

**M12 · Verdict: another zone? · 3.**

- Strength: The forest, the miller, the contract board and a proven dawn
  payoff with a distinctive bow make you want it to work.
- Weakness: Neither reviewer reached the boss in a browser. On what was
  played (a quest that will not start on staging, elites on the porch,
  kills that never land, no levels, a shop with no prices) neither would
  queue another zone on its strength.
- Evidence: `opus:playlog.md`, `codex:desktop-frozen-after.json`,
  `codex:proof-results/warden.json`

### A: Well animated, well detailed

| Id  | Merged | Opus | Codex | Criterion                       |
|-----|-------:|-----:|------:|---------------------------------|
| A1  |      4 |    4 |     4 | Main character model            |
| A2  |      ? |    ? |     ? | Main character motion           |
| A3  |      4 |    4 |     5 | Combat animations               |
| A4  |      6 |    6 |     6 | Enemy models                    |
| A5  |      4 |    4 |     4 | Enemy animations                |
| A6  |      6 |    7 |     6 | NPC models                      |
| A7  |      4 |    5 |     4 | NPC animations                  |
| A8  |      5 |    5 |     ? | Mounts and creatures            |

**A1 · Main character model · 4.**

- Strength: The first-person crossbow has a wood stock, steel prod and
  cord, with textured sleeves and gloved fingers, and its silhouette
  changes clearly between hip and sights.
- Weakness: First person only, so no body or gear shows, and the Gear
  screen is a wireframe mannequin. The crossbow is low-poly with
  flat-shaded parts, and the fingers are simple up close.
- Evidence: `opus:37-shot1.png`, `opus:26-bag-board.png`,
  `codex:portrait-gear.png`, `codex:desktop-pond-ads.png`

**A2 · Main character motion · ?.**

- Strength: Sprint, steps and jump respond, the view has some weapon
  bob, and the proof's stair route shows vertical movement works.
- Weakness: No body is ever seen (first person only), so starts, stops,
  turns, feet on slopes and climbs cannot be judged.
- Evidence: `codex:clocked-play.log`, `codex:native-proof-traversal.log`

**A3 · Combat animations · 4.**

- Strength: The crossbow swings into sights, tilts and spans on reload
  (SPANNING, then LOADED) with an immediate ammo change, and hits draw
  red markers and numbers.
- Weakness: No visible kick or hit-stop, no hit reaction on the elk and
  no death was caught live; the proof's kill receipts cover outcomes,
  not animation.
- Evidence: `opus:46-elk-board.png`, `opus:45-shoot-bull.png`,
  `codex:desktop-stones-shot.png`

**A4 · Enemy models · 6.**

- Strength: The elk are the best things in the zone: coat texture, a
  full rack, a pale rump. The royal bull and the bull read apart, the
  heavy boar and long-legged elk read as different quarry, and coat and
  antler variants show within species.
- Weakness: Old Ironhide reads as a dark blob at range and bars often
  show before the body; at a metre the elk coat smears. The bear's and
  the King's models were not seen live.
- Evidence: `opus:54a.png`, `opus:59-reenter-desktop.png`,
  `opus:17-talk-ranger.png`, `codex:desktop-pond-trail.png`,
  `codex:proof-results/population.json`

**A5 · Enemy animations · 4.**

- Strength: Elk graze, walk and close at a trot and herds move together;
  Ironhide's Gore Charge callout and the Bull's directional streak warn
  of a change, and animals move to shelter in the proof's rain.
- Weakness: Charges come with no wind-up either reviewer could see (the
  README lists "untelegraphed charges"), and no hit flinch or death was
  seen.
- Evidence: `opus:44-turn-right.png`, `opus:61-died2.png`,
  `repo:src/README.md`, `codex:portrait-cabin-approach.png`

**A6 · NPC models · 6.**

- Strength: Brandt is well made and recognisable: flat cap, grey beard,
  rolled sleeves, braces and an apron. Hale's broad hat, white beard and
  long brown coat give a silhouette that reads at his porch without the
  label.
- Weakness: Hale's face and hands are coarse at conversation distance
  next to the wall materials behind him, and Mott was seen only small or
  in shadow behind his window.
- Evidence: `opus:71-brandt.png`, `opus:64-trader.png`,
  `codex:portrait-hale.png`, `codex:desktop-hale.png`

**A7 · NPC animations · 4.**

- Strength: Brandt gestures with an open hand as he talks, Hale has a
  speaking state, and the NPCs idle.
- Weakness: No routines: all three stand at one spot day and night, and
  Hale's talk is mostly a posed figure with typed lines and little
  reaction.
- Evidence: `opus:71-brandt.png`, `codex:portrait-hale-reading.png`,
  `codex:desktop-hale.png`

**A8 · Mounts and creatures · 5.**

- Strength: The wild animals move as herds over open ground, grazing and
  trotting, with a pale rump and rack that read at range; hares, ravens,
  an owl and woodpeckers are in the shard.
- Weakness: There is no animal mount, the hoverboard is never seen in
  first person, and no frame of a hare or bird was caught, so the score
  rests on the herds alone.
- Evidence: `opus:52-aim-herd.png`, `opus:63-board.png`,
  `codex:portrait-touch-ranger-leg.png`

### U: UI and HUD well designed

| Id  | Merged | Opus | Codex | Criterion                       |
|-----|-------:|-----:|------:|---------------------------------|
| U1  |      5 |    4 |     7 | Title screen                    |
| U2  |      5 |    5 |     6 | Loading screen                  |
| U3  |      5 |    6 |     4 | HUD minimal                     |
| U4  |      ? |    ? |     ? | HUD on the phone                |
| U5  |      5 |    5 |     5 | HUD on desktop                  |
| U6  |      5 |    6 |     5 | Minimap                         |
| U7  |      6 |    6 |     6 | World and zone map              |
| U8  |      5 |    5 |     5 | Character and inventory         |
| U9  |      4 |    3 |     4 | Quest HUD and log               |
| U10 |      4 |    4 |     4 | Chat and shop UI                |
| U11 |      4 |    5 |     4 | Hints once, no dev chrome       |

**U1 · Title screen · 5.**

- Strength: Zone select shows a fine Pine Hollow card (a mossy cabin at
  dusk, chimney smoke, a lit lantern), and ENTER ZONE says what it
  loads.
- Weakness: The card's title reads NALATI GRASSLANDS · ALPINE STEPPE
  over Pine's art and "Loads Pine Hollow", in both reviewers' captures;
  the shard's source never names Nalati, so the shell's card data is at
  fault. The first screen is generic Wildshard branding, with a
  guest-name stop before the deck.
- Evidence: `opus:11b-zone-select-portrait.png`,
  `opus:10-staging-title-portrait.png`, `codex:pine-card.png`,
  `codex:staging-title.png`

**U2 · Loading screen · 5.**

- Strength: A detailed loader: the zone's name, a clock, tier, ETA, and
  START, DOWNLOAD and LOAD rows with MB and step names, done in about 15
  to 20 s on staging.
- Weakness: It is diagnostics, not the zone: no art, no tip, no lore,
  phrases like "native terrain" and pipeline counts, and a deep-red
  technical card when boot fails.
- Evidence: `opus:12-load-2.png`, `opus:12-load-3.png`,
  `codex:staging-loading-progress.png`, `codex:local-retry-final.png`

**U3 · HUD minimal · 5.**

- Strength: Mostly light: HP shows only after a hit, one quest chip sits
  under the minimap, journal toasts share one slot, and the weapon card
  is quiet.
- Weakness: Any elite nearby pins a full-width boss bar for minutes,
  even after you leave (the Bull's bar at the King's clearing). The chat
  field is always on, the voice hint returns each session, and with
  touch controls on Always the labels, journal, settings, ammo and many
  thumb targets all stay up.
- Evidence: `opus:13-spawn-portrait.png`, `opus:15-road-a.png`,
  `opus:43b.png`, `codex:portrait-touch-ranger-leg.png`,
  `codex:desktop-stones-approach.png`

**U4 · HUD on the phone · ?.**

- Strength: In emulated portrait the minimap and chip sit top right and
  chat bottom left with the middle clear; with touch on Always the move
  pad, look pad and a 96 px Fire stay anchored, with Aim, Dodge, Jump
  and Bolts at 60 px.
- Weakness: Hover is 38 px wide and the minimap covers the bag target.
  At 874×402 one client blocked play with "Rotate to portrait" while the
  other showed a landscape HUD whose weapon card takes a quarter of the
  height; no landscape thumb layout was exercised, and touch on a real
  phone is unmeasured.
- Evidence: `opus:13-spawn-portrait.png`, `opus:81-landscape.png`,
  `codex:portrait-touch-geometry.json`,
  `codex:landscape-portrait-only.png`

**U5 · HUD on desktop · 5.**

- Strength: A clean desktop HUD: minimap and chip top right, vitals
  bottom left, weapon card bottom right, chat bottom left, and the elite
  bar top centre above the crosshair.
- Weakness: Thin for a full MMO HUD (GW2, Black Desert): no action bar,
  target frame, XP, buffs or party, and the chat field is permanently
  open.
- Evidence: `opus:51-desktop.png`, `opus:52-aim-herd.png`,
  `codex:desktop-entry.png`

**U6 · Minimap · 5.**

- Strength: A round minimap with north, roads, POI dots, a rotating
  arrow, elite skulls and a quest arrow on its rim; readable enough to
  reach the cabin by.
- Weakness: Small on phone and crowded into the same top-right space as
  the bag; the dense coloured dots do not say danger, quarry or
  interaction, and the skulls do not say which elite or how strong.
- Evidence: `opus:43b.png`, `opus:51-desktop.png`,
  `codex:portrait-road-02.png`, `codex:portrait-touch-cabin.png`

**U7 · World and zone map · 6.**

- Strength: The zone map has named places, "?" pins, trails, a you
  arrow, zoom steps from the 25-cell world fit to 2×, a legend, and an
  objective drop-down with a hint; it sits in the world grid with its
  neighbours.
- Weakness: The neighbouring plots are grey blocks, the stacked labels
  are hard to parse at fit zoom, the legend is just POI and You, and the
  "?" pins all look alike, so it plans an approach better than it says
  what is there.
- Evidence: `opus:79-map-desktop.png`, `opus:25-map-portrait.png`,
  `codex:portrait-map-fit.png`, `codex:portrait-zone-map.png`

**U8 · Character and inventory · 5.**

- Strength: The Bag has four clear tabs (Map, Gear, Finds, Pack): Gear
  marks the held crossbow (30/30) and the hoverboard, Finds is a good
  hunter's journal with counts, and Pack names items with counts in 7
  slots.
- Weakness: No character screen and no stats; Gear is a wireframe
  mannequin, the hoverboard wears the crossbow icon, and the portrait
  bag button sits under the minimap's hit area.
- Evidence: `opus:26-bag-board.png`, `opus:24-journal-board.png`,
  `codex:portrait-gear.png`, `codex:portrait-pack.png`

**U9 · Quest HUD and log · 4.**

- Strength: The chip gives the step, a distance and an arrow; the map
  drop-down gives the objective and a hint ("Up the south road to the
  crossroads, then east"), and Hale's lines say what to do in plain
  words.
- Weakness: There is no quest log as such: it is one collapsible map row
  with no history, and J opens the bestiary. Live on staging the chip
  stays "Find the ranger" after accepting.
- Evidence: `opus:22b-after-esc.png`, `opus:25b-map-quests.png`,
  `opus:24-key-j.png`, `codex:portrait-quest-tracking.png`

**U10 · Chat and shop UI · 4.**

- Strength: Mott's counter is a tidy themed grid with icons, quantity,
  capacity and affordability, and the selected swap shows what is
  missing on a big button; touch portrait has a collapsed chat icon.
- Weakness: On desktop and Auto portrait, chat is a permanent text
  field, not an icon and a badge. The shop never shows a price, only
  NEED MORE or FULL, and has no sell side.
- Evidence: `opus:66-trade.png`, `codex:portrait-shop-item.png`,
  `codex:portrait-touch-cabin.png`

**U11 · Hints once, no dev chrome · 4.**

- Strength: Hints have a close ×, key help is on F1, the waypoint and
  first-run graphics choice guide the start, and Controls explains
  lock-on.
- Weakness: Dev chrome in players' view: a Developer mode switch on the
  title, "V0.1.111 · RELOAD" over the pause menu, tier and attempt lines
  on the loader. The voice hint shows every session, and the crossbow's
  action labels stay on screen after they are learned.
- Evidence: `opus:10-staging-title-portrait.png`,
  `opus:73-to-pond-a.png`, `opus:12-load-2.png`,
  `codex:staging-title.png`, `codex:portrait-touch-ranger-leg.png`

### P: Polished and detailed, no slop

| Id  | Merged | Opus | Codex | Criterion                       |
|-----|-------:|-----:|------:|---------------------------------|
| P1  |      3 |    3 |     5 | No placeholder                  |
| P2  |      4 |    4 |     5 | No slop                         |
| P3  |      4 |    4 |     5 | Every seen m², 360° orbit       |
| P4  |      4 |    4 |     5 | Physics works                   |
| P5  |      2 |    2 |     2 | Stability                       |
| P6  |      ? |    ? |     ? | Frame rate at phone size        |
| P7  |      4 |    3 |     5 | Sanity check of done            |

**P1 · No placeholder · 3.**

- Strength: The cabins, the hamlet, the NPCs, the elk and the crossbow
  are finished assets with real materials.
- Weakness: Stand-ins show: the beaver dam's sluice is a grey box with
  flat stripes, the lookout landing a bare white frame, the dam water
  flat white sheets, a faceted brown wedge sits by the porch, Gear is a
  line-art mannequin, and the ammunition icons are a modern assault
  rifle in a crossbow zone.
- Evidence: `opus:61-died2.png`, `opus:63-board.png`,
  `opus:52-aim-herd.png`, `opus:66-trade.png`,
  `codex:portrait-touch-cabin.png`, `codex:portrait-gear.png`

**P2 · No slop · 4.**

- Strength: The forest, the cabins, the people and the hands share one
  muted photoreal look, and the cabin's warm details feel placed for the
  stop you make.
- Weakness: The dam box, the white frames and the flat water break it,
  and the cliffs and canopy cards (hard edges, dither) are lower
  fidelity than the elk beside them, so the style drifts by asset. A
  stale elite title and a stuck quest toast add to it.
- Evidence: `opus:61-died2.png`, `opus:77-lookout.png`,
  `opus:59-reenter-desktop.png`, `codex:portrait-road-01.png`,
  `codex:desktop-stones-approach.png`

**P3 · Every seen m², 360° orbit · 4.**

- Strength: The cabins hold up from all sides in the 360° sweep at
  Hale's fire, and the big silhouettes read off the road, at the
  crossroads and in the clearing.
- Weakness: Up close the cliffs are pixel blocks, cabin interiors are
  black with clipping logs, the dam and pond water are flat planes,
  leaves fill the screen at the road edge, and chunky undergrowth
  repeats off the path.
- Evidence: `opus:18-sweep-board.png`, `opus:77-lookout.png`,
  `opus:74-interior.png`, `codex:portrait-road-01.png`,
  `codex:desktop-crossroads.png`

**P4 · Physics works · 4.**

- Strength: Doors swing, the player stands on slopes, the herd stays on
  the ground, porch rails are solid, and the proof climbs stairs and
  rides the cable on ordinary inputs.
- Weakness: The walk snagged on the mill cabin's corner and the ridge
  cliff, a server correction yanked the player 88 m back, elk walk
  through the player at the porch, and a branch card cuts into the
  first-person camera.
- Evidence: `opus:70-miller.png`, `opus:playlog.md`,
  `codex:portrait-cabin-approach.png`, `codex:portrait-cabin-porch.png`

**P5 · Stability · 2.**

- Strength: Staging loads in about 15 to 20 s and ran some 45 minutes
  without a page error; fresh guests can run, shoot and open menus.
- Weakness: Local wildshard dev at this SHA does not play:
  rock_ground/diffuse.jpg and nor_gl.jpg are asked for but only the _1k
  files are committed (404; staging's boot logs the same two 404s), then
  a fatal "Packs book unavailable (404)". On staging, talk flags are
  reverted so the main quest and the miller's errand soft-lock, a
  road-tile worker throws, and the server rubber-bands the player.
- Evidence: `opus:03-download-failed-portrait.png`,
  `opus:40-local-stuck.png`, `opus:30c-after.png`,
  `codex:local-boot-failure.png`, `codex:local-retry-final.png`,
  `codex:stage-console-quest.txt`

**P6 · Frame rate at phone size · ?.**

- Strength: Headless at 402×874 on the desktop tier under shared load:
  60 fps over 4 s, worst frame 17 ms, 165 draw calls, 3.58 M triangles,
  672 MB JS heap; the game has a phone tier.
- Weakness: 3.6 M triangles is heavy for a phone, and the phone tier and
  a real iPhone were not measured.
- Evidence: `opus:playlog.md`, `codex:staging-loading-progress.png`

**P7 · Sanity check of done · 4.**

- Strength: Fresh run: the pinned real-input proof goes from spawn
  through all three lanterns, the stag and the King (no hidden respawn)
  to dawn and the one-time bow, headless on the pinned engine. Death and
  restart work live ("Trampled by an Imperial Bull", RESPAWN NOW, full
  HP and bolts). A dawn sting and a "zone complete" caption ship, and
  the proof records quest:warden-done.
- Weakness: The live run to the boss fails at its first step on staging,
  and the zone-complete moment was never seen on screen. The respawn
  says "at the south gate" but puts you where you fell, next to the
  elite that killed you, and one portrait respawn card did not close.
- Evidence: `opus:42c-behind.png`, `opus:43-respawn.png`,
  `codex:portrait-respawn-stalled.png`, `codex:native-proof.log`,
  `codex:proof-results/warden.json`

## Category scores

| Category                               | Score | ? |
|----------------------------------------|------:|--:|
| G  Graphics                            |  5.50 | 0 |
| W  Good zone, good content, good world |  4.83 | 0 |
| M  Good and fun MMO                    |  4.17 | 0 |
| A  Well animated, well detailed        |  4.71 | 1 |
| U  UI and HUD well designed            |  4.80 | 1 |
| P  Polished and detailed, no slop      |  3.50 | 1 |
| **Overall**                            |  4.59 | 3 |

## Disagreements

Rows where the drafts differed by 3 or more, or one was `?`. A2, U4
and P6 were `?` in both drafts and stay `?`.

| Id  | Opus | Codex | Merged | Settled by                             |
|-----|-----:|------:|-------:|----------------------------------------|
| W3  |    2 |     6 |      5 | Code and proof: quest sound, staging   |
| W5  |    3 |     6 |      4 | Proof beats the King; elites accidents |
| W9  |    4 |     ? |      4 | Opus's 15 min game-clock table holds   |
| M12 |    3 |     ? |      3 | Played 45 min; boss unseen by both     |
| A8  |    5 |     ? |      5 | Herd frames in motion; no mount        |
| U1  |    4 |     7 |      5 | Codex's own card shot reads "Nalati"   |

- **W3 (2, 6 → 5).** The opus 2 scored a broken quest; the codex 6
  scored a proven one. The section above settles that the break is
  staging's: the chapter is data, and the pinned proof runs it from a
  fresh spawn on the page's own routes. The design (seven beats with
  reasons, a bow as payoff, side quests beside it) earns the top of
  the unplayed cap, less one: no side quest's turn-in was proven, and
  no player can run it on any reachable build today.
- **W5 (3, 6 → 4).** The King's three phases, tells, root rings and
  fog wall are in the data, and the proof beats him in ten hits. But
  neither reviewer saw him, and the rubric's "never fought by
  accident" fails in both drafts' play: Old Ironhide on the south
  road (codex) and the Imperial Bull at Hale's porch three times
  (opus), both shown in captures.
- **W9 (4, ? → 4).** The codex reviewer could not hold a continuous
  window. The opus table is a game-clock record over more than 15
  minutes, stitched from a portrait and a desktop session with tool
  pauses left out. Under the pilot's W9 anchor it holds: notices
  early, interactions when sought, no set piece.
- **M12 (3, ? → 3).** No one reached the boss in a browser, which is
  the codex case for `?`. The opus verdict rests on about 45 minutes
  of play across three sessions, and its reasons are the zone's own
  (elites on the porch, kills that never land, no levels, a shop with
  no prices), not only the staging fault. The codex verdict also puts
  the zone below the bar. Kept at 3, with the boss unseen said in the
  row.
- **A8 (5, ? → 5).** The codex reviewer caught no frame of a hare or
  a mount. The opus captures show herds grazing and moving across open
  ground (`opus:52-aim-herd.png`, `opus:63-board.png`), which is
  creature motion seen. There is no animal mount and the hoverboard
  is never seen, so the 5 rests on the herds alone.
- **U1 (4, 7 → 5).** The codex 7 praised the card art and a clean
  path to ENTER ZONE, but its own capture (`codex:pine-card.png`)
  shows the same defect the opus reviewer flagged: Pine's card is
  titled NALATI GRASSLANDS · ALPINE STEPPE. The shard's source never
  names Nalati, so the shell's card data is at fault, but it is the
  first thing a player reads about the zone. The card art is strong;
  the title screen itself is generic Wildshard.

## W9 timings

Game clock from the first step on the road (opus, portrait session 1,
then desktop session 4), tool pauses left out. The codex runs are
below it.

| Clock    | What                                        | Kind        |
|----------|---------------------------------------------|-------------|
| 0        | South road at dawn; chip "Find the ranger"  | notice      |
| +10 s    | Journal pages: White Deer, Red Deer         | notice      |
| +10 s    | Old Ironhide's elite bar                    | notice      |
| +27 s    | A sow on the road                           | notice      |
| +39 s    | Hit from out of view near the cabin         | event       |
| +52 s    | Another player at the cabin                 | notice      |
| +59 s    | New place: Ranger's Cabin; Hale at his fire | notice      |
| +89 s    | Talk to Hale; NEW QUEST toast               | interaction |
| +2 min   | Quest does not start; elk herd at the porch | fight       |
| +3–4 min | Imperial Bull fight, death, respawn         | fight       |
| +5 min   | New place: Beaver Dam                       | notice      |
| +7 min   | Hoverboard ride south                       | interaction |
| +8 min   | New place: Mill Hamlet; trade with Mott     | interaction |
| +9 min   | Brandt's errand (asked, then lost)          | interaction |
| +11 min  | Cabin door, dark interior                   | interaction |
| +13 min  | Pond lantern post and waterfall             | notice      |
| +15 min  | Stuck at the ridge cliff below the lookout  | none        |
| +17 min  | New place: King's Clearing                  | notice      |

| Codex run     | Window      | What                                     |
|---------------|-------------|------------------------------------------|
| Portrait 1    | 0:00–0:22   | Road, crags, smoking cabin, Ironhide     |
| Portrait 1    | 0:22–~0:34  | Gore Charge, death, respawn card stays   |
| Portrait 2    | 0:00–0:33   | Wildlife, cabin reveal, porch            |
| Portrait 2    | 0:33–~1:04  | Hale's six lines, accept; chip unchanged |
| Desktop       | 34 s clock  | Road and cabin again, then pause at lock |
| 15 min target | incomplete  | No continuous window held                |

A notice every 10–60 s early, then one every 1–3 min while
travelling; an interaction every 1–2 min when sought. **No set piece
in 15 minutes**: the quest beats do not fire on staging, and the elite
fights at the hub are accidents, not set pieces.

## Top five strengths

1. The Warden's Hollow: a real seven-beat arc (dam levers and missing
   glass, lookout flint, zipline, den, ghost stag, Antler King, dawn),
   each asking something different, with reasons and a bow as payoff,
   proven end to end by the pinned real-input journey.
2. The writing and the people: Hale, Brandt and Mott each have a voice,
   and Brandt and Hale are recognisable models.
3. The quarry: textured elk with full racks, rare coats and named elites
   with titles, and a crossbow that must be spanned, with a lever rifle
   and a longbow to earn.
4. The contract board: three pinned notices with checkboxes, a reward
   line, claimed/streak/best and "tear down ends your run", a good light
   MMO activity.
5. A living sky, a rich audio plan and a journal: a 12 min day and night
   with dawn fog and starry nights, 14 zoned ambience beds with day,
   night and boss music, and a hunter's journal and map with "?" pins
   that promise secrets.

## Top ten gaps (ranked by how much fixing each raises W and M)

1. The main quest never starts on staging: the room reverts
   talked:ranger and errand:asked within a second, so W3, W5, W12, M4,
   M6 and P7 collapse live. Republish at the pinned engine and run the
   warden journey against staging.
2. Local dev does not play at this SHA: rock_ground asks for diffuse.jpg
   and nor_gl.jpg, committed only as _1k files (staging logs the same
   404s), then "Packs book unavailable (404)". Nobody can walk the shard
   from the repo.
3. Elites camp the way in: Old Ironhide on the south road and the
   Imperial Bull and its herd on Hale's porch kill new players. No fight
   by accident and no enemies at spawn; make elites soft gates.
4. Kills do not land and fights are unfair: about 25 bolts over three
   fights made no kill, charges have no wind-up, and two or three bulls
   plus an elite attack at once. Telegraph the charge and cap attackers
   at two.
5. No levels: no XP, bands, con colours or "!" givers, so the KS and D32
   bar is missed outright.
6. No live payoff in a 15 min session: give the first session a
   reachable harvest, trade or lantern before the stop.
7. No third person: first person all the time, where D35 wants third
   person with first person on a drawn ranged weapon.
8. Shop with no prices and no sell: show the cost in hides, horn and
   resin, add a sell side and an upgrade worth buying.
9. No happening: add a forest-scale event with a signal seen from afar,
   a timer and a fail branch, and put the contract board on the map and
   minimap so it is found on foot.
10. Stand-ins and mislabels: the grey-box sluice, the white lookout
    frame, flat white water, assault-rifle ammo icons, and the zone card
    titled "Nalati Grasslands".

## Fix first

- P5 (2): local wildshard dev at 3aa1ff2 fails on the missing
  rock_ground/diffuse.jpg and nor_gl.jpg (404), then on "Packs book
  unavailable (404)".
- P5 (2): staging reverts talk flags, so the main quest and the miller's
  errand soft-lock at their first step; republish this content at the
  pinned engine and prove the warden journey on staging.
- Broken mechanic: the respawn card says "at the south gate" but puts
  you where you fell, next to the elite that killed you; one portrait
  respawn card did not close.
- Broken mechanic: elites (Old Ironhide, the Imperial Bull and its herd)
  wander onto the spawn road and the quest giver's porch.
- Broken mechanic: an elite's boss bar stays up after the fight is left
  (the Bull's bar at the King's clearing).
- Broken label: the zone select card names Pine Hollow "Nalati
  Grasslands · Alpine Steppe" (shell card data).
- Broken control: the portrait bag button sits under the minimap's hit
  area, and one landscape client blocks play with "Rotate to portrait".

## Verdict

Not a fun MMO zone at the bar today, though it has the bones of one.
Pine Hollow carries a written seven-beat lantern quest with a ghost
stag, an Antler King and dawn as the payoff, and the repo's own
real-input proof runs it end to end on the pinned engine. Around it sit
a miller and a trader with real voices, a contract board, fine elk, a
living sky and a deep audio plan. No player can reach that chapter
today. On staging the room reverts every talk flag, a mismatch between
the v0.1.111 shell and the older r19 cook rather than a flaw in the
quest, and local dev at this SHA fails on the zone's own missing
rock_ground textures. What a player does meet is the zone's own doing:
elites that kill you on the road and on the quest giver's porch,
untelegraphed charges and bolts that never land a kill, no levels, a
shop with no prices, first person only, and stand-ins (the grey-box
sluice, a white frame, flat white water) in a photoreal forest.
Republish at the pinned engine and fix the missing textures, then move
the elites off the hub and telegraph and cap the fights. Those alone
would move most of W and M two or three points.

## Launch

What worked, and what did not:

- **Staging (scored).** `https://staging.wildshard.io/` → Zone Select →
  Pine Hollow → ENTER ZONE, in agent-browser sessions
  (`zr-pine-hollow-wildshard-opus`, `zr-pine-hollow-wildshard-codex`),
  headless Chromium, muted, at 402×874, 874×402 and 1440×900. Headless
  pointer lock drops and opens the pause menu, which stops the game
  clock; the opus reviewer held it pinned from `helpers.js` in its
  scratch.
- **Proofs (codex).** In the archived `3aa1ff2` copy, after
  `pnpm exec wildshard dev src 5311` had built `out/pine-hollow`:
  `node --experimental-transform-types --test
  test/ci/warden-journey.test.mjs test/ci/population-journey.test.mjs`,
  then `den-`, `ranged-`, `pond-`, `ridge-` and `owned-journey` the
  same way (`owned-journey` passes when run alone).
- **Local dev (does not play).** `git archive origin/main` into a
  scratch folder with `node_modules` linked, then
  `pnpm exec wildshard dev src <port>` and
  `http://127.0.0.1:<port>/?skipintro`: it builds and serves, then
  stops on `rock_ground/diffuse.jpg` and `nor_gl.jpg` (404) and, with
  those patched in scratch, on "Packs book unavailable (404)".
- **Merger.** Settled from the drafts' captures, proofs and the
  shard's code; no server or browser was started for the merge.

```json
{
 "zone": "Pine Hollow",
 "side": "wildshard",
 "sha": "3aa1ff2a0d445d685dc6a5ac40704e70ff1b3969",
 "author": "merged",
 "scores": {
  "G1": 5,
  "G2": 6,
  "G3": 6,
  "G4": 5,
  "G5": 6,
  "G6": 5,
  "W1": 4,
  "W2": 6,
  "W3": 5,
  "W4": 5,
  "W5": 4,
  "W6": 5,
  "W7": 6,
  "W8": 5,
  "W9": 4,
  "W10": 5,
  "W11": 4,
  "W12": 5,
  "M1": 4,
  "M2": 1,
  "M3": 5,
  "M4": 4,
  "M5": 5,
  "M6": 4,
  "M7": 3,
  "M8": 5,
  "M9": 3,
  "M10": 7,
  "M11": 6,
  "M12": 3,
  "A1": 4,
  "A2": null,
  "A3": 4,
  "A4": 6,
  "A5": 4,
  "A6": 6,
  "A7": 4,
  "A8": 5,
  "U1": 5,
  "U2": 5,
  "U3": 5,
  "U4": null,
  "U5": 5,
  "U6": 5,
  "U7": 6,
  "U8": 5,
  "U9": 4,
  "U10": 4,
  "U11": 4,
  "P1": 3,
  "P2": 4,
  "P3": 4,
  "P4": 4,
  "P5": 2,
  "P6": null,
  "P7": 4
 },
 "opus": {
  "G1": 5,
  "G2": 5,
  "G3": 6,
  "G4": 5,
  "G5": 6,
  "G6": 4,
  "W1": 4,
  "W2": 6,
  "W3": 2,
  "W4": 5,
  "W5": 3,
  "W6": 5,
  "W7": 5,
  "W8": 5,
  "W9": 4,
  "W10": 5,
  "W11": 5,
  "W12": 4,
  "M1": 5,
  "M2": 1,
  "M3": 5,
  "M4": 3,
  "M5": 4,
  "M6": 3,
  "M7": 3,
  "M8": 5,
  "M9": 3,
  "M10": 7,
  "M11": 6,
  "M12": 3,
  "A1": 4,
  "A2": null,
  "A3": 4,
  "A4": 6,
  "A5": 4,
  "A6": 7,
  "A7": 5,
  "A8": 5,
  "U1": 4,
  "U2": 5,
  "U3": 6,
  "U4": null,
  "U5": 5,
  "U6": 6,
  "U7": 6,
  "U8": 5,
  "U9": 3,
  "U10": 4,
  "U11": 5,
  "P1": 3,
  "P2": 4,
  "P3": 4,
  "P4": 4,
  "P5": 2,
  "P6": null,
  "P7": 3
 },
 "codex": {
  "G1": 6,
  "G2": 7,
  "G3": 7,
  "G4": 6,
  "G5": 6,
  "G6": 6,
  "W1": 4,
  "W2": 6,
  "W3": 6,
  "W4": 6,
  "W5": 6,
  "W6": 5,
  "W7": 6,
  "W8": 6,
  "W9": null,
  "W10": 5,
  "W11": 4,
  "W12": 6,
  "M1": 3,
  "M2": 0,
  "M3": 5,
  "M4": 4,
  "M5": 6,
  "M6": 4,
  "M7": 4,
  "M8": 6,
  "M9": 4,
  "M10": 8,
  "M11": 6,
  "M12": null,
  "A1": 4,
  "A2": null,
  "A3": 5,
  "A4": 6,
  "A5": 4,
  "A6": 6,
  "A7": 4,
  "A8": null,
  "U1": 7,
  "U2": 6,
  "U3": 4,
  "U4": null,
  "U5": 5,
  "U6": 5,
  "U7": 6,
  "U8": 5,
  "U9": 4,
  "U10": 4,
  "U11": 4,
  "P1": 5,
  "P2": 5,
  "P3": 5,
  "P4": 5,
  "P5": 2,
  "P6": null,
  "P7": 5
 },
 "notes": {
  "G1": {
   "s": "At its best it is a believable boreal forest: log cabins with mossy roofs and chimney smoke, dawn haze down the south road, an unbroken horizon of pines and pale crags, old-growth trunks round the King's clearing. Dry needles, wood and gravel read at player height, and the PBR elk and the miller are on style for photoreal.",
   "w": "No wow from the first frame: the spawn is a flat road between thin pines, more open sky and bare road than a focal reveal. Up close it drops to card-like tree crowns with hard edges and dither, sparse tiled grass clumps, low-res cliffs and flat white water sheets: a competent asset forest, not a style nailed.",
   "e": "tmp/zone-review/pine-hollow-wildshard-opus/shots/13-spawn-portrait.png, tmp/zone-review/pine-hollow-wildshard-opus/shots/16c-ranger-cabin.png, tmp/zone-review/pine-hollow-wildshard-opus/shots/82-clearing.png, tmp/zone-review/pine-hollow-wildshard-opus/shots/77-lookout.png, tmp/zone-review/pine-hollow-wildshard-opus/shots/57-leg-c.png, tmp/zone-review/pine-hollow-wildshard-codex/portrait-opening-live.png, tmp/zone-review/pine-hollow-wildshard-codex/portrait-touch-ranger-leg.png"
  },
  "G2": {
   "s": "The built places are dense: Hale's cabin with layered logs, plank trim, a door latch, a hanging lantern, fire, pot and firewood; the mill hamlet with barrels, a stone chimney, porch rails and a lit lantern; Mott's counter with a shutter and crates. Gravel, cloth, rope and walnut read as distinct materials.",
   "w": "Between the places the ground is one dirt texture under evenly spaced, plainly repeating grass islands. The dam's sluice is a plain grey box, some near prop faces flatten into untextured polygons, and the cliffs blur into pixel blocks at arm's length.",
   "e": "tmp/zone-review/pine-hollow-wildshard-opus/shots/69-mill.png, tmp/zone-review/pine-hollow-wildshard-opus/shots/71-brandt.png, tmp/zone-review/pine-hollow-wildshard-opus/shots/64-trader.png, tmp/zone-review/pine-hollow-wildshard-opus/shots/61-died2.png, tmp/zone-review/pine-hollow-wildshard-codex/portrait-hale-reading.png, tmp/zone-review/pine-hollow-wildshard-codex/portrait-touch-cabin.png, tmp/zone-review/pine-hollow-wildshard-codex/portrait-road-01.png"
  },
  "G3": {
   "s": "A real 12 min day-night cycle with golden dusk, a starry night, low dawn fog, sun haze and soft shadows that sit cabins and animals on the ground. Cool light between the firs and the hearth's warm source make the ranger's porch read as lived in.",
   "w": "Bloom and haze wash out the dam and pond by day, a cabin interior is near black, and at night the sky goes deep blue while the ground stays lit flat. On phone, bright white highlights, foliage dithering and bright airborne flecks fight the quiet palette.",
   "e": "tmp/zone-review/pine-hollow-wildshard-opus/shots/51-desktop.png, tmp/zone-review/pine-hollow-wildshard-opus/shots/47-pitch.png, tmp/zone-review/pine-hollow-wildshard-opus/shots/74-interior.png, tmp/zone-review/pine-hollow-wildshard-opus/shots/59-reenter-desktop.png, tmp/zone-review/pine-hollow-wildshard-codex/portrait-hale.png, tmp/zone-review/pine-hollow-wildshard-codex/portrait-opening-live.png"
  },
  "G4": {
   "s": "The road north frames the crossroads, the smoking cabin and the lookout; the near pines part to show the cabin and the road together; the clearing is framed by giant trunks and standing stones, and the pond view has the waterfall as its focal point.",
   "w": "From the zone's edges you see the world grid: a glowing boundary and grey neighbouring plots. Near the ridge the cliff is a smeared texture and the lookout landing a bare white frame; off the trail a leaf card can cover the whole view, and porch rails fill the sightline before the ranger reads.",
   "e": "tmp/zone-review/pine-hollow-wildshard-opus/shots/52-aim-herd.png, tmp/zone-review/pine-hollow-wildshard-opus/shots/76-pond-water.png, tmp/zone-review/pine-hollow-wildshard-opus/shots/81-landscape.png, tmp/zone-review/pine-hollow-wildshard-opus/shots/79-map-desktop.png, tmp/zone-review/pine-hollow-wildshard-codex/portrait-road-02.png, tmp/zone-review/pine-hollow-wildshard-codex/portrait-cabin-approach.png"
  },
  "G5": {
   "s": "The places read apart: open pine meadow and the low south road, the cabin's timber and smoke, the old-growth clearing with huge red trunks and standing stones, the pond and waterfall under a grey cliff, the rocky ridge, the hamlet glade.",
   "w": "The meadows, the hamlet and the routes between share the same yellow dirt, grass and tree cards, so most of the walk looks alike. The bear cave and the islet were not reached by hand; the lookout and den rest on the proof's travel.",
   "e": "tmp/zone-review/pine-hollow-wildshard-opus/shots/82-clearing.png, tmp/zone-review/pine-hollow-wildshard-opus/shots/76-pond-water.png, tmp/zone-review/pine-hollow-wildshard-opus/shots/68-hamlet-b.png, tmp/zone-review/pine-hollow-wildshard-opus/shots/78-ridge.png, tmp/zone-review/pine-hollow-wildshard-codex/desktop-entry.png, tmp/zone-review/pine-hollow-wildshard-codex/desktop-stones-approach.png"
  },
  "G6": {
   "s": "Feedback exists: red directional arcs for attackers off screen, a red hit marker, MISS and damage numbers, blood decals, a bright track in the grass on the Bull's charge. Warm firelight, sparks and chimney smoke at the cabin and fireflies by the pond fit the hunt.",
   "w": "Hit effects are flat red marks with no impact burst, and the charge strip and orange particles look more graphic than the terrain. The waterfall is a white smear and the pond a flat white plane. Rain is in the data and in the proof's sim but never fell in about 45 minutes of live play; the King's effects were not seen.",
   "e": "tmp/zone-review/pine-hollow-wildshard-opus/shots/45-shoot-bull.png, tmp/zone-review/pine-hollow-wildshard-opus/shots/46-elk-board.png, tmp/zone-review/pine-hollow-wildshard-opus/shots/76-pond-water.png, tmp/zone-review/pine-hollow-wildshard-codex/portrait-hale.png, tmp/zone-review/pine-hollow-wildshard-codex/desktop-pond-trail.png, tmp/zone-review/pine-hollow-wildshard-codex/proof-results/population.json"
  },
  "W1": {
   "s": "You spawn at dawn on the south road with one chip, \"Find the ranger · 197 m\", and an arrow; the road and the cabin's smoke lead straight to Hale, whose opening (\"Easy. You are not one of them.\") and his story of antlers of light are a real hook.",
   "w": "Elites sit on the way in: Old Ironhide and a boar hit the player on the road (codex's first run died there), and the Imperial Bull and its herd kill a new player on Hale's porch. On staging, talking to Hale pops NEW QUEST but the chip stays \"Find the ranger\" and talking again restarts his intro (a staging fault; see \"The main quest on staging\").",
   "e": "tmp/zone-review/pine-hollow-wildshard-opus/shots/13-spawn-portrait.png, tmp/zone-review/pine-hollow-wildshard-opus/shots/20-hale-dialogue.png, tmp/zone-review/pine-hollow-wildshard-opus/shots/22b-after-esc.png, tmp/zone-review/pine-hollow-wildshard-opus/shots/42c-behind.png, tmp/zone-review/pine-hollow-wildshard-codex/portrait-road-02.png, tmp/zone-review/pine-hollow-wildshard-codex/portrait-death.png, tmp/zone-review/pine-hollow-wildshard-codex/portrait-cabin-door.png"
  },
  "W2": {
   "s": "A lot of zone: south gate, crossroads, ranger's cabin, beaver dam, pond and waterfall, fire lookout and zipline, mill hamlet, hunting lodge, King's clearing, bear cave. Four game species with rare coats, named elites, night thralls and a boss; the journal counts 11 beasts, 5 elites, 18 places and 7 trophies, and the proof crosses waterworks, lookout and den as one chapter.",
   "w": "No level bands spread it out, and many points are visible long before the game gives a reason to go. Between the named places the forest is filler walk.",
   "e": "tmp/zone-review/pine-hollow-wildshard-opus/shots/26-bag-board.png, tmp/zone-review/pine-hollow-wildshard-opus/shots/79-map-desktop.png, tmp/zone-review/pine-hollow-wildshard-opus/shots/24-journal-board.png, tmp/zone-review/pine-hollow-wildshard-codex/desktop-crossroads.png, tmp/zone-review/pine-hollow-wildshard-codex/proof-results/warden.json"
  },
  "W3": {
   "s": "The Warden's Hollow is a seven-beat main quest (dam puzzle and missing glass, lookout flint, zipline, den, ghost stag, Antler King, dawn) with written reasons and the Warden's Longbow as its payoff; the miller's night errand, Mott's swaps and the lodge notices sit beside it. The pinned real-input proof, which writes no flag, earns all three lanterns from a fresh spawn, follows the stag, kills the King, sees dawn and claims the bow.",
   "w": "No player can run it today: on staging the talk flags (talked:ranger, errand:asked) are reverted within a second, so the chip never moves and the miller's errand is lost the same way, and local dev at this SHA does not boot. Neither reviewer proved a side quest's turn-in.",
   "e": "tmp/zone-review/pine-hollow-wildshard-opus/shots/30c-after.png, tmp/zone-review/pine-hollow-wildshard-opus/shots/31b.png, tmp/zone-review/pine-hollow-wildshard-opus/shots/71-brandt.png, tmp/zone-review/pine-hollow-wildshard-opus/playlog.md, tmp/zone-review/pine-hollow-wildshard-codex/portrait-cabin-door.png, tmp/zone-review/pine-hollow-wildshard-codex/native-proof.log, tmp/zone-review/pine-hollow-wildshard-codex/proof-results/warden.json, ~/projects/games/wildshard/shard-pine-hollow/src/generators/wardensHollow.ts"
  },
  "W4": {
   "s": "Species read apart by silhouette (red deer, white deer, hinds, bull elk, royal bull, sow, boar, bear), with white, piebald and old variants in the population proof, night thralls, and named elites with titles (\"Seven by Seven\", \"Terror of the Hollow\"). The proof harvests deer and fights the named sow on the den approach.",
   "w": "The elites are not soft gates: Old Ironhide meets you on the south road and the Imperial Bull roams the hub at the ranger's cabin. Bull herds gang up two and three at a time, and nothing is banded by level or con colour.",
   "e": "tmp/zone-review/pine-hollow-wildshard-opus/shots/15-road-b.png, tmp/zone-review/pine-hollow-wildshard-opus/shots/17-talk-ranger.png, tmp/zone-review/pine-hollow-wildshard-opus/shots/45-shoot-bull.png, tmp/zone-review/pine-hollow-wildshard-opus/shots/54a.png, tmp/zone-review/pine-hollow-wildshard-codex/portrait-road-02.png, tmp/zone-review/pine-hollow-wildshard-codex/proof-results/population.json"
  },
  "W5": {
   "s": "The Antler King is built as a set piece: three phases (The Warden, Lanterns Fall, The Last Light), sweeps and stomps with tells, root rings, summoned thralls and a fog wall round the ring of stones; the proof beats him in ten hits with no hidden respawn. Named elites get full boss bars with titles, and Ironhide has a Gore Charge callout.",
   "w": "Nobody saw the King: night never came in nine real minutes in the ring, and the quest that leads there never starts on staging. The elites actually met were fought by accident: Ironhide on the south road and the Imperial Bull three times at the ranger's porch.",
   "e": "~/projects/games/wildshard/shard-pine-hollow/src/data/bossEncounter.json, ~/projects/games/wildshard/shard-pine-hollow/src/generators/kingFight.ts, tmp/zone-review/pine-hollow-wildshard-opus/shots/84-ring-wait-end.png, tmp/zone-review/pine-hollow-wildshard-opus/shots/42c-behind.png, tmp/zone-review/pine-hollow-wildshard-codex/portrait-death.png, tmp/zone-review/pine-hollow-wildshard-codex/proof-results/warden.json"
  },
  "W6": {
   "s": "The lodge's contract board is a good light activity: three notices (venison, a rare coat, cull the moss-grown) with checkboxes, a reward line, claimed/streak/best counts and \"tear down ends your run\". Add the miller's millrace at night, the elite hunts, and the den and King fights that the proofs show need range and timing.",
   "w": "The board was opened only through the shard's debug helpers, never found on foot, and its three jobs are all \"take targets, claim a counter\". No contract was filled live, there are no arenas or waves, and the night errand died with the staging flag fault.",
   "e": "tmp/zone-review/pine-hollow-wildshard-opus/shots/72-board.png, tmp/zone-review/pine-hollow-wildshard-opus/shots/71-brandt.png, tmp/zone-review/pine-hollow-wildshard-codex/portrait-board.png, tmp/zone-review/pine-hollow-wildshard-codex/native-proof-extra.log"
  },
  "W7": {
   "s": "The hoverboard (H) is a quick traversal toy, and the proof drains the dam with two levers, climbs the fire lookout for the flint and rides a 16.4 s zipline down. A canoe, 30 amber resin drops, 8 carved tokens and a hunter's journal of sketches exist, and cabin doors open.",
   "w": "The best peaceful toys are ordered gates in the main quest, out of reach live. The walk to the lookout from the pond side dead-ended at a cliff face; the zipline is one-way and the dam has one solution.",
   "e": "tmp/zone-review/pine-hollow-wildshard-opus/shots/63-board.png, tmp/zone-review/pine-hollow-wildshard-opus/shots/77-lookout.png, tmp/zone-review/pine-hollow-wildshard-opus/shots/74-interior.png, tmp/zone-review/pine-hollow-wildshard-codex/native-proof-traversal.log, tmp/zone-review/pine-hollow-wildshard-codex/proof-results/warden.json"
  },
  "W8": {
   "s": "The map hints at secrets with \"?\" pins all over the zone, the journal counts places (2/18) and a trophy wall fills as you hunt. Amber resin turns up off the road and lands in the pack by name, and the data holds a hidden log (\"smells of rain and old resin\").",
   "w": "The \"?\" pins all look alike and say nothing of what or how, Finds cards stay \"?\" even when close, and resin can be picked up on a sprint with no clue what it was or what it pays. Little was found by walking past.",
   "e": "tmp/zone-review/pine-hollow-wildshard-opus/shots/79-map-desktop.png, tmp/zone-review/pine-hollow-wildshard-opus/shots/25-map-portrait.png, tmp/zone-review/pine-hollow-wildshard-opus/shots/24-journal-board.png, tmp/zone-review/pine-hollow-wildshard-codex/portrait-pack.png, tmp/zone-review/pine-hollow-wildshard-codex/portrait-finds.png"
  },
  "W9": {
   "s": "Notices come fast in the first three minutes (journal pages, Ironhide's bar, a sow, another player, the cabin reveal), then a new place every one to two minutes of travel. An interaction comes every one to two minutes when sought (Hale, Mott, Brandt, a door).",
   "w": "No set piece in 15 minutes, because the quest beats do not fire on staging. Elite bars and herd fights at the hub repeat until they are noise. The opus timing is stitched from two sessions; codex could not hold a 15 min window.",
   "e": "W9 table below, tmp/zone-review/pine-hollow-wildshard-opus/playlog.md, tmp/zone-review/pine-hollow-wildshard-codex/w9-play.md"
  },
  "W10": {
   "s": "Roads read and lead to places: the south road to the crossroads, the cabin, the hamlet and the pond, with the minimap trail matching; the proof walks stairs, cable, pond approach and den on ordinary movement.",
   "w": "The walk snagged on the mill cabin's corner and the ridge cliff, the way up to the lookout is not clear from the pond side, and the porch rail blocks a straight walk to Hale's door. A server correction snapped the player back 88 m on staging.",
   "e": "tmp/zone-review/pine-hollow-wildshard-opus/shots/70-miller.png, tmp/zone-review/pine-hollow-wildshard-opus/shots/77-lookout.png, tmp/zone-review/pine-hollow-wildshard-opus/playlog.md, tmp/zone-review/pine-hollow-wildshard-codex/portrait-cabin-porch.png, tmp/zone-review/pine-hollow-wildshard-codex/native-proof-traversal.log"
  },
  "W11": {
   "s": "The world turns: a 12 min day and night with night-only thralls, the King and the stag by night, the miller's millrace after dark, and a contract streak that tearing down breaks. The cabin's smoke column is a real signal from afar, and the proof shows Hale's watch running day into night.",
   "w": "No happening with a visible timer and a fail branch was played, no event signal was seen from afar (the lanterns stay dark), and the clearest live warning was an elite's charge callout after the player had walked into it.",
   "e": "tmp/zone-review/pine-hollow-wildshard-opus/shots/47-pitch.png, tmp/zone-review/pine-hollow-wildshard-opus/shots/51-desktop.png, tmp/zone-review/pine-hollow-wildshard-opus/shots/72-board.png, tmp/zone-review/pine-hollow-wildshard-codex/portrait-road-02.png, ~/projects/games/wildshard/shard-pine-hollow/src/data/nightDirector.json"
  },
  "W12": {
   "s": "The pillars are its own: three dark lanterns, a fog out of the old-growth, a pale stag that leads you at night, an Antler King in a ring of stones and dawn as the payoff, inside a hunting premise the lantern folklore reinforces. The proof reaches every one of them.",
   "w": "On staging a player meets none of the signature beats: what they meet is a forest with a trader and bull elk on the porch, so the identity rests on environment and dialogue.",
   "e": "~/projects/games/wildshard/shard-pine-hollow/src/generators/wardensHollow.ts, tmp/zone-review/pine-hollow-wildshard-opus/shots/82-clearing.png, tmp/zone-review/pine-hollow-wildshard-codex/portrait-hale-reading.png, tmp/zone-review/pine-hollow-wildshard-codex/proof-results/warden.json"
  },
  "M1": {
   "s": "Another player (a Guest at the cabin) was seen, with chat and voice; herds graze and move, elites roam, chimneys smoke, and ravens, an owl and woodpeckers have calls. The population proof shows animals moving and sheltering in rain.",
   "w": "The three NPCs stand still at their posts day and night, no event ran without the player, and chat was empty in the guest sessions.",
   "e": "tmp/zone-review/pine-hollow-wildshard-opus/shots/16c-ranger-cabin.png, tmp/zone-review/pine-hollow-wildshard-opus/shots/52-aim-herd.png, tmp/zone-review/pine-hollow-wildshard-codex/desktop-entry.png, tmp/zone-review/pine-hollow-wildshard-codex/proof-results/population.json"
  },
  "M2": {
   "s": "Creature nameplates and elite tiers with titles and skulls mark danger by kind.",
   "w": "There are no levels: no kill XP, player level, bands, con colours or level-based \"!\" givers, live or in the proof. Pine progresses by weapons, trophies and finishes only, so the D32 bar is missed outright.",
   "e": "tmp/zone-review/pine-hollow-wildshard-opus/shots/45-shoot-bull.png, tmp/zone-review/pine-hollow-wildshard-opus/shots/26-bag-board.png, tmp/zone-review/pine-hollow-wildshard-codex/portrait-gear.png, tmp/zone-review/pine-hollow-wildshard-codex/proof-results/warden.json"
  },
  "M3": {
   "s": "A hub of sorts: Hale at his cabin, and the mill hamlet with Brandt (errand), Mott (swaps) and the hunting lodge's contract board, each with a written voice.",
   "w": "The hub is unsafe (an elite herd on the cabin porch) and split between an isolated porch and the hamlet; the board is hard to find, and the givers have no markers overhead.",
   "e": "tmp/zone-review/pine-hollow-wildshard-opus/shots/71-brandt.png, tmp/zone-review/pine-hollow-wildshard-opus/shots/65-mott.png, tmp/zone-review/pine-hollow-wildshard-opus/shots/72-board.png, tmp/zone-review/pine-hollow-wildshard-opus/shots/42c-behind.png, tmp/zone-review/pine-hollow-wildshard-codex/portrait-hale-reading.png, tmp/zone-review/pine-hollow-wildshard-codex/portrait-board.png"
  },
  "M4": {
   "s": "Talking works (paged lines, an E prompt, the speaker's name), the trade panel opens, the chip tracks a distance and arrow, and the map has an objective drop-down. The proof accepts the quest, tracks the lanterns, trades venison and resin for cartridges and claims the reward once.",
   "w": "On staging accept does not stick, so tracking and turn-in never happen live. The shop shows only NEED MORE or FULL with no prices and no sell side, and nobody posted in chat.",
   "e": "tmp/zone-review/pine-hollow-wildshard-opus/shots/30c-after.png, tmp/zone-review/pine-hollow-wildshard-opus/shots/66-trade.png, tmp/zone-review/pine-hollow-wildshard-opus/shots/66b-trade-item.png, tmp/zone-review/pine-hollow-wildshard-codex/portrait-shop-item.txt, tmp/zone-review/pine-hollow-wildshard-codex/proof-results/warden.json"
  },
  "M5": {
   "s": "A barter economy fits the place: hides, horn, venison, amber resin and lodge ribbons swap for bolts, pitch bolts, broadheads, cartridges and finishes. In the proof two deer and a resin take cartridges from 10 to 24 and the King pays the Warden's Longbow; resin dropped live.",
   "w": "The only everyday sink is ammo, with finishes for collectors; there is no upgrade ladder and no sell. The counter never states a cost, the cartridges and rifle finish wear an assault-rifle icon, and no kill landed live, so no drop was seen.",
   "e": "tmp/zone-review/pine-hollow-wildshard-opus/shots/66-trade.png, tmp/zone-review/pine-hollow-wildshard-opus/shots/72-board.png, tmp/zone-review/pine-hollow-wildshard-codex/portrait-pack.png, tmp/zone-review/pine-hollow-wildshard-codex/proof-results/warden.json, ~/projects/games/wildshard/shard-pine-hollow/src/generators/trades.ts"
  },
  "M6": {
   "s": "The loop is designed and proven headless: hunt, harvest, trade, earn the lever rifle, take the den and the King, win the Warden's Longbow; the lodge adds claims and streaks.",
   "w": "In live play the loop never closed: no kill landed for a reward, the quest stalled, nothing got stronger, and neither reviewer's 15 min session ended on a payoff.",
   "e": "tmp/zone-review/pine-hollow-wildshard-opus/shots/46-elk-board.png, tmp/zone-review/pine-hollow-wildshard-opus/shots/62-bull-1.png, tmp/zone-review/pine-hollow-wildshard-codex/portrait-death.png, tmp/zone-review/pine-hollow-wildshard-codex/proof-results/warden.json"
  },
  "M7": {
   "s": "Good parts: a crossbow that must be spanned (R), lock-on, damage numbers, MISS, red arcs to attackers off screen and a named Gore Charge callout; the den and King proofs need range and timing.",
   "w": "Not fair: two or three bull elk plus an elite at once, charges with no wind-up (the shard's README lists \"untelegraphed charges\"), boar damage before the attacker is in view. About 25 bolts over three fights made no kill, and deaths came from behind at the quest giver's door.",
   "e": "tmp/zone-review/pine-hollow-wildshard-opus/shots/46-elk-board.png, tmp/zone-review/pine-hollow-wildshard-opus/shots/43b.png, tmp/zone-review/pine-hollow-wildshard-opus/shots/42c-behind.png, tmp/zone-review/pine-hollow-wildshard-codex/portrait-touch-ranger-leg.png, tmp/zone-review/pine-hollow-wildshard-codex/portrait-death.png"
  },
  "M8": {
   "s": "Walking and sprinting are brisk (about 7 m/s; 141 m in 20.7 s on desktop), the hoverboard on H is quick and smooth over grass, doors open with E, and the proof climbs the lookout and rides the cable.",
   "w": "No animal mount. The walk caught on wall corners and the cliff, a server correction rubber-banded the player 88 m, backing up has a sharp speed change, and the portrait hover button sits on the far left edge.",
   "e": "tmp/zone-review/pine-hollow-wildshard-opus/shots/63-board.png, tmp/zone-review/pine-hollow-wildshard-opus/playlog.md, tmp/zone-review/pine-hollow-wildshard-codex/clocked-play.log, tmp/zone-review/pine-hollow-wildshard-codex/portrait-touch-geometry.json, tmp/zone-review/pine-hollow-wildshard-codex/native-proof-traversal.log"
  },
  "M9": {
   "s": "First person with a crossbow reads well for aiming: mouse look is smooth, the sights stay raised after a click, and lock-on (Z or middle mouse) with Follow, Gentle or Off and a look speed are in Controls.",
   "w": "It is first person all the time, never third person, so D35's swap to first person on a drawn ranged weapon cannot happen (a miss under the pilot anchor). Right-click aim as a toggle was not proven, and it stays dead until pointer lock is captured, with no feedback.",
   "e": "tmp/zone-review/pine-hollow-wildshard-opus/shots/28-controls.png, tmp/zone-review/pine-hollow-wildshard-opus/shots/37-shot1.png, tmp/zone-review/pine-hollow-wildshard-codex/controls.png, tmp/zone-review/pine-hollow-wildshard-codex/desktop-pond-ads.png"
  },
  "M10": {
   "s": "Coverage is broad: 14 zoned ambience beds (hollow, forest, old-growth, pond, creek, waterfall, ridge, cave, mill, cabin interior, dawn, night, night fog, rain), calm and tension music for day and night, boss stems by phase, stings for dawn, death and pickups, NPC barks, creature calls, King roars and stomps, and lever, longbow and zipline sounds.",
   "w": "Music follows time and fight more than place, with no regional themes. Not heard: loudness, placement, weight and the mix are Jake's to judge.",
   "e": "~/projects/games/wildshard/shard-pine-hollow/src/static/assets/pine-hollow/sfx/sfx.json, ~/projects/games/wildshard/shard-pine-hollow/src/static/assets/pine-hollow/music/pine-hollow-piano/music.json, ~/projects/games/wildshard/shard-pine-hollow/src/data/audioSource.json"
  },
  "M11": {
   "s": "Day and night on a 12 min cycle was seen, and the population proof crosses natural rain with animals sheltering. Reasons to return: the contract streak, 30 resin, 8 tokens, 19 feats, a 7-trophy wall of rare coats, the journal and skins.",
   "w": "Rain never fell in live play, there is no shared event timer or group reason, several return loops lead back to the same hunt counter, and none was played through a repeat.",
   "e": "tmp/zone-review/pine-hollow-wildshard-opus/shots/51-desktop.png, tmp/zone-review/pine-hollow-wildshard-opus/shots/24-journal-board.png, tmp/zone-review/pine-hollow-wildshard-codex/proof-results/population.json, tmp/zone-review/pine-hollow-wildshard-codex/portrait-board.png, ~/projects/games/wildshard/shard-pine-hollow/src/data/forestWeather.json"
  },
  "M12": {
   "s": "The forest, the miller, the contract board and a proven dawn payoff with a distinctive bow make you want it to work.",
   "w": "Neither reviewer reached the boss in a browser. On what was played (a quest that will not start on staging, elites on the porch, kills that never land, no levels, a shop with no prices) neither would queue another zone on its strength.",
   "e": "tmp/zone-review/pine-hollow-wildshard-opus/playlog.md, tmp/zone-review/pine-hollow-wildshard-codex/desktop-frozen-after.json, tmp/zone-review/pine-hollow-wildshard-codex/proof-results/warden.json"
  },
  "A1": {
   "s": "The first-person crossbow has a wood stock, steel prod and cord, with textured sleeves and gloved fingers, and its silhouette changes clearly between hip and sights.",
   "w": "First person only, so no body or gear shows, and the Gear screen is a wireframe mannequin. The crossbow is low-poly with flat-shaded parts, and the fingers are simple up close.",
   "e": "tmp/zone-review/pine-hollow-wildshard-opus/shots/37-shot1.png, tmp/zone-review/pine-hollow-wildshard-opus/shots/26-bag-board.png, tmp/zone-review/pine-hollow-wildshard-codex/portrait-gear.png, tmp/zone-review/pine-hollow-wildshard-codex/desktop-pond-ads.png"
  },
  "A2": {
   "s": "Sprint, steps and jump respond, the view has some weapon bob, and the proof's stair route shows vertical movement works.",
   "w": "No body is ever seen (first person only), so starts, stops, turns, feet on slopes and climbs cannot be judged.",
   "e": "tmp/zone-review/pine-hollow-wildshard-codex/clocked-play.log, tmp/zone-review/pine-hollow-wildshard-codex/native-proof-traversal.log"
  },
  "A3": {
   "s": "The crossbow swings into sights, tilts and spans on reload (SPANNING, then LOADED) with an immediate ammo change, and hits draw red markers and numbers.",
   "w": "No visible kick or hit-stop, no hit reaction on the elk and no death was caught live; the proof's kill receipts cover outcomes, not animation.",
   "e": "tmp/zone-review/pine-hollow-wildshard-opus/shots/46-elk-board.png, tmp/zone-review/pine-hollow-wildshard-opus/shots/45-shoot-bull.png, tmp/zone-review/pine-hollow-wildshard-codex/desktop-stones-shot.png"
  },
  "A4": {
   "s": "The elk are the best things in the zone: coat texture, a full rack, a pale rump. The royal bull and the bull read apart, the heavy boar and long-legged elk read as different quarry, and coat and antler variants show within species.",
   "w": "Old Ironhide reads as a dark blob at range and bars often show before the body; at a metre the elk coat smears. The bear's and the King's models were not seen live.",
   "e": "tmp/zone-review/pine-hollow-wildshard-opus/shots/54a.png, tmp/zone-review/pine-hollow-wildshard-opus/shots/59-reenter-desktop.png, tmp/zone-review/pine-hollow-wildshard-opus/shots/17-talk-ranger.png, tmp/zone-review/pine-hollow-wildshard-codex/desktop-pond-trail.png, tmp/zone-review/pine-hollow-wildshard-codex/proof-results/population.json"
  },
  "A5": {
   "s": "Elk graze, walk and close at a trot and herds move together; Ironhide's Gore Charge callout and the Bull's directional streak warn of a change, and animals move to shelter in the proof's rain.",
   "w": "Charges come with no wind-up either reviewer could see (the README lists \"untelegraphed charges\"), and no hit flinch or death was seen.",
   "e": "tmp/zone-review/pine-hollow-wildshard-opus/shots/44-turn-right.png, tmp/zone-review/pine-hollow-wildshard-opus/shots/61-died2.png, ~/projects/games/wildshard/shard-pine-hollow/src/README.md, tmp/zone-review/pine-hollow-wildshard-codex/portrait-cabin-approach.png"
  },
  "A6": {
   "s": "Brandt is well made and recognisable: flat cap, grey beard, rolled sleeves, braces and an apron. Hale's broad hat, white beard and long brown coat give a silhouette that reads at his porch without the label.",
   "w": "Hale's face and hands are coarse at conversation distance next to the wall materials behind him, and Mott was seen only small or in shadow behind his window.",
   "e": "tmp/zone-review/pine-hollow-wildshard-opus/shots/71-brandt.png, tmp/zone-review/pine-hollow-wildshard-opus/shots/64-trader.png, tmp/zone-review/pine-hollow-wildshard-codex/portrait-hale.png, tmp/zone-review/pine-hollow-wildshard-codex/desktop-hale.png"
  },
  "A7": {
   "s": "Brandt gestures with an open hand as he talks, Hale has a speaking state, and the NPCs idle.",
   "w": "No routines: all three stand at one spot day and night, and Hale's talk is mostly a posed figure with typed lines and little reaction.",
   "e": "tmp/zone-review/pine-hollow-wildshard-opus/shots/71-brandt.png, tmp/zone-review/pine-hollow-wildshard-codex/portrait-hale-reading.png, tmp/zone-review/pine-hollow-wildshard-codex/desktop-hale.png"
  },
  "A8": {
   "s": "The wild animals move as herds over open ground, grazing and trotting, with a pale rump and rack that read at range; hares, ravens, an owl and woodpeckers are in the shard.",
   "w": "There is no animal mount, the hoverboard is never seen in first person, and no frame of a hare or bird was caught, so the score rests on the herds alone.",
   "e": "tmp/zone-review/pine-hollow-wildshard-opus/shots/52-aim-herd.png, tmp/zone-review/pine-hollow-wildshard-opus/shots/63-board.png, tmp/zone-review/pine-hollow-wildshard-codex/portrait-touch-ranger-leg.png"
  },
  "U1": {
   "s": "Zone select shows a fine Pine Hollow card (a mossy cabin at dusk, chimney smoke, a lit lantern), and ENTER ZONE says what it loads.",
   "w": "The card's title reads NALATI GRASSLANDS · ALPINE STEPPE over Pine's art and \"Loads Pine Hollow\", in both reviewers' captures; the shard's source never names Nalati, so the shell's card data is at fault. The first screen is generic Wildshard branding, with a guest-name stop before the deck.",
   "e": "tmp/zone-review/pine-hollow-wildshard-opus/shots/11b-zone-select-portrait.png, tmp/zone-review/pine-hollow-wildshard-opus/shots/10-staging-title-portrait.png, tmp/zone-review/pine-hollow-wildshard-codex/pine-card.png, tmp/zone-review/pine-hollow-wildshard-codex/staging-title.png"
  },
  "U2": {
   "s": "A detailed loader: the zone's name, a clock, tier, ETA, and START, DOWNLOAD and LOAD rows with MB and step names, done in about 15 to 20 s on staging.",
   "w": "It is diagnostics, not the zone: no art, no tip, no lore, phrases like \"native terrain\" and pipeline counts, and a deep-red technical card when boot fails.",
   "e": "tmp/zone-review/pine-hollow-wildshard-opus/shots/12-load-2.png, tmp/zone-review/pine-hollow-wildshard-opus/shots/12-load-3.png, tmp/zone-review/pine-hollow-wildshard-codex/staging-loading-progress.png, tmp/zone-review/pine-hollow-wildshard-codex/local-retry-final.png"
  },
  "U3": {
   "s": "Mostly light: HP shows only after a hit, one quest chip sits under the minimap, journal toasts share one slot, and the weapon card is quiet.",
   "w": "Any elite nearby pins a full-width boss bar for minutes, even after you leave (the Bull's bar at the King's clearing). The chat field is always on, the voice hint returns each session, and with touch controls on Always the labels, journal, settings, ammo and many thumb targets all stay up.",
   "e": "tmp/zone-review/pine-hollow-wildshard-opus/shots/13-spawn-portrait.png, tmp/zone-review/pine-hollow-wildshard-opus/shots/15-road-a.png, tmp/zone-review/pine-hollow-wildshard-opus/shots/43b.png, tmp/zone-review/pine-hollow-wildshard-codex/portrait-touch-ranger-leg.png, tmp/zone-review/pine-hollow-wildshard-codex/desktop-stones-approach.png"
  },
  "U4": {
   "s": "In emulated portrait the minimap and chip sit top right and chat bottom left with the middle clear; with touch on Always the move pad, look pad and a 96 px Fire stay anchored, with Aim, Dodge, Jump and Bolts at 60 px.",
   "w": "Hover is 38 px wide and the minimap covers the bag target. At 874×402 one client blocked play with \"Rotate to portrait\" while the other showed a landscape HUD whose weapon card takes a quarter of the height; no landscape thumb layout was exercised, and touch on a real phone is unmeasured.",
   "e": "tmp/zone-review/pine-hollow-wildshard-opus/shots/13-spawn-portrait.png, tmp/zone-review/pine-hollow-wildshard-opus/shots/81-landscape.png, tmp/zone-review/pine-hollow-wildshard-codex/portrait-touch-geometry.json, tmp/zone-review/pine-hollow-wildshard-codex/landscape-portrait-only.png"
  },
  "U5": {
   "s": "A clean desktop HUD: minimap and chip top right, vitals bottom left, weapon card bottom right, chat bottom left, and the elite bar top centre above the crosshair.",
   "w": "Thin for a full MMO HUD (GW2, Black Desert): no action bar, target frame, XP, buffs or party, and the chat field is permanently open.",
   "e": "tmp/zone-review/pine-hollow-wildshard-opus/shots/51-desktop.png, tmp/zone-review/pine-hollow-wildshard-opus/shots/52-aim-herd.png, tmp/zone-review/pine-hollow-wildshard-codex/desktop-entry.png"
  },
  "U6": {
   "s": "A round minimap with north, roads, POI dots, a rotating arrow, elite skulls and a quest arrow on its rim; readable enough to reach the cabin by.",
   "w": "Small on phone and crowded into the same top-right space as the bag; the dense coloured dots do not say danger, quarry or interaction, and the skulls do not say which elite or how strong.",
   "e": "tmp/zone-review/pine-hollow-wildshard-opus/shots/43b.png, tmp/zone-review/pine-hollow-wildshard-opus/shots/51-desktop.png, tmp/zone-review/pine-hollow-wildshard-codex/portrait-road-02.png, tmp/zone-review/pine-hollow-wildshard-codex/portrait-touch-cabin.png"
  },
  "U7": {
   "s": "The zone map has named places, \"?\" pins, trails, a you arrow, zoom steps from the 25-cell world fit to 2×, a legend, and an objective drop-down with a hint; it sits in the world grid with its neighbours.",
   "w": "The neighbouring plots are grey blocks, the stacked labels are hard to parse at fit zoom, the legend is just POI and You, and the \"?\" pins all look alike, so it plans an approach better than it says what is there.",
   "e": "tmp/zone-review/pine-hollow-wildshard-opus/shots/79-map-desktop.png, tmp/zone-review/pine-hollow-wildshard-opus/shots/25-map-portrait.png, tmp/zone-review/pine-hollow-wildshard-codex/portrait-map-fit.png, tmp/zone-review/pine-hollow-wildshard-codex/portrait-zone-map.png"
  },
  "U8": {
   "s": "The Bag has four clear tabs (Map, Gear, Finds, Pack): Gear marks the held crossbow (30/30) and the hoverboard, Finds is a good hunter's journal with counts, and Pack names items with counts in 7 slots.",
   "w": "No character screen and no stats; Gear is a wireframe mannequin, the hoverboard wears the crossbow icon, and the portrait bag button sits under the minimap's hit area.",
   "e": "tmp/zone-review/pine-hollow-wildshard-opus/shots/26-bag-board.png, tmp/zone-review/pine-hollow-wildshard-opus/shots/24-journal-board.png, tmp/zone-review/pine-hollow-wildshard-codex/portrait-gear.png, tmp/zone-review/pine-hollow-wildshard-codex/portrait-pack.png"
  },
  "U9": {
   "s": "The chip gives the step, a distance and an arrow; the map drop-down gives the objective and a hint (\"Up the south road to the crossroads, then east\"), and Hale's lines say what to do in plain words.",
   "w": "There is no quest log as such: it is one collapsible map row with no history, and J opens the bestiary. Live on staging the chip stays \"Find the ranger\" after accepting.",
   "e": "tmp/zone-review/pine-hollow-wildshard-opus/shots/22b-after-esc.png, tmp/zone-review/pine-hollow-wildshard-opus/shots/25b-map-quests.png, tmp/zone-review/pine-hollow-wildshard-opus/shots/24-key-j.png, tmp/zone-review/pine-hollow-wildshard-codex/portrait-quest-tracking.png"
  },
  "U10": {
   "s": "Mott's counter is a tidy themed grid with icons, quantity, capacity and affordability, and the selected swap shows what is missing on a big button; touch portrait has a collapsed chat icon.",
   "w": "On desktop and Auto portrait, chat is a permanent text field, not an icon and a badge. The shop never shows a price, only NEED MORE or FULL, and has no sell side.",
   "e": "tmp/zone-review/pine-hollow-wildshard-opus/shots/66-trade.png, tmp/zone-review/pine-hollow-wildshard-codex/portrait-shop-item.png, tmp/zone-review/pine-hollow-wildshard-codex/portrait-touch-cabin.png"
  },
  "U11": {
   "s": "Hints have a close ×, key help is on F1, the waypoint and first-run graphics choice guide the start, and Controls explains lock-on.",
   "w": "Dev chrome in players' view: a Developer mode switch on the title, \"V0.1.111 · RELOAD\" over the pause menu, tier and attempt lines on the loader. The voice hint shows every session, and the crossbow's action labels stay on screen after they are learned.",
   "e": "tmp/zone-review/pine-hollow-wildshard-opus/shots/10-staging-title-portrait.png, tmp/zone-review/pine-hollow-wildshard-opus/shots/73-to-pond-a.png, tmp/zone-review/pine-hollow-wildshard-opus/shots/12-load-2.png, tmp/zone-review/pine-hollow-wildshard-codex/staging-title.png, tmp/zone-review/pine-hollow-wildshard-codex/portrait-touch-ranger-leg.png"
  },
  "P1": {
   "s": "The cabins, the hamlet, the NPCs, the elk and the crossbow are finished assets with real materials.",
   "w": "Stand-ins show: the beaver dam's sluice is a grey box with flat stripes, the lookout landing a bare white frame, the dam water flat white sheets, a faceted brown wedge sits by the porch, Gear is a line-art mannequin, and the ammunition icons are a modern assault rifle in a crossbow zone.",
   "e": "tmp/zone-review/pine-hollow-wildshard-opus/shots/61-died2.png, tmp/zone-review/pine-hollow-wildshard-opus/shots/63-board.png, tmp/zone-review/pine-hollow-wildshard-opus/shots/52-aim-herd.png, tmp/zone-review/pine-hollow-wildshard-opus/shots/66-trade.png, tmp/zone-review/pine-hollow-wildshard-codex/portrait-touch-cabin.png, tmp/zone-review/pine-hollow-wildshard-codex/portrait-gear.png"
  },
  "P2": {
   "s": "The forest, the cabins, the people and the hands share one muted photoreal look, and the cabin's warm details feel placed for the stop you make.",
   "w": "The dam box, the white frames and the flat water break it, and the cliffs and canopy cards (hard edges, dither) are lower fidelity than the elk beside them, so the style drifts by asset. A stale elite title and a stuck quest toast add to it.",
   "e": "tmp/zone-review/pine-hollow-wildshard-opus/shots/61-died2.png, tmp/zone-review/pine-hollow-wildshard-opus/shots/77-lookout.png, tmp/zone-review/pine-hollow-wildshard-opus/shots/59-reenter-desktop.png, tmp/zone-review/pine-hollow-wildshard-codex/portrait-road-01.png, tmp/zone-review/pine-hollow-wildshard-codex/desktop-stones-approach.png"
  },
  "P3": {
   "s": "The cabins hold up from all sides in the 360° sweep at Hale's fire, and the big silhouettes read off the road, at the crossroads and in the clearing.",
   "w": "Up close the cliffs are pixel blocks, cabin interiors are black with clipping logs, the dam and pond water are flat planes, leaves fill the screen at the road edge, and chunky undergrowth repeats off the path.",
   "e": "tmp/zone-review/pine-hollow-wildshard-opus/shots/18-sweep-board.png, tmp/zone-review/pine-hollow-wildshard-opus/shots/77-lookout.png, tmp/zone-review/pine-hollow-wildshard-opus/shots/74-interior.png, tmp/zone-review/pine-hollow-wildshard-codex/portrait-road-01.png, tmp/zone-review/pine-hollow-wildshard-codex/desktop-crossroads.png"
  },
  "P4": {
   "s": "Doors swing, the player stands on slopes, the herd stays on the ground, porch rails are solid, and the proof climbs stairs and rides the cable on ordinary inputs.",
   "w": "The walk snagged on the mill cabin's corner and the ridge cliff, a server correction yanked the player 88 m back, elk walk through the player at the porch, and a branch card cuts into the first-person camera.",
   "e": "tmp/zone-review/pine-hollow-wildshard-opus/shots/70-miller.png, tmp/zone-review/pine-hollow-wildshard-opus/playlog.md, tmp/zone-review/pine-hollow-wildshard-codex/portrait-cabin-approach.png, tmp/zone-review/pine-hollow-wildshard-codex/portrait-cabin-porch.png"
  },
  "P5": {
   "s": "Staging loads in about 15 to 20 s and ran some 45 minutes without a page error; fresh guests can run, shoot and open menus.",
   "w": "Local wildshard dev at this SHA does not play: rock_ground/diffuse.jpg and nor_gl.jpg are asked for but only the _1k files are committed (404; staging's boot logs the same two 404s), then a fatal \"Packs book unavailable (404)\". On staging, talk flags are reverted so the main quest and the miller's errand soft-lock, a road-tile worker throws, and the server rubber-bands the player.",
   "e": "tmp/zone-review/pine-hollow-wildshard-opus/shots/03-download-failed-portrait.png, tmp/zone-review/pine-hollow-wildshard-opus/shots/40-local-stuck.png, tmp/zone-review/pine-hollow-wildshard-opus/shots/30c-after.png, tmp/zone-review/pine-hollow-wildshard-codex/local-boot-failure.png, tmp/zone-review/pine-hollow-wildshard-codex/local-retry-final.png, tmp/zone-review/pine-hollow-wildshard-codex/stage-console-quest.txt"
  },
  "P6": {
   "s": "Headless at 402×874 on the desktop tier under shared load: 60 fps over 4 s, worst frame 17 ms, 165 draw calls, 3.58 M triangles, 672 MB JS heap; the game has a phone tier.",
   "w": "3.6 M triangles is heavy for a phone, and the phone tier and a real iPhone were not measured.",
   "e": "tmp/zone-review/pine-hollow-wildshard-opus/playlog.md, tmp/zone-review/pine-hollow-wildshard-codex/staging-loading-progress.png"
  },
  "P7": {
   "s": "Fresh run: the pinned real-input proof goes from spawn through all three lanterns, the stag and the King (no hidden respawn) to dawn and the one-time bow, headless on the pinned engine. Death and restart work live (\"Trampled by an Imperial Bull\", RESPAWN NOW, full HP and bolts). A dawn sting and a \"zone complete\" caption ship, and the proof records quest:warden-done.",
   "w": "The live run to the boss fails at its first step on staging, and the zone-complete moment was never seen on screen. The respawn says \"at the south gate\" but puts you where you fell, next to the elite that killed you, and one portrait respawn card did not close.",
   "e": "tmp/zone-review/pine-hollow-wildshard-opus/shots/42c-behind.png, tmp/zone-review/pine-hollow-wildshard-opus/shots/43-respawn.png, tmp/zone-review/pine-hollow-wildshard-codex/portrait-respawn-stalled.png, tmp/zone-review/pine-hollow-wildshard-codex/native-proof.log, tmp/zone-review/pine-hollow-wildshard-codex/proof-results/warden.json"
  }
 },
 "verdict": "Not a fun MMO zone at the bar today, though it has the bones of one. Pine Hollow carries a written seven-beat lantern quest with a ghost stag, an Antler King and dawn as the payoff, and the repo's own real-input proof runs it end to end on the pinned engine. Around it sit a miller and a trader with real voices, a contract board, fine elk, a living sky and a deep audio plan. No player can reach that chapter today. On staging the room reverts every talk flag, a mismatch between the v0.1.111 shell and the older r19 cook rather than a flaw in the quest, and local dev at this SHA fails on the zone's own missing rock_ground textures. What a player does meet is the zone's own doing: elites that kill you on the road and on the quest giver's porch, untelegraphed charges and bolts that never land a kill, no levels, a shop with no prices, first person only, and stand-ins (the grey-box sluice, a white frame, flat white water) in a photoreal forest. Republish at the pinned engine and fix the missing textures, then move the elites off the hub and telegraph and cap the fights. Those alone would move most of W and M two or three points.",
 "top_strengths": [
  "The Warden's Hollow: a real seven-beat arc (dam levers and missing glass, lookout flint, zipline, den, ghost stag, Antler King, dawn), each asking something different, with reasons and a bow as payoff, proven end to end by the pinned real-input journey.",
  "The writing and the people: Hale, Brandt and Mott each have a voice, and Brandt and Hale are recognisable models.",
  "The quarry: textured elk with full racks, rare coats and named elites with titles, and a crossbow that must be spanned, with a lever rifle and a longbow to earn.",
  "The contract board: three pinned notices with checkboxes, a reward line, claimed/streak/best and \"tear down ends your run\", a good light MMO activity.",
  "A living sky, a rich audio plan and a journal: a 12 min day and night with dawn fog and starry nights, 14 zoned ambience beds with day, night and boss music, and a hunter's journal and map with \"?\" pins that promise secrets."
 ],
 "top_gaps": [
  "The main quest never starts on staging: the room reverts talked:ranger and errand:asked within a second, so W3, W5, W12, M4, M6 and P7 collapse live. Republish at the pinned engine and run the warden journey against staging.",
  "Local dev does not play at this SHA: rock_ground asks for diffuse.jpg and nor_gl.jpg, committed only as _1k files (staging logs the same 404s), then \"Packs book unavailable (404)\". Nobody can walk the shard from the repo.",
  "Elites camp the way in: Old Ironhide on the south road and the Imperial Bull and its herd on Hale's porch kill new players. No fight by accident and no enemies at spawn; make elites soft gates.",
  "Kills do not land and fights are unfair: about 25 bolts over three fights made no kill, charges have no wind-up, and two or three bulls plus an elite attack at once. Telegraph the charge and cap attackers at two.",
  "No levels: no XP, bands, con colours or \"!\" givers, so the KS and D32 bar is missed outright.",
  "No live payoff in a 15 min session: give the first session a reachable harvest, trade or lantern before the stop.",
  "No third person: first person all the time, where D35 wants third person with first person on a drawn ranged weapon.",
  "Shop with no prices and no sell: show the cost in hides, horn and resin, add a sell side and an upgrade worth buying.",
  "No happening: add a forest-scale event with a signal seen from afar, a timer and a fail branch, and put the contract board on the map and minimap so it is found on foot.",
  "Stand-ins and mislabels: the grey-box sluice, the white lookout frame, flat white water, assault-rifle ammo icons, and the zone card titled \"Nalati Grasslands\"."
 ],
 "fix_first": [
  "P5 (2): local wildshard dev at 3aa1ff2 fails on the missing rock_ground/diffuse.jpg and nor_gl.jpg (404), then on \"Packs book unavailable (404)\".",
  "P5 (2): staging reverts talk flags, so the main quest and the miller's errand soft-lock at their first step; republish this content at the pinned engine and prove the warden journey on staging.",
  "Broken mechanic: the respawn card says \"at the south gate\" but puts you where you fell, next to the elite that killed you; one portrait respawn card did not close.",
  "Broken mechanic: elites (Old Ironhide, the Imperial Bull and its herd) wander onto the spawn road and the quest giver's porch.",
  "Broken mechanic: an elite's boss bar stays up after the fight is left (the Bull's bar at the King's clearing).",
  "Broken label: the zone select card names Pine Hollow \"Nalati Grasslands · Alpine Steppe\" (shell card data).",
  "Broken control: the portrait bag button sits under the minimap's hit area, and one landscape client blocks play with \"Rotate to portrait\"."
 ]
}
```
