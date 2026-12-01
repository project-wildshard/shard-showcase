# Round-1 brief: Nalati

> Written by: Claude (Opus 5.5, merger). Drafts by Claude (Opus 5.5)
> and Codex (GPT 6.2 sol), each blind.

## Header

- **Room:** Nalati Grasslands (`nalati`), repo
  `~/projects/game-demos/nalati-clean-room`
- **Review SHA:** `62b9bfea7c548ab644e59092f26b5676d31e89f7`
- **Author:** merged (from `opus.md` and `codex.md`)
- **Date:** 2026-12-01

| Category                              | Score | `?` |
|---------------------------------------|------:|----:|
| G Graphics                            |  6.33 |   0 |
| W Good zone, good content, good world |  7.08 |   0 |
| M Good and fun MMO                    |  6.42 |   0 |
| A Well animated, well detailed        |  5.88 |   0 |
| U UI and HUD well designed            |  4.90 |   1 |
| P Polished and detailed, no slop      |  6.33 |   1 |
| **Overall**                           |  6.16 |   2 |

**Weakest categories:** U (4.90), then A (5.88), then G and P (6.33)
and M (6.42). W already clears 7. The rows furthest under 7: U2 0,
U3 4, U10 4, U11 4, M1 5, M7 5, A1 5, A7 5, P4 5, U7 5, U8 5.

**The short of it:** the content is there (eleven chapters, 35 enemy
types, three gated bosses, an ending card from a fresh save). What
holds the room under 7 is the first fifteen minutes and how it
presents itself: fights that kill a level-1 hero before teaching
anything, nothing that reads as other people, happenings nobody sees
coming, the horse arriving after the session ends, a HUD that never
goes quiet, and slab-built bosses in a brick barrow. Fix the broken
things first, then spend the five borrows on exactly those.

## Fix first

Everything here is broken or missing today. Do all of it before the
borrows. Each item stands alone.

1. **There is no loading screen.** From the first tap the player sees
   a flat navy page and a blank canvas until the title appears. Build
   a loading screen in the game's own painted look: a full-bleed
   painted plate of the valley (braided river, white yurts, the snow
   range in haze), the game's name in the title's serif, one progress
   bar split into named stages in the world's words ("Pitching the
   yurts", "Waking the herd", "Painting the sky", "Laying the roads")
   that track what is really loading, and one line of herder wisdom
   or a play tip that changes every 5 s, from a pool of at least 12.
   A small thing for the thumb to do while it loads (tying ribbons on
   the ribbon pole, say) is welcome. It hands over to the live title
   the moment the game is ready.
   *Check:* on a cold load throttled to last at least 8 s, the plate,
   name and progress are on screen within 1 s of the first paint, the
   blank navy page never shows for more than 0.5 s, and at least three
   different lines appear on a 15 s load; a warm reload goes straight
   through at its normal speed.

2. **The opening fights kill a level-1 hero.** At the corral raid and
   on the first wolf hunt, the raid's wolves and the roaming yearlings
   overlap, up to five come at once, and both people who played it
   died before level 2 inside five minutes. Keep the road from the
   spawn to the elder clear of foes. Split the first quest's wolves
   from the roaming pack: the first fight is one yearling on short,
   cropped grass in sight of the road; after that, at most two at a
   time until the hero is level 2. The raid keeps its timer but feeds
   its wolves in one or two at a time, never more than two alive near
   a level-1 hero. Hold the cap of two attackers at once everywhere,
   on foot and in the saddle.
   *Check:* five fresh level-1 runs that only strike and guard on the
   windup, with starter gear and no potions, finish the first hunt and
   the raid with no death and at least 25 % health left, once by day
   and once after resting to night; in a hand run no more than two
   wolves are ever within 8 m of the hero before level 2; pulling two
   neighbouring groups on purpose never puts more than two attackers
   on the hero at once.

3. **The night host waits at the horse step.** The quest that sends a
   level-3 hero to the Horse-Master's yurt meets level-9 ghost riders
   there at night, and death sends the hero 275 m back to the camp
   fire. Keep the host on its own high ridge and the burial field,
   beyond pull range of the Horse-Master's yurt, the taming ground and
   the road to them. No foe more than three levels above a quest
   step's level stands within 80 m of that step's target.
   *Check:* arrive at the Horse-Master's yurt at level 3 at midnight,
   three times: no foe above level 6 within 80 m, and the taming
   starts with nothing aggroed; at the intended level, ride the ridge
   and the host is still there to fight.

4. **The way back to the Sky Meadow can wall you.** From a camp
   respawn the cliff foot below the Sky Meadow blocked a
   route-follower for 900 game-seconds. Give the climb from camp a
   ridable path the tracker follows: lead the player to the foot of
   the switchback and up its bends before it points at the plateau.
   *Check:* die at the horse step, wake by the fire, and follow only
   the tracker: reach the Horse-Master's yurt within 3 minutes on foot
   by touch and within 2 minutes on horseback, five runs out of five.

5. **The hero snags at camp and in the field.** The hero wedged on the
   corral fence and a cart for about 10 s; trees and standing stones
   wedge movement in fights; small slope seams stall the horse. The
   straight road runs the player past the camp turn, and nearby
   people and use-spots fight for the same prompt when circling a
   yurt. Clear the fence and cart corners so the hero slides along
   them, open every passage meant to be ridden to two horse widths,
   mark the camp turn from the bridge with a ribbon post the player
   can see, and give each nearby talk and use target its own approach
   spot.
   *Check:* a lap of the camp hugging every fence and cart has no stop
   longer than 1 s; each known trouble spot is passed twice in each
   direction at a walk and, where ridable, a trot, with no stop longer
   than 1 s; each camp talk prompt is reached on the first marked
   approach and its dialogue advances by touch and by mouse.

6. **The camera ends up inside things.** After a dismount and bow draw
   against the crags, first person buried the crosshair in rock; the
   chase camera went into a wolf and a yurt wall; the dialogue camera
   sits inside the hero's hat or quiver; and the Rim of the Sky vista,
   a main-quest beat, framed a dark slope of grass. Keep the lens out
   of geometry in both views (pull in, or step the hero to open ground
   on a dismount), frame dialogue over the shoulder with both faces in
   view, and give the vista a fixed framed shot of the valley that
   reads at any hour (a moonlit grade at night, not black).
   *Check:* dismount and draw the bow at ten spots against the crag
   faces, facing into and across the rock: the crosshair is clear
   every time. Orbit beside a yurt during a wolf pull: no frame inside
   the wolf or the wall. Ten conversations, opened from both sides: no
   frame has the hero's hat, braid or quiver over a face. The vista at
   13:00, 20:00 and 01:00 shows the camp, the river and the peaks.

7. **Right-click aim on desktop is a hold.** Aim rises on press and
   drops on release. One right-click enters aim and it stays, a second
   click (or holstering) leaves it; hold-to-aim stays as a setting.
   *Check:* with the bow drawn, press and release the right button and
   wait 3 s: still aimed. Click again: aim drops. Holster: third person
   returns. With the setting on, it behaves as a hold.

8. **Escape fights the panels on desktop.** From the map, Escape
   reopens Pause, and Escape does not close Pause; switching to a
   touch-sized window during play threw a pointer-lock error. Escape
   closes the top panel and returns to what was under it; with nothing
   open it opens Pause; on Pause it returns to play.
   *Check:* the map (opened from play and from Pause), journal, bags,
   shop and Pause each close on one Escape, and look control comes
   back after each; switching to a touch-sized window and back mid-play
   logs no error; on touch, a long panel scrolls to its last row and
   closes, in portrait and landscape.

9. **Armour never shows on the hero.** The Felt Shapan is a white coat
   in the shop and the bag and applies its armour, but the hero stays
   in blue. Every body piece changes the hero's look.
   *Check:* buy, equip and unequip the Felt Shapan at camp: the hero
   wears the white coat on foot, in the saddle, in dialogue and in the
   bag view, and the blue coat comes back on unequip; reload with it
   on and both the look and the armour stay.

10. **Lost lambs need the hero within about a metre.** Give the pick-up
    a prompt at 2.5 m, from any side the hero can reach.
    *Check:* collect all five by touch, each from a different side;
    the prompt shows at 2.5 m, and exactly five turn in.

11. **The raid's clock hides behind the main quest.** With the main
    quest pinned, the corral raid's time left never shows. While a
    raid is live and the hero is near it, the one objective line
    under the minimap shows its name, time left and bearing, then
    hands back to the pinned step when it ends.
    *Check:* on a fresh run with the story pinned, the counter runs
    down in the line for the raid's whole length, once to success and
    once to expiry, and the story step returns both times.

After the repairs, run a fresh level-1 save to the ending card with a
death and a wake at the camp fire on the way.

## Five borrows, ranked

### 1. Riders on the summer pasture, and the alarms they answer

**Lifts:** M1 5 → 7, M4 6 → 7, U10 4 → 6, W11 6 → 7, A7 5 → 6,
U5 6 → 7 (with borrow 2).

**Build:**

- **Riders from other auls.** Six to eight named young herders,
  hunters and travellers share the valley at any time, each with a
  level (1 to 15), a name and a title under it ("Aibek, of the Lower
  Ford", "Dana the Falconer"), and a hat or tack shape of their own.
  Three of them are camp regulars with a job you can see at a stop
  (one tethers a spare horse, one checks the ford, one counts the
  flock). The rest ride between places in their level band, fight
  packs there, rest at the fire at night and water horses at the
  river. They never join your fights, take your kills or touch your
  loot. In the first fifteen minutes at least two are in sight of the
  camp road at any time.
- **A sign over the valley for every happening.** Each of the five
  happenings raises a sign you can see from anywhere on the valley
  floor with a line of sight (up to 400 m), from its warning until it
  ends: a red felt streamer over the corral and the shepherd's horn
  for the wolves at the flock, a long dust cloud for the stampede,
  black smoke for the caravan ambush, a ring of pale lights on the
  ridge for the ghost procession, the storm's own wall for the storm
  front. The minimap and the map show the sign too.
- **Riders come to it.** Two riders ride in from different directions
  to any live happening near them, hold a flank and move the sheep or
  the carts, without taking its kills. After the first happening
  (still by minute 3), one fit for the hero's band starts every 6 to
  10 minutes of play, somewhere the hero has been, never two at once.
  The player can keep shopping while it runs.
- **A result you can see.** A saved flock files back through the gate,
  the shepherd pays once, and there is kumis at the fire; a saved
  caravan camps by the river with its trader selling one rare thing.
  On expiry the shepherd counts a missing lamb at the open gate, or a
  burnt cart sits on the road. The mark stays at least one game-hour;
  the flock is whole again before the next raid, and story and
  lost-lamb counts are untouched.
- **Chat as an icon with a badge.** One chat icon in a corner opens a
  panel with two tabs (Steppe, and Camp news for happenings and their
  results). The riders talk about the world as it is: a happening
  starting ("Wolves at the corral, who's near?"), its outcome, the
  weather turning, a rare sighted, a level ("Rakhmet, finally level
  6"). One or two lines a minute on average; nothing prints on the
  play space. The badge counts only lines to you or about a live
  happening, and is clear most of the time. You can't type: quick
  replies and emotes ("Sälem!", "Rakhmet", "On my way", "Well
  ridden") get an answer from a rider nearby. When you level, one or
  two riders say so. On desktop the same chat sits in a small pane,
  bottom left.
- **The camp keeps its own day.** At least four of the camp's people
  walk a routine of two or three stops by the hour (milking at dawn,
  the smith at the anvil by day, the fire at night, the children
  chasing lambs), each with a talk gesture beyond one raised hand.
  When the alarm sounds, the children run into a yurt and the smith
  takes a hammer to the gate.

**Check:** at any moment of a 15-minute fresh run, the minimap or the
screen shows at least one named rider; at least two happenings start
in that run; with the main quest pinned, the corral streamer is in a
screenshot from the bridge, from the camp road and from 250 m away,
and both riders arrive; letting one expire leaves its mark on a return
5 minutes later, and a second raid starts with a whole flock; the chat
log has 10 to 30 lines in 15 minutes and the badge is clear more than
half that time; a quick reply gets an answer within 10 s with a rider
within 50 m, and reading clears the badge; at 06:00, 12:00 and 21:00
game time four or more camp people stand in different places; during
the raid the children are indoors.

**Source:** Cratefall (M1 8, U10 7, W11 8): "named simulated
adventurers with levels and titles who fight beside you and gather at
the drop, zone/trade/group chat with LFG, 'ding! grats' on a level";
"Chat is an icon with a badge that opens to tabs and one-tap replies
and emotes"; the supply drop has "a countdown, a gold beam seen across
the zone … other adventurers converging, and a fail branch … with a
chat reaction"
(`~/projects/game-demos/showcase-zone-clean-room/docs/media/features/zone-chat.jpg`,
`.../features/adventurers.jpg`, `.../clips/town-life.mp4`). Its
weaknesses are kept out: about seven chat lines a minute and a badge
stuck at "9+" (so a fifth of that amount here), and in
`.../features/zone-event.jpg` the beam is out of frame and the timer is
the only sign, so the sign here must be in frame from the road. Camp
routines follow the outside bar for NPC animation (a WoW or GW2 hub:
routines, an idle and a talk loop each, ambient townsfolk).

### 2. A fair fight you can read before it lands

**Lifts:** M7 5 → 7, M2 6 → 7, G6 6 → 7, A3 6 → 7.

**Build:**

- **Danger reads before the pull.** Colour each foe's name and level
  by the gap to the hero: grey 5 or more levels below (no XP), green
  2–4 below, yellow within one, orange 2–3 above, red 4 or more above.
  A giver's "!" goes grey when the quest is 5 or more levels below the
  hero. Region names show their band when you enter ("Wolf Meadows,
  levels 1–4"). Through level 5, kills earn at least 40 % of a fresh
  run's XP, so levels come from fighting.
- **Every hit is shown before it lands.** Replace the flat orange
  charge strip with a painted ground shape in the world's palette (a
  rust-red streak or ring whose edge fills as the windup runs), drawn
  over the grass, never under it. Every windup lasts at least 0.5 s,
  an elite's or a boss's heavy swing at least 0.8 s, and a boss's
  heavy swing leaves a clear recovery beat to answer in. A foe that
  holds an attack slot parts the grass around it and shows a thin
  outline within 6 m, so tall grass still hides you while you sneak
  but never hides the wolf that is biting you. Against the big foes
  of the barrow the camera pulls back enough to keep the whole foe,
  its windup and one open dodge lane in a portrait frame, and impact
  flashes never cover a windup.
- **Warnings for what you can't see.** Any foe that holds an attack
  slot and is off screen gets an arrow at the screen edge pointing to
  it at least 0.6 s before its hit, pulsing during its windup.
- **A reason to use more than the main button.** The first wolves
  teach it: guard on the crouch, dodge on the second windup. Each foe
  has a stagger bar under its plate (and in a target frame at the top
  while you fight). Light sabre hits fill it a little; a guard on the
  windup followed by a strike (a riposte), skills and a fully drawn
  bow fill it a lot. A full bar knocks the foe down for 3 to 5 s: it
  can't act and takes 40 % more. An elite knocked down under a quarter
  of its health offers a Finish prompt that plays a short finisher.

**Check:** in a hand run at phone portrait, a lone yearling at level 1
is knocked down within 8 s by guard, riposte and strike; in 15 minutes
of play at least one fight in three ends with a knockdown; every hit
taken from off screen was preceded by an edge arrow (zero unmarked in
the run's log); a level-9 ghost seen at level 3 has a red plate; in a
fresh run to level 5, kills are at least 40 % of the XP; at level 15
in the gold chamber, by touch in portrait, three heavy swings in a row
are dodged on their warning and answered in the recovery beat.

**Source:** the outside bar (GW2's fair fight: at most two attackers,
every hit telegraphed, off-screen warnings) built in the shape
Cratefall uses (M7 6, the closest any room gets): "Telegraph rings and
cones, off-screen attacker arrows at the screen edge, a stagger meter
with BROKEN and a finisher"; its numbers are a 0.5 s shortest windup,
3–5 s broken, 40 % more damage, a finisher under a quarter health
(`~/projects/game-demos/showcase-zone-clean-room/docs/media/combat/broken.jpg`,
`.../combat/telegraph.jpg`, `.../clips/sword-string-finisher.mp4`).
Cratefall's own weakness, more than two attackers at once, is kept
out. Con colours, grey givers and region bands from Mossgate (M2 7):
"nameplates carry levels and con colours (red, orange, yellow, green,
grey by level gap) … a grey '!' at level 1 while Wren's is yellow".

### 3. A HUD that goes quiet and teaches the thumb once

**Lifts:** U3 4 → 6, U11 4 → 7, U6 6 → 7; U4's layout half (stays
`?`).

**Build:**

- **At rest, almost nothing.** Exploring at full health with no foe
  within 25 m, the screen shows the minimap (with its clock and place
  name), the one objective line under it, the chat icon, the move
  area and the primary button. Health and stamina fade 3 s after they
  are full and come back on damage, a sprint or a foe in range. The
  four menu buttons fold into one menu button that opens a wheel
  (map, journal, bags, pause).
- **One line, one toast.** A live happening or a timed ride takes the
  line under the minimap while it matters, then hands it back to the
  pinned step; with both running, the ride's clock holds the line and
  the happening's time and bearing are one tap away on its minimap
  sign. Toasts get one slot: one line at a time for 2.5 s, queued,
  never stacked, for discoveries, rewards and quest changes alike.
  Nothing but prompts, combat numbers, the crosshair and the waypoint
  sits in the middle of the screen (30–70 % of the width, 22–75 % of
  the height); "Discovered" and "Quest updated" move to a slim band at
  the top.
- **Seven buttons at most, fixed.** In every state (on foot, aiming,
  mounted, a boss from the saddle; portrait and landscape) the right
  thumb has at most seven buttons; the primary is about 18 % of a
  landscape phone's height, every other at least 44 pt, icons with no
  labels on touch and key labels on desktop. Potions show only below
  half health; rare actions go to the wheel. A button keeps its place
  from mode to mode, and world name tags never sit under the pad.
- **Hints once, in the device's words.** About a dozen one-line hints,
  each fired once per save by its own moment: move and look (first
  second), talk (first person in reach), strike (first foe in reach),
  guard (first windup aimed at you), dodge (first second windup),
  target lock (first pack), a skill (first unlocked), tall grass
  (first time a wolf loses you in it), the bow (first draw), a potion
  (first time below 40 % health), the whistle (first mount), the map
  (first step off the minimap). Touch words on a phone ("Left thumb
  rides. Right thumb looks."), keys on desktop; the pause panel shows
  the touch controls on a phone and the keys on desktop.
- **A minimap that shows what is near.** A yellow "!" and a green "?"
  for givers, the bounty board, a live happening's sign and found
  hoards, within its radius; at least 100 px across on a portrait
  phone; a tap opens the map.

**Check:** screenshots at 402×874 and 874×402 of walking, fighting,
bow aim, riding, talking and the mounted boss fight, with a full bag
and a potion: at rest no more than six groups on screen and nothing in
the middle box; seven or fewer pad buttons in every state, none under
44 pt, each in the same place across modes, no name tag under a
button. Three rewards at once show as three toasts in turn, never two
together; a raid during a timed ride keeps one line with both clocks
reachable. Each hint fires exactly once on a fresh save and never
after a reload, in touch words on the phone and key names on desktop.
The minimap shows the elder Sarybai's "!" from the first frame.

**Source:** the outside bar for a quiet HUD (Jake's rulings, UIP
2026-11-03 and HUDG 2026-11-19: nothing permanent and busy, one chip
under the minimap that an activity takes over, one toast slot for
2.5 s, HP only in combat, chat as an icon with a badge, thumb buttons
that never move; the rubric's middle box and seven-button budget).
Hints from Brasscap (U11 7): "Hints come once, in context, and match
the device ('Left thumb walks. Right thumb looks around.', 'Hurt: tap
the bottle to drink a tonic.')"; its weakness, desktop words leaking
onto the phone after an input switch, is kept out. Minimap pins from
Brasscap (U6 7): "a round parchment minimap with contour shading, `?`
and `!` pins … tapping it opens the map". The wheel is Cratefall's
quick wheel
(`~/projects/game-demos/showcase-zone-clean-room/docs/media/hud/README.md`,
"The quick wheel").

### 4. The horse in the first session

**Lifts:** W1 6 → 7, W9 6 → 7, M6 6 → 7.

**Build:**

- **A pace for the first fifteen minutes.** Control within 10 s of
  Ride Out. The elder's required welcome takes 15 s at most; the rest
  of his talk becomes optional topics. The first fight (one yearling)
  by 2:30. Level 2 by 5:00. In a saddle by 6:00. A first look at the
  wild herd by 10:00. Something new to use, or a level, about every
  five minutes after that.
- **A lent mare before the stallion.** After the first wolf turn-in,
  the Horse-Master's helper offers Boz, the camp's steady grey mare.
  A short taught ride comes first: a 45–60 s loop from the corral
  through two felt markers, with a gentle bend and one short canter,
  cresting a rise on the way back for a ten-second look at the herd
  running under the snow range. Then she is the hero's to ride: she
  walks, trots and canters but has no gallop and can't be fought
  from. On her the hero rides the first errand out to the Wolf
  Meadows, and the valley sprint opens as a first race. A player can
  decline her and walk the same hunt.
- **The stallion stays the milestone.** Breaking and naming the wild
  stallion stays the chapter it is; he is plainly faster, gallops and
  fights from the saddle, and the whistle is his. Boz goes back to
  the corral once he is yours, and a player can still borrow her.

**Check:** two timed fresh runs by hand at phone portrait (one by a
first-time player) log control by 0:10, the first fight by 2:30, level
2 by 5:00, in a saddle by 6:00 and the herd in frame by 10:00; the
loop stays outside the raid's pull; over the 15 minutes, notices come
on average every 20–40 s, interactions every 1–2 minutes, and at least
one set piece (the herd from the crest or the corral alarm) lands;
the session ends on a payoff (a level, a race medal or the bow); the
decline path reaches the same hunt; the valley sprint can be run on
Boz before the stallion chapter.

**Source:** Signal Dunes (M6 7): "the first chapters hand out a
traversal move, a bow and a mount, and a chapter completes with a
banner about every five minutes, so a session can end near a payoff"
(`~/projects/game-demos/signal-dunes-clean-room/docs/media/clips/camel-gallop.mp4`).
The opening's clock is Cratefall's (W1 8): "START to control in about
8 s … fighting outside the gate by 2.5 min, level 2 at 3.5 to 4.3
min"; its lent ride is the stable's loaner horse
(`~/projects/game-demos/showcase-zone-clean-room/docs/media/features/horse.jpg`).
The density targets are the outside bar for W9 (GW2: a notice every
20–40 s, an interaction every 1–2 minutes, a set piece every 5–15).

### 5. The gold barrow and its defenders in their own forms

**Lifts:** A4 6 → 7, P1 6 → 7 (G2 helped, stays 6).

**Build:**

- **Rooms with three readable materials.** Dress the barrow's
  antechamber and gold chamber with three materials the player can
  read up close: split stone courses, dark felt bands under carved
  lintels, and hammered gold around the dais. Break the square
  pillars into battered stone profiles that alternate. Give each
  portal two details with a purpose, such as a lamp niche and a
  weathered offering shelf. Keep the floor paths round the chamber and
  out into the chase easy to see.
- **Defenders you know by shape.** Give the Captain a broad
  chipped-stone back and a shield arm set forward. Give the Khan a
  tall lamellar outline, a tapered gold helm and a trailing cloak
  whose fold opens as he mounts. Keep the weapon hand and the face
  readable when the fight closes to sabre range.

**Check:** a four-bearing orbit in each room at fighting height shows
no brick tile or plain stripe; portraits of both defenders from the
front and side at 6 m, with no labels and flat light, are told apart
by shape alone, and again during each one's first windup; walking the
approach and playing into the outdoor chase, the lit edges, attack
marks and exits read at phone size.

**Source:** Cratefall (A4 8, P1 7): "Each robot has its own silhouette
… the Warden's shielded cube and the Titan of crates", named elites set
apart by mass, stance and working parts in the same material language
as their rooms; and its G2 7 note for material that reads up close
("relief cobbles, weathered stucco and roof tile")
(`~/projects/game-demos/showcase-zone-clean-room/docs/media/combat/titan-intro.jpg`).
Cratefall's own weakness, rares that are only a tint, is kept out.

## Projected scores

After the fix-first list and the five borrows. Only changed rows are
listed; `?` rows (U4, P6) stay `?` until Jake plays on the phone.

| Id  | Now | After | Why                                        |
|-----|----:|------:|--------------------------------------------|
| G4  |   6 |     7 | Fix 6: lens out of rock, vista framed      |
| G6  |   6 |     7 | B2: painted telegraph over the grass       |
| W1  |   6 |     7 | Fix 2, B4: a fair, paced opening           |
| W9  |   6 |     7 | B4 pacing, B1 happening clock              |
| W10 |   6 |     7 | Fixes 3–5: bands, the climb, snags         |
| W11 |   6 |     7 | Fix 11, B1: sign, riders, a result         |
| M1  |   5 |     7 | B1: riders, chat, camp routines            |
| M2  |   6 |     7 | B2: con colours, grey "!", kill XP         |
| M4  |   6 |     7 | B1: chat works as a system                 |
| M6  |   6 |     7 | B4: a payoff every ~5 min, horse by 6:00   |
| M7  |   5 |     7 | Fix 2, B2: two attackers, tells, break     |
| M9  |   6 |     7 | Fixes 6, 7: toggle aim, no clipping        |
| A1  |   5 |     6 | Fix 9: armour shows                        |
| A3  |   6 |     7 | B2: knockdown and finisher                 |
| A4  |   6 |     7 | B5: the Captain and the Khan by shape      |
| A7  |   5 |     6 | B1: routines, talk gestures, reactions     |
| U2  |   0 |     6 | Fix 1: painted loading screen              |
| U3  |   4 |     6 | B3: quiet at rest, one line, one toast     |
| U5  |   6 |     7 | B1 chat pane, B2 target frame              |
| U6  |   6 |     7 | B3: pins, size, tap to open                |
| U10 |   4 |     6 | B1: chat icon, badge, replies              |
| U11 |   4 |     7 | B3: hints once, in the device's words      |
| P1  |   6 |     7 | Fix 1, B5: no blank boot, no brick barrow  |
| P2  |   6 |     7 | Fixes 6, 9, B2: the corners that jar       |
| P4  |   5 |     6 | Fixes 5, 6: snags and camera clips         |
| P5  |   7 |     8 | Fixes 3, 4, 8: no wall, loop or lock error |

| Category | Now  | After |
|----------|-----:|------:|
| G        | 6.33 |  6.67 |
| W        | 7.08 |  7.42 |
| M        | 6.42 |  7.08 |
| A        | 5.88 |  6.38 |
| U        | 4.90 |  6.40 |
| P        | 6.33 |  7.00 |
| Overall  | 6.16 |  6.82 |

G2 stays 6: the barrow is its worst room, but the bare slopes and
striped cliffs outside it hold it there. A and U stay the weakest;
the signature horse and the herd up close are the obvious round-2
borrow.

## Not this round

- The horse and the herd up close: boxy head, hard blaze, fixed reins
  (A8, W12); first in line for round 2.
- Cliffs as painted stripes and bare slopes between places (G2, P3).
- Hero and NPC close-ups: flat faces, mitt hands (A1, A6).
- No foot placement on slopes, foot slip in turns (A2).
- Deep night (23:00–02:00) too dark on a phone (G3).
- Bounties mostly "kill N", the first counting the story's wolves (W6).
- A weak currency sink: thousands of tenge, nothing to want (M5).
- Nothing resets or rotates on a daily clock (M11).
- The zone map: no fog, no custom pins, overlapping labels (U7).
- No paperdoll or side-by-side compare in the bags (U8).
- Audio unheard; touch feel, safe areas and frame rate wait for a real
  iPhone (M10, U4, P6).

## Where the drafts differed

- **Barrow forms (Codex borrow 5): kept.** It lifts three categories
  under 7 at once (A4, P1, and G2 in part) and the review's verdict
  names "the barrow real form". The Build text is Codex's, its
  material, shape and orbit checks unchanged.
- **The horse model (Codex borrow 4): left for round 2.** It lifts one
  row (A8) in A, where the barrow lifts A4 and P1 for the same spend.
  Opus also named it the obvious round-2 borrow.
- **Happenings seen across the valley (Opus borrow 3): joined into
  borrow 1.** Codex had folded the corral alarm into its riders
  borrow; the merge keeps that join but takes Opus's sign for all five
  happenings, the 6–10 minute clock and the visible result, with
  Codex's streamer, converging riders, missing lamb and whole-flock
  reset as the worked example. The freed slot went to the barrow.
- **A fair fight (Opus borrow 1): kept as a borrow.** Codex put
  telegraphs, edge warnings and the two-attacker cap inside its first
  fix. The merge keeps the encounter spacing and the cap in fix 2 and
  the telegraph, warning, stagger and con-colour system in borrow 2,
  which is the M7 lift.
- **Barrow attacks readable (Codex fix 2): moved into borrow 2.** The
  review notes flashes and huge models filling the portrait camera
  and potion-heavy final fights (W5, G6, P7), but names nothing broken
  there; the 0.8 s heavy windup, recovery beat, dodge lane and camera
  pull-back are now part of the fair-fight borrow and its check.
- **Teach the controls (Codex fix 13): moved into borrow 3.** A missing
  feature, not a broken one; it joins Opus's hints list, adding dodge,
  target lock and the first skill.
- **The raid's hidden clock (Codex fix 11): kept as fix 11.** The
  review names it (W11, U9) and it is a small repair; Opus had it
  inside its happenings borrow.
- **Camp snags (Codex fix 5) and the climb (both):** split into fix 4
  (the climb) and fix 5 (fence, cart, trees, stones, slope seams, the
  camp turn and prompt spots), all supported by W10, P4, M4 and U9.
- **Two attackers mounted:** Opus kept three in the saddle when all
  three are in front; Codex capped two everywhere. The merge takes two,
  which is the outside bar.
- **Number splits:** lamb reach 2.5 m (Codex; Opus 3 m); the climb in
  3 minutes on foot (Codex; Opus 120 s, too tight for 275 m and a
  switchback); in a saddle by 6:00 (between Codex's 4:00 and Opus's
  8:00, so the first fight and level 2 still come first).
- **Riders:** six to eight (Opus) rather than three (Codex), with
  Codex's three camp regulars and their jobs kept among them; chat has
  two tabs rather than Opus's four (there is no party to talk to).
- **Codex's real-iPhone pass:** kept as Not this round; it waits on
  Jake's phone, not on the builder.

```json
{"room": "Nalati", "slug": "nalati", "author": "merged",
 "review_sha": "62b9bfea7c548ab644e59092f26b5676d31e89f7",
 "fix_first": ["No loading screen", "Opening fights kill a level-1 hero",
               "Night host at the horse step",
               "The climb back to the Sky Meadow",
               "Snags at camp and in the field",
               "Camera inside geometry and the vista frame",
               "Right-click aim is a hold", "Escape across panels",
               "Armour never shows", "Lamb pick-up reach",
               "Raid clock hidden behind the main quest"],
 "borrows": [{"title": "Riders on the summer pasture, and the alarms they answer",
              "criteria": ["M1", "M4", "U10", "W11", "A7", "U5"],
              "source": "Cratefall, outside (NPC routines)"},
             {"title": "A fair fight you can read before it lands",
              "criteria": ["M7", "M2", "G6", "A3"],
              "source": "outside (GW2 fair fight), Cratefall, Mossgate"},
             {"title": "A HUD that goes quiet and teaches the thumb once",
              "criteria": ["U3", "U11", "U6"],
              "source": "outside (Jake's HUD rulings), Brasscap, Cratefall"},
             {"title": "The horse in the first session",
              "criteria": ["W1", "W9", "M6"],
              "source": "Signal Dunes, Cratefall, outside (W9 density)"},
             {"title": "The gold barrow and its defenders in their own forms",
              "criteria": ["A4", "P1", "G2"],
              "source": "Cratefall"}],
 "projected": {"G": 6.67, "W": 7.42, "M": 7.08, "A": 6.38, "U": 6.4,
               "P": 7.0}}
```
