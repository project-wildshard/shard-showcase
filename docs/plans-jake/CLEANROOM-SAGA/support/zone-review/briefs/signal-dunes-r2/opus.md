# Round-2 brief: Signal Dunes

> Written by: Claude (Opus 5.5, brief writer, author tag `opus`)

| Field      | Value                                                 |
|------------|-------------------------------------------------------|
| Room       | Signal Dunes (`signal-dunes`)                         |
| Repo       | ~/projects/game-demos/signal-dunes-clean-room         |
| Review     | cleanroom-signal-dunes-r2, merged, 2026-12-15         |
| Review SHA | `2cbb10ae537464a17e0d3399ecfb03529de80792`            |
| Overall    | 7.10 (2 `?`: U4, P6)                                  |
| Categories | G 7.33, W 7.33, M 7.00, A 7.25, U 7.20, P 6.50        |
| Weakest    | P 6.50, then M 7.00                                   |
| Under 7    | W10 5, P4 5, G4 6, M2 6, M7 6, M8 6, A2 6, U3 6,      |
|            | U6 6, P7 6                                            |
| Author     | opus                                                  |
| Date       | 2026-12-15                                            |

Signal Dunes is the top room overall and already at the bar on its
pillars: the mountain on the skyline that stands up and walks, the
Singer you hook and ride, the whip-climb, the Razor slide, Lastwater
as a living hub and a ten-chapter campaign with a verb per chapter.
Keep all of it. This round is about the in-between. Neither reviewer
reached the ending on an ordinary run; the camel snags, the route
marker loops, banks throw the courier back, the camera buries itself
in tight spaces, and the first road has an unfair fight. The aim:
every category at 7 or more, polish first. So the fix-first list
comes before any borrow, and the first item is a finished run.

## Fix first

Each item says what is wrong, where a player meets it and the check
that shows it is fixed. Where an item was already asked for in the
last brief and is still open, it says so.

1. **An ordinary run reaches the credits.** Nobody has yet gone from
   level 1 to the end of The Long Signal without help: one run needed
   the debug jump and the play bots, the other a Chapter 9 save, staged
   travel, two debug heals and a debug turn to show the crown prompt,
   and the room's own earlier full run stopped in the leg fight.
   *Check:* from a fresh level-1 save, using only player inputs (no
   jump, level, gear, heal or turn from debug tools, no chapter or
   staged save), the room's play bot on touch input reaches the
   credits, and a second run played by hand (the bot may walk the
   roads between fights) reaches them too. Each run keeps a short
   record in the room: play time, level at Uzur-Tor, deaths, waterskins
   used and every stop longer than 30 s. After the credits, Continue
   loads free roam at level 15.
2. **The crown climb holds the climber.** On Uzur-Tor the crown prompt
   stays hidden after the final Lash landing until the courier faces it
   exactly, the play bot was shrugged off the crown four times in three
   minutes, and the camera showed only bare rock. *Check:* the crown
   prompt shows whenever the courier stands on the final landing within
   3 m of the crown, whatever the facing; a shrug can knock the climber
   down one hold but never off the last two; five climbs by the bot and
   five by hand each reach the crown, at least four of five without a
   fall back to the ground, with the next hold in frame throughout.
   Open since the last brief (its fix 6, finale shots outside meshes).
3. **Patience never sticks on the way to the caravan.** Riding out of
   the pen to the Caravan Under Attack smoke, the camel snags on
   Lastwater's east wall and its pots until the timer runs out and the
   happening fails. *Check:* ten bot rides from the pen to the smoke by
   the marked route arrive with no stop longer than 1 s and with at
   least 20 s left on the approach clock. Open since the last brief
   (its fix 8).
4. **Routes never loop and never cross a loose bank.** In the Great Erg
   the route diamond flipped between 'windward shoulder', 'low sand'
   and 'dune's nose' for 50 s while the distance grew from 87 to 152 m;
   the foot route to Old Clatter sends the courier onto a loose shelf
   that slides it back under Finback attack; Nettle's marker sits
   behind a wall; and a decorative gap in Lastwater's south wall looks
   like the way in. *Check:* a bot following only the diamond from the
   wreck, Lastwater's four gates, Bone Road Camp and the Razor to every
   main-quest goal and every hunt sees the distance fall to arrival
   with no rise of more than 10 m that lasts over 5 s, and never steps
   on a loose bank; every giver's marker stands on the side of the wall
   you can reach; the south gap is either closed or a real way in.
   Open since the last brief (its fix 7, pins route round walls).
5. **A failed happening says so.** When the caravan's clock runs out
   its line just vanishes from the tracker. *Check:* every happening
   ends on a line in the toast slot that says won or lost and what it
   cost or paid (the wagon lost and its goods gone, or the reward),
   and the Journal keeps the outcome.
6. **The first lash grabs the load.** The lash tutorial ('catch the
   loop') pulls the courier to a cliff ledge 26 m up instead of the
   load's loop. *Check:* in the training load, the first cast from any
   spot within 12 m of the load catches its loop, ten times in ten.
7. **Talk works without lining up.** The talk prompt stays invisible
   within 2 m until the courier faces the NPC exactly, and F once
   opened Hask's shop instead of his quest line. *Check:* the prompt
   shows for the nearest NPC within 3 m whatever the facing; when an
   NPC has a quest step, the first press opens the quest line, never
   the shop; the speaker turns to the courier within 0.5 s. Open since
   the last brief (its fix 7, Talk beats Shop, and fix 12, speakers
   face the hero).
8. **No unfair death on the first road.** At minute 3 a level 8 Horned
   Strider by the first road (it wakes at 24 m) joined two level 3
   jackals and killed a level 1 to 2 courier, three attackers at once,
   then the respawn put the courier 200 m back at the wreck. *Check:*
   no enemy more than two levels above the band stands within 150 m of
   the Salt Road between the wreck and Lastwater, and the respawn is
   the nearest camp or town reached. Borrow 3 builds the rule. Open
   since the last brief (its fix 2).
9. **The camera stops burying fights.** It sits inside Wormgrave's ribs
   at Mother Carrion, inside a golem's crystal slab on desktop, on
   bare rock on the crown climb, behind a tent frame in Imra's first
   dialogue and on the camel's rump. *Check:* the takes listed in
   Borrow 1, at each of those places. Borrow 1 builds the rule.
10. **Bodies don't pass through the courier.** A warden clipped into
    the hero mid-fight. *Check:* in a 60 s fight with three wardens and
    a golem, no enemy body overlaps the courier's capsule in any frame.
11. **Hints name the controls in hand.** On touch, hints said 'LMB' and
    'RMB', and switching input gave a keyboard hint on touch controls.
    *Check:* with touch input, no hint names a mouse button or key; a
    switch of input changes the next hint's wording to match.

## Five borrows

### 1. A camera that never hides the fight

Lifts G4 6 → 7, P4 5 → 6 (7 with the fix-first list), and helps M7
(tells you can see) and W12 (the big moments framed).

**Build.** One camera rule for every place the courier goes. When
anything solid comes between the camera and the courier's head, the
arm shortens smoothly in front of it within 0.1 s, never closer than
1.2 m; thin things (poles, banners, ribs, tent frames, palm trunks)
fade to a ghost within 0.15 s instead, so the arm stays long. With a
target locked, or the nearest attacker within 8 m, the camera turns
and lifts so the courier and the target both sit in the middle 70 %
of the frame; if a wall is in the way it climbs, up to a steep
over-the-shoulder look, rather than sit in the wall. Each special
moment gets its own framing: a talk shot that frames the speaker's
head and shoulders with a clear line (the other shoulder if the first
is blocked); a camel camera high and far enough to show Patience's
head and forelegs; a climb camera on whip-climbs and the crown that
pulls out and up to show the next lip and where you land; a slope
camera that looks up a dune face, not into it, when the courier turns
at its foot.
*Check:* recorded takes at eight places: the Mother Carrion fight in
Wormgrave's ribs, a golem fight, the crown climb, Imra's first
dialogue, a camel ride through Lastwater's east gate, the rare fight
by the pole and feather, a Finback fight on a steep bank, a turn at
the foot of a big dune. In every take: no frame with the camera inside
geometry, the courier unobstructed (by a ray to the head, not by
centering) in at least 95 % of frames, and a locked target unobstructed
in at least 90 % of locked frames.

**Source.** Outside bar for G4 and P4 (no room reaches 7): the
catalogue's Wind Waker framing ("the play camera never sits inside a
wall, porch or tent; a fight keeps the foe and the hero in frame") and
the PS5-feel plan's spring arm ("the camera pulls in rather than
clipping through", Breath of the Wild). Closest room: Driftwood R2
(clean room), M9 8, "fight framing keeps the foe in view"
(`cleanroom-driftwood-r2/REVIEW.md`, M9); its G4 note shows the same
jam into rock and crates this borrow forbids. Carries over: open, the
last brief's borrow 2.

### 2. Sure footing: a camel that answers and banks that read

Lifts M8 6 → 7, A2 6 → 7, W10 5 → 6 (7 with the fix-first list and
Borrow 3), and P4.

**Build.** Movement that never fights the player, in four parts.
*Patience:* a whistle from anywhere outdoors brings her within 10 s;
one press mounts from any side within 3 m; her plain ride is a trot of
about 7.5 m/s with a held gallop of about 12 m/s; a wall, rail, pot or
pen gate met at a glancing angle turns her along it at more than half
speed instead of stopping her dead; knee-high props (pots, baskets)
tip over or roll aside; every gate on a riding route is at least two
and a half camel-widths wide. *Loose banks:* a loose face looks loose
before you step on it (darker streaming sand, a puff and a hiss
underfoot); forward input on it becomes a scramble pose that climbs
slowly (about 2 m/s) rather than sliding the courier back, and a bank
never carries her below where she stepped on. *Falls:* a drop onto
soft sand of up to 30 m costs at most a quarter of health (rock keeps
today's harm), and every lookout whose view invites the drop, the
watch-post first, has a sand chute down. *Feet:* boots plant on slopes
up to 35° without sinking or floating, a landing pose plays after any
drop over 2 m, and the courier settles from a long lash cast within a
quarter second of touching down.
*Check:* the camel ride in fix 3 at an average of at least 6 m/s; a
bot climbs every loose bank on the foot routes to Old Clatter and the
Razor without losing more than 2 m of height; a drop from the
watch-post onto sand leaves at least three quarters of health; slope
and landing stills from the side at 30 fps show feet on the ground.

**Source.** Brasscap R2, M8 7: "The horse comes when called, mounts
cleanly, gallops at 13 m/s"; run 5.4, sprint 7.9 and a 6 m roll
(`cleanroom-brasscap-r2/REVIEW.md`, M8; its media
`brasscap-clean-room docs/media/hud/riding-p.jpg`). Brasscap's own
weakness ("walls and fences stop you dead instead of sliding you
along") is why the slide-along part comes from the outside bar for P4:
"nothing you walk on snags". Feet and landings after Cratefall R3, A2
7: each move a distinct motion, starts and stops with acceleration
(`cleanroom-cratefall-r3/REVIEW.md`, A2). Carries over: open, the last
brief's fix 8 (the camel never stalls) and fix 13 (feet plant).

### 3. A fair first road

Lifts M7 6 → 7, W1 7 → 8, W10 (with Borrow 2), and W9 by removing the
respawn walk.

**Build.** Fights follow three rules everywhere but bosses and
happening waves. *Turns:* at most one enemy attacks at a time while
the courier is level 1 to 3, and at most two after; the rest hold at 6
to 8 m, circle and call, and step in only when a slot frees. *Bands by
distance:* levels rise with distance from the wreck and Lastwater, so
within 150 m of the Salt Road and the town nothing stands more than two
levels above the band. The Horned Strider moves off the first road to a
grazing ground of its own past the first band, marked so a player sees
it before it sees them (horn-scored stones and bones at the edge, its
plate showing it as an elite), waking at 12 m and never joining a pull
from a lower band. *Warnings:* an attack from off screen draws an arc on
the screen edge on its side 0.6 s before it lands. Dune rays in the
first bands give the bow a fair shot (a slower dive and a body you can
hit at their level) and can't kill a full-health courier of their band
in under 10 s. A death respawns the courier at the nearest camp or
town reached, never more than 120 m from where they fell.
*Check:* ten runs of a level-1 bot that fights back, from the wreck to
Lastwater and on to Bone Road Camp: never more than one attacker in
levels 1 to 3 and never more than two later, no death in the first
five minutes, and every death respawn within 120 m.

**Source.** Cratefall R3, M7 7, the only room at 7: "the game lets one
band-1 camp robot and at most two outdoor robots attack at once (bosses
aside), and this merge measured never more than one attacker at level
1 ... a red edge arc warns of off-screen hits"
(`cleanroom-cratefall-r3/REVIEW.md`, M7 and the difficulty-pacing
note). The band-by-distance rule is the catalogue's outside bar for
W10: "the level band rising with distance from the hub, never a 7–9
pack beside a 1–3 quest". Carries over: open, the last brief's borrow
1 (fair fights) and fix 2.

### 4. A HUD that goes quiet in a fight

Lifts U3 6 → 7, U9 7 → 8, W11 7 → 8.

**Build.** The calm HUD already works; take its rules into fights and
events. *The middle is the game's:* between 30 and 70 % of the width
and 22 and 75 % of the height, only prompts, combat numbers, the
crosshair and the waymarker. The directional threat captions ('A
jackal gathers to leap · left') move out of the middle to the screen
edge on the side the threat comes from, as one short line beside the
edge arc of Borrow 3, one at a time, gone in 1.5 s. The target frame
stays at the top. *Health only in a fight:* the health bar comes up on
the first hit given or taken and fades 4 s after the fight ends; in
Lastwater and at camps it stays hidden unless it changes. *One chip,
one toast:* a happening takes over the quest chip and the compass
bearing for its first 30 s or until you join it, then hands them back;
when it ends its outcome takes the toast slot for 2.5 s (fix 5). In a
fight, beyond the thumbs, at most five things show: one target frame
or boss bar, health, the chip, the toast and edge warnings.
*Check:* portrait stills of five scenes (rest in Lastwater, rest on
open sand, a jackal pack fight, the caravan event, the Cantor) with
every HUD box listed: nothing but the allowed items in the middle
band, no more than five non-thumb items in any fight, no health bar in
Lastwater 5 s after arriving, and the compass pointing at the caravan
smoke within 1 s of the happening starting.

**Source.** Mossgate R3, U3 7, the only room at 7: "At rest only the
book, tracker, minimap and thumbs; HP and the large tracker fade in
quiet legs and HP comes up in combat; an event can take over the
next-step slot" (`cleanroom-mossgate-r3/REVIEW.md`, U3; its media
`mossgate-clean-room docs/media/hud/exploring-p.jpg` and `fight-p.jpg`:
"health, experience and acorns come up only in a fight or when they
change"). The middle band is the rubric's own U3 anchor. Carries over:
partly open, the last brief's borrow 3 (rest landed; fights and health
in safe scenes did not).

### 5. A phone minimap, and givers who say come

Lifts U6 6 → 7, M2 6 → 7, and helps M3 (givers behind walls and
crowds found at a glance).

**Build.** Give the phone the minimap desktop already has, and mark
every giver by level. *Minimap:* in portrait and landscape, a round
parchment minimap about 95 pt across in the top right corner, in the
Chart's style, with a facing cone, Lastwater's walls and gates, people
dots, the tracked goal and the place name under it; tap it for the
Chart. The compass strip stays. *Givers:* every NPC with a job carries
a mark over the head, on the minimap and on the Chart: a yellow "!" in
a brass ring for a job open at your level, a grey "!" for a job three
or more levels above you, and a "?" where a job is ready to turn in.
The mark shows over walls and through crowds from 30 m, so a giver
behind canvas or a fence still calls you.
*Check:* portrait and landscape stills in Lastwater show the minimap
clear of every thumb and the chip; at level 1 at least one grey "!"
shows for a gated job; a bot that is told only "go to the nearest
yellow mark" reaches the right giver from Lastwater's well for each of
Nettle, Brask, Hask and the pen without the Chart.

**Source.** Brasscap R2, U6 7: "A round parchment minimap with a facing
cone, "!" and "?" givers, posts, camps and the place name beneath ...
on the phone it doubles as the map button"; M2 7: "the minimap and map
show yellow "!" givers and "?" turn-ins"
(`cleanroom-brasscap-r2/REVIEW.md`, U6 and M2; its media
`brasscap-clean-room docs/media/hud/exploring-p.jpg`: a 95 px minimap
top right in a 402 px portrait, "!" marks on it). The grey "!" by level
is the rubric's own M2 rule, which no room was seen to meet. Carries
over: new this round.

## Projected scores

After the fix-first list and the five borrows. Rows not listed keep
their merged score. U4 and P6 stay `?` until a real phone.

| Id  | Now | After | Why                                             |
|-----|----:|------:|-------------------------------------------------|
| G4  |   6 |     7 | Borrow 1: framed fights, talks, rides, climbs   |
| W1  |   7 |     8 | Fair first road, near respawn, no wall-gap trap |
| W10 |   5 |     7 | Fixes 3-4, Borrows 2-3: no snags, loops, traps  |
| W11 |   7 |     8 | Outcome shown, event takes the compass          |
| M2  |   6 |     7 | Yellow and grey "!" by level, "?" turn-ins      |
| M7  |   6 |     7 | Attack turns, edge arcs, fair rays, framing     |
| M8  |   6 |     7 | Camel answers and slides along walls; banks     |
| M12 |   7 |     8 | The ending reached on an ordinary run           |
| A2  |   6 |     7 | Feet on slopes, landings, scramble pose         |
| U3  |   6 |     7 | Quiet middle, health only in fights             |
| U6  |   6 |     7 | Phone minimap with givers                       |
| U9  |   7 |     8 | No loops; events take the chip and hand back    |
| P4  |   5 |     7 | Camera, camel, banks, bodies                    |
| P5  |   7 |     8 | Crown prompt, route loop, lash tutorial fixed   |
| P7  |   6 |     8 | Bot and hand runs to the credits, no debug      |

| Category | Now  | After | Sum after |
|----------|-----:|------:|----------:|
| G        | 7.33 |  7.50 |      45/6 |
| W        | 7.33 |  7.67 |     92/12 |
| M        | 7.00 |  7.33 |     88/12 |
| A        | 7.25 |  7.38 |      59/8 |
| U        | 7.20 |  7.50 |     75/10 |
| P        | 6.50 |  7.33 |      44/6 |
| Overall  | 7.10 |  7.45 |           |

Every category ends at 7.33 or more. P is the one most at risk: it
needs both P4 and P7 to move two points, which only happens if fix 1
(the ordinary run) and Borrows 1 and 2 land together. M12 at 8 rests
on the same run.

## Not this round

- Async presence (ghosts, notes left by other runs) for M1; M1 is
  already 7.
- A long marks sink and the room's open economy ledger (M5 7).
- Phone frame rate, heat and the 5.3 MB kit chunk (P6 and U2) wait on
  a real iPhone.
- NPC bodies that differ in build, not only wardrobe (A6 7).
- The Undercroft's single block wall and the flat glass trees (G2, P2).
- A longer slide before it drops to a walk, and a readable Dry Run line
  (W7 is 8).
- An in-world hint for the chime order before the first failure (W7).
- Hints that lead to caches and shards, as rumours or journal notes
  (W8 7).
- Bag icons per weapon kind and the portrait compare below the fold
  (U8 7).
- Chapter 2's repeated crossings of Lastwater (W3 8).
- The flat orange Finback wedge and plain red ground decals (G6 7).
- A chat badge that says it is chat (U10 7).
- Full verification of all nine hunts and three contracts (W6 7).
- Hit-stop that reads at 30 fps (A3 7).
- Sound, unheard until Jake listens (M10 7).

```json
{"room": "Signal Dunes", "slug": "signal-dunes", "author": "opus",
 "review_sha": "2cbb10ae537464a17e0d3399ecfb03529de80792",
 "fix_first": ["An ordinary run reaches the credits",
               "The crown climb holds the climber",
               "Patience never sticks on the way to the caravan",
               "Routes never loop and never cross a loose bank",
               "A failed happening says so",
               "The first lash grabs the load",
               "Talk works without lining up",
               "No unfair death on the first road",
               "The camera stops burying fights",
               "Bodies don't pass through the courier",
               "Hints name the controls in hand"],
 "borrows": [{"title": "A camera that never hides the fight",
              "criteria": ["G4", "P4", "M7", "W12"],
              "source": "outside"},
             {"title": "Sure footing: a camel that answers and banks that read",
              "criteria": ["M8", "A2", "W10", "P4"],
              "source": "Brasscap R2"},
             {"title": "A fair first road",
              "criteria": ["M7", "W1", "W10", "W9"],
              "source": "Cratefall R3"},
             {"title": "A HUD that goes quiet in a fight",
              "criteria": ["U3", "U9", "W11"],
              "source": "Mossgate R3"},
             {"title": "A phone minimap, and givers who say come",
              "criteria": ["U6", "M2", "M3"],
              "source": "Brasscap R2"}],
 "projected": {"G": 7.5, "W": 7.67, "M": 7.33, "A": 7.38, "U": 7.5,
               "P": 7.33}}
```
