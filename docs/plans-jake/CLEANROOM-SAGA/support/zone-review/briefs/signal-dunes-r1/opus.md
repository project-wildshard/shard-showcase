# Signal Dunes, round 1 brief (opus draft)

> Written by: Claude (opus brief writer, blind to the other draft)

| Field      | Value                                              |
|------------|----------------------------------------------------|
| Room       | Signal Dunes (`signal-dunes`)                      |
| Review SHA | `5c253924807a27d7f932311493db604990b2aacf`         |
| Overall    | 5.94 (2 `?`: U4, P6)                               |
| G          | 6.00                                               |
| W          | 6.92                                               |
| M          | 6.25                                               |
| A          | 5.50                                               |
| U          | 5.50                                               |
| P          | 5.50                                               |
| Weakest    | A, U and P (5.50), then G (6.00) and M (6.25)      |
| Author     | opus                                               |
| Date       | 2026-12-08                                         |

Every category is under 7. The review's own verdict sets the order:
fights that are unfair before you are taught to fight, and a camera
that hides the hero, lift W and M the most. The borrows below aim at
those two first, then at the HUD (U), the missing social life (M, U)
and the town's still people (A). The game has not changed since the
review apart from save-file fixes, so every finding below still holds.

## 1. Fix first

Each item is broken today. Fix all of them before any borrow.

1. **No loading screen.** From the first tap to the title the player
   sees a flat dark brown page for 4 to 8 s, with no art, progress or
   words. Build a loading screen worth looking at: a still of the
   Salt Road at dawn with the Sleeper on the skyline, two or three
   lines of the zone's lore, one rotating practical tip, a progress
   bar with four to six named steps in the zone's own voice (for
   example "Laying the Salt Road", "Raising the dunes", "Lighting the
   lanterns of Lastwater", "The Sleeper settles") and one small toy to
   play while it loads (a lash to crack at a lip, or a kite to keep
   aloft). Hold it at least 2 s on a warm load so a tip can be read.
   **Check:** a throttled cold load shows the still, a tip, the toy
   and every named step ticking; no frame between the first paint and
   the title is a flat colour.
   *Source (strip): Cratefall R3 U2 8 (crate-stacking toy, lore, tips,
   per-part progress; `features/loading-*.jpg` in its media) and
   Driftwood R2 U2 8 (framed picture, skip-a-stone toy, named world
   steps).*
2. **The spawn is not safe.** On New Game, skitterers walk onto the
   wreck and kill an idle level-1 hero in about 40 s, before any
   control is taught. No hostile may reach the hero's start until the
   player has moved and the first fight is begun on purpose.
   **Check:** a fresh save left idle for 120 s takes no damage.
3. **A rare finback kills you inside the Singer ride,** which the
   main quest makes you take. No hostile may target the rider during
   that set piece. **Check:** ten forced rides of the mandatory step
   end with no damage taken.
4. **The camel stalls and throws you.** On open dunes it drops to
   0 to 0.5 m/s for 4 to 10 s (five times on one race leg) and throws
   the rider, and its default trot (5.5 m/s) is slower than running
   (6.4 m/s). It must never stall on a slope a person can walk up,
   never throw the rider except from a hit, and its trot must beat a
   run. **Check:** five laps of the Dry Run route with no stall over
   1 s and no throw; the trot measures at least 7 m/s.
5. **The Dry Run is offered too early and restarts badly.** Hask says
   "You rode Patience to the Erg and back" before you have mounted
   her, and after a death the race restarts with "Go!" while you stand
   on foot at the respawn pool. Offer it only after the first ride;
   on a death, end the race and restart it at the start line, mounted,
   with a countdown. **Check:** the offer never appears before a ride;
   a forced death mid-race puts you mounted at the line.
6. **Old Nettle's talk is hidden by his shop.** At his stall the shop
   prompt covers "Talk to Old Nettle", which the main quest needs.
   When a quest step waits on a person, talk wins; the shop is a
   choice inside the talk. **Check:** with the lash step active, the
   first prompt at his stall is Talk, every time.
7. **Gold pins point through walls.** The pin to Old Nettle points
   across the well into the back of his stall (four tries to find the
   way round), and the line out of Patience's pen points at the rails.
   Route the waypoint to the open side or the gate. **Check:** a
   player who follows the pin straight reaches Nettle and leaves the
   pen first try.
8. **Main-quest "Stop tracking" does nothing.** The journal offers
   the button but the main quest stays Tracked. Make it work, or don't
   offer it. **Check:** untrack the main quest and it leaves the
   tracker.
9. **Two waypoint distance labels overprint** when two quests share a
   target. Merge them into one label. **Check:** two quests on one
   person show one readable distance.
10. **Desktop right-click aim is a hold.** On a mouse it must toggle:
    one click in, one click out (a phone already toggles). **Check:**
    click and release, and the bow stays drawn in first person until
    the second click.
11. **The finale is shot from inside the boss.** The last camera of
    the fight ends inside the mountain's mesh. **Check:** the finale
    frames show the hero and the falling mountain from outside.
12. **The boss's roar is silent.** It asks for a sound the game does
    not have, twice, and warns in the console. **Check:** the roar
    plays at the wake and at the phase change; the console is clean.
13. **Old Clatter is gone after he kills you.** The elite vanishes
    from the world after a death to him. He must be back at his lair
    when you return. **Check:** die to him, respawn, walk back: he is
    there.

## 2. Five borrows, ranked

### Borrow 1: A first fight that is taught, and fights that stay fair

Lifts M7 5 → 7, W1 6 → 7, U11 6 → 7, M12 6 → 7 (with borrow 2).

**Build:** The desert should be deadly by its size and its storms,
never by five jackals at once on the first road.

- At most two enemies attack the hero at once, outside boss fights.
  The rest of a pack circles at 6 to 8 m, feints, hisses and waits for
  a slot; when one dies or flees, the next steps in. Skitterers, the
  jackal packs, raiders at the Rib Walk and Rusk's men all obey it.
- The level of a road's packs rises with distance from Lastwater: no
  pack more than one level above the quest that sends you there, and
  no pack over three bodies on the level 1 to 3 roads (the Salt Road
  jackals and their rare included).
- Every attack that can hit the hero from off screen draws its tell
  for at least 0.6 s, and the red edge warning shows before the hit,
  not with it. Elites' big blows have a 1 s or longer tell; no elite
  combo takes more than 40 % of a hero of the elite's own level from
  full.
- The wreck teaches the fight, once each, in one line, at the moment
  it matters: move (first second), attack (the first skitterer in
  reach), dodge (the first tell drawn on the sand), drink (health
  under half), lock on (the second foe). Each tip shows once per save
  and never again.

**Check:** a level-1 attack-only bot from New Game to Lastwater never
logs more than two attackers at once and keeps its lowest health over
40 %; a 15-minute fresh run logs each of the five tips exactly once;
a level-6 hero fighting Old Clatter takes no more than 40 % from one
combo.

**Source:** Cratefall R3 (M7 7, the only room at 7): "the game lets
one band-1 camp robot and at most two outdoor robots attack at once
(bosses aside), and this merge measured never more than one attacker
at level 1"; orange and red ground rings, a red edge arc for
off-screen hits. Its U11 7: "Each tip (Getting around, Fighting,
Skills, Night shift, Two weapons, Ranged weapons) appeared once, near
the action that needed it". Outside bar for the road bands (W10):
"the level band rising with distance from the hub, never a 7–9 pack
beside a 1–3 quest".

### Borrow 2: A camera that never hides the hero

Lifts G4 5 → 6, P3 5 → 6, P4 5 → 6, M12 (with borrow 1).

**Build:** A spring-arm camera that pulls in rather than passing
through anything, and that keeps the fight in frame.

- When a wall, awning, cart, palm or rock comes between the camera and
  the hero, the camera first fades that piece to about a quarter
  opacity within 0.15 s; if the camera itself would end inside
  geometry, the arm shortens smoothly (never a snap) and eases back
  out over about 0.4 s when it clears.
- In a fight, the camera turns so the hero and the locked target both
  stay inside the middle 70 % of the frame's width; a large foe (a
  golem, Old Clatter, a leg of the mountain) pushes the camera back
  and up rather than filling the frame.
- Scripted shots (the saddle banner, the wake, the finale, the Rock
  pull, the Undercroft hall) are checked against the meshes they stand
  in, and turn to face open space, not a side wall.

**Check:** a 12-heading orbit at five places (Old Nettle's stall, the
wreck's cart in the first fight, the lip of Lastwater Rock during the
pull, the Undercroft hall, the boss finale) never puts the camera
inside a mesh; in a 60 s recorded fight at the wreck and one at the
Glass Flats the hero is unblocked in at least 95 % of frames and the
locked foe on screen in at least 90 %.

**Source:** outside bar (no room reaches 7 on G4 or P4). The PS5-feel
order: "a camera spring arm that never ends up inside rock … the
camera pulls in rather than clipping through" (Breath of the Wild);
G4's bar: "the play camera never sits inside a wall, porch or tent; a
fight keeps the foe and the hero in frame". Closest in a room:
Driftwood R2 M9 8, "fight framing keeps the foe in view".

### Borrow 3: A HUD that rests

Lifts U3 4 → 6, U5 6 → 7 (with borrow 4); U4's measured action
budget (ten buttons to seven) moves toward its bar.

**Build:** At rest the screen belongs to the desert.

- At rest only these show: the menu glyph, the compass minimap, one
  objective line with its waypoint, and the thumb controls on a touch
  screen. Health, marks and water come up in a fight or when they
  change, and fade 4 s after.
- A fight shows at most seven thumb buttons: the primary and six
  more. Locked skills are hidden until learned (no padlocks). Riding
  shows the riding set only (gallop, dismount, the lash), and aiming
  shows the aiming set only.
- One toast slot, one line, 2.5 s, queued and never stacked. Level
  ups, discoveries and chapter titles go to a band at the top edge,
  never into the middle of the screen (30 to 70 % of the width, 22 to
  75 % of the height), and wait while a boss bar or a fight is on.
- A happening (the caravan under attack) takes over the objective
  line with its timer and the wagons' state, instead of adding lines
  under it; the main step comes back when it ends.

**Check:** a still at rest in Lastwater shows no more than the four
things above; health is hidden 5 s after the last hit; in a 15-minute
run no frame has two toasts at once and no banner's box crosses the
middle box; a fight's cluster counts seven buttons or fewer in
portrait and landscape.

**Source:** Mossgate R3 (U3 7, the only room at 7): "At rest only the
book, tracker, minimap and thumbs; HP and the large tracker fade in
quiet legs and HP comes up in combat; an event can take over the
next-step slot". Its media `hud/exploring-*.jpg`: "health, experience
and acorns come up only in a fight or when they change". The action
budget and the middle box are the rubric's U3–U5 anchors.

### Borrow 4: Other desert-folk, and a zone chat

Lifts M1 5 → 7 (with borrow 5), M4 6 → 7, U10 5 → 7, U5 6 → 7.

**Build:** Lastwater is the last well, so everyone who crosses the
dunes stops there. Let the player see them and hear them.

- Eight to ten named wanderers, each with a level and a calling in the
  zone's own words (a caravan guard, a salt prospector, a
  signal-hunter, a lash-dancer): for example "Sefa Orrin, 7,
  Lashwright". They walk between Lastwater, the Erg, the Wormgrave and
  the spires, fight skitterers and jackals at the roadsides, rest and
  drink at the Well-Pool, and ride camels in from the Salt Road. They
  never join the player's fight or take the player's loot.
- A "Nearby" list of up to four names with what each is doing
  ("hunting jackals by the wreck", "heading for the Red Gate").
- Zone chat: on a phone an icon with an unread badge; on desktop a
  small panel with zone, trade and system tabs. Lines come about every
  45 to 90 s, never repeat within 10 minutes, and react to what is
  really happening: the player's level up, smoke on the Salt Road when
  the caravan is attacked, the sandstorm front coming, a Singer
  breach, a rare seen, the Sleeper stirring in the late chapters.
- Four to six quick replies and emotes (a greeting, thanks, "on my
  way", "where?") that the wanderers answer by name within a few
  seconds; "where?" gets a bearing and a distance to the newest real
  sighting.

**Check:** in 15 minutes from a fresh save the player meets at least
three named wanderers in person, the chat logs at least eight lines
and at least four of them name a real event that happened; a quick
reply is answered within 5 s; opening chat clears the badge.

**Source:** Driftwood R2 (M1 8, the best): "A 'Crew nearby' list of
named sailors with levels and classes … doing things … Zone chat says
grats on your level, warns of storms, points out a shiny jelly and
jokes." Cratefall R3 U10 7 and its media `features/README.md`
("Simulated adventurers": a named, titled adventurer who never joins
the player's fights; "Zone chat": tabs, quick replies and emotes that
the adventurers answer). Mossgate R3 M1: "Asking 'where was it?' in
zone chat got a named reply with a bearing and a distance".

### Borrow 5: Lastwater at work

Lifts A7 4 → 6, A6 5 → 6, M1 (with borrow 4).

**Build:** The town's people should look and move like their jobs.

- Each named NPC works while you watch: Fenn pours water and hands a
  cup across, Hask leads a camel round the pen and brushes it, the
  smith hammers at the anvil, Old Nettle plaits a lash, Per turns a
  tablet under a lens, Tamsin walks the wall and looks out. Four to six
  porters and townsfolk walk loops between the market, the well and
  the gates, carry jars and bundles, and queue at stalls.
- At talk, the speaker turns to face the hero within 0.5 s and the
  talk shot frames the speaker's face above the text box (Imra must
  never talk with her back turned). Each named speaker has two or
  three talk gestures and one reaction at a hand-in (a nod, a raised
  cup, a clap on the shoulder).
- Each named NPC gets one shape that reads at talk distance without
  the nameplate: Hask's drover's crook, Per's scroll case and lens,
  Fenn's yoke of water jars, Nettle's coils of lash, alongside
  Tamsin's helmet and Imra's turban that already read.

**Check:** in 60 s in the plaza at least four people move 5 m or
more; in every main-quest talk the speaker faces the camera; each
named NPC can be named from a silhouette still with the nameplate
off; a hand-in plays its reaction.

**Source:** Mossgate R3 (A7 7, the only room at 7): "Travellers walk
through the yard and queue at shops, the talk shot reframes the
speaker, Wren and Teasel change expression and pose at hand-ins".
Its media `hud/README.md` ("Talking with Wren Tallow"): the camera
"frames the speaker above the box from the first frame". Driftwood R2
A6 7: givers "each have their own outline, role and dress".

## 3. Projected scores

After the fix-first list and the five borrows. Unchanged criteria
keep the review's score.

| Id  | Now | After | Why                                         |
|-----|----:|------:|---------------------------------------------|
| G4  |   5 |     6 | Borrow 2 camera                             |
| W1  |   6 |     7 | Safe spawn (fix 2), taught first fight (B1) |
| W10 |   5 |     6 | Pins round walls, Nettle prompt, camel      |
| M1  |   5 |     7 | Wanderers and chat (B4), town at work (B5)  |
| M4  |   6 |     7 | Chat exists; Stop tracking works            |
| M7  |   5 |     7 | Two attackers, tells, road bands (B1)       |
| M8  |   6 |     7 | Camel trots faster than a run, no stalls    |
| M9  |   6 |     7 | Desktop aim toggles                         |
| M12 |   6 |     7 | Fair fights and a clear camera              |
| A6  |   5 |     6 | One readable shape per named NPC (B5)       |
| A7  |   4 |     6 | Jobs, loops, facing, reactions (B5)         |
| U2  |   0 |     7 | Loading screen (fix 1)                      |
| U3  |   4 |     6 | Resting HUD (B3)                            |
| U5  |   6 |     7 | Desktop chat panel, quieter HUD (B3, B4)    |
| U10 |   5 |     7 | Chat icon, badge, replies (B4)              |
| U11 |   6 |     7 | Five fight tips once each (B1)              |
| P3  |   5 |     6 | No camera inside meshes (B2, fix 11)        |
| P4  |   5 |     6 | Camera pulls in; camel holds the rider      |
| P5  |   6 |     7 | The thirteen fixes                          |

| Category | Now  | After |
|----------|-----:|------:|
| G        | 6.00 |  6.17 |
| W        | 6.92 |  7.08 |
| M        | 6.25 |  6.92 |
| A        | 5.50 |  5.88 |
| U        | 5.50 |  6.80 |
| P        | 5.50 |  6.00 |
| Overall  | 5.94 |  6.47 |

U4 and P6 stay `?` until a real phone. A stays the weakest category:
only a model pass on the hero, the enemies and the townsfolk moves it
further.

## 4. Not this round

- Uzur-Tor is safe at range (zero damage through legs and heart); W5
  is already 7, so its threat waits.
- Con colours as a hue scale and grey or yellow "!" givers by level
  (M2 6).
- A day and night clock; the moods are set per chapter (M11 6).
- A character sheet with stat totals and a model view (U8 5).
- Box houses with black-slab windows, the empty Glass Flats, the boxy
  Marrow Spire base and the flat Cantor room (G1, G2, P1, P2).
- A "zone complete" card after the epilogue, and one human run from
  level 1 to the boss (P7 5).
- Town pacing: minutes 6 to 12 are back-to-back talks (W9 6).
- An arena or wave mode, and wagon state in the caravan defence (W6 6).
- Foot placement on slopes, the ledge-finish snap and the cape
  clipping (A2 5).
- The Singer reads as a dark smear up close; steering cues (A8, W12).
- Caches and tablets blend into pale sand; no hinted secret pulls you
  off the road (W8 7).
- Lightning over the Glass Flats barely reads (G6 6).
- Auto-equip takes the gear choice away (M5 7).

```json
{"room": "Signal Dunes", "slug": "signal-dunes", "author": "opus",
 "review_sha": "5c253924807a27d7f932311493db604990b2aacf",
 "fix_first": ["No loading screen", "Spawn not safe",
               "Finback kills the rider in the Singer ride",
               "Camel stalls, throws, trots slower than a run",
               "Dry Run offered early, restarts on foot",
               "Old Nettle's shop prompt hides his talk",
               "Gold pins point through walls",
               "Main-quest Stop tracking does nothing",
               "Waypoint distance labels overprint",
               "Desktop right-click aim is a hold",
               "Finale camera inside the boss",
               "Boss roar is silent",
               "Old Clatter gone after he kills you"],
 "borrows": [{"title":
              "A first fight that is taught, and fights that stay fair",
              "criteria": ["M7", "W1", "U11", "M12"],
              "source": "Cratefall R3"},
             {"title": "A camera that never hides the hero",
              "criteria": ["G4", "P3", "P4"],
              "source": "outside"},
             {"title": "A HUD that rests",
              "criteria": ["U3", "U5"],
              "source": "Mossgate R3"},
             {"title": "Other desert-folk, and a zone chat",
              "criteria": ["M1", "M4", "U10", "U5"],
              "source": "Driftwood R2"},
             {"title": "Lastwater at work",
              "criteria": ["A7", "A6", "M1"],
              "source": "Mossgate R3"}],
 "projected": {"G": 6.17, "W": 7.08, "M": 6.92, "A": 5.88, "U": 6.8,
               "P": 6.0}}
```
