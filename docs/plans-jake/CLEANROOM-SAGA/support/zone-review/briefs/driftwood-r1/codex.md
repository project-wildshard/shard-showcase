# Driftwood round 1

**Author** codex · **Date** 2026-12-01
**Reviewed SHA** `8e44c79f7d6ca7f9954bc94d54827b458733c680`
**Overall** 5.80/10 · **G** 6.67 · **W** 6.25 · **M** 5.42 · **A** 6.25
· **U** 4.90 · **P** 5.33
**Weakest categories** UI and HUD (4.90), polish (5.33), MMO feel
(5.42). World and animation tie at 6.25, with graphics also below 7 at
6.67. Phone HUD and phone frame rate are unscored.

## Fix first

1. **Open wares at all three vendors.** The wares choice ends in a line
   and a Done button at Nana Koa, Odessa and Granny Wren. Open the
   correct Buy/Sell panel from that choice and make closing it return
   control cleanly. On an ordinary save, buy and sell once at each
   vendor on a viewport the room supports, covering touch and desktop
   across the three. At Nana's stall, one coconut costs 12 sand dollars
   and sells for 6. Check that the bag and purse move once per tap, that
   refusing an unaffordable purchase leaves both intact, and that a
   purchase persists on reload. At Odessa's stall, buy and fit one boat
   upgrade, then observe its effect on the water.
2. **Give chat a working local view.** There is no chat control or
   input. Add a speech icon with an unread badge on touch and an Enter
   shortcut on desktop. Open a local Harbour log with a tide-change
   notice and one preset reply that posts under the hero's name. Check
   that one tap posts one line, opening the log clears the unread badge,
   and closing it returns tap and key input to play. This gives the
   repaired shop and chat their basic player entry points.
3. **Give cold startup a loading screen.** The player sees a plain navy
   fill before the live title. Show the Driftwood wordmark over a
   faceted view of the Sandpiper above the bright water and its dark
   underside. Give the current load stage in plain language and a
   progress indicator backed by actual readiness. In each phone
   orientation and on desktop, throttle a cold load enough to see the
   artwork and at least two stage changes. Confirm progress reaches
   completion when the title is ready and that a warm load can go
   straight through.
4. **Protect camp, menus and respawn.** Gulls, jellies and lightning can
   kill a fresh hero at the fire, board or mid-conversation. Keep the
   spawn beach, fire, stalls and board inside a boundary that stops
   hostile pursuit, lightning damage and Frenzy attacks. Pause the
   simulation during dialogue, shopping, map, bag and settings. Resolve
   a death at the moment it occurs and clear interaction and menu state
   before respawn. Try three lures across the camp boundary with each of
   a gull and a jelly. Check safety at the board through a live Frenzy
   and a storm. Open each of those five interfaces next to a live
   wind-up outside camp, wait 10 real seconds, then close it. HP, tide
   and event clocks hold during the pause and the wind-up resumes where
   it stopped. Die as a conversation is opening, respawn at camp and at
   Port Barnacle, and walk and talk immediately in both places.
5. **Reconnect the crab meadow and lookout.** From camp, the first quest
   points through a bank, and the lookout's first step sits about 1.6 m
   above the slope. Make the east ramp the visible exit to the crabs,
   clear counter corners out of the walking line, and run a continuous
   stair from the slope to the lookout pickup. Aim the route cue at the
   ramp or stair foot until the turn is made. With a fresh save, walk
   from Nana to the crabs and back, then collect the lookout item and
   take the zipline. Do three ascents with ordinary walking at different
   approaches. Check that the hero clears every tread with grounded feet
   and that a missed approach can turn around beneath the deck.
6. **Make Keeper Fitch reachable on foot.** The Lighthouse Rock goal
   points at the summit, and both approaches stall below it. Make one
   continuous landing-to-cottage route with a clear landing, a climb
   that stays walkable around its bends and protected drop edges. From
   both a swim and a boat approach, walk to Fitch, advance the objective
   and return to the landing. Use normal movement the whole way. Check
   that his idle greeting speaks from the lighthouse and refers to his
   lamp or the waters off the rock. The wrong greeting currently points
   north to the island he is standing on.
7. **Free the boat and the blocked slopes.** The first Sandpiper launch
   can beach on the low-tide sandbars without a readable way out. Keep a
   deep exit from the jetty at both tides, and give a grounded boat an
   explicit backing-off action. Ground it deliberately on two different
   banks, recover within five seconds of using the action, and sail out.
   At Mossback, walk and dodge across the slope that stopped the melee
   run, then approach a same-band target across it and land a hit. Check
   Gull Rock's stair treads for sinking feet on ascent and descent and
   correct any reproduced contact error.
8. **Fix the chase camera at its pinch points.** Awnings, fronds, sail
   and hull can swallow the view, and Rustjaw fills the close wreck
   camera. Pull the camera in before solid obstructions, fade near
   foliage and the sail when they hide the hero, and give close dialogue
   a clear angle. Light the Marigold's walking line and attack surface
   enough to read at night. In portrait and landscape, orbit at the camp
   awning, take the Twin Palms zipline, board the Sandpiper and circle
   Rustjaw along the wall. For each pass, check that the camera stays
   outside solid surfaces and that the hero, next step or active attack
   tell stays legible as appropriate.
9. **Restore the desktop aim toggle.** Right-click does a heavy swing.
   In desktop play, one right-click should draw the selected ranged
   weapon into first person, and the next should holster it and return
   to third person. Test three cycles with the harpoon and three with
   the flintlock, firing once on each draw. Check that the browser menu
   stays closed and the normal melee heavy attack still works. Confirm
   the touch draw and holster still work in both orientations.
10. **Play the wreck exit and pirate boarding through.** A pre-quest
    visit can start Rustjaw by accident, and the assisted run had to
    force both the wreck escape and ship boarding. Let a pre-quest
    visitor explore the accessible hull and leave safely. During the
    quest, make the Rustjaw encounter a deliberate step with a readable
    way out. Walk in at low tide, win, swim out as the hold floods, and
    see the objective advance once. On the Grinning Gull, sail
    alongside, climb from the Sandpiper using a visible boarding point,
    advance the quest on reaching the deck and fight Captain Scuttle by
    hand. Repeat the wreck exit and boarding after a failed attempt or
    reload and confirm the quest remains finishable.
11. **Remove the known unfair deaths.** Starter pursuers reach safety,
    the lighthouse and Anglers' Hollow pile on, ash hawks landed 18 hits
    in nine seconds at band level, and Old Hunger's opening can cover
    its first warning. Clear enemies off the mandatory lighthouse stair
    and space the first attack wave in the Hollow and at Emberpeak so no
    more than two can attack the hero together. At Maw, keep bubbles off
    the attack tells. At Old Hunger, return the camera and controls
    before the first wind-up, and tune the existing fight so dodging
    pays. Check a same-band 30-second pack encounter at each hotspot.
    Run the final fight three times with earned level-20 kit and eight
    coconuts total per attempt. A player or fair bot clearing roughly
    60% of warned hits should win at least twice, with successful runs
    in roughly 1–2 minutes. A stationary run should lose. Check each hit
    against a readable warning, including the first hit after the intro.
12. **Prove the whole chain from the beach.** The observed finish used
    assists that skipped travel and transitions. After the repairs, take
    a fresh level-1 save to the finish on an iPhone in Safari with
    ordinary input, earned levels and ordinary shops. Include a death
    and restart, both wreck and ship transitions, the Pearl Warden and
    Maw with the current four-second heal cooldown, and Old Hunger.
    Observe the completion card, choose Keep exploring, then reload and
    check the completed quest and access to the world. Sample landscape
    and desktop on the same build for combat and heal input, and watch
    for a recurrence of the one-off invalid geometry error during the
    full run. Record any reproduced failure with its triggering action
    and fix it before calling the chain clear.

## Five borrows

Arrows start from the projected score after repairs where the same
criterion appears in both sections.

### 1. A tide-marked first voyage

**Lift** W1 6 → 7, W9 5 → 7, W10 5 → 6, U11 5 → 6

**Build**

Make the opening read as four legs, from camp to crab meadow, up to the
lookout, out through the channel and onto Lighthouse Rock. Put one
destination cue at each decision point. Use shell-topped posts at the
camp ramp, rope lashings to draw the eye up the lookout stairs, paired
striped floats through the low-water channel and a warm lamp below the
lighthouse switchback. Show the next reachable cue from each junction,
even at night or in rain. Keep shelf edges railed where a missed turn
could kill the hero. The first time the hero needs to back off a bank,
whistle the boat or dive, put the corresponding input hint at the point
of use. Remember each hint across a return visit and reload.

Bring the sea into the first five minutes. On the crab-meadow return,
route the hero past a shallow shelf where an 8–12 second retreat of foam
reveals a luminous slit below the water and a school of fish turning
over it. The player keeps control and can watch from dry ground in
portrait. In the next ten minutes, put the lookout sightline, the launch
and the low-tide view of the Marigold on the natural forward route.
Space distinct sightings and interactions along the legs, using the
existing hand-ins and finds as stops. Check two unboosted fresh
15-minute runs. Both should reach the first fight by 2:30, see the shelf
reveal by 5:00 and launch by 10:00. Log 23–45 distinct notices with a
mean gap of 20–40 game seconds, substantial interactions about every 1–2
minutes and one or two playable set pieces. Record short bursts
separately from travel gaps. A notice is a new sight or event the runner
can point to in the world. In a separate night and low-tide pass, follow
all four legs through to Fitch from the cues in play.

**Source**

Outside bar. The density target measures new sights and encounters over
a fresh 15-minute run, with a set piece every 5–15 minutes. The path
standard keeps a landmark visible, puts rails or blocks beside lethal
edges and calls for a clear walk through the appropriate level band.
[Catalogue W9 and
W10](../../CATALOGUE.md#w9-density-and-flow-timed-over-15-min-of-play).

### 2. Two threats, a clear tell

**Lift** M7 6 → 7

**Build**

Apply the same attack budget to beach swarms, pirates, birds and Dry
Deep packs. At most two enemies can commit to a damaging attack on the
hero at once, even when two groups meet. The others feint, circle or
wait with their entry lane visible. Each attack gets a directional shape
on land or a readable volume in water, visible from wind-up through
impact. Give ordinary attacks at least 0.65 seconds of warning and heavy
strikes at least 1.0 second. If the source is off-camera or the tell is
hidden by terrain, show a bearing marker at the unobstructed edge until
impact or cancellation. For tentacles and other multi-part attacks, keep
at most two simultaneous sources of damage and leave a reachable safe
lane.

Keep different answers in play. At the beach, Old Pincer's guard opens
after a missed claw. On the lava slopes, the ash hawk exposes its
approach before a dive. In the Dry Deep, the Hollow Stalker's marked web
lane allows a sideways escape. In portrait and landscape, pull five foes
across adjacent groups and record 30 seconds each on land, below the sea
and in a Frenzy. Count committed attackers and match each damage event
to an earlier visible or edge warning, then turn away deliberately
before one attack in each test to check the edge marker. Separately
evade the three signature attacks and confirm a real punish window on
each. Include one muted pass and one fight with all effects on.

**Source**

Outside bar. The fair-fight standard caps simultaneous attackers at two
and requires an advance tell and a warning for every off-screen
attacker. Its examples use readable attack shapes and room to make a
correct response. [Catalogue M7](../../CATALOGUE.md#m7-combat-is-fun).

### 3. Work posted at the jetty

**Lift** M3 6 → 7, M5 5 → 6, M6 5 → 7, W6 6 → 7

**Build**

Give Pip's board two jobs the player opts into, with a place,
recommended level, payoff and turn-in shown up front. Leave the existing
first-kill titles on their own tab. At level 1–3, a shore job asks the
hero to clear three scuttlers from the outer footpath and reset one crab
pot beside it. At level 4–6, a bell job sends the hero to the Stepping
Sands to hold the frame through two pairs of attackers, then ring it
before the tide returns. Pay on return to the board. If the bell job
times out or the player falls, keep the job open with a retry at the
bell. Accept only one board job at a time and show which one is tracked.

Tie the first haul to a purchasing choice. The shore job pays about 40
sand dollars and drops sellable crab shell at 4 each. Tune the early
quest and common kills so one clean round of the job and main story
reaches around 60 by the first launch, without a grind. At Nana's stall,
add one 60-sand-dollar Cork Lining charm that cuts ordinary incoming
melee damage by 10% while equipped. Leave coconuts available at 12 each
so healing now and a permanent benefit compete for the same purse. At
Port Barnacle, show the actual benefit of the Broad Sail and Bow Lantern
before the player pays, alongside the fitting's unlock and owned state.
Keep the Diving Bell's story gate.

Check on two fresh routes. On one, accept, track and turn in the shore
job, sell a shell, equip the charm, and take a comparable ordinary melee
hit with and without it. On the other, spend some of the same haul on
healing, buy the Broad Sail or Bow Lantern later and demonstrate its
effect from the Sandpiper. Both routes should reach a visible payoff in
15 minutes and be able to continue into the next level band. Clear the
bell job once and deliberately let it expire once. Check that only one
payout is issued per completed job, including after reload.

**Source**

Cratefall. Its board offers three opt-in kill contracts with terms and
payment visible, and the review records a 60-scrip bow bought and
equipped in play. Sellable parts and tiered upgrades turn early earnings
into a way to change the next fight. [Merged review, W6 and
M3–M6](../../cleanroom-cratefall/REVIEW.md#w-good-zone-content-world).
Media in the source room includes `docs/media/hud/contract-board.jpg`
and `docs/media/hud/tinker.jpg`.

### 4. Other crews on the water

**Lift** M1 4 → 6, M4 6 → 7, U10 5 → 6

**Build**

Add three named local sailors as simulated adventurers. Give each a
distinct silhouette, a boat pennant and a job visible in motion. One
carries a coil from the camp jetty and casts off for Twin Palms. One
crosses between Stiltwick and the shoals and hauls in a line. One sails
from Port Barnacle and secures the boat on its return. Run the routes as
part of the island clock. Let one crew investigate an existing Ghost
Tide when it is nearby, then go back to its circuit. Give each sailor a
wave or a nod in response to the hero when close. Keep their activity
separate from player enemies and loot.

Use the Harbour log for lines tied to things that have happened. A
sailor who passes the shoals can report low water, and a crew that went
to look can report the ghost sails. Keep a single Harbour channel and
offer three one-tap replies such as a wave, thanks and asking about the
tide. Answer a tide question from the current tide. Keep the log usable
offline, the unread count accurate and the closed view to the speech
icon and badge. Allow at most two ambient posts per minute and avoid
repeating a line within the same 15-minute session.

Check a fresh 15-minute game-clock run in which the hero never starts a
conversation. Observe two crews move between distinct endpoints and see
two location or event reports that match the world state. Open chat by
icon and by Enter, post one reply from each input mode, and see one
correct tide answer and one local acknowledgement. In a second run, stay
away from the ghost event and check that the crew acts and returns
anyway. Check that the badge clears on read, and that the crew cannot
spend the hero's items, take rewards or finish the hero's fight.

**Source**

Cratefall. Named simulated adventurers travel, fight, gather at a live
happening and answer preset replies. The review measured about seven
lines a minute and a badge often stuck at `9+`. [Merged review, M1, M4
and U10](../../cleanroom-cratefall/REVIEW.md#m-good-and-fun-mmo). Media
in the source room shows the actors and reply panel in
`docs/media/features/adventurers.jpg` and
`docs/media/features/zone-chat.jpg`.

### 5. Give the action room on screen

**Lift** U3 4 → 6

**Build**

Keep one short chip below the minimap. It carries the tracked objective
in exploration, gives up its seat to the active activity and restores
the objective when the activity ends. Use one edge toast slot with a
2.5-second lifetime. Merge simultaneous XP and loot into one useful
result or the bag log. Send level and purse details to the hero view,
and show player HP in combat. Preserve the boss's phase and tell where
they can be read in a fight. Keep the chat icon and badge at the edge.

Make attack and fire share one fixed primary seat, with dodge and
coconut in fixed seats beside it. Use the remaining seats as context
demands, including sailing and diving. Put the whistle and other
infrequent actions behind a reachable secondary control. On a phone,
budget at most seven thumb action buttons in a fight, counting a live
context action. In landscape, make the primary about 18% of usable
height, and make every other target at least 44 points in either
orientation. Keep controls inside the safe areas. The middle 30–70% of
width and 22–75% of height is for the view, prompts, crosshair, combat
text and waypoint. Move the waypoint to an unoccupied edge position when
a control would cover it.

Compare 402×874 and 874×402 captures and confirm by thumb on an iPhone
in Safari. Capture quiet camp, a melee fight, aimed fire, sailing, an
activity and the Old Hunger flood. Trigger a level-up, a discovery and
loot together. Check one toast visible for 2.5 seconds, one objective or
activity chip, HP hidden at rest, no clipped targets or overlaps, and
attack, dodge and heal positions stable within each orientation. On
desktop, run the same notification burst and check that the key-labelled
action bar stays usable.

**Source**

Outside bar. The phone HUD standard uses one chip, one toast slot for
2.5 seconds, combat-only HP and fixed thumb seats. The measured action
budget also sets a maximum of seven buttons and a 44-point minimum for
secondary targets. [Catalogue U3](../../CATALOGUE.md#u3-hud), [rubric
U](../../RUBRIC.md#u-ui-and-hud-well-designed).

## Projected scores

The changed criteria are listed below. Phone HUD (U4) and phone frame
rate (P6) have no score and are excluded from their category averages.
The overall uses all six unrounded category averages. Projections depend
on the player-facing checks above passing.

| Category | Review | After fixes | After five borrows | Changed criteria, review → fixes → final |
|---|---:|---:|---:|---|
| G | 6.67 | 6.83 | 6.83 | G4 5 → 6 → 6 |
| W | 6.25 | 6.50 | 6.92 | W1 5 → 6 → 7, W6 6 → 6 → 7, W9 5 → 5 → 7, W10 3 → 5 → 6 |
| M | 5.42 | 6.00 | 6.67 | M1 4 → 4 → 6, M3 5 → 6 → 7, M4 4 → 6 → 7, M5 4 → 5 → 6, M6 5 → 5 → 7, M7 5 → 6 → 7, M8 6 → 7 → 7, M9 6 → 7 → 7 |
| A | 6.25 | 6.25 | 6.25 | |
| U | 4.90 | 5.70 | 6.10 | U2 0 → 5 → 5, U3 4 → 4 → 6, U10 2 → 5 → 6, U11 5 → 5 → 6 |
| P | 5.33 | 6.17 | 6.17 | P2 6 → 7 → 7, P4 4 → 5 → 5, P5 4 → 6 → 6, P7 6 → 7 → 7 |
| **Overall** | **5.80** | **6.24** | **6.49** | |

## Not this round

- Daily rotations and a balance pass on the level-20 boss echoes.
- A countdown and distant signal for each of the existing seven
  happenings.
- A full town schedule for quest givers and merchants, and a new NPC
  model kit.
- Con colours, level-curve changes and new elites as soft gates.
- Free-panning chart layers, a full cartographic legend and equipment
  comparison.
- An island-wide pass on bare cliffs, reverse views and empty stretches
  of sea.

```json
{
  "room": "Driftwood",
  "slug": "driftwood",
  "author": "codex",
  "review_sha": "8e44c79f7d6ca7f9954bc94d54827b458733c680",
  "fix_first": [
    "Open wares at all three vendors",
    "Give chat a working local view",
    "Give cold startup a loading screen",
    "Protect camp, menus and respawn",
    "Reconnect the crab meadow and lookout",
    "Make Keeper Fitch reachable on foot",
    "Free the boat and the blocked slopes",
    "Fix the chase camera at its pinch points",
    "Restore the desktop aim toggle",
    "Play the wreck exit and pirate boarding through",
    "Remove the known unfair deaths",
    "Prove the whole chain from the beach"
  ],
  "borrows": [
    {"title": "A tide-marked first voyage", "criteria": ["W1", "W9", "W10", "U11"], "source": "outside"},
    {"title": "Two threats, a clear tell", "criteria": ["M7"], "source": "outside"},
    {"title": "Work posted at the jetty", "criteria": ["M3", "M5", "M6", "W6"], "source": "Cratefall"},
    {"title": "Other crews on the water", "criteria": ["M1", "M4", "U10"], "source": "Cratefall"},
    {"title": "Give the action room on screen", "criteria": ["U3"], "source": "outside"}
  ],
  "projected": {"G": 6.83, "W": 6.92, "M": 6.67, "A": 6.25, "U": 6.10, "P": 6.17}
}
```
