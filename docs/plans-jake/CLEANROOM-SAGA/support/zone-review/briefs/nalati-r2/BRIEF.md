# Round-2 brief: Nalati

> Written by: Claude (Opus 5.5, merger). Drafts by Claude (Opus 5.5)
> and Codex (GPT 6.2 sol), each blind.

| Field  | Value                                                     |
|--------|-----------------------------------------------------------|
| Room   | Nalati Grasslands (slug `nalati`)                         |
| Repo   | `~/projects/game-demos/nalati-clean-room`                 |
| Review | `cleanroom-nalati-r2/REVIEW.md`, merged 2026-12-15        |
| SHA    | `08bc26a5523cfcd8e3a98497c584637227e9974e` (room)         |
| Date   | 2026-12-15                                                |
| For    | the V3 build run, after the V2 remaster                   |

| Category                    |  Now | ? |
|-----------------------------|-----:|--:|
| G Graphics                  | 6.33 | 0 |
| W Good zone, content, world | 7.17 | 0 |
| M Good and fun MMO          | 6.25 | 0 |
| A Animated and detailed     | 6.00 | 0 |
| U UI and HUD                | 6.00 | 1 |
| P Polished, no slop         | 5.83 | 1 |
| **Overall**                 | **6.26** | 2 |

Seventh of nine rooms.

**Weakest:** P (5.83), then U and A (6.00), M (6.25), G (6.33). W is
the only category at 7. The lowest rows: U10 (chat) at 4; G4, M2, M7,
A2, A3, A7, U3, U6, P3 and P4 at 5.

**The aim.** 7 in every category. Nalati is already a real horse game
with a deep world; what holds it back is the fight (in band nobody
dies, one flask heals everything, and grass and rain hide the
wind-ups), then the polish faults around it: box cliffs, a camera that
goes into rock and spray, prompts that steal each other, a HUD that
stacks mid-fight, and no chat. **Keep** the sixteen-chapter ride from
the lent mare and the Künes ford to the Khan's gold chamber and
gallop, the herding, taming and racing, the painterly steppe and the
forgiving riding assist.

## Fix first

Everything here is broken, or breaks a rule the game already sets
itself. No criterion scored 0–2. Reproduce each fault on the V3
baseline first; if one already clears, keep its check and move on.

**F1. Each prompt does what it says, and the rider's own actions keep
their slot.** With Marat in range, pressing the action shown as Mount
opened his small talk (twice in play). At the Sky Circuit start the
race prompt replaces Get down, so you can't dismount there; in camp,
people's prompts hide Get down and Pitch your yurt. Fix: the rider's
own actions (Mount, Get down, Pitch your yurt) have a fixed slot no
person or activity can take; talk and activities share a second slot,
one at a time, and a press does exactly what that prompt labels.
Check: with Marat and the mare both in range, 10 of 10 presses of
Mount put the rider in the saddle; at the Sky Circuit start and in the
middle of Aq Bulaq with three people in range, Get down shows and
works, on touch and desktop.

**F2. A quick pick never starts a ride.** Talk cards list activities
before Farewell, so a fast tap started a race or a courier ride (twice
in play). Fix: Farewell sits first, in the same place on every card,
and an activity asks once before it starts. Check: pressing the first
option on every talk card in the valley closes the talk and never
starts a ride.

**F3. "Taken on the run" works at night and on slopes.** The whistled
horse comes at a walk (1.9 m/s on a slope) or stops 8 m short, so the
running mount never offers itself, and the step never says how fast he
must come. Fix: he comes at a gait that counts on any ground and
passes within mount reach; the step names the gait it needs and shows
it as he comes; a miss can be retried from the same step. Check: six
night tries and six day tries, two of each on a slope, each done with
one whistle and one mount within 10 s.

**F4. The drawn bow goes first person in the saddle, too.** On foot,
drawing the bow goes to first person; in the saddle the view stays
behind the rider and the bow stays on his back. The game's own rule is
that a drawn ranged weapon goes first person, and on a horse archers'
steppe the saddle is the main case. Fix: drawing in the saddle blends
to first person over the horse's neck with the bow, string and arrow
in both hands and a crosshair; aim holds through gait changes and the
rider can turn in the saddle to shoot across a flank or behind;
holstering or switching to melee blends back. On desktop, right-click
aim is a toggle by default; touch gets a toggle too; the weapon wheel
opens on the weapon actually held. Check: at a stand, a canter and a
gallop, draw, hit a target to the side and one behind, and holster,
each transition settling within 0.3 s; on a clean desktop profile two
right clicks enter and leave aim.

**F5. The camera never goes inside rock or spray.** Behind the Veil
the frame filled with spray, then solid rock, hiding the rider and the
puzzle; in the Guardian's room it showed floor and torch, then cut the
Guardian off at the waist. The game's own test rider flags lens
failures on 249 of 104,842 and 637 of 77,366 frames. Fix: the camera
pulls in ahead of rock, yurt walls and spray and eases back out after;
spray thins near the lens just enough to keep the rider, the plug and
the channel in view; the Guardian's room uses a framing that keeps his
upper body, his tell and the rider in shot, in portrait too. Check:
zero lens entries through the Veil puzzle and the Guardian fight, and
fewer than 1 in 5,000 frames over a full run.

**F6. Riders don't wedge.** The rider stuck on a Coiling Dragon cliff
at 554 of 585 m (the test rider hit its step watchdog there in another
run), and at the Running Ground's east edge (x 251.3) until Rest then
Unstuck; riders park against cliff lips and wet ground, and a wrong
fork off the ford and the Lotus rise made the rider look stuck. Fix:
smooth those edges, give the climb from Panlong to the Sky Meadow a
hoof-worn line with cairns and shallow bends a horse keeps, and give
riders room to turn away from rock lips. Check: the test rider reaches
the top from Panlong on 6 of 6 seeds, and the east edge ridden from
both directions needs no Rest or Unstuck.

**F7. The barrow chasm has a tell.** A gap with no tell costs 25 % of
health per fall. Fix: mark the edge (broken flagstones, a rope across,
dust drifting up), show the far landing before the jump, and set a
fall back at the near lip for at most 10 %. Check: walking the hall,
the edge reads from 10 m; a fall costs 10 % or less and lands on the
near ledge; the chasm is crossed both ways.

**F8. Nothing covers the strike button.** In landscape a target plate
and event marks drew over the primary button. Fix: thumb buttons own
their rectangles; no plate, mark or banner ever enters one. Check:
start the flock fight in landscape, change target and fire during an
event update, rotate to portrait mid-fight; strike stays in its slot
and takes every press.

**F9. The minimap knows it is underground.** In the barrow it shows
the surface. Fix: at the barrow stairs it switches to the barrow's own
rooms, with the exit marked, and back on leaving. Check: in every
barrow room the minimap shows the room you stand in.

**F10. Patrols keep to the two-attacker rule.** The game already caps
open-world attackers at two, but a passing higher patrol joined two
lower fights past it. Fix: a patrol that reaches a fight joins the
circle, not the attack; the cap counts off-screen foes too. Check: a
three-foe pull with a patrol riding through never has more than two
attackers at once.

**F11. The first minutes don't fumble.** The game starts facing away
from Marat, who stands behind the rider; the tracker says only "Here";
the lent mare wanders and her prompt flickers between Mount and
Whistle (about 1.5 minutes lost); the ford approach needed course
correction; the corral fills with no moment; the chapter-two wolf hunt
drifts into an 85 s to 2.5 min dead stretch as a wounded wolf flees
into the grass; the Rim of the Sky step names "the whole valley below"
on a hillside. Fix: start facing Marat; every tracker line names a
person, a place or an action; the mare stands until mounted and shows
one prompt; a worn track leads to the ford's usable approach; closing
the corral gate on the twelfth sheep is a beat (the gate swings, a
bell, Marat's line, the reward, the next person named); the quest wolf
is marked and its hunt stays in the meadow pocket, and if it flees the
step says so; the Rim step leads to the spot that shows the valley.
Check: a fresh save is mounted by 1:00 and has chapter one done by
5:00, with no stretch over 60 s without a visible next action in the
first fifteen minutes; from the Rim, by day and by night, the valley
is below.

**Then the whole route.** One earned save from level 1 through the
Khan, the hand-in and Keep Riding, with a death and a wake at the
fire, a save and resume, and a late mounted-bow fight; the ending
keeps the horse's name and earned progress. Note frame times, stalls,
draw calls and triangles at the camp, on a wooded gallop and in the
high-camp storm. The real-phone bar is a steady 60 fps at full
quality; headless numbers are separate evidence.

### Carry-over from round 1

For the coordinator; stripped before the room. Each round-1 item and
whether the V2 run closed it, from the round-2 review's evidence.

| Round-1 item                       | Now    | Goes to             |
|------------------------------------|--------|---------------------|
| Fix 1 loading screen, named steps  | open   | Borrow 3            |
| Fix 2 one attacker before level 4  | open   | Borrow 1, F10       |
| Fix 3 attack marks through grass   | open   | Borrow 1            |
| Fix 4 no high riders by low quests | part   | Borrow 1            |
| Fix 5 waymarked climb to meadow    | part   | F6                  |
| Fix 6 no snags on the way          | open   | F6                  |
| Fix 7 camera never inside rock     | open   | F5, Borrow 2        |
| Fix 8 the Rim frames the valley    | part   | F11                 |
| Fix 9 right-click aim toggles      | part   | F4 (now default)    |
| Fix 10-12 Escape, coat, lambs      | closed | -                   |
| Borrow 1 the first wolf teaches    | part   | Borrow 1            |
| Borrow 2 riders, talk badge, raid  | part   | Borrow 5, Borrow 3  |
| Borrow 3 a quiet HUD               | open   | Borrow 3            |
| Borrow 4 horse, giants, barrow     | part   | Borrow 2 (barrow)   |
| Borrow 5 talk that holds up close  | open   | Not this round      |

"Part": built but the review still names the fault (marks and an
off-screen arc exist but grass hides wind-ups; the toggle exists but
is opt-in; named riders cross the camp but talk is one-way; horses and
giants are done but the barrow is one texture).

## Five borrows

### 1. Fights with teeth that read in the grass

Lifts M7 5 → 7, M6 6 → 7, M5 6 → 7, M2 5 → 7.

**Build.** Fights in the valley are won by reading a foe and answering
it, not by drinking.

- **Two at a time.** Outside boss fights at most two foes attack the
  rider at once, and below level 4 only one. The rest circle at the
  edge: wolves pace and howl in the grass, raiders wheel their horses
  15–20 m out and wait their turn.
- **Every attack shows before it lands, wherever you are.** Each
  wind-up draws a mark on the ground that sits above the grass and
  reads in rain, at dusk and at night: ochre as it starts, red when it
  is time to leave. No wind-up is shorter than 0.5 s, and the timing
  holds at the speed of a mounted pass. A foe in tall grass rises out
  of it as it winds up and the grass parts along its run. A blow from
  outside the view throws a red arc on that edge of the screen.
- **Each foe asks for an answer.** At the corral one wolf teaches
  guard or dodge with a short counter window; the meadow pair
  alternates lunge and flank. At the Lotus ambush a raider commits to
  a marked pass, beaten by stepping across it and spearing the
  recovery, or by riding ahead and shooting back from the saddle. The
  leopard's leap is dodged sideways, the stone spearman's long thrust
  is ridden past, a raider captain is unhorsed with a lance at the
  gallop.
- **The flask is a choice.** One draught heals 35 % over 1.5 s and a
  hit spills it. The flask holds three draughts and refills at any
  camp fire or from the healer for tenge, who also sells a fourth and
  fifth draught and a stronger brew. Falling costs a few tenge and you
  wake at the last fire.
- **Levels matter and show.** Plates are coloured by the level gap
  (grey, green, white, yellow, orange, red), with a danger mark for a
  far higher band. Each band is named at its approach, on the map and
  at the bounty board; the land's level rises with distance from Aq
  Bulaq, and no quest step sends a rider at a pack three or more
  levels above him. Givers show a yellow mark for work you can take
  and a grey one with its level for work to come. Kills in a band move
  the experience bar visibly.
- **Earn, buy, feel it.** The first hunt and its hand-in pay enough
  for one useful weapon or tack upgrade before the next harder fight;
  a second, middle-priced upgrade sits between that and the costly
  tack. The difference shows before you buy.
- **Wounded foes keep their wounds.** A fleeing wolf leaves a blood
  trail in the grass and keeps its wounds for 60 s; it heals only once
  you lose it by more than 40 m, back at its den with a visible cue,
  and the tracker says it fled.
- **Bosses read.** In the Khan's chase his health no longer sits still
  at 59 %: the objective says to catch him and shows the opening for
  the mounted hit, and unrelated patrols keep out of the remount lane.

**Check**, with the scripted rider over a full run and by hand:

- In every open-world fight, never more than two attackers at once,
  and one below level 4.
- A careless rider (attacks only, never dodges, drinks under 30 %)
  dies at least once in each band from level 4 up and to at least half
  the elites; a rider who steps out of every red mark beats every
  in-band elite and the Khan with three draughts or fewer.
- Frames in tall meadow grass, in storm rain and at night show the
  mark of every wind-up. The Lotus ambush is won once by each answer.
- From below 30 % health one draught restores at most 35 points.
- In the first 15 minutes a fresh rider buys and equips an upgrade and
  fells the next standard foe with at least one fewer clean hit.

**Source.** Cratefall R3, the only room at 7 on M7: "the game lets one
band-1 camp robot and at most two outdoor robots attack at once ...
Orange and red ground rings telegraph attacks, a red edge arc warns of
off-screen hits ... elites and the Titan each ask for a specific
answer". Its warning gallery notes a 0.5 s minimum
(`showcase-zone-clean-room/docs/media/combat/telegraph-p.jpg`), and it
leads M2 too: bands labelled on gates and map, givers saying their
range, levels 1–3 in about ten minutes. The flask as a sink follows
Mossgate R3 (M5 7): a kiln upgrade for 65 acorns and a death fee
(`mossgate-clean-room/docs/media/hud/shop-kiln-p.jpg`); the earn-buy
step follows Signal Dunes R2, where selling drops funded a visible
weapon upgrade at minute nine. Yellow and grey givers follow Brasscap
R2 (M2 7).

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
  spruce and juniper rooted on ledges, snow in the high cracks, the
  painted blue-violet shadow carried round the back. At least four
  kinds (river bank, Lotus ravine, pass, high crag), so one face never
  repeats within a view.
- **The barrow.** Laid stone courses and timber lintels, carved
  thresholds, at least three wall treatments across its rooms, felt
  hangings, offerings in niches (bowls, bridles, arrowheads), depth in
  the chasm, and gold in the chamber that catches the torchlight.
- **Markers of the steppe, not columns of light.** Race gates and
  finds are marked with things that belong here: a ribbon-tied cairn
  or pole, a horse skull on a pole, a hawk circling a find, a small
  restrained glint. The glowing columns go; the HUD waypoint carries
  direction.
- **The smithy.** The smith's flat canopy and box counter become a
  working forge, finished on all sides: an anvil on a stump, leather
  bellows, a quench trough, tongs and horseshoes on a rail, a felt
  awning over a frame.
- **The Veil's pieces.** The spout, channel and plug have profiles a
  rider can tell apart through the spray.
- **The camera pulls in.** It shortens before rock, yurt walls or
  spray reach the lens, and in narrow places (behind the Veil, the
  barrow, the Guardian's room) takes a set framing that keeps rider
  and foe in shot.
- **It holds up all the way round.** At ten places (Aq Bulaq and the
  forge, the Künes ford, the Crossroads, Panlong's pass, the Snow
  Lotus entrance and the foot of the Veil, the Coiling Dragon turn and
  the Rim, the leopard crags, the Field of Kings, the barrow hall, the
  gold chamber), a full turn shows no box rock, no unfinished back and
  no bare slab, and at each fork a landmark or waymark leads on.

**Check:** a six-way turn at each of the ten places, by day and at
dusk, shot as one sheet, shows no box cliff and no unfinished back;
no untextured box face is visible from any road; one race gate, one
find and the Veil's pieces hold up close; the test rider's lens check
fails fewer than 1 in 5,000 frames over a full run.

**Source.** No room passes 6 on composition or physics (G4, P4), so
the outside bar from the catalogue: Breath of the Wild's camera that
pulls in rather than clipping, Wind Waker's framed views from every
road, and Jake's *"not … a low texture, blurry cliff"* (OB13). The
orbit check follows Signal Dunes R2 (P3 7, G2 7): "Six-way orbits at
the Salt Road gate and in Wormgrave hold, with dunes and mesas on
every side", with finished awnings, pottery and layered rock across
town and road. Mossgate R3 (P1 7, P2 7) is the bar for one finish
everywhere.

### 3. A HUD that steps back, with a desktop bar and a loading card

Lifts U3 5 → 7, U6 5 → 7, U5 6 → 7, U11 6 → 7, U9 6 → 7, U2 6 → 7.

**Build.** The HUD shows only what the moment needs and leaves the
middle of the screen to the steppe.

- **Six moments, six lists:** exploring on foot, riding, fighting,
  aiming, talking, a boss. At rest: the minimap, one next-step line,
  the menu and the thumb actions. In a fight: health, the target's
  plate, the thumb actions and the minimap, with the quest cut to one
  line.
- **The middle stays clear.** Between 30 and 70 % of the width and 22
  and 75 % of the height, draw only prompts, hit numbers, the
  crosshair, the waypoint and combat marks.
- **One toast slot,** 2.5 s each, queued. New-skill lessons wait until
  the fight ends and show once, in the words of the current input; a
  line spoken during a fight takes one line at the bottom edge and the
  rest goes to the journal. "Click to look around" shows once.
- **One prompt at a time,** in a fixed order: the rider's own action
  first, then talk, then activities.
- **The next step names its target:** a person, a turn or an action,
  with its count or distance, including the vantage point for the Rim
  and the gait for the running mount.
- **A happening takes the quest line** (its name, countdown and
  distance) and gives it back when it ends. In the world it shows too:
  for the flock attack, the camp horn sounds, a herder raises a
  pennant, smoke rises from the place, seen from 150 m, and the wolves
  close on a visible lamb; on success the lamb is led back, at expiry
  the herder counts the thinned flock. It fires on the first ride past
  the corral after the opening hand-in.
- **The minimap stays** in a fight and in the saddle on every layout.
  It shows foes as red dots, people as blue, givers' marks, the next
  step, exits, and a "?" for an unfound place within 60 m.
- **Desktop gets a full bar:** every weapon and skill with its key,
  health and experience bars, a target frame with level and colour, a
  row for active effects, a small menu row (bag, rider, journal, map,
  talk, settings).
- **Touch keeps its places:** controls fixed to the safe area, at most
  seven combat actions including flask and eagle, each at least 44
  pt, the primary about 18 % of landscape height.
- **The loading card** keeps its painted view and adds three named
  stages tied to real progress and a short rotating riding tip.

**Check:** frames of the six moments in portrait, landscape and
desktop show nothing in the middle band but the allowed things, at
most one toast and one prompt, and no box over another; the flock
attack frame shows health, plate, minimap and actions only; the
minimap is on screen in every fight and gallop frame; a fresh 15
minutes meets the flock attack's horn and pennant from the ford
approach, with success and expiry seen in separate runs; a cold load
shows the three stages in order.

**Source.** Mossgate R3, the only room at 7 on U3: "At rest only the
book, tracker, minimap and thumbs; HP and the large tracker fade in
quiet legs and HP comes up in combat; an event can take over the
next-step slot" (`mossgate-clean-room/docs/media/hud/exploring-p.jpg`);
its minimap (U6 7) shows "Foes red, folk blue, fires, quest marks, rim
ticks". The desktop bar follows Cratefall R3 and Signal Dunes R2 (U5
8): "hotbar with keybinds, HP, energy and XP bars ... a minimap with
clock and a micro-menu"; a target frame with con level. Hints once
follow Brasscap R2 and Cratefall R3 (U11 7). The loading stages and
the happening in the world are carried from round 1.

### 4. Blows that land on a body

Lifts A3 5 → 7, A5 6 → 7, A2 5 → 6, G6 6 → 7.

**Build.** Every blow lands on a body, not as a number in the grass.

- **Hit-stop.** A light hit holds the frame about 40 ms, a heavy or a
  gallop pass 80–100 ms, with a small camera kick the way the blow
  went; contact and a short recoil show before the number.
- **Weapons commit differently.** The sabre is quick with a short
  follow-through; the spear's thrust holds a beat before it lands and
  at the gallop becomes a couched lance; the axe rises high and lands
  late and hard; the bow shows draw, release and follow-through. Each
  heavy has its own wind-up of 0.3–0.6 s.
- **Each family reacts its own way,** with two hit poses (a flinch
  and a stagger) and a death of its own: wolves yelp, skid sideways
  and roll; raiders jolt in the saddle, and a lance or a heavy at the
  gallop unhorses them; balbal stones chip, crack and topple in
  pieces; ghost riders smear and scatter like smoke; wights fold to
  the floor. No death is only a fade. The meadow wolf, crag leopard,
  mounted raider and stone spearman each get distinct wind-up, strike
  and recover poses.
- **Stagger.** Heavies fill a stagger bar; when it is full the foe
  reels for 2–3 s and takes more.
- **From the saddle, the blow lands on the blade's line.** The foe hit
  is the one the edge crossed, within half a metre; a swing out of
  reach misses.
- **Effects serve the body.** Sparks and flashes stay short and never
  outgrow the foe; rain and spray thin for a few metres round the foe
  you face, so the Storm Walker's shoulders and raised arm show before
  he strikes.
- **The rider's own body.** On foot, starts lean in, stops plant a
  foot, sharp turns pivot instead of sliding, a downhill run shortens
  its step, and a jump lands in a crouch. The easy riding response
  stays.

**Check:** a clip of each of the seven families shows two hit poses
and its own death; frame steps show the hit-stop; in 30 s of the flock
fight every hit shows a body reaction; a gallop-pass clip shows the
struck foe on the blade's line and an out-of-reach swing missing; a
storm clip shows the Walker's next attack from his movement before the
damage; on the Lotus incline, a sprint, turn, brake and landing show
no foot slide.

**Source.** Signal Dunes R2 (A3 7, A5 7): "The mallet commits longer
and heavier than the sword, swings carry trails and big numbers, the
unseat throws Rusk ... hit stops, reactions and deaths read in
ordinary fights"
(`signal-dunes-clean-room/docs/media/combat/maul-p.jpg`).
Mossgate R3 (A3 7) adds the hit pause and stagger. The stagger bar
follows Cratefall's Broken state, "a full stagger meter breaks a robot
for 3-5 s"; the starts, stops and turns follow Cratefall R3 (A2 7).
Effects that keep the foe readable in weather follow Driftwood R2 (G6
8).

### 5. The Long Ear: the valley's riders, their talk, a quick trade

Lifts U10 4 → 7, M1 6 → 7, M4 6 → 7, A7 5 → 6.

**Build.** News on the steppe travels by word of mouth, the "long
ear". Give it a channel, and the people behind it things to do.

- **The Long Ear** is an icon with an unread badge until opened.
  Inside: the valley's talk, the clan's talk, and what was said to you
  (the spoken lines the HUD let go). Six one-tap replies (greet, any
  news?, which way?, well ridden, a joke, farewell) that the named
  riders answer; "which way?" pins a useful place on the map.
- **Riders of the valley.** At least ten named riders of other auls,
  each with a level and a calling (horse-breaker, eagle hunter,
  courier, kokpar player, trader's son), ride routes on the day clock
  between the camps, the ford, the pastures and the fire, and change
  task after dark or when the camp moves. Met on the road, they raise
  a hand or call out within 10 m, and what they say in the Long Ear
  matches what they are doing ("Erzhan, 9: raiders at the ford, two of
  us holding"). They warn of storms, cheer a level, report a happening
  and rib you after a race: at least 60 lines, none twice in 15
  minutes. They never take your kills or join your fights, and their
  talk prompt stays reachable while they ride.
- **The camp at work.** Marat checks a ewe and opens the gate, the
  smith works the bench then checks tack, a named herder walks from
  the corral to the ford and back; each has two gestures of their own
  in talk, and Sarybai has her own idle and a hand-in reaction.
- **Trade without the talk.** Walking up to the smith's stall opens
  his goods. Each item card compares against what you wear (green and
  red differences), shows the price and the purse, and has one large
  Buy. Sell every trophy in one tap and buy back any of the last five
  sold. Landscape shows at least eight rows.

**Check:** a fresh 15 minutes meets five named riders away from their
posts and sees two workers change task; a new line lights the badge
and reading clears it; every reply gets an answer and "which way?"
places a pin; buy, sell-all and buyback each take two taps or fewer
from the stall, with bag and purse right after each; every slot's card
shows its differences.

**Source.** Signal Dunes R2 (U10 7, A7 7): "Chat is an unread badge on
the menu, opening a Road Channel with reports, companions, a combat
log and six one-tap replies (one gave a useful gate pin); the shop
buys, sells and buys back in a tap with a legible comparison"
(`signal-dunes-clean-room/docs/media/hud/shop-p.jpg`); "walkers move
between jobs ... road travellers have routes, can respond or join".
The riders follow Driftwood R2 (M1 8): "A 'Crew nearby' list of named
sailors with levels and classes ... doing things ... Zone chat says
grats on your level, warns of storms".

## Projected scores

After the fix-first list and the five borrows. Unchanged rows are not
listed. U4 and P6 stay `?` until a real phone.

| Id  | Now | After | By                                  |
|-----|----:|------:|-------------------------------------|
| G2  |   6 |     7 | B2 cliffs, barrow, smithy           |
| G4  |   5 |     6 | F5, F11 facing, B2 camera           |
| G6  |   6 |     7 | B1 marks in rain, B4 effects        |
| W1  |   6 |     7 | F1, F11                             |
| W10 |   6 |     7 | F6, F7, F1, B2                      |
| M1  |   6 |     7 | B5 riders and the camp at work      |
| M2  |   5 |     7 | B1 con colours, bands, givers       |
| M4  |   6 |     7 | F1, F2, B5 talk and trade           |
| M5  |   6 |     7 | B1 flask sink, middle upgrade       |
| M6  |   6 |     7 | B1 earn, buy, feel it               |
| M7  |   5 |     7 | B1, B4, F10                         |
| M9  |   6 |     7 | F4 saddle bow, toggle default       |
| A2  |   5 |     6 | B4 rider's body                     |
| A3  |   5 |     7 | B4, F4 bow in the hands             |
| A5  |   6 |     7 | B4 reactions, B1 wind-ups           |
| A7  |   5 |     6 | B5 routes and gestures              |
| U2  |   6 |     7 | B3 named stages, tip                |
| U3  |   5 |     7 | B3                                  |
| U5  |   6 |     7 | B3 desktop bar                      |
| U6  |   5 |     7 | B3, F9                              |
| U9  |   6 |     7 | F11 tracker lines, B3               |
| U10 |   4 |     7 | B5                                  |
| U11 |   6 |     7 | B3 lessons wait, one toast          |
| P1  |   6 |     7 | B2                                  |
| P2  |   6 |     7 | B2, B3 no text over fights          |
| P3  |   5 |     6 | B2 ten-place turn                   |
| P4  |   5 |     6 | F5, F6, F7, B2 camera               |
| P5  |   6 |     7 | F1–F3, F6                           |

| Category | Now  | After |
|----------|-----:|------:|
| G        | 6.33 |  6.83 |
| W        | 7.17 |  7.33 |
| M        | 6.25 |  7.00 |
| A        | 6.00 |  6.63 |
| U        | 6.00 |  7.10 |
| P        | 5.83 |  6.67 |
| Overall  | 6.26 |  6.93 |

Honest reading: M and U reach 7 and W holds; G, A and P close in but
stay under it. G is held by composition (G4) and P by the turn test on
broad mountainsides (P3) and physics (P4), where no room has passed 6.
A is held by people up close (A6 6, A7 6) and enemy silhouettes (A4
6). M9 may reach 8 once the saddle bow plays well; it is left at 7.

## Not this round

- People up close (A6 6): shared bodies, plain faces, mitten hands;
  open since round 1. B5 gives them work and gestures, not new faces.
- Enemy silhouettes (A4 6): raiders are recoloured riders, rares
  differ by tint and size more than shape.
- Levels come from quests and finds as much as kills (M2).
- The 16-minute day lands night mid first session and some night
  scenes go murky (G3 7).
- Story steps of 5–30 s rush the tale (W3 7).
- Sky Circuit gold at 60 s feels out of reach, and kokpar was never
  won by the room's own script (W6, W7 at 7 and 8).
- Bag compare on hover, and materials sharing the gear grid (U8 7).
- The zone map is a small square in landscape (U7 7).
- Horse manes and tails are flat cards up close (A8 8).
- More chapters, regions or bosses; live multiplayer.

## Where the drafts differed

- **Borrow 5.** Opus had "The Long Ear" (chat channel, roaming named
  riders, a quick shop); Codex had "Let the aul go about its work"
  (camp routines, gestures, new faces for four people) and folded chat
  and shop into its HUD borrow. Kept the Long Ear, because U10 at 4 is
  the room's lowest row and earns a borrow of its own, and folded
  Codex's camp routines and gestures into it for A7. Codex's new faces
  (A6) went to Not this round: a model rework is a big spend for one
  point on a row already at 6.
- **Borrow 3 (HUD).** Codex's version also carried chat, shop and the
  loading card. Chat and shop moved to Borrow 5; the loading card
  (Codex only; Opus left it out) is kept, as a small add that lifts U2
  in a weakest category. Codex's touch-control sizes and its "next
  step names its target" are joined in. The flock attack's in-world
  signal comes from Codex's fix 7 and Opus's HUD borrow.
- **Borrow 1.** Both proposed it. Joined Opus's cap, marks, flask and
  wounded-wolf text with Codex's per-encounter answers (the Lotus
  ambush's two answers), the yellow and grey givers, and the
  earn-buy-feel-it step. Kept Opus's three-draught flask (a sink) over
  Codex's 25-second recovery. Codex's Khan readout and remount lane
  went in as "Bosses read". M2 is projected 5 → 7 (Codex) rather than
  6 (Opus) because the merged borrow carries the band labels and
  givers as well as the colours.
- **Borrow 4.** Codex added rare silhouettes (A4); left out, as above.
  Codex's four-foe pose list, the downhill step and the out-of-reach
  miss are joined in. A2 is projected 6 (Opus), not 7 (Codex): the
  stiff on-foot run is not addressed.
- **Borrow 2.** Opus used the outside bar, Codex Signal Dunes; both
  are named. Codex's projected G4 and P3 and P4 at 7 are cut to 6: no
  room passes 6 on G4 or P4.
- **Fix first.** Codex's fix 1 (damage fair) went to Borrow 1, except
  the patrol breach of the game's own two-attacker cap, kept as F10.
  Codex's Sky Circuit gold and kokpar checks were dropped as fixes:
  the review names them as a feeling and the room's own note, not as
  broken, so they are in Not this round. Codex's fix 7 (the flock
  attack) is not broken (it has a timer and fail branch; W11 is 7), so
  it went to Borrow 3. Opus's spruce coordinates on the Coiling Dragon
  climb are not in the review and were dropped; the cliff and the east
  edge stay. Codex's whole-route pass is kept as the closing check.
  Opus's U2 in Not this round was overridden (see Borrow 3).

```json
{"room": "Nalati", "slug": "nalati", "author": "merged",
 "review_sha": "08bc26a5523cfcd8e3a98497c584637227e9974e",
 "fix_first": ["Prompts do what they say; rider's actions keep a slot",
               "Farewell first; activities confirm",
               "Taken on the run works at night and on slopes",
               "Saddle bow goes first person; aim toggle default",
               "Camera never inside rock or spray (Veil, Guardian)",
               "Riders don't wedge (Coiling Dragon, east edge)",
               "Barrow chasm: a tell and a 10 % fall",
               "Nothing covers the strike button",
               "Minimap shows the barrow underground",
               "Patrols keep to the two-attacker cap",
               "The opening: facing, mare, tracker, corral, wolf hunt"],
 "borrows": [{"title": "Fights with teeth that read in the grass",
              "criteria": ["M7", "M6", "M5", "M2"],
              "source": "Cratefall R3 (Mossgate R3, Brasscap R2)"},
             {"title": "Finished stone and a camera that pulls in",
              "criteria": ["P1", "P2", "P3", "P4", "G2", "G4", "W10"],
              "source": "outside bar (Signal Dunes R2 orbit check)"},
             {"title": "A HUD that steps back",
              "criteria": ["U3", "U6", "U5", "U11", "U9", "U2"],
              "source": "Mossgate R3 (Cratefall R3, Signal Dunes R2)"},
             {"title": "Blows that land on a body",
              "criteria": ["A3", "A5", "A2", "G6"],
              "source": "Signal Dunes R2 (Mossgate R3, Cratefall R3)"},
             {"title": "The Long Ear: riders, talk, quick trade",
              "criteria": ["U10", "M1", "M4", "A7"],
              "source": "Signal Dunes R2 (Driftwood R2 riders)"}],
 "projected": {"G": 6.83, "W": 7.33, "M": 7.0, "A": 6.63, "U": 7.1,
               "P": 6.67}}
```
