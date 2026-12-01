# Round-1 brief: Brasscap

> Written by: Claude (Opus 5.5, merger). Drafts by Claude (Opus 5.5)
> and Codex (GPT 6.2 sol), each blind.

| Field   | Value                                                 |
|---------|-------------------------------------------------------|
| Room    | Brasscap Mesa (`brasscap`)                            |
| Review  | `cleanroom-brasscap/REVIEW.md`, SHA `6bb9a5f`         |
| Overall | 6.17 (2 `?`: U4, P6)                                  |
| G W M   | 6.67, 6.92, 5.92                                      |
| A U P   | 6.12, 5.40 (U4 `?`), 6.00 (P6 `?`)                    |
| Weakest | U 5.40, M 5.92, P 6.00, A 6.12 (G 6.67, W 6.92 too)   |
| Author  | merged (from `opus.md` and `codex.md`)                |
| Date    | 2026-12-01                                            |

Every category is under 7. The rows under 6 are where this brief
spends: U1 2, U2 3, M1 4, M7 4, A7 4, U3 4, U10 4, then the 5s (G4,
W10, M11, P4). The world is near the bar (W2, W7 and W12 at 8). What
holds it back is a punishing first quarter hour, a town that stands
still, no chat, a busy HUD, no front door and no reason to ride back
once the story is done. The fix-first list takes the punishment out;
the five borrows make it feel like an MMO.

## 1. Fix first

Breaks and unfair rules a player meets before any new work. Each has
the check that shows it is fixed.

**1. No title screen, and Save & Quit is dead.** A fresh boot goes
from the loading card straight into play, with no Continue, New game
or Settings. In the pause menu, "Save & Quit to Title" opens a confirm
whose Quit button is invisible and does nothing when pressed, on
desktop and on phone portrait. *Fixed when:* on portrait, landscape
and desktop, a fresh load ends on a title screen with Continue (only
when a save exists), New game (which asks again before it replaces a
save) and Settings. In the quit confirm, Cancel returns to the same
pause state, and Quit is visible at full opacity, takes a tap or a
click, saves and lands on that title. Earn a level and equip a gun,
quit, Continue: the level, the loadout, the quest step and its count
come back, and the drifter stands within 5 m of where they quit.
Borrow 5 dresses this screen; this item only makes it exist and work.

**2. Fights pull three to ten attackers at once.** Old Scratch's pack
puts five on a level 1 drifter, Telegraph Hill five rustlers on a
level 2 one, the Lazy K four Tin Hands, the Narrows six to nine, and
Voss comes with ten Tinplates. A geared level 5 drifter died in 20 s
to a camp of their own band. The fix:
- **At most two enemies attack the drifter at once,** counted from
  wind-up to impact or a shot's arrival, across every pack in reach
  (overlapping camps, happenings, escorts and boss crews alike). The
  rest hold at 10 to 15 m: they circle, reload, take cover and shout,
  and one steps in when a slot frees.
- **A camp wakes two or three at a time,** not all at once.
- **Every hit has a readable lead-in,** thrown dynamite and other
  delayed blasts included.
- **An off-screen wind-up shows an arrow at the screen edge** at least
  0.6 s before its hit lands. The hurt marks after a hit stay.

*Fixed when:* a bot stands in the middle of the Telegraph Hill
rustlers, the Lazy K camp, the Narrows and Voss with his escort for
60 s each and logs the number of enemies mid-attack every 100 ms; the
maximum is 2 every time, and an edge arrow shows at least 0.6 s
before every off-screen hit. Do the same where two camps' borders
meet.

**3. An elite waits on the first quest road.** Old Scratch, the level
5 elite, and his pack sit about 100 m from the first coyote hunt, so
a level 1 drifter meets him by accident. *Fixed when:* his den is at
least 150 m from any level 1 to 3 quest step and off the stage road,
and you reach it on purpose, past a warning you can read from 40 m
(his wanted poster nailed to a post, bones, a painted board). Walking
the whole first quest, coyotes to hand-in, never puts him on screen.

**4. Bands leak into the lesson areas.** Level 7 to 9 Tin Hand
Riflemen stand 60 m from Pruitt's homestead, a level 1 to 3 place,
and kill drifters there. The hardest rares land in lesson areas, and
the Rim Run course passes through coyote and rifle range. *Fixed
when:* every enemy and rare stands in a region whose band holds its
level (one level either side is fine). No enemy two bands above a
region stands within 120 m of that region's quest steps, hitching
posts or activity starts; the homestead, Pruitt's Fence, the Rim Run
gates and the Old Wire landing are clear of camps. An enemy that
chases 30 m past its region's border turns back. A walk of every
spawn, listing its level against the band of the ground under it,
shows no breaks.

**5. A failed happening leaves its pack behind.** When Wanted Man
failed, the quarry and its escort stayed with no card, kept
attacking, and killed the drifter during the gun drill at Pruitt's
Fence. *Fixed when:* on a timeout, a death or a success, the card
says so in one line and the happening's enemies ride off, burrow or
scatter within 10 s, attacking no one who does not attack them;
its hazards clear too. A happening never starts within 80 m of an
active main quest step or an activity start. Fire Wanted Man before
visiting the fence and fail it once by timeout and once by death:
after 15 s there is no happening enemy within 40 m, and the drill
starts and finishes both times.

**6. The second main step stalls.** Fitch's first gun arrives in the
bags with a separate two-slot equip choice before its lesson, the
drill post must be hunted for, rustlers north of town don't count
toward a kill step that never says where, and the tracker goes blank
after a hand-in. *Fixed when:*
- the reward card offers "Equip" for the first gun, and one tap puts
  it in hand;
- the tracker points at the drill post and its prompt;
- a kill step tied to a place names it ("Run the rustlers off
  Telegraph Hill 0/6"): a kill inside it advances the count once, a
  kill outside leaves it unchanged;
- within 1 s of a reward card closing, the tracker names the next
  step, or "See <giver>" with a waypoint.

**7. Edges kill on the first quest routes.** Walking north out of
town drops into Stagecoach Draw and the Sorrow ("A long way down").
Backing up on Telegraph Hill drops off its edge ("Hard landing"). The
ground below the Long Drop looks walkable, then slopes into a fatal
fall. The Mission forecourt has an open edge about 5 m north of the
Deacon's door. *Fixed when:* each of these, and any travelled path
beside a deadly drop, has a rail, a fence, a raised lip or a catch
ledge in the town's own wood and brass, as Perdition's lip already
has. The Mission's protected apron runs at least past that open lip.
Both Long Drop lift landings lead onto safe ground, and the zone map
marks the safe way down to the lift. A bot that walks, sprints, rolls
and backs along each of these edges for 30 s never takes a fatal
fall. Deliberate jumps off the wild rim still hurt.

**8. Approaches snag.** The straight line south of town runs into the
well and the water tower legs, the Telegraph Hill slope slows the
drifter to 4 m in 9 s, angled contacts by the homestead stop movement,
a mounted sprint stalls against the ranch porch, and the Lazy K has a
25 m cleft its camp can't follow you into and can't leave. *Fixed
when:* the path steers round the well and the tower legs, Telegraph
Hill has a walkable line at no less than half flat-ground speed, the
porch corner lets a horse turn, and the cleft has a visible way out
while enemies with no path to it disengage cleanly and walk home.
Run every one of those approaches on foot and ride the porch turn in
both directions: zero snags, zero stopped inputs.

**9. The camera goes into rock and walls, and Wen gets no close-up.**
Walking into the Telegraph Hill slope fills the screen with flat
orange, backing toward a building leaves the drifter half
see-through, two of eight bearings at Brasscap Halt are wall, and by
Pruitt's the boom pushes into the drifter's hat. Wen Li, in her cage,
is the one named NPC whose talk close-up never engages. *Fixed when:*
the boom pulls in, and rises over the shoulder, before any surface
comes between it and the drifter, and eases back out when clear; the
drifter is never see-through or cut, and no frame is more than half
one flat surface. In an eight-bearing orbit at Brasscap Halt, on the
Telegraph Hill slope, behind Pruitt's and at the mouth of Stagecoach
Draw, including backing into the slope or wall, 0 of 32 frames break
that rule, and walking up the slope keeps the drifter's boots in
frame. Talking to Wen from either open side gives a readable shot of
her and the dialogue panel, and all 17 named NPCs get their close-up
from normal talk range.

**10. Desktop aim is a hold, and hints use the wrong device's words.**
Aiming takes holding the right mouse button, the hint says "hold",
and after an input switch the gun hint shows desktop words on the
portrait HUD. *Fixed when:* a right click raises the guns and stays
aimed; a second right click, holstering or a melee attack lowers
them, and holstering returns to third person. "Hold to aim" is a
setting, off by default. Click, release, fire, click again, holster:
aim stays on after the release and clears cleanly on holster. Swap
mouse and touch during the gun lesson: every hint uses the current
device's words.

**11. Travel sometimes names the wrong region.** Arriving at
Underhalt by hitching post once showed "The Stage Road, Lv 1-3".
*Fixed when:* ten round trips from town to Underhalt, with a reload
between trips, always open on "Underhalt, Lv 16-18", and three trips
to every other hitching post each show that post's region and band.

**12. Boiler Bess can't be beaten cleanly, and the Deacon is
unproven.** A gun bot dropped beside Bess died in 20 s with her crew
still shooting; a melee bot died after 7 of her 13 crew. The Deacon,
the first boss at level 6 to 8, kills a drifter who stands still in
about 14 s; moving is meant to beat him. *Fixed when:* Bess's crew
obeys item 2, split between the approach and the fight, with a clear
way in, a covered retreat and a readable recovery window after she
commits to an attack. A real-play bot at level 11 in band gear
(shoots, rolls and drinks, no damage cheats) wins 2 of 3 tries in
under 4 minutes, and one by-hand win on phone portrait is recorded.
With the forecourt railed (item 7), a by-hand Deacon fight at his
band, with gear reachable by then, shows a full dodge-and-punish cycle
and a win.

**13. Small breaks on the opening route.** Each has its own check:
- **Full saddlebags refuse a quest hand-in.** The hand-in completes
  (money, XP, the next step), a one-line toast says which item had no
  room, and it waits at the Telegraph Office to collect. Collect it
  after a reload: it arrives exactly once.
- **The shooting gallery counts a zero as a first record,** and pays
  more than the sheriff's first job. A zero is a practice run: no
  record, no pay. Run it at zero, at a first qualifying score and at
  a lower score; the tally, dollars and best are right after each,
  and no first-run payout tops the first main quest's.
- **The bounty board looks open at level 1 with nothing on it.** It
  shows one level 1 poster, or a card saying what level opens it.

**Closing check.** After the thirteen items, two fresh-save runs on
phone portrait, by hand, timed on the game clock:
- **The first quarter hour:** at most one death, no gap over 60 s
  between notices (new places, people, happenings, sights; not loot
  or chat), and a visible reward by minute 15.
- **The whole story:** from level 1 to the Silver Queen hand-in with
  normal travel, gear and damage, no teleports, boosts or forged
  save, one death and respawn on the way. The ending plays from the
  hand-in, and Continue from the title afterwards opens the finished
  save.

## 2. Five borrows, ranked

### Borrow 1: Brasscap keeps its own hours

**Lifts:** M1 4 → 5 (→ 6 with borrow 2), A7 4 → 6, W9 6 → 7 (with
the fix-first list).

**Build.** Make the town and its outposts busy whether or not the
drifter is watching.
- **Every named NPC has a day's work.** Each of the 17 gets an idle
  loop, a talk loop, and a round of two to four work stops with a
  2 to 4 s gesture at each, looping every three to six minutes. The
  sheriff walks Main Street and stops at the bounty board; Fitch
  carries a rifle from the bench to the rack and test-fires out
  back; Big Mags sweeps the saloon porch; Tobias Reed brushes a horse
  at the livery; the Doc sits on his porch; Hester feeds the stock;
  Kenji Sato walks the platform at the halt to check the line.
- **Givers stay easy to find.** A quest giver never strays more than
  25 m from their map pin, and the pin follows them. Talk and trade
  work at any stop; afterwards they go back to the job they left.
- **Ordinary folk fill the street.** Add 10 to 14 people with no
  quests to Main Street and the depot: porters with crates and a
  sack trolley, a water-carrier to the well, a drunk thrown out of
  the saloon, kids under the water tower, a hand meeting the Long
  Drop car, a rider leading a horse to the livery. Add 3 to 5 more
  at each outpost: hands at Pruitt's, rail workers at Brasscap Halt,
  miners with lamps in Underhalt.
- **Other drifters work the zone.** Add 5 to 8 named drifters, each
  with a level and a title on the nameplate. They ride the stage
  road, hitch up and read the bounty board, work camps in their own
  band, rest at the saloon and the hitching posts, and gather when a
  happening fires. They never take the player's kills or loot and
  never join a party. One passing within 6 m tips their hat.
- **The town reacts together.** The train whistle turns heads. A raid
  sends townsfolk indoors and bangs the shutters. A dust storm sends
  them under the awnings with kerchiefs up.
- **Lines and poses don't repeat** within a 30-minute session for any
  one person.

*Check:* a fixed 60 s shot of Main Street from the hitching post
shows at least 6 figures walking with purpose. Each named NPC is seen
at 2 or more stops over 10 minutes and can be talked to within 25 m
of their pin at any time; interrupt Fitch mid-round, finish talk and
trade, and he resumes at his next stop. A fresh 15-minute run on the
main route passes at least 3 named drifters. 10 s into a raid, no
townsfolk are left in the street.

**Source.** Cratefall (M1 8, A7 6, the best A7 anywhere): 38 town and
outpost NPCs, porters on routes, and named simulated adventurers with
levels and titles who gather at the supply drop. The catalogue's
outside bar for A7 is a WoW or GW2 hub: NPCs on routines, an idle and
a talk loop each, and townsfolk who aren't quest givers. Media:
`showcase-zone-clean-room/docs/media/clips/town-life.mp4` (9 s,
townsfolk walking their routes) and `features/adventurers.jpg`.
Avoids its weakness: "Lines and poses repeat within one session."

### Borrow 2: The wire (chat as an icon and a badge)

**Lifts:** U10 4 → 6, M4 6 → 7, M1 5 → 6.

**Build.** Emmett Wicks's telegraph runs a wire across the zone, and
the drifter can read it. This is the zone's chat.
- **One icon, one badge.** On every layout the wire is a single
  telegraph-key icon. Its badge counts only lines meant for the
  drifter: a reply to them, a drifter asking for help at a
  happening, an item waiting at the Telegraph Office. Opening the
  wire clears it. No chat line is ever printed on the HUD.
- **Two tabs.** *Wire* is the zone's talk. *Ledger* keeps the last 30
  quests, loot, money in and out, and deaths, so loot lines leave the
  toast slot. Wire keeps its last 30 lines too.
- **Talk at a pace you can read.** About one line a minute, never two
  unasked lines within 45 s. Lines come from the drifters and named
  folk of borrow 1, react to real things within 10 s, and stay in
  frontier voice: a happening starting ("Stage is stuck on the
  telegraph road, anybody close?"), a boss falling, the storm coming
  up the canyon, Sato wiring from the halt about the next train, the
  sheriff when a wanted man is brought in, two or three
  congratulations on the drifter's level-up. At least 60 lines, none
  repeated within 30 minutes.
- **Answer without typing.** Six quick replies ("Howdy", "On my way",
  "Obliged", "Need a hand?", "Nice shooting", "So long") and three
  emotes (tip the hat, wave, spin the revolver) post in one tap. A
  drifter within 40 m answers within 10 s.
- **Desktop docks it** as a window in the lower left with the same
  two tabs, folding down to the icon.
- **Selling is one tap.** In the shop, each stack sells "1" or "All"
  in one tap.

*Check:* the icon is on all three layouts, with no chat text on the
HUD. Over 10 minutes the Wire tab averages no more than 1.5 lines a
minute, and the badge stays at 0 unless a line is meant for the
drifter. Posting "Howdy" near a drifter gets a reply within 10 s; a
level-up draws at least one congratulation within 10 s. Sell a stack
of pelts in one tap: dollars and stack change, one Ledger entry
appears, and closing the wire returns to the tracked objective.

**Source.** Cratefall (U10 7, M4 7). Chat is an icon with a badge
that opens to tabs, one-tap replies and emotes, and the zone's
adventurers answer; the shop sells "1" or "ALL" in one tap. Media:
`showcase-zone-clean-room/docs/media/features/zone-chat.jpg` (tabs,
quick replies and emotes). Avoids its weaknesses: about seven lines a
minute, "a badge at 9+ all the time", chat previewed on the HUD, and
Group and Trade tabs that promise actions the quick replies can't
give, so this keeps two tabs.

### Borrow 3: Reasons to ride back (blue hour, daily posters, a late sink)

**Lifts:** M11 5 → 7, M5 6 → 7.

**Build.** The sun never sets on Brasscap, but the sunset breathes,
and the sheriff's board changes every day.
- **Blue hour.** About every 24 minutes of play the sun sinks under
  the far rim for 4 to 6 minutes: the sky goes violet, lamps and
  windows light, stars come out over the canyon, then the low gold
  sun climbs back. Never full night, never noon. A new save always
  starts in gold.
- **Blue-hour riders.** Three outlaw variants and one elite ride only
  in blue hour, their lanterns seen from 200 m, each dropping a
  blue-hour trophy.
- **A second weather.** About once an hour a dry thunderhead crosses
  the High Rim for 2 to 3 minutes: forked lightning on the far
  mesas, thunder down the canyon, no rain.
- **Daily posters.** At local midnight each real day the sheriff
  posts 3 fresh posters, two in the drifter's band and one with a
  rule ("bring him in roped, not shot", "no tonics"). A weekly line
  of 7 railroad posters runs beside them, its progress on the board.
- **After hours at level 20.** The three mini dungeons and the train
  fight can be run again under one of four daily rules, against
  bronze, silver and gold times, best kept.
- **Something to spend late money on:**
  - at least 8 items for levels 18 to 20 across the town's shops;
  - a three-rank tuning per gun at the gunsmith, each rank twice the
    last, the top rank about two sessions of level 20 bounty pay;
  - 4 to 6 cosmetics that show on the drifter: a hat band, a duster
    dye, a tooled saddle, a title.

*Check:* left standing for 30 minutes, the game shows one full blue
hour with lamps lit and at least one blue-hour rider in view. After
the local date changes, the board's three posters are new and one
carries a rule. At level 20 a dungeon door offers today's rule and
three medal times. The gunsmith lists three tuning ranks at doubling
prices, and a bought cosmetic shows on the drifter.

**Source.** Cratefall (M11 8): "A fast day cycle into a starry night,
rain and storms, night-only elites and variants, a recurring supply
drop with variants, a daily board ... and after hours (backhaul
orders, Overtime under a daily rule with medals, the Long Shift)."
Media: `showcase-zone-clean-room/docs/media/clips/night-shift.mp4`
and `features/after-hours-overtime.jpg` (one of four rules a day,
medals against par). The late sink's shape is Signal Dunes's (M5 7):
"tiered weapons from 60 to 3375 marks gated by level ... with finite
stock", with Cratefall's tinker tunings. Brasscap's own Look asks for
one long sunset, so this keeps the sun low and adds a dip, not a day.

### Borrow 4: A quiet HUD that grows in a fight

**Lifts:** U3 4 → 6, U5 6 → 7. Touch layout measured in both
orientations (U4 stays `?` until a real phone).

**Build.** Show only what the moment needs: exploring, fighting,
aiming, riding, talking and a boss each get their own set.
- **At rest** (full HP, no enemy within 30 m), show only:
  - the minimap with its region name, and one line under it for the
    tracked objective;
  - on touch, the stick, the primary, jump and roll;
  - the wire icon, and one menu glyph behind which the journal, bags,
    rider sheet and pause live (a tap on the minimap still opens the
    map).

  HP, the level badge and money show for 2.5 s when they change,
  then fade.
- **The line under the minimap** is the one chip: an activity or a
  happening takes it over with its countdown, and the objective comes
  back when it ends. A boss shows its own bar for its fight.
- **In a fight,** HP appears when the drifter is hurt or an enemy
  within 30 m targets them, and fades 4 s after the last enemy drops.
- **Buttons never move.** A fight shows at most 7 thumb buttons,
  counting the primary. Melee and guns share slots: drawing the
  revolvers changes the icons, never the places; aim and reload have
  fixed places of their own when they show; anything used less than
  once a minute goes behind the menu glyph. The landscape primary is
  about 18 % of the screen height; every other button is at least
  44 pt. Icons only, no padlocks.
- **One toast at a time.** One slot in the top band, one line, 2.5 s,
  queued; pickups merge into one line ("+3 pelts, $9") and the rest
  goes to the wire's Ledger tab.
- **Keep the middle clear.** Region and "Discovered" banners sit in
  the top band. The box from 30 to 70 % of the width and 22 to 75 %
  of the height holds only prompts, damage numbers, the crosshair and
  the waypoint. Damage numbers merge per target.
- **Desktop gets a full MMO frame:** a unit frame (portrait, HP,
  level, a thin XP bar), a target frame with the target's target, a
  buff and debuff row, the centred keyed bar with icons at least
  48 px at 1440x900, a menu bar with hotkeys, and the docked wire.
  The same rest and fight rules fade it out of combat.

*Check:*
- At 402x874 and 874x402, in town at rest, no more than 7 HUD
  elements: minimap, its line, stick, primary, jump, roll and the
  menu glyph (plus the wire icon).
- Step through idle, melee, draw, aimed fire, reload, holster, an
  activity and a boss; record every thumb button's centre at each:
  repeated actions keep the same centre, never more than 7 show,
  zero overlaps, zero padlocks.
- Raise loot, a discovery and a happening at once: one toast at a
  time, each 2.5 s.
- A capture mid-fight has nothing inside the middle box but the
  allowed four.
- Desktop at 1440x900 shows the unit and target frames in a fight,
  and only the bar and minimap at rest.

**Source.** The outside bar, since no room scores above 5 on U3:
Jake's own HUD rules (nothing permanent and busy, one chip under the
minimap, one toast slot for 2.5 s, HP only in combat, right-thumb
buttons that never move, the middle kept for the game) and the
rubric's action budget (seven buttons, an 18 % primary, 44 pt).
Closest today is Driftwood (engine), U3 5: "VITALS appears only in
combat, and explore, board and fight states change the verbs."
Desktop comes from Cratefall (U5 7): "unit frame, centred action bar
with key labels, a chat window with tabs, quest tracker, minimap with
clock, a menu bar with hotkeys and an XP bar". Compare
`showcase-zone-clean-room/docs/media/hud/exploring-p.jpg` (nearly
empty out of a fight) with Brasscap's own
`docs/media/hud/exploring-p.jpg` (HP, money, level badge, four menu
buttons and ten action buttons at rest on Main Street).

### Borrow 5: The front door (a live title and a loading screen worth watching)

**Lifts:** U1 2 → 7 (with fix-first item 1), U2 3 → 6.

**Build.** Make the first screen and the wait sell the Western before
the first step.
- **The title is live.** The stage road at sunset, the backlit
  BRASSCAP water tower above the depot, and the train crossing the
  canyon behind, moving, not a still. On it:
  - BRASSCAP MESA in the zone's serif;
  - on an empty save, one large "Ride in" button with a line under it
    naming the journey (from level 1 at the trailhead to the thing at
    the end of the line);
  - on a save, a Continue card with level, the current main step and
    time played, and a smaller New game under it;
  - Settings.

  A train whistle and the score's theme play under it.
- **A short ride in.** "Ride in" plays a 5 to 8 s crane shot from the
  water tower down to the drifter at the North Trailhead, with a Skip
  button, then hands over control.
- **A loading screen worth watching:**
  - **A picture.** A rendered sunset vista of the trestle, the train
    framed between the dark near wall and the far mesa, not a plain
    gradient; it reads on a portrait phone with the sound off.
  - **A toy.** A quick-draw game: "Draw!" flashes after a random 1 to
    4 s wait, the player taps, and the reaction time shows. The best
    is kept on the device; a tap before the flash is a foul.
  - **Tips.** 10 to 12 real play tips in frontier voice, one every
    6 s, under the bar.
  - **Named stages.** The four existing stages ("Raising the mesa",
    "Laying track", "Saddling up", "Ride out"), each a bar that moves
    with the real load.
  - **No waiting on the toy.** The screen hands over the moment the
    game is ready, even mid-tip or mid-draw; a failed load offers a
    retry that works.

*Check:*
- A fresh load on all three layouts ends on the title, and two
  captures 2 s apart differ (the scene is live).
- After a reload, Continue shows the right level, step and time.
- From "Ride in" to control takes 10 s or less, or 2 s with Skip.
- On a throttled cold start, the trestle, the train and the progress
  read without sound; the draw game answers a tap within 100 ms and
  keeps a best; at least 10 distinct tips appear; all four bars
  reach 100 %; the plain gradient card never shows.
- On a warm Continue, the hand-over comes within 0.5 s of the game
  being ready.

**Source.** Cratefall (U1 8, U2 8): "The live 3D town behind a bold
brass-orange CRATEFALL wordmark, one large START ('Level 1 in
Brasswick to the Crate Titan'), settings ... and a returning card
with level, quest and time played", and "A playable crate-stacking
toy, rotating lore tips and named stage bars". Driftwood (clean room,
U1 8) adds the short ride in: "one 'Wash ashore' button, then a
five-second sail-in with a Skip button." Media:
`showcase-zone-clean-room/docs/media/hud/title-p.jpg` and
`features/loading.jpg`. Avoids Cratefall's loading weakness, "a dark
panel stack, not a picture of the zone", by putting the vista behind
it.

## 3. Projected scores

After the thirteen fix-first items, the closing check and the five
borrows. FF is the fix-first list, CC the closing check, B1 to B5 the
borrows. Rows not listed stay as reviewed.

| Id  | Now | After | By       | Id  | Now | After | By       |
|-----|----:|------:|----------|-----|----:|------:|----------|
| G4  |   5 |     6 | FF9      | M11 |   5 |     7 | B3       |
| W9  |   6 |     7 | FF, B1   | M12 |   6 |     7 | FF       |
| W10 |   5 |     6 | FF4,7,8  | A7  |   4 |     6 | B1       |
| M1  |   4 |     6 | B1, B2   | U1  |   2 |     7 | FF1, B5  |
| M4  |   6 |     7 | FF6, B2  | U2  |   3 |     6 | B5       |
| M5  |   6 |     7 | B3       | U3  |   4 |     6 | B4       |
| M6  |   6 |     7 | FF5,6, CC| U5  |   6 |     7 | B4       |
| M7  |   4 |     6 | FF2-4    | U10 |   4 |     6 | B2       |
| M9  |   6 |     7 | FF10     | P4  |   5 |     6 | FF8,9    |
|     |     |       |          | P5  |   6 |     7 | FF1,7    |
|     |     |       |          | P7  |   6 |     7 | CC       |

| Cat | Now  | After | Why                                             |
|-----|-----:|------:|-------------------------------------------------|
| G   | 6.67 |  6.83 | Camera out of rock                              |
| W   | 6.92 |  7.08 | Safe edges and bands, an unbroken first quarter |
| M   | 5.92 |  6.83 | Fair fights, life, the wire, return, late sink  |
| A   | 6.12 |  6.38 | NPC routines                                    |
| U   | 5.40 |  6.70 | Title, loading, quiet HUD, chat (U4 still `?`)  |
| P   | 6.00 |  6.50 | Quit, edges, camera, a real run (P6 still `?`)  |
| All | 6.17 |  6.72 |                                                 |

Honest limits:
- **M7 stops at 6:** a cap on attackers makes fights fair, not
  varied.
- **A7 stops at 6:** routines without reactions to the player stay
  short of the bar.
- **U1 gains 5 and U2 gains 3** because each screen is built, not
  tuned: one is missing today, the other is a bare card.
- **W1 stays at 7:** the hunt still sends you back out for six of the
  same kill, with no horse until the third main step.
- **P7 reaches 7 only if** the closing whole-story run passes; the
  projection assumes every check passes.

## 4. Not this round

- **Slab faces and brick hands** in the talk close-up (A1, A6): carve
  features or pull the camera back; a round of its own.
- **Lariat onto the moving train** (W12): a set piece, not a fix.
- **A full day and night:** left out on purpose, since the Look is
  one long sunset; borrow 3 only lets it dip.
- **Signs and pacing on the first circuit:** named signposts at each
  fork from the sheriff's office to Pruitt's Fence and back past the
  depot, and a railed turnout at the Long Drop facing the trestle as
  the train passes (W9, W10, W12).
- **A happening seen from afar** (W11): a dust column, a flare or
  smoke that shows where it is before the card does.
- **Hinted secrets** (W8): a glint, a trail or a silhouette before a
  find, and a collection book.
- **Mine light and bloom** (G3, P2): the Sump, Underhalt and Crowe's
  cavern are murky; sunlit storefronts bloom to blocks of gold.
- **Off-road polish** (G2, P3): plain plank building backs, one dust
  colour and three scrub props on the open range, trails to optional
  caches.
- **The zone map flattens the three stacked worlds** (U7): it needs
  height layers.
- **No horse until the third main step** and an opening of six of the
  same kill, then six more (W1, W3, M8).
- **First person at melee range** fills the screen with a torso (M9),
  and the Queen fight spends frames on tunnel walls (W5).
- **A real iPhone** for frame rate and touch (P6, U4), and chunking
  the world geometry if it runs slow.
- **Audio** has never been heard end to end (M10).

## 5. Where the drafts differed

**Borrows.** Four were in both drafts: NPC life, the wire, the HUD and
the loading screen. The fifth differed.
- **Kept Opus's "Reasons to ride back"** (M11, M5) over Codex's "Sign
  and pace the first circuit" (W10, W9, M6). M (5.92) is weaker than
  W (6.92), M11 at 5 is untouched by any fix, and the review ranks
  "no day and night, one weather, a dry late sink" as a top gap.
  Codex's borrow mostly lifts rows the fix-first list already lifts
  (deaths, edges, bands), and the review never names its three
  signposts as a problem. Its timed-run check became the closing
  check's first quarter hour; its Long Drop approach went into fix
  item 7; its signs and trestle turnout are in "Not this round".
- **NPC life:** took Opus's amount (17 routines, 10 to 14 townsfolk,
  3 to 5 per outpost, 5 to 8 named drifters) over Codex's three depot
  jobs and two riders, because the source has 38 NPCs and simulated
  adventurers and M1 asks for other adventurers. Codex placed Kenji
  Sato at the town depot; he is the section boss at Brasscap Halt, so
  he works the halt's platform here. Opus's "depot agent" is not one
  of the 17, so that job went to a new depot hand. Kept Codex's
  interrupt-and-resume.
- **The wire:** kept Codex's two tabs (Wire, Ledger), its 30-entry
  history and its pace over Opus's four tabs, since the source's
  Group and Trade tabs promised actions the replies couldn't give.
  Kept Opus's six replies, three emotes, answering drifters and line
  pool. Gave it to Emmett Wicks, the room's own telegraph operator.
  Added the one-tap "1" or "All" sell from the source's shop, the
  other half of U10.
- **HUD:** joined. Opus's rest and fight sets and desktop frame (U5),
  Codex's chip that an activity takes over and its centre-by-centre
  measurement in both orientations.
- **Front door:** Codex put the title only in fix-first and borrowed
  the loading screen alone; Opus joined title dressing and loading.
  Kept Opus's shape, since both screens are U's lowest rows. Kept
  Opus's quick-draw toy over Codex's bell tap as nearer the source's
  playable toy, and Codex's trestle picture, hand-over on ready and
  working retry.

**Fix first.** None dropped; the review supports every item from
both. Joined: the title and dead Quit (both), attackers and bands
(Codex had one item, Opus three), the camera and Wen (Codex) with
all 17 close-ups (Opus), desktop aim and device hints.
- **Only in Opus:** Old Scratch as his own item, the blank tracker
  after a hand-in, region-named kill steps, the bounty board at
  level 1.
- **Only in Codex:** the snags (well, water tower legs, Telegraph Hill
  slope, porch, Lazy K cleft), the first gun equipped from the reward
  card, the Deacon check, Cancel returning to pause, the delayed
  blasts' lead-in, and the whole-story run (now the closing check).
- **Full bags:** took Opus's direction (the hand-in completes and the
  item waits) over Codex's (the hand-in waits until a slot is free),
  since the refusal is what the review faults. The item waits at the
  Telegraph Office, a real place, not Opus's invented mail counter.

**Projections.** Recomputed for this five: W1 stays 7 (Opus had 8),
W10 rises to 6 not 7 (Codex had 7 from its signs), M11 to 7 and M5 to
7 from borrow 3 (not in Codex), U5 to 7 from the desktop frame (not
in Codex), and P7 to 7 from the closing run (not in Opus).

```json
{"room": "Brasscap", "slug": "brasscap", "author": "merged",
 "review_sha": "6bb9a5f",
 "fix_first": ["No title screen; dead Save & Quit",
               "More than two attackers; no off-screen warning",
               "Elite Old Scratch on the first quest road",
               "Band leaks into lesson areas",
               "Failed happening leaves its pack",
               "Second main step stalls",
               "Unguarded lethal edges on quest routes",
               "Snagged approaches",
               "Camera in rock and walls; Wen's close-up",
               "Desktop aim is a hold; wrong-device hints",
               "Wrong travel arrival banner",
               "Boiler Bess and the Deacon",
               "Small opening-route breaks"],
 "borrows": [{"title": "Brasscap keeps its own hours",
              "criteria": ["M1", "A7", "W9"], "source": "Cratefall"},
             {"title": "The wire (chat as an icon and a badge)",
              "criteria": ["U10", "M4", "M1"], "source": "Cratefall"},
             {"title": "Reasons to ride back",
              "criteria": ["M11", "M5"],
              "source": "Cratefall, Signal Dunes"},
             {"title": "A quiet HUD that grows in a fight",
              "criteria": ["U3", "U5"],
              "source": "outside (Jake's HUD rules), Cratefall"},
             {"title": "The front door",
              "criteria": ["U1", "U2"],
              "source": "Cratefall, Driftwood (clean room)"}],
 "projected": {"G": 6.83, "W": 7.08, "M": 6.83, "A": 6.38, "U": 6.7,
               "P": 6.5}}
```
