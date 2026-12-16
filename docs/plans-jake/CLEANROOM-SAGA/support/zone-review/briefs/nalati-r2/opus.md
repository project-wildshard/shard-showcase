# Round-2 brief: Nalati

> Written by: Claude (opus writer, Opus 5.5)

| Field   | Value                                                   |
|---------|---------------------------------------------------------|
| Room    | Nalati Grasslands (slug `nalati`)                       |
| Repo    | `~/projects/game-demos/nalati-clean-room`               |
| Review  | `cleanroom-nalati-r2/REVIEW.md`, merged 2026-12-15      |
| SHA     | `08bc26a5523cfcd8e3a98497c584637227e9974e` (room)       |
| Author  | opus                                                    |
| Date    | 2026-12-15                                              |
| For     | the V3 build run, after the V2 remaster                 |

| Category                    | Now  | ? |
|-----------------------------|-----:|--:|
| G Graphics                  | 6.33 | 0 |
| W Good zone, content, world | 7.17 | 0 |
| M Good and fun MMO          | 6.25 | 0 |
| A Animated and detailed     | 6.00 | 0 |
| U UI and HUD                | 6.00 | 1 |
| P Polished, no slop         | 5.83 | 1 |
| **Overall**                 | **6.26** | 2 |

Seventh of nine rooms; Signal Dunes R2 leads at 7.10.

**Weakest:** P (5.83), then U and A (6.00), M (6.25), G (6.33). W is
the only category at 7. The lowest rows: U10 (chat) at 4; G4, M2, M7,
A2, A3, A7, U3, U6, P3 and P4 at 5.

**The aim.** Nalati is already a real horse game with a deep world.
What holds it back is the fight: in band nobody dies, one flask heals
everything, and in tall grass and rain the foes and their wind-ups are
hidden, so getting stronger rarely matters. Around that sit the
polish faults: box cliffs, a camera that goes into rock and spray,
prompts that steal each other, and a HUD that stacks mid-fight. This
brief puts combat and polish first, then the HUD and the chat, and
aims every category at 7.

## Fix first

Everything here is broken or misses a rule the game already sets
itself. Do it before any borrow. No criterion scored 0–2.

**F1. The Mount prompt talks to Marat instead.** With Marat in range,
pressing the action shown as Mount opens his small talk; it happened
twice in play. Where: the first minute, beside the lent mare. Fix:
the action does what its prompt says, always; talk has its own
prompt. Check: with Marat and the mare both in range, 10 of 10 presses
of Mount put the rider in the saddle.

**F2. "Taken on the run" stalls at night.** The whistled horse comes
at a walk (1.9 m/s on a slope) or stops 8 m short, so the running
mount never offers itself, and the step never says how fast he must
come. Fix: he comes at a gallop on any ground and passes within mount
reach; the step names the speed it needs and shows it as he comes.
Check: six night tries and six day tries, two of each on a slope, all
pass first time.

**F3. The rider's own actions lose their slot.** At the race start
the Sky Circuit prompt replaces Get down, so you can't dismount there;
in camp, people's prompts hide Get down and Pitch your yurt. Fix: the
rider's own actions (Mount, Get down, Pitch your yurt) have a fixed
slot no person or activity can take; talk and activities use a
second. Check: at the Sky Circuit start and in the middle of Aq Bulaq
with three people in range, Get down shows and works.

**F4. A quick pick starts a race.** Talk cards list activities before
Farewell, so a fast tap started a race or a courier ride (twice in
play). Fix: Farewell sits first, in the same place on every card, and
an activity asks once before it starts. Check: pressing the first
option on every talk card in the valley never starts a ride.

**F5. The camera goes inside rock and spray.** Behind the Veil the
frame filled with spray, then solid rock, hiding the rider and the
puzzle; in the Guardian's room it showed floor and torch, then cut the
Guardian off at the waist. The game's own test rider flags lens
failures on 249 of 104,842 and 637 of 77,366 frames. Fix: the camera
pulls in ahead of rock, yurt walls and spray; spray thins near the
lens; the Guardian's room uses a framing that keeps him and the rider
in shot. Check: zero lens failures through the Veil puzzle and the
Guardian fight, and fewer than 1 in 5,000 frames over a full run.

**F6. Riders wedge.** The rider stuck on a Coiling Dragon cliff at 554
of 585 m, and at the Running Ground's east edge (x 251.3) until Rest
then Unstuck; two of six riders aimed at the Coiling Dragon from
Panlong circle the spruce near (66, -144). Fix: smooth those edges and
give the climb a line a horse keeps. Check: the scripted rider reaches
the top from Panlong on 6 of 6 seeds and rides the east edge with no
Unstuck.

**F7. Landscape marks cover the strike button.** In landscape a
target plate and event marks drew over the primary button. Fix: no
plate, mark or banner ever enters a thumb button's rectangle. Check:
landscape frames of the yearling fight, the flock attack and the Khan
show no HUD element over any thumb button.

**F8. The minimap shows the surface in the barrow.** Fix: underground
it shows the barrow's own rooms. Check: in every barrow room the
minimap shows the room you stand in.

**F9. The barrow chasm.** A gap with no tell costs 25 % of health per
fall. Fix: mark the edge (broken flagstones, a rope across, dust
drifting up) and let a fall cost at most 10 % and set you back at the
near lip. Check: walking the hall, the edge reads from 10 m; a fall
costs 10 % or less.

**F10. The bow in the saddle stays over the shoulder.** On foot,
drawing the bow goes to first person; in the saddle the view stays
behind the rider and the bow stays on his back. The game's own camera
rule is that any drawn ranged weapon goes first person and melee stays
third, and on a horse archers' steppe the saddle is the main case.
Fix: drawing in the saddle blends to first person over the horse's
neck with the bow in both hands and a crosshair, and the rider can
turn in the saddle to shoot behind; holstering blends back. On
desktop, right-click aim is a toggle by default. Check: at a canter
the draw reaches first person within 0.3 s with the bow in the hands;
with default settings two right clicks enter and leave aim.

**F11. The first minutes fumble.** The game starts facing away from
Marat, who stands behind the rider; the tracker says only "Here"; the
lent mare wanders and her prompt flickers between Mount and Whistle
(about 1.5 minutes lost); the corral fills with no moment; the
chapter-two wolf hunt drifts into an 85 s to 2.5 min dead stretch as a
wounded wolf flees into the grass; the Rim of the Sky step names "the
whole valley below" on a hillside. Fix: start facing Marat; every
tracker line names a person or place; the mare stands until mounted
and shows one prompt; closing the corral gate is a beat (the gate
swings, Marat's line, the reward); a fled wolf leaves a trail and the
step says it fled; the Rim step leads to the spot that shows the
valley. Check: a fresh save is mounted by 1:00 and has chapter one
done by 4:00, with no stretch over 60 s without something new in the
first ten minutes.

### Carry-over from round 1

For the merger; strip before the room. Each round-1 item, and whether
the V2 run closed it, from the round-2 review's evidence.

| Round-1 item                         | Now    | Goes to    |
|--------------------------------------|--------|------------|
| Fix 1 loading screen with steps      | open   | Not this   |
| Fix 2 at most one attacker early     | open   | Borrow 1   |
| Fix 3 attack marks through grass     | open   | Borrow 1   |
| Fix 4 no high riders by low quests   | part   | Borrow 1   |
| Fix 5 waymarked climb to the meadow  | part   | F6         |
| Fix 6 no snags on the way            | open   | F6         |
| Fix 7 camera never inside rock       | open   | F5, B2     |
| Fix 8 the Rim frames the valley      | part   | F11        |
| Fix 9 right-click aim toggles        | part   | F10        |
| Fix 10-12 Escape, coat, lambs        | closed | -          |
| Borrow 1 the first wolf teaches      | part   | Borrow 1   |
| Borrow 2 riders, talk badge, raid    | open   | B5, B4     |
| Borrow 3 a quiet HUD                 | open   | Borrow 4   |
| Borrow 4 horse, giants, barrow       | part   | Borrow 2   |
| Borrow 5 talk that holds up close    | open   | Not this   |

"Part": built but the review still names the fault (marks and an
off-screen arc exist but grass hides wind-ups; the aim toggle exists
but is opt-in; horses and the Khan are done but the barrow is one
texture). Items 10-12 are not named as faults in the round-2 review.

## Five borrows

### 1. Fights with teeth that read in the grass

Lifts M7 5 → 7, M6 6 → 7, M5 6 → 7, M2 5 → 6.

**Build.** Fights in the valley are won by reading a foe and answering
it, not by drinking.

- **Two at a time.** Outside boss fights at most two foes attack the
  rider at once, and below level 4 only one. The rest circle at the
  edge: wolves pace and howl in the grass, raiders wheel their horses
  15–20 m out and wait their turn. A patrol passing a fight joins the
  circle, not the attack.
- **Every attack shows before it lands, wherever you are.** Each
  wind-up draws a mark on the ground that sits above the grass and
  reads in rain, at dusk and at night: ochre as it starts, red when it
  is time to leave. No wind-up is shorter than 0.5 s. A foe in tall
  grass rises out of it as it winds up (a wolf's back and head, a
  leopard's tail) and the grass parts along its run. A blow from
  outside the view throws a red arc on that edge of the screen.
- **The flask is a choice.** One draught heals 35 % over 1.5 s and a
  hit spills it. The flask holds three draughts and refills at any
  camp fire or from the healer for tenge; the healer sells a fourth
  and fifth draught and a stronger brew as upgrades. Falling costs a
  few tenge and you wake at the last fire.
- **Levels matter.** Plates are coloured by the level gap (grey,
  green, white, yellow, orange, red); no quest step sends a rider at a
  pack three or more levels above him; the land's level rises with
  distance from Aq Bulaq. Each elite asks for one answer: the leopard's
  leap is dodged sideways, the stone spearman's thrust is ridden past,
  a raider captain is unhorsed with a lance at the gallop.
- **Wounded foes keep their wounds.** A fleeing wolf leaves a blood
  trail in the grass and keeps its wounds for 60 s. It heals only once
  you lose it by more than 40 m, and the tracker says it fled.

**Check**, with the scripted rider over a full run:

- In every open-world fight, never more than two attackers at once,
  and one below level 4.
- A careless rider (attacks only, never dodges, drinks under 30 %)
  dies at least once in each band from level 4 up and to at least half
  the elites. A rider who steps out of every red mark beats every
  in-band elite and Altyn Khan with three draughts or fewer.
- Frames in Wolf Meadows' tall grass, in rain on Tengri's Table and at
  night show the mark of every wind-up.
- By level 10 the rider has spent tenge on a flask upgrade.

**Source.** Cratefall R3, the only room with fair fights at 7 (M7 7):
"the game lets one band-1 camp robot and at most two outdoor robots
attack at once ... Orange and red ground rings telegraph attacks, a
red edge arc warns of off-screen hits ... elites and the Titan each
ask for a specific answer". Media:
`showcase-zone-clean-room/docs/media/combat/telegraph-p.jpg` ("Red
floor shapes mean leave; each attack has its own wind-up pose; the
shortest is 0.5 s"). Its own weakness (band 1 had no bite for a
careless bot) is why the check uses a careless rider. The flask as a
sink follows Mossgate R3 (M5 7): a kiln upgrade for 65 acorns and a
death fee in acorns
(`mossgate-clean-room/docs/media/hud/shop-kiln-p.jpg`).
Round 1: fixes 2–4 and borrow 1 carry over, still open.

### 2. Finished stone and a camera that pulls in

Lifts P1 6 → 7, P2 6 → 7, P3 5 → 6, P4 5 → 6, G2 6 → 7, G4 5 → 6,
W10 6 → 7.

**Build.** The far views are finished; the near stone is not. Finish
every surface a rider meets on the roads and climbs, and keep the
camera out of it.

- **Cliffs.** Replace every stacked-box cliff and crag seen from a
  road, the passes, the Veil route or the crags with layered stone in
  the valley's own character: pale and rust strata in bands, a broken
  top edge with turf hanging over the lip, scree fans at the foot,
  spruce and juniper rooted on ledges, snow in the high cracks. At
  least four kinds (river bank, Lotus ravine, pass, high crag), so one
  face never repeats within a view.
- **The barrow.** Laid stone courses and timber lintels, at least
  three wall treatments across its rooms, felt hangings, offerings in
  niches (bowls, bridles, arrowheads), and gold in the chamber that
  catches the torchlight.
- **Markers of the steppe, not columns of light.** Gates and finds are
  marked with things that belong here: a ribbon-tied cairn, a horse
  skull on a pole, a hawk circling a find. The glowing columns go; the
  HUD waypoint carries direction.
- **The smithy.** The smith's flat canopy and box counter become a
  working forge: an anvil on a stump, leather bellows, a quench
  trough, tongs and horseshoes on a rail, a felt awning.
- **The camera pulls in.** It shortens before rock, yurt walls or
  spray reach the lens, and in narrow places (behind the Veil, the
  barrow, the Guardian's room) takes a set framing that keeps rider
  and foe in shot.
- **It holds up all the way round.** At ten places (Aq Bulaq, the Künes
  ford, the Crossroads, Panlong's pass, the foot of the Veil, the Rim,
  the leopard crags, the Field of Kings, the barrow hall, the gold
  chamber), a full turn shows no box rock, no unfinished back and no
  bare slab.

**Check:** a six-way turn at each of the ten places, shot as one
sheet, shows no box cliff and no unfinished back; no untextured box
face is visible from any road; the test rider's lens check fails
fewer than 1 in 5,000 frames over a full run.

**Source.** No room does composition or physics well (G4 and P4 best
6), so the outside bar from the catalogue: Breath of the Wild's camera
that pulls in rather than clipping, Wind Waker's framed views, and
Jake's *"not … a low texture, blurry cliff"* (OB13). The orbit check
follows Signal Dunes R2 (P3 7): "Six-way orbits at the Salt Road gate
and in Wormgrave hold, with dunes and mesas on every side" (its
`O/frames/orbit-montage.jpg`). Mossgate R3 (P1 7, P2 7) is the bar
for one finish everywhere. Round 1: fix 7 and the barrow half of
borrow 4 carry over, still open.

### 3. Blows that land on a body

Lifts A3 5 → 7, A5 6 → 7, A2 5 → 6, G6 6 → 7.

**Build.** Every blow lands on a body, not as a number in the grass.

- **Hit-stop.** A light hit holds the frame about 40 ms, a heavy or a
  gallop pass 80–100 ms, with a small camera kick the way the blow
  went.
- **Weapons commit differently.** The sabre is quick with a short
  follow-through; the spear's thrust holds a beat before it lands and
  at the gallop becomes a couched lance; the axe rises high and lands
  late and hard. Each heavy has its own wind-up of 0.3–0.6 s.
- **Each family reacts its own way,** with two hit poses (a flinch
  and a stagger) and a death of its own: wolves yelp, skid sideways
  and roll; raiders jolt in the saddle, and a lance or a heavy at the
  gallop unhorses them; balbal stones chip, crack and topple in
  pieces; ghost riders smear and scatter like smoke; wights fold to
  the floor. No death is only a fade.
- **Stagger.** Heavies fill a stagger bar; when it is full the foe
  reels for 2–3 s and takes more.
- **From the saddle, the blow lands on the blade's line.** The foe hit
  is the one the edge crossed, within half a metre, never one picked
  elsewhere.
- **Effects serve the body.** Sparks never outgrow the foe, and rain
  and spray thin for a few metres round the foe you face.
- **The rider's own body.** On foot, starts lean in, stops plant a
  foot, sharp turns pivot instead of sliding, and a jump lands in a
  crouch.

**Check:** a clip of each of the seven families shows two hit poses
and its own death; frame steps show the hit-stop; in 30 s of the flock
fight every hit shows a body reaction; a gallop-pass clip shows the
struck foe on the blade's line; a foot clip shows a start, a stop, a
turn and a landing with no foot slide.

**Source.** Signal Dunes R2 (A3 7, A5 7): "The mallet commits longer
and heavier than the sword, swings carry trails and big numbers, the
unseat throws Rusk ... hit stops, reactions and deaths read in
ordinary fights". Media:
`signal-dunes-clean-room/docs/media/combat/maul-p.jpg`. Mossgate R3
(A3 7) adds the hit pause and stagger, and its weakness ("Foe deaths
are a fade") is the warning. The stagger bar follows Cratefall's
Broken state (`showcase-zone-clean-room/docs/media/combat/broken-p.jpg`,
"a full stagger meter breaks a robot for 3-5 s"); the starts, stops
and turns follow Cratefall R3 (A2 7). New this round.

### 4. A HUD that steps back in a fight

Lifts U3 5 → 7, U6 5 → 7, U5 6 → 7, U11 6 → 7, U9 6 → 7.

**Build.** The HUD shows only what the moment needs and leaves the
middle of the screen to the steppe.

- **Six moments, six lists:** exploring on foot, riding, fighting,
  aiming, talking, a boss. In a fight: health, the target's plate,
  the thumb actions and the minimap, with the quest cut to one line.
- **The middle stays clear.** Between 30 and 70 % of the width and 22
  and 75 % of the height, draw only prompts, hit numbers, the
  crosshair and the waypoint.
- **One toast slot,** 2.5 s each, queued. New-skill lessons wait until
  the fight ends; a line spoken during a fight takes one line at the
  bottom edge and the rest goes to the journal.
- **One prompt at a time,** by a fixed order: the rider's own action
  first, then talk, then activities.
- **A happening takes the quest line:** its name, its countdown and
  its distance. In the world it shows too: the camp horn sounds and a
  smoke column rises from the place, seen from 150 m.
- **The minimap stays** in a fight and in the saddle on every layout.
  It shows foes as red dots, people as blue, givers' marks, the next
  step, and a "?" for an unfound place within 60 m.
- **Desktop gets a full bar:** every weapon and skill with its key,
  health and experience bars, a target frame with level and colour,
  a small menu row (bag, rider, journal, map, chat, settings), and
  chat as an icon with a badge.

**Check:** frames of the six moments in portrait, landscape and
desktop show nothing in the middle band but the four allowed things,
at most one toast and one prompt, and no box over another; the flock
attack frame shows health, plate, minimap and actions only; the
minimap is on screen in every fight and gallop frame.

**Source.** Mossgate R3, the only room at 7 on the HUD (U3 7): "At
rest only the book, tracker, minimap and thumbs; HP and the large
tracker fade in quiet legs and HP comes up in combat; an event can
take over the next-step slot". Media:
`mossgate-clean-room/docs/media/hud/exploring-p.jpg`. Its minimap (U6
7): "Foes red, folk blue, fires, quest marks, rim ticks". The desktop
bar follows Cratefall R3 (U5 8): "hotbar with keybinds, HP, energy and
XP bars, a chat window with tabs, the tracker on the right, a minimap
with clock and a micro-menu". Round 1: borrow 3 and the raid signal in
borrow 2 carry over, still open.

### 5. The Long Ear: riders of the valley, their talk, a quick trade

Lifts U10 4 → 7, M1 6 → 7, M4 6 → 7, A7 5 → 6.

**Build.** News on the steppe travels by word of mouth, the "long
ear". Give it a channel and the riders behind it.

- **The Long Ear** is an icon with an unread badge until opened.
  Inside: the valley's talk, the clan's talk, and what was said to
  you (the spoken lines the HUD let go). Six one-tap replies (greet,
  any news?, which way?, well ridden, a joke, farewell) that the named
  riders answer.
- **Riders of the valley.** At least ten named riders of other auls,
  each with a level and a calling (horse-breaker, eagle hunter,
  courier, kokpar player, trader's son), ride routes on the day clock
  between the camps, the ford, the pastures and the fire. Met on the
  road, they raise a hand or call out within 10 m, and what they say
  in the Long Ear matches what they are doing ("Erzhan, 9: raiders at
  the ford, two of us holding"). They warn of storms, cheer a level,
  report a happening and rib you after a race: at least 60 lines, none
  twice in 15 minutes. They never take your kills or join your
  fights.
- **Trade without the talk.** Walking up to the smith's stall opens
  his goods. Each item card compares against what you wear (green and
  red differences), shows the price and has one large Buy. Sell every
  trophy in one tap and buy back any of the last five sold. Landscape
  shows at least eight rows.

**Check:** a fresh 15 minutes meets five named riders; a new line
lights the badge and reading clears it; every reply gets an answer;
buy, sell-all and buyback each take two taps or fewer from the stall;
every slot's card shows its differences.

**Source.** Signal Dunes R2 (U10 7): "Chat is an unread badge on the
menu, opening a Road Channel with reports, companions, a combat log
and six one-tap replies ...; the shop buys, sells and buys back in a
tap with a legible comparison". Media:
`signal-dunes-clean-room/docs/media/hud/shop-p.jpg`. The riders follow
Driftwood R2 (M1 8): "A 'Crew nearby' list of named sailors with
levels and classes ... doing things ... Zone chat says grats on your
level, warns of storms"; their routes follow Signal Dunes R2 (A7 7),
"road travellers have routes, can respond or join". Round 1: the
riders and the talk badge of borrow 2 carry over, still open.

## Projected scores

After the fix-first list and the five borrows. Unchanged rows are not
listed. U4 and P6 stay `?` until a real phone.

| Id  | Now | After | By                               |
|-----|----:|------:|----------------------------------|
| G2  |   6 |     7 | B2 cliffs, barrow, smithy        |
| G4  |   5 |     6 | F5, F11 facing, B2 camera        |
| G6  |   6 |     7 | B1 marks in rain, B3 effects     |
| W1  |   6 |     7 | F1, F11                          |
| W10 |   6 |     7 | F6, F9, F3, B2                   |
| M1  |   6 |     7 | B5 riders and their talk         |
| M2  |   5 |     6 | B1 level colours, rising bands   |
| M4  |   6 |     7 | F1, F4, B5 channel and trade     |
| M5  |   6 |     7 | B1 flask as a sink               |
| M6  |   6 |     7 | B1 fights that make level matter |
| M7  |   5 |     7 | B1, B3                           |
| M9  |   6 |     8 | F10 saddle bow, toggle default   |
| A2  |   5 |     6 | B3 rider's body                  |
| A3  |   5 |     7 | B3, F10 bow in the hands         |
| A5  |   6 |     7 | B3 reactions, B1 rising wind-ups |
| A7  |   5 |     6 | B5 riders on routes              |
| U3  |   5 |     7 | B4                               |
| U5  |   6 |     7 | B4 desktop bar                   |
| U6  |   5 |     7 | B4, F8                           |
| U9  |   6 |     7 | F11 tracker lines, B4            |
| U10 |   4 |     7 | B5                               |
| U11 |   6 |     7 | B4 lessons wait, one toast       |
| P1  |   6 |     7 | B2                               |
| P2  |   6 |     7 | B2, B4 no text over fights       |
| P3  |   5 |     6 | B2 ten-place turn                |
| P4  |   5 |     6 | F5, F6, B2 camera                |
| P5  |   6 |     7 | F1–F4, F6                        |

| Category | Now  | After |
|----------|-----:|------:|
| G        | 6.33 |  6.83 |
| W        | 7.17 |  7.33 |
| M        | 6.25 |  7.00 |
| A        | 6.00 |  6.63 |
| U        | 6.00 |  7.00 |
| P        | 5.83 |  6.67 |
| Overall  | 6.26 |  6.91 |

Honest reading: M and U reach 7, W holds; G, A and P close in but
stay under it. G is held by composition (G4), where no room has passed
6. A is held by people: NPC models and motion (A6 6, A7 6) and enemy
silhouettes (A4 6). P is held by the turn test on the broad
mountainsides (P3) and physics (P4), where no room has passed 6
either. W11 could reach 8 once the happening shows in the world, but
one 15-minute run met no happening, so it is left at 7.

## Not this round

- The loading screen is one still and one line (U2 6): named load
  steps, tips and a toy would lift it; open since round 1.
- People up close (A6 6, A7 5): shared bodies, plain faces, mitten
  hands, few talk gestures; open since round 1.
- Enemy silhouettes (A4 6): raiders are recoloured riders, rares
  differ by tint and size more than shape.
- Levels come from quests and finds as much as kills (M2).
- The 16-minute day lands night mid first session and some night
  scenes go murky (G3 7).
- Altyn Khan's chase sits at 59 % until caught (W5 8).
- Story steps of 5–30 s rush the tale (W3 7).
- Races start from a prompt hit by accident; gold at 60 s feels out of
  reach (W7 8; F4 covers part).
- One long frame near the camp, texture uploads in one frame (P6 `?`,
  the room's own open item).
- Bag compare on hover, and materials sharing the gear grid (U8 7).
- The zone map is a small square in landscape (U7 7).
- Kokpar is touchy to tune and was never won by script (W6 7).
- Horse manes and tails are flat cards up close (A8 8).

```json
{"room": "Nalati", "slug": "nalati", "author": "opus",
 "review_sha": "08bc26a5523cfcd8e3a98497c584637227e9974e",
 "fix_first": ["Mount prompt opens Marat's talk",
               "Taken on the run stalls at night",
               "Rider's own actions keep a fixed slot",
               "Farewell first; activities confirm",
               "Camera inside rock and spray (Veil, Guardian)",
               "Riders wedge (Coiling Dragon, east edge)",
               "Landscape marks cover the strike button",
               "Minimap shows the surface in the barrow",
               "Barrow chasm: a tell and a 10 % fall",
               "Saddle bow goes first person; aim toggle default",
               "The opening: facing, mare, tracker, corral, wolf hunt"],
 "borrows": [{"title": "Fights with teeth that read in the grass",
              "criteria": ["M7", "M6", "M5", "M2"],
              "source": "Cratefall R3 (Mossgate R3 for the sink)"},
             {"title": "Finished stone and a camera that pulls in",
              "criteria": ["P1", "P2", "P3", "P4", "G2", "G4", "W10"],
              "source": "outside bar (Signal Dunes R2 orbit check)"},
             {"title": "Blows that land on a body",
              "criteria": ["A3", "A5", "A2", "G6"],
              "source": "Signal Dunes R2 (Mossgate R3, Cratefall R3)"},
             {"title": "A HUD that steps back in a fight",
              "criteria": ["U3", "U6", "U5", "U11", "U9"],
              "source": "Mossgate R3 (Cratefall R3 desktop bar)"},
             {"title": "The Long Ear: riders, talk, quick trade",
              "criteria": ["U10", "M1", "M4", "A7"],
              "source": "Signal Dunes R2 (Driftwood R2 riders)"}],
 "projected": {"G": 6.83, "W": 7.33, "M": 7.0, "A": 6.63, "U": 7.0,
               "P": 6.67}}
```
