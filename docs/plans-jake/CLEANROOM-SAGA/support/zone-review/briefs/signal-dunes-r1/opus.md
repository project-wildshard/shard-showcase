# Signal Dunes, round-1 brief (opus draft)

> Written by: Claude (opus writer, blind to the other draft)

| Field      | Value                                                 |
|------------|-------------------------------------------------------|
| Room       | Signal Dunes (`signal-dunes`)                         |
| Repo       | `~/projects/game-demos/signal-dunes-clean-room`       |
| Review SHA | `5c253924807a27d7f932311493db604990b2aacf`            |
| Overall    | 5.94 (2 `?`: U4, P6)                                  |
| Categories | G 6.00, W 6.92, M 6.25, A 5.50, U 5.50, P 5.50        |
| Weakest    | A, U and P (5.50 each), then G (6.00) and M (6.25)    |
| Author     | opus                                                  |
| Date       | 2026-12-04                                            |
| Round      | 1 (a redo against the catalogue rebuilt 2026-12-04)   |

The review's verdict: close on content, short on feel. The quest, the
hub, the biomes and the walking mountain are there; the
minute-to-minute is not. Fights throw four to six foes at a hero
before she is taught to fight, the camera hides her behind walls and
monsters, the camel is slower than her feet, pins point through
walls, the phone HUD is busy, there is no loading screen and nobody
else is out on the sand. This brief fixes the broken things first,
then spends its five borrows on fairness, the camera, presence, town
life and the HUD, which is where W and M gain the most and where A, U
and P are lowest.

## 1. Fix first

Everything broken, before any new work. Each item: what is wrong,
where a player meets it, and the check that shows it is fixed.

1. **The start is not safe.** A fresh hero who stands still at the
   Broken Caravan is reached and killed by Skitterers in about 40
   seconds, before any control has been taught. Keep the wreck's
   attackers in the scene, but they hold off (circling the far carts,
   picking at the cargo) until the hero first moves toward them or
   attacks. Check: a fresh save left idle for 60 seconds takes no
   damage.

2. **The Salt Road kills a level-1 hero.** On the road from the wreck
   to Lastwater a pack of four level-3 jackals with a rare Pale Howler
   killed a level-1 hero at about two minutes. Everything within 30 m
   of the road on the way to Lastwater is level 1 or 2, packs are two
   at most, and no rare sits on the road before the hero is level 3.
   Check: a fresh hero who walks the road from the wreck to the
   Lastwater gate and fights back only when hit arrives above half
   health.

3. **A death inside the Singer ride.** A Gilt Finback killed the hero
   inside the ride the main quest makes her take. Nothing hostile may
   attack a hero who is on the Singer or in its mount and dismount
   moments, and no rare spawns within 40 m of the ride's start. Check:
   ten rides through the main-quest step end with no damage taken.

4. **Old Clatter is gone after he kills you.** After the elite kills
   the hero he is missing from the world. On a death he resets to full
   health at his own spot and is there when the hero comes back.
   Check: die to him, rise, walk back; he is there, at full health.

5. **The camel stalls, throws the rider and is slower than walking.**
   On open dunes Patience drops to 0 to 0.5 m/s for 4 to 10 seconds
   at a time (five times on one leg of The Dry Run) and throws the
   rider; her ordinary trot (5.5 m/s) is slower than the hero's run
   (6.4 m/s). Her trot must be faster than the run, her gallop well
   above the sprint, and she must climb any dune face the hero can
   walk up. Check: a scripted ride of The Dry Run's route never drops
   under 3 m/s for more than one second off the pen and never throws
   the rider; measured trot is over 7 m/s.

6. **The race restarts on foot.** After a death during The Dry Run,
   "Go!" plays while the hero stands on foot at the respawn pool. A
   death fails the race with a clear line, and the retry puts the hero
   on Patience at the start line before the countdown. Check: die
   mid-race; the next "Go!" finds the hero mounted at the start.

7. **The Dry Run is offered too early.** Hask offers it with "You
   rode Patience to the Erg and back" before the hero has ever mounted
   her. Offer it only after that first ride, or change the line so it
   is true when first said. Check: on a fresh save Hask's offer never
   claims a ride that has not happened.

8. **Old Nettle's shop hides his talk.** At his stall the shop prompt
   wins over "Talk to Old Nettle", which the main quest needs. When a
   quest step needs a talk, talk wins; otherwise show both choices.
   Check: at the lash step, one press of interact at his stall opens
   his talk.

9. **Pins point through walls.** The gold pin and waypoint draw a
   straight line, so the walk to Old Nettle across the well took four
   tries, and so did the way out of Patience's pen. The waypoint leads
   along a walkable route, bending round the well, counters, walls and
   pen rails. Check: a bot that only steers at the waypoint reaches
   every main-quest talk target in Lastwater, and the Erg road from
   the pen, with no stall over two seconds.

10. **Right-click aim is a hold on desktop.** It should be a toggle.
    On a mouse, one right click raises the bow or rifle to the sights
    and keeps it there with the button released; the next right click
    lowers it. Hold can stay as a setting. Check: click once, release,
    wait three seconds: still aimed; click again: lowered.

11. **"Stop tracking" does nothing on the main quest.** The journal
    offers it and the quest stays tracked. Either make it work (the
    tracker and waypoint go to the next tracked quest, or none) or do
    not show the button on the main quest. Check: every button the
    journal shows does what it says.

12. **Two distance labels print on top of each other** when two quests
    share a target. Show one label with both quest marks. Check: with
    two quests on one NPC, one readable label.

13. **The boss's roar is silent.** Uzur-Tor calls for a roar sound the
    game does not have, so it is silent and warns in the console twice.
    Check: the roar plays at the wake and in the fight, and the
    console has no unknown-sound warning across the whole fight.

14. **The finale is shot from inside the mountain.** The last camera
    of the boss fight ends inside the boss's body. Every scripted shot
    (the wake, the finale, the fall, the epilogue) must sit outside
    all geometry, with the hero and the fallen mountain in frame.
    Check: step the finale frame by frame; no frame is shot from inside
    a mesh.

15. **There is no loading screen.** From opening the page to the title
    the player sees a flat dark-brown page for 4 to 8 seconds. Build a
    loading screen worth looking at, in the zone's own voice: painted
    art of the Sleeper on the skyline over the Salt Road, the title,
    one lore line ("Something under the sand is singing."), a tip in
    player words that changes every four seconds or so, and a progress
    bar through four to six stages named in the world's words
    ("Raising the dunes", "Filling the well", "Waking the caravans").
    A small toy is welcome (sand that streams off a crest under the
    finger). Check: a cold load filmed at 10 fps shows no flat frame
    after the first 0.3 s, and the bar passes at least four named
    stages before the title.

## 2. Five borrows

### Borrow 1: Never more than two blades at once

Lifts M7 5 → 7, W1 6 → 7, U11 6 → 7, M12 6 → 7 (with borrow 2).

**Build.** Make every fight fair by rule, not by luck.

- At most two hostiles attack the hero at once, and only one while she
  is level 1 to 3. The rest of a pack circles at 6 to 10 m, hisses,
  feints and paws the sand, and steps in only when a place opens.
  Bosses count their adds inside the same two.
- Keep the pull small: walking past a camp wakes the two or three
  nearest, not the whole camp. A pack never wakes another pack.
- Off-screen blows warn before they land: an edge arrow on the side
  of an attacker out of frame shows at least 0.6 s before its blow,
  not only the red flash after it.
- Teach before the first fight, once each and in player words, as each
  is first needed: move and look at the wreck, attack and dodge as the
  first Skitterer comes in, lock when two are near, the waterskin the
  first time health drops under half.
- Named elites keep to their ground: Captain Rusk, Old Clatter and the
  rest never join a fight they were not pulled into.
- The Sleeper bites at range: each leg and heart phase has one blow
  that reaches a hero standing off (a thrown boulder, a sweeping
  beam), with a tell of about 1.5 s, so standing far and shooting
  costs health unless she moves.

How to check: a bot that logs which hostiles are in an attack state,
over the first 15 minutes, a Rib Walk pack, the Rusk fight and the
caravan defence, never records more than two at once, or more than
one before level 4. A fresh hero who only attacks back reaches
Lastwater with no death. A bot standing 40 m off Uzur-Tor and shooting
takes damage in every phase. Each first-time hint shows once and
never again on that save.

**Source.** Cratefall R3, the only zone at 7 on fair fights. It
lets one first-band camp foe and at most two outdoor foes attack at
once, bosses aside, and its merge measured never more than one
attacker at level 1; ground rings telegraph attacks and a red edge arc
warns of off-screen hits. Its weakness to avoid: walking through its
camps woke a dozen foes that queued up. Its boss is a true skill check
(a careless bot died five times without moving it off full). Its
first-time tips appeared once each, near the action that needed them.

- Cratefall R3, M7 (best 7): "the game lets one band-1 camp robot and
  at most two outdoor robots attack at once (bosses aside), and this
  merge measured never more than one attacker at level 1".
- Cratefall R3, U11 (best 7): "Each tip (Getting around, Fighting,
  Skills, Night shift, Two weapons, Ranged weapons) appeared once, near
  the action that needed it".
- Media, in `~/projects/game-demos/showcase-zone-clean-room`:
  `docs/media/combat/README.md` (red floor shapes mean leave; each
  attack has its own wind-up pose, the shortest 0.5 s).

### Borrow 2: A camera that never hides the hero

Lifts G4 5 → 6, P3 5 → 6, P4 5 → 6, M12 (shared with borrow 1).

**Build.** The play camera rides a spring arm that never ends up
inside anything.

- When a wall, awning, cart, rock, rib bone or creature comes between
  the camera and the hero, the arm pulls in in front of it at once and
  eases back out over about 0.3 s when the way clears.
- Thin things (lantern strings, bunting, shade sails, palm fronds,
  poles, banner staffs) never push the camera: they fade to about a
  fifth of their opacity while they are in the way.
- In a fight the camera keeps the hero and her locked target both in
  frame. Against big bodies (Old Clatter, the golems, the Wardens, the
  Sleeper's legs) it rises and widens instead of entering the body.
- Every scripted camera (the talk camera, the saddle banner, the
  wake, the finale) tests its spot first and picks another angle if it
  would sit inside geometry or face a bare wall.

How to check: orbit the play camera a full 360° at eight spots (Old
Nettle's stall, the plaza under the sails, a cart at the wreck fight,
the Rock's lip during the whip pull, an Undercroft hall, a golem fight
on the Glass Flats, beside one of the Sleeper's legs, and the
finale); the hero is in every frame and no frame is shot from inside
a mesh. A bot that logs, each frame, whether the camera is inside a
collider records zero over 15 minutes of play and a full boss fight.

**Source.** The outside bar; no zone reaches 7 on composition or
physics, because every rebuilt room puts the camera inside the
scenery in its biggest moments. The catalogue's bar: the play camera
never sits inside a wall, porch or tent; a fight keeps the foe and the
hero in frame; the camera pulls in rather than clipping, as in Breath
of the Wild, and the world holds in a 360° orbit. Closest today is
Mossgate R2 (G4 6), whose open-road angles held through a full night
orbit, yet whose boss fights still framed a canopy or the inside of a
boss.

- Catalogue, G4 and P4 outside bars.
- Mossgate R2, G4: "Framing breaks in the moments that matter: the
  thicket canopy fills 60% of the Mother Brindle fight, the camera
  sits inside Old Hush's skirt".

### Borrow 3: Other riders on the sand, and a word with them

Lifts M1 5 → 7 (with borrow 4), M4 6 → 7, U10 5 → 7, U5 6 → 7 (with
borrow 5).

**Build.** Put other travellers in the desert and give the player a
light way to talk to them.

- Six to ten named travellers (salt-cutters, scavengers, a kite
  hunter, a pilgrim bound for the Sleeper), each with a level and a
  short title under the name, out in the zone: walking the Salt Road,
  riding camels between gates, fighting Skitterers and jackals within
  sight of the player, drinking at Lastwater's well. They never join
  the player's fight or take her loot. One or two ride in during a
  caravan defence; one is seen fleeing a sandstorm front.
- Chat on the phone is an icon with a count badge, never a standing
  window. It opens to a sheet with Zone and System tabs. Travellers
  post about what is happening: a caravan under attack, a storm front
  coming, the Singer breaching, a rare seen near a named place, a
  spire lit, the player's level-up. The player answers with four to
  six quick replies and a wave, and a traveller nearby answers.
- On desktop chat is a small collapsible window in a lower corner
  with the same tabs.
- Amount: a chat line every 45 to 90 seconds of play, at most one per
  happening, and no line repeated within 15 minutes.

How to check: in 15 minutes from a fresh save the player passes at
least three named travellers in the world and the sheet holds at
least eight lines, four of them about something that just happened
within sight or on the HUD. A quick reply gets an answer within five
seconds. On the phone, closed, chat is one icon with a badge.

**Source.** Two rooms make a single-player zone feel inhabited this
way. In one, simulated adventurers chat about what is happening, turn
up at the zone's happening by name and answer quick replies, and
residents and adventurers pass through the square; it fakes presence
without ever touching the player's fight or loot. In the other, named
adventurers with levels cross the yard, bark overhead and react in
chat to what the player lit, and chat is a badge that opens a sheet of
six quick replies with a wave. The weakness both name: lines become
recognisable as authored, so the no-repeat rule matters.

- Cratefall R3, M1 (best 7): "Simulated adventurers chat about what
  is happening, turn up at the supply drop by name (Dace Morrow,
  Hollis Brae) and answer quick replies".
- Mossgate R2, U10 (best 7): "Chat is light: a badge opens a readable
  sheet of six quick replies on number keys, Esc closes and Wave
  posts at once."
- Media, in `~/projects/game-demos/showcase-zone-clean-room`:
  `docs/media/features/adventurers-p.jpg` and `zone-chat-p.jpg` (tabs,
  adventurer lines, quick replies and emotes).

### Borrow 4: Lastwater keeps its hours

Lifts A7 4 → 6, M1 (shared with borrow 3), M3 stays 8 but reads
better.

**Build.** Make the town a place where people work, walk and turn to
talk, not a row of posts.

- Every named NPC in Lastwater gets a work loop at their post: Old
  Nettle plaits a lash at his bench, Brask hammers at the forge, Dalia
  Fenn fills skins at the well, Hask brushes and waters Patience, Per
  copies a rubbing, Tamsin walks the wall and looks out at the
  Sleeper.
- Every two to four minutes each walks a short errand (to the well, a
  stall, the shade sails, the gate) and back. The pin and the minimap
  follow them, and talk works anywhere on the walk; no errand takes
  longer than 40 seconds, so the waypoint never chases a giver across
  town.
- Eight to twelve townsfolk with jobs and paths: water carriers from
  the well to the houses, a boy chasing paper kites, two traders who
  stand and argue with their hands, porters who unload a caravan when
  one comes in.
- The town follows the sky mood: under the night mood the stalls
  close, lanterns are lit and people sit by the well; under the
  sandstorm they shelter under the sails with scarves up.
- Talking: the speaker turns to face the hero within half a second of
  the talk starting, plays at least one gesture per line (a nod, a
  point down the road, a shrug, a hand to the chest) and shifts weight
  between lines. A giver who sends the hero somewhere points that way.
- Reactions: townsfolk step aside when the hero runs at them, and the
  plaza turns to look when a spire's beam goes up or a caravan comes
  home.

How to check: a three-minute watch from the plaza shows at least five
figures walking somewhere with purpose and every named NPC at their
work loop at least once. Every main-quest talk shows the speaker
facing the hero with at least one gesture per line (Imra included).
The plaza at the night mood holds people in different places than at
noon.

**Source.** The outside bar; no zone reaches 7 on NPC animation. The
catalogue's bar is a WoW or GW2 hub: NPCs on routines (open the shop,
walk to the well, sit at night), an idle and a talk loop each, and a
few ambient townsfolk who are not quest givers. Closest today is
Brasscap R2 (A7 6): townsfolk walk, chat in poses and move about town
on routines, and the givers get readable turns and hand gestures in
the talk close-up. Its weakness to avoid: a giver walked off between
visits so the waypoint chased her, hence short errands and a pin that
follows.

- Catalogue, A7 outside bar.
- Brasscap R2, A7: "Townsfolk walk, chat in poses and move about town
  on routines; Larkin and Fitch get readable turns and hand gestures
  once the talk camera pulls in".

### Borrow 5: A HUD that comes and goes

Lifts U3 4 → 6, U5 6 → 7 (with borrow 3); U4 stays `?` but its
measured layout meets the budget.

**Build.** Show only what the moment needs, and keep the middle of
the screen for the game.

- At rest (exploring, no foe awake, health full) the screen shows the
  minimap with the area name, one quest line, the waypoint and the
  thumb controls. Health, water and coin appear in a fight or when
  they change, and fade three seconds after.
- The four menu buttons become one glyph that opens a tray (Pack,
  Journal, Chart, Settings) with level, XP and coin in its header.
- In a fight, at most seven thumb buttons, one large primary, every
  other at least 44 pt. Locked skills are not drawn; no padlocks.
  Things used less than once a minute (the camel whistle, mount, swap
  weapon, wave, chat) live in one quick wheel.
- Each context shows only its own controls: exploring, fighting,
  aiming in first person, on Patience, on the Singer, talking, the
  boss. On a mount the fight cluster goes, except the lash. The right
  thumb's buttons keep their seats in every context; in first person
  fire takes attack's seat.
- One notice lane, high on the screen, one notice at a time for about
  2.5 s, queued. Nothing is drawn between 30 and 70 % of the width
  and 22 and 75 % of the height but prompts, combat numbers, the
  crosshair and the waypoint. Discovery, level and chapter banners
  wait until the fight ends.
- A happening's timer (the caravan, the race) takes over the one chip
  under the minimap instead of pushing the main step out of the
  tracker.
- Desktop: the same rules on the keyed hotbar, which dims at rest; a
  buff row and a target-of-target line in a fight; chat as a small
  collapsible window in a lower corner.

How to check: a portrait shot at rest on the Erg shows no health bar,
one quest line and no more than five HUD pieces. A portrait and a
landscape shot mid-fight show seven thumb buttons or fewer, none under
44 pt and no padlock. A level-up during a fight shows its banner only
after the last foe falls. Laid out at 402x874 and 874x402, no two HUD
pieces overlap.

**Source.** The outside bar; no zone reaches 7 on a quiet HUD. Jake's
own rulings: nothing permanent and busy, one chip under the minimap
that an activity takes over, one toast slot for 2.5 s, HP only in
combat, chat as an icon with a badge, and right-thumb buttons that
never move. Closest today is Cratefall R3 (U3 6, U5 8): exploring,
its portrait HUD is small, HP hides until a fight, context swaps the
action, and its media shows the shape: nothing locked drawn, a notice
lane that shows one thing at a time, rare actions in a quick wheel,
five panels behind one glyph.

- Catalogue, U3 outside bar.
- Cratefall R3, U3: "HP is hidden until a fight brings the target,
  health and break state; context swaps the action (GRAPPLE, mount);
  chat collapses to a badge."
- Media, in `~/projects/game-demos/showcase-zone-clean-room`:
  `docs/media/hud/README.md` ("Level 1: what is locked is not drawn",
  "A busy fight", "The quick wheel", "The menu tray").

## 3. Projected scores

After the fix-first list and the five borrows. Only changed criteria
are listed; every other criterion keeps its review score.

| Id  | Now | After | Why                                        |
|-----|----:|------:|--------------------------------------------|
| G4  |   5 |     6 | Camera never inside walls or bodies (B2)   |
| W1  |   6 |     7 | Safe start, gentle road, taught (F1-2, B1) |
| W10 |   5 |     6 | Pins route round walls; camel fixed (F)    |
| M1  |   5 |     7 | Travellers, chat, town at work (B3, B4)    |
| M4  |   6 |     7 | Chat exists; Stop tracking works (B3, F11) |
| M7  |   5 |     7 | Two-attacker cap, warnings, boss bite (B1) |
| M8  |   6 |     7 | Camel faster than feet, no stalls (F5)     |
| M9  |   6 |     7 | Desktop aim toggles (F10)                  |
| M12 |   6 |     7 | Fair fights and a camera that shows (B1-2) |
| A7  |   4 |     6 | Work loops, errands, talk gestures (B4)    |
| U2  |   0 |     7 | A loading screen with art and stages (F15) |
| U3  |   4 |     6 | Context HUD, one lane, budget (B5)         |
| U5  |   6 |     7 | Chat window, buff row, contexts (B3, B5)   |
| U10 |   5 |     7 | Chat as icon, badge, quick replies (B3)    |
| U11 |   6 |     7 | Controls taught once before the fight (B1) |
| P3  |   5 |     6 | No shot from inside geometry (B2, F14)     |
| P4  |   5 |     6 | Camera collision; camel holds (B2, F5)     |
| P5  |   6 |     7 | The small bugs fixed (F4, F6-8, F11-13)    |

| Category | Now  | After | `?` |
|----------|-----:|------:|----:|
| G        | 6.00 |  6.17 |   0 |
| W        | 6.92 |  7.08 |   0 |
| M        | 6.25 |  6.92 |   0 |
| A        | 5.50 |  5.75 |   0 |
| U        | 5.50 |  6.80 |   1 |
| P        | 5.50 |  6.00 |   1 |
| Overall  | 5.94 |  6.45 |   2 |

Honest notes: A stays the weakest category, because only A7 moves;
the hero's feet, the NPC bodies and the Singer up close need their
own round. P7 stays 5 until someone runs level 1 to the boss without
forged jumps and the end has a "zone complete" card. W9 is held at 6,
though travellers and town life should shorten the quiet town
stretch; recount it on a fresh run. U4 and P6 stay `?` until Jake
plays on the phone.

## 4. Not this round

- A "zone complete" card after the epilogue, and a fresh human run
  from level 1 to the boss (P7; Nalati's end card is the model).
- A day and night clock in place of moods picked per chapter (M11).
- Con colours as a scale and grey or yellow "!" givers by level (M2).
- A character sheet with stat totals and a view of the hero (U8).
- A wave arena or a repeatable contract that changes the fight, and
  wagon health shown in the caravan defence (W6, W11).
- Something to do between the town talks in minutes 6 to 12 (W9).
- Hinted secrets that pull the player off the road (W8).
- Feet that plant on slopes, the rope-to-ledge finish, the cape
  clipping through limbs (A2, A1).
- NPC faces, hands and bodies beyond one parametric figure (A6).
- Thin corners: the Glass Flats, the Marrow Spire base, box houses
  with black-slab windows, the flat Cantor room (G2, P1, P2).
- Ambient occlusion and shadow values; lightning and the Singer
  breach that barely read (G3, G6).
- The Singer up close as a smear with weak steering cues (A8, W12).
- The climb route up Uzur-Tor read from the ground (W5).
- Minimap foe dots with rank, the Chart's blocky fog (U6, U7).
- Auto-equip and materials with no use beyond selling (M5).

```json
{"room": "Signal Dunes", "slug": "signal-dunes", "author": "opus",
 "review_sha": "5c253924807a27d7f932311493db604990b2aacf",
 "fix_first": ["Safe start at the Broken Caravan",
               "Salt Road band gentle to level 2",
               "No attacks during the Singer ride",
               "Old Clatter resets after a death",
               "Camel: no stalls or throws; trot beats running",
               "Race retry starts mounted",
               "Dry Run offered only after the first ride",
               "Talk wins over shop at Old Nettle's",
               "Waypoints route round walls",
               "Desktop right-click aim toggles",
               "Main-quest Stop tracking works or is hidden",
               "One distance label per shared target",
               "Boss roar plays",
               "Finale camera outside the boss",
               "A loading screen"],
 "borrows": [{"title": "Never more than two blades at once",
              "criteria": ["M7", "W1", "U11", "M12"],
              "source": "Cratefall R3"},
             {"title": "A camera that never hides the hero",
              "criteria": ["G4", "P3", "P4", "M12"],
              "source": "outside"},
             {"title": "Other riders on the sand, and a word with them",
              "criteria": ["M1", "M4", "U10", "U5"],
              "source": "Cratefall R3, Mossgate R2"},
             {"title": "Lastwater keeps its hours",
              "criteria": ["A7", "M1"],
              "source": "outside"},
             {"title": "A HUD that comes and goes",
              "criteria": ["U3", "U5", "U4"],
              "source": "outside"}],
 "projected": {"G": 6.17, "W": 7.08, "M": 6.92, "A": 5.75, "U": 6.8,
               "P": 6.0}}
```
