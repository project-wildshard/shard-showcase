# Round-2 brief: Signal Dunes

> Written by: Claude (Opus 5.6, brief writer)

| Field      | Value                                                    |
|------------|----------------------------------------------------------|
| Room       | Signal Dunes (`signal-dunes`)                            |
| Review SHA | `2cbb10ae537464a17e0d3399ecfb03529de80792`               |
| Overall    | 7.10                                                     |
| Categories | G 7.33, W 7.33, M 7.00, A 7.25, U 7.20, P 6.50           |
| Weakest    | P (6.50, the only one under 7), then M (exactly 7.00)    |
| Under 7    | W10 5, P4 5; G4, M2, M7, M8, A2, U3, U6, P7 all 6        |
| Author     | opus                                                     |
| Date       | 2026-12-22                                               |

**What changed since the review: nothing a player meets.** The 12
commits from the review SHA to `6ffdc00` touch only docs, the media
library and the trailer tools; the game's own source is identical. Two
messages sound like fixes ("the slide on the slope, the Finback
dodged", "the slide stays on the sand"), but both only restage trailer
shots. So every gap below is still open and none was dropped.

## Fix first

Nothing scored 0 to 2. These are broken, unfair or misleading. Do them
before any new work, in this order.

1. **The camel sticks on Lastwater's east wall and pots.** A player
   riding out to a caravan's call gets caught there until the clock
   runs out, and lining up with the pen gate takes several tries. The
   camel should slide along a wall and push pots aside.
   *Check:* ten rides from the pen to caravan calls, covering all four
   gates, with the stick held along the marked way. The camel never
   stands still for more than 1 s, and every ride arrives with at
   least 30 s of the approach clock left.
2. **The way marker changes its mind.** In the erg it flips between
   the windward shoulder, the low sand and the dune's nose while the
   distance grows from 87 to 152 m. The foot route to Old Clatter leads
   onto a loose bank that slides the courier back to the same shelf
   under Finback attack. The marker in the world and the quest line can
   also show different distances. Once a turn is given, hold it until
   the courier reaches it or clearly leaves the route.
   *Check:* walk exactly where the marker says on 20 erg crossings and
   five trips to Old Clatter. No instruction comes back after it was
   passed, the distance left never grows for more than 5 s, and both
   distances agree.
3. **The crown climb throws the climber off and hides its prompt.** On
   Uzur-Tor, after the last lash landing, the crown prompt stays hidden
   until the courier faces it exactly. A pilot was also shrugged off
   the crown four times in three minutes.
   *Check:* land the last lash 20 times, facing any way. The prompt
   shows within 1 s each time, and no fall happens without a warning
   the player could have acted on.
4. **A failed caravan just vanishes.** When its clock runs out, the
   line leaves the tracker with no result.
   *Check:* let it fail three ways (never arrive, lose the wagon, run
   out of time). Each gives one line saying what was lost and why, a
   wreck stays on the road for a while, and the main job comes back to
   the tracker by itself.
5. **The first lash lesson grabs the wrong thing.** Told to catch the
   loop on the load, the courier is pulled to a cliff ledge 26 m up.
   *Check:* 20 casts from anywhere around the load during that lesson
   all catch the loop.
6. **People are hard to talk to.** The talk prompt stays invisible
   within 2 m until the courier faces the person exactly. The same
   button once opened Hask's shop instead of his quest line. Nettle's
   marker sits behind a wall, and other givers stand behind canvas,
   fences or a crowd.
   *Check:* walk up to every giver and vendor in Lastwater from the
   nearest street. The prompt shows by 2.5 m whichever way the courier
   faces, names the right person, and offers a waiting quest before the
   shop.
7. **The camera buries itself in known places.** Wormgrave's ribs,
   golem crystal, the boss's rock, and Imra's tent frame during her
   first words.
   *Check:* a fight in the ribs, a golem fight, the leg fight and
   Imra's first talk. The courier and the foe or speaker stay visible,
   and the lens never enters a solid.
8. **The first road kills new couriers.** At minute 3 a level 8 Horned
   Strider joins two level 3 jackals beside the first road, and the
   courier wakes 200 m back with an empty walk. Dune Rays are also
   deadly at level 3 and hard to hit with the bow.
   *Check:* ten new games walked from the wreck to Lastwater. Never
   more than two attackers at once, no foe more than two levels above
   the courier within 40 m of the road, and a death wakes the courier
   within 60 m of where they fell. A level 3 courier with the bow beats
   one Dune Ray in at least eight tries of ten. Stand the strider off
   the road as a clearly posted danger, not a surprise.
9. **The view from the watch-post invites a drop that takes 80 of 145
   health.**
   *Check:* the inviting side lands on sand that can be slid down for
   no damage. Any other side that hurts has a rail or a rope with a
   warning flag.
10. **A gap in Lastwater's south wall looks like the way in and isn't.**
    *Check:* close it or make it a real entrance. A new courier
    following the first road is inside the town within 20 s of touching
    the wall.
11. **Touch players are told to press mouse buttons.** Hints say "LMB"
    and "RMB" on a touch layout, and switching device leaves the old
    words up.
    *Check:* use touch, mouse and gamepad in turn. The next hint always
    names the control last used.
12. **A Vault Warden stands inside the courier in a close fight.**
    *Check:* three warden fights at arm's length with no body overlap
    that lasts longer than a hit.

## Five borrows

### 1. The desert gives way

**Lifts:** P4 5 → 7 (one point from the fixes, one from this),
G4 6 → 7.

**Build:**

Make everything within reach of the courier answer to touch, and make
the camera a good witness to it.

- **The lens is never inside anything.** It rides on a soft arm behind
  the courier. When rock, a rib or a golem comes between them, the arm
  shortens within 0.2 s and eases back out over about 0.6 s. When there
  is no room left, it rises over the shoulder instead of pressing in.
  Thin things (poles, feathers, tent ropes, rib tips) fade away and
  never move the lens.
- **It frames on purpose.** In a fight it keeps the courier and the foe
  about to strike in view. In talk the speaker's face is clear from the
  first word. On the camel it sits higher and to one side, so the gait
  and the road ahead both show. Along the four roads into Lastwater,
  the mountain or a signal spire is in view nearly all the way, and
  banner poles, stakes and cart ruts point toward the next place.
- **Loose things move.** Eight kinds: clay pots, baskets, water jars,
  crates, awning poles with their cloth, road banners, old bones and
  glass stalks. Place at least 120 in all. Start where the zone is
  bare: the outside of the town wall, the four road gates, the first
  200 m of the Salt Road and the Hall of Wardens.
- **They know what hit them.** A scimitar splits a jar. The lash yanks a
  crate over. A slide scatters bones. The camel shoulders baskets
  aside. A golem's slam bounces everything within 6 m. About one in six
  hides a few marks. Things settle within 2 s, never jitter, and are
  back the next day.
- **Bodies hold their ground.** Foes and townsfolk stop at arm's length
  and are nudged, never passed through.

*Check:*

- Turn the camera a full circle at 30 spots, five in each of the six
  districts, and record two fights each in the ribs, the glass trees
  and the vault. No frame has the lens inside a solid, the courier is
  visible in at least 95 % of frames, and no single near surface covers
  more than 40 % of the screen for longer than half a second.
- Walk each road from its gate to town. The mountain or a spire is in
  frame at least 80 % of the way.
- Hit one of each loose kind with the scimitar, the lash, a slide and
  the camel. All eight react each time, and none is still moving after
  2 s.
- At most 24 loose things move at once, and the frame rate in the
  Lastwater square is no lower than before.

**Source:**

- P4: the outside bar, because no zone passes 6. The catalogue names
  Breath of the Wild: "things you hit move, nothing you walk on snags,
  and the camera pulls in rather than clipping through."
- Closest zone for amount: Cratefall R3, P4 6: "debris flies and
  settles ... crates moved under pushing."
- G4: Driftwood R3, 7, the only zone at 7. The Crown Stones, lighthouse
  and Emberpeak "anchor almost every horizon, and the camp's
  clothesline, mast and rails lead the eye." Its own camera fails in
  boss fights, so take its road views, not its fight lens. See the
  `golden/` section of its media library.

### 2. The mountain, felled without help

**Lifts:** P7 6 → 7. Also protects W5 and M12, where the crown climb is
the main complaint.

**Build:**

Make the last chapter something one player can finish alone, and prove
it with a whole journey.

- **Four acts, each kept once won:** the legs, the chest, the crown and
  the Heart. A courier who dies wakes beside the mountain at the start
  of the act they reached, with full health and a full waterskin, and
  is fighting again within 10 s.
- **A climb with resting places.** The crown route has five ledges.
  Before the mountain shrugs, dust pours off the rock, the ground note
  drops and a callout says "Hold fast" for a full 2 s. Bracing in that
  time always holds. A courier who misses it drops to the last ledge,
  not to the desert floor, and loses at most 15 % of their health.
- **A climb worth looking at.** On the crown the camera swings out from
  the rock to show the courier, the next lip with a glint on it, and
  Lastwater tiny below.
- **It says what to hit.** The core that can be broken now pulses, and
  broken ones go dark. After 20 s without a hit on it, a voice on the
  Road Channel says where to aim.
- **The ending comes to the courier.** The ledger opens within a minute
  of the Heart strike, with no walk round three people first; their
  farewells wait in town. It shows time played, level, chapters, named
  hunts out of nine, finds out of 72 and falls taken. It names three
  things still undone, each with a pin on the Chart, then offers to
  keep riding.

*Check:*

- One journey in portrait and one in landscape, each from a new game to
  the ledger in a single save: ordinary controls only, no staged
  travel, no outside healing and no edited save. Record level, time and
  deaths at each of the ten chapters.
- Ten crown climbs by a pilot that braces on the warning: no falls. Ten
  that never brace: every fall ends on the last ledge.
- Die once in each act. Each wakes at that act with a full waterskin.
- Someone who has not seen the fight can name the next target within
  5 s of each act starting.

**Source:**

- Driftwood R3, P7 7: "Bots cleared all 13 quests from level 1 to the
  ending without an edited save, death and retry work with boss
  checkpoints, and the ending has a proper card with Keep exploring."
  Its media library shows it as "The end card", under `features/`.
- It also shows two traps to avoid. Its W5 notes say "food is not
  refilled for a retry, and nothing says his tentacles are the target",
  and its M11 notes say the log after the ending points at nothing that
  is left.
- The list of totals on the card is Cratefall R3's shape (P7 7: time,
  level, kills, elites, medals, drops).

### 3. The answering blow

**Lifts:** M7 6 → 7.

**Build:**

The desert's fighters already name their moves before they strike. Give
the player something great to do with that warning.

- **The turn.** Dodge in the last quarter second before a named move
  lands and the sand hangs in the air for half a second. The next blow
  is an answering blow: a bigger swing, double damage and its own
  sound.
- **Guards that break.** Every foe bigger than a skitterer has a guard,
  shown as a thin line under its health. Answering blows and heavy
  swings wear it down; quick swings barely mark it. When it breaks, the
  foe reels for 3 s.
- **A finish for each way of fighting.** Five in all, for scimitar,
  spear, daggers, maul and whip. The whip's drags the foe off its feet.
  Each is one button on a reeling foe and lasts under 1.5 s, with the
  camera kept clear.
- **Two at a time, everywhere.** No more than two foes attack at once,
  on roads, in happenings and in the vault. The rest circle at 6 m or
  more and visibly wait. Only the two attackers raise warnings.
- **Named foes need it.** Each of the nine hunts, Captain Rusk and the
  Cantor has at least two moves where the turn is the best answer, and
  each lasts 90 to 180 s for a courier of its level.
- **Taught once.** The last skitterer at the wreck winds up slowly with
  a single hint. The first jackal is the test.

*Check:*

- Two pilots at the same level and gear, one only swinging and one
  turning and answering. The second does at least 1.8 times the damage
  per minute to a strider, a golem and Rusk.
- Log attackers through ten fights in every district, a caravan rescue
  and a storm: never three at once.
- At its own level, each named foe beats the swing-only pilot at least
  half the time, and loses to the answering pilot within three tries.
- All five finishes seen in portrait with the foe in view throughout.

**Source:**

- Driftwood R3, M7 7: "Combos, a heavy, a whirl, guard breaks, perfect
  dodges and finishers ... Timed play did twice the damage of mashing
  against Rustjaw, and at most two foes attack at once on the default
  setting." Its A3 (8) adds that "the perfect dodge has its own
  silhouette". See "Reading a telegraph" and "The dodge roll" under
  `combat/` in its media library.
- Cratefall R3 (M7 7) backs the cap of two, and its W5 shows the test:
  the attack-only bot "died five times in five minutes" where a
  competent one won in 221 s.

### 4. One line from crest to saddle

**Lifts:** M8 6 → 7, A2 6 → 7, W10 5 → 7 (one point from the fixes, one
from this).

**Build:**

Every big dune face is meant to be a slide. Make the slide last, make
it flow into the other ways to move, and make the sand say where it is
safe.

- **A slide lasts as long as the slope does,** with no second press. It
  starts near 8 m/s, reaches 14 on a steep face and about 20 on the
  Razor. The stick carves left and right. Rising ground slows it
  gently to a run.
- **Crests launch.** Leaving a lip at speed throws the courier 15 to
  40 m. While airborne, a one-second prompt offers what is in reach:
  crack the lash at a rock lip, or whistle. Whistle, and Patience
  gallops in alongside the landing so the courier drops into the saddle
  already moving.
- **Four marked lines,** each at least 12 s long, flagged with striped
  poles at the crest and ending on a road: the Razor through
  Threadneedle Arch, the watch-post chute, one in Wormgrave and one on
  the dunes below the mountain. Each keeps a best time.
- **The sand tells the truth.** Firm sand is pale, with ruts and
  stakes. Loose sand is darker and visibly streaming. No marked way
  climbs loose sand. A courier caught on it can wade sideways to firm
  ground within 3 s.
- **The Dry Run reads at speed.** The next two gates are always in
  view, and its line stays on firm sand.
- **The camel earns its keep.** On a road its ordinary pace is at least
  a courier's run (about 6.5 m/s), and its gallop about twice that.
- **Feet belong to the ground.** Boots tilt and plant on slopes, the
  body leans into a climb and digs its heels in on the way down, a full
  run takes two dusty steps to stop, and there are three landings:
  light, deep and rolling. Letting go of the lash swings straight into
  one of them.

*Check:*

- From the Razor's crest: slide, launch, whistle, saddle and gallop to
  the Bone Road without dropping below 6 m/s, five times out of five.
- Each of the four lines ridden ten times holding only the stick. At
  least nine reach the road, and none ends in a hollow the courier
  can't leave.
- Walk every marked way in both directions. The courier is never slid
  backward and never held in place for more than 1 s.
- Run a camel round the Dry Run at racing pace: every gate passed with
  no stop against a slope.
- Side-on captures of standing, climbing, descending and stopping on a
  steep bank show no boot floating or sunk by more than a few
  centimetres, and no skating.

**Source:**

- Driftwood R3, M8 8: "Running, sprint, double jump, glide, climbing,
  swimming, grapple and ziplines all chain", with a boat that "comes to
  a whistle" and a mount at about 25 m/s. Its A2 (7) gives the feet:
  moves that "flow without popping in stepped frames, with dust at the
  feet."
- The catch in mid-air is Sky Reach R2's (M8 8): "the dive at 42 m/s
  with a 'Catch' prompt and the catch after a drop". Its media library
  shows it as "Diving, then catching the board", under `features/`.
- W10: the outside bar, because no zone passes 6 and Driftwood is at 5
  too. The catalogue asks for "roads that lead and edges that hold": a
  railed or blocked lethal edge, and no snag on a waymarked route.

### 5. The wayfinder's glass

**Lifts:** M2 6 → 7, U6 6 → 7, U3 6 → 7.

**Build:**

Give the phone a small round glass to read the ground by, let it carry
who has work for you, and clear the rest of the screen.

- **The glass.** A round brass-rimmed map in the top right, about 92 px
  across in portrait and 84 in landscape. It takes the place of the
  phone's compass strip. It draws roads, walls with their real
  openings, wells, people, the next turn, and foes that have noticed
  you. A small tick shows when a mark is above or below. A tap opens
  the Chart. Under the ground it becomes the vault's plan.
- **A storm clock on its rim.** An arc of sand fills as the next
  sandstorm nears, and a small sun or moon shows the hour, so a glance
  tells you whether to set out.
- **Work marked by level.** Over people's heads, on the glass and on the
  Chart alike: a yellow "!" for a job you can take now, a grey "!" with
  the level it needs for one you can't yet, and a "?" when a reward is
  waiting. Job cards and bounty notices use the same five danger
  colours as foes, and one hint explains the colours the first time a
  red one shows.
- **Early levels come from fighting.** Up to level 4, at least half of
  all experience is from foes.
- **A quiet screen.** At rest: the menu, the glass, one quest line and
  the thumb buttons. Health leaves 5 s after it is full and the fight
  is over. In a fight the quest line shrinks to its icon, and only one
  sound caption shows at a time, at the screen edge the threat comes
  from. Inside a happening, that happening takes over the quest line,
  then hands it back. One short message shows at a time for 2.5 s; the
  rest go to the log.

*Check:*

- In portrait and landscape, a new player reaches Lastwater's gate,
  Brask, Nettle and Hask using only the glass, without opening the
  Chart.
- At level 2, at least two yellow and two grey marks are visible from a
  walk round Lastwater. A grey one turns yellow at the level it named.
- Record a jackal fight, the caravan rescue, a storm and the Cantor.
  The middle of the screen (30 to 70 % across, 22 to 75 % down) holds
  only prompts, damage numbers, the crosshair and the way marker. There
  are never two messages at once.
- Stand in Lastwater at full health for 10 s: no health bar.
- The thumb buttons are in exactly the same places as before, and
  nothing overlaps the glass.
- From a new game to level 4, total the experience by source: foes give
  at least half.

**Source:**

- Driftwood R3, U6 7: "Drawn like a sea chart, round on phone and
  square on desktop, with the tide clock built in. Quest, event, vendor
  and fire marks are clear." It "does not show that a target is above
  you", hence the tick. See "Exploring: the base HUD" under `hud/` in
  its media library.
- M2: Sky Reach R2, 7: "'!' givers are gold or grey". Driftwood also
  has 7 for M2, but its notes say "a giver's level is not obvious", so
  Sky Reach is the better model here.
- U3: Mossgate R3, 7 and the only zone at 7; Driftwood is at 6. "HP and
  the large tracker fade in quiet legs and HP comes up in combat; an
  event can take over the next-step slot."

## Projected scores

| Category | Now  | After | What moves                                |
|----------|-----:|------:|-------------------------------------------|
| G        | 7.33 |  7.50 | G4 6 → 7                                  |
| W        | 7.33 |  7.58 | W10 5 → 7, W11 7 → 8                      |
| M        | 7.00 |  7.25 | M2 6 → 7, M7 6 → 7, M8 6 → 7              |
| A        | 7.25 |  7.38 | A2 6 → 7                                  |
| U        | 7.20 |  7.40 | U3 6 → 7, U6 6 → 7                        |
| P        | 6.50 |  7.00 | P4 5 → 7, P7 6 → 7                        |
| Overall  | 7.10 |  7.35 | Every category at 7 or more               |

| Id  | Change | Comes from                                           |
|-----|--------|------------------------------------------------------|
| G4  | 6 → 7  | Fix 7, borrow 1                                      |
| W10 | 5 → 7  | Fixes 1, 2, 6, 9 and 10 give one; borrow 4 the other |
| W11 | 7 → 8  | Fix 4, and borrow 5's takeover of the quest line     |
| M2  | 6 → 7  | Borrow 5                                             |
| M7  | 6 → 7  | Fix 8, borrow 3                                      |
| M8  | 6 → 7  | Fixes 1 and 9, borrow 4                              |
| A2  | 6 → 7  | Borrow 4                                             |
| U3  | 6 → 7  | Borrow 5                                             |
| U6  | 6 → 7  | Borrow 5                                             |
| P4  | 5 → 7  | Fixes 1, 3, 7 and 12 give one; borrow 1 the other    |
| P7  | 6 → 7  | Fix 3, borrow 2                                      |

**Where this could miss.** P lands on 7.00 with nothing to spare. W10
and P4 are the two riskiest rows: no zone has passed 6 on either. If
both stop at 6, P is 6.83, W is 7.50 and the overall is 7.31. The
likeliest spare point is P7, which could reach 8 if the reviewers watch
one unaided journey from level 1 to the ledger. P5 may also rise, since
the fixes remove every near-lock the review names, but it is not
counted. U4 and P6 stay `?` until Jake plays on a phone.

## Not this round

- **Bare faces:** the Undercroft walls, the glass trees and the gate
  pillars need new surfaces. Borrow 1 only dresses around them (G2, P1,
  P2, P3 are at 7).
- **Finds nobody notices:** one new run found no cache and saw no hint
  of one; rumours that name a real place would help (W8, 7).
- **Quiet company:** the Road Channel is slow and its replies are few,
  and nothing shows other players' traces (M1, 7).
- **Town errands:** chapter 2 crosses Lastwater several times (W3, 8).
- **Pack details:** one dagger icon for every blade, the comparison
  below the fold in portrait, and an empty model frame while it loads
  (U8, 7).
- **Crude warnings on the ground:** the big orange wedge and plain red
  shapes deserve better drawing (G6, 7).
- **People:** the townsfolk share one body and repeat simple idles (A6
  and A7, 7).
- **A long use for marks** late in the game, and the room's own open
  economy check (M5, 7).
- **Chime order** has no hint in the world before the first failure
  (W7, 8).
- **Start-up size:** the 5.3 MB main download needs timing on a phone.
  Driftwood R3 crashes or refreshes on Jake's iPhone with memory
  suspected, so measure this room's memory there too (P5, P6).
- **Sound** is unheard until Jake listens (M10, 7).

```json
{"room": "Signal Dunes", "slug": "signal-dunes", "author": "opus",
 "review_sha": "2cbb10ae537464a17e0d3399ecfb03529de80792",
 "fix_first": [
  "Camel sticks on Lastwater's east wall and pots",
  "Way marker flips in the erg and strands you at Old Clatter",
  "Crown climb throws the climber off and hides its prompt",
  "Failed caravan vanishes with no result",
  "First lash lesson grabs a cliff ledge",
  "Talk prompt hidden, wrong service opens, givers behind walls",
  "Camera buried in ribs, golems, boss rock and Imra's tent",
  "First road: three attackers, a level 8 strider, a 200 m walk back",
  "Watch-post drop costs 80 of 145 health",
  "False entrance in Lastwater's south wall",
  "Touch players get mouse-button hints",
  "Vault Warden stands inside the courier"],
 "borrows": [
  {"title": "The desert gives way", "criteria": ["P4", "G4"],
   "source": "outside (Breath of the Wild); Driftwood R3 for G4"},
  {"title": "The mountain, felled without help", "criteria": ["P7"],
   "source": "Driftwood R3"},
  {"title": "The answering blow", "criteria": ["M7"],
   "source": "Driftwood R3"},
  {"title": "One line from crest to saddle",
   "criteria": ["M8", "A2", "W10"],
   "source": "Driftwood R3 and Sky Reach R2; outside for W10"},
  {"title": "The wayfinder's glass", "criteria": ["M2", "U6", "U3"],
   "source": "Driftwood R3, Sky Reach R2 and Mossgate R3"}],
 "projected": {"G": 7.5, "W": 7.58, "M": 7.25, "A": 7.38, "U": 7.4,
               "P": 7.0}}
```
