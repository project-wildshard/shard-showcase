# Round-2 brief: Signal Dunes

> Written by: Claude (Opus 5.6, merger). Drafts by Claude (Opus 5.6)
> and Codex (GPT 6.2 sol), each blind.

| Field      | Value                                                 |
|------------|-------------------------------------------------------|
| Room       | Signal Dunes (`signal-dunes`)                         |
| Review SHA | `2cbb10ae537464a17e0d3399ecfb03529de80792`            |
| Overall    | 7.10, second of the nine rooms                        |
| Categories | G 7.33, W 7.33, M 7.00, A 7.25, U 7.20, P 6.50        |
| Weakest    | P (6.50, the only one under 7), then M (7.00)         |
| Under 7    | W10 5, P4 5; G4, M2, M7, M8, A2, U3, U6, P7 all 6     |
| Author     | merged                                                |
| Date       | 2026-12-22                                            |

**What changed since the review: nothing a player meets.** The 12
commits from the review SHA to `6ffdc00` touch only docs, the media
library and the trailer tools; no game source differs. `659ecb4` ("the
slide on the slope, the Finback dodged") and `b6e7d5c` ("the slide stays
on the sand") sound like fixes, but both only restage trailer shots. So
every gap below is still open and none was dropped.

## Fix first

No Polish criterion scored 0 to 2. These are broken, unfair or
misleading. Confirm each is still broken, then fix them in this order,
before any new work.

1. **The camel sticks on Lastwater's walls and pots.** A courier riding
   out to a caravan's call gets caught on the east wall and its pots
   until the clock runs out, and lining up with the pen gate takes
   several tries. The camel should slide along a wall and push pots
   aside.
   *Check:* ten rides from the pen to caravan calls, covering all four
   gates, with the stick held along the marked way. The camel never
   stands still for more than 1 s, nobody dismounts or backs up, and
   every ride arrives before the approach clock ends.
2. **The way marker changes its mind and leads the wrong way.** In the
   erg it flips between the windward shoulder, the low sand and the
   dune's nose while the distance grows from 87 to 152 m. The foot route
   to Old Clatter climbs a loose bank that slides the courier back to
   the same shelf under Finback attack. The first road points close to a
   gap in Lastwater's south wall that looks like the way in and isn't.
   The marker in the world and the quest line can show different
   distances. Hold each turn until the courier reaches it or clearly
   leaves the route, keep foot routes on firm ground, and close the
   false gap or make it a real entrance.
   *Check:* walk exactly where the marker says on 20 erg crossings, five
   trips to Old Clatter and five first arrivals at Lastwater. No turn
   comes back after it was passed, the distance left never grows for
   more than 5 s, both distances agree, and a new courier is inside the
   town within 20 s of touching its wall.
3. **The crown climb throws the climber off and hides its prompt.** On
   Uzur-Tor, after the last lash landing, the crown prompt stays hidden
   until the courier faces it exactly. The room's own pilot was also
   shrugged off the crown four times in three minutes.
   *Check:* land the last lash 20 times, facing any way. The prompt
   shows within 1 s each time. In ten climbs, no fall comes without a
   warning the player could have acted on.
4. **The camera buries itself, and bodies overlap.** Wormgrave's ribs,
   golem crystal and the mountain's rock fill the lens in fights. Imra
   is hidden behind the wreck's tent frame in her first words, the
   riding view sits on the camel's rump, and a Vault Warden can stand
   inside the courier.
   *Check:* a fight in the ribs, a golem fight, the leg fight and three
   warden fights at arm's length, each with a full turn of the camera,
   in portrait, landscape and desktop. The lens never enters a solid,
   the courier and the attacker stay visible, and no two bodies overlap
   for longer than a hit. Imra's face and the road ahead of the camel
   are clear as soon as the camera settles.
5. **The first road kills new couriers.** At minute 3 a level 8 Horned
   Strider joins two level 3 jackals beside the first road, and the
   courier wakes 200 m back with an empty walk. Dune Rays at level 3 are
   deadly and hard to hit with the bow. Stand the strider off the road
   as a clearly posted danger, and give the ray a readable wind-up and
   a moment when it can be hit.
   *Check:* ten new games walked from the wreck to Lastwater. Never more
   than two attackers at once, and no foe more than two levels above the
   courier within 40 m of the road. A death wakes the courier on safe
   ground within 60 m of where they fell. A level 3 courier with the bow
   beats one Dune Ray in at least eight tries of ten.
6. **A failed caravan just vanishes.** When its clock runs out, the line
   leaves the tracker with no result.
   *Check:* let it fail three ways (never arrive, lose the wagon, run
   out of time) and win it once. Each failure gives one line saying what
   was lost and why, a wreck stays on the road for a while, and the job
   tracked before comes back by itself.
7. **Loose banks trap the courier, and a tempting drop maims.** On some
   steep edges, walking forward becomes a slide back down, again and
   again. The view from the watch-post invites a drop that takes 80 of
   145 health.
   *Check:* a courier caught on any loose bank beside a marked way can
   step sideways to firm ground within 3 s. At the watch-post, the
   inviting side lands on sand that can be slid down for no damage; any
   side that hurts has a rail, or a rope with a warning flag.
8. **People are hard to talk to.** Even within 2 m, the talk prompt
   stays invisible until the courier faces the person exactly. The same
   button once opened Hask's shop instead of his quest line. Nettle's
   marker sits behind a wall, and other givers stand behind canvas,
   fences or a crowd.
   *Check:* walk up to every giver and vendor in Lastwater from the
   nearest street, by touch and by key. The prompt shows by 2 m
   whichever way the courier faces and names the right person. Quest and
   trade are separate choices, with a waiting quest first.
9. **The first lash lesson grabs the wrong thing.** Told to catch the
   loop on the load, the courier is pulled to a cliff ledge 26 m up.
   *Check:* 20 casts from anywhere around the load during that lesson,
   the ledge in view, all catch the loop and move the lesson on.
10. **Touch players are told to press mouse buttons.** Hints said "LMB"
    and "RMB" on a touch layout, and switching device leaves the old
    words up. (Seen on an emulated phone, so try a real one too.)
    *Check:* use touch, mouse and gamepad in turn. The next hint always
    names the control last used.

## Five borrows

### 1. The desert gives way

**Lifts:** P4 5 → 7 (one point from the fixes, one from this),
G4 6 → 7.

**Build:**

Make what is within the courier's reach answer to touch, and make the
camera a good witness to it.

- **The lens is never inside anything.** It rides on a soft arm behind
  the courier. When rock, a rib or a golem comes between them, the arm
  shortens within 0.2 s and eases back out over about 0.6 s. With no
  room left, it rises over the shoulder instead of pressing in. Thin
  things (poles, feathers, tent ropes, rib tips) fade away and never
  move the lens.
- **It frames on purpose.** In a fight it keeps the courier and the foe
  about to strike in view. In talk the speaker's face is clear from the
  first word. On the camel it sits higher and to one side, so the gait
  and the road ahead both show. Along the four roads into Lastwater, the
  mountain or a signal spire is in view nearly all the way, and banner
  poles, stakes and cart ruts point toward the next place.
- **Loose things move.** Six kinds: clay pots, baskets, crates, awning
  poles with their cloth, old bones and glass stalks. Place at least 80,
  starting where the zone is bare: the outside of the town wall, the
  four road gates, the first 200 m of the Salt Road and the Undercroft's
  halls.
- **They know what hit them.** A scimitar splits a jar. The lash yanks a
  crate over. A slide scatters bones. The camel shoulders baskets aside.
  A golem's slam bounces everything within 6 m. About one in six hides a
  few marks. Things settle within 2 s, never jitter, and are back the
  next day.
- **Bodies hold their ground.** Foes and townsfolk stop at arm's length
  and are nudged, never passed through.

*Check:*

- Turn the camera a full circle at 30 spots, five in each of the six
  districts, and record two fights each in the ribs, the glass trees and
  the Undercroft. No frame has the lens inside a solid, the courier is
  visible in at least 95 % of frames, and no single near surface covers
  more than 40 % of the screen for longer than half a second.
- Walk each road from its gate to town. The mountain or a spire is in
  frame at least 80 % of the way.
- Hit one of each loose kind with the scimitar, the lash, a slide and
  the camel. All six react each time, and none is still moving after
  2 s.
- At most 20 loose things move at once, and the frame rate and memory in
  Lastwater's square are no worse than before.

**Source:**

- P4: the outside bar, because no zone passes 6. The catalogue names
  Breath of the Wild: "things you hit move, nothing you walk on snags,
  and the camera pulls in rather than clipping through."
- Closest zone for the props: Cratefall R3, P4 6: "debris flies and
  settles ... crates moved under pushing." Driftwood R3 also scores 6,
  but its notes say the camera "passes into wrecks, bodies and awnings,
  and foes stand inside the hero", so it is no model here.
- G4: Driftwood R3, 7, the only zone at 7: its landmarks "anchor almost
  every horizon, and the camp's clothesline, mast and rails lead the
  eye." Take its road views (`docs/media/golden/`), not its boss-fight
  lens.

### 2. The mountain, felled without help

**Lifts:** P7 6 → 7. It also protects W5 and M12, where the crown climb
is the main complaint.

**Build:**

Make the last chapter something one player can finish alone, and prove
it with a whole journey.

- **Four acts, each kept once won:** the legs, the chest, the crown and
  the Heart. A courier who dies wakes beside the mountain at the start
  of the act they reached, with full health and a full waterskin, and is
  fighting again within 10 s.
- **A climb with resting places.** The crown route has five ledges, and
  each lash catch and its landing can be seen from the one before.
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
- **The ending comes to the courier.** The Lastwater ledger opens within
  a minute of the Heart strike, with no walk round three people first;
  their farewells wait in town. Beside the time, level, falls and finds,
  it counts chapters out of ten and named hunts out of nine. It names
  three things still undone, each with a pin on the Chart, and its main
  button is Keep exploring.

*Check:*

- One journey in portrait touch and one in landscape, each from a new
  game to the ledger in a single save: ordinary controls and earned gear
  only, no staged travel, no outside healing, no edited save. Record
  level, time and deaths at each of the ten chapters.
- Ten crown climbs by a pilot that braces on the warning: no falls. Ten
  that never brace: every fall ends on the last ledge.
- Die once on the Salt Road and once in each act. Each time the courier
  wakes at the right place with progress kept and the next aim clear.
- After the ledger, close the game fully and Continue. The finished
  world comes back, free to roam.

**Source:**

- Driftwood R3, P7 7, tied for best: "Bots cleared all 13 quests from
  level 1 to the ending without an edited save, death and retry work
  with boss checkpoints, and the ending has a proper card with Keep
  exploring." See
  `docs/media/features/story-the-end-card-p.jpg` in its repo.
- Three of its traps to avoid. P7: "No single run went from start to
  end", so one unbroken run is the check here. W5: "food is not refilled
  for a retry, and nothing says his tentacles are the target." M11: "The
  log after the ending does not point at any of what is left."

### 3. The answering blow

**Lifts:** M7 6 → 7.

**Build:**

The desert's fighters already name their moves before they strike. Give
the player something great to do with that warning.

- **The turn.** Dodge in the last quarter second before a named move
  lands and the sand hangs in the air for half a second. The next blow
  is an answering blow: a bigger swing, double damage and its own sound.
- **Three answers the desert teaches.** Step aside from a strider's
  charge and punish the skid. Roll across a Finback's wake and strike
  its flank. Lash Rusk out of the saddle when his charge leaves him
  open. Each leaves the foe open for at least 2 s.
- **Guards that break.** Every foe bigger than a skitterer has a guard,
  shown as a thin line under its health. Answering blows and heavy
  swings wear it down; quick swings barely mark it. When it breaks, the
  foe reels for 3 s.
- **A finish for each way of fighting.** Five in all: scimitar, spear,
  daggers, maul and whip. The whip's drags the foe off its feet. Each is
  one button on a reeling foe and lasts under 1.5 s, with the camera
  kept clear.
- **Two at a time, everywhere.** No more than two foes attack at once,
  on roads, in happenings and in the Undercroft, even when a wild pack
  wanders into an event. The rest circle at 6 m or more and visibly
  wait. An attacker out of frame shows at the screen edge at least half
  a second before its blow lands.
- **Named foes need it.** Each of the nine hunts, Rusk and the Cantor
  has at least two moves where the turn is the best answer, and lasts 90
  to 180 s for a courier of its level.
- **Taught once.** The last skitterer at the wreck winds up slowly with
  a single hint. The first jackal is the test.

*Check:*

- Two pilots at the same level and gear, one only swinging, one turning
  and answering. The second does at least one and a half times the
  damage per minute to a strider, a golem and Rusk.
- Log attackers through ten fights in every district, a caravan rescue
  joined by a wild pack, and a storm: never three at once.
- At its own level, each named foe beats the swing-only pilot at least
  half the time, and loses to the answering pilot within three tries.
- With the sound off, and the threat starting in and out of frame, each
  of the three answers can be read and landed.
- All five finishes seen in portrait with the foe in view throughout.

**Source:**

- Driftwood R3, M7 7, tied for best: "Combos, a heavy, a whirl, guard
  breaks, perfect dodges and finishers ... Timed play did twice the
  damage of mashing against Rustjaw, and at most two foes attack at once
  on the default setting." Its A3 (8) adds that "the perfect dodge has
  its own silhouette". See `docs/media/combat/telegraph-p.jpg` and
  `rustjaw-p.jpg` in its repo.
- Cratefall R3 (M7 7) backs the cap of two, and its W5 shows the test: a
  careless attack-only bot "died five times in five minutes" where a
  competent one won in 221 s.

### 4. One line from crest to saddle

**Lifts:** M8 6 → 7, A2 6 → 7. It also makes W10's fixes last.

**Build:**

Every big dune face is meant to be a slide. Make the slide last, make it
flow into the other ways to move, and make the sand say where it is
safe.

- **A slide lasts as long as the slope does,** with no second press. It
  starts near 8 m/s, reaches 14 on a steep face and about 20 on the
  Razor. The stick carves left and right. Rising ground slows it gently
  to a run.
- **Crests launch.** Leaving a lip at speed throws the courier 15 to
  40 m. In the air, a one-second prompt offers what is in reach: crack
  the lash at a rock lip, or whistle. Whistle, and Patience gallops in
  beside the landing so the courier drops into the saddle already
  moving.
- **Four marked lines,** each at least 12 s long, flagged with striped
  poles at the crest and ending on a road: the Razor through
  Threadneedle Arch, the watch-post chute, one in Wormgrave and one on
  the dunes below the mountain. Each keeps a best time.
- **The sand tells the truth.** Firm sand is pale, with ruts and stakes.
  Loose sand is darker and visibly streaming. No marked way climbs loose
  sand.
- **The Dry Run reads at speed.** The next two gates are always in view,
  and its line stays on firm sand.
- **The camel earns its keep.** With the stick held full on a road, its
  ordinary pace is at least a courier's run (about 6.5 m/s), and its
  gallop is about twice that.
- **Feet belong to the ground.** Boots tilt and plant on slopes. The
  body leans into a climb and digs its heels in on the way down. A full
  run takes two dusty steps to stop. There are three landings: light,
  deep and rolling, and letting go of the lash swings straight into one
  of them.

*Check:*

- From the Razor's crest: slide, launch, whistle, saddle and gallop to
  the Bone Road without dropping below 6 m/s, five times out of five.
- Ride each of the four lines ten times using only the stick. At least
  nine reach the road, and none ends in a hollow the courier can't
  leave.
- Walk every marked way in both directions. The courier is never slid
  backward and never held in place for more than 1 s.
- Run a camel round the Dry Run at racing pace: every gate passed with
  no stop against a slope.
- Side-on captures of standing, climbing, descending and stopping on a
  steep bank, and of the first Farseer lash landing, show no boot
  floating or sunk by more than a few centimetres, and no skating.

**Source:**

- Driftwood R3, M8 8, tied for best: "Running, sprint, double jump,
  glide, climbing, swimming, grapple and ziplines all chain", with a
  boat that "comes to a whistle". Its A2 (7) gives the feet: moves that
  "flow without popping in stepped frames, with dust at the feet", and
  poses of their own for each ride. See `docs/media/clips/zipline.mp4`
  in its repo.
- The catch in mid-air is Sky Reach R2's (M8 8): "the dive at 42 m/s
  with a 'Catch' prompt and the catch after a drop". See
  `docs/media/clips/dive-and-catch.mp4` in its repo.
- The honest sand is the outside bar for W10 ("no snag on a waymarked
  route"); no zone passes 6 there, and Driftwood R3 is at 5.

### 5. The wayfinder's glass

**Lifts:** M2 6 → 7, U6 6 → 7, U3 6 → 7. With fix 6, W11 7 → 8.

**Build:**

Give the phone a small round glass to read the ground by, let it carry
who has work for you, and clear the rest of the screen.

- **The glass.** A round brass-rimmed map in the top right, about 92 px
  across in portrait and 84 in landscape. It takes the place of the
  phone's compass strip. It draws roads, walls with their real openings,
  wells, people, the next turn, and foes that have noticed you. A small
  tick shows when a mark is above or below. A tap opens the Chart. Under
  the ground it becomes the Undercroft's plan.
- **A storm clock on its rim.** An arc of sand fills as the next
  sandstorm nears, and a small sun or moon shows the hour, so a glance
  says whether to set out.
- **Work marked by level.** Over people's heads, on the glass and on the
  Chart alike: a yellow "!" for a job you can take now, a grey "!" with
  the level it needs for one you can't yet, and a "?" when a reward is
  waiting. The Journal and bounty notices show each job's level in the
  same five danger colours as foes, and one hint explains the colours
  the first time a red one shows.
- **Early levels come from fighting.** Up to level 4, at least half of
  all experience is from foes.
- **A quiet screen.** At rest: the menu, the glass, one quest line and
  the thumb buttons. Health leaves 5 s after it is full and the fight is
  over. In a fight the quest line shrinks to its icon, and only one
  sound caption shows at a time, at the edge the threat comes from. A
  happening takes over the quest line and the glass's next turn, then
  hands them back. One short message shows at a time, for 2.5 s; the
  rest go to the log.

*Check:*

- In portrait and landscape, a new player reaches Lastwater's gate,
  Brask, Nettle and Hask using only the glass, without opening the
  Chart.
- At level 2, at least two yellow marks and two grey ones are visible
  from a walk round Lastwater. A grey one turns yellow at the level it
  named, over the giver's head and on the Chart.
- Record a jackal fight, the caravan rescue, a storm and the Cantor. The
  middle of the screen (30 to 70 % across, 22 to 75 % down) holds only
  prompts, damage numbers, the crosshair and the way marker. There are
  never two messages at once.
- Stand in Lastwater at full health for 10 s: no health bar.
- The thumb buttons are in exactly the same places as before, and
  nothing overlaps the glass.
- From a new game to level 4, total the experience by source: foes give
  at least half.

**Source:**

- U6: Driftwood R3, 7, tied for best: "Drawn like a sea chart, round on
  phone and square on desktop, with the tide clock built in. Quest,
  event, vendor and fire marks are clear." It "does not show that a
  target is above you", hence the tick. See
  `docs/media/hud/exploring-p.jpg` in its repo.
- M2: Sky Reach R2, 7: its "'!' givers are gold or grey". Brasscap R2,
  also 7, adds "?" turn-ins on both maps and a journal that "lists side
  jobs by level", but no grey "!" was seen there. Driftwood R3 also has
  7, but its notes say "a giver's level is not obvious".
- U3: Mossgate R3, 7, the only zone at 7 (Driftwood R3 is at 6): "HP and
  the large tracker fade in quiet legs and HP comes up in combat; an
  event can take over the next-step slot." Compare its
  `docs/media/hud/exploring-p.jpg` and `fight-p.jpg`.

## Projected scores

Recomputed for these ten fixes and five borrows, not averaged from the
drafts. Each category is the mean of its scored criteria.

| Category | Now  | After | What moves                             |
|----------|-----:|------:|----------------------------------------|
| G        | 7.33 |  7.50 | G4 6 → 7                               |
| W        | 7.33 |  7.50 | W10 5 → 6, W11 7 → 8                   |
| M        | 7.00 |  7.25 | M2 6 → 7, M7 6 → 7, M8 6 → 7           |
| A        | 7.25 |  7.38 | A2 6 → 7                               |
| U        | 7.20 |  7.40 | U3 6 → 7, U6 6 → 7                     |
| P        | 6.50 |  7.00 | P4 5 → 7, P7 6 → 7                     |
| Overall  | 7.10 |  7.34 | Every category at 7 or more            |

| Id  | Change | Comes from                                          |
|-----|--------|-----------------------------------------------------|
| G4  | 6 → 7  | Fix 4, borrow 1                                     |
| W10 | 5 → 6  | Fixes 1, 2 and 7; borrow 4 keeps it there           |
| W11 | 7 → 8  | Fix 6, and borrow 5's takeover of the quest line    |
| M2  | 6 → 7  | Borrow 5                                            |
| M7  | 6 → 7  | Fix 5, borrow 3                                     |
| M8  | 6 → 7  | Fixes 1 and 7, borrow 4                             |
| A2  | 6 → 7  | Borrow 4                                            |
| U3  | 6 → 7  | Borrow 5                                            |
| U6  | 6 → 7  | Borrow 5                                            |
| P4  | 5 → 7  | Fixes 1, 3, 4 and 7 give one; borrow 1 the other    |
| P7  | 6 → 7  | Fix 3, borrow 2                                     |

**Where this could miss.** P lands on 7.00 with nothing to spare, and it
rests on P4, which no zone has taken past 6. If P4 stops at 6, P is 6.83
and the overall 7.31. W10 is held at 6 for the same reason: both drafts
said 7, but no zone passes 6 and a full rebuild elsewhere still scored
5. The likeliest spare point is P5: the fixes remove every near-lock the
review names, but it isn't counted. U4 and P6 stay `?` until Jake plays
on a phone.

## Not this round

- **Bare faces:** the Undercroft walls, the glass trees, the perimeter
  plaster and the gate pillars need new surfaces; borrow 1 only dresses
  around them (G2, P1, P2, P3 are at 7).
- **Finds nobody notices:** one new run found no cache and saw no hint
  of one; rumours that name a real place would help (W8, 7).
- **Quiet company:** the Road Channel is slow and its replies are few,
  and nothing shows other players' traces (M1, 7).
- **Town errands:** chapter 2 crosses Lastwater several times (W3, 8).
- **Pack details:** one dagger icon for every blade, the comparison
  below the fold in portrait, an empty model frame while it loads (U8,
  7).
- **Crude warnings on the ground:** the big orange wedge and plain red
  shapes deserve better drawing (G6, 7).
- **People:** the townsfolk share one body and repeat simple idles (A6
  and A7, 7).
- **Money:** a long use for marks late in the game, and the room's own
  open economy check (M5, 7).
- **Earned coverage:** wins, losses and hand-ins for all nine hunts and
  three contracts, beyond the balance work in borrow 3 (W6, 7).
- **Chime order** has no hint in the world before the first failure (W7,
  8).
- **Phone load and memory:** the 5.3 MB main download, the cold start
  and 20 minutes of play need timing on a phone. Memory reached 1.46 GB
  once, after a long session of debug jumps (P5, P6).
- **Sound** is unheard until Jake listens (M10, 7).

## Where the drafts differed

**Fixes.** The drafts agreed on nearly all of them. Opus listed twelve
and Codex ten; joined, they make ten. The review supports every item, so
none was dropped.

- **Joined.** Opus's separate items for the south wall gap and the
  overlapping warden went into fixes 2 and 4, where Codex had them.
- **Camel's rump view:** Codex only, as a fix. Kept in fix 4; the review
  names it under G4 and A8.
- **Loose banks:** Codex had the sideways escape as a fix, Opus put it
  in a borrow. Kept as fix 7 beside the watch-post drop, because the
  review calls these banks near soft locks.
- **The slide that stops and the Dry Run's line:** Codex had them as
  fixes. Moved to borrow 4, which rebuilds the slide anyway; the review
  ranks them as gaps and doesn't list them under fix first.
- **All four roads both ways:** Codex's check, kept in borrow 4.

**Borrows.** Both drafts chose P7, M7, and M8 with A2.

- **The desert gives way (P4, G4): Opus only. Kept, and ranked first.**
  P4 is the lowest score in the weakest category. Codex counted on fixes
  alone to lift it by two points, which no zone's record supports. Cut
  from eight kinds and 120 props to six and 80, since the phone's frame
  rate and memory are unmeasured.
- **Givers and glass:** Codex had two borrows (M2 from Brasscap R2, U3
  and U6 from Mossgate R3) and Opus one. Kept as one, which made room
  for P4. The round glass with a clock on its rim is Driftwood's shape;
  the grey "!" is Sky Reach's, because Brasscap's review saw none; the
  quiet screen is Mossgate's, in both drafts.
- **The mountain:** Opus's acts, ledges and called shrug, with Codex's
  full close and Continue, its visible next catch and its Salt Road
  death check.
- **The answering blow:** Opus's turn, guards and finishes, with Codex's
  three named answers, half-second edge warning and sound-off check. The
  damage target is one and a half times, Codex's floor, not Opus's 1.8.
- **Crest to saddle:** Opus's text, with Codex's Farseer landing check.
  Codex asked for a gallop 20 % faster than a sprint; Opus's target,
  about twice a run, is kept.

**Scores.** Opus projected 7.35 and Codex 7.34. This merge counts W10 at
6, not 7, and keeps Opus's W11 at 8: the review's two complaints there,
the silent failure and the compass that doesn't follow an event, are
both fixed.

```json
{"room": "Signal Dunes", "slug": "signal-dunes", "author": "merged",
 "review_sha": "2cbb10ae537464a17e0d3399ecfb03529de80792",
 "fix_first": [
  "Camel sticks on Lastwater's walls and pots",
  "Way marker flips and leads the wrong way",
  "Crown climb throws the climber off and hides its prompt",
  "Camera buries itself and bodies overlap",
  "First road kills new couriers",
  "Failed caravan vanishes with no result",
  "Loose banks trap the courier and the watch-post drop maims",
  "Talk prompt hidden, wrong service opens, givers behind walls",
  "First lash lesson grabs a cliff ledge",
  "Touch players get mouse-button hints"],
 "borrows": [
  {"title": "The desert gives way", "criteria": ["P4", "G4"],
   "source": "outside (Breath of the Wild), Cratefall R3 for props, Driftwood R3 for G4"},
  {"title": "The mountain, felled without help", "criteria": ["P7"],
   "source": "Driftwood R3"},
  {"title": "The answering blow", "criteria": ["M7"],
   "source": "Driftwood R3"},
  {"title": "One line from crest to saddle", "criteria": ["M8", "A2"],
   "source": "Driftwood R3 and Sky Reach R2"},
  {"title": "The wayfinder's glass",
   "criteria": ["M2", "U6", "U3", "W11"],
   "source": "Driftwood R3, Sky Reach R2 and Mossgate R3"}],
 "projected": {"G": 7.5, "W": 7.5, "M": 7.25, "A": 7.38, "U": 7.4,
               "P": 7.0}}
```
