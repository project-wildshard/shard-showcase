# Driftwood Isle, round 1 brief (opus draft)

- **Room:** Driftwood Isle (clean room), slug `driftwood`, repo
  `~/projects/game-demos/driftwood-clean-room`
- **Review:** `cleanroom-driftwood/REVIEW.md` (merged, 2026-12-01),
  which reviewed room SHA `8e44c79f7d6ca7f9954bc94d54827b458733c680`.
  The room's HEAD is now `6fb04cf`; every commit since touches docs and
  media only, none touches `src/`, so the review still describes the
  game.
- **Scores:** overall **5.80**; G 6.67, W 6.25, M 5.42, A 6.25, U 4.90
  (one `?`), P 5.33 (one `?`).
- **Weakest categories:** U (4.90), P (5.33), M (5.42); every category
  is under 7. The weakest rows: U2 0, U10 2, W10 3, and 4s on M1, M4,
  M5, A7, U3, P4 and P5.
- **Author:** opus (Opus 5.5)
- **Date:** 2026-12-05
- **Catalogue:** rebuilt 2026-12-04, from Brasscap R2, Cratefall R3,
  Pine Hollow R2 and Mossgate R2.

The review's verdict in one line: the zone has plenty of content, and
friction is what holds it back. A shop that never opens, menus that let
you die, a camp walled off from its first quest, a lookout step 1.6 m
high, a lighthouse summit nobody could walk to, five-foe pile-ons, and
no sign of anyone else at sea. So the fix-first list is long, and the
borrows go to fairness, presence and the friction that the fix-first
list leaves behind.

## 1. Fix first

Each item says what is broken, where a player meets it, and the check
that shows it is fixed. All of it comes before any borrow.

### F1. The shop never opens

- **Lifts:** U10 2, M3 5, M4 4, M5 4.
- **What is wrong:** Choosing "Let me see your wares" at Nana Koa,
  Odessa or Granny Wren shows one line and a "Done" button. The shop
  panel never opens, so no player can buy or sell, and sand dollars have
  nothing to buy.
- **Where:** Castaway Camp in the first minutes (Nana offers it
  herself), then Port Barnacle and Stiltwick.
- **Fix:** Every vendor's wares option opens their shop panel at once,
  on the Buy tab, with Sell beside it. Leaving the panel returns you to
  the conversation or to the world, never to a dead line.
- **Check:** Start a fresh save. Through ordinary dialogue taps (never
  the debug handle), open the shop at all three vendors. At Nana, buy a
  coconut for 12 and sell it back for 6, and see the purse change both
  times. A bot that drives the real dialogue does the same at all three
  vendors.

### F2. There is no loading screen

- **Lifts:** U2 0.
- **What is wrong:** While the game loads, the screen is a flat dark
  blue fill, with no logo, no art and no progress.
- **Where:** Every first load, before the title.
- **Fix:** A detailed loading screen, painted from the very first frame
  before any script runs. Put the gold Driftwood Isle lettering over a
  still of the island under the ringed planet, add one line of island
  lore that changes from load to load ("The sea is held up. Nobody
  remembers who is holding it."), and one practical tip. A progress bar
  steps through named stages in the island's own words: raising the
  tide, lighting the lighthouse, waking the Dry Deep, putting the crabs
  back. When the scene is ready it cross-fades into the live title.
- **Check:** Load with the network throttled to a slow 4G profile. No
  frame shows the plain fill for more than 100 ms, at least three stage
  names appear in order, and the screen fades into the title with no
  flash.

### F3. Menus and talk let you die, and death leaves talk open

- **Lifts:** P5 4, M7 5, W1 5.
- **What is wrong:** The map, the bag, the journal, settings and
  dialogue don't pause the game, so foes keep hitting you. One
  playtester lost 39 HP with the map open, and both died mid-talk at the
  camp. A death screen was drawn over an open dialogue, and a Nana
  dialogue survived the respawn and blocked movement until it was
  closed.
- **Where:** Castaway Camp in the first five minutes, then anywhere.
- **Fix:** Opening any full-screen panel or a conversation pauses the
  world (it is a single-player game). Dying closes any open dialogue
  first, and no panel survives a respawn.
- **Check:** Open each panel and a conversation next to an attacking
  crab and wait 30 s; HP does not change. Die with a dialogue open: the
  respawn shows no dialogue, and the stick moves the hero at once.

### F4. The camp kills you in the opening

- **Lifts:** W1 5, M3 5, M7 5.
- **What is wrong:** Jellies and gulls chase the hero back into Castaway
  Camp. Storm lightning hits for 20 HP a strike at the camp. Feeding
  Frenzy runs its gull waves through the camp, so using the bounty board
  or talking to Nana gets you killed. Both playtesters died at the hub
  in the opening minutes.
- **Where:** Castaway Camp and its beach, minutes 0 to 8. The same goes
  for Stiltwick, Port Barnacle and Lanternroot.
- **Fix:** Each settlement is a safe circle, about 25 m across its
  plaza. Foes that chase you give up at its edge, walk home and heal.
  Lightning never strikes inside it, and no happening sends foes
  through it (Feeding Frenzy plays on the gull shore beyond the camp).
  Outside the settlements, a foe chases you at most 30 m from where it
  stood, then goes back.
- **Check:** Run a fresh 15-minute hand run and a walker bot run: zero
  deaths inside any settlement circle. Pull a gull to the camp edge: it
  turns back within 2 s of the edge.

### F5. The camp is walled off from its first quest

- **Lifts:** W10 3, W1 5, W9 5.
- **What is wrong:** A cliff walls Castaway Camp off from the crab
  meadow. The only way down is a ramp to the east, and the first
  waypoint points straight through a bank, so the first quest begins
  with a fight against the terrain.
- **Where:** The first task from Nana (the crabs and her coconuts),
  about 30 s after you wash ashore.
- **Fix:** Build a wide, clearly walkable way (a sand ramp or plank
  steps) from the camp straight down to the meadow, on the line the
  waypoint points along. Waypoints lead to the head of a walkable route,
  never through a bank.
- **Check:** A walker bot that never jumps or teleports holds forward on
  the waypoint from the camp fire and reaches the first crab in 40 s or
  less, with no stall longer than 2 s.

### F6. The lookout's first step is 1.6 m high

- **Lifts:** W10 3, M8 6, P4 4.
- **What is wrong:** The lookout's first stair step sits 1.6 m above
  the slope. Walkers end up under the deck, and the only way up is an
  aligned, held double jump that nothing teaches.
- **Where:** The lookout above the camp, the first route-changing
  climb (around minute 3 to 7).
- **Fix:** The first step sits at most 0.4 m above the ground, and every
  riser after it is no higher. Close off the space under the deck so
  nobody can walk into it.
- **Check:** A walker bot climbs from the slope to the vista and the
  zipline holding forward, with no jump. Nothing can stand beneath the
  deck.

### F7. Nobody can walk to Keeper Fitch

- **Lifts:** W10 3, W3 7, P5 4, P7 6.
- **What is wrong:** Neither playtester found a way to walk to the
  summit of Lighthouse Rock, where Keeper Fitch waits as a main-quest
  NPC. For a player on foot this is a soft lock.
- **Where:** Lighthouse Rock, right after the plank tour (around minute
  11 to 15).
- **Fix:** Build one visible way up from the landing beach to the
  summit: steps cut into the rock, a rope rail on the sea side, and a
  lamp or a painted marker at every turn so the route reads from the
  water. The waypoint follows that route turn by turn.
- **Check:** A walker bot goes from the landing to Fitch with no
  teleport in 90 s or less, with no stall longer than 2 s. A hand run
  does it on the first try.

### F8. Right-click swings instead of aiming on desktop

- **Lifts:** M9 6.
- **What is wrong:** Under pointer lock, the right mouse button plays a
  heavy swing with aim off, so a desktop player has no aim toggle.
- **Where:** Any desktop fight once the harpoon is won.
- **Fix:** Right-click toggles aim. The first click draws the ranged
  weapon if a melee weapon is in hand, and raises first-person aim; a
  second click lowers it. Move the heavy attack to another input and
  show it on the action bar.
- **Check:** On desktop, right-click turns aim on. It stays on after the
  button is released, and a second right-click turns it off. The heavy
  attack still works from its new key.

### F9. The wreck and the pirate ship only work when forced

- **Lifts:** P7 6, P5 4, W5 7.
- **What is wrong:** The run to the ending needed escaping the Marigold
  and boarding Captain Scuttle's ship to be forced by a helper. Walking
  into the Marigold before its quest still spawns Rustjaw, a boss met by
  accident. Captain Scuttle has never been fought by anyone, and his
  health is a guess.
- **Where:** The Marigold wreck on the bared reef (around minute 10
  onward), and the pirate ship at sea.
- **Fix:** Escape the wreck and board the ship with ordinary inputs
  (walk, swim, jump, the harpoon). Rustjaw appears only on his quest
  step. Fight Captain Scuttle by hand and by the fair bot, and tune him.
- **Check:** A walker bot escapes the Marigold and boards the ship with
  no teleport and no forced story flag. Entering the wreck early meets
  no boss. The fair bot at skill 0.6 beats Scuttle in 1 to 2 minutes
  with no deaths, and the log is kept.

### F10. Keeper Fitch says Nana's line

- **Lifts:** P2 6, W3 7.
- **What is wrong:** On Lighthouse Rock, Fitch's idle line is Nana's
  ("Lighthouse Rock is north of here...").
- **Where:** Lighthouse Rock summit.
- **Fix:** Give Fitch idle lines of his own, about his lamp and his
  rock.
- **Check:** Every idle line Fitch says on the summit is his own and
  never gives directions to the place where you are standing.

### F11. Prove the run

- **Lifts:** P7 6.
- **What is wrong:** The only run from level 1 to the ending used
  teleports, level boosts, direct strikes, a debug-opened shop and two
  forced story flags. No person has played it through.
- **Fix:** After F1 to F10, one fresh save goes from washing ashore to
  the ending card with no teleport, boost, forced flag or debug panel:
  first by the walker bot, then by hand on a phone.
- **Check:** A bot log and a hand log, each from level 1 to "The Tide
  Crown is whole", with the deaths and the coconuts used. Every boss
  falls to fair play.

## 2. Five borrows, ranked

### 1. Fair fights: two attackers at most, a warning from off screen

**Lifts:** M7 5 → 7, M2 6 → 7, W1 6 → 7 (after F3 to F5), M12 6 → 7
(with the rest).

**Build:** Make every fight readable and fair, so a careful player never
dies to a pile-on.

- **Two attackers at most.** Outside boss arenas, at most two foes
  attack the hero at once. In levels 1 to 3, only one attacks at a time.
  The rest circle at 6 to 10 m, posture, snap their claws or caw, and
  step in when a slot opens. This covers packs everywhere: the
  Lighthouse Rock climb, Anglers' Hollow, the ash-hawk flocks at
  Emberpeak and the Dry Deep's hounds.
- **A warning from off screen.** When a foe outside the view starts an
  attack, a red arc glows at the screen edge on its side. It shows at
  least 0.6 s before the hit and fades when the swing ends. Flying foes
  (gulls, ash hawks) get the same arc.
- **Smaller packs on main-quest routes.** No point on a main-quest path
  has more than three foes in aggro range. The Lighthouse Rock climb at
  level 6 or 7 should feel like a walk with a fight or two, not five
  foes at once.
- **Con colours.** Each nameplate's level is coloured by the gap to
  the hero: grey (trivial, 5 or more under), green, yellow (within 2),
  orange, red (3 or more over), and a skull for an elite 6 or more over.
  A quest giver's "!" is yellow for a quest at your level and grey once
  it is trivial.
- **Old Hunger by skill, not by coconuts.** Tune the finale so that a
  fair player wins by dodging, not by eating a stack of coconuts.

**How to check:** In a 10-minute bot soak across every band, at most two
foes are ever mid-attack at once (log the peak per second), and one in
levels 1 to 3. Every attack that starts off screen shows an edge arc
first, and the log counts arcs against off-screen hits. A walker bot at
level 6 or 7 climbs Lighthouse Rock with at most one death. A level-13
hero sees Greatmaw's plate grey. The fair bot at skill 0.6 beats Old
Hunger with 8 or fewer coconuts, in 1 to 2 minutes.

**Source:** Cratefall R3 (M7 7, the only room at 7). "The game lets one
band-1 camp robot and at most two outdoor robots attack at once (bosses
aside) ... a red edge arc warns of off-screen hits"
(`cleanroom-cratefall-r3/REVIEW.md`, M7). Its media shows the arcs:
`showcase-zone-clean-room/docs/media/features/long-shift-wave-p.jpg`
("red markers at the screen's edges pointing to robots out of view").
For con colours: Brasscap R2 (M2 7), "plates show each foe's level with
con colours, the minimap and map show yellow '!' givers"
(`cleanroom-brasscap-r2/REVIEW.md`, M2;
`brasscap-clean-room/docs/media/hud/fight-p.jpg`).

### 2. Other sailors on the sea: adventurers, a light chat, and happenings that call

**Lifts:** M1 4 → 6, U10 4 → 6 (after F1), M4 6 → 7 (after F1),
W11 6 → 7, W9 5 → 6.

**Build:** The island should feel shared, even though the game is played
alone.

- **Adventurers.** Add 6 to 10 named adventurers: castaways and
  treasure-hunters who washed up like you. Each has a level and a joke
  title on a nameplate (for example "Kit Marlow, level 11, Twice
  Shipwrecked"). They sail their own little boats between the isles,
  fight crabs and pirates in the bands that suit their level, fish off
  the docks, dive at the reefs, and sit by the camp fires at night. They
  never join your fights or take your loot. At any moment, 2 or 3 of
  them are within sight of the main routes.
- **A light chat.** On the phone, chat is a single icon (a conch shell)
  with a badge, closed by default. On desktop it is a small docked
  window. Adventurers talk about what is really happening: "storm coming
  in from the west", "golden crab on Twin Palms!", "tide's out, the
  Marigold's dry". You can't type. You get six quick replies (Ahoy!, On
  my way, Thanks, Nice one, Where?, and a wave), and someone nearby
  answers.
- **Happenings that call.** The seven happenings (Storm Front, Ghost
  Tide, Raid, Feeding Frenzy, Low-Tide Treasure, the Flying-Fish Race,
  Whale Song) each get three things. First, a signal you can see across
  the sea: a coloured flare that hangs as a smoke column, a wheel of
  gulls, a spout plume or a green glow on the horizon. Second, a
  countdown in the quest tracker. Third, an ending card that says won or
  lost and what it paid. Happenings start at least 60 m from the player,
  never repeat back to back, and draw you outward instead of into camp.
  One to three adventurers sail to each one and talk about it.

**How to check:** In a fresh 15-minute run, count at least 3 named
adventurers seen in the world and at least 1 at a happening. Chat shows
at least 8 lines that each name something really going on, and it is
never open unless the player opens it. A quick reply gets an answer
within 5 s. Every happening's signal can be seen from 150 m or more,
its countdown sits in the tracker, and its ending card shows win or
loss. Over two in-game days, no happening type runs twice in a row.

**Source:** Mossgate R2 (M1 7, U10 7): "Named adventurers with levels
... cross the yard and thicket, bark overhead and react in chat to the
braziers you lit", and "a badge opens a readable sheet of six quick
replies" (`cleanroom-mossgate-r2/REVIEW.md`, M1 and U10). Cratefall R3
(M1 7, W11 8): its supply drop has "a light beam seen across the zone,
a countdown in the tracker ... named adventurers arriving"
(`cleanroom-cratefall-r3/REVIEW.md`, W11). Its media:
`showcase-zone-clean-room/docs/media/features/adventurers-p.jpg`,
`zone-chat-p.jpg`, `zone-event-p.jpg` and `bounty-p.jpg` (a "2:08, 64 m,
guarded" timer in the tracker).

### 3. A camera that stays out of the scenery, a body and a boat that never snag

**Lifts:** P4 4 → 6, P3 5 → 6, G4 5 → 6, M8 6 → 7, W10 5 → 6 (after F5
to F7), P2 6 → 7 (with F10).

**Build:** Remove the friction between the player and a good view.

- **Camera.** When something comes between the camera and the hero, the
  camera pulls in rather than passing into it. Thin things in the way
  (palm fronds, awnings, rigging, hull timbers) fade to about a third
  of their opacity instead of filling the frame. In tight rooms (the
  Marigold's hold, where Rustjaw fights; hut porches) the camera rises
  over the hero's shoulder and looks down, so the floor and the foe stay
  in view.
- **Framing.** When a foe targets you, the camera leans to keep the
  hero, the foe and its ground warning in frame together. In dialogue,
  the camera frames the speaker over the hero's shoulder, never a wall.
  On boarding the Sandpiper, the camera rides higher and further back,
  so the sail never fills the top half of the screen.
- **Body.** Any step up to 0.5 m is taken without a jump. Slopes up to
  45° are walkable without a stall. On steeper faces the hero slides
  down along the face and never sticks. Counter edges and stair edges
  never catch the hero.
- **Boat.** A grounded Sandpiper slides back into deep water within 2 s
  when steered away. At low tide, a line of bobbing buoys with little
  flags marks the deep channel out of the camp dock and toward the first
  destinations, and the minimap shows the channel.

**How to check:** A camera probe runs along the main-quest route,
counting frames where the camera is inside geometry: zero. Six orbit
shots (the camp, the lookout, the Marigold, Lighthouse Rock, Stiltwick,
Lanternroot) show no mesh backs. A walker bot follows the waypoints
from washing ashore to Keeper Fitch with no stall longer than 2 s. At
the lowest tide, the boat frees itself in 2 s or less from each of the
five worst sandbars. Rustjaw's fight, captured in portrait, keeps both
the boss and the hero in frame.

**Source:** The outside bar, because no zone does G4, W10 or P4 well
(best 6). From the catalogue: "a camera spring arm that never ends up
inside rock ... nothing you walk on snags, and the camera pulls in
rather than clipping through" (Breath of the Wild, the PS5-feel plan's
order); "the play camera never sits inside a wall, porch or tent; a
fight keeps the foe and the hero in frame" (Wind Waker framing, G4);
"no snag on a waymarked route" (W10). The closest today is Cratefall
R3 (P4 6): "Collisions held through long sessions ... both climb
bridges and the horse jumps carried the player"
(`cleanroom-cratefall-r3/REVIEW.md`, P4).

### 4. A quiet phone HUD, and a full HUD on desktop

**Lifts:** U3 4 → 6, U5 5 → 7, U11 5 → 6.

**Build:** On the phone, the HUD shows only what the moment needs. On
desktop, it is a full MMO HUD.

- **At rest, almost nothing.** Exploring on the phone shows the minimap,
  the one quest line, the waypoint and the thumb cluster. HP, the level
  ring and the sand-dollar count fade out after about 4 s without a
  change. HP comes back when a foe targets you or when you are hurt.
- **One notice lane.** Level Up, Discovered and vista banners show one
  at a time, for 2.5 s each, in the top third of the screen, queued and
  never stacked. "Discovered" shows full size only on the first visit to
  a place; after that it is a small line under the minimap. Loot and XP
  lines are a feed of at most two lines at one side. Nothing is drawn
  between 30 and 70 % of the width and 22 and 75 % of the height except
  prompts, combat numbers, the crosshair and the waypoint.
- **Seven buttons in a fight.** In any fight, ranged included, the
  thumbs see at most 7 buttons. Fire takes the attack button's seat
  rather than adding a second fire button on the left. The whistle
  shows only near water and out of combat, and the coconut only when
  you are hurt. Every button is at least 44 pt, swap included.
- **Desktop.** A player frame with HP and an XP bar, and a target frame
  (name, con-coloured level, HP) for any targeted foe, not only bosses.
  Add a row of states (breath, storm, wet), the docked chat window, and
  the keyed action bar. Put the minimap with the clock and the tide
  gauge in its corner, and drop "Click to play" from over the hero once
  the pointer is locked.
- **Hints once, at the moment.** Show one hint each, the first time it
  matters, and never again: the lookout's double jump, whistling the
  boat, diving (look down as you swim), freeing a grounded boat, and
  what the tide gauge means.

**How to check:** A portrait capture while exploring, 10 s after the
last change, shows at most 5 HUD elements besides the thumb cluster. In
a 15-minute run, no two banners are ever on screen together. A grid
check of fight captures finds nothing in the middle band except the
allowed four. The touch layout logs at most 7 fight buttons in melee
and in ranged mode, with every button 44 pt or larger. On desktop,
clicking any foe shows the target frame. Each of the five hints shows
exactly once in a fresh run.

**Source:** The outside bar for U3 (no zone above 6): "nothing permanent
and busy ... one toast slot for 2.5 s, HP only in combat, chat as an
icon with a badge, and right-thumb buttons that never move" (Jake's
own HUD rulings, the catalogue's U3). Mossgate R2's media shows the
quiet state: "level, health and acorns stay hidden until they change"
(`mossgate-clean-room/docs/media/hud/new-save-p.jpg`). The desktop
shape is Cratefall R3 (U5 8): "hotbar with keybinds ... HP, energy and
XP bars, a chat window with tabs, the tracker on the right, a minimap
with clock" (`cleanroom-cratefall-r3/REVIEW.md`, U5;
`showcase-zone-clean-room/docs/media/hud/fighting-d.jpg`,
`busy-fight-p.jpg` for the one-at-a-time notice lane). The hints come
from Cratefall R3 U11 7: "each tip ... appeared once, near the action
that needed it".

### 5. Fit out the Sandpiper: things worth buying

**Lifts:** M5 5 → 6 (after F1), M6 5 → 6, U8 5 → 6.

**Build:** Give sand dollars something worth saving for: the boat, as
the island always promised ("fit it out as you level").

- **Fittings.** Nana fits the first tier at the camp dock (she built
  the boat), and a shipwright at Port Barnacle fits the rest. A bigger
  sail comes in three tiers, each about 15 % faster and each visibly
  larger on the mast. A bow lantern lights the night water and marks
  bottles and shells within 25 m on the minimap. A copper keel rides
  over the shallowest bars at low tide and opens shortcuts. A diving
  bell under the hull refills your breath when you surface beside the
  boat and marks the boat on the minimap while you dive. Prices are in
  sand dollars plus things that drop in the bands (driftwood, sailcloth
  scraps, pearls).
- **Weapons.** Smith Brakka tempers each weapon in three tiers (more
  damage, plus a visible change: barnacles, then coral on the edge, then
  a glow) for sand dollars and Emberpeak ore.
- **The amount.** About a dozen purchases in all, costing about 1.3
  times what a player earns by the final boss, so there is always a next
  thing to save for. The first fitting is affordable within the first 20
  minutes of play.
- **The shop panel.** Every item shows its change against what you have
  now (speed +15 %, damage +8, in green or red). Items locked by level
  are greyed with their level ("Level 12"), and junk sells in one tap.
  The Hero tab shows the boat with its fittings beside the hero.

**How to check:** A fresh run buys its first fitting before minute 20.
The bigger sail shows in a side-by-side capture and logs a higher top
speed. At level 13 the player can afford less than half of all the
fittings and tempers. Every shop item shows its change in numbers
before you buy it. Over a full run, sand dollars spent come to at least
70 % of sand dollars earned.

**Source:** Mossgate R2 (M5 7): "Brass acorns have real sinks: kiln
upgrades (acorns plus oddments; a +12% staff was bought early),
level-unlocked weapons, a bag upgrade"
(`cleanroom-mossgate-r2/REVIEW.md`, M5;
`mossgate-clean-room/docs/media/hud/shop-kiln-p.jpg`). Cratefall R3's
tinker sells permanent tiers with their effect, the parts they need and
the price (`showcase-zone-clean-room/docs/media/hud/tinker-p.jpg`), and
its pack compares a weapon against the one in hand (`bag-gear-p.jpg`).
Brasscap R2 (U8 7): "item cards with flavour text and green stat deltas
against what you wear" (`cleanroom-brasscap-r2/REVIEW.md`, U8).

## 3. Projected scores

These scores assume the fix-first list (F1 to F11) and the five borrows
are all done. Only the criteria that change are listed; every other
criterion keeps the review's score.

| Id  | Now | After | By                                   |
|-----|----:|------:|--------------------------------------|
| G4  | 5   | 6     | Borrow 3 (camera, framing)           |
| W1  | 5   | 7     | F3 to F5, borrow 1                   |
| W9  | 5   | 6     | F5 to F7, borrow 2 (sightings)       |
| W10 | 3   | 6     | F5 to F7, borrow 3                   |
| W11 | 6   | 7     | Borrow 2 (signal, countdown, card)   |
| M1  | 4   | 6     | Borrow 2                             |
| M2  | 6   | 7     | Borrow 1 (con colours, grey "!")     |
| M3  | 5   | 7     | F1, F4                               |
| M4  | 4   | 7     | F1, borrow 2 (chat)                  |
| M5  | 4   | 6     | F1, borrow 5                         |
| M6  | 5   | 6     | Borrow 5                             |
| M7  | 5   | 7     | F3, F4, borrow 1                     |
| M8  | 6   | 7     | F6, borrow 3                         |
| M9  | 6   | 7     | F8                                   |
| M12 | 6   | 7     | Less friction overall                |
| U2  | 0   | 6     | F2                                   |
| U3  | 4   | 6     | Borrow 4                             |
| U5  | 5   | 7     | Borrow 4                             |
| U8  | 5   | 6     | Borrow 5 (deltas, boat on Hero tab)  |
| U10 | 2   | 6     | F1, borrow 2                         |
| U11 | 5   | 6     | Borrow 4 (hints)                     |
| P2  | 6   | 7     | F6, F10, borrow 3                    |
| P3  | 5   | 6     | Borrow 3                             |
| P4  | 4   | 6     | F6, borrow 3                         |
| P5  | 4   | 6     | F3, F7, F9                           |
| P7  | 6   | 7     | F9, F11                              |

| Category | Now  | After | `?` |
|----------|-----:|------:|----:|
| G        | 6.67 | 6.83  | 0   |
| W        | 6.25 | 6.83  | 0   |
| M        | 5.42 | 6.75  | 0   |
| A        | 6.25 | 6.25  | 0   |
| U        | 4.90 | 6.50  | 1   |
| P        | 5.33 | 6.50  | 1   |
| Overall  | 5.80 | 6.61  | 2   |

U4 and P6 stay `?` until someone plays on a real iPhone. Nothing in this
round touches A. Its weak rows, NPC animation (A7, 4) and the hero's
gear silhouette (A1, 6), are left for the next round (below). The
jumps for U2 (+6) and M4 (+3) come from repairing broken things, not
from borrows. No single borrow adds more than two points to any row.

## 4. Not this round

- **NPC routines and reactions (A7 4).** No zone reaches 7 here (the
  best is 6). A next round could give Nana, Pip and the Stiltwick folk
  hours: open the stall, walk to the dock, sit by the fire at night, and
  duck when a storm hits.
- **Showing the sea held up sooner (W9, W12).** The first 8 to 10
  minutes are a generic beach. A glimpse of the Dry Deep in the first
  two minutes, such as a tide pool that looks down into the glowing
  world below, would pay off the title's promise early. F5 to F7 and
  borrow 2's sightings should lift the notice rate first.
- **Bare faceted cliffs (G1, G2, P1, P3).** The big flat planes at
  Lighthouse Rock, Skull Cove and Mossback need rock detail, scatter
  and coloured shadow shape. This is a look pass, not a borrow.
- **The zone map (U7 6).** It needs names for places you haven't found
  as "?", fog, a legend, pins for vendors, boards and landings, and
  free pan.
- **Combat activities (W6 6).** Contracts you take on from Pip's board
  and an arena wave fight would make fights more than "find and kill a
  count".
- **Exploring hints (W8 6).** Rumours from NPCs and adventurers that
  name a place, and the journal recording them.
- **Music by place (M10 7).** Emberpeak, Mossback and Skull Cove share
  the day theme. The row is already at 7.
- **Effects that bury the read (G6 7).** Maw's bubbles and the finale's
  flood flashes hide the tells in portrait. The row is already at 7.
- **Elites as soft gates (W4 7).** The row is already at 7. Borrow 1's
  con colours make the gates read without a new borrow.
- **The title's Continue and New game (U1 8).** A small change, and the
  row is already at 8.
- **A real iPhone (U4, P6).** Touch feel, safe areas, frame rate and
  heat need Jake on a phone. No borrow can stand in for that.

```json
{"room": "Driftwood", "slug": "driftwood", "author": "opus",
 "review_sha": "8e44c79f7d6ca7f9954bc94d54827b458733c680",
 "fix_first": ["The shop never opens", "There is no loading screen",
               "Menus and talk let you die, and death leaves talk open",
               "The camp kills you in the opening",
               "The camp is walled off from its first quest",
               "The lookout's first step is 1.6 m high",
               "Nobody can walk to Keeper Fitch",
               "Right-click swings instead of aiming on desktop",
               "The wreck and the pirate ship only work when forced",
               "Keeper Fitch says Nana's line", "Prove the run"],
 "borrows": [{"title": "Fair fights: two attackers at most, a warning from off screen",
              "criteria": ["M7", "M2", "W1", "M12"],
              "source": "Cratefall R3 (M7), Brasscap R2 (M2)"},
             {"title": "Other sailors on the sea: adventurers, a light chat, and happenings that call",
              "criteria": ["M1", "U10", "M4", "W11", "W9"],
              "source": "Mossgate R2 (M1, U10), Cratefall R3 (M1, W11)"},
             {"title": "A camera that stays out of the scenery, a body and a boat that never snag",
              "criteria": ["P4", "P3", "G4", "M8", "W10", "P2"],
              "source": "outside (Breath of the Wild, Wind Waker framing); closest Cratefall R3 (P4)"},
             {"title": "A quiet phone HUD, and a full HUD on desktop",
              "criteria": ["U3", "U5", "U11"],
              "source": "outside (Jake's HUD rulings); Cratefall R3 (U5, U11), Mossgate R2 media"},
             {"title": "Fit out the Sandpiper: things worth buying",
              "criteria": ["M5", "M6", "U8"],
              "source": "Mossgate R2 (M5), Cratefall R3 (tinker), Brasscap R2 (U8)"}],
 "projected": {"G": 6.83, "W": 6.83, "M": 6.75, "A": 6.25, "U": 6.5,
               "P": 6.5}}
```
