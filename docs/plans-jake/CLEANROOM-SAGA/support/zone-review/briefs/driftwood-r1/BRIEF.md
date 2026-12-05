# Round-1 brief: Driftwood

> Written by: Claude (Opus 5.5, merger). Drafts by Claude (Opus 5.5)
> and Codex (GPT 6.2 sol), each blind.

- **Room:** Driftwood Isle (clean room), slug `driftwood`, repo
  `~/projects/game-demos/driftwood-clean-room`.
- **Review:** `cleanroom-driftwood/REVIEW.md` (merged, 2026-12-01), of
  room SHA `8e44c79f7d6ca7f9954bc94d54827b458733c680`. The room has not
  changed in `src/` since; its HEAD (`6fb04cf`) adds docs and media
  only.
- **Scores:** overall **5.80**; G 6.67, W 6.25, M 5.42, A 6.25, U 4.90
  (U4 `?`), P 5.33 (P6 `?`).
- **Weakest:** U 4.90, P 5.33, M 5.42; all six are under 7. The weakest
  rows: U2 0, U10 2, W10 3, then 4s on M1, M4, M5, A7, U3, P4, P5.
- **Catalogue:** rebuilt 2026-12-04 (Brasscap R2, Cratefall R3, Pine
  Hollow R2, Mossgate R2).
- **Author:** merged. **Date:** 2026-12-05.

The review's verdict: plenty of content, held back by friction. A shop
that never opens, menus and talk that let you die in an unsafe camp, a
walled-off first quest, a 1.6 m lookout step, a summit nobody walked
to, five-foe pile-ons, and no sign of anyone else at sea. So the
fix-first list is long, and the borrows go to fairness, presence,
traversal, the HUD and a reason to spend.

## 1. Fix first

All of this comes before any borrow. Each item says what is wrong,
where a player meets it, and the check that shows it is fixed.

### F1. The shop never opens

- **Lifts:** U10 2, M3 5, M4 4, M5 4.
- **Wrong:** "Let me see your wares" at Nana Koa, Odessa or Granny Wren
  shows one line and "Done". The shop panel never opens, so no player
  can buy or sell, and sand dollars have no use.
- **Where:** Castaway Camp in the first minutes (Nana offers it), then
  Port Barnacle and Stiltwick.
- **Fix:** Every vendor's wares option opens the shop at once on Buy,
  with Sell beside it. Leaving returns to the talk or the world.
- **Check:** From a fresh save, through ordinary dialogue taps only,
  open all three shops. At Nana buy a coconut for 12 and sell it for 6;
  the purse and bag change by exactly the shown price, and still match
  after a reload. Leave and walk away on touch and keyboard.

### F2. There is no loading screen

- **Lifts:** U2 0.
- **Wrong:** While the game loads, the screen is a flat dark-blue fill
  with no logo, art or progress.
- **Where:** Every first load, before the title.
- **Fix:** A detailed loading screen painted from the first frame,
  before any script runs: a cutaway of an island under the ringed
  planet with the glowing Dry Deep beneath the sea, the gold Driftwood
  Isle lettering, one lore line that changes per load, one practical
  tip, and a progress bar through named stages in the island's words
  (raising the tide, lighting the lighthouse, waking the Dry Deep). It
  cross-fades into the live title.
- **Check:** On a throttled slow-4G cold start, no frame shows the bare
  fill for more than 100 ms, at least three stage names appear in
  order, and the hand-off to the title has no flash, in both phone
  orientations and on desktop.

### F3. Menus and talk let you die; death leaves talk open

- **Lifts:** P5 4, M7 5, W1 5, U7 6, U8 5.
- **Wrong:** The map, bag, journal, settings and dialogue don't pause.
  One player lost 39 HP with the map open; both reviewers died mid-talk
  at camp. A death screen drew over an open dialogue, and a Nana
  dialogue survived respawn and blocked movement.
- **Where:** Castaway Camp in the first five minutes, then anywhere.
- **Fix:** Any full-screen panel or conversation pauses the world and
  its clock. Dying closes open talk first; no panel survives respawn,
  and the stick moves the hero on the first input.
- **Check:** Open each panel and a conversation beside a foe mid
  wind-up and wait 30 s: HP is unchanged, and closing resumes cleanly.
  Die with a dialogue open: respawn shows one death screen, no
  dialogue, and immediate movement.

### F4. The camp kills you in the opening

- **Lifts:** W1 5, M3 5, M7 5.
- **Wrong:** Jellies and gulls chase the hero into Castaway Camp, storm
  lightning hits for 20 HP a strike there, and Feeding Frenzy runs its
  gull waves through the camp, so the bounty board and Nana get you
  killed.
- **Where:** Castaway Camp and its beach, minutes 0 to 8; the same rule
  for Stiltwick, Port Barnacle and Lanternroot.
- **Fix:** Each settlement is a safe circle about 25 m across its plaza.
  Chasers give up at the edge, walk home and heal; lightning never
  strikes inside; no happening sends foes through it (Feeding Frenzy
  plays on the gull shore beyond camp). Outside, a foe chases at most
  30 m from where it stood.
- **Check:** Lure a pack to the board during a storm and during a
  Frenzy: zero damage inside. A gull pulled to the edge turns back
  within 2 s. A fresh 15-minute hand run and a walker bot run have zero
  deaths inside any settlement.

### F5. The camp is walled off from its first quest

- **Lifts:** W10 3, W1 5, W9 5, P4 4.
- **Wrong:** A cliff walls the camp from the crab meadow; the only way
  down is an east ramp, and the first waypoint points through a bank.
  The hero also catches on the shop counter.
- **Where:** Nana's first task, about 30 s after washing ashore.
- **Fix:** A wide, plainly walkable way (a sand ramp or plank steps)
  from camp down to the meadow on the waypoint's line, or a waypoint
  that leads to the head of the ramp first. Smooth the counter edge.
- **Check:** A walker bot that never jumps holds forward on the
  waypoint from the camp fire and reaches the first crab in 40 s or
  less, with no stall over 2 s, and walks back the same way. Walking
  along the counter never stops the hero.

### F6. The lookout's first step is 1.6 m high

- **Lifts:** W10 3, M8 6, P4 4, P2 6.
- **Wrong:** The first stair step sits 1.6 m above the slope. Walkers
  end up under the deck; the only way up is an aligned, held double
  jump nothing teaches.
- **Where:** The lookout above camp, minutes 3 to 7.
- **Fix:** The first step at most 0.4 m above the ground and no riser
  higher after it, with grounded treads and landings; close off the
  space under the deck.
- **Check:** A walker bot climbs from the slope to the vista and the
  zipline holding forward with no jump, at walk and run, and walks
  back down. Nothing can stand beneath the deck.

### F7. Nobody can walk to Keeper Fitch, and he says Nana's line

- **Lifts:** W10 3, W3 7, P5 4, P7 6, P2 6.
- **Wrong:** Neither reviewer found a walk route to the Lighthouse Rock
  summit, where Fitch waits as a main-quest step: a soft lock on foot.
  Once there, his idle line is Nana's ("Lighthouse Rock is north of
  here...").
- **Where:** Lighthouse Rock, right after the plank tour (about minute
  11 to 15).
- **Fix:** One visible way up from a usable landing: steps cut into the
  rock, a rope rail on the sea side, and a lamp or painted marker at
  every turn so the route reads from the water. The waypoint points at
  each turn before the summit. Give Fitch idle lines of his own, about
  his dark lamp and his rock.
- **Check:** A walker bot goes from the landing to Fitch in 90 s or
  less with no teleport and no stall over 2 s, hands in, and walks back
  down. A hand run does it first try. No Fitch line gives directions to
  where you stand, before or after hand-in.

### F8. The wreck and the pirate ship only work when forced

- **Lifts:** P7 6, P5 4, W5 7.
- **Wrong:** The run to the ending needed a helper to force escaping
  the Marigold and boarding Captain Scuttle's ship. Entering the
  Marigold before its quest spawns Rustjaw, a boss by accident.
  Nobody has fought Scuttle by hand.
- **Where:** The Marigold on the bared reef (minute 10 on), and the
  pirate ship at sea.
- **Fix:** Escape the wreck (including through a rising tide by the
  swim route) and board the ship by marked handholds with ordinary
  inputs. Rustjaw starts only on his quest step and a deliberate arena
  entry; the reef and wreck approach stay visitable early. Tune Scuttle
  by hand and by the fair bot.
- **Check:** A walker bot escapes the Marigold and boards the ship with
  no teleport or forced story flag; both quest steps advance and
  survive a reload. Entering the wreck early meets no boss. The fair
  bot at skill 0.6 beats Scuttle in 1 to 2 minutes with no deaths.

### F9. Right-click swings instead of aiming on desktop

- **Lifts:** M9 6.
- **Wrong:** Under pointer lock the right button plays a heavy swing
  with aim off, so desktop has no aim toggle.
- **Where:** Any desktop fight once the harpoon is won.
- **Fix:** With the harpoon or flintlock drawn, right-click toggles
  first-person sights on (held through release) and the next
  right-click lowers them. The melee heavy attack moves to a key shown
  on the action bar.
- **Check:** One right-click aims and stays aimed after release; a
  second lowers it; holstering returns to third person; the heavy
  attack works from its new key.

### F10. There is no chat at all

- **Lifts:** U10 2, M4 4, M1 4.
- **Wrong:** No chat icon, badge, log or input; Enter does nothing. Talk
  is one of the six verbs and it is missing.
- **Where:** Everywhere.
- **Fix:** A quiet chat surface: on the phone, one icon (a conch shell)
  with an unread badge, closed by default; on desktop a small docked
  window. Enter or a tap opens it. It holds a short log of named local
  messages and six quick replies (Ahoy!, On my way, Thanks, Nice one,
  Where?, a wave). Borrow 2 fills it with voices.
- **Check:** The badge counts unread lines and clears on open; a quick
  reply posts once and gets a named answer; closing returns control.
  Chat is never open unless the player opens it.

### F11. Prove the run

- **Lifts:** P7 6.
- **Wrong:** The only level-1-to-ending run used teleports, level
  boosts, direct strikes, a debug-opened shop and two forced story
  flags; no person has played it through.
- **Fix:** After F1 to F10, one fresh save goes from washing ashore to
  "The Tide Crown is whole" with no teleport, boost, forced flag or
  debug panel: first by the walker bot, then by hand on a phone.
- **Check:** A bot log and a hand log from level 1 to the ending card,
  with deaths and coconuts used, including one death and restart; pick
  "Keep exploring", reload, and the completed save holds.

## 2. Five borrows, ranked

### 1. Fair fights: two attackers at most, a warning from off screen

**Lifts:** M7 5 → 7 (with F3, F4), M2 6 → 7, W1 6 → 7 (after F3 to
F5), M12 6 → 7 (with the rest).

**Build:** Every fight is readable and fair, so a careful player never
dies to a pile-on.

- **Two attackers at most.** Outside boss arenas, at most two foes are
  winding up or striking the hero at once; in levels 1 to 3, one. The
  rest circle at 6 to 10 m, posture, snap or caw, and step in when a
  slot opens. This covers packs on the Lighthouse Rock climb, in
  Anglers' Hollow, the Emberpeak ash hawks and the Dry Deep's hounds.
- **A warning from off screen.** When a foe out of view (flyers
  included) starts an attack, a red arc glows at the screen edge on its
  side at least 0.6 s before the hit, and fades when the swing ends.
- **Smaller packs on the story path.** No point on a main-quest path
  has more than three foes in aggro range.
- **Con colours.** Each nameplate's level is coloured by the gap to the
  hero: grey (5 or more under), green, yellow (within 2), orange, red
  (3 or more over), a skull for an elite 6 or more over. A quest
  giver's "!" turns grey once the quest is trivial.
- **Bosses by skill, not coconuts.** Keep Maw's tells readable through
  his bubbles, and hand Old Hunger's control back before its first
  tell. A fair player wins the finale by dodging.

**How to check:** A 10-minute bot soak in every band logs the peak
attackers per second: never more than two, one in levels 1 to 3. Every
off-screen attack start logs an edge arc before its hit. Re-fight the
three worst encounters at their bands (the Lighthouse Rock climb at
level 6 or 7, Anglers' Hollow, the ash hawks): a walker bot clears each
with at most one death. A level-13 hero sees Greatmaw's plate grey. The
fair bot at skill 0.6 beats Old Hunger in about two minutes with 8 or
fewer coconuts, dodging about six in ten warned hits.

**Source:** Cratefall R3 (M7 7, the only room at 7): "the game lets
one band-1 camp robot and at most two outdoor robots attack at once
(bosses aside) ... a red edge arc warns of off-screen hits"
(`cleanroom-cratefall-r3/REVIEW.md`, M7;
`showcase-zone-clean-room/docs/media/features/long-shift-wave-p.jpg`).
Con colours: Brasscap R2 (M2 7), "plates show each foe's level with con
colours" (`cleanroom-brasscap-r2/REVIEW.md`, M2). The rubric's own M7
names the two-attacker rule.

### 2. Sailors on the sea, and happenings that call you out

**Lifts:** M1 4 → 6, M4 → 7 (with F1, F10), U10 → 6 (with F1, F10),
W11 6 → 7, W9 5 → 6 (with F5 to F7).

**Build:** The island feels shared, though you play it alone.

- **Adventurers.** 4 to 6 named castaways and treasure-hunters who
  washed up like you, each with a level and a joke title on a nameplate
  ("Kit Marlow, level 11, Twice Shipwrecked"). They sail their own
  little boats between isles, fight in bands that suit their level,
  fish off the docks, dive the reefs and sit by camp fires at night.
  They never take your kills or loot. On the main routes one or two
  are usually in sight.
- **They talk.** In the chat log they speak about what is really
  happening ("storm coming in from the west", "golden crab on Twin
  Palms!", "tide's out, the Marigold's dry") and answer your quick
  replies by name. Vary the lines so none repeats inside 15 minutes.
- **Happenings that call.** Each of the seven happenings gets three
  things: a signal seen across the sea (a flare that hangs as a smoke
  column, a wheel of gulls, a spout plume, a green glow), a countdown
  in the quest tracker, and an ending line that says won or lost and
  what it paid. They start at least 60 m from the player, never run
  the same type back to back, and draw you outward, not into camp.
- **One done in full: the Ghost Tide rescue.** At night a pale fan of
  spray and a bell mark a reef the Sandpiper can reach. Joining shows
  the time left and the wave count: two minutes from the first bell,
  two waves of boarders, then haul the rescue bell for two seconds to
  guide a stranded skiff through the reef. Success shows the skiff
  reach clear water and pays salvage; expiry shows it turn back into
  the fog. Two of the named sailors cast off for it, work it, and
  report the result in chat. It runs and records its outcome even if
  you sail elsewhere.

**How to check:** In a fresh 15-minute run, at least 3 named
adventurers are seen in the world and at least 1 at a happening. Chat
shows at least 8 lines, each naming something really going on, and a
quick reply gets an answer within 5 s. Every happening's signal is
visible from 150 m or more, its countdown sits in the tracker, and it
ends on a won or lost line. Play the Ghost Tide three ways (a success,
a late arrival, a night spent away) and see the matching outcome each
time. Over two in-game days, no happening type runs twice in a row.

**Source:** Cratefall R3 (M1 7, W11 8): its supply drop has "a light
beam seen across the zone, a countdown in the tracker, 'Guarded, N
left', named adventurers arriving and a channelled pry"; "it pulled a
player back across the map to open it with 25 s left"
(`cleanroom-cratefall-r3/REVIEW.md`, W11, M1;
`showcase-zone-clean-room/docs/media/features/zone-event-p.jpg`,
`adventurers-p.jpg`). Mossgate R2 (M1 7, U10 7): "Named adventurers
with levels (Lightfoot 1, Juniper Quickthorn 12, Hazel Thimble 4) ...
react in chat", and its weakness that "their lines repeat"
(`cleanroom-mossgate-r2/REVIEW.md`, M1).

### 3. Routes that lead, a camera that stays out of the scenery

**Lifts:** P4 4 → 6, P3 5 → 6, G4 5 → 6, M8 6 → 7, W10 → 6 (after F5
to F7), P2 → 7 (with F6, F7).

**Build:** Remove the friction between the player and a good view.

- **Camera.** When scenery comes between the camera and the hero, the
  camera pulls in rather than passing into it. Thin things (palm
  fronds, awnings, rigging, hull timbers) fade to about a third of
  their opacity. In tight rooms (the Marigold's hold, hut porches) the
  camera rises over the shoulder and looks down so floor and foe stay
  in view.
- **Framing.** When a foe targets you, the camera keeps hero, foe and
  its ground warning in frame together. In dialogue it frames the
  speaker over the hero's shoulder, never a wall. Aboard the Sandpiper
  it rides higher and further back, so the sail never fills the top
  half.
- **Body.** Any step up to 0.5 m is taken without a jump; slopes to
  45° walk without a stall; on steeper faces the hero slides along the
  face and never sticks.
- **Routes at three joins:** the camp channel out to Stepping Sands,
  the sea approach to Lighthouse Rock, and the Mossback landing up into
  the ruin. Each has a landmark in view on arrival and a marker at
  each real turn: bobbing buoys with little flags for deep water (the
  channel out of the camp dock shows on the minimap too), tide-worn
  stakes for low-tide footing, rope rails or solid rock on dangerous
  drops. Where a dry crossing closes at high tide, the last shared
  marker shows the wet way.
- **Boat.** A grounded Sandpiper slides back to deep water within 2 s
  when steered away.

**How to check:** A camera probe along the main-quest route counts
frames with the camera inside geometry: zero. A full orbit at each of
six spots (the camp, the lookout, the Marigold, Lighthouse Rock,
Stiltwick, Lanternroot) shows no mesh backs. Walk each of the three
joins both ways at both tides, by day and night, with no stall over
2 s and the next marker always visible. At lowest tide the boat frees
itself from each of the five worst sandbars in 2 s or less, and the
first launch reaches the last buoy first try. Rustjaw's fight, shot in
portrait and landscape, keeps boss, tell and hero in frame.

**Source:** The outside bar; no zone does G4, W10 or P4 well (best 6).
The catalogue: "a camera spring arm that never ends up inside rock ...
nothing you walk on snags, and the camera pulls in rather than
clipping through" (Breath of the Wild, P4); "the play camera never sits
inside a wall, porch or tent; a fight keeps the foe and the hero in
frame" (Wind Waker framing, G4); "a landmark always in view ... no snag
on a waymarked route" (W10). Closest today, Cratefall R3 (P4 6): "both
climb bridges and the horse jumps carried the player"
(`cleanroom-cratefall-r3/REVIEW.md`, P4).

### 4. A quiet phone HUD, and a full HUD on desktop

**Lifts:** U3 4 → 6, U5 5 → 7, U11 5 → 6.

**Build:** On the phone, the HUD shows only what the moment needs; on
desktop it is a full MMO HUD.

- **At rest, almost nothing.** Exploring on the phone shows the
  minimap, one chip under it for the tracked objective (a joined
  happening takes the chip until it resolves), the waypoint and the
  thumb cluster. HP shows only in combat or when hurt; the level ring
  and sand dollars live in their panels and fade in only when they
  change. Chat sits behind its badge.
- **One toast slot.** Level Up, Discovered, vista, loot and quest
  notices share one slot, 2.5 s each, queued and never stacked, never
  over the menu buttons. "Discovered" is full size only on a first
  visit. Nothing but prompts, combat numbers, the crosshair and the
  waypoint sits between 30 and 70 % across and 22 and 75 % down, and
  the waypoint never hides behind a button.
- **Seven buttons in a fight, anchored.** At most 7 buttons in any
  fight, ranged included: fire takes the attack button's seat instead
  of a second fire button on the left. The whistle shows only near
  water and out of combat, the coconut only when hurt. Every target is
  at least 44 pt, swap included; the landscape primary is about 18 % of
  screen height. The right-thumb slots stay put while walking,
  fighting, aiming and sailing.
- **Desktop.** A player frame with HP and an XP bar; a target frame
  (name, con-coloured level, HP) for any targeted foe; a row of states
  (breath, storm, wet); the docked chat; the keyed action bar; the
  minimap with clock and tide gauge. "Click to play" leaves once the
  pointer is locked.
- **Hints once.** One hint each, the first time it matters, never
  again: whistling the boat, diving (look down as you swim), freeing a
  grounded boat, and what the tide gauge means.

**How to check:** A portrait capture exploring, 10 s after the last
change, shows at most 5 HUD elements besides the thumbs. In a fight
that sets off a level-up, loot and a happening, in both orientations,
every frame has one chip, at most one toast and nothing in the middle
band but the allowed four. The touch layout logs at most 7 fight
buttons in melee and ranged, all 44 pt or larger, in the same slots
across states. On desktop, clicking any foe shows the target frame.
Each of the four hints shows exactly once in a fresh run.

**Source:** The outside bar for U3 (no zone above 6): Jake's HUD
rulings, "one chip under the minimap that an activity takes over, one
toast slot for 2.5 s, HP only in combat, chat as an icon with a badge,
and right-thumb buttons that never move" (catalogue, U3). The desktop
shape is Cratefall R3 (U5 8): "hotbar with keybinds ... HP, energy and
XP bars, a chat window with tabs, the tracker on the right, a minimap
with clock" (`cleanroom-cratefall-r3/REVIEW.md`, U5;
`showcase-zone-clean-room/docs/media/hud/fighting-d.jpg`). Hints once:
Cratefall R3 (U11 7), "each tip ... appeared once, near the action
that needed it".

### 5. Fit out the Sandpiper: things worth buying

**Lifts:** M5 → 6 (after F1), M6 5 → 6, U8 5 → 6.

**Build:** Give sand dollars something worth saving for: the boat, as
the island always promised, and your weapons.

- **A first choice at the dock.** After Nana's first task and its
  first-kill bounty, Nana offers two fittings, enough coin for either
  one: a reef-cord binding (about +10 % to the sword's basic hit) or a
  shell wristguard (about 10 % less damage from ordinary hits), for
  sand dollars plus common salvage. Bought and fitted before the first
  sail.
- **The ladder after it.** Odessa at Port Barnacle fits the rest: a
  bigger sail in three tiers, each about 15 % faster and visibly larger
  on the mast; a bow lantern that lights the night water and marks
  bottles and shells within 25 m on the minimap; a copper keel that
  rides over the shallowest bars at low tide; a diving bell that
  refills breath when you surface beside the boat. Smith Brakka
  tempers each weapon in three tiers, each with a visible change
  (barnacles, then coral, then a glow). Prices mix sand dollars with
  band drops (driftwood, sailcloth scraps, pearls, Emberpeak ore).
- **The amount.** About ten to twelve purchases in all, costing about
  1.3 times what a player earns by the final boss, so there is always a
  next thing to save for.
- **The shop panel.** Every item shows its change against what you have
  (speed +15 %, damage +8, green or red); level-locked items are greyed
  with their level; junk sells in one tap. The Hero tab shows the boat
  and its fittings beside the hero.

**How to check:** A fresh run buys its first fitting before the first
sail, and the other choice is affordable from the same purse. Hitting
the same foe at the same level with and without the binding shows the
gain. The bigger sail shows in a side-by-side shot and logs a higher
top speed. At level 13 the player can afford less than half of all
fittings and tempers. Every item shows its change before purchase, and
each effect holds after reload. Over a full run, sand dollars spent
reach at least 70 % of those earned.

**Source:** Mossgate R2 (M5 7): "Brass acorns have real sinks: kiln
upgrades (acorns plus oddments; a +12% staff was bought early),
level-unlocked weapons, a bag upgrade"
(`cleanroom-mossgate-r2/REVIEW.md`, M5;
`mossgate-clean-room/docs/media/hud/shop-kiln-p.jpg`). Brasscap R2
(U8 7): "item cards with flavour text and green stat deltas against
what you wear" (`cleanroom-brasscap-r2/REVIEW.md`, U8). The fittings
themselves come from the room's own brief: "Fit it out as you level: a
bigger sail, a lantern, a diving bell".

## 3. Projected scores

After F1 to F11 and the five borrows. Only changed rows are listed;
every other row keeps the review's score.

| Id  | Now | After | By                               |
|-----|----:|------:|----------------------------------|
| G4  | 5   | 6     | Borrow 3                         |
| W1  | 5   | 7     | F3 to F5, borrow 1               |
| W9  | 5   | 6     | F5 to F7, borrow 2               |
| W10 | 3   | 6     | F5 to F7, borrow 3               |
| W11 | 6   | 7     | Borrow 2                         |
| M1  | 4   | 6     | F10, borrow 2                    |
| M2  | 6   | 7     | Borrow 1 (con colours)           |
| M3  | 5   | 7     | F1, F4                           |
| M4  | 4   | 7     | F1, F10, borrow 2                |
| M5  | 4   | 6     | F1, borrow 5                     |
| M6  | 5   | 6     | Borrow 5                         |
| M7  | 5   | 7     | F3, F4, borrow 1                 |
| M8  | 6   | 7     | F6, borrow 3, borrow 4 hints     |
| M9  | 6   | 7     | F9                               |
| M12 | 6   | 7     | Less friction overall            |
| U2  | 0   | 6     | F2                               |
| U3  | 4   | 6     | Borrow 4                         |
| U5  | 5   | 7     | Borrow 4                         |
| U8  | 5   | 6     | Borrow 5 (deltas, boat on Hero)  |
| U10 | 2   | 6     | F1, F10, borrow 2                |
| U11 | 5   | 6     | Borrow 4                         |
| P2  | 6   | 7     | F6, F7, F3, borrow 3             |
| P3  | 5   | 6     | Borrow 3                         |
| P4  | 4   | 6     | F5, F6, borrow 3                 |
| P5  | 4   | 6     | F1, F3, F7, F8                   |
| P7  | 6   | 7     | F8, F11                          |

| Category | Now  | After | `?` |
|----------|-----:|------:|----:|
| G        | 6.67 | 6.83  | 0   |
| W        | 6.25 | 6.83  | 0   |
| M        | 5.42 | 6.75  | 0   |
| A        | 6.25 | 6.25  | 0   |
| U        | 4.90 | 6.50  | 1   |
| P        | 5.33 | 6.50  | 1   |
| Overall  | 5.80 | 6.61  | 2   |

Recomputed for these five, not averaged from the drafts. W1 reaches 7
because every weakness the review names there (the walled camp, the
hub deaths, the dead shop) is fixed and its hook was already strong.
M4 reaches 7 because all six verbs then work. U2 stops at 6: a real
loading screen, without a mini-game. The big jumps (U2 +6, U10 +4, M4
+3, W10 +3) come from repairs, not borrows; no borrow adds more than
two to any row. A is untouched this round; U4 and P6 stay `?` until
someone plays on a real iPhone.

## 4. Not this round

- **NPC routines and reactions (A7 4).** No zone reaches 7. Next round:
  Nana, Pip and the Stiltwick folk on hours (open the stall, walk to
  the dock, sit by the fire at night, duck when a storm hits).
- **Show the sea held up in the first minute (W1, W9, W12).** A dock
  sounding line or tide-pool glimpse of the Dry Deep within 60 s; see
  "Where the drafts differed".
- **Bare faceted cliffs (G1, G2, P1, P3).** Rock detail, scatter and
  shadow shape at Lighthouse Rock, Skull Cove and Mossback: a look
  pass, not a borrow.
- **The zone map (U7 6).** Unknown places as "?", fog, a legend, pins
  for vendors, boards and landings, free pan.
- **Contracts and an arena (W6 6).** Jobs taken from Pip's board, a
  wave arena.
- **Rumours (W8 6).** NPC and adventurer rumours that name a place,
  kept in the journal.
- **Music by place (M10 7), effects that bury the read (G6 7), elites
  as gates (W4 7).** Already at 7; borrow 1's con colours make the
  gates read.
- **Title Continue and New game (U1 8).** Small, already at 8.
- **Post-game echoes (M11 7).** Level-20 boss echoes, never looked at.
- **A real iPhone (U4, P6).** Touch feel, safe areas, frame rate and
  heat need Jake on a phone.

## 5. Where the drafts differed

- **Fair fights (borrow 1).** Opus made it a borrow; Codex put the
  attack cap and edge cue in fix-first. Kept as a borrow: the review's
  fix-first list doesn't name it, it is a shape taken from the one
  room at 7 on M7, and it lifts M, a weakest category. Codex's boss
  numbers (Old Hunger in about two minutes, six in ten tells dodged, at
  most eight coconuts; Maw's tells through bubbles) joined its check.
  Codex's "four-second heal wait" was dropped: the review doesn't
  mention it.
- **Show the tide in the first minute (Codex borrow 1).** Dropped for
  fair fights. It lifts W1 and W9, but W is not among the weakest
  three, F3 to F5 already remove what the review blames for W1 and W9
  (the wall, the hub deaths, the stalls), and Opus listed it for a
  later round. It is the first thing to add next round.
- **Presence (borrow 2).** Both drafts had it. Opus: 6 to 10
  adventurers and all seven happenings made legible. Codex: two
  sailors and one Ghost Tide made a full joinable event. Joined: 4 to
  6 adventurers (the sources show three named in Mossgate and two at
  Cratefall's drop, so ten was more than any source), the light signal,
  countdown and result line on all seven, and Codex's Ghost Tide rescue
  as the one done in full, the way Cratefall does one event well.
- **Chat (F10).** Codex made the chat surface a fix; Opus put it inside
  borrow 2. Moved to fix-first: U10 scored 2, and the writer brief puts
  every 0 to 2 row there. Borrow 2 supplies its voices.
- **Sandpiper off the shoal.** Codex fix-first; Opus borrow 3. Moved
  into borrow 3: grounding is friction the review ranks as a gap, not a
  broken mechanic in its fix-first list.
- **Camera and blocked prompts.** Codex fix-first #8; Opus borrow 3.
  The camera went to borrow 3 (an outside-bar borrow, as both G4 and P4
  have no room at 7); the overlap bugs (a quest banner over the menu
  buttons, the waypoint behind the whistle) went to borrow 4's checks.
- **Routes (borrow 3).** Opus: camera, body and boat. Codex: landmark
  routes at three joins. Joined; Codex's three joins, tide stakes and
  high-tide alternative give W10 a concrete bar Opus lacked.
- **HUD (borrow 4).** Both had it. Took Opus's desktop HUD and hints
  (Codex left the desktop HUD for later, but U is the weakest category
  and U5 has a room at 8 to borrow from) and Codex's one-chip rule,
  anchored thumb slots and 18 % landscape primary.
- **Economy (borrow 5).** Both had it. Codex: an early choice of two
  fittings. Opus: a ladder of boat fittings and tempers. Joined, with
  Codex's choice as the first rung; the boat fittings are the room's
  own promise. Odessa fits the ladder instead of a new shipwright.
- **Fitch's line.** Separate in Opus, folded into the summit fix in
  Codex; joined into F7.
- **Counter snag, reload checks, the swim-route wreck exit.** Codex
  only; all supported by the review and kept in F1, F5 and F8.

```json
{"room": "Driftwood", "slug": "driftwood", "author": "merged",
 "review_sha": "8e44c79f7d6ca7f9954bc94d54827b458733c680",
 "fix_first": ["The shop never opens", "There is no loading screen",
               "Menus and talk let you die; death leaves talk open",
               "The camp kills you in the opening",
               "The camp is walled off from its first quest",
               "The lookout's first step is 1.6 m high",
               "Nobody can walk to Keeper Fitch, and he says Nana's line",
               "The wreck and the pirate ship only work when forced",
               "Right-click swings instead of aiming on desktop",
               "There is no chat at all", "Prove the run"],
 "borrows": [{"title": "Fair fights: two attackers at most, a warning from off screen",
              "criteria": ["M7", "M2", "W1", "M12"],
              "source": "Cratefall R3 (M7), Brasscap R2 (M2)"},
             {"title": "Sailors on the sea, and happenings that call you out",
              "criteria": ["M1", "M4", "U10", "W11", "W9"],
              "source": "Cratefall R3 (M1, W11), Mossgate R2 (M1, U10)"},
             {"title": "Routes that lead, a camera that stays out of the scenery",
              "criteria": ["P4", "P3", "G4", "M8", "W10", "P2"],
              "source": "outside (Breath of the Wild, Wind Waker); closest Cratefall R3 (P4)"},
             {"title": "A quiet phone HUD, and a full HUD on desktop",
              "criteria": ["U3", "U5", "U11"],
              "source": "outside (Jake's HUD rulings); Cratefall R3 (U5, U11)"},
             {"title": "Fit out the Sandpiper: things worth buying",
              "criteria": ["M5", "M6", "U8"],
              "source": "Mossgate R2 (M5), Brasscap R2 (U8)"}],
 "projected": {"G": 6.83, "W": 6.83, "M": 6.75, "A": 6.25, "U": 6.5,
               "P": 6.5}}
```
