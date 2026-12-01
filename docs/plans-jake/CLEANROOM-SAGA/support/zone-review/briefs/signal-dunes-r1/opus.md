# Signal Dunes, round-1 brief (opus draft)

> Written by: Claude (opus writer, blind to the other draft)

| Field      | Value                                              |
|------------|----------------------------------------------------|
| Room       | Signal Dunes (`signal-dunes`)                      |
| Repo       | `~/projects/game-demos/signal-dunes-clean-room`    |
| Review SHA | `5c253924807a27d7f932311493db604990b2aacf`         |
| Overall    | 5.94 (2 `?`: U4, P6)                               |
| Author     | opus                                               |
| Date       | 2026-12-01                                         |

| Category                   | Score | `?` |
|----------------------------|------:|----:|
| G Graphics                 |  6.00 |   0 |
| W Zone, content, world     |  6.92 |   0 |
| M Good and fun MMO         |  6.25 |   0 |
| A Animated and detailed    |  5.50 |   0 |
| U UI and HUD               |  5.50 |   1 |
| P Polished, no slop        |  5.50 |   1 |

**Weakest:** A, U and P (5.50 each), then G (6.00). Every category is
under 7. Content is the room's strength (W2, W3, W4, W12 at 8); what
holds it back is the minute-to-minute: crowded unfair fights, a camera
that hides the hero, a busy HUD, a town where nobody moves, no other
people, and no loading screen. The borrows aim there, and at W and M.

## 1. Fix first

Everything here is broken or missing today. Fix all of it before the
borrows. Each item says what is wrong, where a player meets it, and
the check that shows it is fixed.

1. **There is no loading screen.** From opening the page to the title
   a player stares at a flat dark-brown page for 4 to 8 s cold, 3 to
   4 s warm. Build a real one, in the zone's own art: a painted view
   of the Salt Road at dawn with the Sleeper on the skyline and the
   title lettering; a progress bar split into four named stages in
   the zone's own words (for example "Raising the dunes", "Filling the
   well", "Waking the caravans", "Listening for the Singer"); one line
   of lore at a time from at least 8 (caravan sayings, the Archivist's
   records, Tamsin's count), changing every 5 to 6 s; and one small
   thing to do with a finger or mouse while it loads, such as brushing
   sand off a buried echo tablet to reveal its line. **Check:** on a
   throttled cold load (4x CPU, slow network), the loading art is the
   first frame painted within 0.5 s, no flat-colour frame shows after
   that, all four stages tick in order, and at least 3 different lore
   lines show on a load that lasts 15 s or more.
2. **The spawn and the opening road kill a new player.** Skitterers
   reach the New Game spot and kill an idle level-1 hero in about
   40 s, before any control is taught; then a pack of four level-3
   jackals with a rare Pale Howler on the main road kills her again at
   about 2 minutes. Keep every hostile at least 40 m from the New Game
   spot until the hero has moved, attacked and dodged once; on the
   Salt Road from the wreck to Lastwater's gate, no pack above level 2
   and none bigger than 3; the Pale Howler waits off the road, alone,
   where the player can choose it. **Check:** a hero left idle at New
   Game for 120 s takes no damage; a bot that walks the road from the
   wreck to the gate at level 1 meets no enemy over level 2 and never
   more than 3 at once, in 5 runs out of 5.
3. **An unfair death inside the Singer set piece.** A rare Gilt
   Finback can kill the hero during the mandatory Singer ride step.
   During that step, no foe other than the step's own scripted threat
   may target the hero, and that threat is telegraphed. **Check:** 5
   runs of the Singer step at its intended level end with no death
   from an ordinary or rare foe.
4. **Desktop aim is a hold, not a toggle.** On desktop, right-click
   draws the bow only while held. Make one right-click enter aim and
   the next leave it (hold-to-aim may stay as a setting, off by
   default). Touch keeps its toggle. **Check:** on desktop, a click
   and release of the right button leaves the bow drawn in first
   person for 5 s with the mouse free, and a second click returns to
   third person.
5. **"Stop tracking" on the main quest does nothing.** The journal
   offers it, the quest stays Tracked. Either make it untrack the main
   quest (the tracker then shows the next tracked quest or nothing),
   or don't show the button on the main quest. **Check:** press it;
   the label and the tracker change within one frame, or the button is
   not there.
6. **The Dry Run is offered out of order.** Hask says "You rode
   Patience to the Erg and back" before the hero has ever mounted her.
   Offer the race only after the first ride to the Erg and back, or
   reword the offer to fit a hero who hasn't ridden. **Check:** on a
   fresh save, talk to Hask straight after the camel unlock; the line
   never claims a ride that hasn't happened.
7. **Old Nettle's shop prompt hides his talk prompt,** which the main
   quest needs. When two interactions are in reach, show both as two
   buttons (or keys), with the one the current quest step needs first
   and marked. **Check:** standing at Nettle's stall with the lash step
   active, "Talk to Old Nettle" is on screen and one tap opens the
   talk; the same holds at every stall where talk and shop share a
   spot.
8. **Gold pins point through walls.** The approach to Old Nettle across
   the well took four tries, and so did leaving Patience's pen; the
   board only answers when faced. Route the waypoint and its distance
   along walkable paths (round the well, out through a gate in the
   pen), give the pen a clear opening, and let the board answer from
   any side within reach. **Check:** a bot that only follows the
   waypoint, starting from the plaza, reaches every Lastwater NPC, the
   board and the pen's open sand on the first try, on a path no longer
   than 1.5 times the straight line, never stuck for more than 1 s.
9. **The camel stalls, throws you and is slower than walking.** Its
   trot is 5.5 m/s against a run of 6.4; on open dunes it drops to 0
   to 0.5 m/s for 4 to 10 s (five times on one race leg) and throws
   the rider. Make the trot at least 7 m/s with no stamina cost, keep
   the gallop for stamina, let it climb any slope the hero can walk,
   and throw the rider only from a fall or a hit, never from a stall.
   **Check:** 5 runs of The Dry Run's route at the race's level: speed
   never under 3 m/s for more than 1 s on open sand, zero throws, and
   the race can be won on the second try by an ordinary rider.
10. **The race restarts on foot.** After a death, The Dry Run says
    "Go!" while the hero stands at the respawn pool without the camel.
    A death fails the race; the retry puts the hero on Patience at the
    start line with a fresh countdown. **Check:** die mid-race; the
    next "Go!" finds the hero mounted at the line.
11. **Old Clatter vanishes after killing you.** The elite is gone from
    the world when you come back. It stays, or returns to its lair at
    full health within 60 s. **Check:** die to it, run back; it is
    there.
12. **The boss's roar is silent.** Uzur-Tor asks for a roar sound the
    sound bank doesn't have (two places), so the biggest moment in the
    zone is mute and the console warns. **Check:** no unknown-sound
    warning across a whole boss fight, and the roar plays at the wake
    and at each phase change.
13. **Two waypoint distance labels overprint** when two quests share a
    target. Merge them into one label that carries both. **Check:**
    with two tracked quests on one NPC, one readable label shows.
14. **The finale camera ends inside the boss.** The last shot of the
    Uzur-Tor fight is filmed from inside its body. Place the finale
    camera outside every collider, with the hero and the falling body
    both in frame. **Check:** 3 finale runs, no frame with the camera
    inside the boss, the hero visible in the last 3 s.
15. **Imra talks with her back turned.** In the opening dialogue the
    speaker can face away. Every speaker turns to face the hero within
    0.5 s of the talk opening. **Check:** 10 conversations with 10
    NPCs; every speaker faces the hero within 0.5 s.

## 2. Five borrows, ranked

### Borrow 1: The desert takes turns (fair fights)

Lifts M7 5 → 7, W1 6 → 7 (with fix 2), M12 6 → 7 (with borrow 2).

**Build:** Fights in the dunes should be lost because you misread a
tell, never because a fourth jackal joined.

- **Two at a time.** At most 2 ordinary foes attack the hero at once.
  The rest of a pack holds a ring 6 to 10 m out and acts its part:
  skitterers click and sidestep on the sand, jackals pace and yip,
  raiders shout and draw. When an attacker dies or backs off, the next
  steps in. Elites take one of the two places; a boss's adds wait
  while the boss is attacking.
- **Every hit is told first.** Every attack has a wind-up the player
  can see: at least 0.5 s for an ordinary foe, at least 0.8 s for an
  elite's heavy blow, with a ground shape for anything that hits an
  area.
- **A warning from off screen.** Any foe winding up outside the view
  shows a mark at the screen edge, in the direction it comes from,
  at least 0.4 s before the hit, big enough to read in portrait
  (at least 24 px).
- **Packs fit their band.** In the level 1 to 3 band, packs are 2 or
  3; later bands at most 4, with the 2-at-a-time rule always on. A
  rare stands apart from its pack so the player picks the fight.
- **Elites open gently.** Old Clatter, Captain Rusk and the other
  named elites start with a slow, readable signature move, and a hero
  at the elite's own level who dodges nothing survives at least 4 of
  its hits. Under-levelled heroes may still die: they are soft gates.
- **The boss threatens at range.** In the legs and heart phases,
  Uzur-Tor answers a hero who stands off and shoots: a told attack
  that reaches far ground (a sweep of sand, falling rock) every 8 to
  12 s.

**Check:** a bot log over 10 fights in every band and every named
elite fight records, in any 1 s window, at most 2 foes landing or
starting an attack on the hero; every damage taken follows a wind-up
event at least 0.5 s earlier; every hit from out of view follows an
edge mark; a ranged bot standing off Uzur-Tor in the legs and heart
phases takes damage at least once a minute.

**Source:** the outside bar, as no zone does fair fights well: GW2's
fair fight from Jake's fun-zone plan (at most two attackers, every hit
telegraphed, off-screen warnings; catalogue M7). Closest in practice
is Cratefall (M7 6): "Telegraph rings and cones, off-screen attacker
arrows at the screen edge, a stagger meter with BROKEN and a finisher"
(`cleanroom-cratefall/REVIEW.md`, M7), with a shortest tell of 0.5 s
("Red floor shapes mean leave ... the shortest is 0.5 s",
`showcase-zone-clean-room/docs/media/combat/README.md`, "A telegraph").
Its weakness is the room's own: three or more attackers were normal,
so take the cap, not its pack sizes.

### Borrow 2: A camera that never hides the hero

Lifts G4 5 → 7, P3 5 → 6, P4 5 → 6.

**Build:** Today the follow camera ends up inside walls, awnings, carts,
golems and the boss, with half the frame a wall at Old Nettle's and the
finale shot from inside Uzur-Tor.

- **A spring arm with collision.** The camera pulls in toward the hero
  rather than ever entering a solid (walls, awnings, stalls, carts,
  rock, golems, the boss), and eases back out over about 0.3 s once
  clear, with no pops.
- **Things in the way fade.** Any prop, awning, wall or creature
  between the camera and the hero fades to about a third within 0.15 s
  and back when clear; when the arm is shorter than about 1.2 m, the
  hero goes half transparent rather than filling the screen.
- **Fight framing.** With a foe locked, the camera lifts and widens a
  little so the hero, the target and both attackers stay in frame;
  against something huge (a golem, Old Clatter, a leg of Uzur-Tor) it
  frames the hero against the body, never inside it.
- **Placed shots are checked.** Every scripted camera (the wake, the
  saddle banner, the whip pull, the finale) is placed outside
  colliders and faces the thing it shows.

**Check:** at 6 tight places (Old Nettle's stall, the wreck's carts,
the Rock pull, an Undercroft hall, a Glass Flats golem fight, the
boss's legs), an 8-bearing orbit and a 60 s fight each: a per-frame
probe finds the camera's near plane inside no collider, and the hero
is at least partly visible in at least 95 % of frames.

**Source:** the outside bar for P4: the PS5-feel plan's first order, a
camera spring arm that never ends up inside rock, with Breath of the
Wild's camera that pulls in rather than clipping (catalogue P4). No
zone does this well; Cratefall (G4 7) frames its designed shots but
shares the fault ("The follow camera crams itself into geometry",
`cleanroom-cratefall/REVIEW.md`, G4). Sky Reach (P3 7) shows the bar for
the orbit half: "Free-camera orbits of Kitewick (four sides) and the
Crown (four headings) hold up" (`cleanroom-sky-reach/REVIEW.md`, P3).

### Borrow 3: A HUD that rests, and a first fight that is taught

Lifts U3 4 → 6, U11 6 → 7.

**Build:** The phone HUD is permanent and busy: HP, currency, water,
four menu buttons, a multi-line tracker and ten action buttons (one a
padlock), with banners over the crosshair mid-fight and toasts three
deep.

- **At rest** (no foe within 25 m, full health): the minimap, one quest
  line (next step and distance), the stick, the primary and at most 3
  context buttons. Nothing else.
- **Health and water** show when they change or a fight starts, and
  fade 4 s after the last foe leaves. Currency shows in the shop and
  pack, and for 2.5 s when it changes.
- **One menu button** opens pack, journal, chart and settings (the four
  small buttons go); the minimap still opens the chart.
- **The fight cluster:** at most 7 thumb buttons, each at least 44 pt,
  one large primary; a locked skill is not shown until it unlocks (no
  padlocks). Riding shows only riding controls; aiming shows only
  aiming controls. Buttons never move between states.
- **One toast slot** at the top edge, 2.5 s per toast, queued, never
  stacked. Nothing but prompts, combat numbers, the crosshair and the
  waypoint draws in the middle of the screen (30 to 70 % of the width,
  22 to 75 % of the height). Discovery, level and chapter banners wait
  until no foe is engaged.
- **Taught the first time.** Before the first fight, one line per verb,
  shown once, in context and matched to the device: move, attack,
  dodge, heal ("Left thumb walks.", "Tap the blade to strike.", "Swipe
  to dodge the red."). The whip step says how to spot a usable lip.

**Check:** a portrait screenshot at rest in the Erg shows no more than
6 HUD elements; a fight screenshot shows no more than 7 thumb buttons,
each at least 44 pt, and no padlock; a 15 min logged run records no
toast or banner drawn in the middle box and never two toasts at once;
each teaching line shows exactly once per save, before the first hit
is taken.

**Source:** the outside bar, as no zone does U3 well: Jake's HUD
rulings ("nothing permanent and busy", one chip, one toast slot for
2.5 s, HP only in combat, right-thumb buttons that never move;
catalogue U3), with the action budget and the clear middle from the
rubric's U3 to U5 anchors. Closest today, Driftwood (engine): "Exploring
shows a minimap, one quest chip and a coin count; VITALS appears only
in combat" (`wildshard-driftwood/REVIEW.md`, U3). The teaching lines are
Brasscap's shape (U11 7): "Hints come once, in context, and match the
device" (`cleanroom-brasscap/REVIEW.md`, U11).

### Borrow 4: Other riders on the Salt Road, and a quiet chat

Lifts M1 5 → 7, M4 6 → 7, U10 5 → 7, U5 6 → 7.

**Build:** Lastwater has caravans and barks, but no other adventurers
and no chat at all.

- **8 named adventurers,** each with a name, a title under it ("Sand
  Surfer", "Lash of the Red Gate") and a level inside the band where
  they roam. They travel the roads and ride camels, fight in camps of
  their band, rest at the Well-Pool, gather at Caravan Under Attack and
  the sandstorm hunt, and watch from a dune when the Singer breaches.
  They never join the player's fight or take the player's loot.
- **Zone chat** as an icon with a badge in a corner. The badge counts
  only lines that name the player or call an event, never every line.
  The panel has three tabs (zone, trade, system). Adventurers post
  about 1 to 2 lines a minute in town and fewer in the open sand, more
  during a happening, and react to what is going on: a caravan under
  attack, a level-up ("grats"), a Singer breach sighted, the storm
  front, the mountain waking. At least 60 different lines, none
  repeated in a session.
- **Quick replies and emotes,** 4 to 6 of them ("o/", "Thanks!", "On my
  way", "Nice ride"), since the player can't type; a nearby adventurer
  answers some of them.
- **On desktop,** the chat is a docked window with the same tabs, plus
  a buff row by the health orb, so the desktop HUD reads as a full MMO
  one.

**Check:** in the first 10 minutes of a fresh save, at least 3
different adventurers are seen on the road or in Lastwater, and at
least 2 at the first Caravan Under Attack; a quick reply posts and an
adventurer answers within 10 s; over 15 min the badge never counts a
line that didn't name the player or an event; no chat line prints on
the play view outside the panel on phone.

**Source:** Cratefall (M1 8, M4 7, U10 7): "named simulated adventurers
with levels and titles who fight beside you and gather at the drop,
zone/trade/group chat", and "Chat is an icon with a badge that opens to
tabs and one-tap replies and emotes" (`cleanroom-cratefall/REVIEW.md`,
M1, U10). Its media shows the shape: "Other adventurers fight, travel
and chat in the open world as ambient life; they never join the
player's party or touch their fights or loot", and quick replies "'o/',
Thanks!, On my way, Nice one" (`showcase-zone-clean-room/docs/media/
features/README.md`, "Simulated adventurers", "Zone chat"). Take less
of it: its chat ran at seven lines a minute and the badge sat at "9+",
both docked in its review.

### Borrow 5: Lastwater at work

Lifts A7 4 → 6 (with fix 15), and supports M1 (above).

**Build:** Today the townsfolk stand at their posts in a job pose, and
most talks are a static pair behind the text box.

- **A work loop for every named NPC** in Lastwater, 2 or 3 states on a
  30 to 90 s cycle, each tied to their stall: Dalia Fenn draws water at
  the Well-Pool and carries it to her counter; Old Nettle braids a lash
  and tests it with a crack; Brask works the forge and quenches a
  blade; Hask brushes and feeds the camels in the pen; Per rubs a
  tablet and files it; the board clerk pins a new poster; Tamsin walks
  the wall and looks out toward the Sleeper.
- **6 to 10 unnamed townsfolk on short routes:** a water carrier, a
  merchant setting out goods, children chasing paper kites, a caravan
  hand leading a camel to the pen, someone asleep in the shade at noon.
- **Talk and react.** In a conversation the speaker plays a talk loop
  (head and hand gestures, not a frozen pose), nods on a yes, and
  points toward the next objective when giving a step. When the hero
  passes within 4 m, a working NPC glances up; when a camel sprints
  through the plaza, people step aside.

**Check:** watching the plaza for 2 minutes shows at least 8 figures
moving with purpose and every named NPC changing state at least once;
in 10 conversations the speaker is never frozen for more than 3 s; a
"go to" line's point gesture aims within 30° of the waypoint.

**Source:** the outside bar, as no zone does NPC animation well: a WoW
or GW2 hub with "NPCs on routines (open the shop, walk to the well, sit
at night), an idle and a talk loop each, and a few ambient townsfolk"
(catalogue A7). Closest today is Cratefall (A7 6): "Idles, a talk pose
with small mouth and head motion, porters walking routes through the
street, an adventurer resting on a bench" (`cleanroom-cratefall/
REVIEW.md`, A7), seen in a 9 s clip, "A town full of people: townsfolk
at their work, smiths, adventurers passing"
(`showcase-zone-clean-room/docs/media/clips/README.md`, "Town life in
Brasswick").

## 3. Projected scores

After the fix-first list and the five borrows. Criteria not listed
keep their review score.

| Id  | Now | After | Why                                          |
|-----|----:|------:|----------------------------------------------|
| G4  |   5 |     7 | Borrow 2: no camera in walls; finale fixed   |
| W1  |   6 |     7 | Fix 2, borrows 1 and 3: safe, taught opening |
| W10 |   5 |     6 | Fixes 7, 8, 9: routed pins, pen, camel       |
| M1  |   5 |     7 | Borrows 4 and 5: adventurers, chat, a town   |
| M4  |   6 |     7 | Borrow 4 (chat), fix 5 (tracking)            |
| M7  |   5 |     7 | Borrow 1: two at a time, tells, edge marks   |
| M8  |   6 |     7 | Fix 9: camel faster than a run, no stalls    |
| M9  |   6 |     7 | Fix 4: desktop aim toggles                   |
| M12 |   6 |     7 | Fairer fights and a camera that shows you    |
| A7  |   4 |     6 | Borrow 5 and fix 15                          |
| U2  |   0 |     6 | Fix 1: a detailed loading screen with a toy  |
| U3  |   4 |     6 | Borrow 3                                     |
| U5  |   6 |     7 | Borrow 4: chat window, buff row on desktop   |
| U10 |   5 |     7 | Borrow 4: chat as icon, badge, replies       |
| U11 |   6 |     7 | Borrow 3: verbs taught once, by device       |
| P3  |   5 |     6 | Borrow 2: orbits and fights hold             |
| P4  |   5 |     6 | Borrow 2 and fix 9: no camera clip, no throw |
| P5  |   6 |     7 | Fixes 4 to 13: the six known bugs gone       |

| Category                   |  Now | After |
|----------------------------|-----:|------:|
| G Graphics                 | 6.00 |  6.33 |
| W Zone, content, world     | 6.92 |  7.08 |
| M Good and fun MMO         | 6.25 |  6.92 |
| A Animated and detailed    | 5.50 |  5.75 |
| U UI and HUD (U4 `?`)      | 5.50 |  6.70 |
| P Polished (P6 `?`)        | 5.50 |  6.00 |
| **Overall**                | 5.94 |  6.46 |

A stays the weakest category: a work loop lifts NPC motion, but the
models and the hero's feet are untouched this round (below).

## 4. Not this round

- Character sheet with a model view and stat totals with sources (U8 5).
- Con colours as a five-hue scale and grey or yellow "!" givers by
  level (M2 6).
- A day and night clock instead of a mood per chapter (M11 6, G3 6).
- A "zone complete" card after the epilogue, and a fresh human run
  from level 1 to the boss with no forged state (P7 5).
- A short fight, toy or find in the minute 6 to 12 town stretch (W9 6).
- Thin corners: empty Glass Flats, boxy Wormgrave spire base, box
  houses with black-slab windows, the Cantor's flat mural (G2, P1, P2).
- Hero feet on slopes, the cape clipping through limbs (A2 5, A1 6).
- Rares that are the base body with a tint (A4 6); one parametric NPC
  body with barely-there faces (A6 5).
- Lightning and Glassfall that barely read; the Singer a dark smear up
  close (G6 6, A8 6).
- Caravan smoke visible from inside Lastwater and wagon health in the
  defence (W11 7, W6 6).
- No arena or wave mode (W6 6).
- Phone touch feel and frame rate: wait on Jake's iPhone (U4, P6).

```json
{"room": "Signal Dunes", "slug": "signal-dunes", "author": "opus",
 "review_sha": "5c253924807a27d7f932311493db604990b2aacf",
 "fix_first": ["Detailed loading screen", "Safe spawn and opening road",
               "No foe deaths in the Singer step",
               "Desktop aim toggles", "Main-quest Stop tracking",
               "Dry Run offer order", "Nettle talk and shop prompts",
               "Waypoints route round walls; pen exit",
               "Camel faster than a run, no stalls or throws",
               "Race retry mounted at the line",
               "Old Clatter returns after a death",
               "Boss roar plays", "One merged waypoint label",
               "Finale camera outside the boss",
               "Speakers face the hero"],
 "borrows": [{"title": "The desert takes turns (fair fights)",
              "criteria": ["M7", "W1", "M12"], "source": "outside"},
             {"title": "A camera that never hides the hero",
              "criteria": ["G4", "P3", "P4"], "source": "outside"},
             {"title": "A HUD that rests, a first fight that is taught",
              "criteria": ["U3", "U11"], "source": "outside"},
             {"title": "Other riders on the Salt Road, a quiet chat",
              "criteria": ["M1", "M4", "U10", "U5"],
              "source": "Cratefall"},
             {"title": "Lastwater at work",
              "criteria": ["A7", "M1"], "source": "outside"}],
 "projected": {"G": 6.33, "W": 7.08, "M": 6.92, "A": 5.75, "U": 6.70,
               "P": 6.00}}
```
