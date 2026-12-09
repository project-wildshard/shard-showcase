# Sky Reach, round-1 brief (opus draft)

> Written by: Claude (Opus 5.5, brief writer, author tag `opus`)

- **Room:** Sky Reach (`sky-reach`), clean room,
  `~/projects/game-demos/sky-reach-clean-room`
- **Review:** the merged round-1 review at SHA
  `7dfbbcf8ca594e8c840821921ae095557d98b773`. Since then the room's
  game has changed only by save fixes (saves wake on open ground, an
  Unstuck button, Old Mossback's lap lifted clear of Kite Camp's rock)
  and media and docs.
- **Scores:** overall **5.8** (2 `?`). G 6.3, W 6.5, M 5.5, A 5.9,
  U 5.5 (U4 `?`), P 5.3 (P6 `?`).
- **Weakest categories:** P 5.3, M 5.5, U 5.5. Rows at 4 or under:
  U2 0, M1 4, M7 4, M11 4, A7 4, U3 4, U10 4, P4 4, P7 4.
- **Author:** opus. **Date:** 2026-12-08.

The room's best is real: the board, the wind rivers, the vents, the
dive you catch and riding Old Mossback (W7 8, W12 8, M8 7), Kitewick
as a hub (M3 8) and a deep content list (W2 8). What holds it at 5.8
is the first quarter hour (punishing, then stalled at windglass 2/5),
fights that break the two-attacker rule, edges that throw you off with
nothing to hold, a Kitewick that stands still, and a busy HUD. The
fix-first list clears the broken parts; the five borrows go at fair
fights, life, edges, a world that changes and a HUD that rests.

## 1. Fix first

Everything here is broken or scored 0–2, and comes before any new
work. Each says what is wrong, where a player meets it, and the check
that shows it fixed.

1. **There is no loading screen.** From the first byte to the title
   the player sees a flat peach fill: no art, no progress, nothing to
   read, for a 2 MB download. Build a detailed loading screen in the
   storybook style: a painted view of the Reach (Kitewick under an
   overhanging isle, the cloud sea below), the zone's name, one line
   of lore or a practical tip that changes every 5 s, and progress
   shown as named steps in the world's own words ("Raising the
   islands", "Waking the wind rivers", "Hanging the bridges") with a
   bar, held through shader warm-up. A small thing to do while it
   loads (tap to send a paper kite up a gust, or catch drifting
   chimes) is welcome but second. *Check:* a cold load on a
   phone-sized portrait screen and on desktop shows the painted
   screen within 0.5 s of the page opening, the step list advances
   at least four times, and no frame between page open and title is
   a flat fill.
2. **The windglass step stalls the main quest.** The first
   main-quest gathering step (collect 5 windglass) stood at 2/5 after
   about 15 minutes in both reviewers' runs and at 0/5 after two
   minutes in the room's own notes. Its drops come from flyers a
   melee-only level-2 hero can barely reach, which often die over the
   void with the drop lost, and the marker sends the player back to
   Goatfell when Orchard Steps is the practical place. It gates the
   board, the zone's whole promise. Make the drop sure (every flyer
   of that kind killed during the step drops one, or the glass is
   picked from places, not only drops), make a drop that falls over
   the void float back to the nearest ground or go straight to the
   pack, and point the marker at the nearest good spot. *Check:* a
   fresh level-2 hero with only the starting melee weapon finishes
   the step in 4 minutes or less, three runs out of three, with no
   death.
3. **An elite stands on the level-2 route.** Old Butterhorn (an L4
   elite) waits at the Goatfell vent landing, where the main-quest
   marker sends a level-2 player, and kills them in seconds. Move him
   off the marked route to a place you choose to go (a side ledge you
   can see from the landing), and leash him so he never follows onto
   the landing. *Check:* a level-2 hero who follows the marker from
   Kitewick through the vent to the next step is never attacked by an
   elite; Butterhorn is in sight from the landing and must be walked
   to.
4. **The final boss resets on a fall and runs long.** A fall off the
   Storm Crown's rim resets Captain Vane Harrow's whole fight, and his
   first phase still had 9,066 of 9,438 HP after a full exchange; no
   reviewer beat him. Keep the fight's progress through a fall (she
   wakes at the arena's edge, his HP and the phase kept), and trim the
   first phase so a level-12 hero in the gear the shops and quests
   give lands it in about 2–3 minutes of steady play. *Check:* from
   the start-of-last-quest save, an ordinary-input run beats Harrow
   and frees Zephra in under 10 minutes; a deliberate fall mid-phase
   returns her to the arena within 10 s with his HP unchanged.
5. **"Free Zephra" says optional but is required.** The step "shoot
   the three chain-locks" is tagged optional in the tracker and log,
   yet Harrow stays untargetable until it is done. Mark it required
   and name it as the way to bring him back. *Check:* the tracker and
   the journal show the step as a required step with no "optional"
   tag throughout the fight.
6. **Happenings fire over the boss.** A happening (Old Mossback
   Sings) started during the final fight and put its card over the
   middle of the screen. Hold every happening while a boss or an elite
   fight is on, and start it after. *Check:* across three boss fights,
   no happening card or banner appears from pull to victory or defeat.
7. **A floor seam on the Storm Crown stops a walk.** Near the plaza
   on the way to the Windheart a flat-looking seam stops a straight
   walk, feet still cycling, until she jumps. Make the floor one
   walkable surface there. *Check:* a straight walk and a straight
   run across the plaza in four headings never stop for more than
   0.1 s.
8. **A save on Old Mossback loaded her below the world.** Loading the
   Gale Heights save put her under the world in a dive and charged 113
   marks. The save fixes since the review are built to stop this;
   confirm it. *Check:* save while riding Mossback at four points of
   his lap, reload each: she wakes standing on open ground, no fee is
   charged, and marks are unchanged.
9. **A side quest pushes the main quest off the tracker.** Accepting
   any side quest replaces the main objective in the tracker until
   the player re-tracks it in the journal. Keep the main step on top
   and add the side step under it (or let the player pick, with the
   main step the default). *Check:* accept Ora's and Dell's side
   quests in turn: the main-quest step stays the tracked one, and the
   tracker's count matches the journal's count at every step.
10. **The tracker and the journal disagree.** Once the tracker read
    "0/5" while the journal read "2/4" steps. One source for both.
    *Check:* across a fresh run to the board, every tracker count
    equals the journal's for the same step.
11. **The shop will buy quest items.** The sell list offers
    windglass, which would undo the step. Quest items never appear in
    a sell list. *Check:* with windglass in the pack, the sell tab at
    every vendor does not list it.
12. **The merchant balloon blocks its own merchant.** The basket
    blocks the approach, so Bartleby can be reached only from the
    side. Open the front (a gangplank, a gap in the rail) and make the
    basket's collision match what you see. *Check:* walking straight
    at Bartleby from the dock's main approach reaches the talk prompt
    with no snag.
13. **Desktop aim is a hold.** Right-click aim returns to the shoulder
    on release; on desktop it must be a toggle (one click in, one
    click out), with the first-person blend kept. *Check:* right-click
    once with a ranged weapon drawn and let go: first person holds;
    a second click returns to the shoulder.
14. **No clean run from level 1 to the victory card exists.** The only
    full run was a bot that died about ten times, was handed tonics
    five times and had a save repaired by hand, and the bot stalls
    about 90 s at the Sunken Belfry glide stage. After items 2–4, fix
    the glide stage (a clear updraft or a marked line down), then run
    it. *Check:* a fresh save, no dev grants and no save edits, played
    by the bot or by hand, reaches "The winds return" with its stats;
    death and restart are seen on the way.

## 2. Five borrows, ranked

### Borrow 1: Two at a time, and you see them coming

Lifts **M7 4 → 6, M2 5 → 7, A3 6 → 7, G6 6 → 7, W1 5 → 6** (with the
fix-first list), M12 5 → 6 shared.

**Build:** Make every fight fair by rule, then make it readable.

- *An attack cap.* At most two foes may be winding up or striking at
  the Reachwarden at once, melee and ranged counted together in one
  pool. In the first band (levels 1–3) at most one. The rest wait
  their turn in character: Cragrams paw and snort at a few metres,
  Zephyrlings bob at range, deckhands circle with their blades up.
  Bosses are excepted; their adds are not.
- *Smaller first pulls.* The Westgate pack meets a fresh hero as at
  most two Cragrams, pulled one at a time, and no flyer can reach the
  first exposed bridge while she is on it.
- *Flyers you can hit.* Every flyer on the road band comes into
  melee reach after each volley (a low swoop she can swat for at
  least a second), and a one-time hint says so the first time she
  fights one.
- *No shooting from where she cannot go.* A ranged foe on a ledge she
  cannot reach on foot does not fire on her, or the ledge gets a way
  up.
- *Warnings from off screen.* A foe winding up outside the view puts
  a warm arc on the screen edge on its side at least 0.5 s before the
  hit.
- *Hits you can see through.* A struck foe flashes in a warm tint or a
  rim of light, never a white bloom over its body; dust and puffs are
  smaller, fainter and shorter, so its outline stays in every frame.
- *Read the fight before it starts.* Plate levels are coloured by the
  gap to her level: grey (5 or more below), green, yellow (level),
  orange (2–3 above), red (4 or more above, or an elite above her).
  "!" givers are yellow at her level and grey far below it, on the
  minimap and the map.

*Check:* a bot that logs attackers each second through a fresh first
15 minutes, a Gale Heights deck fight and a Gull crew fight records
never more than two at once (one in the first band), bosses aside.
Every hit landed from outside the view was preceded by an edge arc
(100 % of them). In ten frames of a glaive hit on a Cragram, its
outline shows in all ten. An L2 hero sees Butterhorn's plate in red.

**Source:** Cratefall R3 (M7 7): "the game lets one band-1 camp robot
and at most two outdoor robots attack at once (bosses aside), and this
merge measured never more than one attacker at level 1 … a red edge
arc warns of off-screen hits". Its media shows the telegraph rule with
a 0.5 s shortest wind-up:
`~/projects/game-demos/showcase-zone-clean-room/docs/media/combat/README.md`
("A telegraph: red means leave"). Con colours and "!" by level from
Brasscap R2 (M2 7): "plates show each foe's level with con colours,
the minimap and map show yellow '!' givers and '?' turn-ins".

### Borrow 2: Kitewick on its rounds, and other riders in the sky

Lifts **M1 4 → 6, A7 4 → 6, U10 4 → 6, M4 6 → 7.**

**Build:** Make the Reach feel shared and the village feel lived in.

- *Fellow riders.* 6–10 named Reachwardens and wind-riders, each with
  a level and a weapon ("Pell, 7, glaive"), who come in by the four
  gate roads, cross on boards, fight at the camps, hand in at
  Kitewick and turn up at happenings. In Kitewick and on the road
  isles 2–4 are in sight within 60 m at any time. A "Riders nearby"
  list (one tap from the minimap) names them and what they are doing
  ("riding the Gale Ring", "after Goldhorn").
- *Zone chat, light.* An icon with an unread badge, never a standing
  panel on the phone. Lines come from the riders and the village:
  grats on her level, "The balloon's in at the Sky Dock", a rare
  sighted with where, a joke. 4–6 quick replies (Thanks, Where?, On
  my way, Wave) get an answer within a few seconds; "Where?" answers
  with a bearing and a distance. At most one line per 30 s in quiet
  play, and no line repeats within 15 minutes.
- *Townsfolk on rounds.* At least 8 of the 16 named folk get a round
  on a repeating clock: Ora walks the chime line, Corwin walks the
  dock checking moorings, Tam tries a board on the square, Ilse
  carries fans to her stall. Add 6–10 unnamed villagers (kite
  flyers, porters, children) walking between the square, the dock
  and the stalls, and queueing at a shop when she is in it. A named
  NPC she walks up to stops and turns to her within 2 s, so the hub
  still works.
- *Reactions.* Folk look up and point when the balloon or Mossback
  passes, cheer when a happening is won, step back when a fight comes
  near; a giver at a hand-in makes a gesture of their own (a clap, a
  bow, a hand on the heart), not the idle loop.

*Check:* five minutes standing on Kitewick square shows at least 3
riders and 6 villagers move; a fresh 15-minute run raises the chat
badge at least 3 times; "Where?" after a sighting gives a direction
and a distance; three hand-ins show three different gestures.

**Source:** Driftwood R2 (M1 8): "A 'Crew nearby' list of named
sailors with levels and classes … doing things … Zone chat says grats
on your level, warns of storms, points out a shiny jelly and jokes";
and its U10 7: "Chat is an icon with an unread badge in touch mode,
with six quick replies that get answered". Mossgate R3 (A7 7):
"Travellers walk through the yard and queue at shops … Wren and Teasel
change expression and pose at hand-ins"; its M1 adds "'where was it?'
in zone chat got a named reply with a bearing and a distance". Media:
`~/projects/game-demos/mossgate-clean-room/docs/media/zone/README.md`
(Bryony's stable, folk on the grass).

### Borrow 3: Edges that hold

Lifts **W10 5 → 6, P4 4 → 5, W1** (shared), **M12 5 → 6** (shared).

**Build:** Keep falling the danger, but only where the player chose
the edge.

- *Rails where the road runs.* Every rope bridge on a marked route gets
  rope hand-lines both sides, and every path that runs within 2 m of a
  long drop gets a kerb, a low wall, a hedge or a fence in the world's
  own kit (rope on bridges, stone kerbs on the road isles, timber on
  the docks). Glow bridges stay board-only and bare, as the fiction
  says. A rail stops a walk and a knockback, and a jump clears it.
- *Arena rims.* Every elite and boss arena gets a lip or, on the
  Storm Crown, a cyan wind wall between the pillars while the fight
  is on: a knockback cannot carry her over; she leaves only by
  jumping on purpose.
- *Knockback with a tell.* Only a telegraphed elite or boss blow can
  throw her off an open edge; an ordinary hit moves her at most 1.5 m.
- *A fall before the board costs little time.* Until she owns the
  board, a fall from the road band is caught by Kitewick's kite-nets
  or an updraft and sets her down at the bridgehead she last stood on,
  for a small fee, in about 10 s. After the board, the dive and catch
  are the danger, as now.
- *No snags on a marked route.* Stalls, baskets, ropes and posts along
  every marked leg let her slide past on foot and on the board.
- *A way home from the Crown.* A built way down (a wind river, a
  ferry or a marked vent) from the Storm Crown to a lower shrine.

*Check:* a bot walks every main-quest leg from Westgate to the Storm
Crown and takes 50 scripted ordinary-foe knockbacks on railed bridges
and rims: zero knock-offs. A fall before the board has her back at
the fall point in 30 s or less. Walking into every stall and basket
along the marked route never stops her for more than 0.3 s. From the
Crown's plaza, a marked way down reaches a lower shrine without a
dive.

**Source:** the outside bar (no zone reaches 7 on W10 or P4).
Catalogue, W10: "a railed or blocked lethal edge wherever a path runs
beside it, no snag on a waymarked route, and the level band rising
with distance from the hub"; P4: "nothing you walk on snags". Closest
today, Brasscap R2 (W10 6): "the Longrope deck was crossed end to end
without a fall".

### Borrow 4: The winds turn

Lifts **M11 4 → 6, W9 5 → 6** (with the fix-first list).

**Build:** The sun never moves here, so the zone's clock is the wind.

- *A wind cycle* of about 20 minutes in four phases (Still, Rising,
  Gale, Turning), shown as one line under the minimap ("Gale rising,
  3:10"). The light stays golden; the sky changes by cloud speed,
  ribbon density and the sound of the wind.
- *Routes that change.* In the Gale two extra wind rivers open between
  the bands as shortcuts and the gust vents reach farther; in the
  Still one river closes and a sheltered path opens instead. Each
  change has a sign seen from afar (a ribbon thickening, a kite
  streaming).
- *A cloud tide.* The cloud sea rises and falls 15–25 m on the same
  clock: high, it swallows the lowest Underglow isles; low, it bares a
  shoal walk and a cache that cannot be reached otherwise.
- *Foes by phase.* The Gale drives Stormcrows and kite pirates down to
  the road band (band-matched variants); the Still brings a rare out.
- *Happenings on the clock.* The balloon rides in on the Rising wind,
  Starfall comes in the Still; none repeats within one full cycle.
- *Reasons to return.* Timed runs down the Gale Ring rivers with a
  personal best at the start ring; a bounty rotation that refreshes
  each cycle; the chimes and caches counted in the journal.

*Check:* over 40 minutes the clock line passes through at least two
full cycles; at least two routes open and close, each seen from 100 m
away; the cloud top differs by at least 15 m between high and low; the
low-tide cache is reachable only at low; a second Gale Ring run shows
the first run's time as the best to beat.

**Source:** Driftwood R2 (M11 8): "a planet tide that exposes routes
('High tide, low in 2:55' under the minimap), roaming storm fronts,
timed happenings … the same route changes over time". Its weakness
is a warning: a six-minute stranding "turns a system into a chore",
so keep each phase useful. Media:
`~/projects/game-demos/driftwood-clean-room/docs/media/clips/README.md`
(the-tide-comes-in.mp4, 10 s: the sea pours back in in about 15 s).
Mossgate R3 (M11 7) adds course medals and personal bests as return
reasons.

### Borrow 5: A HUD that rests

Lifts **U3 4 → 6, U5 6 → 7**, and tidies the U4 notes.

**Build:** Show what changed, hide what did not.

- *At rest* (no foe within 25 m, full health, nothing changed for 5 s)
  only the minimap, one tracker line, the menu glyph and the thumb
  buttons show. Health, stamina, marks and level fade out 4 s after
  they stop changing and come back on damage, on stamina use or when
  they change; health is always up in a fight.
- *One toast slot.* One line at a time, 2.5 s each, queued; loot
  merges into one line ("+12 marks, 2 horns").
- *One chip* under the minimap that a happening takes over (its
  countdown and its count), instead of a card stacked under the
  tracker. Level-up and discovery banners sit in the top band and last
  2.5 s; nothing takes the middle.
- *The middle is the game's.* Between 30–70 % of the width and 22–75 %
  of the height only prompts, damage numbers, the crosshair and the
  waypoint; the Talk prompt hides while a foe is engaged.
- *Thumbs that never move.* Board, swap and aim keep fixed seats and
  appear or vanish in place; a tonic at 0 hides.
- *Desktop grows an MMO HUD:* a target frame (name, coloured level,
  health), a status row by her bars, and a small chat pane with tabs
  that fades when idle.

*Check:* a portrait still at rest shows at most four HUD groups; a
fresh 15-minute run never has more than one toast on screen; in 20
fight frames no panel sits inside the middle box; the thumb buttons'
seats are the same in walking, fighting, riding and aiming stills; on
desktop a targeted Cragram shows a target frame.

**Source:** Mossgate R3 (U3 7): "At rest only the book, tracker,
minimap and thumbs; HP and the large tracker fade in quiet legs and HP
comes up in combat; an event can take over the next-step slot".
Media: `~/projects/game-demos/mossgate-clean-room/docs/media/hud/README.md`
("Walking into the Hollow": health, experience and money "come up only
in a fight or when they change"). Desktop from Cratefall R3 (U5 8):
"hotbar with keybinds … a chat window with tabs, the tracker on the
right, a minimap with clock".

## 3. Projected scores

After the fix-first list and the five borrows. Only changed rows are
listed; the rest keep the review's score.

| Id  | Now | After | Why                                       |
|-----|----:|------:|-------------------------------------------|
| G6  |   6 |     7 | B1: hits no longer white out the foe      |
| W1  |   5 |     6 | Fix 2, 3; B1 first pulls; B3 rails        |
| W5  |   6 |     7 | Fix 4, 5, 6: Harrow beatable, no reset    |
| W9  |   5 |     6 | Fix 2 ends the grind; B4 phase changes    |
| W10 |   5 |     6 | B3 rails, no snags; fix 3, 12             |
| M1  |   4 |     6 | B2 riders, chat, townsfolk                |
| M2  |   5 |     7 | B1 con colours, "!" by level              |
| M4  |   6 |     7 | B2 chat; fix 9, 11                        |
| M6  |   5 |     6 | Fix 2: a 15-minute run reaches the board  |
| M7  |   4 |     6 | B1 cap, warnings, hittable flyers         |
| M9  |   5 |     6 | Fix 13 toggle; occluders remain           |
| M11 |   4 |     6 | B4 wind cycle, cloud tide, records        |
| M12 |   5 |     6 | Fix 4; B1, B3                             |
| A3  |   6 |     7 | B1 readable hits                          |
| A7  |   4 |     6 | B2 rounds, reactions, gestures            |
| U2  |   0 |     6 | Fix 1: a detailed loading screen          |
| U3  |   4 |     6 | B5 rests, one toast, clear middle         |
| U5  |   6 |     7 | B5 target frame, status row, chat pane    |
| U10 |   4 |     6 | B2 chat icon, badge, replies              |
| P4  |   4 |     5 | Fix 7, 12; B3 snags and rails             |
| P5  |   5 |     6 | Fix 8 confirmed, fix 7                    |
| P7  |   4 |     6 | Fix 14: a clean run to the victory card   |

| Cat | Now | After |
|-----|----:|------:|
| G   | 6.3 |   6.5 |
| W   | 6.5 |   6.8 |
| M   | 5.5 |   6.5 |
| A   | 5.9 |   6.3 |
| U   | 5.5 |   6.6 |
| P   | 5.3 |   6.0 |
| All | 5.8 |  6.45 |

U4 and P6 stay `?` until a real phone. M stays under 7 because combat
variety, the economy's long sink and the camera inside scenery are
untouched; P stays at 6 because plain block props and physics beyond
the marked routes remain.

## 4. Not this round

- The camera sits inside pillars, eaves and rocks in play (G4, M9): a
  spring arm that pulls in or fades near occluders is the next big
  lift, left out for size.
- Day, night and weather: the zone's own Look rules them out (golden
  hour forever); borrow 4 is the clock instead.
- Plain block props: glow-bridge pylons, Storm Crown pillars, the
  box-built crossbow, bare house walls (G2, P1).
- One warm grade from road to summit; bands differ by props, not light
  (G5).
- The hero wears one outfit from L1 to L12; gear shows only in hand
  (A1); the glaive passes through her head (P2).
- All NPCs share one body and face (A6).
- Rares share their base's silhouette; pirate crews are one humanoid
  (A4, W4).
- No arenas or wave fights beyond bounties, the raid and the dungeons
  (W6).
- Secrets are tallies, found by readout not by chance; caches pay
  generic materials (W8).
- A thin long sink: 2,152 marks idle at level 10; the balloon's rare
  goods are one tonic (M5).
- Synthesised audio only; no per-island ambience; the Crown shares the
  Heights' mood (M10).
- Slopes halve her speed (M8, A2).
- Minimap has no altitude cue (U6); no paper-doll character view (U8).
- Phone frame rate: 1.9 M triangles and 420 draw calls at Goatfell
  (P6) wait on the real iPhone.

```json
{"room": "Sky Reach", "slug": "sky-reach", "author": "opus",
 "review_sha": "7dfbbcf8ca594e8c840821921ae095557d98b773",
 "fix_first": ["A detailed loading screen", "Windglass step stalls",
               "Elite on the level-2 route",
               "Final boss resets on a fall and runs long",
               "Free Zephra marked optional but required",
               "Happenings fire during boss fights",
               "Storm Crown floor seam",
               "Mossback save loads below the world (confirm fix)",
               "Side quest replaces main quest in tracker",
               "Tracker and journal counts disagree",
               "Quest items in the sell list",
               "Balloon basket blocks the merchant",
               "Desktop right-click aim is a hold, not a toggle",
               "No clean level 1 to victory run; bot glide stall"],
 "borrows": [{"title": "Two at a time, and you see them coming",
              "criteria": ["M7", "M2", "A3", "G6", "W1"],
              "source": "Cratefall R3 (M7); Brasscap R2 (M2)"},
             {"title": "Kitewick on its rounds, and other riders in the sky",
              "criteria": ["M1", "A7", "U10", "M4"],
              "source": "Driftwood R2 (M1, U10); Mossgate R3 (A7)"},
             {"title": "Edges that hold",
              "criteria": ["W10", "P4", "W1", "M12"],
              "source": "outside"},
             {"title": "The winds turn",
              "criteria": ["M11", "W9"],
              "source": "Driftwood R2 (M11); Mossgate R3 (M11)"},
             {"title": "A HUD that rests",
              "criteria": ["U3", "U5"],
              "source": "Mossgate R3 (U3); Cratefall R3 (U5)"}],
 "projected": {"G": 6.5, "W": 6.8, "M": 6.5, "A": 6.3, "U": 6.6,
               "P": 6.0}}
```
