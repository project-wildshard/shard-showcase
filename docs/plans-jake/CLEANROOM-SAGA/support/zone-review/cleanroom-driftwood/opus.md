# Driftwood, clean room: opus review

- **Zone:** Driftwood Isle
- **Side:** cleanroom
- **Repo:** `/Users/raynos/projects/game-demos/driftwood-clean-room`
- **SHA:** `8e44c79f7d6ca7f9954bc94d54827b458733c680` (HEAD equal to
  origin/main, clean tree, untouched through the review)
- **Author:** opus (Opus 5.5, blind draft)
- **Date:** 2026-12-01
- **Launch:** `git archive` of the SHA into scratch, the repo's own
  `node_modules` symlinked in, then
  `DW_PORT=5290 npx vite --port 5290 --strictPort`. It worked first
  time. The server was killed from outside twice (the engine release
  and a later sweep); each restart worked the same way.
- **Browser:** agent-browser, session `zr-driftwood-cleanroom-opus`,
  phone portrait 402x874 at dpr 2 with `?touch`, then landscape
  874x402 and desktop 1440x900 (no `?touch`).
- **Evidence:** `shots/` means
  `tmp/zone-review/driftwood-cleanroom-opus/shots/`; the hand-play
  log is `tmp/zone-review/driftwood-cleanroom-opus/playlog.md`; boss
  bot logs are `trial-maw.log` and `trial-final.log` beside it.
  `media/` means the zone repo's `docs/media/`.

## How it was played

1. **Fresh save, by hand, 15 minutes of game clock** in phone
   portrait, from "Wash ashore" to Keeper Fitch on Lighthouse Rock
   (level 1 to 7). Input went through the game's own input, by
   dispatched key events and `game.input.press`, steered by small
   waypoint and melee scripts in scratch. One teleport (`__dw.tp`)
   was used to reach Fitch after three failed walk routes up the rock.
2. **The zone's level-13 save** (`tools/bots/saves/mq10-level13.raw`):
   Port Barnacle, the shop at a second vendor, the harpoon in first
   person, band 7–9 at Mossback, the elite Greatmaw, band 10–12 at
   Skull Cove, band 13–15 at Emberpeak (melee and harpoon).
   Teleports were used to reach each band.
3. **Admiral Maw** with the zone's fair boss bot
   (`tools/bots/trial.sh`, skill 0.6), which reads telegraphs and
   rolls, with no teleports or free damage in the fight.
4. **Old Hunger, the final boss** with the zone's
   `tools/bots/final-fair.sh 0.6 15` from the level-19 save. It won,
   and the ending fired. The browser had died before I could capture
   the ending, so I reloaded the same save and fired the ending
   trigger by hand to watch and capture the 20-second cinematic.
5. **Landscape and desktop HUD**, the desktop zone map, the Dry Deep
   (Lanternroot) and a swim and shallow dive in the Coral Gardens,
   all from the level-19 save.

Audio was never heard (headless browser), so M10 is `?`.

## Scores

| Id  | Score | Id  | Score | Id  | Score | Id  | Score |
|-----|------:|-----|------:|-----|------:|-----|------:|
| G1  | 7     | W7  | 7     | M7  | 5     | U3  | 4     |
| G2  | 6     | W8  | 7     | M8  | 6     | U4  | ?     |
| G3  | 7     | W9  | 5     | M9  | 7     | U5  | 5     |
| G4  | 5     | W10 | 3     | M10 | ?     | U6  | 7     |
| G5  | 8     | W11 | 6     | M11 | 7     | U7  | 6     |
| G6  | 7     | W12 | 8     | M12 | 6     | U8  | 5     |
| W1  | 5     | M1  | 4     | A1  | 7     | U9  | 7     |
| W2  | 8     | M2  | 6     | A2  | 6     | U10 | 2     |
| W3  | 7     | M3  | 5     | A3  | 6     | U11 | 6     |
| W4  | 7     | M4  | 3     | A4  | 7     | P1  | 7     |
| W5  | 7     | M5  | 4     | A5  | 6     | P2  | 6     |
| W6  | 6     | M6  | 6     | A6  | 6     | P3  | 5     |
|     |       |     |       | A7  | 4     | P4  | 4     |
|     |       |     |       | A8  | 6     | P5  | 4     |
|     |       |     |       | U1  | 8     | P6  | ?     |
|     |       |     |       | U2  | 1     | P7  | 6     |

### Category and overall scores

| Category                          | Score | `?` |
|-----------------------------------|------:|----:|
| G: Graphics                       | 6.67  | 0   |
| W: Good zone, content, world      | 6.33  | 0   |
| M: Good and fun MMO               | 5.36  | 1   |
| A: Animated and detailed          | 6.00  | 0   |
| U: UI and HUD                     | 5.10  | 1   |
| P: Polished, no slop              | 5.33  | 1   |
| **Overall** (mean of the six)     | 5.80  | 3   |

## G: Graphics

### G1 Look and feel: 7

**Strength.** It has its own, consistent toon style: chunky faceted
islands, saturated teal water, a ringed planet hanging in the sky, and
a hero with spiky hair whose gear shows. The title is a live 3D camp
under that planet, and the Dry Deep (Lanternroot) and the ending's
glowing underside of the sea are real wow frames. It never reads as
AI-concept slop.

**Weakness.** The wow is uneven. Away from the set pieces, big plain
faceted cliffs (Lighthouse Rock, the Skull Cove walls, the Mossback
slopes) fill the frame with flat grey, brown or green planes. Several
camera views are dominated by one untextured face.

**Evidence.** shots/p-title.png, p-intro-1.png, p-desk-drydeep.png,
p-ending-a.png, p-summit.png, p-band10-1.png, p-band7-1.png;
media/golden/lanternroot.jpg.

### G2 Detail of the zone: 6

**Strength.** Castaway Camp and Port Barnacle are well dressed, with
huts, a dock, bunting, lanterns, crates and palms. Lanternroot has
hanging lanterns, glowing pillars and mushroom houses, and the
Mossback ruin has columns and a glowing crystal. Underwater there is
coral, kelp and a tinted, caustic sea floor.

**Weakness.** Between the dressed spots the land is sparse. The
cliffs and slopes are bare planes with no rock detail, scatter or
texture, and the open sea between isles is empty. The density is
right for the hubs and thin for the 30-odd places in between.

**Evidence.** shots/p-walk-1.png, p-port.png, p-greatmaw-1.png,
p-desk-dive.png, p-skull.png, p-summit-2.png.

### G3 Light and image: 7

**Strength.** The 15-minute day runs through a warm dusk into a blue
night with a dense star field, never black. Storms turn the sky slate
blue with rain curtains, and shadows anchor the hero and props. The
Dry Deep and the Maelstrom Keep have their own lighting (bioluminescent
blue, cyan shafts).

**Weakness.** Some interiors and cliff faces sit in flat ambient light
with no shadow shape, so forms read as cut-outs (the Skull Cove cage
frame, the desktop Mossback cliff). The rain in the port reads as grey
vertical stripes more than weather.

**Evidence.** shots/p-nest-take.png, p-sail-day.png, p-vista-2.png,
p-port.png, p-maw-5.png, p-desk-drydeep.png.

### G4 Composition: 5

**Strength.** The planned views are good. The sail-in, the vista from
the plank to Stiltwick, the ending's climb out of the Throne, and the
fixed boss arenas are all framed with care. The vista points frame
real landmarks.

**Weakness.** The gameplay camera often ends up badly placed. It gets
squeezed under awnings and against walls in camp, sits inside palm
fronds on the zipline, framed a wall during dialogue, and filled the
top half of the screen with the sail on boarding. In landscape at
camp, a hut's arches cut across the hero.

**Evidence.** shots/p-walk-1.png, p-crabs-2.png, p-talk-3.png,
p-zip.png, p-boat-board.png, p-land-explore.png, p-plank.png.

### G5 Biomes look distinct: 8

**Strength.** Every place reads at a glance:
- the sandy camp;
- stilt-village shallows;
- the lighthouse rock;
- a red volcano with ash and embers (Emberpeak);
- jungle ruins (Mossback);
- the storm-lit, glassy Maelstrom Keep;
- a teal coral sea;
- the blue, lantern-lit Dry Deep under the sea;
- the violet Throne.

Shape, colour and light all change, not just the ground tint.

**Weakness.** Within the surface band the small isles (Twin Palms,
Hermit's Islet, Turtle Rock) look alike: the same sand ring, green cap
and palms. Skull Cove looked like a generic cliff rather than a skull.

**Evidence.** shots/p-ember.png, p-greatmaw-2.png, p-maw-3.png,
p-desk-drydeep.png, p-desk-dive.png, p-final-8.png, p-desk-map.png.

### G6 Effects: 7

**Strength.** The effects are on style and plentiful. There is a
cyan slash arc, a whirl and heavy-finisher swooshes, and damage
numbers. Maw has tidal rings and bubble bursts, Old Hunger glows and
throws a "Stranded" eye phase, ash hawks shed embers, and a storm
throws a waterspout.

**Weakness.** In the Maw fight the bubbles and rings flood the screen
and hide the boss. The rain is flat stripes, and water splashes on
entry are small. The vista "found" moment has no camera beat, only a
toast.

**Evidence.** shots/p-fight-crab-3.png, p-greatmaw-2.png, p-maw-3.png,
p-final-3.png, p-shoot-hawk-1.png, p-port.png, p-vista-1.png.

## W: Good zone, good content, good world

### W1 First five minutes: 5

**Strength.** The hook is strong. A five-second sail-in lands you at
Castaway Camp, Nana Koa has witty lines and gives a clear first task
(crabs), and the quest tracker and waypoint point the way. The first
fights level you from 1 to 3 in 25 seconds.

**Weakness.** The way is not clear on the ground. A cliff walls the
camp off from the crab meadow, and the only way down is a ramp to the
east. Jellies chased me back into camp and killed me during
dialogue, which doesn't pause, so I died at the hub inside five
minutes. The shop Nana offers does not open.

**Evidence.** playlog.md 0:00–5:00; shots/p-intro-1.png,
p-talk-1.png, p-crabs-1.png, p-respawn.png, p-fight-gull.png.

### W2 Zone depth: 8

**Strength.** It is a big zone: 20 surface places, 3 sea places and
11 Dry Deep places, with bands running 1–3 up to 20. There are two
map layers (the Isles and the Dry Deep), a boat, a whirlpool descent
and an underwater layer. None of the places I visited were filler;
each had enemies, an NPC or a find.

**Weakness.** In 15 hand-played minutes I saw only four places. The
rest I reached by teleport from saves, so their depth between the
landmarks is partly inferred from the layout and the map. Several
small isles look like filler on the map.

**Evidence.** src/world/layout.ts:112–150 (place list with bands);
shots/p-desk-map.png, p-skull.png, p-mossback.png, p-ember.png,
p-desk-drydeep.png.

### W3 Zone quests: 7

**Strength.** The main quest is a long chain with a reason:
- light the lamp at the lighthouse;
- Scuttle's chart into the Maelstrom;
- "Storm Maelstrom Keep and beat Dread Admiral Maw";
- "Talk to Smith Brakka" at Emberpeak;
- "Crown the Tide: Beat Old Hunger".

Side quests (the gull payoff, Fitch) and the bounty board have
payoffs and titles. The boat is handed to you as a story beat.

**Weakness.** The steps are mostly "talk to X, go to Y, kill Z". The
summaries are good, but the quests that I played had little local
twist. Fitch says Nana's line when idle, which breaks the fiction at
the first main payoff.

**Evidence.** shots/p-board-claimed.png, p-fitch-talk.png,
p-maw-3.png, p-final-3.png; playlog.md "Fitch idle line".

### W4 Zone enemies: 7

**Strength.** Each band has several distinct types:
- crabs, jellies and gulls early;
- lost sailors and bruisers at the lighthouse;
- skinks and cutthroats at Mossback;
- corsairs and tigerfins at Skull Cove;
- ash hawks at Emberpeak.

There is a rare golden crab. Named elites (Old Pincer, Greatmaw,
Cindermaw, Mother of Lures, Gale-Rider) sit in their places.

**Weakness.** Elites don't gate anything. Greatmaw (level 9) died to
nine swings from a level-13 hero, and nothing stops you walking past
one. Bands mix badly at Lighthouse Rock, where five enemies aggroed
at once on the climb.

**Evidence.** src/data/roster.ts:81–91; shots/p-greatmaw-2.png,
p-fight-rock-1.png, p-band13-1.png; playlog.md Lighthouse Rock.

### W5 Special bosses: 7

**Strength.** The bosses are real set pieces:
- **Dread Admiral Maw:** in a walled arena at the bottom of the
  Maelstrom, with a "LEVEL 15 · BOSS" bar, tidal rings and a trident
  sweep and thrust.
- **Old Hunger:** a level-20, two-phase fight in the Throne of Tides,
  with a "Stranded: strike the eye" beat, followed by an ending
  cinematic.

Both are behind story steps, so neither is fought by accident.

**Weakness.** I watched both through the zone's fair bot rather than
by thumb, so how well they read in the hand is inferred. Old Hunger
took 16 coconuts in 133 seconds at skill 0.6, which looks
potion-gated. In the Maw fight the bubble FX hide the boss's tells.

**Evidence.** trial-maw.log (won, 49 s, 0 deaths, 30 telegraphs,
min HP 24 %); trial-final.log (won, 133 s, 0 deaths, phases 1–2,
16 potions); shots/p-maw-3.png, p-maw-5.png, p-final-3.png,
p-final-8.png.

### W6 Combat activities: 6

**Strength.** The bounty board lists 39 creatures with joke titles to
claim. There are rare variants to hunt, the named elites and the
bosses, and the Ghost Tide happening.

**Weakness.** Apart from bounties, I found no arenas, waves or timed
fights, so the combat activities are mostly "find and kill". The
bounties are passive: you claim them later rather than take them on.

**Evidence.** shots/p-board.png, p-board-claimed.png, p-sail-1.png.

### W7 Non-combat activities: 7

**Strength.** There is plenty to do without a fight: sailing,
ziplines, vista points (out of 10), shells (out of 40), bottles,
caches, low-tide dig spots, tide bells, signs, campfires, root lifts
to the Dry Deep, swimming and diving, and the Skimmer manta whistle.

**Weakness.** The zipline is three seconds long, and the vista is a
toast with XP and no camera beat. I found no puzzle or race. Several
activities are just "touch it to collect".

**Evidence.** shots/p-zip.png, p-vista-1.png, p-plank.png,
p-sail-day.png, p-desk-dive.png; playlog.md 5:50–8:30.

### W8 Exploring pays: 7

**Strength.** Climbing the lookout paid a vista and a view of
Mossback. Planks led to a shell and a Stiltwick view, the rare golden
crab dropped extra, and the journal's Finds tab tracks collections.
Low tide opens dig spots, so timing your visit pays.

**Weakness.** The hints are weak. The map doesn't name undiscovered
places, and there are no secret markers or rumours. Finds are counts
more than stories.

**Evidence.** shots/p-lookout-top.png, p-nest.png, p-plank.png,
p-fight-rock-2.png, p-talk-1.png (journal).

### W9 Density and flow: 5

**Strength.** Once the boat arrives (8:20), the flow is good: the
Sandpiper, the bounty board, the Ghost Tide, the Crown Stones and a
dolphin, Lighthouse Rock, a storm with a waterspout, and a rare crab,
all inside four minutes. There were interactions every minute or so.

**Weakness.** The first eight minutes are slow: 15 notices in 15
minutes, a mean gap of 60 seconds against a bar of 20–40, and one gap
of 160 seconds. Most of that is the cliff wall and the deaths at the
hub. There were two set pieces in 15 minutes (first sail with the
Ghost Tide, and the storm waterspout).

**Evidence.** W9 table below; playlog.md "W9 notices".

### W10 Built well: 3

**Strength.** The roads in camp and the docks lead somewhere. The
lookout, the planks and the ziplines are purpose-built routes, and
the boat makes the sea a road.

**Weakness.** Traversal snags everywhere:
- the camp is walled from the first quest by a cliff;
- the hero catches on the shop counter;
- the lookout's first step is 1.6 m above the slope, and I walked
  under the deck three times;
- Lighthouse Rock's summit had no walk route in three tries, and
  even the zone's own media stops below it;
- the boat grounds on a sandbar at low tide;
- my melee bot stalled on the Mossback slopes.

The zone's own playbot teleports to the nest.

**Evidence.** playlog.md camp, lookout and summit; shots/p-crabs-1.png,
p-stairs-side.png, p-summit.png, p-summit-2.png; playbot.js:49.

### W11 Happenings: 6

**Strength.** The Ghost Tide happening announces itself while you
sail. A storm rolls in with rain and a waterspout that "throws the
Sandpiper", and the tide rises and falls, with the map saying "tide
low". These are signals you see from afar.

**Weakness.** I saw no timer and no fail branch. The happenings are
toasts and weather rather than events you join, win or lose.

**Evidence.** shots/p-sail-1.png, p-sail-2.png, p-port.png;
playlog.md 10:05 and 11:50.

### W12 Pillars and signature moment: 8

**Strength.** "The sea is held up" is a real pillar. The planet hangs
overhead, the Dry Deep lies under the sea with waterfalls going up,
and the ending climbs from the Throne up through the water column to
the sky. Sailing a little boat between toy isles is the signature, and
it has charm.

**Weakness.** The signature doesn't show up until the boat (8:20) and
the Dry Deep (via a root lift). The first ten minutes are a generic
beach.

**Evidence.** shots/p-title.png, p-sail-day.png, p-desk-drydeep.png,
p-ending-a.png, p-ending-c.png.

## M: Good and fun MMO

### M1 Feels alive like an MMO: 4

**Strength.** There is life without you: the Ghost Tide, storms, a
dolphin, gulls overhead, and creatures that wander and respawn in
about three minutes. Port Barnacle and Lanternroot have several NPCs.

**Weakness.** There are no other adventurers and no chat, and the
NPCs stand at their posts with no routines. It feels like a
single-player adventure, not an MMO zone.

**Evidence.** shots/p-port.png, p-desk-drydeep.png, p-sail-2.png;
src/game/setpieces.ts:1347 (wander is for creatures).

### M2 Levels from kills, bands, con colours: 6

**Strength.** Levelling from kills is quick and clear (level 1 to 3
in 25 seconds, level 7 by about 12 minutes). Bands show on the map as
"Lv 4–6" under each discovered place, and nameplates show "Lv N".

**Weakness.** The levelling is too fast early. Nameplate level text
looked the same orange or yellow whether a foe was four levels under
(Greatmaw) or one over (Ash Hawk), so con colours weren't visible.
I did not see grey and yellow "!" givers.

**Evidence.** shots/p-greatmaw-2.png, p-shoot-hawk-1.png,
p-desk-map.png; playlog.md 2:56.

### M3 A hub: 5

**Strength.** Castaway Camp has Nana (quest giver and vendor), the
bounty board, a dock and a campfire. Port Barnacle has Tully, Odessa
and a vendor, and Lanternroot has Elder Lumen.

**Weakness.** The hub's vendor can't be used: "Let me see your wares"
never opens the shop, at both Nana and Odessa. The hub is also
unsafe, since enemies follow you in and kill you mid-talk.

**Evidence.** shots/p-wares.png, p-shop.png, p-board.png;
src/sim/quests/engine.ts:723, src/ui/hud.ts:226.

### M4 Quests, chat and shops as systems: 3

**Strength.** Quests accept, track (with a tracker and a waypoint
showing the distance) and turn in cleanly. Dialogue choices work, and
bounties claim.

**Weakness.** Buying and selling are broken from play. The dialogue's
shop option opens a view with only "Done", and selling exists only
inside that unreachable panel. There is no chat at all. That leaves
two of the six verbs dead and one missing.

**Evidence.** src/sim/quests/engine.ts:723 and src/ui/hud.ts:226
(`shopId` read from the first view, which has none); shots/p-shop.png
(no panel); p-shop-forced.png (panel only opened by debug).

### M5 Loot and economy: 4

**Strength.** Sand dollars pile up (932 at level 13, 2,793 at level
19), and coconuts heal. The bag has clean item icons, and weapons
(sword, anchor, trident, harpoon, flintlock, blunderbuss) are real
upgrades.

**Weakness.** With the shop unreachable, the currency has no sink in
play. Drops are mostly coin and coconuts, and the upgrades come from
the story, not from loot or buying.

**Evidence.** shots/p-bag.png, p-hero.png, p-port.png,
p-desk-explore.png.

### M6 Core loop: 6

**Strength.** You fight, level fast, unlock weapons and skills, and go
to harder bands across the sea. The 15-minute hand session ended on a
real payoff: the boat, the open sea, and reaching the lighthouse
keeper.

**Weakness.** The loop leans on levels, not gear: there's no shop and
little loot. Out-levelling an area turns its elites into pushovers
(Greatmaw), while a band-level fight (ash hawks) killed me in nine
seconds.

**Evidence.** playlog.md; shots/p-greatmaw-2.png, p-band13-1.png.

### M7 Combat is fun: 5

**Strength.** Telegraphs are clear red ground rectangles and rings,
the dodge roll has i-frames, and the swing chain has a heavy
finisher. Boss fights have phases. Hits land with numbers and FX.

**Weakness.** It is not fair:
- five foes aggroed at once at Lighthouse Rock;
- dialogue and menus don't pause, so I died three times at the hub;
- ash hawks at their own band took 18 hits off me in nine seconds;
- Old Hunger needed 16 coconuts at skill 0.6.

No off-screen warning was seen.

**Evidence.** playlog.md deaths 1–5; fight log for ash hawks
(18 hits, 1 death); trial-final.log; shots/p-fight-rock-1.png,
p-death.png.

### M8 Movement and mounts: 6

**Strength.** Running (6.5 m/s), sprinting (9.5), a double jump and a
dodge feel snappy. The boat does about 12 m/s and can be whistled to
you. Ziplines, root lifts, swimming and look-down diving all work.

**Weakness.** Climbing is snaggy (stairs, summit, slopes). The boat
grounds at low tide and needed four headings to free. I didn't ride
the Skimmer manta. Diving needs you to look steeply down while
swimming forward, which isn't taught.

**Evidence.** shots/p-sail-day.png, p-zip.png, p-desk-dive.png,
p-stairs-side.png; src/game/player.ts:756.

### M9 Camera controls: 7

**Strength.** It meets D35. Pressing F draws the harpoon and swaps to
first person with a crosshair, a fire button and a barrel swap, and F
again holsters back to third person. The swap is instant and clean.
Aiming and firing at ash hawks worked (8 shots, 1 kill).

**Weakness.** I didn't check whether right-click aim is a toggle on
desktop. In first person, the ranged HUD adds a second fire button on
the left, which crowds the thumb area.

**Evidence.** shots/p-ranged-fp.png, p-shoot-hawk-1.png.

### M10 Audio: ?

**Strength.** The source has a procedural music engine with states
for title, sail, underwater, deep, town, combat, boss and finale, and
it switches to the boss or finale music for bosses. There is also an
ambience module and an SFX module.

**Weakness.** It wasn't heard: the browser was headless and muted, so
the review can't measure it.

**Evidence.** src/audio/patterns.ts:310–402, src/game/sound.ts:43.

### M11 World systems and return: 7

**Strength.** It has a 15-minute day and night cycle, storms, and
tides that change the map ("tide low") and open dig spots. Reasons to
come back include shells out of 40, vistas out of 10, the bounty
titles, rare variants and, after the end, "level 20 echoes of every
boss".

**Weakness.** I didn't see any daily or rotating content, and the
post-game echoes are text only here. The NEXT.md file lists them as
unchecked.

**Evidence.** shots/p-nest-take.png, p-port.png, p-desk-map.png,
p-ending-c.png.

### M12 Verdict: 6

**Strength.** By the time the boat sails out into a storm with a
ghost tide on the horizon, I wanted to see the next isle. The boss
arenas and the ending pay that off.

**Weakness.** The friction on the way (the walled camp, unpaused
deaths, the dead shop, the climb at the lighthouse) would lose many
players before the boat. I'd play another zone if the next one fixed
those.

**Evidence.** playlog.md; the scores above.

## A: Well animated, well detailed

### A1 Main character model: 7

**Strength.** The hero has spiky brown hair, a red scarf, a backpack
and gold trim. Weapons show on the back (sword, anchor, harpoon) and
in hand, and the hero glows with the crown gear late on.

**Weakness.** The face is plain from most angles, and gear changes
the silhouette little beyond the weapon.

**Evidence.** shots/p-band7-1.png, p-maw-3.png, p-desk-explore.png.

### A2 Main character motion: 6

**Strength.** Starts, stops and turns are quick and readable. The
dodge roll and swim strokes are animated, and the hero leans when
running.

**Weakness.** The feet don't settle on steep slopes or stairs, and
the zone's own NEXT.md notes feet in the stairs. Snags on steps and
counters show no stumble or climb animation, just a stop.

**Evidence.** shots/p-stairs-side.png, p-maw-5.png (roll),
p-desk-dive.png.

### A3 Combat animations: 6

**Strength.** Swings chain into a heavy finisher with a whirl, and
the anchor and trident read as heavy. Enemies flash and pop numbers
on hit, and deaths fade.

**Weakness.** The hit-stop is light, and hit reactions on small foes
are small. The ranged fire in first person has little recoil.

**Evidence.** shots/p-fight-crab-3.png, p-greatmaw-2.png,
p-shoot-hawk-1.png.

### A4 Enemy models: 7

**Strength.** The silhouettes are distinct:
- Greatmaw: a toothy, vine-walking plant head;
- ash hawks: dark birds with glowing eyes;
- the king crab, gulls and jellies;
- Admiral Maw: a spectral admiral with an anchor;
- Old Hunger: a vast face with a glowing eye.

**Weakness.** The low-level crabs and jellies are simple, and the
lighthouse sailors and bruisers are reskinned humanoids.

**Evidence.** shots/p-greatmaw-2.png, p-shoot-hawk-1.png,
p-maw-5.png, p-final-8.png; media/combat/old-hunger.jpg.

### A5 Enemy animations: 6

**Strength.** Attacks have wind-ups with ground telegraphs, hawks
dive, and the bosses have readable sweeps and slams.

**Weakness.** Idle and move loops on the small foes are stiff, and
hit reactions are a flash more than a flinch.

**Evidence.** shots/p-fight-rock-1.png, p-maw-5.png; trial logs
(30 and 47 telegraphs read).

### A6 NPC models: 6

**Strength.** Nana Koa, Keeper Fitch, Odessa and the Glimmerfolk
(Elder Lumen) are each recognisable, and the Glimmerfolk have glowing
eyes that suit the Dry Deep.

**Weakness.** The human NPCs share the hero's body kit and differ
mainly by colour and hat.

**Evidence.** shots/p-talk-4.png, p-fitch.png, p-desk-drydeep.png.

### A7 NPC animations: 4

**Strength.** NPCs idle, face you, and play a talk loop in dialogue.

**Weakness.** There are no routines and no reactions to fights or
weather. They stand at their marks.

**Evidence.** shots/p-talk-3.png, p-wares.png, p-desk-drydeep.png.

### A8 Mounts and creatures: 6

**Strength.** The boat rocks and heels, and the sail fills. The
dolphin and gulls move naturally, and the Maelstrom's spiral and the
waterspout are animated well.

**Weakness.** I didn't see the Skimmer manta in motion. The boat has
no wake detail to speak of.

**Evidence.** shots/p-sail-1.png, p-sail-2.png, p-boat-board.png.

## U: UI and HUD well designed

### U1 Title screen: 8

**Strength.** The title is a live 3D camp under the ringed planet,
with "Wash ashore" and the tagline "The sea is held up…". Then comes
a five-second sail-in with a Skip button. It sets the tone at once.

**Weakness.** The title gives no option to continue or start a new
game. A new game is reached through `?new` or the settings menu.

**Evidence.** shots/p-title.png, p-intro-1.png.

### U2 Loading screen: 1

**Strength.** It is short on a dev server.

**Weakness.** There is no loading screen: a plain #0b2a5a page shows
while the JS loads, with no logo, art or progress.

**Evidence.** shots/p-loading-0.png.

### U3 HUD: 4

**Strength.** The HUD changes with context. Boat mode shows only the
sail and coconut buttons, aiming shows the crosshair and fire
buttons, and the boss bar shows only in boss fights.

**Weakness.** The HP bar, level ring and coin count never leave. The
Level Up, Discovered and vista banners stack in the middle of the
screen, and a NEW QUEST banner drew over the menu buttons. More than
one toast slot is in use.

**Evidence.** shots/p-vista-1.png, p-fight-gull.png, p-band7-1.png,
p-desk-explore.png.

### U4 HUD on the phone: ?

**Strength.** Measured in emulation only (anchor: `?` for all
lanes). The layout in portrait (402x874):
- **Exploring:** 8 action buttons (swap, ranged, jump, skill,
  whistle, coconut, dodge, attack).
- **Attack:** about 85 CSS px across, bottom right.
- **Other buttons:** about 50–60 px each, all at least 44 pt.
- **Top left:** the level ring and HP bar.
- **Top right:** the minimap (about 95 px) with three menu icons.

In landscape (874x402), the attack button is about 80 px (about 20 %
of the height), and the minimap moves to the top left.

**Weakness.** The slots move between portrait and landscape: HP goes
from top left to bottom centre, and the minimap from top right to top
left. Mid-screen banners and the quest waypoint sit in the middle
band. The ranged mode adds a left-hand fire button, so the button
count in a fight is 8 to 9, over the budget of 7.

**Evidence.** shots/p-band7-1.png, p-shoot-hawk-1.png,
p-land-explore.png, p-vista-1.png.

### U5 HUD on desktop: 5

**Strength.** The desktop HUD is clean and labelled:
- **Bottom centre:** an action bar with key captions (LMB, Q, F, R,
  Tab, X).
- **Top left:** menu icons with B, J and Esc labels.
- **Top right:** a square minimap with the quest tracker below it.
- **Above the action bar:** a compact player frame.

**Weakness.** It is sparse, not a full MMO HUD. There is no target
frame outside bosses, no buffs, no chat, and no XP bar beyond the ring.
"Click to play" sits over the hero until you grab the pointer.

**Evidence.** shots/p-desk-explore.png, p-desk-drydeep.png;
media/hud/exploring-d.jpg.

### U6 Minimap: 7

**Strength.** The minimap is round and readable. It shows the terrain
colours, the north mark, the view cone, enemy dots, the quest diamond,
the place name, and a tide gauge in its corner.

**Weakness.** It doesn't show NPC or vendor icons, and the tide gauge
is cryptic until you learn it.

**Evidence.** shots/p-band7-1.png, p-greatmaw-1.png, p-ember.png.

### U7 Zone map: 6

**Strength.** The map has two tabs (the Isles and the Dry Deep). It
shows a terrain render with the names and level bands of discovered
places, the player arrow, and the quest diamond. A status line reads
"Day · tide low · your quest is below the sea", and you can tap to
zoom. With a late save you can plan a route from it.

**Weakness.** On a fresh save it is a bare terrain render with no
names. There is no legend and no visible fog, and there are few pins
(no vendors, bounties or finds). It doesn't pause the game: I lost 39
HP with it open.

**Evidence.** shots/p-map.png, p-map-zoom.png (fresh save),
p-desk-map.png (level 19).

### U8 Character and inventory: 5

**Strength.** The bag has clean, on-style item icons in a grid. The
Hero tab lists the stats, and weapons can be equipped.

**Weakness.** There is no paperdoll or hero preview, and the Hero tab
is a plain list. Comparing gear is not obvious.

**Evidence.** shots/p-bag.png, p-hero.png.

### U9 Quest HUD and log: 7

**Strength.** The tracker at the top left always says the next step
("Talk to Tully", "Storm Maelstrom Keep and beat Dread Admiral Maw"),
with the target named and a waypoint at the screen edge showing the
distance. The journal has Quests, Bounties and Finds tabs.

**Weakness.** The log is mostly empty space with little history. The
waypoint stays on in fights and in the middle of the screen.

**Evidence.** shots/p-talk-1.png, p-maw-3.png, p-band10-1.png.

### U10 Chat and shop UI: 2

**Strength.** A shop panel exists, with buy and sell, and it looks
clean when forced open by debug.

**Weakness.** There is no chat, and the shop can't be reached from
play. Buying and selling are therefore impossible for a player, not
just slow.

**Evidence.** shots/p-shop.png, p-shop-forced.png;
src/ui/hud.ts:226, src/ui/panels.ts:250–257.

### U11 Hints once, no dev chrome: 6

**Strength.** The settings menu has "How to play". Prompts like "E
Talk Elder Lumen" appear only in range, and no dev chrome showed for
players.

**Weakness.** Some hints are missing where they're needed: diving
(look down while swimming) and the boat whistle aren't taught. The
"Discovered" banners repeat at full size every time you arrive.

**Evidence.** shots/p-desk-drydeep.png, p-desk-explore.png,
p-intro-3.png.

## P: Polished and detailed, no slop

### P1 No placeholder: 7

**Strength.** I found no stencils, grid floors or stand-in blocks.
Every prop, creature and NPC is a finished model in style.

**Weakness.** The big untextured cliff planes at Lighthouse Rock and
Skull Cove read close to grey blockout.

**Evidence.** shots/p-summit-2.png, p-band10-1.png.

### P2 No slop: 6

**Strength.** It holds one style across the surface, the sea, the Dry
Deep and the Throne, and the UI matches the world.

**Weakness.** There are half-assed corners. Fitch says Nana's line,
the lookout steps start too high, the dialogue camera frames a wall,
and a death screen was laid over an open dialogue.

**Evidence.** shots/p-talk-3.png, p-respawn.png, p-stairs-side.png,
p-fitch-talk.png.

### P3 Every seen m² polished: 5

**Strength.** The hubs, the arenas and Lanternroot hold up from all
around.

**Weakness.** Walking under the lookout deck shows unfinished
undersides. Off-route cliff faces are bare, and the camera inside
fronds and awnings shows the backs of meshes.

**Evidence.** shots/p-lookout-look.png, p-zip.png, p-crabs-2.png.

### P4 Physics works: 4

**Strength.** Bodies collide and the boat floats and grounds
believably. Knock-back and the roll behave.

**Weakness.**
- The hero snags on counters and step edges.
- The camera clips into fronds and walls.
- The boat sticks on sandbars.
- The summit route stalls on steep faces.
- My melee bot stalled on the Mossback slopes until I moved it.

**Evidence.** playlog.md camp, lookout and summit; fight.js stall log
at Mossback (1 teleport assist); shots/p-zip.png.

### P5 Stability: 4

**Strength.** There were no console errors in the whole hand run.
Respawn works ("You wake up, a little sore. Nothing lost but some
pride."), and both boss trials completed with no hang.

**Weakness.** The shop is a hard break. Menus and dialogue don't
pause, so you die mid-talk. The lighthouse summit is a soft lock for
a walker, since its main-quest NPC was reachable only by teleport in
my runs.

**Evidence.** playlog.md; shots/p-death.png, p-respawn.png,
p-summit.png.

### P6 Frame rate: ?

**Strength.** In headless Chrome on a shared machine:
- **Phone portrait:** a 16.7 ms frame at p50, p95 and max (60 fps
  capped), with 107 draw calls, 194k triangles, 30 textures and a
  146 MB heap.
- **Desktop:** 60 fps with 307 calls and 409k triangles.

**Weakness.** None of this was on a phone, and the zone's NEXT.md
says no human iPhone playthrough has happened. It is unmeasured on
the target.

**Evidence.** `__dw.stats()` readings in playlog.md "Perf".

### P7 Sanity check of done: 6

**Strength.** I saw two of the three parts:
- **Death and restart:** seen five times. You wake at the camp or at
  Port Barnacle with nothing lost, and the whistle brings the boat.
- **Zone complete:** seen. The final boss bot won and the ending
  trigger fired. Captured on a replay of that trigger: a 20-second
  climb out of the Throne with four lines, then "Driftwood Isle: The
  Tide Crown is whole" and "Keep exploring".

**Weakness.** I did not see a fresh run from level 1 to the boss. I
played 15 minutes by hand, then used the zone's saves and bots, and
used the debug trigger to capture the ending. The zone's own record
(NEXT.md) says its playbot runs it start to finish, but that bot
teleports, and no human playthrough is logged.

**Evidence.** trial-final.log (`won: true, ending: true`);
shots/p-ending-a.png, p-ending-c.png, p-respawn.png;
tools/bots/playbot.js:30–49.

## W9 timings

Game clock from "Wash ashore" (t0 = 57 s); hand play, phone portrait.

| Clock | Notice                                  | Kind        |
|------:|-----------------------------------------|-------------|
| 0:00  | Sail-in arrival                         | set piece   |
| 0:07  | Castaway Camp discovered                | place       |
| 0:20  | Nana Koa                                | NPC         |
| 3:00  | Lookout; Mossback seen across the sea   | sighting    |
| 5:50  | Stiltwick from the planks               | sighting    |
| 7:20  | Dusk falls                              | event       |
| 7:44  | Vista point, then night and stars       | reveal      |
| 7:52  | Zipline                                 | place       |
| 8:20  | The Sandpiper (boat gift)               | reveal      |
| 8:30  | Bounty board                            | place       |
| 10:05 | Ghost Tide, Crown Stones, a dolphin     | event       |
| 10:15 | Lighthouse Rock                         | place       |
| 11:50 | Storm and waterspout                    | set piece   |
| 12:00 | Rare golden crab                        | sighting    |
| 14:30 | Keeper Fitch                            | NPC         |

| Measure                         | Seen            | Bar          |
|---------------------------------|-----------------|--------------|
| Notices in 15 min               | 15              | 22–45        |
| Mean gap between notices        | 60 s            | 20–40 s      |
| Longest gap                     | 160 s (0:20–3:00) | -          |
| Interactions                    | about 1 / 45 s  | 1 / 1–2 min  |
| Set pieces                      | 2               | 1 / 5–15 min |

## Top 5 strengths

1. **Scale and biomes.** It has 34 places over the surface, the sea
   and the Dry Deep, bands 1–20, and each region reads at a glance.
   Emberpeak, Mossback, the Maelstrom Keep, Lanternroot and the
   Throne are all distinct (G5, W2).
2. **A pillar with a payoff.** "The sea is held up" carries from the
   title planet through the Dry Deep to an ending that climbs out of
   the sea (W12, U1).
3. **Boss set pieces.** Dread Admiral Maw and two-phase Old Hunger
   each have their own arena, boss bar, telegraphs and phase beats,
   and the ending lands (W5, P7).
4. **Sailing and world systems.** The boat, tides that change the
   land, storms with waterspouts, a 15-minute day with a starry
   night, and the Ghost Tide make the sea feel live (M11, W11).
5. **A clean D35 camera and a context HUD.** F swaps to a first-person
   harpoon and back, and the HUD changes per mode (M9, U3 partly).

## Top 10 gaps (ranked by W and M gain)

1. **The shop never opens from dialogue.** This kills buying,
   selling, the currency sink and the hub vendor (M4, M5, M3, U10).
2. **Dialogue, menus and the map don't pause or protect.** I died
   three times at the hub, and a death screen drew over the dialogue
   (M7, W1, P5).
3. **Traversal snags.** The camp is walled from the first quest, the
   lookout's first step is 1.6 m high, the lighthouse summit has no
   walk route, and the hero catches on counters (W10, W1, P4).
4. **Unfair fights.** Five enemies aggroed at once at Lighthouse
   Rock, band-level ash hawks shred you, and the final boss is
   coconut-gated (M7, W4).
5. **Slow first eight minutes.** A notice every 60 seconds, against
   a bar of 20–40 (W9, W1).
6. **No MMO life.** There are no other adventurers, no chat, and no
   NPC routines (M1, A7, U10).
7. **Elites don't gate.** Out-levelled elites fold in nine swings,
   and con colours are not visible (W4, M2).
8. **Camera.** It gets squeezed under awnings and into fronds, frames
   a wall in dialogue, and lets the sail fill the screen on boarding
   (G4, P4).
9. **HUD clutter.** HP, level and coins are always on, and banners
   stack mid-screen and over the menu (U3, U4).
10. **No loading screen and thin character UI.** A blank blue page on
    load, and no paperdoll (U2, U8).

## Fix-first

No P criterion scored 0–2. The broken mechanics:

- **The shop:** `shopOpt` (src/sim/quests/engine.ts:723) moves the
  `shopId` to a follow-up view whose only option is "Done", and
  `src/ui/hud.ts:226` reads `shopId` from the first view, so
  `onShop(undefined)`. It is broken at Nana and Odessa.
- **Pausing:** the map, the settings menu and dialogue don't pause or
  shield the player, so deaths happen mid-talk and the death screen
  stacks over the dialogue.
- **The Lighthouse Rock summit:** I found no walk route to Keeper
  Fitch (a main-quest NPC). The zone's own playbot and media
  teleport or stop below.
- **The lookout:** its first stair step is 1.6 m above the slope.
- **Keeper Fitch's idle line** is Nana's ("Lighthouse Rock is north of
  here…"), said on Lighthouse Rock.

## Verdict

Driftwood is a big, charming toy-boat zone with a real pillar: the
sea held up over a glowing Dry Deep. It has distinct biomes, two
proper boss set pieces and an ending that pays off. At its best (the
first sail into a ghost tide and a storm) it is a fun zone at the
bar. What stops it is friction, not content:
- a shop that never opens;
- menus and talk that let you die;
- a camp walled off from its first quest;
- a lighthouse you can't climb;
- fights that pile five foes on you.

It plays as a single-player adventure more than an MMO zone, with no
chat, no other adventurers and NPCs that stand still. Fix the five
fix-first items and the traversal, and most of the W and M gap
closes.

```json
{"zone": "Driftwood", "side": "cleanroom", "sha": "8e44c79f7d6ca7f9954bc94d54827b458733c680", "author": "opus", "scores": {"G1": 7, "G2": 6, "G3": 7, "G4": 5, "G5": 8, "G6": 7, "W1": 5, "W2": 8, "W3": 7, "W4": 7, "W5": 7, "W6": 6, "W7": 7, "W8": 7, "W9": 5, "W10": 3, "W11": 6, "W12": 8, "M1": 4, "M2": 6, "M3": 5, "M4": 3, "M5": 4, "M6": 6, "M7": 5, "M8": 6, "M9": 7, "M10": null, "M11": 7, "M12": 6, "A1": 7, "A2": 6, "A3": 6, "A4": 7, "A5": 6, "A6": 6, "A7": 4, "A8": 6, "U1": 8, "U2": 1, "U3": 4, "U4": null, "U5": 5, "U6": 7, "U7": 6, "U8": 5, "U9": 7, "U10": 2, "U11": 6, "P1": 7, "P2": 6, "P3": 5, "P4": 4, "P5": 4, "P6": null, "P7": 6}}
```
