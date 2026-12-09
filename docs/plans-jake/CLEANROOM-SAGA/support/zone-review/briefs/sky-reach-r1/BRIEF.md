# Round-1 brief: Sky Reach

> Written by: Claude (Opus 5.5, merger). Drafts by Claude (Opus 5.5)
> and Codex (GPT 6.2 sol), each blind.

- **Room:** Sky Reach (`sky-reach`), clean room,
  `~/projects/game-demos/sky-reach-clean-room`.
- **Review:** `ZR/cleanroom-sky-reach/REVIEW.md`, at SHA
  `7dfbbcf8ca594e8c840821921ae095557d98b773`. Since that SHA the
  room's game has changed only by save work (she always wakes on open
  ground, an Unstuck button, Mossback's lap lifted clear of rock) and
  media and docs.
- **Scores:** overall **5.8** (2 `?`): G 6.3, W 6.5, M 5.5, A 5.9,
  U 5.5 (U4 `?`), P 5.3 (P6 `?`).
- **Weakest categories:** P 5.3, then M and U at 5.5. Rows at 4 or
  under: U2 0, M1 4, M7 4, M11 4, A7 4, U3 4, U10 4, P4 4, P7 4.
- **Authors:** merged from `opus.md` and `codex.md`. **Date:**
  2026-12-08.

What to keep: the board, the wind rivers, the vents, the dive you
catch and riding Old Mossback (W7 8, M8 7, W12 8); Kitewick as a hub
(M3 8); the storybook golden-hour look and its title (G1 7, U1 8); the
deep content list (W2 8). What holds the room at 5.8 is a first
quarter hour that punishes and then stalls short of the board, fights
that break the two-attacker rule and hide their targets in white
flashes, edges with nothing to hold and a camera inside the scenery, a
Kitewick that stands still, and a HUD that never rests.

## 1. Fix first

Everything here is broken, scored 0–2, breaks one of Jake's rulings,
or is on the review's fix-first list, and comes before any borrow.

1. **The windglass step stalls the main quest.** The first gathering
   step (collect 5 windglass) stood at 2/5 after about 15 minutes in
   both review runs and at 0/5 after two minutes in the room's own
   notes. Its drops come from flyers a melee-only level-2 hero can
   barely reach, which often die over the void with the drop lost, and
   the marker sent players back to Goatfell when Orchard Steps was the
   practical place. It gates the board, the zone's whole promise.
   Make the credit sure: each of the first five eligible flyers killed
   on the step gives one, and a drop that falls over the void floats
   to the nearest ground or goes straight to the pack. Have the flyers
   dip into melee reach, teach the jump attack that hits them on the
   first pull, and point the marker at the nearest good spot. Move
   Oda's talk of shoving foes off edges to when Gust is unlocked.
   *Check:* a fresh level-2 hero with only the starting fan finishes
   the step in 4 minutes or less, three runs out of three, with no
   death, and hands the glass in to Tam.
2. **The opening route fights the player.** Four Cragrams rush the
   first job, Zephyrlings blow a level-1 hero off the first exposed
   bridge, and Old Butterhorn (an L4 elite) stands at the Goatfell vent
   landing where the marker sends a level-2 player, and kills them in
   seconds. Put the first pull beyond Oda's safe arrival area as at
   most two Cragrams pulled one at a time; stop flyers firing onto the
   two Orchard bridges and the vent landing; move Butterhorn to a side
   ledge in sight of the landing and leash him so he never comes onto
   it. *Check:* a level-1–2 hero who follows the marker from Westgate
   over both bridges, through Kitewick and up the vent to Goatfell is
   attacked on none of those travel legs and never by an elite;
   Butterhorn can be seen from the landing and must be walked to.
3. **More than two attackers at once.** Both reviewers faced four
   Cragrams, then three Zephyrlings, then four Gull deckhands, because
   melee and ranged foes draw from separate pools. Jake's rule is at
   most two. Count melee and ranged in one pool: at most two foes
   winding up or striking at once, and at most one in levels 1–3;
   bosses are excepted, their adds are not. The rest wait in
   character (Cragrams paw at a few metres, Zephyrlings bob at range,
   deckhands circle). A ranged foe on a ledge the hero cannot reach or
   answer with the gear she has there does not fire on her. *Check:* a
   bot that logs attackers every second through a fresh first 15
   minutes, a Gale Heights deck fight and a Cinder Gull crew fight
   records never more than two at once, and never more than one before
   level 4, bosses aside.
4. **There is no loading screen.** From the first byte to the
   title the player sees a flat peach fill for a 2 MB download. Build
   a detailed loading screen in the storybook style: a painted view of
   the Reach (Kitewick under an overhanging isle, the cloud sea below),
   the zone's name, a line of lore or a practical board or wind tip
   that changes every 5 s, and progress as named steps in the world's
   words ("Raising the islands", "Waking the wind rivers", "Hanging
   the bridges") with a bar, held through shader warm-up. A small
   thing to do while it loads (tap to send a paper kite up a gust) is
   welcome but second. *Check:* a slow cold load in portrait,
   landscape and desktop shows the painted screen within 0.5 s of the
   page opening, the steps advance at least four times, no frame
   between page open and title is a flat fill, and Begin or Continue
   comes only when ready.
5. **The final boss can't be finished.** A fall off the Storm Crown's
   rim resets Captain Vane Harrow's whole fight; his first phase still
   had 9,066 of 9,438 HP after a full exchange; "Free Zephra: shoot
   the three chain-locks" is tagged optional though Harrow stays
   untargetable until it is done. No reviewer beat him. Keep the
   fight's progress through a fall (she wakes at the arena's edge, his
   HP and phase kept); trim the first phase so a level-12 hero in the
   gear the quests and shops give lands it in about 2–3 minutes of
   steady play; mark "Free Zephra" required with a live 0/3 count.
   *Check:* from the start-of-last-quest save, an ordinary-input run
   beats Harrow and frees Zephra in under 10 minutes; a deliberate fall
   mid-phase returns her to the arena within 10 s with his HP
   unchanged; the tracker and journal show the lock step as required.
6. **Happenings and stale prompts land on fights.** "Old Mossback
   Sings" started during the final fight and put its card over the
   middle of the screen, and a "Talk" prompt stayed mid-screen through
   a fight. Hold every happening while a boss or elite fight is on and
   start it after; clear a Talk prompt the moment talk is unavailable.
   *Check:* across three boss fights no happening card or banner shows
   from pull to victory or defeat; pulling a foe while a Talk prompt
   shows clears the prompt within 0.5 s.
7. **A save on Mossback loaded her below the world.** Loading the Gale
   Heights save put her under the world in a dive and charged 113
   marks. The save work since the review is meant to stop this: confirm
   it, and repair only a case that still fails. *Check:* save while
   riding Mossback at four points of his lap, and load an older save
   made at his shrine; each wakes her standing on a deck or safe
   ground, with no dive, no fee and no lost progress.
8. **Snags on the marked routes.** A flat-looking seam on the Storm
   Crown plaza stops a straight walk to the Windheart, feet still
   cycling, until she jumps; the merchant balloon's basket blocks
   Bartleby's front, so he is reached only from the side; the hero and
   the board snag on Kitewick's stalls; the Gale Road runs through an
   island's flank; slopes cut a run to about half flat speed; and
   there is no marked way home from the Crown. Make the plaza one
   walkable surface, open the basket's front (a gangplank or a gap in
   the rail) with collision that matches what is drawn, let stalls and
   posts slide her past, lift the Gale Road clear of rock, let an
   ordinary slope carry a run at no less than 80 % of flat speed, and
   mark the glide from the Crown down to a lower shrine as a route
   leg. *Check:* a straight walk and run across the Crown plaza in
   four headings never stop for more than 0.1 s; walking straight at
   Bartleby from the dock's main approach reaches his Talk prompt;
   walking and boarding past every Kitewick stall never stops her for
   more than 0.3 s; the Gale Road ridden both ways never enters rock;
   the Crown's way down reaches a shrine without a dive.
9. **Bodies pass through each other.** The stowed glaive's shaft
   crosses her head, she clips into Tam and other NPCs, foes overlap
   her on knockback, and a Cragram fought from the top of a pillar.
   *Check:* a full fresh run with the glaive stowed shows no frame of
   the shaft inside her head; walking into Tam and two other NPCs
   stops her at their edge; a Cragram fight beside the Crown pillars
   keeps the Cragram on the ground.
10. **Desktop aim is a hold.** Right-click aim returns to the shoulder
    on release; Jake's ruling is a toggle. One click in, one click
    out, with the first-person blend kept, and holstering returns to
    the third-person view. *Check:* with the bellows crossbow drawn,
    right-click once and let go: first person holds; a second click
    returns to the shoulder; holster and redraw shows no stale aim.
11. **The tracker loses the main quest and miscounts.** Accepting a
    side quest replaces the main objective until it is retracked in
    the journal; once the tracker read "0/5" while the journal read
    "2/4" steps; long tracker lines thin out over bright sky and the
    "held" line wraps a single word in landscape. Keep the main step
    tracked unless the player picks another; one source of truth for
    both counts; a backing behind the tracker text. *Check:* accept
    Ora's and Dell's side quests in turn: the main step stays tracked;
    across a fresh run to the board every tracker count equals the
    journal's; the longest tracker line reads in landscape against
    open sky with no lone word on a row.
12. **The shop buys quest items.** The sell list offers windglass,
    which would undo the step. Quest items never appear in a sell
    list. *Check:* with 2/5 windglass in the pack, the Sell tab at
    every vendor does not list it, a horn still sells for its shown
    price, and the count stays 2/5.
13. **No clean run from level 1 to the victory card exists.**
    The only full run was a bot that died about ten times, took five
    dev tonic grants and had a save repaired by hand, and the bot
    stalls about 90 s at the Sunken Belfry glide stage. After items
    1–5, give the Belfry descent a readable launch point and landing
    cue, then run it. *Check:* a fresh level-1 save, no dev grants,
    teleports or save edits, played by the bot or by hand on ordinary
    inputs, reaches "The winds return" with its stats; a death and a
    Continue on the way return her to a shrine with the fee paid and
    quest progress kept, and the finished save reopens at the end.

## 2. Five borrows, ranked

### Borrow 1: Fights you can read and answer

Lifts **M7 5 → 6** (after fix 3), **M2 5 → 7, G6 6 → 7, A3 6 → 7,
A5 6 → 7, W5 6 → 7** (with fix 5).

**Build:** Every foe tells you what it is about to do, from where, and
how dangerous it is, and every hit leaves the foe visible.

- *One tell per type.* A Cragram lowers its horns before its charge
  line fills; a Zephyrling pinches into a tight spiral before its gust;
  a Gull gunner braces and sights before the shot; a deckhand raises
  his blade. Each commit has a ground shape (a line, a cone or a ring)
  and a wind-up of at least 0.5 s for ordinary foes and 1.4–2.2 s for
  a blow that can kill or throw her off an edge.
- *Warnings from off screen.* A foe winding up outside the view puts a
  warm arc on the screen edge on its side at least 0.5 s before the
  hit, with time to reach cover from a gunner's shot.
- *Flyers you can hit.* Every flyer on the road band swoops into melee
  reach after each volley and stays there at least a second, and a
  one-line hint says so the first time she fights one.
- *Hits you can see through.* A struck foe flashes in a warm tint or a
  rim of light, never a white bloom over its body; dust and puffs are
  smaller, fainter and shorter, so its outline stays in every frame
  (Butterhorn, Bosun Grask, the Echoing Warden and Zephra included).
- *Read the fight before it starts.* Nameplate levels are coloured by
  the gap to her level: grey (5 or more below), green, yellow (level),
  orange (2–3 above), red (4 or more above, or an elite above her).
  "!" givers are yellow at her level and grey far below it, on the
  minimap and the map.
- *A boss you can answer.* Harrow's missed long sweep catches his fan
  in the stone for a two-second opening; his phase change has its own
  pose; each of Zephra's three locks shows its hit and its release.

*Check:* in portrait, dodge and answer each of the three road and deck
tells once, including one off-screen shot: every hit landed from
outside the view was preceded by an edge arc (100 %). In ten frames of
a glaive hit on a Cragram its outline shows in all ten. An L2 hero
sees Butterhorn's plate in red. In Harrow's fight two dodged sweeps
give two visible damage windows, and a clean level-12 attempt with
earned gear finishes in 3–5 minutes.

**Source:** Cratefall R3 (M7 7, W5 8): "the game lets one band-1 camp
robot and at most two outdoor robots attack at once (bosses aside) …
Orange and red ground rings telegraph attacks, a red edge arc warns of
off-screen hits … elites and the Titan each ask for a specific answer
(… strike the planted fist)"; the Titan run took 221 s, "every killing
blow on screen with a 1.4 to 2.2 s tell". Media:
`~/projects/game-demos/showcase-zone-clean-room/docs/media/combat/README.md`.
Con colours and "!" by level from Brasscap R2 (M2 7): "plates show
each foe's level with con colours, the minimap and map show yellow '!'
givers and '?' turn-ins".

### Borrow 2: Kitewick on its rounds, and other riders in the sky

Lifts **M1 4 → 6, A7 4 → 6, U10 4 → 6, M4 6 → 7.**

**Build:** Make the Reach feel shared and the village lived in.

- *Fellow riders.* 6–8 named riders, each with a level and a weapon
  ("Pell, 7, glaive"), who come in by the gate roads, cross on boards,
  fight at the camps, hand in at Kitewick and turn up at happenings.
  In Kitewick and on the road isles 2–4 are in sight within 60 m at
  any time. A "Riders nearby" list, one tap from the minimap, names
  them and what they are doing ("riding the Gale Ring", "after
  Goldhorn"). Two are local board couriers with visible jobs: one
  carries a parcel between the dock and the market, the other rides
  the wind toward Goatfell and back.
- *Zone chat, light.* An icon with an unread badge, never a standing
  panel on the phone. Lines come from the riders and the village and
  are tied to what is happening: grats on her level, "The balloon's in
  at the Sky Dock", a rare sighted with where, a courier landing, a
  joke. 4–6 quick replies (Thanks, Where?, On my way, Wave, and a
  question about the wind) get an answer within a few seconds; "Where?"
  answers with a bearing and a distance to a real place. At most one
  line per 30 s in quiet play, and no line repeats within 15 minutes.
- *Townsfolk on rounds.* At least 6 of the 16 named folk get a round on
  a repeating clock with a job at each stop: Corwin walks the dock
  checking the manifest and the moorings, Tam goes from bench to test
  stand and adjusts a board, Ora walks the chime line, Ilse carries
  fans to her stall. Add 6–10 unnamed villagers (kite flyers, porters,
  children) walking between the square, the dock and the stalls, and
  queueing at a shop she is in. A named NPC she walks up to stops and
  turns to her within 2 s, so the hub still works.
- *Reactions.* Folk look up and point when the balloon or Mossback
  passes, cheer when a happening is won, step back when a fight comes
  near; a giver at a hand-in makes a gesture of their own (a clap, a
  bow, a hand on the heart), not the idle loop.

*Check:* two minutes waiting on the dock without talking shows Corwin
and Tam each change station and do their job, one courier leave and
one arrive, and the badge update; five minutes on Kitewick square
shows at least 3 riders and 6 villagers move; a fresh 15-minute run
raises the chat badge at least 3 times; "Where?" after a sighting
gives a direction and a distance; three hand-ins show three different
gestures.

**Source:** Driftwood R2 (M1 8): "A 'Crew nearby' list of named
sailors with levels and classes … doing things … folk at their trades,
and Nana and Pip moving on their rounds. Zone chat says grats on your
level, warns of storms, points out a shiny jelly and jokes"; its
U10 7: "Chat is an icon with an unread badge in touch mode, with six
quick replies that get answered". Mossgate R3 (A7 7): "Travellers walk
through the yard and queue at shops … Wren and Teasel change
expression and pose at hand-ins". Media:
`~/projects/game-demos/mossgate-clean-room/docs/media/zone/README.md`.

### Borrow 3: Sky roads that hold, and a camera that stays out of the rock

Lifts **W10 5 → 7** (with fixes 2 and 8), **P4 4 → 6** (with fixes 8
and 9), **G4 6 → 7, M9 5 → 7** (with fix 10), **M12 5 → 6** (shared).

**Build:** Keep falling the danger, but only where the player chose
the edge, and keep the view outside the world.

- *Rails where the road runs.* Every rope bridge on a marked route gets
  rope hand-lines both sides, and every path within 2 m of a long drop
  gets a kerb, low wall, hedge or fence in the world's own kit (rope
  on bridges, stone kerbs on the road isles, timber on the docks).
  Glow bridges stay board-only and bare, as the world says. A rail
  stops a walk and a knockback; a jump clears it. Marked board and
  glide launches stay open for a deliberate drop.
- *Arena rims.* Every elite and boss arena gets a lip or, on the Storm
  Crown, a cyan wind wall between the pillars while the fight is on: a
  knockback cannot carry her over; she leaves only by jumping on
  purpose.
- *Knockback with a tell.* Only a telegraphed elite or boss blow can
  throw her off an open edge; an ordinary hit moves her at most 1.5 m.
- *A fall before the board costs little time.* Until she owns the
  board, a fall from the road band is caught by Kitewick's kite-nets or
  an updraft and sets her down at the bridgehead she last stood on,
  for a small fee. After the board, the dive and catch are the danger,
  as now.
- *A landmark on every leg.* Each marked leg is drawn forward by one
  thing seen from player height: Kitewick's roofline between the
  bridge posts, the vent pennant above Goatfell, the Windheart through
  the Crown's ring.
- *A camera that pulls in.* When a wall, eave, net, mast, rock or
  pillar comes between the camera and the hero, the view eases in
  toward her, and anything still in the way fades, so she, the next
  foe and the next landing stay in frame. In first person, aim never
  starts facing a flat wall.

*Check:* a bot walks every main-quest leg from Westgate to the Storm
Crown and takes 50 scripted ordinary-foe knockbacks on railed bridges
and arena rims: zero knock-offs. A fall before the board has her back
at the fall point in 30 s or less. A deliberate dive at a marked launch
still drops and can be caught on the board. A full camera orbit at
Kitewick's stalls, the Cinder Gull's rigging and nets, and the Crown
pillars never shows the inside of a solid, and a first-person aim at
the Gale Shrine shows the target, not a wall.

**Source:** the outside bar (no zone reaches 7 on W10, G4 or P4).
Catalogue, W10: "a railed or blocked lethal edge wherever a path runs
beside it, no snag on a waymarked route"; G4: "the play camera never
sits inside a wall, porch or tent; a fight keeps the foe and the hero
in frame"; P4: "a camera spring arm that never ends up inside rock …
nothing you walk on snags, and the camera pulls in rather than
clipping through". Closest today, Brasscap R2 (W10 6): "the Longrope
deck was crossed end to end without a fall". The toggle from
Driftwood R2 and Mossgate R3 (M9 8).

### Borrow 4: A HUD that rests

Lifts **U3 4 → 6, U5 6 → 7, U11 6 → 7**, and tidies the U4 notes.

**Build:** Show what changed, hide what did not.

- *At rest* (no foe within 25 m, full health, nothing changed for 5 s)
  only the minimap, one next-step chip under it, the menu glyph and
  the thumb buttons show. Health, stamina, marks and level fade out
  within 4 s of leaving a fight or of their last change, and come back
  on damage, on stamina use or when they change; health is always up
  in a fight.
- *One toast slot.* One line at a time, 2.5 s each, queued; loot merges
  into one line ("+12 marks, 2 horns"), and the latest loot is still
  in the bag. Discovery, rewards and one-time lessons share this slot.
- *One chip.* A happening the player joins takes over the next-step
  chip (its countdown and its count) until it ends, then the tracked
  quest returns; no card stacks under the tracker. Level-up and
  discovery banners sit in the top band for 2.5 s; nothing takes the
  middle.
- *The middle is the game's.* Between 30–70 % of the width and 22–75 %
  of the height only prompts, damage numbers, the crosshair, warnings
  and the waypoint; in landscape the waypoint never overlaps the
  health bar and foe names never run over the tracker.
- *Thumbs that never move.* Attack, board, swap and aim keep fixed
  seats in both phone orientations and appear or vanish in place; a
  tonic at 0 leaves its seat empty.
- *Lessons once.* The board and the jump attack each get one short
  hint, on the first chance to use them, and never again.
- *Desktop grows an MMO HUD:* a target frame (name, level in its con
  colour, health), a status row by her bars, and a small chat pane
  with tabs that fades when idle.

*Check:* a portrait still at rest shows at most four HUD groups; in
portrait, landscape and desktop, walk through Kitewick, join a
happening, take loot in a fight and leave it: one chip and never more
than one toast on screen, the quest step returns, and health fades on
time. In 20 fight frames no panel sits inside the middle box; the thumb
seats are the same in walking, fighting, boarding and aiming stills;
the second board crossing shows no repeat lesson; on desktop a
targeted Cragram shows a target frame.

**Source:** Mossgate R3 (U3 7): "At rest only the book, tracker,
minimap and thumbs; HP and the large tracker fade in quiet legs and HP
comes up in combat; an event can take over the next-step slot". Media:
`~/projects/game-demos/mossgate-clean-room/docs/media/hud/README.md`.
Its weakness (loot lines stacked three deep) is why the one-slot rule
comes from the bar, not from it. Desktop from Cratefall R3 (U5 8):
"hotbar with keybinds … a chat window with tabs, the tracker on the
right, a minimap with clock".

### Borrow 5: A board in hand in the first fifteen minutes

Lifts **W1 5 → 7** (with fixes 1 and 2), **W9 5 → 6, M6 5 → 7** (with
fix 1), **M12** (shared).

**Build:** The zone's promise is flight; let the player feel it
early, then earn it.

- *A short opening loop.* Oda's first job and Maren's hand-in stay a
  short fight-and-reward loop that lands level 2 inside five minutes.
- *A loaned board.* At that hand-in Tam lends a practice board for one
  30–45 s crossing at Kitewick: one cyan wind ribbon and two cloth wind
  socks mark the line, and a landing apron under the last bend drops a
  miss back into practice, not into the clouds.
- *Then earn it.* The windglass hunt follows; the permanent board and
  the first real wind-road crossing are its payoff, with the next
  destination in view at the landing.
- *Ebb and flow.* Put a quiet leg between the hunt and that crossing
  where the player looks down over the cloud sea, and an authored
  flight reveal on the first real crossing.

*Check:* on two fresh 15-minute runs, timed by the game clock, the
first hand-in comes within five minutes, the practice crossing within
seven, and each run ends with the permanent board, a finished
crossing and the next destination visible. Counting only new things,
a new sight, sound or reveal comes every 20–40 s on average, a
playable interaction every 1–2 minutes, and at least two set pieces
(the practice crossing and the first real one).

**Source:** Brasscap R2 (W1 7, W9 7, M6 7): "a knife hunt to a payout
and a borrowed gun, the gun on a fence before facing shooters, then
level 4"; "both played openings landed a first fight, a collectible, a
hand-in and level 2 in the first minutes"; W9 "a notice about every
30 s, an interaction every 60 to 90 s, four set pieces in 12 minutes".

## 3. Projected scores

After the fix-first list and the five borrows. Only changed rows are
listed; the rest keep the review's score.

| Id  | Now | After | Why                                        |
|-----|----:|------:|--------------------------------------------|
| G4  |   6 |     7 | B3 camera pulls in; landmarks per leg      |
| G6  |   6 |     7 | B1 hits no longer white out the foe        |
| W1  |   5 |     7 | Fix 1, 2; B5 loaned board, short loop      |
| W5  |   6 |     7 | Fix 5, 6; B1 boss opening                  |
| W9  |   5 |     6 | Fix 1 ends the grind; B5 paced opening     |
| W10 |   5 |     7 | B3 rails, rims, landmarks; fix 2, 8        |
| M1  |   4 |     6 | B2 riders, chat, townsfolk                 |
| M2  |   5 |     7 | B1 con colours, "!" by level               |
| M4  |   6 |     7 | B2 chat; fix 11, 12                        |
| M6  |   5 |     7 | Fix 1; B5 board by the 15-minute mark      |
| M7  |   4 |     6 | Fix 3 cap; B1 tells, arcs, hittable flyers |
| M9  |   5 |     7 | Fix 10 toggle; B3 camera out of the rock   |
| M12 |   5 |     6 | Fix 5; B3, B5                              |
| A3  |   6 |     7 | B1 readable hits                           |
| A5  |   6 |     7 | B1 one tell per type                       |
| A7  |   4 |     6 | B2 rounds, reactions, gestures             |
| U2  |   0 |     6 | Fix 4: a detailed loading screen           |
| U3  |   4 |     6 | B4 rests, one toast, one chip              |
| U5  |   6 |     7 | B4 target frame, status row, chat pane     |
| U10 |   4 |     6 | B2 chat icon, badge, replies               |
| U11 |   6 |     7 | B4 lessons once; fix 1 teaches flyers      |
| P4  |   4 |     6 | Fix 8, 9; B3 rails, camera                 |
| P5  |   5 |     6 | Fix 7 confirmed                            |
| P7  |   4 |     7 | Fix 13: a clean run to the victory card    |

| Cat | Now | After |
|-----|----:|------:|
| G   | 6.3 |   6.7 |
| W   | 6.5 |   7.0 |
| M   | 5.5 |   6.5 |
| A   | 5.9 |   6.4 |
| U   | 5.5 |   6.7 |
| P   | 5.3 |   6.3 |
| All | 5.8 |   6.6 |

U4 and P6 stay `?` until a real phone. M stays under 7 because the
world never changes on its own (M11 4) and combat is still mostly one
open-field brawl; P stays near 6 because of plain block props, the
halftone dither and the simple NPC faces. W10, G4 and P4 are bars no
zone has reached; treat their 7s and 6 as the top of the range.

## 4. Not this round

- A world clock: the wind as the zone's clock (Still, Rising, Gale,
  Turning, about 20 minutes), routes that open and close with it and a
  cloud tide that bares a shoal walk, with timed Gale Ring runs and a
  bounty rotation (M11 4, the next borrow after these five).
- Day, night and weather: the zone's own Look rules them out (a golden
  hour forever).
- The kite-raid happening does not hold its ground like the others
  (the room's own notes; not in the review).
- Plain block props: glow-bridge pylons, Storm Crown pillars, the
  balloon basket's look, the box-built crossbow, bare house walls (G2,
  P1).
- One warm grade from road to summit; bands differ by props, not light
  (G5).
- One outfit from L1 to L12 (A1); all NPCs share one body and face
  (A6); rares share their base's silhouette and the pirate crews are
  one humanoid (A4, W4).
- No arenas or wave fights beyond bounties, the raid and the dungeons
  (W6).
- Secrets are tallies found by readout, not by chance; caches pay
  generic materials; no rumours or collectible chains (W8).
- A thin long sink: 2,152 marks idle at level 10; the balloon's "rare
  goods" are one tonic; selling is one item per tap (M5, U10).
- Synthesised audio only, no per-island ambience, the Crown shares the
  Heights' mood (M10).
- Minimap has no altitude cue (U6); no paper-doll character view (U8).
- Phone frame rate and heat on a real iPhone (1.9 M triangles and 420
  draw calls at Goatfell) (P6); a hosted play link.

## Where the drafts differed

- **Fifth borrow: board in the first 15 minutes (Codex) over the wind
  cycle (Opus).** Kept the board. The review's top gap is the first
  15 minutes and its verdict names the opening, while M11 is in none
  of its top ten gaps. Both lift M by about two row-points, but the
  board also lifts W1, W9 and W12's "the opening sells flight long
  before the board is in your hands". The wind cycle leads "Not this
  round".
- **Attack cap: fix-first (Codex) or borrow (Opus).** Put the
  two-attacker cap in fix-first (item 3): it breaks Jake's rule, as
  the aim toggle does. Opus's smaller first pulls went into fix 2; the
  tells, arcs and readable hits stay a borrow.
- **Con colours: borrow 1 (Opus) or not this round (Codex).** Kept in
  borrow 1: M2 is 5 and the bar is concrete and cheap.
- **Boss opening (Codex borrow 2).** Folded into borrow 1; Opus's
  "keep progress through a fall" and Codex's "Free Zephra required"
  are joined in fix 5.
- **Camera (Codex fix 6 and borrow 3; Opus "Not this round").** Moved
  into borrow 3: the P4 and G4 outside bars both name a camera that
  pulls in, and it lifts M9 too. Codex's body intersections stayed in
  fix-first (item 9).
- **Fall-catch nets and arena rims (Opus only).** Kept in borrow 3;
  the review names minutes of walking back after a fall and a boss
  reset by a rim fall.
- **Fellow riders, chat amount (Opus 6–10 riders; Codex two couriers
  at one dock).** Joined: 6–8 riders of whom two are Codex's couriers,
  with Codex's Corwin and Tam rounds inside Opus's townsfolk.
- **Touch slots (Codex fix 13; Opus inside borrow 5).** Kept inside
  borrow 4 (the HUD): it is the same HUD-shape work.
- **Slopes and the Gale Road (Codex fix 5).** Kept in fix 8; the
  review records both (M8, A2, W10).
- **Stale Talk prompt (Codex fix 8).** Kept in fix 6 (U3 in the
  review).
- **Kite Raid holding its ground (Codex fix 8).** Dropped from
  fix-first: the review does not record it (only the room's own notes
  do). Listed in "Not this round".
- **Desktop target frame and chat pane (Opus borrow 5).** Kept in
  borrow 4 for U5.
- **Projections.** Recomputed for this five; higher than either draft
  (6.45 Opus, 6.55 Codex) because the merge carries both the camera
  and the early board.

```json
{"room": "Sky Reach", "slug": "sky-reach", "author": "merged",
 "review_sha": "7dfbbcf8ca594e8c840821921ae095557d98b773",
 "fix_first": ["Windglass step stalls the main quest",
               "Opening route fights the player; elite on the L2 route",
               "More than two attackers at once",
               "No loading screen",
               "Final boss resets on a fall, runs long, Free Zephra marked optional",
               "Happenings and stale Talk prompts land on fights",
               "Mossback save loads below the world (confirm fix)",
               "Snags on marked routes: Crown seam, balloon basket, stalls, Gale Road, slopes, way home",
               "Bodies pass through each other",
               "Desktop right-click aim is a hold, not a toggle",
               "Tracker loses the main quest and miscounts",
               "Quest items in the sell list",
               "No clean level 1 to victory run; Belfry glide stall"],
 "borrows": [{"title": "Fights you can read and answer",
              "criteria": ["M7", "M2", "G6", "A3", "A5", "W5"],
              "source": "Cratefall R3 (M7, W5); Brasscap R2 (M2)"},
             {"title": "Kitewick on its rounds, and other riders in the sky",
              "criteria": ["M1", "A7", "U10", "M4"],
              "source": "Driftwood R2 (M1, U10); Mossgate R3 (A7)"},
             {"title": "Sky roads that hold, and a camera that stays out of the rock",
              "criteria": ["W10", "P4", "G4", "M9", "M12"],
              "source": "outside"},
             {"title": "A HUD that rests",
              "criteria": ["U3", "U5", "U11"],
              "source": "Mossgate R3 (U3); Cratefall R3 (U5)"},
             {"title": "A board in hand in the first fifteen minutes",
              "criteria": ["W1", "W9", "M6", "M12"],
              "source": "Brasscap R2"}],
 "projected": {"G": 6.7, "W": 7.0, "M": 6.5, "A": 6.4, "U": 6.7,
               "P": 6.3}}
```
