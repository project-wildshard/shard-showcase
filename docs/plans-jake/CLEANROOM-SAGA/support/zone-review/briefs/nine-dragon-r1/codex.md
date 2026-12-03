# Nine Dragon — R1 borrow brief

**Author** codex · **Date** 2026-12-03 · **Reviewed SHA**
`344f9b5a3eadb1b6d6299730e476e523cfd19308`

| Overall | G | W | M | A | U | P |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 6.14 | 6.50 | 6.92 | 6.25 | 6.00 | 5.70 | 5.50 |

All six categories are below 7. Polish, UI and animation are furthest
below it. Route safety and combat readability are the biggest obstacles
to enjoying the city. Phone touch feel and frame rate are still
unmeasured.

## Fix first

- **Route waypoints along safe ground.** The marker sends the Courier
  off Coin Well and the Throat, into black water in the Sump, and into
  facades on the way to Rat Alley and the pawnshop. In the square it
  points past Lam. Guide the Courier to the next walkable turn,
  crossing, stair or landing, naming the destination level when it
  changes. Mark the well and water boundaries on the minimap. Check from
  a fresh arrival that the first marker takes you to Lam. Follow the
  marker on foot to Rat Alley, the pawnshop, the Heart Pavilion, the
  Seer's place from Lantern Market and Fort Breach in the Sump. Reach
  each without hitting a wall, dropping a floor or entering the water.
  From an intentional descent, the marker should resume from the
  landing.
- **Make the Rat Alley wall tap reachable.** The tap is buried in a
  facade and the alley has no visible hook point. Put the tap on the
  accessible side of the wall and give the alley a reachable fire-escape
  anchor visible from the lane. On a fresh save, follow Granny Mei's
  lesson to a marked first anchor, then reach all three taps from the
  street with ordinary controls and trigger Rat King Lo.
- **Give the Fort Breach its own interaction.** The Dragon Line dock
  takes the door prompt and sends the Courier 270 m away. Give the door
  and the dock distinct approach points and prompts. Try both from the
  same quest state. The breach should open from the door and the ride
  should depart only from the dock.
- **Open Mr. Ho's shopfront.** His plate shows through a solid facade
  from both approaches. Put the pawnbroker and his prompt at a visible
  entrance or counter on the public lane. Find him from both directions,
  stop on the paving and complete a buy and a sell.
- **Keep the camera clear and the footing solid.** The chase camera
  enters storefronts in Rat Alley, catches on poles in conversation and
  under the Heart Pavilion roof, and a station lamp fills part of the
  monorail view. Near enemies can wash the lower frame white, and
  barrels and low props snag the Courier or trap pursuing enemies. Walk
  and sprint the affected lanes in both directions, pan through the
  teahouse conversation, fight Rat King Lo against the storefront and
  ride through the station on both touch layouts. The Courier, the
  attacker starting a swing and the relevant interactable should stay
  legible, and the marked route should be passable without a jump around
  a prop.
- **Stop untelegraphed damage and overlapping attacks.** At the Rain
  Well stair, off-screen damage took the Courier from 66 HP to 12 with
  no warning. Gunners and casters bypass the melee limit at Red Pole Den
  and the Storm Temple, and the Crown pack can kill in about three
  seconds. Give every hostile family the same two-attacker limit for
  overlapping attack sequences, including elites and the dragon's adds
  during its attack windows. Require a clear line of attack for direct
  attacks, and show a directional warning before a hit from outside the
  frame. Pull extra enemies on purpose at the stair, the Den, the Temple
  and on the Crown. Check that each damaging sequence has a visible tell
  or directional warning and that no more than two attackers can commit
  at once.
- **Reset the Crown fight and respawn on solid ground.** Dying during
  the dragon's second phase restores its full bar with the later phase
  still active, and the Courier can reappear 19 m below the checkpoint.
  Restart the encounter at full health in phase one with a single reset
  at death, then put the Courier on the checkpoint platform. Die once in
  phase two and once in phase three. Each time, stand safely at the
  checkpoint, re-enter by choice and see the opening sequence with a
  full bar, with any adds or hazards from the prior attempt cleared.
- **Credit kills and XP for combat.** Climbing and falling credited
  kills the Courier never made. Take the Rain Well stairs up and down
  and dive the Throat past a live pack with no attacks. Kill count, kill
  loot and XP should stay put. Repeat after deliberately knocking a foe
  over a railing and check that the earned kill pays once. Check the
  level curve after the repair so ordinary band fights can still take a
  fresh Courier to level 20.
- **Toggle desktop crossbow aim.** Right-click currently drops aim on
  release. On desktop, draw the crossbow to enter first person,
  right-click and release to stay aimed, then click and release again to
  stop aiming. Holster and verify the camera comes back to third person
  and a fresh draw starts with aim off.
- **Keep quest choices, shops and travel usable.** Quest dialogue can
  hide the vendor branch or hand in a step before the player reaches the
  choice. Nearby dialogue can seize movement mid-walk, and a sleeping
  Dragon Line dock advertises an unusable call. At Granny Mei's
  teahouse, buy and sell with a quest offer, an active quest and a
  hand-in pending. Confirm a hand-in with a choice pays once, after the
  choice, and keep walking past a talk prompt without opening it. Check
  an unattuned dock before and after travel unlocks. After the ending,
  use “Walk the Stack” and accept one endgame bounty from the board.
- **Keep counters and notices readable.** A level-up banner overlaps
  loot, black-water warnings stack, and the Blackout quest and event
  counters look like one task. Trigger the Blackout with the quest
  tracked, level up while receiving loot, and touch the Sump water
  repeatedly. If the quest and event count the same action, use one
  labelled counter. If they count different actions, show the active
  step on the HUD and let the player check the other count in its own
  panel. Each warning should be legible once, and no banner should cover
  a choice or control.

Run the main story end to end from level 1 with ordinary controls.
Include an intentional Throat dive with an umbrella landing, a Crown
death and retry, the ending and a reload of the finished save. Rerun
side quests and bounties, including Coil Wardens, and check that the
required enemies and hand-ins can be found and completed in play.

## Five borrows

The starting number for each borrow includes any change credited to the
repairs above.

### 1. Give every turn a landmark and safe footing

**Criteria** W10 5 → 6, G4 5 → 6, P4 5 → 6.

**Build.** Make three journeys readable with the waypoint hidden. On the
way from Nine Dragon Square to Rat Alley, use the fire escapes and shop
signs to lead from the square to the alley mouth. At the Heart Pavilion
and Lantern Market, frame the pavilion roof or the lit stairhead at each
turn beside the wells. In the Sump, keep the fort gate in sight from the
raised walkway and use low lamps to mark its landings. Rail or block all
lethal edges beside those through routes. Give The Leap its own obvious
entrance and room for one deliberate jump and umbrella deployment. Walk
and sprint all three routes both ways, with an orbit at each well
crossing and a pan from both ends of the Sump walkway. At every decision
a visible landmark or sign should identify the next turn, and every
through route should hold the Courier clear of the drop in ordinary
travel. The Leap should still give a clean dive in one jump.

**Source.** Outside bar. The catalogue's W10 note calls for landmark-led
roads and guarded lethal edges. Its G4 and P4 notes add a readable play
camera from the road and a camera that pulls in when geometry gets
close. [Catalogue](../../CATALOGUE.md#w10-built-well)

### 2. Give each dangerous attack a visible answer

**Criteria** M7 6 → 7, A5 6 → 7.

**Build.** Use three distinct tells on the existing enemies. A Neon
Visor gunner shoulders the weapon and paints the firing lane, a Storm
Temple caster raises a ward and marks the strike on the paving, and Rat
King Lo draws his club back for a committed swing that leaves him open.
Give each signature move at least 0.8 s of readable warning. Lo's club
should stick in the paving for at least 1.2 s if the Courier baits the
swing and dodges clear, close enough to punish with either jian or
crossbow. Keep the tells identifiable through rain and through the edge
indicator when the attacker leaves the frame. In sound-off portrait
play, read each move and evade it on three consecutive attempts with
ordinary gear, then land at least one hit in Lo's opening with each
weapon. Check an intentionally missed dodge too, so the move still has a
cost.

**Source.** Cratefall R3. The merged M7 and A5 notes show two outdoor
attackers at most, ground tells and directional warnings. The elite
sheets show one tell, one answer and one recovery per signature move.
[Cratefall R3
review](../../cleanroom-cratefall-r3/REVIEW.md#criteria-in-detail)

### 3. Make the backstreets worth a stop

**Criteria** W8 5 → 7, W9 6 → 7.

**Build.** Give one existing find on each of the nine streets its own
trail from a normal route. A cut copper strand leads to a scroll under a
Taiping fire escape, a lantern hung on the wrong side of a Lantern
Market stall marks a cache on its roof, and knotted mooring cord leads
to a chest on a lit Stilt Village landing. Put two optional stops on the
opening route, each with a clue visible from the street, a detour of
20–60 s and a clear route back. Break up the quieter walks before Rat
Alley and after Auntie Seven with things visible even when the Courier
stays on the main route. On the walk to Rat Alley, show where the Rats
have stripped copper from the street to feed the taps. After the noodle
stall, open a view down the Throat from behind a rail and frame the safe
way onward. Track scroll, cache and chest totals by street, and pay the
best detours in useful supplies or equipment. Walk all 20 scrolls, 36
caches and 16 chests from playable ground to verify reachability and
pickup credit. Time 15 minutes of active play from a fresh save without
a guide. Adjust the route until it averages a genuine notice every
20–40 s and an interaction every 1–2 min, with a deliberate set piece
between minutes 5 and 15. Count clues and reveals seen in the city.
Exclude loot, repeated notices and accidental falls.

**Source.** Brasscap R2. Both players found survey caps on their routes.
The zone has 20 caps, 28 chests and a records page for finds. Its two W9
samples show finds and vistas breaking up walks between fights and
hand-ins, with notices about 30 s apart. [Brasscap R2
review](../../cleanroom-brasscap-r2/REVIEW.md#the-criteria)

### 4. Let the ward radio connect people you can meet

**Criteria** M1 5 → 7, M4 6 → 7, U10 4 → 6.

**Build.** Put three recognisable people on the ward radio and in the
city. A wire mender crosses Taiping Ward, a lantern runner travels the
market and a watch volunteer checks the Rain Well landing during the
Neon Visor Raid. Let them make short calls about a real state of the
city, such as the raid starting, a rare appearing nearby or lights
returning after the Blackout. The idle HUD shows a radio icon with an
unread badge. Open it for a short local channel with two replies,
“Where?” and “Heard,” with answers from the person who called. In a
ten-minute visit see two named callers in person, see one go to the
place they called about, and use both replies. An expired report should
stop sending the Courier to its location. From that screen, return to
the street and test accepting and tracking an offer, buying one item and
selling one item through the visible controls.

**Source.** Cratefall R3. Named simulated adventurers travel, report
local activity, arrive at a timed event and respond to quick replies.
Chat opens from a badged icon. [Cratefall R3
review](../../cleanroom-cratefall-r3/REVIEW.md#criteria-in-detail)

### 5. Quiet the HUD between fights

**Criteria** U3 4 → 6.

**Build.** Give the Courier one short line beneath the minimap for the
next step. A live activity can take that slot and hand it back when it
ends. Show HP in combat and during immediate damage feedback, and put
persistent level and XP in the Bag. Keep one toast visible for 2.5 s and
put the full loot list in the Bag. Keep the right-thumb action centres
fixed within each orientation when the crossbow is drawn or holstered.
Use at most seven fight buttons, with one fire button and aim or reload
taking contextual slots. On both touch layouts, walk through the square,
draw and reload the crossbow, trigger a level-up with loot during the
Blackout, then leave combat. Capture each state and count the action
buttons, toast and activity slots. Check that combat health and the
off-screen attack warning are easy to see throughout the fight and that
the quiet layout returns afterwards.

**Source.** Outside bar. The catalogue's U3 note records Jake's phone
HUD rules for a single activity chip, one 2.5 s toast, combat HP, a
badged chat icon and stationary right-thumb buttons.
[Catalogue](../../CATALOGUE.md#u3-hud)

## Projected scores

| Category | Criterion changes from the merged review | Projected |
| --- | --- | ---: |
| G | G4 5 → 6 after repairs and landmark framing | 6.67 |
| W | W10 4 → 5 in repairs → 6 with route finish. W8 5 → 7 and W9 6 → 7 with the find trails and timed opening. | 7.33 |
| M | M7 5 → 6 in repairs → 7 with distinct tells and counters. M9 6 → 7 in repairs. M1 5 → 7 and M4 6 → 7 with the ward radio and working quest and shop access. | 6.75 |
| A | A5 6 → 7 with readable enemy movement through wind-up, strike and recovery | 6.13 |
| U | U11 5 → 6 in repairs. U10 4 → 6 with the radio and working shop access. U3 4 → 6 with one chip, one toast and contextual controls. | 6.20 |
| P | P4 4 → 5 in repairs → 6 with the route and crossing pass. P5 6 → 7 with reliable retries and interactions. P2 5 → 6 once camera, storefront and HUD obstruction are cleared. | 6.17 |

**Projected overall 6.54**, using unrounded category means. U4 and P6
remain unscored pending a real-phone test.

## Not this round

- A lasting sink for surplus 文 and a rebalance of elite payouts.
- Named shopkeepers' work routines and gesture loops, and close-up
  modelling for the Courier and residents.
- A full top-down plan for each street and a more detailed loading
  screen.
- Stronger consequences and distant signals for expired or failed
  happenings, and a citywide event schedule.
- Cast shadows, new facade materials and an orbit pass beyond the
  selected routes.
- Device performance, touch feel and audio mix measurements on an actual
  iPhone.

```json
{
  "room": "Nine Dragon",
  "slug": "nine-dragon",
  "author": "codex",
  "review_sha": "344f9b5a3eadb1b6d6299730e476e523cfd19308",
  "fix_first": [
    "Route waypoints along safe ground",
    "Make the Rat Alley wall tap reachable",
    "Give the Fort Breach its own interaction",
    "Open Mr. Ho's shopfront",
    "Keep the camera clear and the footing solid",
    "Stop untelegraphed damage and overlapping attacks",
    "Reset the Crown fight and respawn on solid ground",
    "Credit kills and XP for combat",
    "Toggle desktop crossbow aim",
    "Keep quest choices, shops and travel usable",
    "Keep counters and notices readable"
  ],
  "borrows": [
    {"title": "Give every turn a landmark and safe footing", "criteria": ["W10", "G4", "P4"], "source": "outside"},
    {"title": "Give each dangerous attack a visible answer", "criteria": ["M7", "A5"], "source": "Cratefall R3"},
    {"title": "Make the backstreets worth a stop", "criteria": ["W8", "W9"], "source": "Brasscap R2"},
    {"title": "Let the ward radio connect people you can meet", "criteria": ["M1", "M4", "U10"], "source": "Cratefall R3"},
    {"title": "Quiet the HUD between fights", "criteria": ["U3"], "source": "outside"}
  ],
  "projected": {"G": 6.67, "W": 7.33, "M": 6.75, "A": 6.13, "U": 6.20, "P": 6.17}
}
```
