# Round-2 brief: Pine Hollow

> Written by: Claude (Opus 5.6, merger). Drafts by Claude (Opus 5.6)
> and Codex (GPT 6.2 sol), each blind.

| Field    | Value                                      |
|----------|--------------------------------------------|
| Room     | Pine Hollow (`pine-hollow`)                |
| Round    | 2, refreshed; replaces the current brief   |
| Author   | merged                                     |
| Date     | 2026-12-22                                 |
| Reviewed | `035c546319348579e0e05c5d80d17a75182313fe` |

| Category               | Now  | After this brief |
|------------------------|-----:|-----------------:|
| P  Polished, no slop   | 5.50 |             6.50 |
| A  Animated, detailed  | 5.88 |             7.00 |
| U  UI and HUD          | 6.40 |             7.00 |
| G  Graphics            | 6.83 |             7.17 |
| M  Good and fun MMO    | 6.92 |             7.17 |
| W  Zone and content    | 7.00 |             7.17 |
| **Overall**            | 6.42 |         **7.00** |

Weakest first: polish, animation, UI. The content is there: five level
bands, three stacked realms, a full story, and happenings that can be
lost. What holds the zone back is finish, close-up models, crowded
fights and a noisy screen, so this brief adds almost no new content.

**Keep:** the fog, the light shafts and the forest mood; the look of a
real forest; one low morning sun with mist and soft rain; the three
realms, each known at a glance; the happenings; the lodge as a hub;
first person when a gun is drawn; the music by place.

**Limits for every borrow.** The phone comes first. No hub draws more
than 330 calls at phone quality (the lodge was last noted at 677, the
Market Hall at 354), and phone-quality memory stays at or under the
546 MB measured at the review. Nothing new outshines the sun outdoors.

**Changed since the review.** Only two later commits touch the game;
the rest are media, trailers and docs.

- `7fe9870` and `c819ab9` rescue a hunter who is buried, wedged or
  caged, add Unstuck to Settings (it works while riding too), and check
  every landing: saves, respawns, doors, rides and dismounts. Being
  stuck for good is covered, so no fix is spent on it. Keep it.
- They don't change the bridge edge or the banks, and the rescue leaves
  a hunter alone who is only pushing at a wall. Those snags stay below.
- No later commit names any other gap in the list below.

## Fix first

Everything here was broken or misleading at the review. Confirm each is
still broken, then fix it before any borrow.

1. **The bridge edge and the banks.** Walking south over the river
   bridge, the hunter slips off the deck, lands in the river and sticks
   against the stone support. In Castor Wood and on the Amber Shore,
   several headings barely move the hunter until a sideways jump.
   *Check:* 20 crossings each way, ten of them hugging the edge, with
   no fall. From the water beside the support, a hunter who holds
   forward toward either bank is out within 10 s. In both woods, eight
   headings from ten spots each never give less than half a metre of
   travel in 2 s, unless a wall or cliff is plainly in the way.
2. **The route line leaves the road.** The first waypoint draws across
   rough ground where the road bends before the lodge, and a later
   route leads into the river. The line should follow ground the hunter
   can walk. *Check:* follow only the line from the start to the lodge,
   and to every step of the first three main quests: no swim, no bank
   that needs a jump, and the line never flips between two places.
3. **The first hunt.** The first four wolves scatter along the shore,
   run when hurt, heal and start again, so the first new gun takes about
   ten minutes. Hold the hunt in two open, dry clearings beside the
   signed trail, with the root clue at the end of it. A hurt wolf may
   back off once, to the edge of its clearing, then turns and fights; it
   doesn't heal while the hunter is after it. *Check:* five fresh games,
   played without skipping: all four wolves are down within 3 minutes
   of the first shot, and the Marshal's Six is in hand by minute 8.
4. **Two legends at once.** The Amber Hart wandered into the fight with
   Old Greybark. While one legend fights, every other keeps at least
   60 m away and won't join. *Check:* start each of the ten legend
   fights and let it run 3 minutes: never two legend bars.
5. **The gate-hall camp can be empty.** "Clear the crawlers" counts
   inside 20 m, but nothing appears within 26 m of the hunter, so
   standing in the middle leaves nothing to kill. *Check:* once from
   the centre and once from the doorway, the first crawler comes within
   10 s, all five can be killed without leaving the hall, and the fifth
   kill opens the next step.
6. **Prompts that take the wrong press.** The archive bench takes the
   press meant for Caelith and opens crafting. A happening's Join took a
   hand-in on Maren's porch, and the crowded lodge offers the wrong
   person. A waiting quest talk wins, then whoever the hunter faces,
   then benches, then Join; the others stay within reach. *Check:* walk
   up to every quest giver from four sides while a happening calls; the
   first press opens the right talk every time.
7. **A hunter who won't move under attack.** Once, at level 15, the
   hunter stood still for some seconds while being hit. *Check:* in ten
   fights at level 15, the log shows no more than half a second between
   a stagger ending and the stick moving the hunter again.
8. **The wave count disagrees with itself.** At the Reed Turn and the
   sawmill the tracker says "Wave 2 of 2" while the message says "Wave 1
   of 2". *Check:* both show the same number through every wave of every
   wave event, and the tracker clears on a win and on a timeout.
9. **The title and panels hold the mouse.** On desktop, closing Settings
   on the title keeps the pointer captured, so New Journey can't be
   clicked until Esc. In play, the first right-click after closing a
   panel can be lost. *Check:* open and close Settings three times, then
   start with one click; after each panel, the first right-click aims.
10. **Willem is ahead of the story.** He talks about his mending leg
    before anyone has asked the hunter to find him. *Check:* visit his
    camp before, during and after the rescue: three different talks, in
    order.
11. **Sell All sells the tonics.** It should take only trophies and
    scrap, and say what it will leave. *Check:* sell all with a pelt, a
    tonic, a herb and a charm in the bag: only the pelt goes, and Buy
    Back shows it.
12. **Stand-ins on the main path.** Replace each with a finished thing:
    - the Wounded Carter's wagon, now a red box with a lantern on a
      stick: a cart with wheels, a load, a horse and the carter;
    - the plain red cube in the Great Forge: a forge part with a job;
    - the thane's table, a flat glowing slab: worked stone;
    - Glimmerdeep's crystals: inner cracks, broken faces, dull bases,
      and rubble where they meet the rock;
    - the aimed views of Holt's Lever Rifle (a brass and red block) and
      the Thunderbore (a black block): real receivers, sights and hands.

    *Check:* pictures of each from 2 m, from three sides, show no plain
    or untextured face. Aim, fire and reload both guns on phone and
    desktop: the target and the next shot's sights stay clear.
13. **Effects that hide the fight.** The Hollow King's attack turns the
    whole screen flat green, and the smoke marking a happening becomes a
    flat grey wall at its foot. Keep the King's warning to the roots and
    ground he threatens. Keep the smoke tall and readable from 100 m,
    and thin it to nothing within 25 m of the hunter. *Check:* one
    unbroken 10-second portrait clip in each place; the nearest foe is
    visible in every frame.

## Five borrows

Ranked by how much each lifts polish, animation and UI, then by what it
adds to the world and the fights.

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
  log or boulder wherever a path runs beside a drop that hurts. Give the
  river a way out on both banks at least every 25 m, marked by a shelf
  of flat stones. The horse passes everywhere the road does, and has
  room to turn at the paddock gate.
- **Lens.** The camera pulls in before it reaches a trunk, bank or wall,
  and eases back out. Leaves and boughs within about 1.5 m of the lens
  fade out completely: no speckled fronds, no pale slabs. In a tight
  place the camera rises over the hunter's shoulder and never goes into
  the rock.
- **Finish.** Choose 24 stops across the three realms, among them the
  bridge foot, the lodge, the sawmill, the Market Hall, the Great Forge,
  a deep gallery, the lift landing, Silverbough Plaza and the crown's
  rim. At each, turn all the way round, look up, and look back the way
  you came, and repair what shows: smeared bark on fallen logs,
  stretched banks, the bare market roof and outer stalls, the undersides
  of the bridge, the lift landing and the crown's far limbs. At every
  stop something lit or framed draws the eye to the next way on: a stall
  lamp, a deck lantern, a break in the trunks. No gallery is just black;
  from any point in the mines a lamp, glowing fungus, wet glint or shaft
  of light is in view within 15 m.
- **Things that move.** Lanterns swing and can be shot out, hides and
  pans on lines sway when brushed, and crates, buckets and stacked logs
  tip and roll. The lodge, the sawmill, Tanner's Camp, the Market Hall
  and Silverbough Plaza each have at least ten such things.

*How to check:* a walking bot covers at least 3 km on foot and 2 km on
horseback, on paths and just off them, and prints every place where 2 s
of pushing gives less than half a metre: the list is empty. Across that
walk the lens is never inside anything solid, and no near object covers
more than a quarter of a portrait screen for longer than half a second.
The 24 stops give 192 pictures, eight headings each, and someone who
didn't build them marks none as stretched, bare or black.

**Source:** The outside bar for W10 and P4, since no zone passes 6 on
either: Breath of the Wild (things you hit move, nothing you walk on
snags, the camera pulls in rather than clipping) and Wind Waker's
landmark always in view. For finish and framing, Driftwood R3, joint
best on P3 (7) and alone at 7 on G4: "a full turn in Port Barnacle has
no bad side", "backs and undersides seen from the zipline and the water
are real", and masts and rails that "lead the eye" (its
`docs/media/zone/port-barnacle-quay-d.jpg`). For loose props, Cratefall
R3's P4 note: "debris flies and settles", crates that move under
pushing. Don't copy Driftwood's paths or its camera in boss fights: its
W10 is 5, and its P4 note has the camera inside wrecks and bodies.

### 2. Faces you would know, and a hunter who changes

**Lifts:** A6 5 → 7, A7 6 → 7, A1 6 → 7, A2 6 → 7. With borrow 5,
P2 5 → 6.

**Build:** Remake the people who carry the story so each is known by
outline alone, then let the camera get close enough to matter.

- **Twelve people, the lodge first:** Maren, Aldo and Bess, whom every
  new player meets; then Willem and three more of the forest's own
  people, the thane and Halvra below, and Ilenne, Caelith and Lisse
  above. Each has their own build and posture, their own head, hair or
  hat, one large shape nobody else has, and the tool of their trade in
  hand. Maren could wear a warden's long coat with a horn at the hip;
  Bess, a ledger and a heavy key ring. Real skin, cloth and hair, no
  cruder than the boar or the lodge beside them.
- **Everyone else** draws on at least six bodies and eight heads across
  the three peoples, and no two matching figures stand within 15 m of
  each other.
- **The talk camera.** Today the speaker is about a fifth of a portrait
  screen tall, behind the hunter's back. Bring the lens in so the
  speaker, from the waist up, fills at least two fifths of the screen's
  height, with no post or shoulder across the face. People blink, move
  their mouths, look at the hunter, and use at least four hand gestures
  and three expressions that suit the line.
- **Two acted moments** of 5 to 10 seconds, skippable: Maren takes the
  root sample, turns it over and looks back up at the hunter; Willem is
  helped to his feet.
- **Work you can watch.** Six jobs with a beginning and an end: carry a
  log to the stack, split it, scrape a hide, sweep the porch, groom the
  horse, sit down to eat. When a fight comes within 25 m, workers drop
  the job and step clear, hunters draw, and afterwards someone says
  something about it.
- **The hunter.** A proper face, hands and boots. What the hunter has
  done shows: two worn charms hang from the belt or cloak, and the cloak
  is remade at levels 5, 10 and 15 (patched wool, a fur collar, a mantle
  pinned with amber). Feet plant on slopes, the legs stop when the body
  stops, turning on the spot takes a step, and low walls get a vault of
  their own, not the climb.

*How to check:* put the twelve side by side as black cut-outs, then as
faces with no names: a fresh viewer tells all twelve apart both times.
With nameplates hidden, each lodge person shows their job within 30 s.
In a 60-second clip of the yard, at least three jobs run from start to
finish. A hunter pushed against a bank for 3 s isn't running on the
spot. Pictures of the hunter at levels 1, 5, 10 and 15 can be put in
order without being told. The lodge ends at or under 330 draw calls.

**Source:** Driftwood R3, best of all zones on A6 (9) and joint best on
A1 (8), A2 (7) and A7 (7): "a cast you would know from a shadow", faces
that "hold up in close shots", story talk that "is acted", and charms
and weapons that "show on his body". Its `docs/media/hud/talking-p.jpg`
has the speaker over a third of a portrait screen tall; here Maren is
about a fifth (`docs/media/hud/talking-p.jpg`). See also its
`docs/media/features/story-the-crown-d.jpg`. For jobs, Signal Dunes R2's
A7 note (7), "walkers move between jobs", because Driftwood's own open
world "is mostly idles".

### 3. Two at a time, and every shot lands

**Lifts:** M7 6 → 7, A3 6 → 7, A5 6 → 7. With the fix-first list,
G6 6 → 7, M6 6 → 7 and W1 6 → 7.

**Build:** Make fights fair first, then make every hit felt. The guns
already have good rhythm; what is missing is the answer from the thing
that was shot.

- **Turns.** At levels 1 to 3 only one foe attacks at a time, later no
  more than two, and a boss's helpers count. The rest circle, growl and
  look for an opening. A camp sends at most four at once, and nothing
  new joins until one of them falls.
- **Warnings.** Every attack starts with a body pose you can name: the
  wolf drops its chest and shifts its weight, the boar paws, the treant
  lifts a root. The pose comes before the mark on the ground and lasts
  at least 0.7 s. If the attacker is off screen, an amber claw mark
  appears at that edge of the view at least 0.6 s before the blow, with
  a growl from that side.
- **Held breath.** Dodge in the last third of a second before a blow and
  the forest goes quiet for a moment: time slows briefly and the next
  shot counts as a weak-spot hit. It works with every weapon and needs
  no new button. Every dodge gets a sound of its own when it starts;
  today it has none.
- **The answer.** Every creature flinches away from the side it was hit
  on. A weak-spot hit freezes the target for a blink (about 0.05 s, and
  0.1 s for a kill) while the hunter's aim stays free. Enough weak-spot
  hits put it on its knees for 3 seconds, open to a finishing shot with
  its own sound. The dead fall first, for at least half a second, and
  only then come apart into light, so the hunter sees where the shot
  landed.
- **What was hit.** Hide, bark, stone and metal each give their own
  puff, chips or sparks, big enough to see past the gun. Muzzle flash
  and smoke clear within a third of a second.
- **The gun's place on screen.** On a phone held upright, the aimed gun
  and hands cover at most a quarter of the screen, sit right of centre
  and never rise above the sights. Now the lever rifle fills the middle
  of the lower half. The Lodge Rifle, the lever rifle and the
  Thunderbore each kick, reload and settle in their own way.

*How to check:* let a bot stand in the thickest Greywood pack at level
14, and in the first wolf pack at level 1, for 3 minutes each: the log
never shows more than two attacks (one at level 1) under way together,
and every attack from off screen has its edge mark first. Ten fights
filmed at 60 frames a second, one for each main kind of creature, show
the pose, the flinch, the pause and the fall in order. A viewer who sees
only the first half second of the wolf's, boar's and treant's wind-ups
names each attack. A player who dodges on time beats Old Whitemuzzle at
least a third faster than one who only shoots.

**Source:** Driftwood R3 (M7 7, joint best; A3 8 and A5 8, the best):
"at most two foes attack at once", off-screen arrows, "wind-ups read
before the ground marker does", and "hit-stop, white flash, knockback
and the break-and-finish beat sell each blow"; timed play did twice the
damage of mashing. See its `docs/media/clips/sword-fight.mp4`, and
`docs/media/hud/aiming-the-flintlock-p.jpg` for a gun that leaves the
portrait view open. Its W1 (8) and M6 (8) set the pace of the first
hunt: a first quest turned in inside five minutes. Cratefall R3 (M7 7,
joint best) for one attacker at level 1, measured, and the edge arc.

### 4. A quiet screen in the woods, a full one at the desk

**Lifts:** U3 5 → 7, U5 5 → 7, U10 6 → 7, U11 6 → 7.

**Build:** Two layouts with one rule: something appears when it changes
and leaves when it has been read.

- **Phone, walking.** Only the minimap, one quest line, the stick and
  the few buttons that work now. The minimap takes at most a quarter of
  the screen's width in portrait (it takes about two fifths today), and
  the bag, journal and settings sit in one short column. The quest line
  shrinks to its title after 6 s and opens again when the step changes
  or it is tapped.
- **Phone, gun drawn.** At most seven thumb buttons: one large fire
  button, then aim, reload, dodge, jump, swap and tonic, each at least
  44 points wide. Crouch, holster and the four weapon slots open by
  holding one of these. In each orientation the buttons never move.
- **One voice at a time.** One message line, in one place, for 2.5 s;
  the rest wait their turn, and matching ones merge ("Contract done
  x3"). During a happening its line replaces the quest line, and gives
  it back at the end. No card opens in the middle of the screen during a
  fight; quest and level cards wait until 3 s after the last blow.
- **The Hunters' Horn** becomes an icon with a number. It never opens
  itself. A call that matters, with a place and a clock, gets the one
  message line and a mark on the map; tapping the icon opens the
  hunters' talk, with its replies and marked leads.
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
  becomes useful, one at a time, and goes when the player has done it.
  A touch player sees "tap" and "hold", never the name of a key, on the
  loading screen too. Help keeps them all.

*How to check:* in phone portrait, phone landscape and desktop, take a
picture every 2 s through the first 15 minutes. Between 30 and 70 % of
the width and 22 and 75 % of the height there is nothing but prompts,
damage numbers, the crosshair and the waypoint. No picture has two
messages, an opened horn or a key name on touch. Drawn, the phone never
shows more than seven buttons beside the stick. After Continue, no hint
comes back. The desktop picture of a fight with two answering hunters
has all of these at once, with nothing overlapping: hotbar, target,
status row, hunters, chat, tracker and map.

**Source:** Mossgate R3 for the quiet phone screen, the only zone at 7
on U3: "at rest only the book, tracker, minimap and thumbs", and "an
event can take over the next-step slot" (its
`docs/media/hud/exploring-p.jpg`). Driftwood R3 for the desk (U5 8,
joint best) and the horn (U10 7): "hotbar with key labels and cooldowns,
target frame, XP bar, square map, tracker, party list and chat", and
chat as "one icon with a badge" (its
`docs/media/hud/elite-target-d.jpg`). Driftwood's portrait screen is not
the model: it stacks up at the top left (U3 6). Hints: Driftwood's U11
note, "once at the moment of use".

### 5. Legends worth the name, and a horse worth whistling for

**Lifts:** A4 6 → 7, A8 6 → 7. With the fix-first list, P1 5 → 7. With
borrow 2, P2 5 → 6.

**Build:** Rebuild the creatures that players meet at the biggest
moments, so that each has one shape and one idea you can describe in a
sentence.

- **The Hollow King.** Now a dark stump under flat, bright green
  antlers. Make him a stag the tree has grown through: a ribcage of
  layered, living bark, a long bone-pale face, and branching antlers of
  weathered wood with light that moves inside the cracks and never
  outshines the sky. One antler breaks at two thirds of his health and
  the other at one third. His charge, stomp and root sweep each start
  with a different pose, before any mark on the ground, and each leaves
  him open for at least a second. The first meeting holds on his face
  for 4 to 6 seconds; holding a button skips it, and it never plays
  twice.
- **Duskmantle and Stormcrest.** Real wings: layered feathers, a wrist
  and an elbow that bend, and a flap, a bank and a dive you can tell
  apart. No stepped planks.
- **The Amber Hart.** A lean stag with a clear chest and legs, a short
  coat and antlers of clear amber, in place of the fuzzy body.
- **Old Whitemuzzle.** Not a bigger wolf: old, scarred, one ear gone,
  heavy at the shoulder, with a howl that calls the pack and a limp to
  read late in the fight.
- **The lodge horse.** A shaped shoulder and neck, a bay winter coat, a
  mane and tail that move, and worn leather tack that holds up at
  mounting distance. A planted walk, a clear trot and a long gallop,
  each with its own footfalls, and a rider who sits up at a walk and
  drops low at a gallop. It comes to open ground beside the road on a
  whistle.
- **Small life.** The owl by the lodge and the songbirds perch, flap,
  glide and fold their wings; none is a flat shape.

*How to check:* black cut-outs of all ten legends and six bosses in one
line-up: no two could be mistaken, and none for its ordinary cousin.
Pictures of the five rebuilt creatures from 3 m show no flat glowing
part and no stepped edge. The King's fight, played three times at level
15, shows both antlers breaking, and a viewer names each of his three
attacks from the pose alone. In a side-on clip of the horse, each gait
can be named with the sound off, and hooves don't slide. Whistled from
20 m on the road, the horse can be mounted within 8 s.

**Source:** Driftwood R3 for creatures (A4 8, joint best): "distinct by
outline alone", with one idea each: a shell and a bell, a wreck on the
back and a lamp on the brow. Its
`docs/media/combat/entrance-rustjaw-p.jpg` shows how large the face is
at a first meeting, with a hold to skip. Nalati R2 for the horse (A8 8,
joint best, and closer to this zone than a sea mount): "a readable walk,
trot and canter" with the rider "dropping into a gallop posture" and a
whistle answered from 30 m in about 4 s (its
`docs/media/clips/gallop-the-wolf-road.mp4` and `whistle.mp4`). Its
manes are flat cards up close; don't copy that.

## Projected scores

Only the criteria that change. All others keep their review score.

| Id  | Now | After | Why                                        |
|-----|----:|------:|--------------------------------------------|
| G4  |   6 |     7 | Lens stays clear; boughs fade; lit ways on |
| G6  |   6 |     7 | Impacts by surface; no wash, no smoke wall |
| W1  |   6 |     7 | A first hunt that holds; a line that leads |
| W10 |   5 |     6 | Named traps gone, whole network swept      |
| M6  |   6 |     7 | First new gun by minute 8                  |
| M7  |   6 |     7 | Two attackers, edge warnings, timed dodge  |
| M8  |   6 |     7 | Banks no longer stall foot or horse        |
| A1  |   6 |     7 | A face, and gear that shows progress       |
| A2  |   6 |     7 | Feet plant, legs stop, a real vault        |
| A3  |   6 |     7 | Two guns rebuilt; every hit answered       |
| A4  |   6 |     7 | King, two owls, Hart, Whitemuzzle rebuilt  |
| A5  |   6 |     7 | Named tells, flinches, falls, wingbeats    |
| A6  |   5 |     7 | Twelve distinct people, a varied crowd     |
| A7  |   6 |     7 | Gestures, jobs, reactions, acted moments   |
| A8  |   6 |     7 | A horse with three gaits; birds that fly   |
| U3  |   5 |     7 | One message line; the horn is a badge      |
| U5  |   5 |     7 | A full desktop MMO layout                  |
| U10 |   6 |     7 | Chat on request; a safe Sell All           |
| U11 |   6 |     7 | Once each, in the player's own controls    |
| P1  |   5 |     7 | All named stand-ins and planks replaced    |
| P2  |   5 |     6 | People and legends match; the crowd lags   |
| P3  |   5 |     6 | 24 stops clean; a huge forest remains      |
| P4  |   5 |     6 | Snags gone, props move; best zone is 6     |
| P5  |   6 |     7 | Every known trap closed, plus the rescue   |

| Category | Sum now | Sum after | Scored | Projected |
|----------|--------:|----------:|-------:|----------:|
| G        |      41 |        43 |      6 |      7.17 |
| W        |      84 |        86 |     12 |      7.17 |
| M        |      83 |        86 |     12 |      7.17 |
| A        |      47 |        56 |      8 |      7.00 |
| U        |      64 |        70 |     10 |      7.00 |
| P        |      33 |        39 |      6 |      6.50 |

Overall: **7.00**.

How sure this is:

- **Polish stays under 7.** No zone scores above 6.5 on it today, so
  6.50 would be level with the best. P2, P3 and P4 are each held at 6:
  the forest is large, and no zone is above 6 on P4.
- **Nothing has slack.** Animation and UI reach 7.00 only if every row
  in them does, and one missed point anywhere takes the overall under
  7.00.
- **U4 and P6 stay `?`** until someone plays on a real iPhone. A crash
  there would sink P5: another room fell to 4 on it today, with memory
  suspected. That is why the limits come before the borrows.
- If time runs short, drop from the end of a borrow's list, not a whole
  borrow. Borrows 1 and 2 matter most to the two weakest categories.

## Not this round

- **Day and night (M11, 6).** The room's own look keeps one low morning
  sun; Jake kept it so on 3 December. M passes 7 without it.
- **Late silver (M5, 7).** Over 2,000 silver by the canopy and little to
  buy.
- **Danger on the board (M2, 7).** A level-2 hunter gets no strong
  warning about a level-14 bounty.
- **Stakes for the Wounded Carter (W6, 7).** This round builds the cart
  and carter; an ambush on the road can follow.
- **Wave events that all play alike (W6, 7).** Vary what is held,
  escorted or interrupted.
- **Forest bands that blur at ground level (G5, 8).** Stillwater,
  Ashridge and the Greywood share the same floor.
- **Names for the bag's controls (U8, 7).** Some have no accessible
  label.
- **A loading page worth reading (U2, 7).** No map or lore yet.
- **Map pins and realm routes (U7, 7).** Pins don't say what is done,
  and a route across realms means reading each tab.
- **A walked run from level 1 to the ending (P7, 7).** Every full run so
  far used teleports or staged starts.
- **Sound (M10, 8).** Coverage is strong; how it sounds waits for a
  listener.

## Where the drafts differed

**Fixes**

- **Both had:** the bridge and banks, the gate-hall camp, the prompts,
  the wave count, the title pointer, Willem, Sell All, the stand-ins,
  and legends that stack. Joined; the stricter check was kept.
- **The first hunt:** a fix for Opus, part of a borrow for Codex. Kept
  as a fix, with Codex's two clearings on the signed trail and its
  8-minute mark (Opus had 7; the review's was about ten).
- **The route line** (Codex, inside its bridge fix): kept as its own
  fix. The review has it crossing rough ground and leading into the
  river, and Driftwood shows what a bad waypoint costs.
- **A hunter who won't move under attack** (Codex, inside its pileups
  fix): kept as its own fix. The review saw it once at level 15.
- **Lost first right-click** (Codex): kept, joined to the title fix.
- **Green wash and smoke wall:** a fix for Opus, inside a borrow for
  Codex. Kept as a fix.
- **Camera through solids, attack pileups, input hints** (Codex): moved
  into borrows 1, 3 and 4, which build the whole answer.
- **The dodge sound** (Codex): moved into borrow 3. The review says the
  sound exists and waits for its cue.
- **Labels for bag controls** (Codex): true, but U8 is already 7. Not
  this round.
- Nothing was dropped for lack of support in the review.

**Borrows**

- **Ground:** Opus built it on walking, camera and loose props from the
  outside bar; Codex on finish from Driftwood. Joined: Opus's feet, lens
  and props, and Codex's named views, undersides and lit ways on.
  Codex's finish pass alone couldn't have lifted P4 or W10.
- **People:** both. Opus's twelve people and jobs, with Codex's order
  (the lodge three first) and its root hand-in. Opus's third acted
  moment is cut.
- **Fights:** both. Opus's rules, with Codex's free aim during the pause
  and its test of naming the attack from the pose.
- **Screen:** both, nearly the same. Codex added the 44-point size and
  the check after Continue.
- **Legends and horse:** Opus joined them; Codex had the horse alone and
  the legends in its fight borrow. Kept joined, so the models are one
  job. Codex's three gaits replace Opus's four; three horse coats, elk
  and ram work and entrances for all six bosses are cut, since W5 and
  W7 are already 7.

**Scores:** Codex put P2, P3 and P4 at 7, W10 at 7 and A3 at 8. No zone
passes 6 on P4 or W10, and the only 8 on A3 is a heavy melee swing, so
these are lower here. Opus had P2 at 7; with a crowd still sharing six
bodies, 6 is safer.

**Day and night:** Opus put it first in line for next round. The room
decided against it, so that note is gone.

```json
{"room": "Pine Hollow", "slug": "pine-hollow", "author": "merged",
 "review_sha": "035c546319348579e0e05c5d80d17a75182313fe",
 "fix_first": [
  "The bridge edge and the banks",
  "The route line leaves the road",
  "The first hunt: wolves scatter, flee and heal",
  "Two legends at once",
  "The gate-hall camp can be empty",
  "Prompts that take the wrong press",
  "A hunter who won't move under attack",
  "The wave count disagrees with itself",
  "The title and panels hold the mouse",
  "Willem is ahead of the story",
  "Sell All sells the tonics",
  "Stand-ins: wagon, forge cube, table, crystals, two aimed guns",
  "Effects that hide the fight: green wash, smoke wall"],
 "borrows": [
  {"title": "Ground you can trust, with no bad side",
   "criteria": ["P3", "P4", "P5", "W10", "M8", "G4"],
   "source": "outside bar; Driftwood R3; Cratefall R3"},
  {"title": "Faces you would know, and a hunter who changes",
   "criteria": ["A6", "A7", "A1", "A2", "P2"],
   "source": "Driftwood R3; Signal Dunes R2"},
  {"title": "Two at a time, and every shot lands",
   "criteria": ["M7", "A3", "A5", "G6", "M6", "W1"],
   "source": "Driftwood R3; Cratefall R3"},
  {"title": "A quiet screen in the woods, a full one at the desk",
   "criteria": ["U3", "U5", "U10", "U11"],
   "source": "Mossgate R3; Driftwood R3"},
  {"title": "Legends worth the name, and a horse worth whistling for",
   "criteria": ["A4", "A8", "P1", "P2"],
   "source": "Driftwood R3; Nalati R2"}],
 "projected": {"G": 7.17, "W": 7.17, "M": 7.17, "A": 7.0, "U": 7.0,
               "P": 6.5}}
```
