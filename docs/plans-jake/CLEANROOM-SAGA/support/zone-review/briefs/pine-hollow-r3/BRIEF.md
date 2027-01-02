# Round-3 brief: Pine Hollow

> Written by: Claude (Opus 5.6, merger), 2026-12-26. Drafts by Claude
> (Opus 5.6) and Codex (GPT 6.3 Astra), each blind.
> Renewed 2027-01-01 against Nine Dragon R3 and Cratefall R4.

## Header

- **Room:** Pine Hollow (`pine-hollow`). **Author:** merged.
  **Date:** 2026-12-26.
- **Review:** `cleanroom-pine-hollow-r3/REVIEW.md`, made at
  `ea3729114d32900f6cf36821f3b985b0ec39e7e5`. No game code
  has changed in the room since, so every finding still holds.
- **Overall 6.94**, sixth of the nine rooms, level with Mossgate.

| Category  |  Now | Rows under 7                                |
|-----------|-----:|---------------------------------------------|
| Animation | 6.50 | A6 people 5, A2 hunter 6, A7 talk 6         |
| UI        | 6.50 | U3 HUD 5, U5 desktop 5, U10 chat 5          |
| Polish    | 6.67 | P2 slop 6, P3 edges 6, P4 physics 6         |
| MMO       | 7.25 | none                                        |
| Graphics  | 7.33 | G4 framing 6                                |
| World     | 7.42 | W10 built well 6                            |

- **Aim:** animation, UI and polish to 7, then the World and MMO rows
  still at 6 or 7.
- **Keep:** the two visits to Stillwater, the doe and her calf, freeing
  the King, the four realms' light, the boss counters, the happenings,
  the shop, and the switch to first person when a gun is drawn.
- **Limits:** on the phone setting the South Track view submits 989,444
  triangles against a limit of a million, and the lodge is the heaviest
  place for draw calls (282). Replace; don't add on top.
- *State* and *Source* lines are for the coordinator. *Build* and *Done
  when* stand alone.

## Fix first

No row scored 0 to 2 and nothing blocks the campaign. All of this comes
before any borrow, in this order.

1. **The hunters' card opens over the controls.** Every new message
   opens it, in fights too, and nothing closes it. Upright it covers the
   crosshair; sideways it covers the upper half of the move stick, and a
   push there moves nobody or presses a reply.
   - *Done when:* a message only adds to a count on a small horn icon.
     The card opens on a tap, closes on a tap, and folds away after 10
     seconds or when a gun is drawn. Over 15 minutes and 20 messages it
     never opens unasked. The same drag from the centre and the upper
     half of the stick moves the hunter about 8 m with the card shut,
     open and receiving, and sends no reply. Reply buttons are at least
     44 px tall.
   - *State:* open. Round 2 asked for the badge.
2. **The first hunt runs out of wolves.** The camp stands empty at 3 of
   4. Wolves shot before the step starts don't count, a dead one takes
      90 seconds to return, and none returns within 26 m of the hunter,
      so waiting at the marker keeps it empty.
   - *Done when:* wolves killed on the way in count. While the step is
     short, a new one trots in from the trees within 10 seconds of the
     camp emptying, in view and from at least 25 m off. Ten fresh
     starts, two of them with a death at 3 of 4: nobody waits more than
     15 seconds for a wolf, and Maren pays out before minute 10 in at
     least eight.
   - *State:* open. Round 2 asked for this pack to stand and fight; the
     empty camp is a new form of the same stall.
3. **The wrong person answers.** At the lodge the bench opened in place
   of Maren and cost a hand-in, and Pip answered for Aldo.
   - *Done when:* the person the tracked quest names wins the prompt
     within 4 m, then other people, then benches and boards. The prompt
     says the name, and the marker and distance stay until the talk
     starts. Twenty approaches to the lodge's speakers from different
     sides, some straight after Continue: the named person answers all
     twenty, and the bench still opens once the quest is paid.
   - *State:* open. Asked for in round 2.
4. **Rock and roof that tear into shards.** A boulder hangs in pieces
   over the shore end of the Stillwater dock, in one of the zone's best
   views. Another breaks up by the mill, black shreds hang over the
   lodge bank, and a speckled grey wedge sticks out under the porch
   roof.
   - *Done when:* all four are whole from six sides at 1, 3, 10 and 30
     m, and a sweep of every boulder of the same kind finds no floating
     piece.
   - *State:* open. The room's newest dock picture
     (`docs/media/zone/stillwater-dock-d.jpg`) shows it plainly.
5. **Text on top of text.** Subtitles can stay up 20 seconds after their
   moment. The first hint prints over the zone's name. The reload tip
   outlives a death and the dodge tip follows the hunter indoors. Level,
   loot, quest and ammo lines land together at both early rewards.
   - *Done when:* a subtitle leaves within a second of its line ending,
     and at once on a skip. A tip leaves when its action is done, or on
     death, stowing the gun or a doorway. The zone's name shows alone. A
     picture every second across the first two hand-ins shows no two
     texts touching.
   - *State:* open.
6. **The rescue misses riders and fires in fights.** One horse was stuck
   on the Reed Turn bridge rail for 80 seconds, unhelped. One hunter on
   foot was freed at least six times, and another was lifted out of a
   Root Hall fight and set down 240 m away.
   - *Done when:* a rider who pushes for 4 seconds without moving is set
     free, still mounted, within 5 m. The rescue never fires on a hunter
     who is standing still, or within 10 seconds of a hit given or
     taken, and never moves anyone more than 15 m. Forty crossings of
     that bridge on the horse, both ways and along both rails, and one
     Root Hall fight reached by playing there: no stall, no lift, no
     credit lost.
   - *State:* open. The horse was seen once, then not in 13 tries. The
     lift followed a teleport, so the Root Hall check must be from an
     earned save.
7. **The last raider hides.** At the sawmill the last man of a wave can
   stand 25 m off for minutes, with one left on the count and nothing
   pointing at him.
   - *Done when:* with two or fewer left, they show on the small map and
     at the screen edge, and one who has not fought for 10 seconds comes
     in. Ten sawmill runs: no wave waits more than 20 seconds on its
     last man. The forge and the moonwell follow the same rule.
   - *State:* open. Seen in one of two bot runs, never by hand.
8. **Raised guns hide the prey.** The Thunderbore puts a black slab over
   the lower middle of the screen. Holt's Lever Rifle does the same with
   its stock and a flat brass block.
   - *Done when:* with sights raised, no gun covers more than a quarter
     of the screen, or anything above its front sight, in all three
     layouts, and a wolf at 5 m can be seen below the sight through a
     reload.
   - *State:* open for these two; round 2 named both. The rifle is in
     the room's own newest picture (`docs/media/hud/aiming-p.jpg`), not
     in the review.
9. **The big moments play off screen.** The King knelt while the camera
   faced the other way, and the kneel reads better from the text than
   from his legs.
   - *Done when:* on the last knot the camera eases to the King within a
     second and holds 5 seconds with his head, knees and antlers in
     view, the hunter to one side and the interface away; it can be
     skipped. Vane and the Engine get 2.5 seconds each. The kneel still
     reads with the text hidden.
   - *State:* open.
10. **Falls and bodies that don't matter.** A 123 m drop from the lift
    landing costs nothing, and other riders pass through the hunter's
    horse and stand on the root he came to cut.
    - *Done when:* open landings are railed and the rail holds against a
      sprint. A fall over 12 m hurts, and over 30 m is a death with the
      usual short walk back. Riders steer round the hunter and keep 3 m
      clear of anything he can use.
    - *State:* open.
11. **The phone map hides its own pins.** The legend covers the bottom
    of the map and the lodge pins with it, and Find Me throws the zoom
    away.
    - *Done when:* the legend is folded until tapped, Find Me keeps the
      zoom, and Bess, the bench, the board and Maren each have their own
      sign when zoomed in.
    - *State:* open.
12. **A person plays it on a real iPhone.** Nobody has.
    - *Done when:* someone plays from the title to the Vane fight in
      Safari, upright and sideways, turning the phone once in a fight
      and once under a message, then spends 30 minutes in the busiest
      area. They write down buttons missed or covered, load time, frames
      per second, heat and any reload of the page. A browser on a
      computer doesn't count.
    - *State:* open. A check, not a build task.
13. **A person listens to it.** Every look so far was silent.
    - *Done when:* someone hears an hour on phone speakers and on
      headphones: the pond, a wolf fight, each gun, the forge, the
      canopy, the King, a shower. They note anything too loud, missing,
      late or on a loop they noticed, whether speech stays clear over
      music and rain, and whether captions match it.
    - *State:* open. A check, not a build task.

## Five borrows

### 1. Eight people worth a close-up

**Lifts:** A6 5 → 7, A7 6 → 7.

**Build.** The last pass gave the cast moving eyelids, better ears and
beards. What still fails is the figure under them: a barrel chest with
tubes for arms, ball shoulders, small hands, and one narrow face shared
by all. Remake eight people, in this order, and finish each before
starting the next: Ilenne the Speaker, Maren, Nell, Aldo, Pip, Bess,
Dorrik and Thaenor.

- **Shape first.** Each has a body of their own: height, width, stance
  and head shape. Shoulders slope into the arm, sleeves fold at the
  elbow, and full-size hands hold something. Give each one thing nobody
  else has, big enough to see at 20 m. Ilenne should be the most
  striking person in the canopy: tall and narrow, a high swept collar,
  layered pale leaf cloth that moves in the wind, long fingers that part
  a hanging spray to look down through the crown. Maren has a heavy fur
  shoulder and a squared stance; Nell has rolled sleeves and leans into
  her work.
- **Faces by age and work.** Brow, nose, jaw and eye shape differ, not
  just hair and beard. Eyes meet the hunter's and catch the light.
- **Talk is acted.** Each has a working pose, a way of breaking off and
  a way of going back to it, and four or five gestures fit to their
  temper that change on the sense of the line. Nell stops stirring,
  looks into the pot and holds out the empty ladle; Maren lowers her
  guard when the hunter brings proof; Dorrik turns to the cold forge. No
  pose lasts longer than 4 seconds of speech. Long talks cut once or
  twice between the face and the waist up.
- **The plaza lives.** Give Silverbough six people at three jobs you can
  name by watching: mending a rope bridge, hanging lanterns, sorting
  songleaves.
- *Done when:* someone who has met all eight once names seven of eight
  from black outlines, and matches all eight outlines to their faces.
  With the sound off and the text hidden they pick out Nell's
  frustration. A log of every main-quest talk with the eight shows no
  pose held past 4 seconds; skipping halfway leaves no hand in the air.
  Thirty seconds in the plaza shows all three jobs.

**State:** open. Round 2 asked for twelve people at once, and the review
still finds one look repeated, so this asks for fewer and finished.

**Source:** Driftwood, best in the catalogue for people (A6, 9): "A cast
you would know from a shadow", with faces that hold up in close shots.
Its story talk is acted (A7, 7): one lead raises an object, hugs, sits
and laughs. See its `docs/media/features/voiced-talk-p.jpg` beside this
room's `docs/media/features/a-word-with-ilenne-p.jpg`. Its port vendor
only shifted weight for 12 seconds, so take the story acting from there
and the visible trades from Brasscap (A7, 7), whose talks "have cuts,
gestures and lip movement" (`docs/media/clips/homecoming.mp4`).

### 2. Quiet in the hand, full at the desk

**Lifts:** U3 5 → 7, U10 5 → 7, U5 5 → 7.

**Build.** Two layouts of one interface, and both get finished.

*On the phone, quiet:*

- **One place for news.** Level, loot, quest and event lines share one
  slot under the quest line, one at a time, 2.5 seconds each, the most
  important first. In a fight only danger and quest counts show; the
  rest waits until 3 seconds after the last blow. Three or more drops
  become one line. When someone speaks as a quest opens, its title waits
  for the line to end. Details stay in a history the hunter can open.
- **A happening borrows the quest line** for its countdown and waves and
  gives it back when it ends. A boss's rule takes the same place.
- **The middle belongs to the forest.** Between 30 and 70 % of the width
  and 22 and 75 % of the height: only the crosshair, damage, names, the
  marker and one prompt. Subtitles have a strip of their own below it.
- **Seven thumb buttons in a fight,** not eleven: fire, sights, reload,
  dodge, tonic, swap and crouch. Jump and dodge share a button, and the
  four-gun strip folds into swap while a gun is drawn. Fire is at least
  90 px across and the rest at least 56, icons only. Dodge lights up
  while a blow it can beat is on its way, so the thumb learns from the
  button and not from a line of text. Buttons may hide; none ever moves.

*At the desk, a full interface at 1440 by 900:*

- **A belt of eight keys** on the bottom edge: four guns, reload, dodge,
  tonic and whistle, each with its key and its count or cooldown. Health
  sits on top of it and a thin XP line under it.
- **The target,** top middle: name, level in its danger colour, health,
  and a small mark for the weak spot that lights when it opens. It stays
  3 seconds after the hunter looks away and gives way to a boss's bar.
- **What is on the hunter:** a short row above health for tonic, rested,
  soaked and burning, each with its time left.
- **Who answered the horn:** up to four hunters down the left side with
  name, health and what they are doing, there only while they fight
  beside you.
- **The hunters' talk,** bottom left: four lines that fade after 10
  seconds and come back on Enter.
- Journal and pack open as windows, not full sheets. Nothing is smaller
  than 14 px.
- *Done when:* a picture every 2 seconds for 15 minutes in each layout,
  through a hunt, a horn, a shop and a boss, shows the middle clear in
  95 of 100 and never more than one news line. A phone fight shows seven
  buttons, and two thumbs beat a legend and two wolves without a wrong
  press. In one desk happening with two hunters, one picture shows
  target, belt, status row, hunters and talk with none overlapping, and
  the hunters' list empties when they leave. A newcomer at the desk can
  say, without opening a panel, what they are fighting, what is on them
  and who is helping. No desk row shows on the phone.

**State:** part done. Health already fades and the shop is good. The
horn badge, the news line and the desk layout are open; round 2 asked
for all three.

**Source:** Quiet: Nine Dragon (U3, 7): it "fades to almost nothing when
you walk", and a phone fight has seven icon buttons, attack 92 px and
the rest 56 to 60, with the parry button lit by the cue; an elite and
two guards fell to two thumbs (`docs/media/hud/fight-p.jpg`). Its
speaker's line, new-story title and tracker still pile up for three
seconds, so that is the failure to test for. Mossgate (U3, 7): "an event
can take over the next-step slot" (`docs/media/hud/exploring-p.jpg`).
Chat: Driftwood (U10, 7), "one icon with a badge". Desk: Driftwood (U5,
8), key bar with cooldowns, target, crew and XP
(`docs/media/hud/target-frame-d.jpg`); its text is small at 1440 by 900,
hence the 14 px. Signal Dunes (U5, 8) for a full bar, target and log
with nothing overlapping.

### 3. Bodies that carry the hit

**Lifts:** A2 6 → 7, A3 7 → 8. May help A5 and M7; not counted.

**Build.** The guns kick well. The bodies at both ends of the shot don't
answer.

*The hunter:*

- **Starts, stops and turns.** A lean into the first step, and a sprint
  caught on a planted boot. In a sharp turn the shoulders lead and the
  hips follow.
- **Slopes.** Shorter steps uphill with a lean into it, a bent knee
  downhill, and feet that meet the ground.
- **Hands hold what they hold.** On the crag line he reaches for the bar
  before leaving the platform, closes both hands round it, and lets go
  into a balancing step. The ladder, the reins and the lift rail too.
- **In the air** the arms come in, and a landing over 2 m bends the
  knees.

*The beasts:*

- **Every hit moves the body.** Each kind gets a flinch from the side it
  was struck. A weak-spot hit adds a stumble of at least half a second
  and a freeze of about four frames; five small carbine rounds add up to
  one stumble.
- **Falling is a beat.** Legs go, the body lands with its own weight and
  lies at least 2 seconds, amber dimming, before it turns to light.
  Never gory: a letting go.
- **The body warns first.** Ears, haunches, shoulders or arms start the
  attack at least a quarter second before the orange mark, and the mark
  lies on the ground like light, no higher than the ferns.
- *Done when:* film from the side and behind, stepped at 30 frames a
  second, of a climb, a descent, a half turn, a stop, a drop and a full
  ride down the line: a loaded boot drifts less than half its length and
  both palms stay on the bar. With damage numbers off, someone watching
  ten hits says hit, weak spot or miss correctly nine times. With the
  orange marks off they still call eight in ten wolf, boar and bear
  attacks.

**State:** open. Round 2 asked for planted feet, flinches and falls;
hits on ordinary beasts still read "more from numbers and smoke than
from bodies".

**Source:** Brasscap (A2, 7): the run "has weight and changes with
slope", and "the hand on the lift lever sells it even at close range";
(A3, 8) "hits stop the frame for a moment, and beaten men drop, kneel or
fold". Driftwood (A5, 8): "Wind-ups read before the ground marker does"
(`docs/media/combat/telegraph-d.jpg`).

### 4. Follow the lamps, and trust the ground

**Lifts:** W10 6 → 7, G4 6 → 7, P3 6 → 7, U9 7 → 8. Aims at P4 7; not
counted.

**Build.** Three promises: the line leads you there, the lens stays out
of things, and nothing is unfinished when you turn round.

- **The line walks.** The gold line follows ground the hunter can cross
  as he is now. On the horse it goes round the logs on the Barrow road;
  in the mines it turns at the lit arch, not into the market wall; from
  the root it takes the way back up. If the way needs a lift, cart or
  ladder, it leads there and says so. After a missed turn it draws
  itself again.
- **The quest line says how.** It names the next crossing, "Up by the
  Whisper Lift", and at the foot of a ledge or a ladder it says jump or
  climb. A tap on it turns the view down the next stretch. The
  distance is measured along the walk, holds still when the hunter does,
  and never goes blank up close.
- **The next lamp shows before the last one is gone.** A lamp, a cut
  blaze or a rail end, all along every main road.
- **Banks tell the truth.** Every bank beside a road or quest place is
  plainly runnable or plainly a cliff. Cut a switchback from the root up
  to the lodge road, and worn steps for the last metres up to Maren.
- **The lens gives way early.** It slides in before a wall, post,
  awning, bough or horse comes between it and the hunter, and eases back
  out after. Leaves that must fade melt smoothly; no screen of dots. On
  the lodge porch, at the market stalls and on the dock it takes a
  closer, higher line.
- **Eight places finished all round:** the Stillwater dock, the mill and
  its sluice wheels, the lodge porch and roof edge, the bank below the
  lodge, the gate hall, the cart ride, the Aerie deck and the plaza.
  Each loses its bare boards, stretched rock, grey trunk slabs or black
  corners. The gate hall gets a wall of its own instead of the Engine's.
  The Aerie gets a reason to stand there: nests, ropes, a keeper's
  bench, a view framed on purpose.
- *Done when:* a bot that only follows the line makes every main-quest
  trip on foot, and every outdoor one on the horse, five times out and
  back, missing one turn each time, with no stop over 3 seconds, no
  diagonal jumping and no rescue. On those trips the distance never rises
  while the bot keeps to the line, and every lift, ladder, cart and jump
  is named before it is reached. In 20 minutes of play sampled twice a
  second the lens is never inside anything, and the hunter is more than
  half hidden in under 2 % of pictures. Each of the eight places passes
  a six-way turn at eye height with nothing torn, bare or black. The
  South Track view costs no more than today.

**State:** part done. Bots walk the whole story without a teleport; the
line, banks, lens and edges are open. Round 2 asked for all four.

**Source:** No room passes 6 on W10 or P4, so this is the outside bar,
with one part from a room. Cratefall's Route (U9, 8) turns the hero to
the next leg and draws it on the ground: "16 legs in a row" never met a
wall (`docs/media/hud/route-p.jpg`). The failure to test for is Nine
Dragon's: an arrow that ends under a 2.3 m shelf with no word about
jumping, and a distance that flickers between 4 and 16 m.
Wind Waker: a landmark always in view, roads that lead. Breath of the
Wild: "nothing you walk on snags, and the camera pulls in rather than
clipping through". The six-way turn is from Signal Dunes (P3, 7), whose
gate and dungeon hold on every side; framing from Driftwood (G4, 7), the
only room there. The weak notes in this room's
`docs/media/zone/README.md` list more bad frames.

### 5. Every beast asks its own question

**Lifts:** W4 7 → 8, W6 7 → 8. May help M7; not counted.

**Build.** The bosses already ask the hunter to notice something. Bring
that down to the beasts and the jobs, so the answer is not always to
back off and shoot. One question in each band:

| Levels | Beast    | What it does            | What answers it      |
|--------|----------|-------------------------|----------------------|
| 1–3    | Boar     | Charges straight        | Stand by a trunk: it |
|        |          |                         | hits, stuck 2 s      |
| 4–6    | Hounds   | Obey one trapper        | Drop him: they bolt  |
| 7–9    | Crawler  | Hangs over the path     | Cut the thread: it   |
|        |          |                         | lands on its back    |
| 10–12  | Sentinel | Shuts its wings like a  | Wait, then shoot as  |
|        |          | shield                  | they open            |
| 13–15  | Stalker  | Moves only when you     | Keep it in sight, or |
|        |          | look away               | your back to a wall  |

- **One sign for every answer.** While the answer is open, the beast's
  amber seams burn white and one clear note sounds. The sign is the same
  on all five, so a hunter who has learned the boar can read the
  stalker. Orange on the ground still means move.
- The answer ends or halves the fight. Plain shooting still works, only
  slower. The journal gains a small sketch the first time the hunter
  finds one out.
- **Three rares get a habit and a shape,** not just more health: the
  Ironbristle Boar's plates must be knocked off by trunks, the blue
  crawler runs for a hole with a prize, the Ember Wisp lights the lamps
  it passes. Each reads by outline at 25 m.
- **Two jobs change their rule,** so they stop being "hold here for
  waves". Keep the sawmill and the forge as they are.
  - *The carter's road* becomes a journey: walk or ride beside the
    moving wagon for about 2 minutes, choose the ford or the bridge, and
    clear what blocks it. If it is lost, it stays broken where it fell
    for the next 10 minutes.
  - *The moonwell* becomes a chase: three wisps carry the well's light
    off three ways, and there are 90 seconds to bring back two.
- *Done when:* five questions, three rares and two job rules are in
  play. A bot that uses the answer wins each fight in at least 30 % less
  time than one that only backs off and shoots. A player asked after two
  hours names three beasts and what beats them, and with the sound off
  says when the answer is open in nine of ten clips. No two defence or
  escort jobs share the same line of instructions.

**State:** open, and new this round. Boss counters are done and good;
round 2 left ordinary beasts and wave rules out.

**Source:** Brasscap (W4, 8): foes that rush, lob, bless each other or
ride out of range and close again (`docs/media/combat/mine-crew-d.jpg`).
Nine Dragon (M7, 8, the only room there) for the one sign: "a ring that
turns blue when to press", the same for every foe, blue to answer and
orange to dodge.
Cratefall (W6, 8): seven kinds played by hand that "feel different", one
of which can be failed, and an escort in its library
(`docs/media/features/field-escort-d.jpg`).

## Projected scores

After the fixes and all five borrows. Rows not listed stay put.

| Row | Now | After | What moves it                               |
|-----|----:|------:|---------------------------------------------|
| A2  |   6 |     7 | Borrow 3: feet, stops, hands                |
| A3  |   7 |     8 | Borrow 3: flinch, stumble, fall             |
| A6  |   5 |     7 | Borrow 1: eight people remade               |
| A7  |   6 |     7 | Borrow 1: acted talk, plaza jobs            |
| U3  |   5 |     7 | Fixes 1 and 5, borrow 2                     |
| U5  |   5 |     7 | Borrow 2: the desk layout                   |
| U9  |   7 |     8 | Fixes 2, 3 and 7, borrow 4: the quest line  |
| U10 |   5 |     7 | Fix 1, borrow 2                             |
| P2  |   6 |     7 | Fix 4: nothing torn                         |
| P3  |   6 |     7 | Borrow 4: eight places finished             |
| M4  |   7 |     8 | Fix 3: the right person answers             |
| G4  |   6 |     7 | Fixes 4 and 9, borrow 4: the lens           |
| W1  |   7 |     8 | Fix 2: the hunt never stalls                |
| W4  |   7 |     8 | Borrow 5: beasts and rares                  |
| W6  |   7 |     8 | Fix 7, borrow 5: two new rules              |
| W10 |   6 |     7 | Borrow 4: the line and the banks            |

| Category    |  Now | After |
|-------------|-----:|------:|
| Graphics    | 7.33 |  7.50 |
| World       | 7.42 |  7.75 |
| MMO         | 7.25 |  7.33 |
| Animation   | 6.50 |  7.13 |
| UI          | 6.50 |  7.20 |
| Polish      | 6.67 |  7.00 |
| **Overall** | 6.94 |  7.32 |

- **Polish has no slack:** it needs both P2 and P3. P4 is left at 6
  because no room has passed 6. If fixes 6 and 10 and the lens all hold,
  it reaches 7 and polish 7.17.
- Animation can lose one of these points and still reach 7; UI can lose
  two.
- W10 at 7 would be the first in any room. If it stays at 6, World is
  7.67.
- W6 is the softest of the World rises: two rules change, and the
  sawmill and the forge still hold a spot for waves.
- The phone HUD (U4) and frame rate (P6) stay unscored until fix 12, and
  audio (M10) stays a coverage score until fix 13.

## Not this round

- **Day and night.** The sun never moves. It would lift M11, but every
  realm's light is set for one morning.
- **Late silver.** One run ended with 7,202 unspent. Try crafting and
  gun upgrades by hand before adding a new place to spend it.
- **A lost happening leaves nothing on the road,** beyond the carter's
  wagon.
- **Hunters repeating the same reports.** A day of writing, small next
  to the rest.
- **Caches pinned just by walking near.**
- **A turning view of the hunter in the bag,** and charms that show on
  him.
- **The King's thin body and one-colour antlers,** beyond the kneel.
- **Forest areas that look alike:** Amber Reeds, Amber Shore, Birch Run
  and Castor Wood.
- **A loading picture too like the title,** and the black cut between
  realms with its buttons still showing.
- **Level-ups with no choice,** and level 15 contracts that pay 55 XP.
- **Proof of the two-attacker limit in late waves.**

## Where the drafts differed

**Fixes.** Nothing was dropped as unsupported.

- Both drafts had the card, the empty camp, the wrong speaker, the torn
  scenery, late text, the last raider, the stuck horse, the Root Hall
  lift, the iPhone and the listening. The checks are joined: Codex's
  drag test, two-sided rail rides and earned Root Hall walk; Opus's
  counts and time limits.
- Codex kept the horse and the lift as two fixes; they are one here, as
  both are the rescue's rules.
- Only Opus listed the framing of boss wins, falls and overlapping
  riders, and the phone map as fixes. Kept: the review supports all
  three (W5, P4, U7). Codex had the King's kneel under "not this round"
  and the map and the rail inside its road borrow.
- Raised guns were a fix of their own for Opus and part of the scenery
  fix for Codex. Kept separate. The review names only the Thunderbore;
  the Lever Rifle comes from the room's own newest picture, checked
  here.

**Borrows.**

- **People:** both, ranked first by both. Opus wanted twelve, Codex six.
  Eight here: twelve were asked for last round and one look still
  repeats, but six leaves out the forge and the second face of the
  plaza. Codex's staging of Nell, Maren and Ilenne is joined to Opus's
  shape list. Opus called Ilenne "her"; the room's own picture shows a
  beard, so the text here uses no pronoun.
- **Phone and desktop interface:** one borrow for Opus, two for Codex.
  One here, since they share the news line and the chat. That frees a
  place. Codex's belt has reload where Opus had sights; reload is kept,
  as sights are on the mouse.
- **Hunter's motion:** both. Codex stopped at the hunter (A2). Opus's
  flinches and falls are kept too, because they are the review's stated
  weakness in A3. Codex's half-boot test replaces Opus's 3 cm.
- **Roads and lens:** both. Codex's lamps, switchback and missed-turn
  test are joined to Opus's lens and finished places. Twelve places
  became eight, for the triangle limit. Codex counted P4 to 7; Opus
  counted P3. P3 is counted and P4 is not, since no room has passed 6
  there.
- **Beasts and jobs:** only Opus. Kept: fights that share one rhythm and
  waves that repeat are the review's third and fourth gaps, and the
  biggest ones left in World once the fixes are in. Trimmed from seven
  beasts, six rares and three jobs to five, three and two. The shooting
  line at the lodge was cut: the room already has a timed-target
  gallery.

**Projection.** Opus 7.30, Codex 7.25. Recomputed here row by row: 7.30,
and 7.32 since the renewal counts U9.

```json
{"room": "Pine Hollow", "slug": "pine-hollow", "author": "merged",
 "review_sha": "ea3729114d32900f6cf36821f3b985b0ec39e7e5",
 "fix_first": [
  "The hunters' card opens over the controls",
  "The first hunt runs out of wolves",
  "The wrong person answers",
  "Rock and roof that tear into shards",
  "Text on top of text",
  "The rescue misses riders and fires in fights",
  "The last raider hides",
  "Raised guns hide the prey",
  "The big moments play off screen",
  "Falls and bodies that don't matter",
  "The phone map hides its own pins",
  "A person plays it on a real iPhone",
  "A person listens to it"],
 "borrows": [
  {"title": "Eight people worth a close-up",
   "criteria": ["A6", "A7"],
   "source": "Driftwood, Brasscap"},
  {"title": "Quiet in the hand, full at the desk",
   "criteria": ["U3", "U10", "U5"],
   "source": "Nine Dragon, Mossgate, Driftwood, Signal Dunes"},
  {"title": "Bodies that carry the hit",
   "criteria": ["A2", "A3"],
   "source": "Brasscap, Driftwood"},
  {"title": "Follow the lamps, and trust the ground",
   "criteria": ["W10", "G4", "P3", "U9"],
   "source": "outside, Cratefall, Signal Dunes, Driftwood"},
  {"title": "Every beast asks its own question",
   "criteria": ["W4", "W6"],
   "source": "Brasscap, Nine Dragon, Cratefall"}],
 "projected": {"G": 7.5, "W": 7.75, "M": 7.33, "A": 7.13, "U": 7.2,
               "P": 7.0}}
```
