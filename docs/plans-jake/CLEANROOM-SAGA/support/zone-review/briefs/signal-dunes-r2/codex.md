# Round-2 brief: Signal Dunes

**Author** codex · **Date** 2026-12-22

**Review SHA** `2cbb10ae537464a17e0d3399ecfb03529de80792`

| Reviewed overall | Graphics | World | MMO | Animation | UI and HUD | Polish |
|---:|---:|---:|---:|---:|---:|---:|
| **7.10 (second of nine)** | 7.33 | 7.33 | 7.00 | 7.25 | 7.20 | 6.50 |

Polish (6.50) comes first, then MMO (7.00). Driftwood R3 leads at 7.56.
Signal Dunes still has its round-2 gameplay review. The intervening
commits are documentation and trailer work. In `659ecb4` , the sustained
surf pose, Singer rider placement and Finback dodge are staged for the
trailer.

## Fix first

1. **Keep the fight and the climb in frame.** Make the third-person
   camera pull clear of Wormgrave ribs, golem crystal and Uzur-Tor's
   rock. Keep bodies apart when an Undercroft warden crowds the courier.
   Keep Imra visible behind the wreck's tent frame and give the rider a
   view past the camel's rump. In portrait, landscape and desktop, close
   to melee range and turn through a full orbit in each fight. The
   courier and the active attack should stay readable, with no frames
   inside solid scenery or enemy bodies. At the tent and in the saddle,
   check that Imra's face and the path ahead are visible as soon as the
   camera settles. Draw the bow and holster it during the same pass to
   check both views.
2. **Make the crown climb and Heart interaction finishable.** Show each
   Lash catch and its landing from the previous rib, and give the shrug
   a readable wind-up and a secure place to wait it out. The Heart
   prompt must appear as soon as the courier reaches the final safe
   landing from either approach, including when looking across the
   crown. Climb three times with ordinary input, including one
   deliberate miss followed by a safe retry. Each clean climb should
   reach the Heart and allow the strike without having to find a precise
   facing angle.
3. **Clear the camel's way through Lastwater.** Give the camel clearance
   past the pots at the east wall and through the pen gate, including
   room to steer off an edge after contact. Ride out from the pen past
   the wall to the caravan smoke three times from different approaches.
   A player who follows the marked line should arrive before the
   approach timer expires without dismounting or backing up to line up
   again.
4. **Make the next turn lead somewhere.** In the erg keep the marked
   turn until the courier reaches it or leaves the route. Send the Old
   Clatter foot route over firm ground with a clear retreat from the
   Finbacks. Lead new arrivals to Lastwater's real south gate and take
   visitors to Nettle's usable side. Walk or ride the opening, erg,
   market and Clatter routes from both sides of each failing turn,
   including from the loose shelf. The Chart, compass and world diamond
   should agree about the next reachable turn without cycling among the
   same three bearings. Traverse all four signed roads in both
   directions to check that ordinary waymarked travel holds up beyond
   those spots.
5. **Give the Razor, the Dry Run and the watch-post safe lines.** Keep a
   held slide active on a continuous slip face and give a sideways
   escape from the loose banks that repeatedly pull the courier down.
   Mark the packed entry to the Dry Run trough and the next gate before
   the approach at gallop. Mark a safe descent from the watch-post above
   the drop that took 80 of 145 HP. Test one held Razor descent, an
   early launch, a missed switchback with a recovery, and a full Dry Run
   lap at ordinary riding speed. A first-time player should find the
   watch-post descent before committing to the drop.
6. **Fix the first-road ambush and the ray opening.** Move the level-8
   strider's aggro reach clear of the marked level-1 road. Let at most
   two enemies commit attacks at once, including when an event and wild
   pack meet. Give the early dune ray a readable attack tell and an
   aimable bow window. Once First Sight is reached, a death on that road
   should restart from safe ground nearby. On a new save, walk the road
   at level 1 through the jackals, cross the marked boundary to test the
   strider, then hunt a ray at level 3. Check the attacker count, a
   clean bow hit during the window, and the restart walk after a
   deliberate death.
7. **Tell players how the caravan ended.** When the approach clock
   expires or the wagon is lost, show one outcome that says why the
   rescue failed and what happened to the wagon. Clear the expired
   countdown and return to the previously tracked job. Let each failure
   happen once and complete a successful rescue once. Each run should
   show its own result and return control of the route marker.
8. **Catch the load's loop in the Lash lesson.** While the tutorial asks
   for the load, make its loop the clear catch from the teaching area.
   Try three normal casts at it with the cliff ledge in view, including
   one from the edge of the approach. Each should catch the load and
   advance the lesson.
9. **Make nearby talk and trade predictable.** Show a visible talk
   prompt within 2 m of an accessible giver from either side. At Hask,
   show the quest conversation and trade as distinct choices and make
   the displayed default match the action taken. Approach from the
   front, side and rear, then use touch and the desktop interact key to
   open the quest and trade in turn.
10. **Match teaching prompts to the controls in use.** At the wreck and
    at the first Lash and bow lessons, run the first-use hints once by
    touch and once by mouse. Switch from mouse to touch mid-session
    before triggering an unused lesson. The next hint should name the
    visible touch control or gesture.

## Five borrows

### 1. Finish the Long Signal from a fresh save

**Expected change** P7 6 → 7.

**Build.** Make the Long Signal verifiable in one continuous
level-1-to-ending run on portrait touch with ordinary controls and
earned gear. After the Heart strike, all three epilogue talks and the
ledger, give the courier a single completion card after the credits with
the final level, chapters completed out of ten, and a Keep Exploring
button. Check that it opens free roam and that a full close and Continue
restores the completed world on the same save. In separate retry checks,
die once on the Salt Road and once between the chest and crown. Both
should wake the courier at a safe checkpoint with earned progress intact
and the current objective clear enough to complete.

**Source.** Driftwood R3, tied for best at P7. Its thirteen quests were
cleared from level 1 without an edited save across three bot legs, boss
checkpoints supported retry, and the ending offers Keep exploring. A
single continuous earned touch run is the acceptance check here.
[Driftwood R3 review](../../cleanroom-driftwood-r3/REVIEW.md)

### 2. Link the slide, Lash and saddle

**Expected change** M8 6 → 7, A2 6 → 7.

**Build.** Tune three existing transitions: sprint into the Razor surf
and launch through Threadneedle Arch, run into the first Farseer Lash
and plant on the ledge, and mount the camel from the side and settle
into a gallop. Give each a distinct entry, weight shift and exit. On the
Razor, hold the crouch and lean with the sand through a three-second
run, with feet leaving the face only for an actual jump. At Farseer, the
pull should resolve into weight on the ledge before the next stride. On
a 60 m packed-road stretch the camel should cover ground at least 20%
faster at gallop than the courier's sprint. Repeat each chain three
times in ordinary play and look for a planted landing and continuous
steering through each handoff.

**Source.** Driftwood R3, joint best for M8 and A2. Foot movement chains
into grapple, zipline and mount travel with distinct poses for
departure, ride and arrival. The eight-second
`docs/media/clips/zipline.mp4` shows the whole traversal beat in
portrait. [Driftwood R3 review](../../cleanroom-driftwood-r3/REVIEW.md)

### 3. Read the tell, earn the counter

**Expected change** M7 6 → 7, with the first-road fixes above.

**Build.** Give dangerous attacks a visible wind-up at the attacker and
a direction cue at the screen edge when the attacker is out of frame.
Tune three existing responses: step aside from a strider's charge and
punish its recovery, roll across a Finback's wake and strike from the
flank, and Lash Rusk out of the saddle when his charge leaves him
exposed. Check all three with sound muted and the threat starting both
in and out of frame. The cue should give at least half a second before a
hit lands. In three matched 20-second Rusk attempts per tactic with the
same earned gear, the timed response should average at least 50% more
damage than holding Strike. At the caravan, repeat the test with a wild
enemy joining and count both event and wild attacks against the same
two-attacker limit.

**Source.** Driftwood R3, tied for best at M7. On default difficulty it
allows up to two attackers and warns at the edge. Rustjaw's telegraphed
openings made timed play deal about twice the damage of mashing.
`docs/media/combat/rustjaw-p.jpg` shows the raised claw and ground ring.
[Driftwood R3 review](../../cleanroom-driftwood-r3/REVIEW.md)

### 4. Show which work is yours to take

**Expected change** M2 6 → 7.

**Build.** Put a yellow `!` above an available giver and on the Chart, a
grey `!` with the required level for a higher-band offer, and `?` for a
ready hand-in. Start with Lastwater's quest circuit and the Bone Road's
next-band jobs. Pair the enemy's level with its con-coloured plate and
list the job's level in the Journal. From a fresh save, clear the
ordinary wreck and first-road fights to reach level 2 before claiming a
hand-in or happening reward. Verify an available offer, a higher-level
offer and a ready hand-in. Then level into the grey offer through
ordinary local play and watch its mark turn yellow in both views.

**Source.** Brasscap R2, tied with Driftwood R3 for M2 and the closer
fit for offer signalling. Its givers and turn-ins have different marks
on both maps, its Journal lists jobs by level and both reviewers reached
level 4 in 11–15 minutes through kills and hand-ins. The grey marker
completes the catalogue's stated bar.
[Brasscap R2 review](../../cleanroom-brasscap-r2/REVIEW.md)

### 5. Put the next turn in one corner

**Expected change** U3 6 → 7, U6 6 → 7.

**Build.** Give the phone one small parchment minimap in a fixed
safe-area corner. Show heading, nearby packed roads, walls and usable
gate gaps, plus the next reachable turn. Below it use one objective chip
that the accepted caravan rescue can take over, with one toast slot for
2.5 seconds and HP visible during combat only. Use edge cues for threats
behind the courier. Check both touch layouts from the south wall gap
through the real gate, then during a caravan defense with a hostile
wind-up and a reward in the same moment. A player should find the gate
without opening the Chart, tap the minimap to open it when wanted, see
only one chip and one toast, and recover the prior objective when the
event ends. Keep thumb positions fixed through the fight and make sure
the map and alerts leave the centre clear.

**Source.** Mossgate R3 leads U3 at 7 and shares the U6 lead with
Driftwood R3. Its walk and fight views combine a compact local map with
one objective line, combat HP and an event taking the next-step slot.
Compare `docs/media/hud/exploring-p.jpg` with
`docs/media/hud/fight-p.jpg` for the exploration and combat states.
[Mossgate R3 review](../../cleanroom-mossgate-r3/REVIEW.md)

## Projected scores

These are estimates after the fixes and borrow checks pass. Each
category averages its scored criteria, and the six categories are
weighted equally. U4 and P6 remain `?` pending real-phone evidence.

| Category | Reviewed | Projected | Criterion changes counted |
|---|---:|---:|---|
| P · Polish | 6.50 | **7.00** (42/6) | P4 5 → 7 for contact, camera and traversal clearance. P7 6 → 7 for the earned finish, death and Continue. |
| M · MMO | 7.00 | **7.25** (87/12) | M7 6 → 7 for fair pressure and better counters. M8 6 → 7 for continuous travel. M2 6 → 7 for kill-driven opening levels and clear offers. |
| W · World | 7.33 | **7.50** (90/12) | W10 5 → 7 for reliable signed routes on foot and camel. |
| G · Graphics | 7.33 | **7.50** (45/6) | G4 6 → 7 for readable views past ribs, bodies and rock. |
| A · Animation | 7.25 | **7.38** (59/8) | A2 6 → 7 for grounded climbing, surfing and mount transitions. |
| U · UI and HUD | 7.20 | **7.40** (74/10) | U3 6 → 7 for the quieter fight HUD. U6 6 → 7 for readable local routes on touch. |
| **Overall** | **7.10** | **7.34** | Mean of the six category averages before rounding. |

## Not this round

- A full pass on all nine hunts and three contracts needs its own earned
  coverage, including retry positions and hand-in payouts.
- A chime-order hint in the Undercroft and stronger clues to off-road
  finds can wait behind the main route and its finale.
- Chapter 2's repeated errands, distinct blade icons and a material pass
  on the Undercroft and Glass Flats can follow.
- Startup optimisation and sustained phone performance tuning need
  cold-load and 20-minute measurements on the target handset.

```json
{
  "room": "Signal Dunes",
  "slug": "signal-dunes",
  "author": "codex",
  "review_sha": "2cbb10ae537464a17e0d3399ecfb03529de80792",
  "fix_first": [
    "Keep the fight and the climb in frame",
    "Make the crown climb and Heart interaction finishable",
    "Clear the camel's way through Lastwater",
    "Make the next turn lead somewhere",
    "Give the Razor, the Dry Run and the watch-post safe lines",
    "Fix the first-road ambush and the ray opening",
    "Tell players how the caravan ended",
    "Catch the load's loop in the Lash lesson",
    "Make nearby talk and trade predictable",
    "Match teaching prompts to the controls in use"
  ],
  "borrows": [
    { "title": "Finish the Long Signal from a fresh save", "criteria": ["P7"], "source": "Driftwood R3" },
    { "title": "Link the slide, Lash and saddle", "criteria": ["M8", "A2"], "source": "Driftwood R3" },
    { "title": "Read the tell, earn the counter", "criteria": ["M7"], "source": "Driftwood R3" },
    { "title": "Show which work is yours to take", "criteria": ["M2"], "source": "Brasscap R2" },
    { "title": "Put the next turn in one corner", "criteria": ["U3", "U6"], "source": "Mossgate R3" }
  ],
  "projected": { "G": 7.50, "W": 7.50, "M": 7.25, "A": 7.38, "U": 7.40, "P": 7.00 }
}
```
