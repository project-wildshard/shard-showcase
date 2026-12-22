# Round-3 brief: Cratefall

**Author** codex · **Date** 2026-12-22
**Reviewed build** `f565b754b7a8`

Cratefall's R3 review scored **7.02 overall**, third of nine clean rooms
in the refreshed catalogue. Polish (**6.50**) and animation (**6.75**)
are the two categories below 7. This refresh uses the same Cratefall
review and the catalogue now led by Driftwood R3 at 7.56.

| Category | Reviewed |
|---|---:|
| Graphics | 7.17 |
| World and content | 7.42 |
| MMO | 7.17 |
| Animation and detail | 6.75 |
| UI and HUD | 7.10 |
| Polish | 6.50 |

## Fix first

The review has no scores from 0 to 2.

- **Lock-up gate.** The Physics Yard counter can reach 4/3 with the gate
  shut. Count each of the three plates once while occupied. Push crates
  onto all three in two different orders and enter the reward area
  each time. Shifting one crate on and off a single plate must never
  add a fourth count.
- **Count the Holes lookout.** Safe ground blocks the bow swap the
  scope prompt asks for. Start with the sword active and a bow in the
  other slot. At each of the three lookouts, follow the prompt from the
  marked ground and see exactly one nest credited, then turn in at
  Tallyline Post.
- **Gatecrasher directions.** The burrow follow-up says north while
  Odell and the map send Rook south. From the follow-up hand-in, check
  that dialogue, log, tracker and pin all name or lead to the same
  south Docks gate and that following them reaches the hunt.
- **Quest-log progress.** Objective bars stay nearly empty even when
  the counts advance. Open the log at 0/5, 5/5 and 2/6. The fills must
  be empty, full and one-third respectively, including after reopening.
- **Odell's marker.** The nameplate and exclamation mark float over a
  bench on the first approach. Walk in from spawn and circle Odell
  while the quest is available. Both markers must stay over his head
  and the talk prompt must resolve to him.
- **HUD overlaps.** Start a supply drop with Character open and keep
  its header readable and usable. In landscape, approach a long
  waypoint label with a quest tracked and keep both labels legible.
  In portrait, check that the Titan's health bar and crit readout
  leave the core visible during an exposed window. Check that equipping
  a bow by touch leaves the panel and its controls in place.
- **Rock and stable passage.** A missed Rock switchback puts Rook in
  the boards-and-rock pocket, and Biscuit catches at the stable return
  corner. Close the pocket or leave a walkable way back to the stairs.
  Ride into and back out of the stable from both sides without wedging
  or dismounting. Check that Voss's counter and Pim's doorway can be
  approached to prompt range without running against their fronts.
- **Damage on the Plumb Heights ride.** Re-ride the Docks-to-Heights
  approach by day and by night and account for any HP loss. Where a
  machine or hazard can hit a rider, give a timely visible tell and
  the normal hit or dismount feedback. A clear stretch must cost no HP.
- **First-camp aggro chain.** The opening walk can pull 13–21 Mites
  that queue up and kill a still level-1 player in about 18 seconds.
  Keep alerts within a camp and give the pursuers a clear disengage
  point. On a fresh run, draw the first camp, retreat to East Gate
  without attacking, and see the pursuit break without waking a second
  camp. One Mite can attack at a time in the first band.
- **Camera occlusion.** Reproduce the Blast Wall auto-turn, the
  grapple past the beam, aim from the range and shop edges, and
  melee at the Titan's feet. From the usual lines in and out, the
  view must stay outside solid geometry, leave the aiming centre
  clear, and keep the current attacker or Titan tell visible in
  portrait. Reframe the Summit Bell opening so the bell is visible
  from its first beat.
- **Grapple course sign.** Replace the “TEST COURSE” sign with the
  in-world course name. Check it on approach and at the course start.

**Shipped since review**

- `76d15a4`, `c079258` and `876fed8` add automatic recovery on foot
  and a menu rescue that can dismount the rider, with tested open-ground
  placement. This addresses recovery that previously needed Return to
  Brasswick. The Rock and stable checks above cover the passages
  themselves.
- `1b090fa` brings rain wetting to the town square. `764e729` also
  ships improved water and bounded exposure. `abc67c0` measures a
  shaded daytime alley. The review's open-field night readability gap
  remains unverified.
- `fe309a5` through `1581fb5` change staged trailer shots, including
  the Titan counter and aftermath. The live-fight camera checks still
  apply.

## Five borrows

### 1. Clean approaches at yard speed

**P4 6 → 7, W10 6 → 7**

**Build** Give Rook a continuous waymarked run from East Gate to
Tallyline, from the south Docks gate to Berth Nine, and from Berth Nine
to Benchmark Camp. Put a painted yard marker before each blind turn
with the next gate or mast visible by the following one. Fit quarry
guardrails where these marked roads skirt a damaging drop. Give the
follow camera room to shorten over ramps and past bridge posts, then
ease back out after clearing them. In portrait, take all three legs in
both directions on foot and on Biscuit, once at a walk and once at
full speed. Follow the signs with the waypoint hidden. Each run must
reach the named destination with zero collision stops, falls on the
marked route or frames inside the road, rails or rock.

**Source** Outside bar. The catalogue's W10 bar calls for a visible
landmark, guarded lethal edges and snag-free marked routes. Its P4
bar calls for camera pull-in before world contact. Driftwood R3 scored
5 and 6 here, respectively, with misleading waypoints and harbour
and camera snags. [Catalogue](../../CATALOGUE.md)

### 2. Quarry views that hold when you turn round

**P3 6 → 7, G4 6 → 7**

**Build** Dress three short stretches seen on normal outings. Let the
East Gate's stone returns frame the Great Stack, give the Plumb Heights
escarpment broken ledges and smaller spoil shapes under the survey
tripod, and dress the Rock from below its boards with visible braces,
footings and worn steps. At each stretch, give the walking view a near
edge, a readable landmark and a distant ridge or skyline. Check six
evenly spaced looks around Rook at each site, at walking height and
from the nearest reachable higher or lower standing point. The goal
is a clear landmark from the approach and finished joins, backs and
undersides on the way past.

**Source** Driftwood R3, G4 and P3. The port's terraced approach leads
through the quay and stairs to the gate, and a full turn in port holds
up. The zipline clip shows eight seconds of playable framing with
finished surfaces below and a landmark held ahead.
[Merged review](../../cleanroom-driftwood-r3/REVIEW.md)

### 3. Show the hit in Rook's pose

**A3 6 → 7, P2 6 → 7** with the close-up work in borrow 4.

**Build** Start with the Shop Blade and Trainer Bow, the weapons a
fresh player sees. Give the blade's heavy three readable beats: a
planted wind-up, edge-to-shell contact with a brief impact freeze, and
a recovery through the hips. A Mite folds and drops its lid on the
final hit. When the Gatecrasher breaks, its drill drops before the
finisher lands. Give the drawn bow shaped limbs, a grip that fits both
posed hands, and a nocked arrow whose release and string recoil are
visible below the reticle. In portrait, record one light hit, one
heavy, the two different finishes and one full draw and release at
normal speed. A viewer should identify the moment of contact or
release from the bodies and weapon with damage numbers hidden.

**Source** Driftwood R3, A3 and M9. Its heavy has a distinct wind-up,
sweep and low finish, backed by hit-stop, knockback and a separate
break-and-finish beat. The review also verifies a resolved ranged
weapon in first person on phone and desktop. Borrow that clarity
while keeping the weapon and reaction specific to the yard.
[Merged review](../../cleanroom-driftwood-r3/REVIEW.md)

### 4. Faces and hands that tell you who runs the yard

**A6 6 → 7, A7 6 → 7**

**Build** Finish three faces for the talk camera. Odell has a
wind-creased face and clean rolled cuffs, Tally checks Rook over
ledger glasses, and Brask has a square jaw and a captain's high
collar. Give each two timed actions tied to existing dialogue.
Odell taps a work order and points out the East Gate. Tally pencils
in the nest count and turns the ledger toward Rook. Brask strikes
the Titan off the wanted sheet and hangs it on the trophy wall at the
final hand-in. Before First Day, approaching Odell from the square
should catch him sorting work orders, then lowering them to greet
Rook. Keep their hands in the portrait shot. Check that greeting
and all three conversations. Each face must be identifiable with the
name hidden, each pair of gestures must read at normal speed, and the
camera must show intact mouths, cuffs and hands through the motion.

**Source** Driftwood R3, A6 and A7. The review names six recognisable
people whose faces hold in close shots and records a multi-beat ending
where hands, posture and gaze carry the scene. The media library's
Voiced Talk and Supper entries show the range from a routine talk
shot to a staged payoff.
[Merged review](../../cleanroom-driftwood-r3/REVIEW.md)

### 5. Work orders that turn salvage into a choice

**M5 6 → 7**

**Build** At Pim's counter, give the player two useful purchases by
the first gate, a braced grip for stagger or a tuned bow cam for
ranged handling. Show the effect, price and salvage requirement up
front. Price each within reach after First Day and an ordinary
first-band job. Use field salvage for the parts, and split the
riding and summit payouts so each medal still pays but a single
first clear buys at most one of the two opening upgrades in scrip.
Give Pim one later work order for an Arc Cell upgrade priced in scrip
and Arc Field salvage. Check a fresh course-first run and a
quest-first run. At the first gate each can afford one useful upgrade
if it did the field work. Buying spends the displayed scrip and
parts, and the player can demonstrate the effect in the next fight.
At Last Light, verify that the later order is affordable from normal
late-band earnings. Test that paying for it leaves a competing
late purchase to save for.

**Source** Mossgate R3, M5. Its kiln demonstrates a meaningful
mixed price: 65 acorns and five field drops for a +12% staff upgrade.
Driftwood R3 also scores 7 for early choices, but its review found a
5,700-coin end purse with no late sink. The mixed price is the part
to take from Mossgate. Cratefall's payouts and later order still need
their own play check.
[Merged review](../../cleanroom-mossgate-r3/REVIEW.md)

## Projected scores

| Category | Reviewed | After fixes and borrows | Criterion changes |
|---|---:|---:|---|
| Graphics | 7.17 | 7.33 | G4 6 → 7 |
| World and content | 7.42 | 7.50 | W10 6 → 7 |
| MMO | 7.17 | 7.25 | M5 6 → 7 |
| Animation and detail | 6.75 | 7.13 | A3, A6, A7 each 6 → 7 |
| UI and HUD | 7.10 | 7.20 | U9 6 → 7 after the guidance and progress fixes |
| Polish | 6.50 | 7.00 | P2, P3, P4 each 6 → 7 |
| **Overall** | **7.02** | **7.23** | Mean of the six unrounded category averages |

Polish needs all three gains to reach 7. P2 assumes the bow, resident
close-ups and visible marker and sign defects pass their checks. U4
and P6 stay `?` and are excluded from the averages. A device check
still needs to cover touch in both orientations and frame times and
memory on the iPhone 17 Pro, including rainy Brasswick at night and
the Titan. The scores above are projections from the reviewed build.

## Not this round

- Retuning the early elites or the full difficulty curve after the
  first-camp aggro fix.
- Town-wide shift schedules and a full cast remodel.
- A new supply-drop opening sequence or a wider rework of notification
  priority beyond the reported overlaps.
- New sky, bounce lighting, water or a broader rendering pass.
- New quests, routes beyond the selected stretches or extra courses.
- A scored fresh level-1-to-Titan replay and device scoring.

```json
{
  "room": "Cratefall",
  "slug": "cratefall",
  "author": "codex",
  "review_sha": "f565b754b7a8",
  "fix_first": [
    "Lock-up gate",
    "Count the Holes lookout",
    "Gatecrasher directions",
    "Quest-log progress",
    "Odell's marker",
    "HUD overlaps",
    "Rock and stable passage",
    "Damage on the Plumb Heights ride",
    "First-camp aggro chain",
    "Camera occlusion",
    "Grapple course sign"
  ],
  "borrows": [
    {"title": "Clean approaches at yard speed", "criteria": ["P4", "W10"], "source": "outside"},
    {"title": "Quarry views that hold when you turn round", "criteria": ["P3", "G4"], "source": "Driftwood R3"},
    {"title": "Show the hit in Rook's pose", "criteria": ["A3", "P2"], "source": "Driftwood R3"},
    {"title": "Faces and hands that tell you who runs the yard", "criteria": ["A6", "A7"], "source": "Driftwood R3"},
    {"title": "Work orders that turn salvage into a choice", "criteria": ["M5"], "source": "Mossgate R3"}
  ],
  "projected": {"G": 7.33, "W": 7.50, "M": 7.25, "A": 7.13, "U": 7.20, "P": 7.00}
}
```
