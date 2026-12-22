# Round-2 brief: Pine Hollow

> Written by: Claude (Opus 5.6)

| Field     | Value                                      |
|-----------|--------------------------------------------|
| Room      | Pine Hollow (`pine-hollow`)                |
| Round     | 2, refreshed against today's catalogue     |
| Author    | opus                                       |
| Date      | 2026-12-22                                 |
| Reviewed  | `035c546319348579e0e05c5d80d17a75182313fe` |

| Category                | Now  | After this brief |
|-------------------------|-----:|-----------------:|
| P  Polished, no slop    | 5.50 |             6.67 |
| A  Animated, detailed   | 5.88 |             7.00 |
| U  UI and HUD           | 6.40 |             7.00 |
| G  Graphics             | 6.83 |             7.17 |
| M  Good and fun MMO     | 6.92 |             7.17 |
| W  Zone and content     | 7.00 |             7.17 |
| **Overall**             | 6.42 |         **7.03** |

Weakest first: polish, animation, UI. The content is there: five
bands, three stacked realms, a full story and happenings that can be
lost. What holds the zone back is finish, close-up models, crowded
fights and a noisy screen, so this brief adds almost no new content.

**Changed since the review.** Only two later commits touch the game;
the rest are media, trailers and docs.

- `7fe9870` and `c819ab9` add an automatic rescue for a hunter who is
  buried, wedged or caged, an Unstuck entry in Settings that also works
  while riding, and checked landing spots for saves, respawns, doors
  and rides. That covers being stuck for good.
- Neither commit names the bridge edge, Castor Wood or Amber Shore, and
  the rescue leaves a hunter alone who is pushing one way at a wall. So
  those snags stay on the list below.
- The better boss and creature shots in the new trailer are staging
  for the camera, not changes to the game.

## Fix first

Everything here is broken or misleading today. Do it before any borrow.

1. **The bridge edge and the banks.** Walking south over the river
   bridge, the hunter slips off the deck, lands in the river and sticks
   against the stone support. In Castor Wood and on the Amber Shore,
   several headings barely move the hunter until a sideways jump.
   *Check:* 20 crossings each way, ten of them hugging the rail, with no
   fall. From the water below, holding forward toward either bank gets
   the hunter out within 10 s. In both woods, eight headings from ten
   spots each never give less than half a metre of travel in 2 s,
   unless a wall or cliff is plainly in the way.
2. **The first hunt.** The first four wolves scatter along the
   shoreline, run when hurt, heal and start again, so the first new gun
   takes about ten minutes. Put the hunt on open, dry ground beside the
   shore path. A wolf may break off once, for 20 m at most, and doesn't
   heal while the hunter is still after it.
   *Check:* five fresh games, played without skipping: all four wolves
   are down within 3 minutes of the first shot, and the Marshal's Six
   is in hand by minute 7.
3. **Two legends at once.** The Amber Hart wandered into the fight with
   Old Greybark. While one legend is fighting, any other keeps at least
   60 m away and won't join. *Check:* start each of the ten legend
   fights and let it run 3 minutes: never two legend bars.
4. **The gate-hall camp can be empty.** "Clear the crawlers" counts
   inside 20 m, but nothing appears within 26 m of the hunter, so
   standing in the middle leaves nothing to kill. *Check:* stand at the
   centre when the step starts; the first crawler arrives within 10 s
   and the count finishes without leaving the hall.
5. **Prompts that take the wrong press.** The archive bench takes the
   press meant for Caelith and opens crafting. A happening's Join
   prompt took a hand-in on Maren's porch, and the crowded lodge offers
   the wrong person. A waiting quest talk wins, then whoever the hunter
   faces, then benches, then Join. *Check:* walk up to every quest
   giver from four sides while a happening is calling; the first press
   opens the right talk every time.
6. **The wave count disagrees with itself.** At the Reed Turn and the
   sawmill the tracker says "Wave 2 of 2" while the message says "Wave
   1 of 2". *Check:* both show the same number through every wave of
   every wave event.
7. **The title locks the mouse.** On desktop, closing Settings on the
   title keeps the pointer captured, so New Journey can't be clicked
   until Esc. *Check:* open and close Settings three times, then start
   with one click.
8. **Willem is ahead of the story.** He talks about his mending leg
   before anyone has asked the hunter to find him. *Check:* visit his
   camp before, during and after the rescue: three different talks, in
   order.
9. **Sell All sells the tonics.** It should take only trophies and
   scrap, and say what it will leave. *Check:* sell all with tonics,
   herbs and a charm in the bag; all three are still there.
10. **Stand-ins on the main path.** Replace each with a finished thing:
    - the Wounded Carter's wagon, now a red box with a lantern on a
      stick: a cart with wheels, a load, a horse and the carter;
    - the plain red cube in the Great Forge;
    - the thane's table, a flat glowing slab;
    - Glimmerdeep's crystals: give them inner cracks, dull broken
      bases, and dust and rubble where they meet the rock;
    - the aimed views of Holt's Lever Rifle (a brass and red block) and
      the Thunderbore (a black block): real receivers, sights and
      hands.

    *Check:* a picture of each from 2 m, from three sides, shows no
    untextured face; each gun, aimed, shows a sight picture with the
    target visible above it.
11. **Effects that hide the fight.** The Hollow King's attack turns the
    whole screen flat green, and the smoke marking a happening becomes
    a flat grey wall at its foot. Keep the green to the ground he
    threatens and the edge of the screen. Keep the smoke tall from far
    away, and thin it to nothing within 25 m of the hunter. *Check:* in
    both places the nearest foe is visible in every frame of a
    10-second clip.

## Five borrows

### 1. Ground you can trust, with no bad side

**Lifts:** P3 5 → 6, P4 5 → 6, W10 5 → 6, M8 6 → 7, G4 6 → 7. With the
fix-first list, P5 6 → 7.

**Build:** Walk the whole forest as a stubborn player would, and leave
nothing that stops the hunter, blinds the camera or looks unfinished
from behind. Four passes:

- **Feet.** Take the four tracks, the roads between camps, every
  bridge, stair and lift landing, and 8 m of ground on both sides.
  Every slope is one of two things: a bank the hunter runs up without
  slowing to a crawl, or a cliff that looks like a cliff. Put a rail,
  log or boulder wherever a path runs beside a drop that hurts. The
  river has a way out on both banks at least every 25 m, marked by a
  shelf of flat stones. The horse passes everywhere the road does.
- **Lens.** The camera pulls in before it reaches a trunk, bank or
  wall, and eases back out. Leaves and boughs within about 1.5 m of the
  lens fade out completely: no speckled fronds, no pale slabs. In a
  tight place the camera rises over the hunter's shoulder and never
  goes into the rock.
- **Finish.** Choose 24 stops: four on each track, plus the lodge, the
  sawmill, Tanner's Camp, the Market Hall, the forge, a deep gallery,
  Silverbough Plaza and the crown. Turn all the way round at each and
  repair what shows: stretched bark on fallen logs, smeared banks, the
  bare market roof, the underside of the bridge. No gallery is just
  black; from any point in the mines at least one lamp, glowing
  fungus, wet glint or shaft of light is in view within 15 m.
- **Things that move.** Lanterns swing and can be shot out, hides and
  pans on lines sway when brushed, and crates, buckets and stacked logs
  tip and roll. Each camp and hub has at least ten such things.

*How to check:* a walking bot covers at least 3 km on foot and 2 km on
horseback, on paths and just off them, and prints every place where 2 s
of pushing gives less than half a metre: the list is empty. Across
that walk the lens is never inside anything solid, and no near object
covers more than a quarter of a portrait screen for longer than half a
second. The 24 stops give 192 pictures, eight headings each, and
someone who didn't build them marks none as stretched, bare or black.

**Source:** The outside bar for W10 and P4, since no zone passes 6 on
either: Breath of the Wild (things you hit move, nothing you walk on
snags, the camera pulls in rather than clipping) and Wind Waker's
landmark always in view. For the all-round finish, Driftwood R3, joint
best on P3 (7): "a full turn in Port Barnacle has no bad side" and
"backs and undersides seen from the zipline and the water are real"
(P3 note; its `docs/media/zone/port-barnacle-quay-d.jpg`). For loose
props, Cratefall R3's P4 note: "debris flies and settles", crates
moved under pushing. Don't copy Driftwood's paths: its own W10 is 5.

### 2. Faces you would know, and a hunter who changes

**Lifts:** A6 5 → 7, A7 6 → 7, A1 6 → 7, A2 6 → 7, P2 5 → 6.

**Build:** Remake the people who carry the story so each is known by
outline alone, then let the camera get close enough to matter.

- **Twelve people first:** Maren, Aldo, Bess, Mira the stable hand,
  Abel the woodcutter, Willem, Tamsin the roving hunter, Lisse at the
  lift, Halvra, the thane, Ilenne and Caelith. Each gets their own
  build and posture, their own head, hair or hat, one large shape
  nobody else has, and the tool of their trade in hand. Maren, for
  example, could wear a warden's long coat with a horn at the hip;
  Bess, a ledger and a heavy key ring. Use real skin, cloth and hair
  that sit beside the boar and the lodge without looking cruder.
- **Everyone else** draws on at least six bodies and eight heads across
  the three peoples, and no two matching figures stand within 15 m of
  each other.
- **The talk camera.** Today the speaker is about a fifth of a portrait
  screen tall, behind the hunter's back. Bring the lens in so the
  speaker, from the waist up, fills at least two fifths of the screen
  height, with no post or shoulder across the face. People blink, move
  their mouths, look at the hunter, and use at least four hand gestures
  and three expressions that suit the line.
- **Three acted moments** of 5 to 10 seconds, skippable: Maren takes
  the root sample and nearly drops it; Willem is helped to his feet;
  the forest's people look up when the sap runs gold.
- **Work you can watch.** Six jobs with a beginning and an end: carry
  a log to the stack, split it, scrape a hide, sweep the porch, groom
  the horse, sit down to eat. When a fight comes within 25 m, workers
  drop the job and back away, hunters draw, and afterwards someone says
  something about it.
- **The hunter.** Give the hunter a proper face and hands. What they
  have done shows on them: the cloak is remade at levels 5, 10 and 15
  (patched wool, a fur collar, a mantle pinned with amber), worn charms
  hang from the belt, and the latest legend trophy hangs on the quiver.
  Feet plant on slopes, the legs stop when the body stops, turning on
  the spot takes a step, and low walls get a vault of their own.

*How to check:* put the twelve side by side as black cut-outs, then as
faces with no names: a fresh viewer tells all twelve apart both times.
In a 60-second clip of the lodge yard, at least three jobs run from
start to finish. A hunter pushed against a bank for 3 s isn't running
on the spot. Four pictures of the hunter, at levels 1, 5, 10 and 15,
can be put in order without being told. The lodge draws far too much
for a phone already (677 draw calls against a ceiling of 330), so it
must end this work under that ceiling.

**Source:** Driftwood R3, best of all zones on A6 (9) and joint best on
A1 (8), A2 (7) and A7 (7): "a cast you would know from a shadow", faces
that "hold up in close shots", story talk that "is acted", charms and
weapons that "show on his body" and a blade that visibly grows. See its
`docs/media/hud/talking-p.jpg`, where the speaker is over a third of a
portrait screen, and `docs/media/features/story-the-crown-d.jpg`. For
jobs, Signal Dunes R2's A7 note (7): "walkers move between jobs",
because Driftwood's own townsfolk mostly idle.

### 3. Legends worth the name, and a horse worth whistling for

**Lifts:** A4 6 → 7, A8 6 → 7, P1 6 → 7 (after the fix-first list takes
it from 5), P2 6 → 7 (after borrow 2). Also helps the boss fights,
already at 7; not counted.

**Build:** Rebuild the creatures that players meet at the biggest
moments, so that each has one shape and one idea you can describe in a
sentence.

- **The Hollow King.** Now a dark stump under flat, bright green
  antlers. Make him a stag the tree has grown through: a ribcage of
  split bark with nothing inside but light, a long bone-pale face, and
  antlers of weathered wood whose green light leaks from cracks and
  moves. One antler breaks at two thirds of his health and the other at
  one third; each is something to shoot off, and each changes how he
  attacks: first sweeps and charges, then roots from the floor, then a
  slow, blind, furious last stand.
- **Duskmantle and Stormcrest.** Real wings: layered feathers, a wrist
  and an elbow that bend, and a flap, glide and brake you can tell
  apart. No stepped planks.
- **The Amber Hart.** A lean white stag with visible muscle, a short coat
  and antlers of clear amber with light moving inside, in place of the
  fuzzy body.
- **Old Whitemuzzle.** Not a bigger wolf: old, scarred, one ear gone,
  heavy at the shoulder, with a howl that calls the pack and a limp to
  read late in the fight.
- **Meetings.** The first time the hunter meets each of the six bosses,
  the camera gives them 4 to 6 seconds: the face fills half the screen,
  they say one line, the name comes up, and play starts again with the
  boss out of reach. Holding a button skips it; it never plays twice.
- **The lodge horse.** A muscled body, a mane and tail that move, a
  stitched saddle cloth and tack, and three coats to choose from. Four
  gaits: walk, trot, canter and gallop, with ears and neck that answer,
  and a rider who sits up at a walk and drops low at a gallop. Give the
  elk and the ram the same care where the hunter can ride them.
- **Small life.** Owls and songbirds flap, glide, land and fold their
  wings; none is a flat shape.

*How to check:* black cut-outs of all ten legends and six bosses in one
line-up: no two could be mistaken, and none for its ordinary cousin.
Pictures of each from 3 m show no flat glowing part and no stepped
edge. The King's fight, played three times at level 15, shows both
antlers breaking and three different attack patterns. In a side-on clip
of the horse, each of the four gaits can be named with the sound off,
and hooves don't slide on the ground.

**Source:** Driftwood R3 for creatures and bosses (A4 8, W5 8):
"distinct by outline alone", and bosses who are "people, not health
bars". Its `docs/media/combat/entrance-rustjaw-p.jpg` shows the size of
the face at a first meeting;
`docs/media/combat/old-hunger-beached-d.jpg` shows a last phase that
changes the fight. Nalati R2 for the horse (A8 8, joint best, and closer
to this zone than a sea mount): "a readable walk, trot and canter" with
the rider "dropping into a gallop posture" (A8 note; its
`docs/media/clips/gallop-the-wolf-road.mp4`).

### 4. Two at a time, and every shot lands

**Lifts:** M7 6 → 7, A3 6 → 7, A5 6 → 7, G6 6 → 7. With the first-hunt
fix, M6 6 → 7 and W1 6 → 7.

**Build:** Make fights fair first, then make every hit felt. The guns
already have good rhythm; what is missing is the answer from the thing
that was shot.

- **Turns.** At levels 1 to 3 only one foe attacks at a time, later no
  more than two, and a boss's helpers count. The rest circle, growl
  and look for an opening. A camp sends at most four at once, and
  nothing new joins until one of them falls.
- **Warnings.** Every attack starts with a body pose you can name: the
  wolf drops its chest, the boar paws, the treant lifts a root. The
  pose comes before the mark on the ground and lasts at least 0.7 s.
  If the attacker is off screen, an amber claw mark appears at that
  edge of the view at least 0.6 s before the blow, with a growl from
  that side. Today the red arc only comes after the hit.
- **Held breath.** Dodge in the last third of a second before a blow
  and the forest goes quiet for a moment: time slows briefly and the
  next shot counts as a weak-spot hit. It works with every weapon and
  needs no new button.
- **The answer.** Every creature flinches away from the side it was hit
  on. A weak-spot hit freezes the target for a blink (about 0.05 s, and
  0.1 s for a kill) and flashes the wound. Enough weak-spot hits put it
  on its knees for 3 seconds, open to a finishing shot with its own
  sound. The dead fall first, for at least half a second, and only then
  come apart into light, so the hunter sees where the shot landed.
- **What was hit.** Fur, bark, stone and metal each give their own
  puff, chips or sparks, big enough to see past the gun. Muzzle flash
  and smoke clear within a third of a second.
- **The gun's place on screen.** On a phone held upright, the aimed gun
  and hands cover at most a quarter of the screen, sit right of centre
  and never rise above the sights. Now the lever rifle fills the
  middle of the lower half.

*How to check:* let a bot stand in the thickest Greywood pack at level
14, and in the first wolf pack at level 1, for 3 minutes each: the log
never shows more than two attacks (one at level 1) under way together,
and every attack from off screen has its edge mark first. Ten fights
filmed at 60 frames a second, one for each main kind of creature, show
the pose, the flinch, the pause and the fall in order. A player who
dodges on time beats Old Whitemuzzle at least a third faster than one
who only shoots.

**Source:** Driftwood R3 (M7 7, joint best; A3 8 and A5 8, the best):
"at most two foes attack at once", off-screen arrows, "wind-ups read
before the ground marker does", and "hit-stop, white flash, knockback
and the break-and-finish beat sell each blow"; timed play did twice the
damage of mashing. See its `docs/media/clips/anchor-drop.mp4`, and
`docs/media/hud/aiming-the-flintlock-p.jpg` for a gun that leaves the
portrait view open. Cratefall R3 (M7 7, joint best) for one attacker at
level 1, measured, and the edge arc. Its weakness is the reason for the
cap of four: a dozen foes queue up on a hero who stops.

### 5. A quiet screen in the woods, a full one at the desk

**Lifts:** U3 5 → 7, U5 5 → 7, U10 6 → 7, U11 6 → 7.

**Build:** Two layouts with one rule: something appears when it
changes and leaves when it has been read.

- **Phone, walking.** Only the minimap, one quest line, the stick and
  the few buttons that work now. The minimap takes at most a quarter
  of the screen's width in portrait (it takes about two fifths today),
  and the bag, journal and settings sit in one short column. The quest
  line shrinks to its title after 6 s and opens again when the step
  changes or it is tapped.
- **Phone, gun drawn.** At most seven thumb buttons: fire, aim, reload,
  dodge, jump, swap and tonic. Crouch, holster and the four weapon
  slots open by holding one of these. The buttons never move.
- **One voice at a time.** One message line, in one place, for 2.5 s;
  the rest wait their turn, and matching ones merge ("Contract done
  x3"). During a happening its line replaces the quest line. No card
  opens in the middle of the screen during a fight; quest and level
  cards wait until 3 s after the last blow.
- **The Hunters' Horn** becomes an icon with a number. It never opens
  itself. A call that matters, with a place and a clock, gets the one
  message line and a mark on the map; tapping the icon opens the
  hunters' talk, with replies.
- **Desktop.** A proper hotbar with the key printed on every slot: all
  carried weapons with ammo, the dodge, tonic, horn and whistle, with
  cooldowns that sweep. A target frame at the top with name, level,
  danger colour and weak spot. A small row for what is helping or
  hurting the hunter (rested, tonic, charm, bleeding). A list of the
  hunters who answered a call, with their health. A chat window at the
  bottom left with Forest, Hunters and Fight tabs that fades when idle.
  An experience line along the bottom edge. The bag, journal and map
  open as windows beside the action, not as stretched phone sheets.
- **Hints.** Each is shown once per journey, when its action first
  becomes useful, and one at a time. A touch player sees "tap" and
  "hold", never the name of a key.

*How to check:* in all three layouts, take a picture every 2 s through
the first 15 minutes. Between 30 and 70 % of the width and 22 and 75 %
of the height there is nothing but prompts, damage numbers, the
crosshair and the waypoint. No picture has two messages, an opened horn
or a key name on touch. Drawn, the phone never shows more than seven
buttons beside the stick. The desktop picture of a two-hunter fight has
all of these at once, with nothing overlapping: hotbar, target, status
row, hunters, chat, tracker and map.

**Source:** Mossgate R3 for the quiet phone screen, the only zone at 7
on U3: "at rest only the book, tracker, minimap and thumbs", and "an
event can take over the next-step slot" (its
`docs/media/hud/exploring-p.jpg`). Driftwood R3 for the desk (U5 8,
joint best) and the horn (U10 7): "hotbar with key labels and cooldowns,
target frame, XP bar, square map, tracker, party list and chat", and
chat as "one icon with a badge" (its
`docs/media/hud/elite-target-d.jpg`). Driftwood's portrait screen is not
the model: it stacks up at the top left (U3 6). Hints: Brasscap R2's U11
note, once and "when they matter".

## Projected scores

Only the criteria that change. All others keep their review score.

| Id  | Now | After | Why                                       |
|-----|----:|------:|-------------------------------------------|
| G4  |   6 |     7 | Lens stays clear; boughs fade; small guns |
| G6  |   6 |     7 | Impacts by surface; no wash, no smoke wall |
| W1  |   6 |     7 | A first hunt that holds together          |
| W10 |   5 |     6 | Named traps gone, whole network swept     |
| M6  |   6 |     7 | First new gun by minute 7                 |
| M7  |   6 |     7 | Two attackers, edge warnings, timed dodge |
| M8  |   6 |     7 | Banks no longer stall foot or horse       |
| A1  |   6 |     7 | A face, and gear that shows progress      |
| A2  |   6 |     7 | Feet plant, legs stop, a real vault       |
| A3  |   6 |     7 | Two guns rebuilt; hits answered           |
| A4  |   6 |     7 | King, two owls, Hart, Whitemuzzle rebuilt |
| A5  |   6 |     7 | Named tells, flinches, falls, wingbeats   |
| A6  |   5 |     7 | Twelve distinct people, varied crowd      |
| A7  |   6 |     7 | Gestures, jobs, reactions, acted moments  |
| A8  |   6 |     7 | Horse with four gaits; birds that fly     |
| U3  |   5 |     7 | One message line; horn is a badge         |
| U5  |   5 |     7 | Full desktop MMO layout                   |
| U10 |   6 |     7 | Chat on request; safe Sell All            |
| U11 |   6 |     7 | Once each, in the player's own controls   |
| P1  |   5 |     7 | All named stand-ins replaced              |
| P2  |   5 |     7 | People and legends match the forest       |
| P3  |   5 |     6 | 24 stops clean; a huge forest remains     |
| P4  |   5 |     6 | Snags gone, props move; best zone is 6    |
| P5  |   6 |     7 | Every known trap closed, plus the rescue  |

| Category | Sum now | Sum after | Scored | Projected |
|----------|--------:|----------:|-------:|----------:|
| G        |      41 |        43 |      6 |      7.17 |
| W        |      84 |        86 |     12 |      7.17 |
| M        |      83 |        86 |     12 |      7.17 |
| A        |      47 |        56 |      8 |      7.00 |
| U        |      64 |        70 |     10 |      7.00 |
| P        |      33 |        40 |      6 |      6.67 |

Overall: **7.03**.

How sure this is:

- **Polish stays under 7.** It needs two more points, from P3 and P4.
  No zone scores above 6.5 on polish today, so 6.67 would already lead.
  Borrow 1's checks are set at the level of a 7, so they show how close
  it is.
- **Animation and UI have no slack.** Each reaches 7.00 only if every
  row in it does; one miss gives 6.88 or 6.90.
- **U4 and P6 stay `?`** until someone plays on a real iPhone.
- If time runs short, drop from the end of a borrow's list, not a whole
  borrow. Borrows 1 and 2 matter most to the two weakest categories.

## Not this round

- **Day and night (M11, 6).** The sun never moves. Driftwood's
  four-part day is the model, but every hub and golden view would need
  relighting, and M passes 7 without it. First in line next round.
- **Late silver (M5, 7).** Over 2,000 silver by the canopy and little
  to buy.
- **Danger on the board (M2, 7).** A level-2 hunter gets no strong
  warning about a level-14 bounty.
- **Stakes for the Wounded Carter (W6, 7).** This round builds the cart
  and carter; an ambush on the road can follow.
- **Wave events that all play alike (W6, 7).** Vary what is held,
  escorted or interrupted.
- **Forest bands that blur at ground level (G5, 8).** Stillwater,
  Ashridge and the Greywood share the same floor.
- **A loading page worth reading (U2, 7).** No art, map or lore yet.
- **Map pins and realm routes (U7, 7).** Pins don't say what is done,
  and a route across realms means reading each tab.
- **A walked run from level 1 to the ending (P7, 7).** Every full run so
  far used teleports or staged starts.
- **Sound (M10, 8).** Coverage is strong; the sound itself waits for
  Jake's ears.

```json
{"room": "Pine Hollow", "slug": "pine-hollow", "author": "opus",
 "review_sha": "035c546319348579e0e05c5d80d17a75182313fe",
 "fix_first": [
  "Bridge edge, Castor Wood and Amber Shore snags",
  "The first hunt: wolves scatter, flee and heal",
  "Two legends in one fight",
  "Gate-hall camp can have nothing to kill",
  "Prompts that take the wrong press (Caelith, Join, the lodge)",
  "Wave count one ahead of the message",
  "Title keeps the mouse after Settings",
  "Willem talks ahead of the rescue",
  "Sell All sells tonics",
  "Stand-ins: wagon, forge cube, table, crystals, two aimed guns",
  "Green screen wash and the smoke wall"],
 "borrows": [
  {"title": "Ground you can trust, with no bad side",
   "criteria": ["P3", "P4", "P5", "W10", "M8", "G4"],
   "source": "outside bar; Driftwood R3; Cratefall R3"},
  {"title": "Faces you would know, and a hunter who changes",
   "criteria": ["A6", "A7", "A1", "A2", "P2"],
   "source": "Driftwood R3; Signal Dunes R2"},
  {"title": "Legends worth the name, and a horse worth whistling for",
   "criteria": ["A4", "A8", "P1", "P2"],
   "source": "Driftwood R3; Nalati R2"},
  {"title": "Two at a time, and every shot lands",
   "criteria": ["M7", "A3", "A5", "G6", "M6", "W1"],
   "source": "Driftwood R3; Cratefall R3"},
  {"title": "A quiet screen in the woods, a full one at the desk",
   "criteria": ["U3", "U5", "U10", "U11"],
   "source": "Mossgate R3; Driftwood R3; Brasscap R2"}],
 "projected": {"G": 7.17, "W": 7.17, "M": 7.17, "A": 7.0, "U": 7.0,
               "P": 6.67}}
```
