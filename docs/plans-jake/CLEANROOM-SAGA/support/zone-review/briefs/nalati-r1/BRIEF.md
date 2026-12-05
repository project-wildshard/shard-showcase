# Round-1 brief: Nalati

> Written by: Claude (Opus 5.5, merger). Drafts by Claude (Opus 5.5)
> and Codex (GPT 6.2 sol), each blind.

- **Room:** Nalati Grasslands (`nalati`), repo
  `~/projects/game-demos/nalati-clean-room`
- **Review SHA:** `62b9bfea7c548ab644e59092f26b5676d31e89f7` (merged
  review of 2026-12-01; the game has not changed since)
- **Scores (merged):** overall **6.16**; G 6.33, W 7.08, M 6.42,
  A 5.88, U 4.90, P 6.33 (U4 and P6 `?`)
- **Weakest categories:** U (4.90), then A (5.88); M, G and P sit
  between 6.3 and 6.5; W already clears 7.
- **Author:** merged (from `opus.md` and `codex.md`)
- **Date:** 2026-12-05
- **Round:** 1, a redo against the catalogue rebuilt on 2026-12-04

The aim: U and A up toward 7 and M across it, without touching what
the review calls best: the eleven-chapter story and its ending, the
horse pillar, the day cycle that changes the spawns, and the hub.

## 1. Fix first

Each is broken or near-broken in the review. Confirm it is still
broken before fixing it.

1. **There is no loading screen.** From opening the page to the
   title the player sees a blank dark-navy page: no art, no words, no
   progress. Build a loading card in the zone's own look: a painted
   plate of the valley (the braided river, white yurts, the snow
   range), one line of steppe lore, one practical tip in player
   words, and a bar that moves through named stages in the world's
   voice ("Pitching the yurts", "Driving the herd up") that follow
   real readiness, handing straight to the live title. **Check:** on a
   cold, throttled load at 402x874 the card is up within 0.5 s of
   first paint with art, lore, tip and a bar that passes at least
   three stages; the page is never blank for more than 0.3 s; the
   same in landscape and on desktop, and a fast repeat load still
   reaches the title cleanly.

2. **The first wolf pulls overlap.** At level 1 the corral raid can
   kill a new arrival, and two yearling groups merge into one wide
   pull before anything is taught. Give the first quest wolf its own
   patch of short grass, set the first hunt's groups at least 30 m
   apart, keep the raid's wolves (levels 1 to 2) off the road from
   the bridge to the elder, and keep the roaming pack's chase clear
   of the story clearing. **Check:** on a fresh save with the raid
   live, walk bridge to elder to the first clearing and past the
   corral: no wolf engages on the approach, the first fight starts
   with one wolf, and backing out of a pull leaves a clear way to the
   fire.

3. **The night host kills a level-3 player on the horse step.** The
   main quest sends a level-3 player to the Horse-Master's yurt on the
   Sky Meadow; at night the level-9 ghost riders ride right there,
   kill on arrival, and the player wakes 275 m back at the camp fire,
   then dies again on the next night return. Keep the host's ride on
   the high ridge, its chase clear of the yurt, the road to it and the
   taming ground, and make it a rule for the whole main quest: no foe
   more than three levels above a step's level spawns within 50 m of
   that step's path, by day or night. **Check:** a level-3 save sent
   to the Horse-Master at 23:00, three nights running, arrives and
   talks with no ghost rider within 40 m; a walk of every main-quest
   path at noon and midnight lists no foe over the margin within
   50 m; the night hunt still finds the host on the ridge.

4. **The way back up to the Sky Meadow can wall a player.** From a
   camp-fire respawn the zone's own bot stood blocked at the cliff
   foot below the meadow for 900 game-seconds, and the marker leads
   into the cliff. Give the climb one readable way up, a herders'
   switchback with a visible entrance and marks at the turns, and
   point the marker at the next bend until the yurt is direct.
   **Check:** die after starting the horse step; from the fire, ten
   bot runs and one run by hand on touch reach the Horse-Master in
   under two minutes on foot, none blocked.

5. **The hero snags, and prompts fight each other.** The hero wedged
   on the corral fence and a cart for about ten seconds; fights wedge
   among trees and between balbal stones; small slope changes stall
   the saddle; the camp turn off the straight road has no cue; and
   near a yurt, people and use-spots fight for one prompt. Clear the
   collision around the corral, carts, trees and standing stones, let
   the horse carry over small grade changes, mark the camp turn, and
   let the nearest faced interaction keep its prompt until the player
   turns away or leaves its reach. **Check:** a lap of the corral and
   carts with the stick held never stalls the hero more than one
   second; a fight among the balbals never pins the hero more than
   one second; a ride over the shallow yurt approach never stalls;
   the elder and the trader each answer on the first pass from both
   sides.

6. **The camera goes inside things and loses the set piece.** After
   dismounting and drawing the bow on the crags the first-person view
   sat inside rock until the crosshair was buried; in conversation
   the camera sits inside the hero's hat or quiver; in a close fight
   it clipped into a wolf; the Rim of the Sky vista, a main-quest
   beat, framed a dark grass slope and a telegraph strip. The camera
   pulls in in front of whatever is behind it rather than passing
   through, the first-person eye always starts in open air, the talk
   camera frames the speaker's face over the hero's shoulder, and the
   vista frames the valley and peaks above the near grass at any
   hour. **Check:** dismount and draw at twenty spots on the crags, in
   both phone orientations: the crosshair is over open view every
   time; talk to every named person in camp: no face is blocked and
   no part of the hero is cut by the near edge; a staged point-blank
   wolf fight has no frame inside the wolf; the vista at noon and at
   23:00 shows river, camp and peaks.

7. **Desktop aim is a hold, not a toggle.** With the bow drawn, aim
   rises on right-button press and drops on release. One click raises
   the sights and the next lowers them, with hold as a setting.
   **Check:** press and release once: aim stays; again: it drops;
   after a panel round trip it still toggles; holstering clears aim
   and returns to third person; the hold setting brings the old
   behaviour back.

8. **Escape does not close panels cleanly.** From the map, Escape
   reopens pause; from pause, Escape does nothing. Escape closes the
   top panel only, and opens pause only from bare play. A
   pointer-lock error was seen while switching viewports (headless
   only). **Check:** open map, bag, journal, shop and pause in turn;
   each Escape closes just the top one and returns look and aim;
   switch from desktop to touch and back with a panel open: no error.

9. **Bought armour never shows on the hero.** The Felt Shapan is a
   white coat in the shop and the bag, but the hero stays in blue;
   only weapons show on the body. Every worn item changes the hero's
   model, in the world and in the bag. **Check:** buy, equip and
   remove the 20-tenge coat: the look and the armour bonus both
   change, front and back, on foot and mounted; Continue restores
   both; every other armour item in the game also changes the look.

10. **Lost lambs are fiddly to find and to touch.** The pick-up needs
    the hero within about a metre, and the shepherd says only "in the
    valley". Pick a lamb up from 2.5 m with a prompt from 4 m, and
    have the shepherd name the first stretch to search. **Check:**
    walking past at 2 m and riding past at 3 m picks a lamb up
    without stopping, and the count goes up exactly once.

## 2. Five borrows, ranked

### Borrow 1. The first hunt teaches, and fights stay fair

**Lifts:** M7 5 → 7, W1 6 → 7, U11 4 → 6, G6 6 → 7.

**Build:** The opening teaches a herder to fight wolves before it
tests them.

- **The elder gets you moving.** The first instruction and the quest
  accept come within 15 seconds of opening the conversation; the
  rest of his talk can wait for the return.
- **One wolf at a time at first.** While the player is level 1 or 2,
  at most one wolf attacks at once and at most three know the player
  is there; the rest circle at 6 to 10 m, howl and wait their turn,
  as a pack does. From level 3, at most two attack at once, on foot
  and in the saddle alike (bosses aside).
- **One lone yearling first.** On the road to the first hunt a
  yearling dozes alone. The fight is taught on it: guard on its
  windup, dodge its leap, then cut. It counts toward the hunt.
- **A reason to guard and dodge.** A guard timed late in a wolf's
  windup, or a dodge through its leap, knocks it down and open for
  about 1.5 s, and every blow in that window lands double, with a
  short line the first time ("He's down: strike!").
- **Attacks you can see in the grass.** Replace the flat orange strip
  with a painted ground mark in the zone's palette (a brushed ochre
  crescent or lane that fills toward the hit and flares red at the
  strike). Wolf windups at levels 1 to 4 last at least 0.7 s. Tall
  grass within about 4 m of a foe fighting the player bows down, so
  foe and mark always show; out of a fight the grass still hides.
- **Warnings from behind.** A red arc at the screen's edge points at
  any foe winding up outside the view, at least 0.6 s before it
  lands.
- **Hints once, in thumb words.** Six short hints, each shown once
  when it first matters, in the toast slot: getting around (stick,
  sprint at the rim), guard on the windup, dodge, tall grass (crouch
  to hide; wolves hide too), the bow (draw, drag to aim), the horse
  (whistle, gallop). On a phone they speak of thumbs and buttons, on
  desktop of keys; the pause panel on a phone shows the touch
  controls, not the keyboard legend.

**Check:** ten fresh level-1 saves run by a bot that only presses the
main attack: the log never shows more than one wolf attacking at once
before level 3 or more than two after, and at least eight of ten
finish the first hunt and the corral raid with no death. A bot that
guards and dodges on windups takes at most half the damage. A fresh
run by hand on touch reaches the first hand-in and level 2 inside
five minutes with no death. Every first-hunt windup shows its mark
and wolf through the grass; a wolf attacking from behind shows the
edge arc first. Each hint fires once in a 15-minute opening and never
again on the same save.

**Source:** Cratefall R3 (M7 7, the only zone at 7; U11 7): "the game
lets one band-1 camp robot and at most two outdoor robots attack at
once (bosses aside) ... Orange and red ground rings telegraph attacks,
a red edge arc warns of off-screen hits"; hints: "Each tip (Getting
around, Fighting, Skills, Night shift, Two weapons, Ranged weapons)
appeared once, near the action that needed it". Its weakness (walking
through camps woke a dozen mites that queued up) is why "at most three
aware" is added. Edge markers in
`showcase-zone-clean-room/docs/media/features/long-shift-wave-p.jpg`.
The counter window is Mossgate R2's M7 shape ("It missed and is open:
every blow lands double").

### Borrow 2. Other riders on the steppe, and a light chat

**Lifts:** M1 5 → 7 (with borrow 4), M4 6 → 7, U10 4 → 6; feeds W9
and W11.

**Build:** The steppe is not empty: other herders, hunters and
travellers ride it, and they talk.

- **Named riders.** Six to eight named riders, each with a level
  (spread from 2 to 14), a title under the name in the zone's own
  voice (a horse trader from a lower aul, two young eagle hunters, a
  kokpar rider, a pilgrim to the stone warriors, a wolf-hunter), and
  their own look and horse. They ride the roads, fight wolves and
  boars at their own level in the distance, rest at the camp fire,
  water horses at the river and race on the race grounds. They never
  join the player's fights or take the player's kills or loot.
- **A light chat.** One icon with a count badge, never an open window
  on a phone. It opens a sheet with all, zone and system tabs, six
  quick replies and a few emotes (a greeting, thanks, "on my way",
  "well ridden", a wave, a bow from the saddle); no typing. A reply
  gets a named rider's answer within about five seconds, fitted to
  that rider and what is happening; greeting a rider within 20 m also
  gets a wave in the world. On desktop the sheet can rest as a small
  lower-left pane that fades when quiet. Shop and quest notices keep
  their own screens.
- **They talk about the world.** Lines react to what is happening:
  dusk and the stones waking, a storm building, the herd running, a
  happening starting, the player's level-up or race medal, later the
  Khan's fall. No line repeats within a 15-minute session.
- **They turn up.** At least one named rider rides to each happening
  within a minute of its start and fights beside it at a distance;
  riders cheer in chat on a win.
- **Race boards.** Each race lists at least five riders' best times
  beside the player's.

**Check:** in a fresh 15-minute opening by hand, a named rider is
within 40 m of the player at least five times, the badge lights at
least six times, at least two lines refer to something the player did
or saw, and no line repeats. A quick reply gets an answer within five
seconds in ten tries out of ten. A named rider reaches the wolf raid
within 60 s of its start. In the same save, accept, track and hand in
a quest, buy a coat and sell a pelt: journal, bag and purse update.

**Source:** Cratefall R3 (M1 7, U10 7): "Simulated adventurers chat
about what is happening, turn up at the supply drop by name ... and
answer quick replies; Kestrel reacted to a level-up"; "Chat is an
icon with a count badge on the phone, opening to channels with quick
replies and emotes". Media:
`showcase-zone-clean-room/docs/media/features/adventurers-p.jpg` and
`features/zone-chat-p.jpg`. Mossgate R2 (M1 7, U10 7) sets the six
quick replies ("a badge opens a readable sheet of six quick replies")
and riders that react to what the player did. Both reviews' weaknesses
(replies "recognisable as authored", lines that repeat) set the
no-repeat and situation-fitted rules.

### Borrow 3. A quiet HUD, one timer chip, and a raid you see coming

**Lifts:** U3 4 → 6, W11 6 → 7, U6 6 → 7; the phone layout (U4)
stays unscored until it is played on an iPhone.

**Build:** When nothing is happening, the steppe fills the screen; when
something is, one place says so.

- **At rest** (exploring at full health): the minimap with its clock,
  one quest line, one menu glyph, the chat icon, and on a phone the
  stick and the pad. Health and stamina appear when hurt, in a fight,
  while sprinting or galloping, and fade three seconds after.
- **One menu glyph** of at least 44 pt replaces the four small menu
  buttons and opens a sheet: bag, journal, map, pause.
- **One toast slot.** One notice at a time, 2.5 s each, in a band at
  the top edge; loot of one kind merges ("+3 wolf pelts").
  "Discovered" and "Quest updated" are one-line notices there, never
  a banner across the middle. The middle of the screen holds only
  prompts, combat numbers, the crosshair and the waypoint.
- **A pad inside the thumb budget.** At most seven thumb buttons in
  any state (the mounted boss fight in landscape with a potion
  stocked included); one large primary, about 18 % of a landscape
  phone's height; every other button at least 44 pt, icons only, in
  fixed safe-area spots that never move. Rare actions (potion,
  whistle, eagle, emotes) live in a quick wheel off one button. No
  foe name plate draws under a pad button.
- **One timer chip under the minimap.** A happening, race or courier
  ride takes the chip: name, time left, an arrow and the metres. It
  shows even with the main quest pinned; if two run, the nearer
  shows and the chip counts the other. The pinned quest returns when
  it ends.
- **A minimap that tells.** At least 100 px on a phone, with marks
  for a yellow "!" giver and a "?" turn-in, the bounty board, the
  camp fire, a running happening and found hoards and petroglyphs;
  an edge arrow to an off-disc goal; a small badge with the level
  band of the ground you stand on.
- **The wolf raid, seen from afar.** Thirty seconds before the first
  wolf, a herald notice gives direction and distance ("Wolves at the
  flock, 180 m east, in 30 s"); the shepherd rings the flock bell, a
  red pennant goes up on the corral pole and dust rises over the
  sheep, visible from 200 m and marked at night. About two minutes
  to drive the wolves off. On success the shepherd gathers the sheep
  and pays; on expiry a lamb is visibly gone from the corral, and the
  shepherd says so, until the next dawn. The other four happenings
  each raise their own signal seen from 200 m (a dust wall for the
  stampede, pale lights on the ridge for the procession, smoke for
  the ambush).

**Check:** captures at rest at 402x874, 874x402 and 1440x900 show at
most four HUD items outside the thumb area and no health bar. A
15-minute opening grabbed every two seconds never shows more than one
toast or anything in the middle box but prompts, numbers, crosshair
and waypoint. The largest pad over every state, portrait and
landscape, is seven or fewer, every button at least 44 pt. With the
main quest pinned, the raid's pennant shows in a capture from 200 m,
its time left and bearing stay in the chip for the whole run, one
success and one expiry each leave their mark, and the pinned step
comes back. Standing in camp, the minimap shows every giver with work
for the player, the board and the fire.

**Source:** the outside bar for U3 (no zone reaches 7; best 6): Jake's
HUD rulings, "nothing permanent and busy, one chip under the minimap
that an activity takes over, one toast slot for 2.5 s, HP only in
combat, chat as an icon with a badge, and right-thumb buttons that
never move", and the rubric's seven-button, 18 % primary, 44 pt and
middle-box anchors. Closest: Mossgate R2's resting HUD
(`mossgate-clean-room/docs/media/hud/exploring-p.jpg`). Raid: Pine
Hollow R2 W11 (8): "a herald with distance and countdown ('Horn to the
east, 110 m: Wolves at the Reed Turn in 30 s, 3 hunters on their
way'), a map mark and a tall smoke column, a Join prompt ... a 150 s
timer", with a changed crossing on failure; its smoke "becomes a
nearly flat screen that hides the approach", hence a slim pennant.
Cratefall R3 W11 (8): "a light beam seen across the zone, a countdown
in the tracker". Minimap marks: Mossgate R2 U6 (8): "lit and cold
fires, red foe dots, the hero's heading, a level badge for the band,
the goal ring, edge arrows".

### Borrow 4. Aq Bulaq keeps its day

**Lifts:** A7 5 → 7, M1 5 → 7 (with borrow 2).

**Build:** The camp lives by the sun, like a real summer aul. The day
already runs 24 minutes; give the people of Aq Bulaq a routine across
it.

- **Each named person has at least three places across the day** and
  walks between them. Dawn: mares milked at the tether line, the
  shepherd leads the sheep out, smoke from every yurt. Day: the smith
  at the forge and then carrying a finished fitting to the corral,
  the trader's rugs out, the children running to the river and back.
  Dusk: herd and flock come in, the shepherd carries a lantern from
  the fire to the flock, people gather at the fire, the bard plays.
  Night: most go into their yurts and the flaps drop; one night-watch
  walks the corral with a torch.
- **Four to six camp folk who are not quest givers** go about errands:
  carrying water, beating felt, hanging meat to dry, riding in from
  the herd, sitting with an elder.
- **An idle and a talk loop each.** Every named person has their own
  idle at each place and a talk loop of at least three gestures, not
  one raised hand, and turns their head to the player within about
  5 m.
- **They react.** When wolves raid the corral, the children run into a
  yurt, the hunter takes up his bow, the elder calls out, and
  afterwards they talk about it. When the player first rides in on
  the tamed horse, people turn to look.
- **Givers stay findable.** A person the tracked step needs keeps to a
  spot the tracker and minimap point at, and at night sits by the fire
  rather than behind a closed flap.

**Check:** captures of the camp from one spot at 06:00, 12:00, 18:00
and 00:00 show at least nine of the thirteen named people in a
different place each time; over one game day there are at least
twenty walks between places and camp folk on errands in every
capture. During the raid at least three camp people change what they
are doing within three seconds. From entering the camp at any hour,
the giver for the tracked step is reached in under fifteen seconds.
Each named person shows at least three gestures in talk.

**Source:** the outside bar for A7 (no zone reaches 7; best 6): "A WoW
or GW2 hub: NPCs on routines (open the shop, walk to the well, sit at
night), an idle and a talk loop each, and a few ambient townsfolk who
aren't quest givers." Closest: Brasscap R2 (A7 6), "Townsfolk walk,
chat in poses and move about town on routines"; its weakness (a giver
walked off and the waypoint chased her) is why givers stay findable.
The room's own `docs/media/features/camp-life-p.jpg` shows the gap:
each person at a fixed place with a job.

### Borrow 5. A horse in the first session, and a horse worth the close-up

**Lifts:** A8 6 → 7, M6 6 → 7 (with borrow 1), W9 6 → 7 (with
borrows 1 to 3); keeps the signature (W12 8) from being undercut up
close.

**Build:** The horse is the heart of the zone, so the player rides one
early and every horse holds a close look.

- **A lent horse by minute ten.** After the first wolf hand-in, the
  tack maker lends a trained horse to carry a mended bell to the
  riverside flock: a 60 to 90 second out-and-back with three beats
  (mount at the corral, ford the shallows, crest a grass rise where
  the valley and the grazing herd come into view). Back at camp the
  loan pays a choice of travel food or arrows and points on to the
  bow lesson. It gives no lasting access to the high meadow; the
  taming, naming and whistle stay where they are.
- **A real horse's form.** The same body for the loaner, Tulpar and
  the herd: a tapering muzzle with nostrils, a jaw and cheek, eyes,
  ears that turn; a blaze with soft edges; mane and tail in locks
  that sway with the gait; legs with joints and hooves. The herd has
  at least six coats and three mane or size variants.
- **Reins and tack that follow.** Reins run from bit to the rider's
  hands at every gait, taut in a turn and slack at a halt; riderless
  they hang over the neck. Tack won from races and kokpar shows on
  him, in the world and in the bag.
- **Life standing still.** At least six idles: grazing, lifting his
  head to look at the rider within 10 m, ear flicks, tail swishes, a
  shake and snort, pawing, nosing the rider's shoulder. He answers
  the whistle with head up and a call.
- **Life in motion.** Walk, canter and gallop each have their own
  stride; at a gallop he banks into turns with dust from the hooves,
  and side-steps and snorts when a wolf comes close.
- **The herd as a herd.** Horses graze in loose groups with a lead
  mare, never in step; heads come up when a wolf or a galloping rider
  nears, and the group moves off together.

**Check:** a fresh timed 15-minute run includes the first hand-in, the
loan ride and its reward, with the herd reveal between minutes 5 and
12; on that route notices average 20 to 40 s apart. A 20-second orbit
of a standing riderless horse at 3 m shows at least four idles, no
flat slab faces on the head from the front, and reins that never pass
through the neck. A figure-eight at a gallop shows a bank in each
turn. A capture of twenty herd horses shows no two in one pose, and a
gallop past at 15 m lifts the nearest heads and moves the group. The
taming and naming still finish on the same save.

**Source:** Mossgate R2 (A8 8, the best in the catalogue): "The boar
is the best-animated thing in the zone: it grazes, notices, backs off,
paws, charges, skids, sniffs and shows hearts, and wears a saddle and
packs once tamed. Ridden, it banks into curves, and the wild and
loaner boars read as kin." Shape and amount: about seven standing
behaviours, tack that shows, banking ridden, one body for wild, tamed
and lent. Media: `mossgate-clean-room/docs/media/clips/boar.mp4` (7 s,
flat out up the meadow, bending into a turn) and
`features/boar-ride-p.jpg`. Pace: Mossgate R2 W9 (8), a set piece
every 2 to 4 minutes, a traversal payoff (the Millrace) at 5:08. The
room's own NEXT.md names the head, blaze and reins; the review's top
gap 4 asks for the horse in the first session.

## 3. Projected scores

After the fix-first list and the five borrows, every check passing.
A category averages its scored criteria; U4 and P6 stay `?`. Every
criterion not listed keeps its merged score.

| Cat | Now  | After | Criteria changed                         |
|-----|-----:|------:|------------------------------------------|
| G   | 6.33 |  6.67 | G4 6→7 (fix 6), G6 6→7 (b1)              |
| W   | 7.08 |  7.42 | W1 6→7 (b1, fix 2), W9 6→7 (b1-3, b5),   |
|     |      |       | W10 6→7 (fix 3-5), W11 6→7 (b2, b3)      |
| M   | 6.42 |  7.00 | M1 5→7 (b2, b4), M4 6→7 (b2, fix 5),     |
|     |      |       | M6 6→7 (b1, b5), M7 5→7 (b1),            |
|     |      |       | M9 6→7 (fix 6, 7)                        |
| A   | 5.88 |  6.38 | A1 5→6 (fix 9), A7 5→7 (b4), A8 6→7 (b5) |
| U   | 4.90 |  6.30 | U2 0→7 (fix 1), U3 4→6 (b3),             |
|     |      |       | U6 6→7 (b3), U10 4→6 (b2), U11 4→6 (b1)  |
| P   | 6.33 |  6.67 | P2 6→7 (fix 6, 9; b1), P4 5→6 (fix 5, 6) |
| All | 6.16 |  6.74 |                                          |

Why these and not more:

- **G4** reaches 7 because every in-play misframe the review names
  (talk camera, crag swap, wolf clip, the night vista) is on the fix
  list; the authored frames were already good.
- **U2** at 7: the card has the shape of the two best loading screens
  (painted art, a lore line, named stages) but no reason to watch.
- **A7** at 7 only if the camp captures pass; it is the outside bar's
  own description of a 7. **A8** at 7, not 8: the horse gets form and
  life, but the eagle stays hard to see from the saddle.
- **P2** rises because all four named bad corners (the orange strip,
  the talk camera, the night vista, armour that never shows) are
  fixed; close-up faces remain. **P5** stays 7: its faults are fixed
  but it already ties the best zone.
- **U8** stays 5 (armour shows, but no figure or compare) and **U7**
  stays 5 (the map is untouched this round).

## 4. Not this round

- Zone map: fog, custom pins, a surface and a barrow view, grouped
  labels, a list with level bands (U7 5).
- Con colours relative to the player, and more of a level from kills
  (M2 6).
- A currency sink: 3,205 tenge late with nothing worth buying (M5 6).
- Bounties beyond "kill N" (W6 7, already at the bar).
- The barrow's brick tiles and square pillars, the slab Captain and
  the boxy Altyn Khan in the living-gouache style (G2, A4, P1, W5).
- A character figure and side-by-side compare in the bag (U8 5).
- A desktop target frame and buff row (U5 6).
- Deep night (23:00 to 02:00) too dark on a phone; a very saturated
  sunset (G3 7).
- Close-up hero and NPC faces and mitt hands (A1, A6).
- The graphics setting applying grass, herd and tree density only on
  the next start.
- Touch feel, frame pacing, the audio mix and the late fights, judged
  on an iPhone before any target is set (U4, P6, M10).

## Where the drafts differed

- **Loan ride vs. horse life (A8).** Codex lent a horse in the first
  session (W9, M6, A8) from Mossgate's loaner boar; Opus rebuilt
  Tulpar's form and idles (A8) and listed the early horse as having
  no source. The review's top gaps 4 and 9 ask for both, and Mossgate
  R2's loaner and W9 pacing are a real source, so they are joined
  into borrow 5.
- **Camp routines (Opus borrow 4) vs. zone map (Codex borrow 5).**
  Kept the camp's day: A is the second-weakest category, A7 is on the
  outside bar, and NPC errands are in the review's top gap 3; the map
  (U7) is in none of the top ten gaps. The map goes to Not this
  round. Codex's smith-and-shepherd errands are folded into borrow 4.
- **Riders' sources.** Opus took Cratefall R3, Codex Mossgate R2;
  both score 7 on M1 and U10, so both are cited. Opus's six to eight
  roaming riders are kept over Codex's three camp riders (more
  presence on the road, where the review found the steppe empty);
  Codex's situation-fitted replies and world wave are added.
- **Happenings.** Opus put the far signals in the riders borrow;
  Codex built the wolf raid in the HUD borrow from Pine Hollow R2.
  The raid (herald, pennant, chip, two-minute clock, a mark on expiry)
  sits in borrow 3 beside the chip it needs; the riders' turn-up stays
  in borrow 2.
- **Minimap marks.** Opus had them in the HUD borrow, Codex in the map
  borrow; kept in borrow 3.
- **First wolf pulls.** Codex made separating the pulls a fix; Opus
  made it part of borrow 1. It is a fix (the review's W1, W4 and top
  gap 1 name the overlap), and borrow 1 keeps the caps and teaching.
- **Fixes only one draft had:** the Rim of the Sky vista framing
  (Codex; kept, G4 and W9 name it), the saddle stalling on slopes, the
  camp-turn cue and competing prompts (Codex; kept, P4, W10 and M4
  name them), the pointer-lock error on a viewport switch (Codex
  fixed it, Opus left it out; kept as a light check, seen only
  headless), and the shepherd's search hint (Codex; kept, W3 names
  it).
- **Dropped:** Codex's check of the four entry roads and their reverse
  views; the review names no fault there.
- **Numbers:** windup and edge-warning times take Codex's stricter
  0.7 s windup with a 0.6 s warning; the lamb pick-up takes Opus's
  2.5 m with a prompt from 4 m.

```json
{"room": "Nalati", "slug": "nalati", "author": "merged",
 "review_sha": "62b9bfea7c548ab644e59092f26b5676d31e89f7",
 "fix_first": ["A real loading screen",
               "Separate the first wolf pulls",
               "Night host off the level-3 horse step",
               "A clear way back up to the Sky Meadow",
               "Clear snags and competing prompts",
               "Camera never inside things; frame the vista",
               "Desktop right-click aim toggles",
               "Escape closes panels cleanly",
               "Worn armour shows on the hero",
               "Lost lambs easy to find and pick up"],
 "borrows": [{"title": "The first hunt teaches, and fights stay fair",
              "criteria": ["M7", "W1", "U11", "G6"],
              "source": "Cratefall R3"},
             {"title": "Other riders on the steppe, and a light chat",
              "criteria": ["M1", "M4", "U10"],
              "source": "Cratefall R3, Mossgate R2"},
             {"title": "A quiet HUD, one timer chip, and a raid you see coming",
              "criteria": ["U3", "W11", "U6"],
              "source": "outside, Pine Hollow R2, Mossgate R2"},
             {"title": "Aq Bulaq keeps its day",
              "criteria": ["A7", "M1"],
              "source": "outside"},
             {"title": "A horse in the first session, and a horse worth the close-up",
              "criteria": ["A8", "M6", "W9"],
              "source": "Mossgate R2"}],
 "projected": {"G": 6.67, "W": 7.42, "M": 7.0, "A": 6.38, "U": 6.3,
               "P": 6.67}}
```
