# Round-1 brief: Signal Dunes

> Written by: Claude (Opus 5.5, merger). Drafts by Claude (Opus 5.5)
> and Codex (GPT 6.2 sol), each blind.

| Field      | Value                                              |
|------------|----------------------------------------------------|
| Room       | Signal Dunes (`signal-dunes`)                      |
| Repo       | `~/projects/game-demos/signal-dunes-clean-room`    |
| Review SHA | `5c253924807a27d7f932311493db604990b2aacf`         |
| Overall    | 5.94 (2 `?`: U4, P6)                               |
| Author     | merged (from `opus.md` and `codex.md`)             |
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
under 7. Content is the room's strength (W2, W3, W4, W12 and M3 at 8);
what holds it back is the minute-to-minute: crowded, unfair fights
before any control is taught, a camera that hides the hero, a camel
slower than a run, pins that point through walls, a busy phone HUD, a
town where nobody works, no other people, and no loading screen. The
fix-first list clears the breakages; the five borrows aim at fair
fights, the camera, the HUD, other people and a town at work.

## 1. Fix first

Everything here is broken or missing today. Fix all of it before the
borrows. Each item says what is wrong, where a player meets it, and the
check that shows it is fixed.

1. **There is no loading screen.** From opening the page to the title
   a player stares at a flat dark-brown page for 4 to 8 s cold, 3 to
   4 s warm. Build a real one in the zone's own art: a finished caravan
   chart in blue and ochre with the wreck, the Well-Pool and the
   Sleeper picked out, and the title lettering; a progress bar in three
   or four named stages in the zone's own words (for example "Raising
   the dunes", "Filling the well", "Waking the caravans") that advance
   with real readiness, never on a timer; one line of lore at a time
   from at least 8 (caravan sayings, the Archivist's records, the
   Warden's count), changing every 5 to 6 s; and one small thing to do
   with a finger or mouse while it loads, such as brushing sand off a
   buried echo tablet to read its line. Move to the title as soon as it
   is ready; add no wait. **Check:** on a throttled cold load (4x CPU,
   slow network) the loading art is the first frame painted, within
   0.5 s, and no flat-colour frame shows after it; the stages tick in
   order; a load of 15 s or more shows at least 3 different lore lines;
   a warm load reaches the title with no added delay; all of it fits in
   portrait, landscape and on desktop.
2. **The spawn kills a new player.** Skitterers reach the New Game spot
   and kill an idle level-1 hero in about 40 s, before any control is
   taught. Keep every hostile at least 40 m from the New Game spot, the
   wreck and the first walk to Imra until the hero has moved, attacked
   and dodged once, and let nothing pursue into that space. **Check:** a
   hero left idle at New Game for 120 s takes no damage; walking to
   Imra and taking the first fight, the hero takes no damage before
   leaving the safe approach.
3. **The opening road kills her again.** A pack of four level-3 jackals
   with a rare Pale Howler on the Salt Road killed a level-1 hero at
   about 2 minutes. On the road from the wreck to Lastwater's gate, no
   pack above level 2 and none bigger than 3; move the larger pack and
   the Pale Howler off the road beyond pursuit distance, alone, where
   the player can choose them, and keep both reachable. **Check:** a
   bot walking the road from the wreck to the gate at level 1 meets no
   enemy over level 2 and never more than 3 at once, in 5 runs out of 5,
   and no off-road pack follows it onto the road.
4. **An unfair death inside the Singer set piece.** A rare Gilt Finback
   can kill the hero during the mandatory Singer ride step. While that
   step is active, keep finbacks and every other foe out of its hook,
   climb and landing lane; only the step's own scripted threat may
   target the hero, and it is told before it lands. **Check:** 5 runs
   of the Singer step at its intended level end with no damage to an
   attached rider from an ordinary or rare foe and no hit during the
   scripted landing.
5. **Named fights happen by accident and vanish after a loss.** Old
   Clatter is gone from the world after he kills you, and Captain Rusk
   joins a nearby Redwall fight before the player seeks him out. A loss
   resets Old Clatter to his lair at full health within 60 s, with no
   kill credit. Give Rusk a visible boundary and a deliberate entry cue
   so he is never pulled by a neighbouring pack. **Check:** die to Old
   Clatter, respawn, run back: he is there, and killing him gives
   credit once; clear the pack next to Rusk without pulling him, then
   cross his marked approach and start his fight on purpose.
6. **Uzur-Tor is safe at range, and its climb is hard to read.** A bot
   broke all four leg cores and both heart cores standing off and
   shooting, taking no damage; the rear cores and the first whip hold
   are lost against the body. In the legs and heart phases, a told
   attack (a sweep of sand, falling rock) reaches any spot from which a
   core can be hit, every 8 to 12 s, and a moving player can dodge it.
   Expose the rear cores from outside the leg's sweep, and give the
   first crown hold a distinct cloth streamer seen from the ground.
   **Check:** a ranged bot standing still in each ground phase takes
   damage at least once a minute; in one ordinary attempt a moving
   player breaks all six cores and finds the first hold from the ground
   without any teleport.
7. **Patience stalls, throws you, is slower than walking and can't get
   out of her pen.** The trot is 5.5 m/s against a run of 6.4; on open
   dunes the camel drops to 0 to 0.5 m/s for 4 to 10 s (five times on
   one race leg) and throws the rider; the pen exit took four tries.
   Make the trot about 7.5 m/s on level ground with no stamina cost,
   keep the gallop for stamina, let the camel climb any slope the hero
   can walk, and throw the rider only from a fall or a hit, never from
   a stall. Open the pen's east exit to at least two camel widths with
   a smooth lip, keep a slow turn through the gate, and make the first
   steer after a camera turn follow the heading the player sees.
   **Check:** ride out of the pen and back on the first try; 5 runs of
   The Dry Run's route with forward held on open sand: speed never
   under 1 m/s for more than 0.5 s nor under 3 m/s for more than 1 s,
   zero throws; recheck the race's times against the working camel so
   an ordinary rider wins by the second try.
8. **The Dry Run is offered out of order and restarts on foot.** Hask
   says "You rode Patience to the Erg and back" before the hero has
   mounted her; after a death the race says "Go!" while the hero stands
   at the respawn pool without the camel. Before the first ride to the
   Erg and back, Hask offers the trip as a ride still to take. A death
   ends the attempt once and clears its timer and gates; the countdown
   waits until the player chooses to start again, mounted on Patience
   at the start line, with the time from zero. **Check:** on a fresh
   save, talk to Hask straight after the camel unlock and again after
   the first Erg return: no line claims a ride that hasn't happened;
   die mid-race and idle 10 s at the pool: no countdown runs, and the
   next start finds the hero mounted at the line.
9. **Gold pins point through walls.** The waypoint to Old Nettle points
   across the well into her stall, and the approach took four tries;
   the bounty board answers only when faced. Route the waypoint and its
   distance along walkable ground (round the well, out through the
   pen's gate), mark each opening it leads to so it can be seen from
   the approach, and let the board answer from any side within reach.
   **Check:** a bot that only follows the waypoint, starting from the
   plaza, reaches every Lastwater NPC, the board and the pen's open
   sand on the first try, on a path no longer than 1.5 times the
   straight line, never stuck for more than 1 s.
10. **Prompts hide each other, and speakers turn their backs.** At Old
    Nettle's stall the shop prompt hides "Talk to Old Nettle", which
    the main quest needs; Imra can talk with her back to the hero. Put
    each stall's interaction on the public side of its counter; when
    two interactions are in reach, show both as two buttons (or keys),
    the one the current step needs first and marked. Every speaker
    turns to face the hero within 0.5 s of a talk opening. **Check:**
    from both sides of the well, walk to Nettle, take the main step with
    one tap, then open her shop; the same holds at every stall where
    talk and shop share a spot; 10 conversations with 10 NPCs, Imra
    from two sides among them: every speaker faces the hero within
    0.5 s.
11. **Desktop aim is a hold, not a toggle.** Right-click draws the bow
    only while held. One click and release enters first-person aim and
    the next leaves it; touch keeps its two-tap toggle. **Check:** on
    desktop, click and release: the bow stays drawn in first person for
    5 s with the mouse free and a shot fires; click again: back to third
    person; swap to melee while aimed: third person returns and a later
    draw works; repeat the two-tap sequence on touch.
12. **Tracking and labels misbehave.** "Stop tracking" on the main
    quest leaves it Tracked; two waypoint distance labels overprint when
    two quests share a target; the desktop Chart opens clipped at the
    zone edge. Stop tracking clears the tracked state and its pin while
    keeping progress, and Track restores it from the journal. Merge
    labels on one target into one distance, the tracked objective
    first. Let the desktop Chart reach all four zone edges by pan, or by
    Centre and zoom. **Check:** Stop tracking, then Track again, on the
    same main step: the label and the tracker change within one frame
    each time; two tracked quests on one NPC show one readable label;
    on desktop every edge of the zone can be brought into view.
13. **The boss's roar is silent.** Uzur-Tor calls a roar the sound bank
    doesn't have, at two beats, so the biggest moment in the zone is
    mute and the console warns. **Check:** with sound enabled, the roar
    plays at the wake and at each phase change, and a whole boss fight
    logs no unknown-sound warning.
14. **Scripted cameras film walls and the inside of the boss.** The
    last shot of the Uzur-Tor fight is filmed from inside its body, and
    the saddle banner can fire facing a side wall. Place every scripted
    camera (the wake, the saddle banner, the whip pull, the finale)
    outside every collider and the boss's swept volume, facing what it
    shows. **Check:** 3 finale runs in portrait and landscape, no frame
    with the camera inside the boss and the hero visible in the last
    3 s; the saddle banner, fired from 4 headings, always shows the
    camel and the hero.
15. **The cape cuts through the hero and covers the stick.** It passes
    through the torso, limbs and saddle and can sweep across the
    lower-left of the view. Keep the cloth outside the body and the
    saddle and out of the stick area. **Check:** in portrait, a tight
    left and right turn on foot, a whip pull and landing, and a mounted
    turn: the cape never passes through the torso or saddle and never
    covers the stick.

## 2. Five borrows, ranked

### Borrow 1: The desert takes turns

Lifts M7 5 → 7, A5 6 → 7, W1 6 → 7 (with fixes 2 and 3), M12 6 → 7
(with borrows 2 and 3).

**Build:** A fight in the dunes should be lost because the player
misread a tell, never because a fourth jackal joined.

- **Two at a time.** At most 2 foes commit to the hero at once,
  counting attacks already in flight (a raider's shot, a ray's dive).
  The rest of a pack holds a ring 6 to 10 m out and acts its part:
  skitterers click and sidestep on the sand, jackals pace and yip,
  raiders shout and reload. When an attacker dies or backs off, the
  next steps in. An elite takes one of the two places.
- **Every hit is told first.** At least 0.65 s from the first readable
  tell to damage for an ordinary attack, at least 0.8 s for an elite's
  heavy blow, with a ground shape for anything that hits an area. Each
  ordinary foe has its own body tell: a skitterer sinks low, then lunges
  through a short wedge marked on the sand; a jackal drops its head and
  gathers before it springs; a raider raises the rifle while a narrow
  streak of sand marks the shot lane. After each attack the foe shows a
  recovery (a stumble, a lowered weapon) long enough to land one hit.
- **A warning from off screen.** Any foe whose tell starts outside the
  view shows a mark at the screen edge, in the direction it comes from,
  from the start of its tell, at least 24 px in portrait, and in
  first-person bow aim too. When two tells overlap, there is always a
  way out of both.
- **Packs fit their band.** In the level 1 to 3 band, packs are 2 or 3;
  in later bands at most 4, with the two-at-a-time rule always on. A
  rare stands apart from its pack so the player picks that fight.
- **Elites open gently.** Old Clatter, Captain Rusk and the other named
  elites open with a slow, readable signature move, and a hero at the
  elite's own level who dodges nothing survives at least 4 of its hits.
  Under-levelled heroes may still die: elites are soft gates.

**Check:** a bot log over 10 fights in every band and every named elite
fight, plus a 20 s recording each at the wreck-side pack, the Rib Walk,
a Redwall camp and a caravan defence with 4 or more hostiles near,
counting each attacker from wind-up through impact: never more than 2 at
once; every damage taken follows a tell at least 0.65 s earlier (0.8 s
for an elite's heavy blow); every hit from out of view follows an edge
mark that moves with the threat. In portrait, the player dodges each
ordinary attack and lands a hit in its recovery, also with the attacker
starting off screen.

**Source:** the outside bar, as no zone does fair fights well: the GW2
fair fight from Jake's references (at most two attackers, every hit
telegraphed, a warning for an attacker off screen; catalogue M7).
Closest in practice is Cratefall (M7 6, A5 7): "Telegraph rings and
cones, off-screen attacker arrows at the screen edge" and "Mites that
coil, lunge and play dead, Jacks that wind up before a marked charge"
(`cleanroom-cratefall/REVIEW.md`, M7 and A5), with each attack's own
wind-up pose and a shortest tell of 0.5 s
(`showcase-zone-clean-room/docs/media/combat/README.md`, "A telegraph:
red means leave"). Its weakness is this room's own ("More than two
attackers is normal"), so take the cap and the tells, not its pack
sizes.

### Borrow 2: A camera that never hides the hero

Lifts G4 5 → 7 (with fix 14), P3 5 → 6, P4 5 → 6 (with fixes 7
and 15).

**Build:** Today the follow camera ends up inside walls, awnings,
carts, golems and the boss: half the frame is a wall at Old Nettle's, a
Glassling fills the frame mid-fight, and the cliff swallows the view
during the whip pull.

- **A spring arm with collision.** The camera pulls in toward the hero
  rather than ever entering a solid (walls, awnings, stalls, carts,
  rock, golems, the boss), and eases back out over about 0.3 s once
  clear, with no pops.
- **Only the blocker fades.** The one prop, awning, wall or creature
  between the camera and the hero fades to about a third within 0.15 s
  and back when clear; everything else stays solid. When the arm is
  shorter than about 1.2 m, the hero goes half transparent rather than
  filling the screen.
- **Fight framing.** With a foe locked, the camera lifts and widens a
  little so the hero, the target and both attackers stay in frame;
  against something huge (a golem, Old Clatter, a leg of Uzur-Tor) it
  frames the hero against the body, never inside it.

**Check:** at 6 tight places (Old Nettle's stall, the wreck's carts,
the whip landing on Lastwater Rock, an Undercroft hall, a Glass Flats
golem fight, Uzur-Tor's legs), an 8-bearing orbit and a 60 s fight
each, in portrait and once in landscape: a per-frame probe finds the
camera's near plane inside no collider, and the hero is at least partly
visible in at least 95 % of frames.

**Source:** the outside bar for P4: the PS5-feel plan's first order, a
camera spring arm that never ends up inside rock, with Breath of the
Wild's camera that pulls in rather than clipping (catalogue P4). No
zone does this well; Cratefall (G4 7) frames its designed shots but
shares the fault ("The follow camera crams itself into geometry",
`cleanroom-cratefall/REVIEW.md`, G4). Sky Reach (P3 7) shows the bar
for the orbit half: "Free-camera orbits of Kitewick (four sides) and the
Crown (four headings) hold up" (`cleanroom-sky-reach/REVIEW.md`, P3).

### Borrow 3: A HUD that rests, and a first fight that is taught

Lifts U3 4 → 6, U11 6 → 7 (and the unscored phone HUD).

**Build:** The phone HUD is permanent and busy: health, marks, water,
four menu buttons, a multi-line tracker and ten action buttons (one a
padlock), with banners over the crosshair mid-fight, toasts three deep
over open panels and a chapter title over the tracker.

- **At rest** (no foe within 25 m, full health): the minimap, one
  objective chip under it, one menu button, the stick, the primary and
  at most 3 context buttons. Nothing else.
- **One chip, owned by the activity.** The quest owns it on the road;
  the caravan countdown or the Dry Run timer takes it during that
  activity, and the quest returns when the activity ends.
- **Health and water** show when they change or a fight starts, and
  fade 4 s after the last foe leaves. Marks show in the shop and pack,
  and for 2.5 s when they change.
- **One menu button** opens pack, journal, chart and settings (the four
  small buttons go); the minimap still opens the chart.
- **The fight cluster:** at most 7 thumb buttons plus the stick, each
  at least 44 pt, with one large primary at least 18 % of the landscape
  safe-area height. A locked skill is not shown until it unlocks (no
  padlocks). Buttons keep their places across exploring, fighting, bow
  aim and riding in each orientation; a state that doesn't use a button
  leaves its slot empty. Riding shows only riding controls; the
  waterskin keeps its place whenever it is needed in a fight; the
  interact prompt shows only at something the player can use.
- **One toast slot** at an edge, 2.5 s per toast, queued, never stacked
  and never over an open panel. Nothing but prompts, combat numbers,
  the reticle and the waypoint draws in the middle of the screen (30 to
  70 % of the width, 22 to 75 % of the height). Discovery, level and
  chapter banners wait until no foe is engaged and never cover the
  chip. The same rules hold on desktop at 1440p and ultrawide.
- **Taught the first time.** Before the first fight, one line per verb,
  shown once, in context and in the words of the device: move, strike,
  dodge, lock and drink (on touch, for example "Drag on the left to walk
  the sand.", "Tap the scimitar to strike.", "Swipe away from the red
  to dodge."; on desktop, the keys). When the lash is first equipped,
  the first usable rock lip carries a mark seen from its approach, and
  one line says what the mark means.

**Check:** a portrait screenshot at rest in the Erg shows only the rest
set above; a fight screenshot shows no more than 7 thumb buttons, each
at least 44 pt, and no padlock; button centres match across exploring,
melee, bow aim, riding, the Dry Run and dialogue in both orientations;
a 15 min logged run with two discoveries during a fight and one timed
activity records no toast or banner in the middle box, never two toasts
at once, and the chip back on the quest when the activity ends; each
teaching line shows exactly once per save, before the first hit is
taken; the whip lesson works without searching the cliff.

**Source:** the outside bar, as no zone does U3 well: Jake's HUD rulings
("nothing permanent and busy", one chip under the minimap that an
activity takes over, one toast slot for 2.5 s, HP only in combat,
right-thumb buttons that never move; catalogue U3), with the action
budget and the clear middle from the rubric's U3 to U5 anchors. Closest
today, Driftwood (engine): "Exploring shows a minimap, one quest chip
and a coin count; VITALS appears only in combat"
(`wildshard-driftwood/REVIEW.md`, U3). The teaching lines take
Brasscap's shape (U11 7): "Hints come once, in context, and match the
device" (`cleanroom-brasscap/REVIEW.md`, U11).

### Borrow 4: Other riders on the Salt Road, and a quiet chat

Lifts M1 5 → 7 (with borrow 5), M4 6 → 7, U10 5 → 7, U5 6 → 7.

**Build:** Lastwater has caravans and barks, but no other adventurers
and no chat at all.

- **8 named adventurers,** each with a name, a title under it ("Sand
  Surfer", "Lash of the Red Gate") and a level inside the band where
  they roam. They travel the roads on foot and by camel, fight in camps
  of their band, rest at the Well-Pool, gather at Caravan Under Attack
  and the sandstorm hunt, and stop on a dune crest to watch when the
  Singer breaches. They never join the player's fight or take the
  player's loot.
- **Zone chat** as an icon with a badge in a corner. The badge counts
  only lines that name the player or call an event, never every line.
  The panel has three tabs (zone, trade, system). Adventurers post 1 to
  2 lines a minute in town, fewer in the open sand and more during a
  happening, and react to what is going on: a caravan under attack, the
  player's level-up, a Singer breach sighted, the storm front, the
  mountain waking. At least 60 different lines, none repeated in a
  session. On the phone, no chat line prints on the play view outside
  the panel.
- **Quick replies and emotes,** 4 to 6 of them in the desert's own
  voice (a wave, a thanks, "Riding over", "Good ride", "Sand's clear"),
  since the player can't type; a nearby adventurer answers some of them.
- **On desktop,** chat is a docked window with the same tabs, plus a
  row of active effects (water, a charm, a storm's bite) by the health
  orb, so the desktop HUD reads as a full MMO one.

**Check:** in the first 10 minutes of a fresh save, at least 3
different adventurers are seen on the road or in Lastwater, and at
least 2 at the first Caravan Under Attack; a quick reply posts and an
adventurer answers within 10 s; over 15 min the badge never counts a
line that didn't name the player or an event, and no line repeats; on
the phone no chat line draws outside the panel.

**Source:** Cratefall (M1 8, U10 7): "named simulated adventurers with
levels and titles who fight beside you and gather at the drop,
zone/trade/group chat", and "Chat is an icon with a badge that opens to
tabs and one-tap replies and emotes" (`cleanroom-cratefall/REVIEW.md`,
M1, U10). Its media shows the shape: "Other adventurers fight, travel
and chat in the open world as ambient life; they never join the
player's party or touch their fights or loot", and "The player cannot
type: quick replies and emotes, and the zone's adventurers answer"
(`showcase-zone-clean-room/docs/media/features/README.md`, "Simulated
adventurers", "Zone chat"). Take less of it: its review docks chat at
"about seven lines a minute", a badge that "sits at '9+' all the time",
lines that repeat in one session and chat previewing on the HUD.

### Borrow 5: Lastwater at work

Lifts A7 4 → 6 (with fix 10), and M1 with borrow 4.

**Build:** Today the townsfolk stand at their posts in a job pose, and
most talks are a static pair behind the text box.

- **A work loop and a talk loop for every named NPC** in Lastwater, 2
  or 3 work states on a 30 to 90 s cycle, each tied to their stall:
  Dalia Fenn fills and corks a skin at the Well-Pool and carries it to
  her counter; Old Nettle braces a lash against her knee, draws it taut
  and tests it with a crack; Brask works the forge and quenches a blade;
  Hask checks a saddle strap with both hands and feeds the camels in
  the pen; Per rubs a tablet and files it; the clerk pins a new notice
  on the board; Tamsin walks the wall and looks out toward the Sleeper.
- **4 to 6 townsfolk on short routes,** among them two trail hands with
  their own names: one carries sealed skins from the well to the east
  gate and rests on a low sill; the other checks the road stakes
  outside that gate and stops at the trail edge to watch a caravan pass.
  The rest might be children chasing paper kites, a caravan hand leading
  a camel to the pen, someone asleep in the shade at noon. Offset the
  routes so something changes in the plaza or at the gate within 30 s
  of arriving. They keep out of the player's fights.
- **Talk and react.** In a conversation the speaker plays the talk loop
  (head and hand gestures, never a frozen pose), nods on a yes and
  points toward the next objective when giving a step, then goes back
  to the interrupted task within 5 s of the talk closing. A working NPC
  glances up when the hero passes within 4 m, and people step aside
  when a camel runs through the plaza. Quest talk and trade stay
  available mid-task.

**Check:** watching the plaza and the gate for 2 minutes on a fresh
arrival, without taking a quest, shows at least 8 figures moving with
purpose, every named NPC changing state at least once and both trail
hands on different routes; interrupt each named NPC mid-task: they face
the hero, stay available for the quest or trade and resume within 5 s;
in 10 conversations the speaker is never frozen for more than 3 s; a
"go to" line's point gesture aims within 30° of the waypoint.

**Source:** the outside bar, as no zone does NPC animation well: a WoW
or GW2 hub with "NPCs on routines (open the shop, walk to the well, sit
at night), an idle and a talk loop each, and a few ambient townsfolk"
(catalogue A7). Closest today is Cratefall (A7 6): "Idles, a talk pose
with small mouth and head motion, porters walking routes through the
street, an adventurer resting on a bench" (`cleanroom-cratefall/
REVIEW.md`, A7), seen in a 9 s portrait clip, "A slow walk through the
market and along the houses: stalls, awnings, a cart, townsfolk walking
their routes" (`showcase-zone-clean-room/docs/media/clips/README.md`,
"Town life in Brasswick", `town-life.mp4`).

## 3. Projected scores

After the fix-first list and the five borrows. Criteria not listed keep
their review score.

| Id  | Now | After | Why                                          |
|-----|----:|------:|----------------------------------------------|
| G4  |   5 |     7 | Borrow 2, fix 14: no camera in walls or boss |
| W1  |   6 |     7 | Fixes 2, 3; borrows 1, 3: safe, taught start |
| W10 |   5 |     6 | Fixes 7, 9, 10: routed pins, pen, prompts    |
| M1  |   5 |     7 | Borrows 4, 5: adventurers, chat, town at work|
| M4  |   6 |     7 | Borrow 4 (chat), fix 12 (tracking)           |
| M7  |   5 |     7 | Borrow 1, fixes 4 to 6: two at a time, tells |
| M8  |   6 |     7 | Fix 7: camel faster than a run, no stalls    |
| M9  |   6 |     7 | Fix 11: desktop aim toggles                  |
| M12 |   6 |     7 | Fair fights, a camera, a lighter HUD         |
| A5  |   6 |     7 | Borrow 1: body tells and recoveries          |
| A7  |   4 |     6 | Borrow 5, fix 10: work and talk loops        |
| U2  |   0 |     6 | Fix 1: a detailed loading screen with a toy  |
| U3  |   4 |     6 | Borrow 3                                     |
| U5  |   6 |     7 | Borrow 4: chat window, effects row           |
| U10 |   5 |     7 | Borrow 4: chat icon, badge, quick replies    |
| U11 |   6 |     7 | Borrow 3: verbs taught once, by device       |
| P3  |   5 |     6 | Borrow 2: orbits and fights hold             |
| P4  |   5 |     6 | Borrow 2, fixes 7, 15: no clip, no throw     |
| P5  |   6 |     7 | Fixes 5, 8, 10, 12, 13: the six bugs gone    |

| Category                   |  Now | After |
|----------------------------|-----:|------:|
| G Graphics                 | 6.00 |  6.33 |
| W Zone, content, world     | 6.92 |  7.08 |
| M Good and fun MMO         | 6.25 |  6.92 |
| A Animated and detailed    | 5.50 |  5.88 |
| U UI and HUD (U4 `?`)      | 5.50 |  6.70 |
| P Polished (P6 `?`)        | 5.50 |  6.00 |
| **Overall**                | 5.94 |  6.48 |

A stays the weakest category: work loops and tells lift NPC and enemy
motion, but the models, the hero's feet and the Singer are untouched
this round. P7 stays at 5 until a fresh run reaches the end (below).
U4 and P6 stay unscored until Jake's phone.

## 4. Not this round

- A "zone complete" card after the final report, and one fresh level-1
  run to the end with no forged state, a death and a Continue (P7 5);
  first in line for round 2.
- Visible next landmarks along four routes (Salt Road gate, well to
  counter, pen to Erg, Undercroft stair) and guarded high edges
  (W10 beyond the route fixes).
- Character sheet with a model view and stat totals with sources (U8 5).
- Con colours as a five-hue scale and grey or yellow "!" givers by
  level (M2 6).
- A day and night clock instead of a mood per chapter (M11 6, G3 6).
- A short fight, toy or find in the minute 6 to 12 town stretch (W9 6).
- Thin corners: the empty Glass Flats, boxy Marrow Spire base, box
  houses with black-slab windows, the Cantor's flat mural (G2, P1, P2).
- Hero feet on slopes and the rope-to-ledge finish (A2 5).
- Rares that are the base body with a tint (A4 6); one parametric NPC
  body with barely-there faces (A6 5).
- Lightning and Glassfall that barely read; the Singer a dark smear up
  close (G6 6, A8 6).
- Caravan smoke visible from inside Lastwater and wagon state in the
  defence (W11 7, W6 6); no arena or wave mode (W6 6).
- Phone touch feel and frame rate: wait on Jake's iPhone (U4, P6).

## Where the drafts differed

Borrows. Both drafts proposed fair fights, a lighter HUD and a town at
work; those three are joined here. They split on the other two.

- **The camera** was opus's borrow 2 and codex's fix 5 (plus the camera
  half of its borrow 2). Kept as a borrow, with codex's portrait sweeps
  and "fade only the piece that hides the hero" folded in. The review's
  own fix-first list names only the finale camera; general collision is
  a gap scored under G4, P3 and P4, and its bar is the catalogue's
  outside bar, so it is a borrow. The scripted shots (finale, saddle
  banner) stay in fix first as item 14.
- **Other adventurers and chat** was opus's only (borrow 4). Kept: it
  is the review's sixth top gap, the missing half of M1, M4 and U10,
  and it lifts two of the weakest categories at once (U by 0.30, M by
  0.17), more than any alternative. Codex listed chat as not this round.
- **A "zone complete" card and a fresh run** was codex's only (borrow
  5, P7 5 → 7). Moved to not this round: it lifts one criterion, and
  half of that lift rests on a verification run rather than anything to
  build; chat lifts more and serves W and M as the writer brief asks.
- **Routes by their next landmark** was codex's only (borrow 2). Not
  kept as a borrow: fix 9 already routes pins round walls, opens the pen
  and marks each opening, and the camera half went into borrow 2. W10 is
  therefore projected at 6, not codex's 7; the landmark chain is in not
  this round.
- **Inside the joined borrows:** codex's 0.65 s tell, body tells and
  punishable recoveries (the A5 lift) were taken over opus's 0.5 s;
  opus's pack sizes, elite opening and edge-mark size were kept. Opus's
  boss-at-range bullet moved to fix 6, where codex had it. Opus's
  "at rest" set (7 items) did not match its own check (at most 6), so
  the rest set is now an explicit list. Opus's teaching lines quoted
  another zone's hint word for word, and its quick replies were near
  copies of the source's; both were rewritten in this room's voice.
  The Lastwater amount joins opus's every-named-NPC loop (the outside
  bar asks for "an idle and a talk loop each") with codex's two trail
  hands, at 4 to 6 ambient townsfolk rather than opus's 6 to 10. Old
  Nettle is "her" (the room's own quest text; opus wrote "his").

Fixes. The merged list is the union; none was dropped, as the review
supports every item.

- **Codex only, kept:** Uzur-Tor safe at range with the rear cores and
  first hold unreadable (W5 notes, top gap 5); Rusk joined by accident
  (W5 notes); the cape through the body and over the stick (A1, A2, P4
  notes; opus left it to not this round); the desktop Chart clipped at
  the edge (U7 notes); the first steer after a camera turn (M8 notes).
  Codex's banners over the tracker and toasts over panels went into
  borrow 3, and its teaching and whip-lip lesson from fix 1 went there
  too, with opus's teaching lines.
- **Opus only, kept:** the board answering from any side and the path
  length bound on routed pins (W10 notes).
- **Numbers that differed:** spawn idle check 120 s (opus) over 90 s;
  trot about 7.5 m/s (codex) over at least 7; both stall bounds kept
  (under 1 m/s for 0.5 s, under 3 m/s for 1 s); the race retry waits for
  the player to start, mounted at the line (codex), rather than opus's
  automatic countdown; the loading screen takes codex's caravan chart
  and real-readiness stages with opus's rotating lore and toy.

```json
{"room": "Signal Dunes", "slug": "signal-dunes", "author": "merged",
 "review_sha": "5c253924807a27d7f932311493db604990b2aacf",
 "fix_first": ["Detailed loading screen", "Safe spawn",
               "Safe opening road", "No foe deaths in the Singer step",
               "Named fights deliberate and retryable",
               "Uzur-Tor answers ranged play; climb readable",
               "Camel faster than a run, no stalls, pen exit",
               "Dry Run offer order and mounted retry",
               "Waypoints route round walls; board from any side",
               "Talk and shop prompts; speakers face the hero",
               "Desktop aim toggles",
               "Stop tracking, one label, desktop Chart edges",
               "Boss roar plays", "Scripted cameras outside geometry",
               "Cape clear of body and stick"],
 "borrows": [{"title": "The desert takes turns",
              "criteria": ["M7", "A5", "W1", "M12"],
              "source": "outside"},
             {"title": "A camera that never hides the hero",
              "criteria": ["G4", "P3", "P4"], "source": "outside"},
             {"title": "A HUD that rests, a first fight that is taught",
              "criteria": ["U3", "U11"], "source": "outside"},
             {"title": "Other riders on the Salt Road, a quiet chat",
              "criteria": ["M1", "M4", "U10", "U5"],
              "source": "Cratefall"},
             {"title": "Lastwater at work",
              "criteria": ["A7", "M1"], "source": "outside"}],
 "projected": {"G": 6.33, "W": 7.08, "M": 6.92, "A": 5.88, "U": 6.70,
               "P": 6.00}}
```
