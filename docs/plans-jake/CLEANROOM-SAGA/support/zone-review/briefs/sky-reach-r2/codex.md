# Round-2 brief: Sky Reach

| Field | Value |
|---|---|
| Room | Sky Reach |
| Reviewed SHA | `e932bcdd7b436c6e29734798d21321c2eae600ac` |
| Overall | **6.82**, tied fifth of nine clean rooms |
| Category scores | G 7.17 · W 7.25 · M 6.75 · A 6.88 · U 6.90 · P 6.00 |
| Weakest first | Polish, MMO, animation, UI |
| Author | codex |
| Date | 2026-12-22 |

This refresh uses the same Sky Reach R2 play evidence and the catalogue
led by Driftwood R3 at 7.56. Since review, the room landed documentation
and trailer work only. The clearer hero framing and reduced clutter in
`539e9cd` are capture-only. No reviewed gameplay gap has a landed fix to
credit.

## Fix first

No criterion scored 0–2.

1. **Recover at Kitewick and Orchard.** The first board arrival
   overshoots the dock, the east stair is marked from above before its
   foot is reachable, a ledge under town has no walk-out, and the board
   jams below Orchard's bridge or against the cliff on the low return.
   Mark the reachable stair foot until the player takes it. Give the
   dock a visible braking approach and the ledge a signed ramp or gust
   back up. Keep gaps open for deliberate dives and protect blind drops
   along marked walking legs. Follow the arrival from the wind and from
   below three times each. Ride under Orchard at low speed and at cruise
   speed, brush both sides, and regain steering within two seconds.
   Reach the intended landing without a forced fall, marker flip or
   recrossing.
2. **Keep the camera in clear air.** The lens enters tents, bridge
   decks, cliff faces, the Rootvault and Harrow. It can also bury Oda
   inside the Warden at talking distance. Pull in smoothly before
   terrain or props can fill the lens. Keep talk distance clear and keep
   the first-person crossbow usable when a large foe crowds the player.
   Walk and fly the marked route across all four level bands and both
   interiors. Turn the camera at the Kitewick stair foot, under Orchard,
   on the low return and at contact range through Harrow's three acts.
   Check that the player or first-person sight, landing edge and active
   attack cue stay readable. Repeat Mossback's ride, Grask's anchor
   catch and Butterhorn's fence break to check the moving collisions
   still work.
3. **Restore first-person gear on Continue.** A resumed character can
   draw a crosshair with no hands or weapon. Save with the crossbow both
   drawn and stowed, quit and Continue from each. Draw, pump, fire and
   holster. The hands, pump dial and crossbow appear in first person,
   and holstering returns to third person. On desktop, two right-clicks
   toggle aim on and off.
4. **Restore the Reach after restart.** Calls were empty after a
   restart. Read one call and leave another unread, then quit and
   Continue. Both calls, the unread badge and the read state survive,
   and a new call arrives during play.
5. **Check which checkpoint Continue restores.** The older rollback is
   unresolved. On a fresh story profile, test at an earned Westgate
   objective advance and again after earning the board and ending. Test
   both immediate exit and exit after autosave, using the same profile
   and address for reload, tab reopen and full browser restart. Compare
   the objective, quest progress, level, board, marks and rewards before
   and after. Fix any lost progress or duplicate reward found and repeat
   the failed case.
6. **Keep the ending on screen.** Jump can dismiss “The winds return”
   when “Keep exploring” takes focus. Hold or tap jump through the
   transition and confirm the complete card stays up with its stats.
   Dismiss it with an intentional tap or an explicit keyboard selection,
   then return to travel with the earned rewards.
7. **Advance Oda's last ride.** The finale defaults to the looping
   field-signs lesson. Make continuing the ride the first choice and
   leave field signs available on request. Follow the first choice from
   the first conversation to the ride and the ending.
8. **Repair the Kite Run prompt.** Read the pennant instruction on the
   approach. It should say “Take the line at the Kite Run pennant” once,
   with the first action clear.
9. **Make the first Goatfell sliver findable.** The hunt can stall at
   0/5 while the tracker names several sources and overlapping herds
   pull the player from one fight into the next. Mark one
   level-appropriate source and its safe approach. Separate the first
   pull from the next herd. After the chapter-one hand-in, follow the
   marker to earn one sliver within 90 seconds of entering Goatfell,
   then finish 5/5 without a blind loop back to Westgate.
10. **Make Zephra's collars readable and hittable.** Both review runs
    needed aim help. Give each collar a distinct open pose and a shot
    window that fits a full pump and a release. Show the next live
    collar and confirm each break. From the earned Crown approach, clear
    all three collars and finish Harrow with ordinary touch inputs and
    no assisted tracking. Then verify death and retry in a fresh story
    run through the ending, without an edited save.
11. **Show what happens when Lantern Tide expires.** The countdown ran
    out with no result the player could see. Let one Tide expire with a
    shrine still dark, and complete one with all shrines lit. Each shows
    its own result, clears the timer and gives the corresponding reward
    or failure outcome.

## Five borrows

### 1. Finish the places seen from below

**P3 5 → 7, P2 6 → 7.**

**Build**

Finish four places a recovering player actually sees. Under Kitewick,
carry the painted timbers, lashings and brass braces from the market
down to the stair foot and ledge. Under Orchard Bridge, give the ropes
anchors and the deck a finished underside. Break up the low return above
Fisher's Cove with readable strata and replace the flat flower clumps
along the landing. In the Rootvault shaft, carry the rooted stone and
lantern fittings through the turns and the exit. At conversation
distance, soften the plastic finish on Oda and Corwin. In flight,
separate two common raider roles by sail cut and rigging so the
silhouettes do the work. Check a full turn with six evenly spaced views
at each of the four places, then take the actual low approach to each.
At normal play distance, check for bare planes, exposed seams, flat
cards and fade patterns that swallow the exit. Read the two raider roles
at their first attack tell.

**Source**

Driftwood R3 shares the lead on P3 and P2. Its port holds up from the
quay, the upper plaza and the water, and the routes seen from a zipline
or below the surface have dressed backs and undersides. The three Port
Barnacle views are in the room's `docs/media/zone/README.md`.
[Merged review](../../cleanroom-driftwood-r3/REVIEW.md).

### 2. Give timed counters weight

**M7 6 → 7, A3 6 → 7, A5 6 → 7.**

**Build**

Give the war fan's three-hit chain a readable set, sweep and planted
finish. Add a brief local pause at the finisher's contact, a cloth snap,
a small impact accent and a stagger the player can see through it. Give
the Bellows Crossbow a firm release and a distinct full-pump hit. On a
Cragram, a kite raider and Harrow, give one committed attack each a
silhouette change before its ground cue, a recovery pose the player can
punish, and a clear defeat beat. Keep off-screen warnings and the cap of
two simultaneous attackers. On Butterhorn's fence opening and Harrow's
recovery after the dash, make a timed punish visibly move the health
bar. Compare 30-second windows on each at the same level and gear. A
player who takes the opening should do at least 50% more damage than a
player who repeats light attacks. In portrait, the pose, contact and
health change should read in the same exchange.

**Source**

Driftwood R3 ties for M7 and leads A3 and A5. Its timed attacks did
twice the damage of mashing into Rustjaw, the heavy has a windup and a
planted finish, and boss poses anticipate their ground marks. See the
six-second Anchor clip in the room's `docs/media/clips/README.md`.
[Merged review](../../cleanroom-driftwood-r3/REVIEW.md).

### 3. Put Kitewick on a wind clock

**M11 5 → 6.**

**Build**

Give Kitewick a 12-minute wind cycle, with a two-minute cloud front
announced 30 seconds ahead by turning windsocks and a port-side board
showing the next change. Keep the low golden sun fixed. During the
front, a band of cloud crosses the lower route and a marked updraft
opens a high approach to Pim's lookout. An all-weather rope route keeps
the story moving. Keep the temporary approach usable for riders already
committed when the front passes. After the ending, point to three
existing reasons to return from that same board. Show the Kite Run
personal time to beat, one unclaimed Wick contract and a bearing to an
unvisited vista while each is available. Time a whole cycle, leaving
Kitewick during the warning and returning after the front moves on. Ride
the high line while it is open, take the rope route during the front and
use the board's three leads to start a race, claim a contract reward and
discover a vista.

**Source**

Driftwood R3 ties for M11. A visible clock tells players when
traversable routes change, and storms are visible before arrival.
Bounties, collections and boss echoes give reasons to revisit. See the
matched high- and low-water views in the room's
`docs/media/zone/README.md` and “A storm front coming in” in
`docs/media/features/README.md`.
[Driftwood R3 review, M11](../../cleanroom-driftwood-r3/REVIEW.md).

### 4. Give the dock a working shift

**M1 6 → 7, A7 6 → 7.**

**Build**

Give two Kitewick residents 60–90 second work rounds. A sail-mender
checks cloth at the market and ties it off at the rail. A dockhand
carries a coil between the stairs and ferry, stops to secure it and
looks up when spoken to. Both return to work when the conversation ends.
Add two named local board riders with levels, each on a visible route
between the dock and an existing stop. One reports a live happening in
the Reach. A one-tap reply gives its current bearing and the second
rider can join one optional sailcloth delivery, then peel away at the
dock. Watch two loops without interacting, interrupt one job and see it
resume, then match a rider's report to a happening in the sky and
complete the delivery with company.

**Source**

Signal Dunes R2 ties Driftwood R3 on M1 and A7 and shows the specific
routine in play. Workers move between jobs, the channel returns a useful
pin, and Nara stayed with the courier. Driftwood's reviewers saw named
travellers and acted story scenes but could not observe a complete town
work round. See “Lastwater market life” and “A caravan on the road” in
Signal Dunes' `docs/media/features/README.md`.
[Merged review](../../cleanroom-signal-dunes-r2/REVIEW.md).

### 5. Let the sky take the screen

**U3 6 → 7, U11 6 → 7.**

**Build**

Give the Warden one compact chip under the minimap. While taking part in
Lantern Tide or Starfall, show the timer and tally there and restore the
same quest step when the event ends or the player leaves. Use one
one-line toast slot for up to 2.5 seconds at a time. Combine routine
rewards and leave the details in Journey. Show HP in combat and group
the five permanent phone icons under one menu button that carries the
Reach badge. Anchor travel, fight and aim buttons to the same safe-area
positions. Use one short hint at first launch, first dive catch and
first collar shot. Clear it on use and remember it on retry and
Continue, with the longer instructions available on demand. Rotate
during a crossing and trigger a reward and an objective update during a
timed event. Check at 402 × 874 and 874 × 402 that there is one chip, at
most one toast, no overlap with the thumbs or boss title, and an
unobstructed centre apart from prompts, combat text, crosshair and
waypoint. Repeat the crossing after a fall and confirm the learned hint
stays quiet.

**Source**

Mossgate R3 leads U3 and ties for U11. Its event can take the tracker
slot, health fades on quiet legs, and contextual tips fade on use.
Driftwood R3's portrait quest, event and reward lines still stack. See
the walking, fight and course clock views in Mossgate's
`docs/media/hud/README.md`.
[Merged review](../../cleanroom-mossgate-r3/REVIEW.md).

## Projected scores

| Category | Reviewed | Projected | Criterion changes |
|---|---:|---:|---|
| G · Graphics | 7.17 | **7.33** | G4 6 → 7 after the camera and approach pass |
| W · Zone, content, world | 7.25 | **7.33** | W10 5 → 6 after the route and recovery repairs |
| M · Fun MMO | 6.75 | **7.00** | M1 6 → 7, M7 6 → 7, M11 5 → 6 |
| A · Animation and detail | 6.88 | **7.25** | A3 6 → 7, A5 6 → 7, A7 6 → 7 |
| U · UI and HUD | 6.90 | **7.10** | U3 6 → 7, U11 6 → 7 |
| P · Polish | 6.00 | **7.00** | P2 6 → 7, P3 5 → 7, P4 5 → 7, P5 6 → 7 |
| **Overall** | **6.82** | **7.17** | Equal mean of the six category scores |

The polish projection depends on the collision and recovery checks
across the full route and repeatable Continue checks at both
checkpoints. The wind cycle earns one point for weather and access that
change on a clock under the fixed golden-hour sun. U4 and P6 remain `?`
pending real-device play. Category averages omit those rows.

## Not this round

- A fuller desktop MMO HUD with a chat window, buff slots and larger
  labels.
- A long-term marks sink or a cache and gear reward overhaul.
- Real or asynchronous players beyond the local riders.
- A day/night lighting cycle in a world built around a stationary sun.
- An opening density pass beyond the Goatfell repair. Timing a fresh
  quarter hour will show where the remaining lulls sit.

```json
{
  "room": "Sky Reach",
  "slug": "sky-reach",
  "author": "codex",
  "review_sha": "e932bcdd7b436c6e29734798d21321c2eae600ac",
  "fix_first": [
    "Recover at Kitewick and Orchard",
    "Keep the camera in clear air",
    "Restore first-person gear on Continue",
    "Restore the Reach after restart",
    "Check which checkpoint Continue restores",
    "Keep the ending on screen",
    "Advance Oda's last ride",
    "Repair the Kite Run prompt",
    "Make the first Goatfell sliver findable",
    "Make Zephra's collars readable and hittable",
    "Show what happens when Lantern Tide expires"
  ],
  "borrows": [
    {"title": "Finish the places seen from below", "criteria": ["P3", "P2"], "source": "Driftwood R3"},
    {"title": "Give timed counters weight", "criteria": ["M7", "A3", "A5"], "source": "Driftwood R3"},
    {"title": "Put Kitewick on a wind clock", "criteria": ["M11"], "source": "Driftwood R3"},
    {"title": "Give the dock a working shift", "criteria": ["M1", "A7"], "source": "Signal Dunes R2"},
    {"title": "Let the sky take the screen", "criteria": ["U3", "U11"], "source": "Mossgate R3"}
  ],
  "projected": {"G": 7.33, "W": 7.33, "M": 7.00, "A": 7.25, "U": 7.10, "P": 7.00}
}
```
