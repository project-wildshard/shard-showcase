# Round-1 brief: Signal Dunes

> Written by: Claude (Opus 5.5, merger). Drafts by Claude (Opus 5.5)
> and Codex (GPT 6.2 sol), each blind.

| Field      | Value                                                 |
|------------|-------------------------------------------------------|
| Room       | Signal Dunes (`signal-dunes`)                         |
| Repo       | `~/projects/game-demos/signal-dunes-clean-room`       |
| Review SHA | `5c253924807a27d7f932311493db604990b2aacf`            |
| Overall    | 5.94 (2 `?`: U4, P6)                                  |
| Categories | G 6.00, W 6.92, M 6.25, A 5.50, U 5.50, P 5.50        |
| Weakest    | A, U and P (5.50 each), then G (6.00) and M (6.25)    |
| Round      | 1 (a redo against the catalogue rebuilt 2026-12-04)   |
| Merged     | 2026-12-05, from `opus.md` and `codex.md`             |

The review's verdict: close on content, short on feel. The ten-chapter
quest, the Lastwater hub, the biomes and the walking mountain are
there; the minute-to-minute is not. Fights throw four to six foes at a
hero before she is taught to fight, the camera hides her behind walls
and monsters, the camel is slower than her feet, pins point through
walls, the phone HUD is busy, there is no loading screen and nobody
else is out on the sand. This brief fixes the broken things first,
then spends its five borrows on fair fights, the camera, other
travellers, a town at work and a quiet HUD.

Keep: the main quest and its walking-mountain ending, the traversal
kit (whip, camel race, dune slide, Singer ride, first-person bow),
Lastwater's warden, shops, board and archivist, and the shop and
journal UI.

## 1. Fix first

Everything broken, before any new work. Each item: what is wrong,
where a player meets it, and the check that shows it is fixed. Confirm
each is still broken before fixing it.

1. **The start is not safe.** A fresh hero who stands still at the
   Broken Caravan is reached and killed by Skitterers in about 40
   seconds, before any control is taught. Keep the wreck's attackers
   in the scene, but they hold off (circling the far carts, picking at
   the cargo) until the hero steps out toward them or attacks. Check:
   a fresh save left idle at the wreck for 90 seconds, then through
   Imra's whole talk, takes no damage and sees no attack wind up.

2. **The Salt Road kills a level-1 hero.** On the road to Lastwater a
   pack of four level-3 jackals with the rare Pale Howler killed a
   level-1 hero at about two minutes. Everything within 30 m of the
   road on the way to Lastwater is level 1 or 2, packs are two at
   most, and the Howler keeps to its own signposted ground off the
   road until the hero is level 3. Check: a fresh hero who walks the
   road from the wreck to the Lastwater gate and fights back only when
   hit arrives above half health.

3. **A death inside the Singer ride.** A Gilt Finback killed the hero
   inside the ride the main quest makes her take. Nothing hostile may
   attack a hero who is hooking, riding or leaving the Singer, and no
   rare spawns within 40 m of the ride's start. Check: ten rides
   through the main-quest step end with no damage taken.

4. **Old Clatter is gone after he kills you.** After the elite kills
   the hero he is missing from the world. On a death he resets to full
   health at his own spot. Check: die to him, rise, walk back, and
   again after Continue; he is there, at full health.

5. **Captain Rusk joins fights he was not pulled into.** He walked
   into a nearby Redwall camp fight. Named elites keep to their own
   ground and are fought only on purpose, across a visible boundary.
   Check: clear the camp next to Rusk from its marked approach; he
   never engages.

6. **The camel stalls, throws the rider and is slower than walking.**
   On open dunes Patience drops to 0 to 0.5 m/s for 4 to 10 seconds
   (five times on one leg of The Dry Run) and throws the rider; her
   trot (5.5 m/s) is slower than the hero's run (6.4 m/s); the pen
   rails make leaving slow; and off a straight road the first short
   thumb turn can swing past the waypoint. Her trot is at least 8 m/s,
   her gallop at least 12 m/s and holds across a 75 m open stretch,
   she climbs any dune face the hero can walk up, and she turns where
   the thumb steers. Check: three scripted rides of the pen-to-Erg leg
   never drop under 3 m/s for more than one second outside the pen,
   never throw the rider, and leave the pen with no jump, reverse or
   dismount; on a timed 75 m road leg the trot beats the run and the
   gallop beats the sprint.

7. **The race restarts on foot.** After a death during The Dry Run,
   "Go!" plays while the hero stands on foot at the respawn pool. A
   death or a time-out fails the race with a clear line, and the retry
   puts the hero on Patience at the start before the countdown. Check:
   die mid-race, and let a second try time out; each next "Go!" finds
   the hero mounted at the start.

8. **The Dry Run is offered too early.** Hask offers it with "You rode
   Patience to the Erg and back" before the hero has ever mounted her.
   Offer it only after that first ride, or make the line true when
   first said. Check: on a fresh save, talk to Hask right after the
   camel unlock; his offer claims no ride that has not happened.

9. **Old Nettle's shop hides his talk, and the board wants a guessed
   facing.** At his stall the shop prompt wins over "Talk to Old
   Nettle", which the main quest needs; the bounty board answers only
   when faced just so. When a quest step needs a talk, talk wins;
   otherwise both choices show. The board answers from its marked
   approach. Check: at the lash step one press of interact opens his
   talk and the shop is still one choice away; the board opens from
   where its marker leads.

10. **Pins point through walls.** The gold pin draws a straight line,
    so the walk from the well to Old Nettle took four tries, and so did
    the way out of Patience's pen. The waypoint leads along a walkable
    route, round the well, counters, walls and pen rails, to the
    customer side of a stall. Check: a bot that only steers at the
    waypoint reaches every main-quest talk target in Lastwater, and
    the Erg road from the pen, with no stall over two seconds.

11. **Right-click aim is a hold on desktop.** On a mouse, one right
    click raises the bow to the sights and keeps it there with the
    button released; the next right click lowers it. Hold can stay as
    a setting. Check: click, release, wait three seconds: still aimed;
    also after closing the Pack with the cursor free; click again, or
    switch to melee: lowered.

12. **Tracking and the Chart disagree with play.** The journal's
    "Stop tracking" on the main quest leaves it tracked; two quests
    that share a target print two distance labels on top of each
    other; the desktop Chart opens clipped at the zone edge. Make Stop
    tracking work (or hide it on the main quest), show one label with
    both quest marks, and centre the Chart with its frame and controls
    inside the screen. Check: stop and resume tracking and the
    journal, tracker and world marker agree; two quests on one NPC
    show one readable label; with the hero at each map edge, the
    desktop Chart fits.

13. **Messages land on top of play.** "Discovered" and "Level"
    banners land over the crosshair mid-fight, toasts stack three deep
    over open panels, a chapter title prints over the tracker, and a
    happening can push the main step out of the tracker. Check: while
    aiming at a kite, force a level-up, a discovery and a chapter
    title, then open the journal; the crosshair stays clear, each
    message shows once in its own place, and the main step stays one
    tap away.

14. **Uzur-Tor's roar is silent and his weak points hide.** The boss
    calls for a roar sound the game does not have, so it is silent and
    warns in the console twice. Close to a leg the rear cores and the
    whip holds up to the crown cannot be read. Check: the roar plays at
    the wake and in the fight with no unknown-sound warning; from
    ground level a player can point out the rear cores and the first
    two whip holds by sight, and climbs to the crown without a skip.

15. **The finale is shot from inside the mountain.** The last camera
    of the boss fight ends inside the boss's body, and the saddle
    banner can fire facing a side wall. Every scripted shot (the talk
    camera, the saddle banner, the wake, the finale, the fall, the
    epilogue) sits outside all geometry, with the hero and the subject
    in frame. Check: finish the boss twice from different crown
    headings and step the finale frame by frame; no frame is shot from
    inside a mesh, and the fall and the hero share the frame.

16. **Imra talks with her back turned.** At the wreck she can deliver
    her talk facing away. Every speaker turns to face the hero before
    the first line and holds a two-shot with her. Check: start Imra's
    talk from either side of the wreck and the required Lastwater
    talks; each speaker faces the hero.

17. **The whip climb does not land.** At Lastwater Rock the hero snaps
    above the lip before her feet land, the cape cuts through her body,
    and a straight 25 m drop off the high edge costs nothing. Show the
    feet touching before control returns, keep the cape clear of the
    limbs, and give the high edge a visible warning and a hard landing
    the hero can recover from. Check: watch three ascents and the
    marked descent in profile; feet land, cape stays outside the body,
    and a drop off the edge plays a hard landing.

18. **There is no loading screen.** From opening the page to the title
    the player sees a flat dark-brown page for 4 to 8 seconds. Build a
    loading screen worth looking at, in the zone's own voice: painted
    art of the Sleeper on the skyline over the Salt Road wreck, the
    title, one lore line about the lost caravan, a tip in player words
    that changes about every four seconds, and a progress bar through
    four to six real loading stages named in the world's words
    ("Raising the dunes", "Filling the well", "Waking the caravans").
    A small toy is welcome (sand that streams off a crest under the
    finger). Check: a cold load filmed at 10 fps in portrait,
    landscape and desktop shows no flat frame after the first 0.3 s,
    and the bar passes at least four named stages before the title.

19. **Nobody has played the whole journey on one save.** Earlier runs
    reached the boss on forged levels, gear or jumps. After the work
    below, from New Game, play all ten chapters with earned levels and
    gear, through the whip climb, the Singer ride, the dune slide and
    all three boss phases, taking one death and one Continue on the
    way, to the epilogue. Check: the run is logged with its times and
    shots, and a second Continue restores the recorded chapter and
    rewards.

## 2. Five borrows

### Borrow 1: Never more than two blades at once, and taught first

Lifts M7 5 → 7, W1 6 → 7, A5 6 → 7, U11 6 → 7, M12 6 → 7 (with
borrow 2).

**Build.** Make every fight fair by rule, and teach it before the
first one.

- At most two hostiles attack the hero at once across every pack in
  reach, and only one while she is level 1 to 3. The rest circle at
  6 to 10 m, hiss, feint and paw the sand, and step in only when a
  place opens. Bosses count their adds inside the same two.
- Keep the pull small: walking past a camp wakes the two or three
  nearest, not the whole camp. A pack never wakes another pack.
- Turn Imra's wreck into a short handoff from shelter to fight: move
  and look in cover, then one Skitterer seen to gather and spring on
  the far side of a wheel rut. Teach once each, in player words, as
  each is first needed: attack, lock and dodge at that first
  Skitterer, the waterskin the first time health drops under half,
  and how to spot a whip-ready lip at the first pull. A seen hint
  stays dismissed after Continue.
- Each foe's attack has a wind-up the eye can read apart from its
  release and recovery: the Skitterer's low gather, the jackal's
  shoulder dip. A ground shape marks the hit. An attacker out of
  frame shows an edge arrow on its side from the start of its
  wind-up, at least 0.6 s before the blow; the first lunge of the
  game gets at least 0.8 s.
- The Sleeper bites at range: in the legs phase and the heart phase
  one blow reaches a hero standing off (a dust sweep from a lit seam,
  the heart beam), with a tell of at least 1.4 s, then a clear window
  to shoot. Standing far and shooting costs health unless she moves.

How to check: a bot that logs which hostiles are in an attack state
over the first 15 minutes, a Rib Walk pack, a Redwall camp and the
caravan defence never records more than two at once, or more than one
before level 4, and logs every wind-up's warning-to-hit time. A fresh
hero who only attacks back reaches Lastwater with no death and sees
First Sight within five minutes of play. A bot standing 40 m off
Uzur-Tor and shooting takes damage in both the legs and heart phases;
one that moves at each tell clears them. Each first-time hint shows
once and never again on that save.

**Source.** Cratefall R3, the only zone at 7 on fair fights. It lets
one first-band camp foe and at most two outdoor foes attack at once,
bosses aside, and its merge measured never more than one attacker at
level 1; ground rings telegraph attacks and a red edge arc warns of
off-screen hits; its Titan plants a fist behind a long tell and opens
a punish window. Its first-time tips appeared once each, near the
action that needed them. Its weakness to avoid: walking through a camp
woke a dozen foes that queued up.

- Cratefall R3, M7 (best 7): "the game lets one band-1 camp robot and
  at most two outdoor robots attack at once (bosses aside), and this
  merge measured never more than one attacker at level 1".
- Cratefall R3, U11 (best 7): "Each tip ... appeared once, near the
  action that needed it".
- Media, in `~/projects/game-demos/showcase-zone-clean-room`:
  `docs/media/combat/README.md`, `docs/media/combat/telegraph-p.jpg`,
  `docs/media/clips/titan-fist.mp4` (tell, strike and punish window in
  one portrait clip).

### Borrow 2: A camera that never hides the hero

Lifts G4 5 → 6, P3 5 → 6, P4 5 → 6, W10 5 → 6 (with fixes 6, 9, 10
and 17), M12 (shared with borrow 1).

**Build.** The play camera rides a spring arm that never ends up
inside anything.

- When a wall, awning, cart, rock, rib bone or creature comes between
  the camera and the hero, the arm pulls in in front of it at once and
  eases back out over about 0.3 s when the way clears.
- Thin things (lantern strings, bunting, shade sails, palm fronds,
  poles, banner staffs) never push the camera: they fade to about a
  fifth of their opacity while they are in the way.
- In a fight the camera keeps the hero and her locked target both in
  frame, through a dodge. Against big bodies (Old Clatter, the golems,
  the Wardens, the Sleeper's legs) it rises and widens instead of
  entering the body.
- On the Singer the forward horizon and the next grip stay in view in
  portrait.
- Where a road runs beside a lethal drop, the edge shows: a rail,
  stones or a marked lip.

How to check: orbit the play camera a full 360° at play height at
eight spots (Old Nettle's stall, the plaza under the sails, a cart at
the wreck fight, the Rock's lip during the whip pull, an Undercroft
hall, a Glassling fight on the Glass Flats, beside one of the
Sleeper's legs, the pen gate); the hero is in every frame and no frame
is shot from inside a mesh. Lock on to a foe beside the cart and dodge;
both stay readable. A bot that logs each frame whether the camera is
inside a collider records zero over 15 minutes of play and a full boss
fight.

**Source.** The outside bar; no zone reaches 7 on composition or
physics, because every rebuilt room puts the camera inside the scenery
in its biggest moments. The catalogue's bar: the play camera never
sits inside a wall, porch or tent; a fight keeps the foe and the hero
in frame; the camera pulls in rather than clipping, as in Breath of the
Wild; the world holds in a 360° orbit; and lethal edges beside a path
are railed or blocked. Closest today is Mossgate R2 (G4 6), whose
open-road angles held through a full night orbit, yet whose boss
fights still framed a canopy or the inside of a boss.

- Catalogue, G4, P4 and W10 outside bars.
- Mossgate R2, G4: "Framing breaks in the moments that matter: the
  thicket canopy fills 60% of the Mother Brindle fight, the camera
  sits inside Old Hush's skirt".

### Borrow 3: Other travellers on the sand, and a word with them

Lifts M1 5 → 7 (with borrow 4), M4 6 → 7, U10 5 → 7, U5 6 → 7 (with
borrow 5).

**Build.** Put other travellers in the desert and give the player a
light way to talk to them.

- Six to eight named travellers, each with a level and a short title
  under the name (salt-cutters, a scavenger, a kite hunter, a pilgrim
  bound for the Sleeper). Three walk set circuits through Lastwater
  that cross the player's route: a cistern runner past the well and
  water stall, a signal scout between the kite range and the gate, a
  drover who looks in on the pen before heading out with a caravan.
  The rest are out in the zone: walking the Salt Road, riding camels
  between gates, fighting Skitterers and jackals within sight. They
  never join the player's fight or take her loot. One or two ride in
  during a caravan defence.
- Chat on the phone is an icon with a count badge, never a standing
  window. It opens to a sheet with Zone and System tabs. Travellers
  post about what is happening: a caravan leaving, under attack or
  lost while the player is elsewhere, a storm front, the Singer
  breaching, a rare seen near a named place, the player's first climb
  or kite shot, her level-up. She answers with six quick replies (a
  greeting, a question about the road, where the caravan went, and
  so on) and a wave; a traveller nearby answers at least three of
  them in kind.
- On desktop chat is a small collapsible window in a lower corner with
  the same tabs and the replies on number keys.
- Amount: a chat line every 45 to 90 seconds of play, at most one per
  happening, and no line repeated within 15 minutes.

How to check: in 15 minutes from a fresh save the player passes at
least three named travellers in the world and the sheet holds at least
eight lines, four of them about something that just happened within
sight or on the HUD. Wait one circuit each at the well, the gate and
the pen and see its traveller pass. A quick reply gets an answer within
five seconds. On the phone, closed, chat is one icon with a badge.

**Source.** Two rooms make a single-player zone feel inhabited this
way. In one, simulated adventurers chat about what is happening, turn
up at the zone's happening by name and answer quick replies, and
residents pass through the square. In the other, three named
adventurers with levels cross the opening route, bark overhead and
react in chat to what the player lit, and chat is a badge that opens a
sheet of six quick replies with a wave. The weakness both name: lines
become recognisable as authored, so the no-repeat rule matters.

- Cratefall R3, M1 (best 7): "Simulated adventurers chat about what is
  happening, turn up at the supply drop by name ... and answer quick
  replies".
- Mossgate R2, U10 (best 7): "Chat is light: a badge opens a readable
  sheet of six quick replies on number keys, Esc closes and Wave posts
  at once."
- Media, in `~/projects/game-demos/showcase-zone-clean-room`:
  `docs/media/features/adventurers-p.jpg` and `zone-chat-p.jpg`.

### Borrow 4: Lastwater keeps its hours

Lifts A7 4 → 6, W9 6 → 7 (with borrow 3), M1 (shared with borrow 3).

**Build.** Make the town a place where people work, walk and turn to
talk, and break the long chain of talks with one thing to do.

- Every named NPC in Lastwater gets a work loop at their post: Old
  Nettle plaits a lash at his bench, Brask hammers at the forge, Dalia
  Fenn fills skins at the well, Hask brushes and waters Patience, Per
  copies a rubbing, Tamsin walks the wall and looks out at the
  Sleeper.
- Every two to four minutes each walks a short errand (to the well, a
  stall, the shade sails, the gate) and back. The pin and the minimap
  follow them and talk works anywhere on the walk; no errand takes
  longer than 40 seconds, so the waypoint never chases a giver across
  town.
- Eight to twelve townsfolk with jobs and paths: water carriers from
  the well to the houses, a child chasing paper kites, two traders who
  argue with their hands, porters who unload a caravan when one comes
  in.
- The town follows the sky mood: under the night mood the stalls
  close, lanterns are lit and people sit by the well; under the
  sandstorm they shelter under the sails with scarves up.
- Talking: the speaker plays at least one gesture per line (a nod, a
  point down the road, a shrug, a hand to the chest) and shifts weight
  between lines. A giver who sends the hero somewhere points that way.
  Townsfolk step aside when she runs at them, and the plaza turns to
  look when a spire's beam goes up or a caravan comes home.
- Between the stalls and the stable, one optional 30 to 45 second
  job: at the kite range the signal scout points out a wind-twisted
  signal pennant; the hero frees it with the lash from the ground and
  the cloth snaps out toward the Erg. A passing traveller or a caravan
  leaving sits on either side of that beat.

How to check: a three-minute watch from the plaza shows at least five
figures walking somewhere with purpose and every named NPC at their
work loop at least once. Every main-quest talk shows the speaker
facing the hero with at least one gesture per line. The plaza under
the night mood holds people in different places than at noon. Timed
over 15 minutes from a fresh save, counting things seen and done (not
popups), new sights come at a median of 20 to 40 seconds and a
player action every one to two minutes through the town stretch, with
no gap over 90 seconds.

**Source.** The outside bar; no zone reaches 7 on NPC animation. The
catalogue's bar is a WoW or GW2 hub: NPCs on routines (open the shop,
walk to the well, sit at night), an idle and a talk loop each, and a
few ambient townsfolk who are not quest givers; "feels alive like an
MMO" starts here. Closest today is Brasscap R2 (A7 6): townsfolk walk,
chat in poses and move about town on routines, and the givers get
readable turns and hand gestures in the talk close-up. Its weakness to
avoid: a giver walked off between visits so the waypoint chased her,
hence short errands and a pin that follows. The pacing bar is
Mossgate R2 (W9 8): 27 and 38 notices in its two 15-minute runs, with
real activities between conversations.

- Catalogue, A7 outside bar; Mossgate R2, W9 (best 8).
- Brasscap R2, A7: "Townsfolk walk, chat in poses and move about town
  on routines; Larkin and Fitch get readable turns and hand gestures
  once the talk camera pulls in".
- Media, in `~/projects/game-demos/brasscap-clean-room`:
  `docs/media/clips/main-street.mp4`, `docs/media/hud/talk-p.jpg`.

### Borrow 5: A HUD that comes and goes

Lifts U3 4 → 6, U5 6 → 7 (with borrow 3); U4 stays `?` but its
measured layout meets the budget.

**Build.** Show only what the moment needs, and keep the middle of the
screen for the game.

- At rest (exploring, no foe awake, health full) the screen shows the
  minimap with the area name, one quest line, the waypoint, the chat
  badge at the edge and the thumb controls. Health, water and coin
  appear in a fight or when they change, and fade three seconds after.
- The four menu buttons become one glyph that opens a tray (Pack,
  Journal, Chart, Settings) with level, XP and coin in its header.
- In a fight, at most seven thumb buttons, one large primary (about
  18% of the safe landscape height or more), every other at least
  44 pt. Locked skills are not drawn; no padlocks. Things used less
  than once a minute (the camel whistle, mount, swap weapon, wave)
  live in one quick wheel.
- Each context shows only its own controls: exploring, fighting,
  aiming in first person, the whip, on Patience, on the Singer,
  talking, the boss. On a mount the fight cluster goes, except the
  lash. The right thumb's buttons keep their seats in every context;
  in first person fire takes attack's seat.
- One notice lane, high on the screen, one notice at a time for about
  2.5 s, queued, and held while a full panel is open. Nothing is drawn
  between 30 and 70% of the width and 22 and 75% of the height but
  prompts, combat numbers, the crosshair and the waypoint. Discovery,
  level and chapter banners wait until the fight ends.
- A happening's timer (the caravan, the race) takes over the one chip
  under the minimap, with the main step one tap away and back on exit.
- Desktop: the same rules on the keyed hotbar, which dims at rest; a
  buff row and a target-of-target line in a fight; notices at the same
  quiet edge.

How to check: a portrait shot at rest on the Erg shows no health bar,
one quest line and no more than five HUD pieces. Portrait and
landscape shots mid-fight show seven thumb buttons or fewer, none under
44 pt and no padlock. A level-up during a fight shows its banner only
after the last foe falls. Laid out at 402 × 874, 874 × 402 and
1440 × 900, no two HUD pieces overlap, and the right-thumb slot centres
match before and after aiming and mounting.

**Source.** The outside bar; no zone reaches 7 on a quiet HUD. Jake's
own rulings: nothing permanent and busy, one chip under the minimap
that an activity takes over, one toast slot for 2.5 s, HP only in
combat, chat as an icon with a badge, and right-thumb buttons that
never move. Closest today is Cratefall R3 (U3 6, U5 8): exploring, its
portrait HUD is small, HP hides until a fight, context swaps the
action, and its media shows nothing locked drawn, one notice at a
time, rare actions in a quick wheel and five panels behind one glyph.

- Catalogue, U3 outside bar.
- Cratefall R3, U3: "HP is hidden until a fight brings the target,
  health and break state; context swaps the action (GRAPPLE, mount);
  chat collapses to a badge."
- Media, in `~/projects/game-demos/showcase-zone-clean-room`:
  `docs/media/hud/README.md`, `level-1-p.jpg`, `busy-fight-p.jpg`,
  `quick-wheel-p.jpg`, `menu-tray-p.jpg`.

## 3. Projected scores

After the fix-first list and the five borrows. Only changed criteria
are listed; every other criterion keeps its review score. The
projections assume every check passes.

| Id  | Now | After | Why                                         |
|-----|----:|------:|---------------------------------------------|
| G4  |   5 |     6 | Camera never inside walls or bodies (B2)    |
| W1  |   6 |     7 | Safe start, gentle road, taught (F1-2, B1)  |
| W9  |   6 |     7 | Travellers, town life, pennant job (B3-4)   |
| W10 |   5 |     6 | Pins route, camel holds, edges show (F, B2) |
| M1  |   5 |     7 | Travellers, chat, town at work (B3-4)       |
| M4  |   6 |     7 | Chat exists; Stop tracking works (B3, F12)  |
| M7  |   5 |     7 | Two-attacker cap, tells, boss bite (B1)     |
| M8  |   6 |     7 | Camel faster than feet, no stalls (F6)      |
| M9  |   6 |     7 | Desktop aim toggles (F11)                   |
| M12 |   6 |     7 | Fair fights, a camera that shows (B1-2)     |
| A2  |   5 |     6 | Feet land on the lip, cape clear (F17)      |
| A5  |   6 |     7 | Wind-up apart from release (B1)             |
| A7  |   4 |     6 | Work loops, errands, facing, gestures (B4)  |
| U2  |   0 |     6 | Loading screen: art, lore, tips, stages     |
| U3  |   4 |     6 | Context HUD, one lane, budget (B5, F13)     |
| U5  |   6 |     7 | Chat window, buff row, quiet edge (B3, B5)  |
| U10 |   5 |     7 | Chat as icon, badge, quick replies (B3)     |
| U11 |   6 |     7 | Controls taught once, as needed (B1)        |
| P3  |   5 |     6 | No shot from inside geometry (B2, F15)      |
| P4  |   5 |     6 | Camera collision; camel holds (B2, F6)      |
| P5  |   6 |     7 | The small bugs fixed (F4, F7-8, F12, F14)   |
| P7  |   5 |     6 | One fresh-save run to the epilogue (F19)    |

| Category | Now  | After | `?` |
|----------|-----:|------:|----:|
| G        | 6.00 |  6.17 |   0 |
| W        | 6.92 |  7.17 |   0 |
| M        | 6.25 |  6.92 |   0 |
| A        | 5.50 |  6.00 |   0 |
| U        | 5.50 |  6.70 |   1 |
| P        | 5.50 |  6.17 |   1 |
| Overall  | 5.94 |  6.52 |   2 |

Honest notes: A stays the weakest category; the NPC bodies, faces and
the Singer up close need their own round. U2 goes to 6, not 7: the
best loading screens carry a small game, which this one only welcomes.
W5 is held at 7 though fix 14 and borrow 1 answer its named weakness;
recount it after a fresh run. P7 stays under 7 until the end has a
"zone complete" card. U4 and P6 stay `?` until Jake plays on the
phone.

## 4. Not this round

- A "zone complete" card after the epilogue (P7).
- A day and night clock in place of moods picked per chapter (M11).
- Con colours as a scale and grey or yellow "!" givers by level (M2).
- A character sheet with stat totals and a view of the hero (U8).
- A wave arena or repeatable contract, wagon health in the caravan
  defence and a taller distress signal (W6, W11).
- Hinted secrets that pull the player off the road (W8).
- NPC faces, hands and bodies beyond one parametric figure (A6).
- Thin corners: the Glass Flats, the Marrow Spire base, box houses
  with black-slab windows, the flat Cantor room (G2, P1, P2).
- Ambient occlusion and shadow values; lightning and the Singer breach
  that barely read (G3, G6).
- The Singer up close as a smear; the camel rider stiff through turns
  (A8).
- Minimap foe dots with rank, the Chart's blocky fog (U6, U7).
- Auto-equip and materials with no use beyond selling (M5).
- Split times and a best time on The Dry Run (M8, W7).

## 5. Where the drafts differed

- **Fifth borrow: town life (opus) over the camel (codex).** Kept
  opus's "Lastwater keeps its hours". Codex's camel borrow (trot 8 m/s,
  gallop 12 m/s, banking, rider weight) mostly repairs a broken
  mechanic both drafts already list as fix-first; its speed numbers
  moved into fix 6, its rider motion and race splits went to "Not this
  round". A7 at 4 is the room's lowest scored criterion after U2, A is
  the weakest category, and the catalogue says M1 starts with A7.
- **Town job beat (codex).** Codex's 30 to 45 s pennant job to break
  the talk chain, aimed at W9 (review gap 7), moved from its traveller
  borrow into borrow 4; the W9 timing check is codex's.
- **Travellers (both).** Opus wanted six to ten roaming travellers,
  codex three on circuits through town. Joined: six to eight, three on
  town circuits. Codex's six quick replies (the Mossgate count) beat
  opus's four to six.
- **Fairness (both).** Opus's two-attacker rule, small pulls and boss
  bite joined to codex's wreck handoff, wind-up reads (A5) and timings;
  first lunge 0.8 s (codex), off-screen warning 0.6 s (opus), boss
  tells at least 1.4 s (codex's figure, which the source measured).
- **Camera (both).** Opus's spring-arm and fade text kept; codex's
  Singer horizon and protected edges added; codex's landmark and
  pennant route cues were dropped as a borrow item, since fix 10
  (routed pins) covers the snags the review names.
- **HUD (both).** Opus's text kept; codex's 18% primary, toast hold
  under a panel, whip context and three layout sizes added.
- **Fix-first only in codex:** Rusk joining fights (5), the board's
  facing (9), the Chart clipping at the edge (12), messages on top of
  play (13), the boss's unreadable cores and holds (14), Imra facing
  away (16), the whip landing and the 25 m drop (17), and the
  whole-journey run (19). All are in the review; all kept. Codex's
  "a loss to Old Clatter grants no kill credit" was dropped: the review
  does not say it.
- **Fix-first only in opus:** a separate Dry Run offer item, the
  overprinting labels and the boss roar were their own items; joined
  with codex's into 8, 12 and 14.
- **Boss at range:** codex put it in fix-first, opus in borrow 1. The
  ranged threat stays in borrow 1 (it is how fights are shaped); the
  readability and the roar are fix 14.
- **Projections:** recomputed, not averaged. Below opus on U2 (6, not
  7); below codex on G4 (6, not 7), W10 (6, not 7) and P4 (6, not 7),
  because nothing here adds a landmark pass or prop physics; A2 and A5
  rise from codex's fixes; A8 is not raised with the camel borrow gone.

```json
{"room": "Signal Dunes", "slug": "signal-dunes", "author": "merged",
 "review_sha": "5c253924807a27d7f932311493db604990b2aacf",
 "fix_first": ["Safe start at the Broken Caravan",
               "Salt Road gentle to level 2; Howler off the road",
               "No attacks during the Singer ride",
               "Old Clatter resets after a death",
               "Captain Rusk never joins a nearby fight",
               "Camel: no stalls or throws, trot 8, gallop 12",
               "Race retry starts mounted",
               "Dry Run offered only after the first ride",
               "Talk wins over shop at Old Nettle's; board approach",
               "Waypoints route round walls",
               "Desktop right-click aim toggles",
               "Stop tracking, one distance label, Chart fits",
               "Banners and toasts off the crosshair and tracker",
               "Boss roar plays; cores and holds read from the ground",
               "Every scripted shot outside geometry",
               "Speakers face the hero",
               "Whip climb lands; high edge warns",
               "A loading screen",
               "One fresh-save run to the epilogue"],
 "borrows": [{"title": "Never more than two blades at once, and taught first",
              "criteria": ["M7", "W1", "A5", "U11", "M12"],
              "source": "Cratefall R3"},
             {"title": "A camera that never hides the hero",
              "criteria": ["G4", "P3", "P4", "W10", "M12"],
              "source": "outside"},
             {"title": "Other travellers on the sand, and a word with them",
              "criteria": ["M1", "M4", "U10", "U5"],
              "source": "Cratefall R3, Mossgate R2"},
             {"title": "Lastwater keeps its hours",
              "criteria": ["A7", "W9", "M1"],
              "source": "outside (closest Brasscap R2; pacing Mossgate R2)"},
             {"title": "A HUD that comes and goes",
              "criteria": ["U3", "U5", "U4"],
              "source": "outside"}],
 "projected": {"G": 6.17, "W": 7.17, "M": 6.92, "A": 6.0, "U": 6.7,
               "P": 6.17}}
```
