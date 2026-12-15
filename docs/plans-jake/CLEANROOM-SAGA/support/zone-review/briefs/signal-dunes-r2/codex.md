# Round-2 brief: Signal Dunes

**Author** codex · **Date** 2026-12-15
**Reviewed SHA** `2cbb10ae537464a17e0d3399ecfb03529de80792` ·
**Overall** 7.10/10

| Graphics | Zone, content and world | MMO | Animation | UI and HUD | Polish |
|---:|---:|---:|---:|---:|---:|
| 7.33 | 7.33 | 7.00 | 7.25 | 7.20 | 6.50 |

Polish is below seven and MMO is at the floor. Both fresh runs reached
chapter 3. The ending took debug jumps or a chapter save, assisted
travel or combat, and debug intervention. The V3 test is an earned
journey from the wreck to the credits. Keep the mountain on the
opening skyline, the Singer ride and the Razor descent as the moments
that define that journey.

## Fix first

1. **Clear the close camera.** Go round the courier in both directions
   by the wreck axle, Imra’s tent, the market awnings, a golem, the
   Wormgrave ribs and the crown rock. Pull the view in before it hits
   solid geometry and let it ease out again. Clear incidental
   foreground cloth and poles, frame Imra’s face, and lift the saddle
   view enough to see Patience’s next turn. Reframe the Sleeper’s rise
   when a wagon is in the way. Check locked fights, a mounted turn and
   an aim-and-holster cycle in portrait, landscape and desktop.
   Require zero frames inside geometry and a visible courier and
   locked foe in at least 95% of third-person locked frames.
   *Carryover still open for close framing and saddle shots.*
2. **Free Patience and make the Dry Run readable.** The east wall,
   pots and pen gate stop the camel, and the race line disappears into
   a trough and steep banks. Clear a rider-width line, let a glancing
   bump slide along the obstacle, and put each turn’s flag where it
   reads from the preceding gate. Give Patience a useful default trot
   and a distinct gallop. In three runs, leave the pen and ride the
   east approach from the caravan alert to the wagon before the clock
   expires. Finish the Dry Run, then time out once and confirm the
   retry starts mounted at the flag. *Carryover still open for ride
   handling. Verify the mounted retry.*
3. **Make the route and the ground agree.** The Erg marker flipped
   between three turns for 50 seconds, the south wall gap reads as an
   entrance, Nettle’s pin points through a wall, and Old Clatter’s
   foot route drops back onto the same Finback shelf. Point to the
   usable gate or approach side. On a bank that needs a slide or
   dismount, show where to regain firm ground. Use one route distance
   in the chip and the world. Follow each of those four routes using
   the offered travel mode, deliberately miss a turn, and get a usable
   next bearing within three seconds of going off route. Walking back
   and forth across a turn must never be required. *Carryover still
   open for obstacle-aware pins and a single distance.*
4. **Keep slides and landings under control.** A Razor slide cuts out
   after about a second, a missed switchback can repeat the same
   downhill spill, and the inviting watch-post drop took 80 of 145 HP.
   Keep one intentional slide steerable to the runout or crest
   release, give the missed bank a visible way back, and mark the safe
   watch-post chute at the fork. Boots and hands should hold on
   planted steps and lash catches, and a landing should settle
   cleanly. Test a full Razor slide with one entry input, an early
   release and a missed landing, then walk the safe chute without
   damage and take the exposed fall to confirm it still hurts and
   recovers normally. Review contact at the Razor bank, Farseer ledges
   and both mounts. *Carryover still open for contact. The tested big
   falls already cause damage.*
5. **Make the crown finishable.** After the last Lash landing the
   crown action can stay hidden unless the courier faces it exactly,
   and the moving rock throws climbers back repeatedly. Show the next
   rib and the impending shrug before the jump, keep the intended
   landing on the moving support, and offer the crown action from the
   stable landing area at normal approach angles. Replay from the
   chest through both ribs and reach the Heart with ordinary inputs.
   Miss a catch on purpose and recover to another attempt with earned
   supplies and cleared phases intact. *Carryover still open for
   finale framing. The landing and prompt blocker is new.*
6. **Make the first road fair.** Keep the level-8 strider’s pursuit
   off the level-1 road and leave the spawn pocket outside enemy
   aggro. Let the courier choose the first skitterer fight, with one
   active attacker at the wreck and at most two on the road. Give
   level-3 rays a readable attack and a bow window within ordinary
   touch aim. Save safe progress on the approach to Lastwater so a
   death there doesn’t send the courier 200 m back. Check an idle
   minute at spawn, two fresh road crossings, one bow kill at level 3
   and a deliberate death just before town. *Carryover still open for
   opening safety and attack counts.*
7. **Give happenings an outcome.** A failed caravan disappears, and
   the smoke report can leave the compass pointing at a different job.
   Let the player follow the smoke from the alert itself. Show success
   or the cause of failure, including expired approach time or a lost
   wagon, and return the prior bearing. Win one caravan by using the
   trace and wheel, and lose one to each failure condition while
   another job is tracked. The result must be readable and the
   previous job must resume in all three cases. *New in V2.*
8. **Make the intended interaction win.** The first Lash lesson can
   grab the ledge 26 m up instead of the load. At Hask’s stall, a
   hidden Talk prompt can give the press to Shop. Give the marked loop
   priority during the lesson and offer quest and shop choices in
   reach at the usable side of the stall. Approach the load from three
   angles, then approach Hask, Nettle and the board from either side
   of the public approach. Check that the displayed action matches the
   tap or key, that the lesson advances and that the board can accept
   and return a job. *Carryover still open for Talk and shop priority.
   The tutorial target error is new.*
9. **Make required cues work with the current controls.** Touch hints
   can say LMB or RMB, the rifle can miss the first aim input during
   its draw, and the Proving perches and chime order take guessing.
   Cue the input in use, acknowledge the first rifle aim press and let
   the armed reticle appear when ready. Mark the three Proving
   sightlines from their approaches and put a clue in the Undercroft
   before the first chime. Switch input types mid-session, take the
   first rifle shot on both, and have a first-time player reach all
   three perches and solve the chimes with sound muted. *New in V2.
   Desktop right-click toggle already works.*
10. **Finish the existing errands.** Chapter 2 sends the courier over
    the same market crossing several times, and the Pack uses the same
    dagger icon across different blades. Put the next handoff at the
    stop the player just earned, where the fiction allows it, and give
    the scimitar, spear and sabre distinct silhouettes at Pack size.
    Run chapter 2 once with one marked approach per handoff. On an
    earned character, finish the Dry Run, Gut and Glass and the
    Proving Contract, including hand-ins, rewards and Continue. Test
    all nine named hunts for loss or retreat, return and payout.
    Reproduce a failure before calling any untested hand-in broken.
    *New in V2. Contracts and hunt payouts are coverage gaps.*

## Five borrows

### 1. Roads that hold underfoot

**Lift** P4 5 → 7, W10 5 → 7, G4 6 → 7.
**Carryover** Overlaps the still-open camera and pathing work. The
whole-road check extends it.

**Build** Trace all four roads from their boundary gates to the first
useful junction and on to Lastwater. At every real fork, put the next
landmark in sight from the approach, such as a signal sail, a lit gate
or an opening between ribs. Where a safe path borders a lethal fall,
put a rail, a stone lip or a turn away from it. Give loose sand a
visibly different edge and a way back to the packed line. In close
quarters, keep the camera outside solids with room for the courier’s
next step or the foe’s tell. A light market prop can give way under a
glancing saddle bump and settle. A warden should stop at contact with
the courier. Walk and ride the offered road lines in both directions,
orbit one pinch point on each road, and record zero snags,
solid-camera frames or unmarked lethal edges on those lines. Include
the watch-post, the Wormgrave fight and the crown as checks away from
the roads.

**Source** Outside bar. The catalogue’s P4 uses the collision response
and spring-arm standard from the PS5-feel plan and Breath of the Wild.
W10 and G4 use Wind Waker’s landmarks and framing, plus Jake’s safe
path edges. [Catalogue](../../CATALOGUE.md#p4-physics-works)

### 2. Earn the last signal

**Lift** P7 6 → 8.
**Carryover** New as a full earned-run check. The crown repair carries
over separately.

**Build** Make the existing ledger the one unmistakable finish screen.
After the Heart and the last Lastwater talks, it shows level 15,
chapters completed, places found and keepsakes recovered. Continue
brings the courier back to the completed world with the ledger and
discoveries intact and a safe place to resume. Have one player start
fresh in iPhone Safari in portrait and another start fresh on desktop,
each on the same release build. Each uses ordinary controls and earned
gear, completes all ten chapters, rides the Singer, clears the legs,
chest and crown, sees the ledger and credits, then quits and uses
Continue. Across the two journeys, include a road death and a finale
death with a normal retry. Record the chapter and level at each save,
the death and return points and the completed save. A run may resume
from its own earned save. Debug travel, healing, forced turns and
imported saves invalidate the run.

**Source** Nalati. Its P7 earned an 8 from two fresh level-1-to-15
completions with ordinary inputs, using automation for some or all
controls. It shows one four-tally finish card and a Continue that
restores the completed save. The blocked respawn run in the same note
is the reason to exercise real death recovery as well.
[Nalati review, P7](../../cleanroom-nalati/REVIEW.md)

### 3. Give each attack a turn

**Lift** M7 6 → 7.
**Carryover** Still open for attack counts and first-fight fairness.
The test extends to mixed encounters and at-level elites.

**Build** Apply the opening limits to the crowded parts of the roads
as well. At most two non-boss enemies can commit to an attack at once,
counting wild creatures and event enemies together. Waiting enemies
circle or posture. Give an ordinary committed strike at least half a
second of readable warning and pair off-screen attacks with a warning
at the matching edge that works muted. Give each of three fights one
useful answer in earned gear. A ray presents its body at the end of a
dive, Old Clatter exposes a joint after the plate strike, and
unseating Rusk gives the courier a punish window. Check the opening
road and a caravan wave with wild enemies in range. At level, compare
an attack-only attempt with a player who reads and uses the answer in
each of the three fights. The answer should create a repeatable
opening, and the attack-only run should feel the cost of ignoring the
tell.

**Source** Cratefall R3. Its M7 measured at most one attacker at level
1, used a two-attacker outdoor cap and an edge arc, and gave elites a
move to answer. Its telegraph media describes a 0.5 s minimum. The
review’s easy opening and thin warnings show where the count alone
falls short.
[Cratefall R3 review, M7](../../cleanroom-cratefall-r3/REVIEW.md)

### 4. Read the next job from the road

**Lift** M2 6 → 7, U6 6 → 7.
**Carryover** New. The route fixes supply the bearings this needs.

**Build** Put a compact parchment minimap beside the compass in both
phone layouts, with one facing marker, the nearest real entrances, the
current route turn and a tap into the full Chart. Put a yellow
exclamation mark on a giver with available work, a grey one with the
required level on a locked offer, and a question mark on a ready
return. Use the same states in the town scene and on the map. Keep
creature levels and colour bands visible. Tune kill XP in the wreck,
on the Bone Road and through the later bands so the fights on the
advertised route fund the next chapter gate without grinding a cleared
pack or needing a large hand-in XP jump. On both phone layouts, use
the minimap to pick the real south entrance, find an available giver
and a gated one, then see the locked mark change on reaching its
level. Log kill XP and hand-in XP separately on the fresh route.

**Source** Brasscap R2. Its M2 and U6 combine con-coloured enemies and
visible yellow offers and turn-ins with a round map that doubles as
the phone’s map button. The review saw no grey offer, so that state
comes from the catalogue’s stated bar.
[Brasscap R2 review, M2 and U6](../../cleanroom-brasscap-r2/REVIEW.md)

### 5. Let the fight fill the screen

**Lift** U3 6 → 7.
**Carryover** Still open in combat. The quiet walking layout already
does much of the job.

**Build** At rest show the menu, a small navigation area, one
next-step line and the available thumb controls. During the caravan or
storm, put the followed event’s countdown in that same line. Show
health only in combat and put the boss bar and directional warnings at
the edges. Keep one toast slot for 2.5 seconds and at most seven fight
buttons in fixed positions. Give secondary actions at least 44 pt of
touch area. Put a target bar or a warning where the player can see the
ray’s body and the Cantor’s baton. Walk through quiet Lastwater, join
a rescue with a journal job tracked, then pause for ten seconds after
the last hit. Check that the main job returns, health clears and no
extra panel remains. At the Cantor, trigger a directional warning, a
toast and a boss phase change together in both phone layouts. The
central play area stays clear apart from prompts, combat text, reticle
and waypoint.

**Source** Mossgate R3. Its U3 and the media’s walking and fight views
show a quiet state with four groups, health returning in combat and an
event taking the single objective slot. The review still saw stacked
loot lines and middle-band tips.
[Mossgate R3 review, U3](../../cleanroom-mossgate-r3/REVIEW.md)

## Projected scores

| Category | V2 | V3 | Changed criteria |
|---|---:|---:|---|
| G · Graphics | 7.33 | 7.50 (45/6) | G4 6 → 7 |
| W · Zone, content and world | 7.33 | 7.50 (90/12) | W10 5 → 7 |
| M · MMO | 7.00 | 7.25 (87/12) | M2 6 → 7, M7 6 → 7, M8 6 → 7 |
| A · Animation | 7.25 | 7.38 (59/8) | A2 6 → 7 |
| U · UI and HUD | 7.20 | 7.40 (74/10) | U3 6 → 7, U6 6 → 7 |
| P · Polish | 6.50 | 7.17 (43/6) | P4 5 → 7, P7 6 → 8 |

**Projected overall** 7.37/10, the mean of the six unrounded scores.
The camel, slide and contact fixes account for M8 and A2. Each changed
criterion is counted once. P4 at 7 and P7 at 7 would put polish at
exactly 7.00. P7 at 8 depends on both earned runs, retries and a
finished Continue.

U4 and P6 stay `?` in the projection. On an iPhone 17 Pro in Safari,
check portrait and landscape grip, moving while aiming or striking,
rotation, browser-bar and home-indicator clearance, interruption and
saved return. Record a cold start and a sample after 20 minutes,
including Lastwater, a crowded fight and Uzur-Tor, with frame times,
stalls, heat, memory and input response. Aim for steady 60 fps at full
play settings. Keep the real-phone evidence with the earned-run
results.

## Not this round

- Extra chapters, biomes, bosses or a larger zone.
- New social simulation, asynchronous players or a long-sink economy.
- A title or loading redesign before measured handset startup costs.
- A full art and audio remaster of the Undercroft, glass trees and
  procedural score.
- More collectible sets and new postgame events.

```json
{
  "room": "Signal Dunes",
  "slug": "signal-dunes",
  "author": "codex",
  "review_sha": "2cbb10ae537464a17e0d3399ecfb03529de80792",
  "fix_first": [
    "Clear the close camera",
    "Free Patience and make the Dry Run readable",
    "Make the route and the ground agree",
    "Keep slides and landings under control",
    "Make the crown finishable",
    "Make the first road fair",
    "Give happenings an outcome",
    "Make the intended interaction win",
    "Make required cues work with the current controls",
    "Finish the existing errands"
  ],
  "borrows": [
    {"title": "Roads that hold underfoot", "criteria": ["P4", "W10", "G4"], "source": "outside"},
    {"title": "Earn the last signal", "criteria": ["P7"], "source": "Nalati"},
    {"title": "Give each attack a turn", "criteria": ["M7"], "source": "Cratefall R3"},
    {"title": "Read the next job from the road", "criteria": ["M2", "U6"], "source": "Brasscap R2"},
    {"title": "Let the fight fill the screen", "criteria": ["U3"], "source": "Mossgate R3"}
  ],
  "projected": {"G": 7.50, "W": 7.50, "M": 7.25, "A": 7.38, "U": 7.40, "P": 7.17}
}
```
