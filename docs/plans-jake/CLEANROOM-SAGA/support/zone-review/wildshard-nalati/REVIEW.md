# Zone review: Nalati Grasslands (Wildshard), merged

> Written by: Claude (Opus 5.5 merger), from the blind opus and codex
> drafts, 2026-12-01.

| Field   | Value                                                      |
|---------|------------------------------------------------------------|
| Zone    | Nalati Grasslands (`nalati-grasslands`)                    |
| Side    | wildshard                                                  |
| Repo    | `~/projects/games/wildshard/shard-nalati`                  |
| SHA     | `c5e1658` (both drafts; origin/main, local was 3 behind)   |
| Authors | opus (`opus.md`) and codex (`codex.md`), merged            |
| Date    | 2026-12-01                                                 |
| Scored  | staging 0.0.11 r12 (commit `aab4465`) + shard proofs       |

Full SHA: `c5e16581fd1f2dec25d885129119150cebfe2b48`.

## Which build was scored

Both drafts reviewed the same SHA, so there was no newer one to prefer.
The local `wildshard dev` build of that SHA freezes the player at spawn
for both lanes, so hands-on play is scored against staging
(`https://staging.wildshard.io`, 0.0.11 r12 from commit `aab4465`,
engine shell v0.1.107 then v0.1.111), which the opus lane played. `git
diff aab4465 c5e1658` touches no file under `src/data`,
`src/generators`, `src/behaviour`, `src/look`, `src/static` or
`src/species`, only kit scripts, docs and tests, so the content played
is the content at the SHA (checked again for this merge).

The bosses, death and restart and the horse arc are scored from the
shard's own native proofs, which the codex lane ran at the SHA against
the pinned dev product (SDK 0.9.3, engine `0.1.100-next.922b9d45`). The
local dev build is scored only for its own failures (P5, fix first). No
browser was opened for this merge: captures, logs, proof receipts and
the shard source settled every split.

Evidence paths: `o/` is `tmp/zone-review/nalati-wildshard-opus/`
(`o/shots/NN` is `shots/NN-*.png`), `c/` is
`tmp/zone-review/nalati-wildshard-codex/replay-2026-12-01/`, and `src/`
is the shard source at the SHA.

## Score table

| Id  | Criterion                  | Merged | Opus | Codex |
|-----|----------------------------|-------:|-----:|------:|
| G1  | Look and feel              |      6 |    6 |     7 |
| G2  | Detail of the zone         |      6 |    6 |     7 |
| G3  | Light and image            |      4 |    4 |     5 |
| G4  | Composition                |      5 |    5 |     7 |
| G5  | Biomes look distinct       |      7 |    7 |     8 |
| G6  | Effects                    |      6 |    6 |     5 |
| W1  | First five minutes         |      5 |    6 |     3 |
| W2  | Zone depth                 |      7 |    7 |     6 |
| W3  | Zone quests                |      6 |    6 |     6 |
| W4  | Zone enemies               |      6 |    6 |     6 |
| W5  | Special bosses             |      7 |    7 |     6 |
| W6  | Combat activities          |      5 |    5 |     6 |
| W7  | Non-combat activities      |      6 |    6 |     6 |
| W8  | Exploring pays             |      5 |    5 |     6 |
| W9  | Density and flow           |      5 |    6 |     ? |
| W10 | Built well                 |      3 |    3 |     5 |
| W11 | Happenings                 |      6 |    7 |     6 |
| W12 | Its own pillars            |      6 |    7 |     6 |
| M1  | Feels alive like an MMO    |      5 |    6 |     5 |
| M2  | Levels and con colours     |      0 |    1 |     0 |
| M3  | A hub                      |      4 |    4 |     5 |
| M4  | Quests, chat, shops        |      4 |    4 |     4 |
| M5  | Loot and economy           |      3 |    2 |     4 |
| M6  | Core loop                  |      3 |    3 |     4 |
| M7  | Combat is fun              |      5 |    5 |     6 |
| M8  | Movement and mounts        |      4 |    4 |     3 |
| M9  | Camera controls            |      3 |    2 |     4 |
| M10 | Audio (coverage)           |      7 |    7 |     6 |
| M11 | World systems, return      |      7 |    8 |     6 |
| M12 | Verdict                    |      5 |    5 |     5 |
| A1  | Main character model       |      5 |    5 |     5 |
| A2  | Main character motion      |      ? |    ? |     ? |
| A3  | Combat animations          |      5 |    5 |     ? |
| A4  | Enemy models               |      6 |    6 |     ? |
| A5  | Enemy animations           |      5 |    5 |     ? |
| A6  | NPC models                 |      7 |    7 |     6 |
| A7  | NPC animations             |      4 |    4 |     ? |
| A8  | Mounts and creatures       |      6 |    6 |     6 |
| U1  | Title screen               |      3 |    4 |     2 |
| U2  | Loading screen             |      5 |    4 |     7 |
| U3  | HUD                        |      5 |    5 |     6 |
| U4  | HUD on the phone           |      ? |    ? |     ? |
| U5  | HUD on desktop             |      5 |    5 |     5 |
| U6  | Minimap                    |      6 |    6 |     6 |
| U7  | World and zone map         |      6 |    6 |     6 |
| U8  | Character, inventory       |      4 |    3 |     5 |
| U9  | Quest HUD and log          |      5 |    5 |     5 |
| U10 | Chat and shop UI           |      3 |    2 |     5 |
| U11 | Hints once, no dev chrome  |      4 |    3 |     6 |
| P1  | No placeholder             |      4 |    4 |     5 |
| P2  | No slop                    |      4 |    4 |     6 |
| P3  | Every seen m2              |      4 |    4 |     5 |
| P4  | Physics                    |      4 |    4 |     3 |
| P5  | Stability                  |      3 |    3 |     2 |
| P6  | Frame rate                 |      ? |    ? |     ? |
| P7  | Sanity check of done       |      4 |    ? |     5 |

## Category scores

| Category                    | Score | `?` |
|-----------------------------|------:|----:|
| G: Graphics                 |  5.67 |   0 |
| W: Zone, content, world     |  5.58 |   0 |
| M: Good and fun MMO         |  4.17 |   0 |
| A: Animated and detailed    |  5.43 |   1 |
| U: UI and HUD               |  4.60 |   1 |
| P: Polished, no slop        |  3.83 |   1 |
| **Overall**                 |  4.88 |   3 |

The drafts had 4.90 (opus) and 5.29 (codex, which averaged with
eight `?`). A category is the mean of its measured criteria; the
overall is the mean of the six categories.

## G: Graphics

### G1 · 6: Look and feel

**Strength.** The look is its own: a painterly Kazakh steppe of white
yurts with red koshkar-muiz bands, patterned doors, carpet racks, a
kalpak-hatted elder, lupins and feather grass under the Tian Shan peaks,
and the red embroidery on the bow arm carries that palette into the
player view. The curated hero card is a real wow, and the camp reads
well by day and night.

**Weakness.** In play it never reaches the hero: the sky is a flat lilac
fill in every capture from both lanes, day and night, and the spawn view
is much plainer than the camp. The night palette is grey and
low-contrast, green blocks sit on the horizon, and a glowing sci-fi
hoverboard rides in the bottom of the frame wherever you travel.

**Evidence.** o/shots/44, 86, 87, 88, 116, 120, 122;
o/src/src/thumbs/nalati-grasslands-landscape.jpg; c/desktop-entry.png,
camp-detail.png, camp-debug-first.png
(opus 6, codex 7)

### G2 · 6: Detail of the zone

**Strength.** The nomad camp is dense and right: a cauldron on a tripod,
a stove and pot, chests, rugs and carpet racks, a berkut on a perch,
prayer-pole banners, smoke from every yurt, flowers and wooden kokpar
goals. Grass is a thick GPU field, and the bridge has a timber deck,
rails and modelled log-crib piers.

**Weakness.** Away from the camp the density drops: smooth slopes with
scattered identical boulders and one splotchy stone texture on the rock
faces. The river channel is a flat teal sheet between rubble walls, and
the leopard-cave mouth is broad unbroken surfaces beside the modelled
camp.

**Evidence.** o/shots/61, 66, 87, 88, 90, 92, 121; c/camp-detail.png,
bridge-north.png, river-east.png, aqbars-approach.png
(opus 6, codex 7)

### G3 · 4: Light and image

**Strength.** By day shadows ground the NPCs, the storm's rain and grey
wash set a mood, and there is a moon and stars at night. Camp smoke
picks out the lived-in yurts, and the snow throws a cooler colour across
the valley.

**Weakness.** The sky never carries light: a uniform violet-lilac field
at day 0.69 and at night, in both lanes' captures. Hill crests have a
thin cyan rim line, distant ground and backdrop flatten together, and
night play is so dim that wolves vanish into the grass.

**Evidence.** o/shots/75, 86, 87, 88, 102, 116, 120;
c/camp-debug-first.png, bridge-north.png, horse-bowl.png,
snow-lotus-valley.png
(opus 4, codex 5)

### G4 · 5: Composition

**Strength.** The spawn view frames the fenced road, a signpost and twin
peaks, and the bridge rails converge on the Sky Road switchbacks. The
camp from the bridge, Eagle Rock, and the kokpar field against the crags
and watchtower are good postcards.

**Weakness.** Bright green and teal blocks sit on the horizon in several
views, like an unbaked neighbour cell, and the zone edge and road show
past the hills. The reverse river angle is long gravel and bare rock, a
camp pole can cut a strong sightline, and the camera clips inside the
bridge's log pier when you walk under it.

**Evidence.** o/shots/41, 63, 75, 86, 87, 92, 120, 122;
c/bridge-north.png, river-west.png, skyroad-lookback.png,
camp-reverse.png
(opus 5, codex 7)

### G5 · 7: Biomes look distinct

**Strength.** Three bands read at a glance on the map and in play: the
green Kunes valley with its braided river, the golden bowl of the horse
plains, and the blue-grey snow-and-rock ring of the Snow Lotus cut. The
kurgan field's long gold grass and balbal stones, the camp cloth and the
kokpar riders give places inside the bands an identity of their own.

**Weakness.** At night the bands collapse into one blue-grey. The
valley-to-bowl change is a texture blend, not a shaped edge, and close
up several rock and earth surfaces are hard to place under the same
low-contrast sky.

**Evidence.** o/shots/51, 65, 73, 121, 122, 123, 124; c/river-east.png,
kokpar-field.png, snow-lotus-valley.png, map-portrait.png
(opus 7, codex 8)

### G6 · 6: Effects

**Strength.** The storm has slanted rain streaks and a wind readout, and
Qyran's stoop draws a light beam from the sky. Hits show an arc with a
number, the kill drop is a glowing violet orb, and camp smoke rises soft
and drifting.

**Weakness.** River water is a flat, hard-edged sheet with no flow or
foam. Sabre hits have little spark or trail, smoke reads as plain white
columns, and the hoverboard's glow is a sci-fi effect, not the zone's
style.

**Evidence.** o/shots/66, 71, 78, 87, 102, 106, 111;
c/camp-debug-first.png, river-east.png
(opus 6, codex 5)

## W: Zone, content, world

### W1 · 5: First five minutes

**Strength.** On staging you spawn on a fenced road with a signpost, and
the chip says "TULPAR · BAQYT ATA 87 M". The elder's talk is funny and
gives a clear goal ("Go up to the horse plains and win yourself a
stallion"), a NEW QUEST toast to the horse plains follows, and the view
ahead promises an ascent.

**Weakness.** Nothing on the spawn road pulls the eye; the hook is all
text. The straight line from the elder toward the bridge drops you into
the river channel, which you can't climb out of on foot (twice on
staging; the shard's native route also found that bank too steep). Under
local `wildshard dev` at this SHA the player never leaves spawn.

**Evidence.** o/shots/11, 44, 45, 46, 61, 87, 94; c/desktop-entry.png,
pinned-input.log, opening-native.log
(opus 6, codex 3)

### W2 · 7: Zone depth

**Strength.** 17 named places across three biomes, three chapters, five
condition-gated elites, two bosses, kokpar, horse taming, night ghost
riders and dusk balbal warriors. The camp, bridge, Sky Road, horse
plains, Eagle Rock, kokpar field, kurgan field, great kurgan and Wind
Cairn each have their own dressing and use, seen in staging play, by
harness pose and in the proofs.

**Weakness.** With no levels or bands, depth is breadth only. Parts of
the map between landmarks are empty slope, and much of the route past
the camp was seen by pose or proof rather than walked by hand.

**Evidence.** o/shots/51, 54, 120, 122, 123, 124; c/visual-tour.jpg,
pinned-proofs.log; src/data/questContent.json `places`
(opus 7, codex 6)

### W3 · 6: Zone quests

**Strength.** Three multi-step chapters with a real arc: Tulpar (tame a
stallion, win kokpar, come home), The Golden King (dusk balbal clues,
the kurgan door, the King, a plaque home) and Father of the Wind (three
storm feathers from a choice of sources, the Wind Cairn in a storm, Jel
Ata). The writing has charm: "Feet are for standing in stirrups", and
Gulnar Apa's "it is not a question, it is a baursaq".

**Weakness.** There are no side quests: Gulnar, Ayan, Dauren and Erlan
give a line each and nothing to do. Neither lane played past Tulpar's
first step by hand, and the payoffs are titles, skins and named items.

**Evidence.** o/shots/45, 46, 87, 89, 90, 91; c/map-portrait.png,
pinned-proofs.log; src/data/questContent.json
(opus 6, codex 6)

### W4 · 6: Zone enemies

**Strength.** A real bestiary: young and steppe wolves, a pack alpha,
kokbori, the leopard Aqbars, eagles, balbal warriors, ghost riders, the
Golden King and the Storm Titan. Elites are gated by storm, night and
dusk, so they are soft gates in time, and the proofs show Aqbars
perching and swiping and the King calling adds.

**Weakness.** No levels, so no bands and no rare variants by level. By
hand only wolves and Qyran were fought, and the night wolf pack stayed
invisible in tall grass until it had taken half the player's health.

**Evidence.** o/shots/75, 76, 78, 104, 106; c/pinned-proofs.log,
visual-state.json; src/data/feats.json, eliteRoster.json, ecology.json
(opus 6, codex 6)

### W5 · 7: Special bosses

**Strength.** Qyran the Storm-Wing, fought by hand on staging, is a real
set piece: storm-only, a top banner and title, a named STOOP telegraph
with a light beam, a grounded punish window, about 2.5 minutes, and a
drop. The proofs show both bosses as set pieces too: the King's tomb
approach, coffin shield and adds, then a Golden Bow; the Titan's mounted
weather gate, exposed-heart openings, support riders and its own
rewards.

**Weakness.** Neither final boss was fought by hand: the King and Titan
evidence is simulated input, and the Titan needed three attempts under
the authored Storm setting. Arrows run out at 24 with no resupply, so
the ranged half of the Qyran fight just stops.

**Evidence.** o/shots/104, 106, 108, 109, 111, 124;
c/kurgan-exterior.png, wind-cairn.png, pinned-receipts/king-reward.json,
pinned-receipts/mounted-continuation.json
(opus 7, codex 6)

### W6 · 5: Combat activities

**Strength.** The data and proofs have variety: kokpar (a mounted goat
game with NPC riders, seen running), elite hunts by weather and time,
dusk balbal clue fights, Qara Batyr after five night riders, a
cliff-elite stalk, and a scheduled wolf raid on the pasture that the
native run met and fought.

**Weakness.** There are no arenas, waves or contracts, and nothing
repeatable to pick at the camp. None was played by hand to its end
(kokpar needs the tamed horse, balbals and riders need dusk and night,
the pasture defence ended unresolved), so the row is capped as unplayed.

**Evidence.** o/shots/122; c/pinned-proofs.log, wolf-native-close.log;
src/data/questContent.json
(opus 5, codex 6)

### W7 · 6: Non-combat activities

**Strength.** Taming is a stealth toy with a TRUST arc, a HIDDEN or
VISIBLE marker, a tall-grass meter and an ear icon on the stallion; the
proof earns the horse in five rounds and scores with it in kokpar. The
hoverboard is a fast traversal toy, and Eagle Rock and the bowl give
vistas.

**Weakness.** By hand the taming never landed: the stallion bolted at
alert 100 even with the player crouched, and the native pilot also lost
its first try. Crouch is hold-only, and no races, puzzles or
collectibles were seen.

**Evidence.** o/shots/71, 74, 75, 96, 106; c/supplemental-proofs.log,
pinned-proofs.log, horse-bowl.png, kokpar-field.png
(opus 6, codex 6)

### W8 · 5: Exploring pays

**Strength.** Each place gives a DISCOVERED toast and fills one of 17
pins in Finds, and the map fogs undiscovered places behind "?" pins.
Elites and optional hunts unlock skins, titles and boss gear.

**Weakness.** Discovery pays only a toast and a pin: no cache, chest or
item for exploring was found. The "?" pins say where, not what or why,
so the first route leans wholly on the quest chip.

**Evidence.** o/shots/51, 54, 63, 73, 122; c/map-portrait.png,
finds-portrait.png; src/data/ledger.json
(opus 5, codex 6)

### W9 · 5: Density and flow

**Strength.** When the road works, notices come every 25 to 40 s on
staging (spawn road, camp, elder, bridge, Sky Road, plains and herd),
interactions every 1 to 2 minutes (talk, quest, hoverboard, taming,
fight), and set pieces land inside 15 minutes: the night wolf ambush at
about 6 minutes and the storm with Qyran.

**Weakness.** Two long notice gaps, about 175 s and 102 s, both come
from the river-channel snag, so the opening breaks where it should
build. The timing is about 17 game-minutes over four staging sessions,
not one clean 15-minute run; the local dev build gave no flow at all.

**Evidence.** W9 table; o/shots/11 to 79, 102 to 111; c/pinned-input.log
(opus 6, codex ?)

### W10 · 3: Built well

**Strength.** The spawn road is fenced and signposted, and the bridge
and the graded Sky Road switchbacks read as the route from several
viewpoints. The proofs crossed the bridge on foot and reached the upper
grassland, the kurgan and the Wind Cairn.

**Weakness.** The bridge approach is a trap: the obvious line from the
camp drops you into the river channel, whose 1.5 m rubble banks can't be
climbed or jumped and whose pier blocks the way under the bridge.
Staging play got out only on the hoverboard, twice, and the native route
found the bank too steep; a yurt sits on the line from road to elder,
and fences and a tight turn by the yurt lane snag.

**Evidence.** o/shots/43, 61, 63, 65, 66, 94; c/bridge-north.png,
skyroad-lookback.png, opening-native.log, supplemental-proofs.log
(opus 3, codex 5)

### W11 · 6: Happenings

**Strength.** The storm is a real happening: "STORM 2:26 · WIND 5 M/S"
counts down to CLEARING, and Qyran exists only inside that window. Dusk
wakes the balbals, the pasture raid came about 149 s after arrival with
three wolves and can take sheep, and taming has a fail branch (the
stallion bolts).

**Weakness.** The signal from afar is weak: the storm shows only as a
HUD chip with no thunderhead before it starts, and Qyran's banner
appears only up close. The Titan proof forced the Storm setting, so a
natural weather wait was never seen.

**Evidence.** o/shots/102, 104, 108; c/wolf-native-close.log,
worker-portrait.json, pinned-proofs.log; src/data/weather.json
(opus 7, codex 6)

### W12 · 6: Its own pillars

**Strength.** The pillars are clear and its own: horses (taming, kokpar,
the mounted Titan), the berkut, Kazakh hospitality and humour, and the
steppe. The heart and charm are in the writing and the camp.

**Weakness.** The signature arc, breaking a stallion and riding it into
kokpar, was out of reach by hand in both lanes and shows only in proof
segments. The hoverboard undercuts "steppe on horseback": it is faster
than a horse and always there.

**Evidence.** o/shots/45, 71, 74, 89, 90, 122; c/kokpar-field.png,
pinned-proofs.log, pinned-receipts/mounted-continuation.json
(opus 7, codex 6)

## M: Good and fun MMO

### M1 · 5: Feels alive like an MMO

**Strength.** Kokpar riders gallop on their field, herds graze the
plains, an eagle circles the camp, smoke rises and the cook stands at
her stove; wolves hunt at night and the day runs on. Chat carried a
typed line, and camp talk reacts to mounted progress.

**Weakness.** Neither lane saw another player or any chat line but its
own. Camp NPCs stand still at their stations, and the storm is the only
event seen running without the player.

**Evidence.** o/shots/73, 88, 90, 122; c/chat-sent-portrait.png,
visual-state.json
(opus 6, codex 5)

### M2 · 0: Levels and con colours

**Strength.** Kills count toward feats ("Wolfbane", "The Big Bad"),
challenges are grouped by place and chapter, and the elder is clearly
the giver.

**Weakness.** There are no levels at all: no XP, no level number, no
bands, no con-coloured nameplates and no "!" over givers. HUD, Gear and
state show none (`quest.level` is `[]`) and `questContent.json` has no
level field, while D32 makes levels required.

**Evidence.** o/shots/53, 76, 87; c/gear-portrait.png,
desktop-entry.png; src/data/questContent.json
(opus 1, codex 0)

### M3 · 4: A hub

**Strength.** The nomad camp is a hub at the start of the story: elder
Baqyt Ata (the giver), Gulnar Apa the cook, the child Ayan and herders
Dauren and Erlan, all named and talkative, around the fire, pole and
hitching rail.

**Weakness.** No vendor, no contract board and no service: the hub only
talks, and only the elder moves anything forward.

**Evidence.** o/shots/87, 88, 89, 90, 91; c/camp-debug-first.png,
elder-prompt-after-e.png
(opus 4, codex 5)

### M4 · 4: Quests, chat, shops

**Strength.** Accept and track work: talking starts the chapter, the
chip follows each step with a distance, and the map header shows the
objective. Chat sends a line, and the proofs pay boss rewards once and
refuse a second claim.

**Weakness.** Neither lane saw a turn-in by hand, there is no shop to
buy or sell in, and chat never carried anyone else's line. The Journal
key (J) shows nothing, and E near a giver restarts the talk.

**Evidence.** o/shots/46, 51, 55, 86; c/chat-sent-portrait.png,
map-portrait.png, pinned-receipts/king-reward.json
(opus 4, codex 4)

### M5 · 3: Loot and economy

**Strength.** Elites drop something (the violet orb after Qyran) and
grant skins and titles; the King pays a Golden Bow and the Titan a
Naizagai and a Sky-Marked Saddle, each once.

**Weakness.** No currency, no sink, no vendor and no upgrade to buy; the
dev product's loot table is empty and wolves drop nothing seen. The
quiver is 24 arrows with "reserve 0", and R does not refill it.

**Evidence.** o/shots/53, 54, 108, 111; c/built-loot.json,
pinned-receipts/king-reward.json, mounted-continuation.json
(opus 2, codex 4)

### M6 · 3: Core loop

**Strength.** Fight, feat, then title or skin exists; elites are worth
hunting in their weather, the tamed horse changes the route through
later challenges, and the bosses pay real gear.

**Weakness.** Between those you never get stronger: no levels, no gear
upgrades, four fixed Gear items. A 15-minute session ends on a toast and
a title.

**Evidence.** o/shots/53, 54, 111; c/pinned-proofs.log,
pinned-receipts/mounted-continuation.json
(opus 3, codex 4)

### M7 · 5: Combat is fun

**Strength.** The Qyran fight is good: a readable stoop telegraph, a
grounded window to punish, big hit numbers. The proofs add variety:
Aqbars forces patience on her perch, the King pauses for two adds, and
the Titan asks for timed shots from a moving horse.

**Weakness.** The night wolf pack was three attackers at once, unseen in
the grass: health went 100, 64, 52 before a wolf was on screen, with no
off-screen warning. Sabre melee is click-and-face with no combo, and the
Titan's first phase is long laps of tight shots.

**Evidence.** o/shots/75, 76, 77, 78, 106, 109, 111;
c/pinned-proofs.log, wolf-native-close.log
(opus 5, codex 6)

### M8 · 4: Movement and mounts

**Strength.** On staging, walk and sprint are steady at about 4 to 5 m/s
and the hoverboard is fast and fun. The proofs ride the tamed horse
across the bowl, reach 13 m/s in kokpar, and show a real crouch-and-jump
stealth interaction.

**Weakness.** Riding was never played by hand, because the taming never
landed. Crouch is hold-only and a 1.5 m bank can't be jumped, so the
river channel traps you on foot; under local `wildshard dev` no input
moved the player at all.

**Evidence.** o/shots/65, 66, 71, 96; c/pinned-input.log,
desktop-input.log, supplemental-proofs.log
(opus 4, codex 3)

### M9 · 3: Camera controls

**Strength.** Mouse look and pointer lock work, the touch layout has a
dedicated LOOK pad, and the bow and sabre fill the first-person view
well.

**Weakness.** It is first person only: no camera toggle in Controls and
no third-person view on foot, and the bow is first person even at rest,
against D35. A desktop right-click tap left ADS false, so right-click
aim is not a toggle.

**Evidence.** o/shots/50, 86, 106; c/desktop-aim-toggled.png,
desktop-input.log, touch-input-test.png
(opus 2, codex 4)

### M10 · 7: Audio (coverage)

**Strength.** Coverage is wide: 15 music files (grass, King, night, sky,
snow and storm, each calm and tension, plus stings) and 83 SFX (bow
draw, twang and let-down, arrow impacts by surface, sabre, spear, hooves
on grass, gravel and wood, horse, sheep, dog, wolf, eagle, leopard,
marmot, King, thunder, stampede). Ambience beds cover camp, river,
larks, wind, night, cold wind, meltwater, rain and storm.

**Weakness.** Neither lane can hear, so the sound itself is `?` until
Jake listens. The Sound tab credits AI generators (MiniMax-Music3,
MOSS-SoundEffect, Stable Audio), so check it for genericness; whether
warnings carry at the right distance is unmeasured.

**Evidence.** o/dev.log audio list, o/shots/50;
c/pinned/src/src/data/audioScene.json, music.json
(opus 7, codex 6)

### M11 · 7: World systems, return

**Strength.** A full day and night (day 0.78 to 0.11 over 390 game
seconds), weather fronts with a storm timer and clearing, and spawns by
time and weather (night wolves, dusk balbals, storm Qyran). Reasons to
return: five condition-gated elites, three chapters, 17 feats with
titles and skins, 17 places and optional gear claims.

**Weakness.** With no levels or economy every return reason is
collection, with no reset or meta clock. A fresh browser kept the Qyran
kill, so the record seems tied to the name; that is unclear.

**Evidence.** o/shots/102, 108, 116; c/visual-state.json,
worker-portrait.json; src/data/feats.json, weather.json
(opus 8, codex 6)

### M12 · 5: Verdict

**Strength.** The Qyran storm fight and the writing make you want to see
the Golden King, and kokpar plus two mechanically distinct bosses earn a
return on horseback.

**Weakness.** Traversal snags, no progression or loot and an unreached
mount would stop a player before the boss. Neither lane got a
hand-played loop to a payoff.

**Evidence.** both play logs; c/pinned-receipts/king-reward.json,
mounted-continuation.json
(opus 5, codex 5)

## A: Animated and detailed

### A1 · 5: Main character model

**Strength.** The first-person arms are detailed and on style: an
embroidered cream sleeve with a fur cuff, a leather glove, a recurve bow
with a horn grip and string, a sabre with a brass guard and pommel.

**Weakness.** There is no body to see: no third person, no mirror, and
the Gear tab shows a faceless wire outline. Gear never changed the look
in play.

**Evidence.** o/shots/44, 53, 76, 109; c/desktop-entry.png,
gear-portrait.png
(opus 5, codex 5)

### A2 · ?: Main character motion

**Strength.** The weapon stays aligned with the camera while looking,
and the proofs show slope traversal and jump input reaching the
simulation.

**Weakness.** First person only on staging and no movement at all
locally, so starts, stops, turns, feet on slopes, jumps and climbs can't
be judged. `?`, not a guessed number.

**Evidence.** c/desktop-controls.mp4, pinned-move-test.mp4,
supplemental-proofs.log
(opus ?, codex ?)

### A3 · 5: Combat animations

**Strength.** The sabre swing sweeps across the view, hits land with a
number arc and KILL, and Qyran shows a GROUNDED state you can see. The
proofs tell bow hits, heavy sabre contacts and player death apart.

**Weakness.** No hit-stop or flinch was seen on wolves, which hid in the
grass, and no wolf death was visible on screen. Bow draw and release are
hard to read at speed.

**Evidence.** o/shots/76, 78, 109, 111; c/pinned-proofs.log
(opus 5, codex ?)

### A4 · 6: Enemy models

**Strength.** The wolf is a shaggy painterly model, and the shard's
models board shows wolf, horse and sheepdog on style. Qyran's huge wings
fill the frame when grounded, and kokpar riders have a clear mounted
silhouette.

**Weakness.** In play the wolves were small dark lumps in the grass. The
leopard, balbals, ghost riders, King and Titan were not seen close; the
cave frame gives a nameplate and a den, no body.

**Evidence.** o/shots/78, 111;
o/src/src/explore/models-nalati-grasslands.webp; c/kokpar-field.png,
aqbars-approach.png
(opus 6, codex ?)

### A5 · 5: Enemy animations

**Strength.** Qyran stoops on a named telegraph and grounds, a readable
pattern, and the proofs log real state changes: Aqbars' perch and
swipes, the King's coffin move, adds and kneel.

**Weakness.** Wolf idles, lunges and deaths were not readable in any
capture, and the boss states are simulation traces, not motion.

**Evidence.** o/shots/78, 106, 109; c/pinned-proofs.log
(opus 5, codex ?)

### A6 · 7: NPC models

**Strength.** Every camp NPC is distinct and in costume: Baqyt Ata's
white kalpak, beard and staff, Gulnar Apa's headscarf and apron, herders
in chapans, all sitting well in the dressed camp.

**Weakness.** Faces are simple and go muddy at night, and at a distance
several people are easiest to tell apart by their station.

**Evidence.** o/shots/44, 45, 87, 88, 90; c/camp-detail.png,
elder-debug.png
(opus 7, codex 6)

### A7 · 4: NPC animations

**Strength.** NPCs hold poses with props (staff, bread), and Ayan has a
patrol around the pole in the source; the client logged him moving.

**Weakness.** NPCs don't turn to face you when you talk: Ayan's talk
framed the pole, not Ayan. No talk animation, routine or reaction was
seen.

**Evidence.** o/shots/45, 90;
c/pinned/src/test/proof/nalati-grasslands/verbTape.ts
(opus 4, codex ?)

### A8 · 6: Mounts and creatures

**Strength.** Kokpar riders gallop in stride, herds graze, the eagle
perches in camp, and the horse model is good on the board; the horse
proof covers gaits, bucking and carrying a rider round a scored field.

**Weakness.** Riding was never played by hand, so seat, reins and the
gallop from the saddle are unjudged. Creatures in the open are small and
far.

**Evidence.** o/shots/73, 122;
o/src/src/explore/models-nalati-grasslands.webp; c/kokpar-field.png,
horse-bowl.png
(opus 6, codex 6)

## U: UI and HUD

### U1 · 3: Title screen

**Strength.** The world title, a diorama of every zone, is striking, and
Nalati's zone-select card wears its golden-hour hero art.

**Weakness.** The Nalati card is titled "MOSSGATE HOLLOW · BY WILDSHARD"
while its button says LOADS NALATI GRASSLANDS, on portrait and desktop,
and nothing on the title carries Nalati's own tone. Under `wildshard
dev` the title is blank and Exit to Main goes to a 404.

**Evidence.** o/shots/08, 30, 32, 83; c/first-play-portrait.png,
exit-to-title-portrait.png
(opus 4, codex 2)

### U2 · 5: Loading screen

**Strength.** It is detailed: LOADING NALATI GRASSLANDS with named
stages, elapsed time, time left and per-step rows, and on the phone it
sits over a blurred Nalati camp backdrop of yurts and a pennant pole.

**Weakness.** On staging desktop the backdrop is plain dark, the rows
are engine internals ("Application modules", "8 quick steps") rather
than the zone, and DOWNLOAD can say Waiting while the load moves. Twice
a re-entry stuck at 0 % with a frozen 00:00.0 timer.

**Evidence.** o/shots/10, 35, 85, 114; c/loading-portrait.png,
pinned-loader-detailed.png
(opus 4, codex 7)

### U3 · 5: HUD

**Strength.** HP (VITALS) shows only after you are hurt, the quest is
one chip under the minimap, discovery uses a toast, and the elite banner
appears only for the elite; idle desktop leaves most of the scene clear.

**Weakness.** Kill toasts double and stack with other notices, and pose
discoveries stack several notices under the quest. The storm chip covers
the ammo panel, the target nameplate overlaps VISIBLE, the tall-grass
hint sits mid-screen, a stale "E TALK TO ERLAN" lingered, and the big
ammo panel and the phone's full aim, dodge and jump set are permanent.

**Evidence.** o/shots/75, 77, 102, 104, 106, 107, 111;
c/pinned-first-portrait.png, wind-cairn.png
(opus 5, codex 6)

### U4 · ?: HUD on the phone

**Strength.** Layout in emulation, not touch: with touch on, portrait
402x874 has fixed MOVE and LOOK pads, a 96 px FIRE primary, 60 px AIM,
DODGE and JUMP, and HOVER and a weapon wheel on the left edge, about 7
thumb targets; chat collapses to an icon beside the mic.

**Weakness.** With touch on, landscape 874x402 is a full-screen ROTATE
TO PORTRAIT gate; viewport-only landscape plays with the desktop HUD,
where the talk box spans about 60 % of the width through the middle and
the storm chip sits on the ammo panel. On portrait the minimap canvas
covers the Inventory button's click point. `?` for every lane by the
pilot anchor.

**Evidence.** c/pinned-first-portrait.png, landscape-layout.json,
rotate-landscape-blocker.png; o/shots/48, 102, 103, 104;
o/src/src/explore/compare/nalati-camp-live.jpg
(opus ?, codex ?)

### U5 · 5: HUD on desktop

**Strength.** Clean and readable, with independent slots: minimap, quest
chip, a 3-slot hotbar with keys, an ammo panel, chat and an elite
banner, with room for the scene between groups.

**Weakness.** Not a full MMO HUD: no unit frame, no target frame except
for elites, no buff row, XP bar, party or pinned quest list, and three
hotbar slots. The permanent chat field looks sparse, and the bag tab
overlaps the minimap.

**Evidence.** o/shots/86, 87, 106; c/desktop-entry.png, desktop-perf.png
(opus 5, codex 5)

### U6 · 6: Minimap

**Strength.** A painted terrain minimap with north, the player arrow,
POI and creature dots, a skull at the boss and the quest bearing; it
updates from camp to river, golden bowl and snow.

**Weakness.** It is small and its terrain paint busy, with an unpainted
dark strip across the top at spawn and the bag tab over its edge.
Distance lives in the chip, not on the map, and there is no legend.

**Evidence.** o/shots/73, 75, 124; c/desktop-entry.png,
snow-lotus-valley.png
(opus 6, codex 6)

### U7 · 6: World and zone map

**Strength.** The map shows Nalati and its grid neighbours with fog, "?"
pins, quest markers, an anchor for Baqyt Ata, an objective header and
three zoom steps, enough to plan a basic route.

**Weakness.** The legend is two items (POI, YOU), the "?" pins carry no
type, there are no route lines, and neighbour cells are flat colour.

**Evidence.** o/shots/51, 52; c/map-portrait.png
(opus 6, codex 6)

### U8 · 4: Character, inventory

**Strength.** Gear lays weapons out as cards around a body with a Held
state and ammo counts, and tapping a weapon holds it; Finds records
elites and places on its own tab.

**Weakness.** No stats, item details or upgrades and few inventory
operations; the body is a neon wire outline and the spear and sabre
share one icon. Finds' Places grid is rows of giant pin icons that read
as placeholder.

**Evidence.** o/shots/53, 54; c/gear-portrait.png, finds-portrait.png
(opus 3, codex 5)

### U9 · 5: Quest HUD and log

**Strength.** The next step is always in the chip with a distance and
step count ("TULPAR 1/3 · HORSE PLAINS 188 M"), and the map header
repeats the objective.

**Weakness.** There is no readable quest log: J shows nothing, and the
only log is the terse map strip, with no history and no later steps or
chapters.

**Evidence.** o/shots/46, 51, 55; c/map-portrait.png
(opus 5, codex 5)

### U10 · 3: Chat and shop UI

**Strength.** On the phone, chat opens from a compact icon, the mic has
its own button with a once-only hint, and a sent line echoes under a
guest name.

**Weakness.** On desktop chat is a permanent "Say something" field, not
an icon with a badge, and on the phone the sent line lingers as a
truncated strip beside the controls. There is no shop UI at all.

**Evidence.** o/shots/50, 86; c/chat-portrait.png,
chat-sent-portrait.png
(opus 2, codex 5)

### U11 · 4: Hints once, no dev chrome

**Strength.** The mic hint is brief and dismissible, the tall-grass
crouch hint shows once (the stealth proof checks it), and the frame
meter sits behind a Developer Mode switch.

**Weakness.** A "V0.1.111 · RELOAD" tag sits on the title and load
screens (not in play), and the loader shows engine internals. Check
connection opens "THE CHECK DIDN'T OPEN", the dev Exit to Main is a raw
404, and a stale talk prompt lingers.

**Evidence.** o/shots/21, 30, 83, 85, 86; c/developer-settings.png,
exit-to-title-portrait.png, supplemental-proofs.log
(opus 3, codex 6)

## P: Polished, no slop

### P1 · 4: No placeholder

**Strength.** The camp, yurts, fabrics, bow and timber bridge are
authored, themed work, with shaped roads, grass and gravel and no grid
floors or grey blocks near the road.

**Weakness.** Flat bright green and teal blocks show on the horizon.
Crude flat bow-tie butterfly cards hang over the bridge, a hill and the
spawn road; the Gear wire stencil and the Finds pins read as stand-ins,
and the cave entrance is plain blocks around a dark mouth.

**Evidence.** o/shots/41, 53, 54, 61, 75, 87, 92, 94;
c/desktop-entry.png, gear-portrait.png, aqbars-approach.png
(opus 4, codex 5)

### P2 · 4: No slop

**Strength.** The camp is one style: yurts, clothing, grass and warm
pack props share a material vocabulary, and the golden plains and snow
keep it while changing colour.

**Weakness.** Style drift: a glowing sci-fi hoverboard and a generic
cyan HUD on a painterly Kazakh steppe, and the shard's own frame has a
ringed gas giant in a sky that plays flat lilac. Low-detail cave shapes
sit beside dense camp detail, some terrain blends abruptly between grey,
green and road, and talks don't face the speaker.

**Evidence.** o/shots/71, 90, 116;
o/src/src/explore/compare/nalati-gully-live.jpg; c/visual-tour.jpg,
aqbars-approach.png
(opus 4, codex 6)

### P3 · 4: Every seen m2

**Strength.** The camp and bridge hold up from every side walked,
including reverse and cross-river views, and the snow valley has a
strong profile from below.

**Weakness.** The river channel's walls and water are flat and dead, the
bridge pier has no inside and the camera goes in it, crest rim lines and
the zone edge show from the valley road, and the reverse pass shows
sparse grass and a gravel-heavy riverbed.

**Evidence.** o/shots/63, 66, 120; c/camp-reverse.png, river-east.png,
river-west.png
(opus 4, codex 5)

### P4 · 4: Physics

**Strength.** Collisions hold: no falls through the world, fences and
yurts block as solids, and the proofs walk a grounded actor through the
real colliders, kokpar's stone rim included.

**Weakness.** A 1.5 m rubble bank is an unclimbable wall that traps the
player, the camera clips into the bridge pier, and fences, a yurt edge
and a waypoint by the yurt lane snag on obvious lines.

**Evidence.** o/shots/61, 63, 65; c/opening-native.log,
supplemental-proofs.log
(opus 4, codex 3)

### P5 · 3: Stability

**Strength.** No page errors were logged on staging in the zone, it
reloaded in about 15 s, and state survived on the server. Locally the
scene, menus and chat loaded again and again, and the King and elite
proofs ran to the end.

**Weakness.** Local `wildshard dev` at this SHA is unplayable for both
lanes: the player never leaves spawn (the server seats the player in
cell 4 against a one-cell dev page, so `link.inCell(4)` is false), title
and explore are blank and Exit to Main is a 404. On staging, re-entry
stuck at 0 % twice and Check connection fails; browsers and dev
processes died several times in both lanes, cause unproven on a shared
machine.

**Evidence.** o/shots/08, 21, 113, 114; c/pinned-move-test.mp4,
desktop-input.log, exit-to-title-portrait.png, server-exits.txt
(opus 3, codex 2)

### P6 · ?: Frame rate

**Strength.** Desktop headless: the worker reported 59.9 fps, 60 ticks a
second and a main-thread p95 of 0.1 ms, and the dev overlay showed 193
draws and 5.1M triangles. One idle 402x874 headless sample ran about 30
fps.

**Weakness.** None of it is a phone. Staging JS heap ran 350 to 740 MB
and the dev overlay read 1.0 to 1.3 GB at spawn, against the shard's own
1.2 GB envelope. `?` until Jake plays it on the device.

**Evidence.** o: `__workerClient()` on the dev page;
c/worker-portrait.json, desktop-perf.png
(opus ?, codex ?)

### P7 · 4: Sanity check of done

**Strength.** Death and restart work: in the King proof the King kills
the player, the retry wins and the Golden Bow is claimed (receipt
complete, 2 attempts). The mounted proof tames the horse, wins kokpar,
kills the Titan and records both its rewards.

**Weakness.** No fresh hand-played run reached a boss in either lane;
the proofs are separate simulated segments, the Titan under the forced
Storm setting. The mounted proof is red (a program row names a module
the shard file doesn't ship), and no zone-complete moment was seen, only
a chapter-complete card in `chapterStory.json`.

**Evidence.** c/pinned-receipts/king-reward.json,
mounted-continuation.json, pinned-proofs.log; src/data/chapterStory.json
(opus ?, codex 5)

## W9 timings

Game clock, tool pauses left out, from the opus staging run 1 (night
start, first frame at t = 22 s) and the storm session (run 3, `r3`).
Loot lines, chat and repeated toasts are not counted as notices.

| t (s)  | Kind        | What                                      |
|-------:|-------------|-------------------------------------------|
|     22 | notice      | Spawn road, signpost, chip to Baqyt Ata   |
|     60 | notice      | Nomad camp: yurts, smoke, eagle           |
|     94 | interaction | Talk to Baqyt Ata (4 lines)               |
|    116 | interaction | Quest Tulpar starts, chip to horse plains |
|    235 | notice      | Bridge discovered (after the river snag)  |
|    327 | interaction | Hoverboard out of the channel             |
|    337 | notice      | Sky Road discovered                       |
|    341 | notice      | Horse plains, the herd, ghost wisps       |
|    360 | interaction | Taming begins: TRUST arc, ear, stealth    |
|    370 | set piece   | Night wolf pack ambush, 3 kills by 412    |
|  r3 24 | set piece   | Storm with a 2:26 countdown               |
| r3 100 | notice      | Qyran the Storm-Wing appears              |
| r3 268 | set piece   | Qyran killed (about 2.5 min fight)        |

Notice gaps: 38, 34, about 175 (talk inside it), 102 and 4 s. Both long
gaps are the river channel. Interactions came about every 1 to 2
minutes, and the first set piece at about 6 minutes.

The codex lane measured 32 s on the local dev build (11.67 s to 32.47 s
on the play clock): the opening lead and vista, then no movement, so no
interaction and no set piece (`c/pinned-input.log`).

## Disagreements

Rows where the drafts differed by 3 or more, or one was `?`. A2, U4 and
P6 were `?` in both and stay `?`.

| Id  | Opus | Codex | Merged | Settled by                                    |
|-----|-----:|------:|-------:|-----------------------------------------------|
| W1  |    6 |     3 |      5 | local freeze is not the zone; staging plays   |
| W9  |    6 |     ? |      5 | opus staging timings; gaps from the snag      |
| A3  |    5 |     ? |      5 | opus frames stand; codex saw no attack        |
| A4  |    6 |     ? |      6 | frames plus the shard's models board          |
| A5  |    5 |     ? |      5 | Qyran stoop seen; codex logs agree            |
| A7  |    4 |     ? |      4 | shot 90: talk frames the pole                 |
| U2  |    4 |     7 |      5 | phone art yes, desktop bare, stuck twice      |
| U10 |    2 |     5 |      3 | phone icon real; desktop field; no shop       |
| U11 |    3 |     6 |      4 | version tag on title and load, not in play    |
| P7  |    ? |     5 |      4 | pilot anchor: parts seen in shard proofs      |

- **W1** (6 / 3 → 5): The codex 3 rests on the local `wildshard dev`
  freeze, which both lanes hit and which is a dev-path fault, not the
  opening. Staging runs the same shard content (`git diff aab4465
  c5e1658` touches nothing under `src/data`, `generators`, `behaviour`,
  `look`, `static` or `species`), and there the hook and the way are
  clear (shots 11, 45, 87). One off the opus 6: the obvious line drops
  you into the river channel (shot 94), which the codex native route
  also found too steep.
- **W9** (6 / ? → 5): Codex had no motion to time. The opus timings are
  by game clock on staging: the first two minutes meet the 20 to 40 s
  target and set pieces land by 6 minutes, but the 175 s and 102 s gaps
  from the river snag, over four split sessions, keep it at 5.
- **A3** (5 / ? → 5): Shots 76, 78, 109 and 111 show the sabre sweep,
  hit arcs, KILL and Qyran's GROUNDED state. Codex saw no attack
  complete, so nothing contradicts the opus score.
- **A4** (6 / ? → 6): Shots 78 and 111 and the models board (viewed:
  wolf, horse and sheepdog on style) support the 6. The in-play wolves
  read as dark lumps, which keeps it there.
- **A5** (5 / ? → 5): Shots 106 and 109 show the stoop telegraph and
  grounding. The codex proof logs confirm real state changes for Aqbars
  and the King but no motion, so the opus 5 stands.
- **A7** (4 / ? → 4): Shot 90 shows Ayan's talk framing the pole with no
  face-turn. The codex source read shows a patrol exists, which the opus
  strength already notes. 4 stands.
- **U2** (4 / 7 → 5): Shot 35 (staging phone) and the codex
  loading-portrait have a Nalati camp backdrop, which lifts it above 4.
  Shot 85 (staging desktop) is plain dark, the rows are engine
  internals, and shot 114 shows a re-entry stuck at 0 %, which keeps it
  well below 7.
- **U10** (2 / 5 → 3): The codex chat-sent-portrait shows phone chat as
  an icon, and opus shot 86 shows a permanent desktop field. Neither
  lane found any shop, so half the criterion is missing: 3.
- **U11** (3 / 6 → 4): Shot 86 shows no version tag in play; it is on
  the title and loader (30, 83, 85), so the opus weakness was
  overstated. The broken Check connection (21), the dev 404 and the
  engine-internal loader are real, and hints-once works: 4.
- **P7** (? / 5 → 4): By the pilot anchor P7 is `?` only when no part
  was seen. The codex King receipt shows a death and restart (2
  attempts, complete), and the proofs reach both bosses; that is the
  zone's own QA. No zone-complete moment, a red mounted proof and
  separate simulated segments with Storm forced hold it at 4.

## Top five strengths

1. Set-piece encounters: Qyran the Storm-Wing, fought by hand on
   staging, is storm-only with a banner, a STOOP telegraph and a
   grounded punish window; the proofs show the Golden King (coffin
   shield, adds, a retry after death) and the mounted Storm Titan as
   distinct bosses.
2. The horse fantasy as a real arc: taming is a stealth toy with a TRUST
   arc and tall-grass cover, it leads into kokpar at 13 m/s, and the
   same saddle carries the Titan fight.
3. World systems: day and night, a storm with a countdown, and elites,
   raids and spawns tied to storm, dusk and night give happenings and
   reasons to return.
4. The camp and its people: dense authored dressing (yurts, carpets, a
   berkut, smoke) and costumed NPCs whose writing is funny and
   Kazakh-specific.
5. Biomes and places: the green Kunes valley, the golden bowl and the
   snow ring read at a glance, with 17 named places, discovery toasts
   and a fogged map.

## Top ten gaps (ranked by W and M lift)

1. No progression (M2, M5, M6): no levels, XP, con colours, currency,
   vendor or upgrades. Levels and bands, a coin with a sink and gear
   upgrades would lift M the most.
2. The river-channel trap at the bridge (W10, W1, W9, P4): the obvious
   path drops you into a channel you can't leave on foot. Add ramps or a
   lower bank and a clear bridge approach.
3. The signature ride is out of reach (W7, W12, M8): the stallion bolts
   at alert 100 even crouched, so neither lane rode by hand. Tune the
   first tame so a first session lands it.
4. The hub only talks (M3, M4, W3): add a vendor and a contract board,
   and turn the one-line camp NPCs into side quests.
5. Camera (M9, A1, A2): first person only, and right-click aim is not a
   toggle. D35 wants third person, with first person for a drawn bow.
6. Unfair night fights (M7, W4): three wolves at once, unseen in grass,
   with no off-screen warning. Cap attackers and draw warnings.
7. Happenings need a signal from afar (W11, W9): a thunderhead before
   the storm and a visible cue for the pasture raid.
8. Arrows run out mid-elite (W5, M5): 24 arrows, reserve 0, and R does
   not refill.
9. UI holes (U1, U8, U9, U10): the Nalati card says MOSSGATE HOLLOW,
   Gear has no stats, J opens no quest log, desktop chat is a permanent
   field, and there is no shop.
10. Look in play falls short of the hero (G1, G3, P2): a flat lilac sky
    by day and night, a dim night, horizon blocks, and a sci-fi
    hoverboard that beats the horse at its own pillar.

## Fix-first

No P row scored 0 to 2. Broken mechanics:

- `wildshard dev` at this SHA: the player can't move (server cell 4
  against a one-cell dev page, `inCell` false), title and
  `?explore=world` are blank, and Exit to Main is a 404.
- The river channel by the bridge is a soft lock on foot.
- The Nalati zone-select card is titled "MOSSGATE HOLLOW · BY
  WILDSHARD".
- Re-entry after Exit to main stuck at LOAD 0 % twice on staging.
- Check connection opens "THE CHECK DIDN'T OPEN".
- The bow quiver has no resupply (reserve 0, R does nothing).
- Kill toasts fire twice per kill, and a stale "E TALK TO ERLAN" prompt
  lingers.
- J (Journal) opens nothing.
- On portrait the minimap canvas covers the Inventory button's click
  point.
- The mounted rewards proof is red: a program row names a module the
  shard file doesn't ship.

## Verdict

Nalati has the heart of a distinctive mounted MMO zone: a Kazakh steppe
with a dense yurt camp, funny Kazakh-specific NPCs, horse taming into
kokpar, a berkut elite that lives in storms, and two bosses with
different mechanics, which the shard's own proofs fight, lose to, retry
and beat for rewards. The Qyran fight and the storm timer show what it
can be. It is not yet a fun MMO zone at the bar. There are no levels,
currency, vendor or upgrades, so the loop never makes you stronger; the
camera is first person only, against D35; the first walk from the camp
drops you into a river channel you can't leave on foot; and the
signature ride stayed out of reach by hand in both lanes. In play the
look falls short of its hero, with a flat lilac sky and a sci-fi
hoverboard, and the local `wildshard dev` path at this SHA cannot be
walked at all.

## Launch

- **Staging (the build scored):** open `https://staging.wildshard.io`,
  ZONE SELECT, the Nalati card (mis-titled MOSSGATE HOLLOW, its button
  says LOADS NALATI GRASSLANDS), ENTER ZONE. The opus lane drove it with
  `agent-browser` plus a small Playwright-over-CDP driver
  (`o/drive.mjs`) for real key codes, because `agent-browser`'s own
  `keydown` sends an empty `code`.
- **Local dev (renders, can't move):** `git archive c5e1658` into a
  scratch dir, link the repo's `node_modules` (or the exact SDK 0.9.3
  set), then `node node_modules/.bin/wildshard dev src <port>`; after
  about 5 minutes it serves `http://127.0.0.1:<port>/?skipintro`. Look,
  menus, Bag and chat work; movement, jump and fire do not. The root URL
  and `?explore=world` stay blank.
- **Shard proofs (bosses, death and restart):** from the scratch copy
  against the dev product, `NALATI_FULL_REWARDS=1 node --test
  test/ci/aqbars-journey.test.mjs
  test/reward-candidate/king-reward.test.mjs
  test/reward-candidate/mounted-rewards.test.mjs`, and `node --test
  test/ci/kurgan-journey.test.mjs test/ci/titan-journey.test.mjs
  test/ci/stealth-journey.test.mjs`. The codex scratch keeps the logs,
  not the command line; these are rebuilt from the tests' env gates.
  Aqbars, King, kurgan, Titan threshold and stealth pass; the mounted
  suite fails its program-inventory assertion.
- **Did not work:** `wildshard prove src <walk> --base ...` (browser
  admission timed out after 5 minutes for opus; SIGTERM mid-walk for
  codex).

```json
{
 "zone": "Nalati",
 "side": "wildshard",
 "sha": "c5e16581fd1f2dec25d885129119150cebfe2b48",
 "author": "merged",
 "scores": {
  "G1": 6,
  "G2": 6,
  "G3": 4,
  "G4": 5,
  "G5": 7,
  "G6": 6,
  "W1": 5,
  "W2": 7,
  "W3": 6,
  "W4": 6,
  "W5": 7,
  "W6": 5,
  "W7": 6,
  "W8": 5,
  "W9": 5,
  "W10": 3,
  "W11": 6,
  "W12": 6,
  "M1": 5,
  "M2": 0,
  "M3": 4,
  "M4": 4,
  "M5": 3,
  "M6": 3,
  "M7": 5,
  "M8": 4,
  "M9": 3,
  "M10": 7,
  "M11": 7,
  "M12": 5,
  "A1": 5,
  "A2": null,
  "A3": 5,
  "A4": 6,
  "A5": 5,
  "A6": 7,
  "A7": 4,
  "A8": 6,
  "U1": 3,
  "U2": 5,
  "U3": 5,
  "U4": null,
  "U5": 5,
  "U6": 6,
  "U7": 6,
  "U8": 4,
  "U9": 5,
  "U10": 3,
  "U11": 4,
  "P1": 4,
  "P2": 4,
  "P3": 4,
  "P4": 4,
  "P5": 3,
  "P6": null,
  "P7": 4
 },
 "opus": {
  "G1": 6,
  "G2": 6,
  "G3": 4,
  "G4": 5,
  "G5": 7,
  "G6": 6,
  "W1": 6,
  "W2": 7,
  "W3": 6,
  "W4": 6,
  "W5": 7,
  "W6": 5,
  "W7": 6,
  "W8": 5,
  "W9": 6,
  "W10": 3,
  "W11": 7,
  "W12": 7,
  "M1": 6,
  "M2": 1,
  "M3": 4,
  "M4": 4,
  "M5": 2,
  "M6": 3,
  "M7": 5,
  "M8": 4,
  "M9": 2,
  "M10": 7,
  "M11": 8,
  "M12": 5,
  "A1": 5,
  "A2": null,
  "A3": 5,
  "A4": 6,
  "A5": 5,
  "A6": 7,
  "A7": 4,
  "A8": 6,
  "U1": 4,
  "U2": 4,
  "U3": 5,
  "U4": null,
  "U5": 5,
  "U6": 6,
  "U7": 6,
  "U8": 3,
  "U9": 5,
  "U10": 2,
  "U11": 3,
  "P1": 4,
  "P2": 4,
  "P3": 4,
  "P4": 4,
  "P5": 3,
  "P6": null,
  "P7": null
 },
 "codex": {
  "G1": 7,
  "G2": 7,
  "G3": 5,
  "G4": 7,
  "G5": 8,
  "G6": 5,
  "W1": 3,
  "W2": 6,
  "W3": 6,
  "W4": 6,
  "W5": 6,
  "W6": 6,
  "W7": 6,
  "W8": 6,
  "W9": null,
  "W10": 5,
  "W11": 6,
  "W12": 6,
  "M1": 5,
  "M2": 0,
  "M3": 5,
  "M4": 4,
  "M5": 4,
  "M6": 4,
  "M7": 6,
  "M8": 3,
  "M9": 4,
  "M10": 6,
  "M11": 6,
  "M12": 5,
  "A1": 5,
  "A2": null,
  "A3": null,
  "A4": null,
  "A5": null,
  "A6": 6,
  "A7": null,
  "A8": 6,
  "U1": 2,
  "U2": 7,
  "U3": 6,
  "U4": null,
  "U5": 5,
  "U6": 6,
  "U7": 6,
  "U8": 5,
  "U9": 5,
  "U10": 5,
  "U11": 6,
  "P1": 5,
  "P2": 6,
  "P3": 5,
  "P4": 3,
  "P5": 2,
  "P6": null,
  "P7": 5
 },
 "notes": {
  "G1": {
   "s": "The look is its own: a painterly Kazakh steppe of white yurts with red koshkar-muiz bands, patterned doors, carpet racks, a kalpak-hatted elder, lupins and feather grass under the Tian Shan peaks, and the red embroidery on the bow arm carries that palette into the player view. The curated hero card is a real wow, and the camp reads well by day and night.",
   "w": "In play it never reaches the hero: the sky is a flat lilac fill in every capture from both lanes, day and night, and the spawn view is much plainer than the camp. The night palette is grey and low-contrast, green blocks sit on the horizon, and a glowing sci-fi hoverboard rides in the bottom of the frame wherever you travel.",
   "e": "o/shots/44, 86, 87, 88, 116, 120, 122; o/src/src/thumbs/nalati-grasslands-landscape.jpg; c/desktop-entry.png, camp-detail.png, camp-debug-first.png"
  },
  "G2": {
   "s": "The nomad camp is dense and right: a cauldron on a tripod, a stove and pot, chests, rugs and carpet racks, a berkut on a perch, prayer-pole banners, smoke from every yurt, flowers and wooden kokpar goals. Grass is a thick GPU field, and the bridge has a timber deck, rails and modelled log-crib piers.",
   "w": "Away from the camp the density drops: smooth slopes with scattered identical boulders and one splotchy stone texture on the rock faces. The river channel is a flat teal sheet between rubble walls, and the leopard-cave mouth is broad unbroken surfaces beside the modelled camp.",
   "e": "o/shots/61, 66, 87, 88, 90, 92, 121; c/camp-detail.png, bridge-north.png, river-east.png, aqbars-approach.png"
  },
  "G3": {
   "s": "By day shadows ground the NPCs, the storm's rain and grey wash set a mood, and there is a moon and stars at night. Camp smoke picks out the lived-in yurts, and the snow throws a cooler colour across the valley.",
   "w": "The sky never carries light: a uniform violet-lilac field at day 0.69 and at night, in both lanes' captures. Hill crests have a thin cyan rim line, distant ground and backdrop flatten together, and night play is so dim that wolves vanish into the grass.",
   "e": "o/shots/75, 86, 87, 88, 102, 116, 120; c/camp-debug-first.png, bridge-north.png, horse-bowl.png, snow-lotus-valley.png"
  },
  "G4": {
   "s": "The spawn view frames the fenced road, a signpost and twin peaks, and the bridge rails converge on the Sky Road switchbacks. The camp from the bridge, Eagle Rock, and the kokpar field against the crags and watchtower are good postcards.",
   "w": "Bright green and teal blocks sit on the horizon in several views, like an unbaked neighbour cell, and the zone edge and road show past the hills. The reverse river angle is long gravel and bare rock, a camp pole can cut a strong sightline, and the camera clips inside the bridge's log pier when you walk under it.",
   "e": "o/shots/41, 63, 75, 86, 87, 92, 120, 122; c/bridge-north.png, river-west.png, skyroad-lookback.png, camp-reverse.png"
  },
  "G5": {
   "s": "Three bands read at a glance on the map and in play: the green Kunes valley with its braided river, the golden bowl of the horse plains, and the blue-grey snow-and-rock ring of the Snow Lotus cut. The kurgan field's long gold grass and balbal stones, the camp cloth and the kokpar riders give places inside the bands an identity of their own.",
   "w": "At night the bands collapse into one blue-grey. The valley-to-bowl change is a texture blend, not a shaped edge, and close up several rock and earth surfaces are hard to place under the same low-contrast sky.",
   "e": "o/shots/51, 65, 73, 121, 122, 123, 124; c/river-east.png, kokpar-field.png, snow-lotus-valley.png, map-portrait.png"
  },
  "G6": {
   "s": "The storm has slanted rain streaks and a wind readout, and Qyran's stoop draws a light beam from the sky. Hits show an arc with a number, the kill drop is a glowing violet orb, and camp smoke rises soft and drifting.",
   "w": "River water is a flat, hard-edged sheet with no flow or foam. Sabre hits have little spark or trail, smoke reads as plain white columns, and the hoverboard's glow is a sci-fi effect, not the zone's style.",
   "e": "o/shots/66, 71, 78, 87, 102, 106, 111; c/camp-debug-first.png, river-east.png"
  },
  "W1": {
   "s": "On staging you spawn on a fenced road with a signpost, and the chip says \"TULPAR · BAQYT ATA 87 M\". The elder's talk is funny and gives a clear goal (\"Go up to the horse plains and win yourself a stallion\"), a NEW QUEST toast to the horse plains follows, and the view ahead promises an ascent.",
   "w": "Nothing on the spawn road pulls the eye; the hook is all text. The straight line from the elder toward the bridge drops you into the river channel, which you can't climb out of on foot (twice on staging; the shard's native route also found that bank too steep). Under local `wildshard dev` at this SHA the player never leaves spawn.",
   "e": "o/shots/11, 44, 45, 46, 61, 87, 94; c/desktop-entry.png, pinned-input.log, opening-native.log"
  },
  "W2": {
   "s": "17 named places across three biomes, three chapters, five condition-gated elites, two bosses, kokpar, horse taming, night ghost riders and dusk balbal warriors. The camp, bridge, Sky Road, horse plains, Eagle Rock, kokpar field, kurgan field, great kurgan and Wind Cairn each have their own dressing and use, seen in staging play, by harness pose and in the proofs.",
   "w": "With no levels or bands, depth is breadth only. Parts of the map between landmarks are empty slope, and much of the route past the camp was seen by pose or proof rather than walked by hand.",
   "e": "o/shots/51, 54, 120, 122, 123, 124; c/visual-tour.jpg, pinned-proofs.log; src/data/questContent.json `places`"
  },
  "W3": {
   "s": "Three multi-step chapters with a real arc: Tulpar (tame a stallion, win kokpar, come home), The Golden King (dusk balbal clues, the kurgan door, the King, a plaque home) and Father of the Wind (three storm feathers from a choice of sources, the Wind Cairn in a storm, Jel Ata). The writing has charm: \"Feet are for standing in stirrups\", and Gulnar Apa's \"it is not a question, it is a baursaq\".",
   "w": "There are no side quests: Gulnar, Ayan, Dauren and Erlan give a line each and nothing to do. Neither lane played past Tulpar's first step by hand, and the payoffs are titles, skins and named items.",
   "e": "o/shots/45, 46, 87, 89, 90, 91; c/map-portrait.png, pinned-proofs.log; src/data/questContent.json"
  },
  "W4": {
   "s": "A real bestiary: young and steppe wolves, a pack alpha, kokbori, the leopard Aqbars, eagles, balbal warriors, ghost riders, the Golden King and the Storm Titan. Elites are gated by storm, night and dusk, so they are soft gates in time, and the proofs show Aqbars perching and swiping and the King calling adds.",
   "w": "No levels, so no bands and no rare variants by level. By hand only wolves and Qyran were fought, and the night wolf pack stayed invisible in tall grass until it had taken half the player's health.",
   "e": "o/shots/75, 76, 78, 104, 106; c/pinned-proofs.log, visual-state.json; src/data/feats.json, eliteRoster.json, ecology.json"
  },
  "W5": {
   "s": "Qyran the Storm-Wing, fought by hand on staging, is a real set piece: storm-only, a top banner and title, a named STOOP telegraph with a light beam, a grounded punish window, about 2.5 minutes, and a drop. The proofs show both bosses as set pieces too: the King's tomb approach, coffin shield and adds, then a Golden Bow; the Titan's mounted weather gate, exposed-heart openings, support riders and its own rewards.",
   "w": "Neither final boss was fought by hand: the King and Titan evidence is simulated input, and the Titan needed three attempts under the authored Storm setting. Arrows run out at 24 with no resupply, so the ranged half of the Qyran fight just stops.",
   "e": "o/shots/104, 106, 108, 109, 111, 124; c/kurgan-exterior.png, wind-cairn.png, pinned-receipts/king-reward.json, pinned-receipts/mounted-continuation.json"
  },
  "W6": {
   "s": "The data and proofs have variety: kokpar (a mounted goat game with NPC riders, seen running), elite hunts by weather and time, dusk balbal clue fights, Qara Batyr after five night riders, a cliff-elite stalk, and a scheduled wolf raid on the pasture that the native run met and fought.",
   "w": "There are no arenas, waves or contracts, and nothing repeatable to pick at the camp. None was played by hand to its end (kokpar needs the tamed horse, balbals and riders need dusk and night, the pasture defence ended unresolved), so the row is capped as unplayed.",
   "e": "o/shots/122; c/pinned-proofs.log, wolf-native-close.log; src/data/questContent.json"
  },
  "W7": {
   "s": "Taming is a stealth toy with a TRUST arc, a HIDDEN or VISIBLE marker, a tall-grass meter and an ear icon on the stallion; the proof earns the horse in five rounds and scores with it in kokpar. The hoverboard is a fast traversal toy, and Eagle Rock and the bowl give vistas.",
   "w": "By hand the taming never landed: the stallion bolted at alert 100 even with the player crouched, and the native pilot also lost its first try. Crouch is hold-only, and no races, puzzles or collectibles were seen.",
   "e": "o/shots/71, 74, 75, 96, 106; c/supplemental-proofs.log, pinned-proofs.log, horse-bowl.png, kokpar-field.png"
  },
  "W8": {
   "s": "Each place gives a DISCOVERED toast and fills one of 17 pins in Finds, and the map fogs undiscovered places behind \"?\" pins. Elites and optional hunts unlock skins, titles and boss gear.",
   "w": "Discovery pays only a toast and a pin: no cache, chest or item for exploring was found. The \"?\" pins say where, not what or why, so the first route leans wholly on the quest chip.",
   "e": "o/shots/51, 54, 63, 73, 122; c/map-portrait.png, finds-portrait.png; src/data/ledger.json"
  },
  "W9": {
   "s": "When the road works, notices come every 25 to 40 s on staging (spawn road, camp, elder, bridge, Sky Road, plains and herd), interactions every 1 to 2 minutes (talk, quest, hoverboard, taming, fight), and set pieces land inside 15 minutes: the night wolf ambush at about 6 minutes and the storm with Qyran.",
   "w": "Two long notice gaps, about 175 s and 102 s, both come from the river-channel snag, so the opening breaks where it should build. The timing is about 17 game-minutes over four staging sessions, not one clean 15-minute run; the local dev build gave no flow at all.",
   "e": "W9 table; o/shots/11 to 79, 102 to 111; c/pinned-input.log"
  },
  "W10": {
   "s": "The spawn road is fenced and signposted, and the bridge and the graded Sky Road switchbacks read as the route from several viewpoints. The proofs crossed the bridge on foot and reached the upper grassland, the kurgan and the Wind Cairn.",
   "w": "The bridge approach is a trap: the obvious line from the camp drops you into the river channel, whose 1.5 m rubble banks can't be climbed or jumped and whose pier blocks the way under the bridge. Staging play got out only on the hoverboard, twice, and the native route found the bank too steep; a yurt sits on the line from road to elder, and fences and a tight turn by the yurt lane snag.",
   "e": "o/shots/43, 61, 63, 65, 66, 94; c/bridge-north.png, skyroad-lookback.png, opening-native.log, supplemental-proofs.log"
  },
  "W11": {
   "s": "The storm is a real happening: \"STORM 2:26 · WIND 5 M/S\" counts down to CLEARING, and Qyran exists only inside that window. Dusk wakes the balbals, the pasture raid came about 149 s after arrival with three wolves and can take sheep, and taming has a fail branch (the stallion bolts).",
   "w": "The signal from afar is weak: the storm shows only as a HUD chip with no thunderhead before it starts, and Qyran's banner appears only up close. The Titan proof forced the Storm setting, so a natural weather wait was never seen.",
   "e": "o/shots/102, 104, 108; c/wolf-native-close.log, worker-portrait.json, pinned-proofs.log; src/data/weather.json"
  },
  "W12": {
   "s": "The pillars are clear and its own: horses (taming, kokpar, the mounted Titan), the berkut, Kazakh hospitality and humour, and the steppe. The heart and charm are in the writing and the camp.",
   "w": "The signature arc, breaking a stallion and riding it into kokpar, was out of reach by hand in both lanes and shows only in proof segments. The hoverboard undercuts \"steppe on horseback\": it is faster than a horse and always there.",
   "e": "o/shots/45, 71, 74, 89, 90, 122; c/kokpar-field.png, pinned-proofs.log, pinned-receipts/mounted-continuation.json"
  },
  "M1": {
   "s": "Kokpar riders gallop on their field, herds graze the plains, an eagle circles the camp, smoke rises and the cook stands at her stove; wolves hunt at night and the day runs on. Chat carried a typed line, and camp talk reacts to mounted progress.",
   "w": "Neither lane saw another player or any chat line but its own. Camp NPCs stand still at their stations, and the storm is the only event seen running without the player.",
   "e": "o/shots/73, 88, 90, 122; c/chat-sent-portrait.png, visual-state.json"
  },
  "M2": {
   "s": "Kills count toward feats (\"Wolfbane\", \"The Big Bad\"), challenges are grouped by place and chapter, and the elder is clearly the giver.",
   "w": "There are no levels at all: no XP, no level number, no bands, no con-coloured nameplates and no \"!\" over givers. HUD, Gear and state show none (`quest.level` is `[]`) and `questContent.json` has no level field, while D32 makes levels required.",
   "e": "o/shots/53, 76, 87; c/gear-portrait.png, desktop-entry.png; src/data/questContent.json"
  },
  "M3": {
   "s": "The nomad camp is a hub at the start of the story: elder Baqyt Ata (the giver), Gulnar Apa the cook, the child Ayan and herders Dauren and Erlan, all named and talkative, around the fire, pole and hitching rail.",
   "w": "No vendor, no contract board and no service: the hub only talks, and only the elder moves anything forward.",
   "e": "o/shots/87, 88, 89, 90, 91; c/camp-debug-first.png, elder-prompt-after-e.png"
  },
  "M4": {
   "s": "Accept and track work: talking starts the chapter, the chip follows each step with a distance, and the map header shows the objective. Chat sends a line, and the proofs pay boss rewards once and refuse a second claim.",
   "w": "Neither lane saw a turn-in by hand, there is no shop to buy or sell in, and chat never carried anyone else's line. The Journal key (J) shows nothing, and E near a giver restarts the talk.",
   "e": "o/shots/46, 51, 55, 86; c/chat-sent-portrait.png, map-portrait.png, pinned-receipts/king-reward.json"
  },
  "M5": {
   "s": "Elites drop something (the violet orb after Qyran) and grant skins and titles; the King pays a Golden Bow and the Titan a Naizagai and a Sky-Marked Saddle, each once.",
   "w": "No currency, no sink, no vendor and no upgrade to buy; the dev product's loot table is empty and wolves drop nothing seen. The quiver is 24 arrows with \"reserve 0\", and R does not refill it.",
   "e": "o/shots/53, 54, 108, 111; c/built-loot.json, pinned-receipts/king-reward.json, mounted-continuation.json"
  },
  "M6": {
   "s": "Fight, feat, then title or skin exists; elites are worth hunting in their weather, the tamed horse changes the route through later challenges, and the bosses pay real gear.",
   "w": "Between those you never get stronger: no levels, no gear upgrades, four fixed Gear items. A 15-minute session ends on a toast and a title.",
   "e": "o/shots/53, 54, 111; c/pinned-proofs.log, pinned-receipts/mounted-continuation.json"
  },
  "M7": {
   "s": "The Qyran fight is good: a readable stoop telegraph, a grounded window to punish, big hit numbers. The proofs add variety: Aqbars forces patience on her perch, the King pauses for two adds, and the Titan asks for timed shots from a moving horse.",
   "w": "The night wolf pack was three attackers at once, unseen in the grass: health went 100, 64, 52 before a wolf was on screen, with no off-screen warning. Sabre melee is click-and-face with no combo, and the Titan's first phase is long laps of tight shots.",
   "e": "o/shots/75, 76, 77, 78, 106, 109, 111; c/pinned-proofs.log, wolf-native-close.log"
  },
  "M8": {
   "s": "On staging, walk and sprint are steady at about 4 to 5 m/s and the hoverboard is fast and fun. The proofs ride the tamed horse across the bowl, reach 13 m/s in kokpar, and show a real crouch-and-jump stealth interaction.",
   "w": "Riding was never played by hand, because the taming never landed. Crouch is hold-only and a 1.5 m bank can't be jumped, so the river channel traps you on foot; under local `wildshard dev` no input moved the player at all.",
   "e": "o/shots/65, 66, 71, 96; c/pinned-input.log, desktop-input.log, supplemental-proofs.log"
  },
  "M9": {
   "s": "Mouse look and pointer lock work, the touch layout has a dedicated LOOK pad, and the bow and sabre fill the first-person view well.",
   "w": "It is first person only: no camera toggle in Controls and no third-person view on foot, and the bow is first person even at rest, against D35. A desktop right-click tap left ADS false, so right-click aim is not a toggle.",
   "e": "o/shots/50, 86, 106; c/desktop-aim-toggled.png, desktop-input.log, touch-input-test.png"
  },
  "M10": {
   "s": "Coverage is wide: 15 music files (grass, King, night, sky, snow and storm, each calm and tension, plus stings) and 83 SFX (bow draw, twang and let-down, arrow impacts by surface, sabre, spear, hooves on grass, gravel and wood, horse, sheep, dog, wolf, eagle, leopard, marmot, King, thunder, stampede). Ambience beds cover camp, river, larks, wind, night, cold wind, meltwater, rain and storm.",
   "w": "Neither lane can hear, so the sound itself is `?` until Jake listens. The Sound tab credits AI generators (MiniMax-Music3, MOSS-SoundEffect, Stable Audio), so check it for genericness; whether warnings carry at the right distance is unmeasured.",
   "e": "o/dev.log audio list, o/shots/50; c/pinned/src/src/data/audioScene.json, music.json"
  },
  "M11": {
   "s": "A full day and night (day 0.78 to 0.11 over 390 game seconds), weather fronts with a storm timer and clearing, and spawns by time and weather (night wolves, dusk balbals, storm Qyran). Reasons to return: five condition-gated elites, three chapters, 17 feats with titles and skins, 17 places and optional gear claims.",
   "w": "With no levels or economy every return reason is collection, with no reset or meta clock. A fresh browser kept the Qyran kill, so the record seems tied to the name; that is unclear.",
   "e": "o/shots/102, 108, 116; c/visual-state.json, worker-portrait.json; src/data/feats.json, weather.json"
  },
  "M12": {
   "s": "The Qyran storm fight and the writing make you want to see the Golden King, and kokpar plus two mechanically distinct bosses earn a return on horseback.",
   "w": "Traversal snags, no progression or loot and an unreached mount would stop a player before the boss. Neither lane got a hand-played loop to a payoff.",
   "e": "both play logs; c/pinned-receipts/king-reward.json, mounted-continuation.json"
  },
  "A1": {
   "s": "The first-person arms are detailed and on style: an embroidered cream sleeve with a fur cuff, a leather glove, a recurve bow with a horn grip and string, a sabre with a brass guard and pommel.",
   "w": "There is no body to see: no third person, no mirror, and the Gear tab shows a faceless wire outline. Gear never changed the look in play.",
   "e": "o/shots/44, 53, 76, 109; c/desktop-entry.png, gear-portrait.png"
  },
  "A2": {
   "s": "The weapon stays aligned with the camera while looking, and the proofs show slope traversal and jump input reaching the simulation.",
   "w": "First person only on staging and no movement at all locally, so starts, stops, turns, feet on slopes, jumps and climbs can't be judged. `?`, not a guessed number.",
   "e": "c/desktop-controls.mp4, pinned-move-test.mp4, supplemental-proofs.log"
  },
  "A3": {
   "s": "The sabre swing sweeps across the view, hits land with a number arc and KILL, and Qyran shows a GROUNDED state you can see. The proofs tell bow hits, heavy sabre contacts and player death apart.",
   "w": "No hit-stop or flinch was seen on wolves, which hid in the grass, and no wolf death was visible on screen. Bow draw and release are hard to read at speed.",
   "e": "o/shots/76, 78, 109, 111; c/pinned-proofs.log"
  },
  "A4": {
   "s": "The wolf is a shaggy painterly model, and the shard's models board shows wolf, horse and sheepdog on style. Qyran's huge wings fill the frame when grounded, and kokpar riders have a clear mounted silhouette.",
   "w": "In play the wolves were small dark lumps in the grass. The leopard, balbals, ghost riders, King and Titan were not seen close; the cave frame gives a nameplate and a den, no body.",
   "e": "o/shots/78, 111; o/src/src/explore/models-nalati-grasslands.webp; c/kokpar-field.png, aqbars-approach.png"
  },
  "A5": {
   "s": "Qyran stoops on a named telegraph and grounds, a readable pattern, and the proofs log real state changes: Aqbars' perch and swipes, the King's coffin move, adds and kneel.",
   "w": "Wolf idles, lunges and deaths were not readable in any capture, and the boss states are simulation traces, not motion.",
   "e": "o/shots/78, 106, 109; c/pinned-proofs.log"
  },
  "A6": {
   "s": "Every camp NPC is distinct and in costume: Baqyt Ata's white kalpak, beard and staff, Gulnar Apa's headscarf and apron, herders in chapans, all sitting well in the dressed camp.",
   "w": "Faces are simple and go muddy at night, and at a distance several people are easiest to tell apart by their station.",
   "e": "o/shots/44, 45, 87, 88, 90; c/camp-detail.png, elder-debug.png"
  },
  "A7": {
   "s": "NPCs hold poses with props (staff, bread), and Ayan has a patrol around the pole in the source; the client logged him moving.",
   "w": "NPCs don't turn to face you when you talk: Ayan's talk framed the pole, not Ayan. No talk animation, routine or reaction was seen.",
   "e": "o/shots/45, 90; c/pinned/src/test/proof/nalati-grasslands/verbTape.ts"
  },
  "A8": {
   "s": "Kokpar riders gallop in stride, herds graze, the eagle perches in camp, and the horse model is good on the board; the horse proof covers gaits, bucking and carrying a rider round a scored field.",
   "w": "Riding was never played by hand, so seat, reins and the gallop from the saddle are unjudged. Creatures in the open are small and far.",
   "e": "o/shots/73, 122; o/src/src/explore/models-nalati-grasslands.webp; c/kokpar-field.png, horse-bowl.png"
  },
  "U1": {
   "s": "The world title, a diorama of every zone, is striking, and Nalati's zone-select card wears its golden-hour hero art.",
   "w": "The Nalati card is titled \"MOSSGATE HOLLOW · BY WILDSHARD\" while its button says LOADS NALATI GRASSLANDS, on portrait and desktop, and nothing on the title carries Nalati's own tone. Under `wildshard dev` the title is blank and Exit to Main goes to a 404.",
   "e": "o/shots/08, 30, 32, 83; c/first-play-portrait.png, exit-to-title-portrait.png"
  },
  "U2": {
   "s": "It is detailed: LOADING NALATI GRASSLANDS with named stages, elapsed time, time left and per-step rows, and on the phone it sits over a blurred Nalati camp backdrop of yurts and a pennant pole.",
   "w": "On staging desktop the backdrop is plain dark, the rows are engine internals (\"Application modules\", \"8 quick steps\") rather than the zone, and DOWNLOAD can say Waiting while the load moves. Twice a re-entry stuck at 0 % with a frozen 00:00.0 timer.",
   "e": "o/shots/10, 35, 85, 114; c/loading-portrait.png, pinned-loader-detailed.png"
  },
  "U3": {
   "s": "HP (VITALS) shows only after you are hurt, the quest is one chip under the minimap, discovery uses a toast, and the elite banner appears only for the elite; idle desktop leaves most of the scene clear.",
   "w": "Kill toasts double and stack with other notices, and pose discoveries stack several notices under the quest. The storm chip covers the ammo panel, the target nameplate overlaps VISIBLE, the tall-grass hint sits mid-screen, a stale \"E TALK TO ERLAN\" lingered, and the big ammo panel and the phone's full aim, dodge and jump set are permanent.",
   "e": "o/shots/75, 77, 102, 104, 106, 107, 111; c/pinned-first-portrait.png, wind-cairn.png"
  },
  "U4": {
   "s": "Layout in emulation, not touch: with touch on, portrait 402x874 has fixed MOVE and LOOK pads, a 96 px FIRE primary, 60 px AIM, DODGE and JUMP, and HOVER and a weapon wheel on the left edge, about 7 thumb targets; chat collapses to an icon beside the mic.",
   "w": "With touch on, landscape 874x402 is a full-screen ROTATE TO PORTRAIT gate; viewport-only landscape plays with the desktop HUD, where the talk box spans about 60 % of the width through the middle and the storm chip sits on the ammo panel. On portrait the minimap canvas covers the Inventory button's click point. `?` for every lane by the pilot anchor.",
   "e": "c/pinned-first-portrait.png, landscape-layout.json, rotate-landscape-blocker.png; o/shots/48, 102, 103, 104; o/src/src/explore/compare/nalati-camp-live.jpg"
  },
  "U5": {
   "s": "Clean and readable, with independent slots: minimap, quest chip, a 3-slot hotbar with keys, an ammo panel, chat and an elite banner, with room for the scene between groups.",
   "w": "Not a full MMO HUD: no unit frame, no target frame except for elites, no buff row, XP bar, party or pinned quest list, and three hotbar slots. The permanent chat field looks sparse, and the bag tab overlaps the minimap.",
   "e": "o/shots/86, 87, 106; c/desktop-entry.png, desktop-perf.png"
  },
  "U6": {
   "s": "A painted terrain minimap with north, the player arrow, POI and creature dots, a skull at the boss and the quest bearing; it updates from camp to river, golden bowl and snow.",
   "w": "It is small and its terrain paint busy, with an unpainted dark strip across the top at spawn and the bag tab over its edge. Distance lives in the chip, not on the map, and there is no legend.",
   "e": "o/shots/73, 75, 124; c/desktop-entry.png, snow-lotus-valley.png"
  },
  "U7": {
   "s": "The map shows Nalati and its grid neighbours with fog, \"?\" pins, quest markers, an anchor for Baqyt Ata, an objective header and three zoom steps, enough to plan a basic route.",
   "w": "The legend is two items (POI, YOU), the \"?\" pins carry no type, there are no route lines, and neighbour cells are flat colour.",
   "e": "o/shots/51, 52; c/map-portrait.png"
  },
  "U8": {
   "s": "Gear lays weapons out as cards around a body with a Held state and ammo counts, and tapping a weapon holds it; Finds records elites and places on its own tab.",
   "w": "No stats, item details or upgrades and few inventory operations; the body is a neon wire outline and the spear and sabre share one icon. Finds' Places grid is rows of giant pin icons that read as placeholder.",
   "e": "o/shots/53, 54; c/gear-portrait.png, finds-portrait.png"
  },
  "U9": {
   "s": "The next step is always in the chip with a distance and step count (\"TULPAR 1/3 · HORSE PLAINS 188 M\"), and the map header repeats the objective.",
   "w": "There is no readable quest log: J shows nothing, and the only log is the terse map strip, with no history and no later steps or chapters.",
   "e": "o/shots/46, 51, 55; c/map-portrait.png"
  },
  "U10": {
   "s": "On the phone, chat opens from a compact icon, the mic has its own button with a once-only hint, and a sent line echoes under a guest name.",
   "w": "On desktop chat is a permanent \"Say something\" field, not an icon with a badge, and on the phone the sent line lingers as a truncated strip beside the controls. There is no shop UI at all.",
   "e": "o/shots/50, 86; c/chat-portrait.png, chat-sent-portrait.png"
  },
  "U11": {
   "s": "The mic hint is brief and dismissible, the tall-grass crouch hint shows once (the stealth proof checks it), and the frame meter sits behind a Developer Mode switch.",
   "w": "A \"V0.1.111 · RELOAD\" tag sits on the title and load screens (not in play), and the loader shows engine internals. Check connection opens \"THE CHECK DIDN'T OPEN\", the dev Exit to Main is a raw 404, and a stale talk prompt lingers.",
   "e": "o/shots/21, 30, 83, 85, 86; c/developer-settings.png, exit-to-title-portrait.png, supplemental-proofs.log"
  },
  "P1": {
   "s": "The camp, yurts, fabrics, bow and timber bridge are authored, themed work, with shaped roads, grass and gravel and no grid floors or grey blocks near the road.",
   "w": "Flat bright green and teal blocks show on the horizon. Crude flat bow-tie butterfly cards hang over the bridge, a hill and the spawn road; the Gear wire stencil and the Finds pins read as stand-ins, and the cave entrance is plain blocks around a dark mouth.",
   "e": "o/shots/41, 53, 54, 61, 75, 87, 92, 94; c/desktop-entry.png, gear-portrait.png, aqbars-approach.png"
  },
  "P2": {
   "s": "The camp is one style: yurts, clothing, grass and warm pack props share a material vocabulary, and the golden plains and snow keep it while changing colour.",
   "w": "Style drift: a glowing sci-fi hoverboard and a generic cyan HUD on a painterly Kazakh steppe, and the shard's own frame has a ringed gas giant in a sky that plays flat lilac. Low-detail cave shapes sit beside dense camp detail, some terrain blends abruptly between grey, green and road, and talks don't face the speaker.",
   "e": "o/shots/71, 90, 116; o/src/src/explore/compare/nalati-gully-live.jpg; c/visual-tour.jpg, aqbars-approach.png"
  },
  "P3": {
   "s": "The camp and bridge hold up from every side walked, including reverse and cross-river views, and the snow valley has a strong profile from below.",
   "w": "The river channel's walls and water are flat and dead, the bridge pier has no inside and the camera goes in it, crest rim lines and the zone edge show from the valley road, and the reverse pass shows sparse grass and a gravel-heavy riverbed.",
   "e": "o/shots/63, 66, 120; c/camp-reverse.png, river-east.png, river-west.png"
  },
  "P4": {
   "s": "Collisions hold: no falls through the world, fences and yurts block as solids, and the proofs walk a grounded actor through the real colliders, kokpar's stone rim included.",
   "w": "A 1.5 m rubble bank is an unclimbable wall that traps the player, the camera clips into the bridge pier, and fences, a yurt edge and a waypoint by the yurt lane snag on obvious lines.",
   "e": "o/shots/61, 63, 65; c/opening-native.log, supplemental-proofs.log"
  },
  "P5": {
   "s": "No page errors were logged on staging in the zone, it reloaded in about 15 s, and state survived on the server. Locally the scene, menus and chat loaded again and again, and the King and elite proofs ran to the end.",
   "w": "Local `wildshard dev` at this SHA is unplayable for both lanes: the player never leaves spawn (the server seats the player in cell 4 against a one-cell dev page, so `link.inCell(4)` is false), title and explore are blank and Exit to Main is a 404. On staging, re-entry stuck at 0 % twice and Check connection fails; browsers and dev processes died several times in both lanes, cause unproven on a shared machine.",
   "e": "o/shots/08, 21, 113, 114; c/pinned-move-test.mp4, desktop-input.log, exit-to-title-portrait.png, server-exits.txt"
  },
  "P6": {
   "s": "Desktop headless: the worker reported 59.9 fps, 60 ticks a second and a main-thread p95 of 0.1 ms, and the dev overlay showed 193 draws and 5.1M triangles. One idle 402x874 headless sample ran about 30 fps.",
   "w": "None of it is a phone. Staging JS heap ran 350 to 740 MB and the dev overlay read 1.0 to 1.3 GB at spawn, against the shard's own 1.2 GB envelope. `?` until Jake plays it on the device.",
   "e": "o: `__workerClient()` on the dev page; c/worker-portrait.json, desktop-perf.png"
  },
  "P7": {
   "s": "Death and restart work: in the King proof the King kills the player, the retry wins and the Golden Bow is claimed (receipt complete, 2 attempts). The mounted proof tames the horse, wins kokpar, kills the Titan and records both its rewards.",
   "w": "No fresh hand-played run reached a boss in either lane; the proofs are separate simulated segments, the Titan under the forced Storm setting. The mounted proof is red (a program row names a module the shard file doesn't ship), and no zone-complete moment was seen, only a chapter-complete card in `chapterStory.json`.",
   "e": "c/pinned-receipts/king-reward.json, mounted-continuation.json, pinned-proofs.log; src/data/chapterStory.json"
  }
 },
 "verdict": "Nalati has the heart of a distinctive mounted MMO zone: a Kazakh steppe with a dense yurt camp, funny Kazakh-specific NPCs, horse taming into kokpar, a berkut elite that lives in storms, and two bosses with different mechanics, which the shard's own proofs fight, lose to, retry and beat for rewards. The Qyran fight and the storm timer show what it can be. It is not yet a fun MMO zone at the bar. There are no levels, currency, vendor or upgrades, so the loop never makes you stronger; the camera is first person only, against D35; the first walk from the camp drops you into a river channel you can't leave on foot; and the signature ride stayed out of reach by hand in both lanes. In play the look falls short of its hero, with a flat lilac sky and a sci-fi hoverboard, and the local `wildshard dev` path at this SHA cannot be walked at all.",
 "top_strengths": [
  "Set-piece encounters: Qyran the Storm-Wing, fought by hand on staging, is storm-only with a banner, a STOOP telegraph and a grounded punish window; the proofs show the Golden King (coffin shield, adds, a retry after death) and the mounted Storm Titan as distinct bosses.",
  "The horse fantasy as a real arc: taming is a stealth toy with a TRUST arc and tall-grass cover, it leads into kokpar at 13 m/s, and the same saddle carries the Titan fight.",
  "World systems: day and night, a storm with a countdown, and elites, raids and spawns tied to storm, dusk and night give happenings and reasons to return.",
  "The camp and its people: dense authored dressing (yurts, carpets, a berkut, smoke) and costumed NPCs whose writing is funny and Kazakh-specific.",
  "Biomes and places: the green Kunes valley, the golden bowl and the snow ring read at a glance, with 17 named places, discovery toasts and a fogged map."
 ],
 "top_gaps": [
  "No progression (M2, M5, M6): no levels, XP, con colours, currency, vendor or upgrades. Levels and bands, a coin with a sink and gear upgrades would lift M the most.",
  "The river-channel trap at the bridge (W10, W1, W9, P4): the obvious path drops you into a channel you can't leave on foot. Add ramps or a lower bank and a clear bridge approach.",
  "The signature ride is out of reach (W7, W12, M8): the stallion bolts at alert 100 even crouched, so neither lane rode by hand. Tune the first tame so a first session lands it.",
  "The hub only talks (M3, M4, W3): add a vendor and a contract board, and turn the one-line camp NPCs into side quests.",
  "Camera (M9, A1, A2): first person only, and right-click aim is not a toggle. D35 wants third person, with first person for a drawn bow.",
  "Unfair night fights (M7, W4): three wolves at once, unseen in grass, with no off-screen warning. Cap attackers and draw warnings.",
  "Happenings need a signal from afar (W11, W9): a thunderhead before the storm and a visible cue for the pasture raid.",
  "Arrows run out mid-elite (W5, M5): 24 arrows, reserve 0, and R does not refill.",
  "UI holes (U1, U8, U9, U10): the Nalati card says MOSSGATE HOLLOW, Gear has no stats, J opens no quest log, desktop chat is a permanent field, and there is no shop.",
  "Look in play falls short of the hero (G1, G3, P2): a flat lilac sky by day and night, a dim night, horizon blocks, and a sci-fi hoverboard that beats the horse at its own pillar."
 ],
 "fix_first": [
  "`wildshard dev` at this SHA: the player can't move (server cell 4 against a one-cell dev page, `inCell` false), title and `?explore=world` are blank, and Exit to Main is a 404.",
  "The river channel by the bridge is a soft lock on foot.",
  "The Nalati zone-select card is titled \"MOSSGATE HOLLOW · BY WILDSHARD\".",
  "Re-entry after Exit to main stuck at LOAD 0 % twice on staging.",
  "Check connection opens \"THE CHECK DIDN'T OPEN\".",
  "The bow quiver has no resupply (reserve 0, R does nothing).",
  "Kill toasts fire twice per kill, and a stale \"E TALK TO ERLAN\" prompt lingers.",
  "J (Journal) opens nothing.",
  "On portrait the minimap canvas covers the Inventory button's click point.",
  "The mounted rewards proof is red: a program row names a module the shard file doesn't ship."
 ]
}
```
