# Driftwood — round 1 build brief

> Written by: Codex (`codex`)
> **State:** draft, 2026-12-05.

- **Reviewed SHA** `8e44c79f7d6ca7f9954bc94d54827b458733c680`
- **Overall** 5.80/10. **G** 6.67 · **W** 6.25 · **M** 5.42 ·
  **A** 6.25 · **U** 4.90 · **P** 5.33.
- **Weakest** UI/HUD, polish and MMO feel, in that order. World and
  animation are tied at 6.25. All six categories are below 7.

## Fix first

1. **Open all three shops.** Nana Koa, Odessa and Granny Wren answer
   the wares prompt with a line and a dead end. At each counter, open
   the shop from dialogue and buy and sell one stocked item through
   the visible controls. Check the displayed price against the exact
   wallet and bag change, including after a reload. Leave the shop
   and walk away on touch and keyboard.
2. **Protect the camp and clear death overlays.** Gulls and jellies
   follow players to Nana and Pip, Feeding Frenzy puts the swarm on
   the board, and lightning hits players at camp. Make the fire,
   counters and board safe. Keep event combat outside the hub and
   make pursuers break off at its boundary. In the field, pause
   damage and the world clock during dialogue, map, bag, shop and
   settings. Check each with a hostile mid-wind-up, then close it and
   resume cleanly. Lure a pack back to the board during a storm and
   a Frenzy and take zero damage there. Die in the field and verify
   that respawn opens with a single death/recovery flow, clears old
   overlays and gives movement back on the first input.
3. **Walk the starter route and lookout.** The crab waypoint points
   through the camp bank, the counter snags the hero, and the first
   lookout tread starts 1.6 m above the slope. Mark the east ramp
   from Nana and route the waypoint through it. Connect the stairs
   to the approach with grounded treads and landings. From Nana,
   walk to the first scuttlers and back, then walk up and down the
   lookout and take the quest pickup. Check both directions at
   walking and running speed for catches, foot sinking, slipping
   under the deck and any jump required on the marked stair.
4. **Reach Keeper Fitch on foot.** Players land at Lighthouse Rock
   and stall against its steep faces with the goal above them.
   Mark a continuous path from a usable landing, point to each
   turn before pointing at the summit and give the ridge safe
   footing. Sail in on the active quest, reach Fitch with ordinary
   walking inputs and hand in, then return to the landing. Make
   Fitch's idle line speak from the summit, for example by pointing
   out the dark lamp above him. Check it before and after hand-in.
5. **Get the Sandpiper off the shoal.** On first launch, the boat
   grounds with no visible way into deeper water. Mark one working
   channel with paired floats and line up the departure with it.
   Grounding elsewhere should show the way back to deeper water.
   At both high and low tide, sail past the last float on the first
   attempt and reverse off a deliberately grounded bank in one
   manoeuvre. Teach the whistle and look-down dive on first use
   with one prompt each.
6. **Prove wreck escape and ship boarding.** A played run forced
   both steps, and visiting the Marigold early could start Rustjaw.
   Let players visit the reef and wreck approach early. Start the
   boss only on the right quest and a deliberate arena entry.
   Enter at low tide on the quest, defeat Rustjaw and leave with
   the quest advancing. Also run the exit through a rising tide
   using the swim route. On the ship step, sail alongside, board
   by the marked handholds, beat Captain Scuttle at the intended
   level with ordinary attacks and collect the chart. Check both
   quest transitions with normal inputs and saved progress.
7. **Make dangerous hits readable and answerable.** Five foes can
   pile on at Lighthouse Rock, packs converge in Anglers' Hollow,
   and band-level ash hawks landed 18 hits in nine seconds. In
   ordinary fights allow at most two foes to wind up or deal an
   attack at once. Start a directional edge cue with each off-screen
   tell. Test all three encounters at their listed bands, including
   turning away from a wind-up and retreating after a missed dodge.
   Keep Maw's tells legible through bubbles, and return control
   before Old Hunger starts the first tell. Recheck both with the
   current four-second heal wait. Require a level-20 Old Hunger win
   in about two minutes with ordinary gear, roughly six in ten
   warned hits dodged and at most eight coconuts.
8. **Free the camera and clear blocked prompts.** At the camp
   awnings, dialogue counter, lookout, zipline, Sandpiper boarding
   and Marigold hull, the camera can bury the speaker, hero or boss
   in scenery. Clear those sightlines and give Rustjaw room for the
   hero and its attack tell to fit together. Walk or ride each
   route and fight Rustjaw in portrait and landscape. The camera
   stays outside solid scenery, the speaker and warnings remain
   visible, and the Dry Deep waypoint clears the whistle button.
   Open a menu during a quest update and keep its buttons usable.
   Walk the Mossback quest slope end to end without sticking.
9. **Restore desktop aim.** Right-click currently swings heavy.
   With the harpoon or flintlock drawn, verify first person and
   that one right-click toggles sights on through release and the
   next toggles them off. Holster to return to third person and
   verify the deliberate melee heavy input still works.
10. **Show a loading screen.** The boot frame is a plain blue fill.
    Show an illustrated cutaway of an island under the ringed
    planet with an Isles fact and a progress indicator tied to
    actual load stages. On a throttled cold start see it from the
    first painted frame through a clean handoff to the interactive
    title. Check the art, text and progress in both phone
    orientations and desktop.
11. **Give the zone a working chat panel.** There is no chat
    surface and Enter is inert. Add a quiet harbour signal icon
    with an unread badge and a small log of named local messages.
    Enter or a tap opens it. Provide a reply and a named response
    to make the interaction testable. Check that the badge clears
    on open, one reply posts once, and closing returns control.
12. **Prove a fresh run.** The ending and reload worked on runs
    that used assisted travel, combat or quest steps. Start at
    level 1 and reach the ending from ordinary player inputs,
    including one death and restart. See the Tide Crown complete
    card, choose Keep exploring, reload and confirm the completed
    save. Record the chain without forced quest steps, travel,
    level changes or strikes.

## Five borrows

### 1. Show the tide in the first minute

**Lift** W1 6 → 7, W9 5 → 7.

**Build.** Before the crab errand, let Nana ask the player to pull
a sounding line at the camp dock. The float rolls, foam parts over
a reef cleft and the player gets a brief look at Dry Deep lights
through the water before Nana points out the ramp. Stage one
readable view that plays from the dock on either tide and fits a
ten-second portrait clip. Use the existing boat commission to carry
the next beats. Place its first useful pickup on the crab return
leg. On the first outbound sail, send a school of flying fish
alongside the bow where players can steer beside it and see the
school arc over the channel into clear water.
Keep the dock reveal within 60 seconds of first control, the first
hand-in within three minutes and control of the Sandpiper within
five. On two fresh 15-minute runs, one direct and one with a short
detour, log at least two playable set pieces, a mean of 20–40
seconds between new world notices and a meaningful interaction at
least every two minutes. Count sightings, places and reveals.
Exclude loot, XP, chat and repeated HUD notices.

**Source.** Mossgate R2 ties the first interaction to its world
premise. The three opening fires wake the yard within a minute.
The two timed runs found 27 and 38 notices, with later reveals and
activities along the main route. The six-second portrait clip
shows one interaction flaring into a world change in play. See W1,
W9 and the timing table. Mossgate media at `f206d0b0ea11`,
`docs/media/clips/light-a-brazier.mp4`.
[Mossgate R2 review](../../cleanroom-mossgate-r2/REVIEW.md)

### 2. Turn the first bounty into a choice at the dock

**Lift** M5 5 → 7, M6 5 → 7.

**Build.** Let Nana fit a choice of two items after the first
scuttler quest and its first-kill bounty claim. A reef-cord binding
adds about 10% to the driftwood sword's basic hit. A shell
wristguard gives about 10% more protection against ordinary hits.
Show the current and resulting value at the counter. Price both in
sand dollars and common salvage. Guarantee enough from the first
quest and bounty to buy either fitting once. At Port Barnacle, let
Odessa offer a second tier of each fitting for salvage and coin
from the next bands. Keep both tiers optional and keep the story
weapons and boat grants on their own steps. On a fresh run, fight,
claim, buy and fit one choice before the first sail, then take on
a harder shore fight and make a safe landing or hand-in by minute 15.
Compare the same attack at the same level with and without the
fitting. Check the displayed delta, spend, salvage count and equipped
effect after reload. Confirm that the other choice works from the
same opening purse and the next tier can be earned through play.

**Source.** Mossgate R2 makes early combat money useful. An early
staff temper cost acorns plus oddments and added 12%, while later
stock kept spending tied to progression. The kiln media shows the
cost and next tier in all three layouts, and both timed sessions
reached a distinct payoff. See M5 and M6. Mossgate media at
`f206d0b0ea11`, `docs/media/hud/shop-kiln-p.jpg`.
[Mossgate R2 review](../../cleanroom-mossgate-r2/REVIEW.md)

### 3. Give Ghost Tide a crew and a deadline

**Lift** M1 4 → 6, M4 5 → 6, W11 6 → 7, U10 5 → 6.

**Build.** Make one night Ghost Tide an offshore rescue at a reef
that the Sandpiper can reach. Let a pale fan of spray and a bell
signal it from the channel and the nearest inhabited dock. A signal
on the chart leads there. Joining makes the remaining time and
wave count visible in the activity chip. Give the rescue two
minutes from the first bell and two waves of boarders. Haul the
rescue bell for two seconds after the waves to guide a stranded
skiff through the reef. Show the skiff reaching clear water and pay
salvage on success. On expiry, show the skiff turn back into fog and
say when the rescue can next recur.

Give two named local sailors routes between their dock and reef.
Let the player see the same sailors cast off, do their own work at
the reef and report what happened in the harbour log. Their work
leaves the player's fights and rewards available. Put three quick
replies in the quiet harbour panel and use different responses
for a sighting and a rescue outcome. Test a success, a late arrival
and a night spent away from the event. See the far cue from both
approaches, watch the clock tick and match the banked payout or
failure line to the result. See both sailors in the world and send
a reply that gets a relevant answer. The world runs the happening
and records the outcome even if the player sails elsewhere.

**Source.** Cratefall R3 uses one event to tie a far signal, a live
countdown, remaining guards, a short final interaction and named
travellers together. A reviewer followed it from the west and
finished with 25 seconds left. Other drops expired unattended.
Named adventurers answered quick replies. The current features
library shows the beacon, event marker and chat panel. See W11,
M1 and U10. Cratefall media at `98f1218e65f7`,
`docs/media/features/zone-event-p.jpg`.
[Cratefall R3 review](../../cleanroom-cratefall-r3/REVIEW.md)

### 4. Make the landmark lead all the way to the landing

**Lift** W10 5 → 6, G4 5 → 6, P4 5 → 6.

**Build.** Extend the repaired route language across three joins:
the camp channel into Stepping Sands, the sea approach into
Lighthouse Rock and the Mossback landing into the ruin. Put a
distinct landmark in view at each arrival and a local marker at
each real turn. Use floats for deep water, tide-worn stakes for
low-tide footing and rope rails or solid rock for dangerous drops.
Show a high-tide alternative from the last shared marker when
the dry crossing closes. At each join, leave room for a normal
chase camera to pull inward near a wall or bank, then ease back
out. Take all three routes under ordinary input at both tides and
from both directions. Check each turn for the next cue, each
raised edge for a readable boundary, and a full camera orbit at
each arrival for solid footing and a view free of mesh interiors.
Test at night as well as in daylight so rails, stakes and the
landing are visible before the choice.

**Source.** Outside bar. The catalogue's W10 and G4 notes take
landmark-led roads, legible edges and framed approaches from
Wind Waker and Jake's route bar. P4 uses the outside camera rule:
pull in before the camera enters rock. Check the view at play
height and around the full orbit. [Catalogue](../../CATALOGUE.md)

### 5. Keep sea and fight in view

**Lift** U3 4 → 6.

**Build.** Give the minimap one chip for the tracked objective.
An activity the player joins takes that slot until it resolves,
then the quest returns. Give level, discovery, loot and vista
updates one 2.5-second toast slot. Keep coin and XP totals in
their panels and show HP during combat. Put chat behind its
unread badge. In each phone orientation, keep the right-thumb
slots anchored while walking, fighting, drawing a ranged weapon
and sailing. Fire takes the primary slot in aim. Make the
landscape primary about 18% of screen height, keep other targets
at least 44 points and cap the active fight cluster at seven.
Check both orientations during a fight that sets off a level-up,
loot and an event, then enter aim, board and open a menu. At any
frame expect one chip, at most one toast and no control or toast
in the middle band from 30–70% across and 22–75% down. Prompts,
combat text, crosshair and waypoint may occupy that band and
must clear the controls.

**Source.** Outside bar. Jake's HUD rulings specify one chip
that an activity can take over, one 2.5-second toast, combat-only
HP, a badged chat icon and fixed right-thumb buttons. The rubric
sets the safe-area layout, touch sizes and action budget.
[Catalogue](../../CATALOGUE.md) · [Rubric](../../RUBRIC.md)

## Projected scores

Estimates assume the fixes and each borrow pass their play checks.
Category means use scored criteria and the overall uses the six
unrounded category means. U4 and P6 stay `?` pending a real phone.

| Category | Review | Projected | Criterion changes |
| --- | ---: | ---: | --- |
| G | 6.67 | 6.83 | G4 5 → 6 |
| W | 6.25 | 6.92 | W1 5 → 6 → 7, W9 5 → 7, W10 3 → 5 → 6, W11 6 → 7 |
| M | 5.42 | 6.50 | M1 4 → 6, M3 5 → 6, M4 4 → 5 → 6, M5 4 → 5 → 7, M6 5 → 7, M7 5 → 6, M8 6 → 7, M9 6 → 7 |
| A | 6.25 | 6.25 | |
| U | 4.90 | 6.20 | U2 0 → 6, U3 4 → 6, U10 2 → 5 → 6, U11 5 → 6 |
| P | 5.33 | 6.17 | P4 4 → 5 → 6, P5 4 → 6, P7 6 → 7 |
| **Overall** | **5.80** | **6.48** | |

Three numbers in a row mark review, after repair and after borrow.
The presence and happenings estimates cover one working night
encounter, with two sailors on one route.

## Not this round

- Resident work schedules and bespoke talk and reaction animation.
- A full desktop MMO HUD, chart overhaul and paperdoll compare.
- A new arena, selectable contracts and a full enemy level-band pass.
- Level-20 echo balance and the broader cliff and islet dressing pass.
- Device touch, heat, frame rate and listening tests are still open.

**Done when** a fresh run reaches the Tide Crown through ordinary
inputs, each fix passes its targeted check, and both opening runs
and both Ghost Tide outcomes have been observed.

```json
{
  "room": "Driftwood",
  "slug": "driftwood",
  "author": "codex",
  "review_sha": "8e44c79f7d6ca7f9954bc94d54827b458733c680",
  "fix_first": [
    "Open all three shops",
    "Protect the camp and clear death overlays",
    "Walk the starter route and lookout",
    "Reach Keeper Fitch on foot",
    "Get the Sandpiper off the shoal",
    "Prove wreck escape and ship boarding",
    "Make dangerous hits readable and answerable",
    "Free the camera and clear blocked prompts",
    "Restore desktop aim",
    "Show a loading screen",
    "Give the zone a working chat panel",
    "Prove a fresh run"
  ],
  "borrows": [
    {
      "title": "Show the tide in the first minute",
      "criteria": ["W1", "W9"],
      "source": "Mossgate R2"
    },
    {
      "title": "Turn the first bounty into a choice at the dock",
      "criteria": ["M5", "M6"],
      "source": "Mossgate R2"
    },
    {
      "title": "Give Ghost Tide a crew and a deadline",
      "criteria": ["M1", "M4", "W11", "U10"],
      "source": "Cratefall R3"
    },
    {
      "title": "Make the landmark lead all the way to the landing",
      "criteria": ["W10", "G4", "P4"],
      "source": "outside"
    },
    {
      "title": "Keep sea and fight in view",
      "criteria": ["U3"],
      "source": "outside"
    }
  ],
  "projected": {
    "G": 6.83,
    "W": 6.92,
    "M": 6.50,
    "A": 6.25,
    "U": 6.20,
    "P": 6.17
  }
}
```
