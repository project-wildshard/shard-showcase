# Brasscap Mesa, round-1 brief (opus draft)

> Written by: Claude (opus), from the merged review, the catalogue and
> the room's own docs and media.

| Field   | Value                                             |
|---------|---------------------------------------------------|
| Room    | Brasscap Mesa (`brasscap`)                        |
| Review  | `cleanroom-brasscap/REVIEW.md`, SHA `6bb9a5f`     |
| Overall | 6.17 (2 `?`: U4, P6)                              |
| G W M   | 6.67, 6.92, 5.92                                  |
| A U P   | 6.12, 5.40 (1 `?`), 6.00 (1 `?`)                  |
| Weakest | U 5.40, M 5.92, P 6.00, A 6.12                    |
| Author  | opus                                              |
| Date    | 2026-12-01                                        |

The rows under 5 are where this brief spends: U1 2, U2 3, M1 4, M7 4,
A7 4, U3 4, U10 4, then the 5s (G4, W10, M11, P4). The world is close
to the bar (W 6.92, with W2, W7 and W12 at 8). What holds it back is a
punishing first quarter hour, a town that does not move, no chat, a busy
HUD and no front door. The fix-first list takes the punishment out. The
borrows make it feel like an MMO.

## 1. Fix first

These are breaks and unfair rules a player meets before any new work.
Every one comes with a check that shows it is fixed.

**1. The Quit confirm is dead.** In the pause menu, "Save & Quit to
Title" opens a confirm whose Quit button is invisible and does nothing
when pressed. The player meets it on desktop and phone portrait.
*Fixed when:* on portrait, landscape and desktop, the Quit button is
visible at full opacity, takes a tap or a click, saves, and lands on the
title screen (item 2). Continue from there restores the same level,
quest step and position within 5 m.

**2. There is no title screen.** The game boots from the loading card
straight into play, with no Continue, New game or Settings, and nowhere
to quit to. *Fixed when:* a fresh load ends on a title screen with
Continue (only when a save exists), New game (it asks to confirm when a
save would be lost) and Settings, on all three layouts, and Save & Quit
returns there. Item 5 of the borrows dresses this screen. This item only
makes it exist and work.

**3. Fights pull three to nine attackers at once.** Old Scratch's pack
puts five on a level 1 drifter, Telegraph Hill puts five rustlers on a
level 2 one, and the Lazy K, the Narrows and Voss's ten Tinplates do
worse. Players die four times in their first 13 minutes. The fix:
- **At most two enemies attack the drifter at once.** A melee swing and
  a ranged shot each count as one attack. The rest hold at 10 to 15 m:
  they circle, reload, take cover and shout. One steps in when a slot
  frees. Escorts and boss crews follow the same rule: they come in
  turns, never all at once.
- **A camp wakes two or three at a time,** not the whole camp.
- **Warn before an off-screen hit.** An enemy winding up off screen
  shows an arrow at the screen edge at least 0.6 s before its hit
  lands. The hurt marks that show after the hit stay as they are.

*Fixed when:* a bot stands in the middle of the Telegraph Hill rustlers,
the Lazy K camp and the Narrows for 60 s each and logs the number of
enemies in an attack every 100 ms. The maximum is 2 every time. Edge
arrows show at least 0.6 s before every off-screen hit. A by-hand run
from a fresh save on the main quest route, 15 minutes on phone portrait,
has at most one death.

**4. An elite waits on the first quest road.** Old Scratch, the level 5
elite, and his pack sit about 100 m from the first coyote hunt, so a
level 1 drifter fights him by accident. *Fixed when:* he sits at least
150 m from any level 1 to 3 quest step, off the stage road. You reach
his den on purpose, past a sign you can read from 40 m (his wanted
poster nailed to a post, bones, a warning painted on a board). Walking
the whole first quest, coyotes to hand-in, never puts him on screen.

**5. Bands leak into the lesson areas.** Level 7 to 9 Tin Hand Riflemen
stand 60 m from Pruitt's homestead, a level 1 to 3 place, and killed a
level 3 drifter there. The hardest rares also land in lesson areas.
*Fixed when:* every enemy and rare stands in a region whose band
contains its level (one level either side is fine). No enemy two bands
above a region stands within 120 m of that region's quest steps,
hitching posts or activity starts. An enemy that chases past its
region's border by 30 m turns back. A walk of every spawn that lists its
level against the band of the ground under it shows no breaks.

**6. A failed happening leaves its pack behind.** When Wanted Man
failed, the Diamondback King's pack stayed with no card, kept
attacking, and blocked the gun drill at Pruitt's Fence. *Fixed when:*
on a fail, the card says so in one line and the event's enemies ride
off, burrow or scatter within 10 s. They don't attack unless attacked.
Happenings never start within 80 m of an active main quest step or an
activity start. Force a Wanted Man fail at the homestead: after 15 s
there is no event enemy within 40 m, and the fence drill starts.

**7. Edges kill on the first quest routes.** Walking north out of town
drops into Stagecoach Draw and the Sorrow ("A long way down"). Backing
up on Telegraph Hill drops off its edge ("Hard landing"). The ground
below the Long Drop looks walkable, then slopes into a fatal fall. The
Mission forecourt has an open edge 5 m north of the Deacon's door. The
same applies wherever a path runs beside a deadly drop.
*Fixed when:* each of those edges has a rail, a fence, a raised lip or a
ledge that catches you, in the room's own wood and brass (as at
Perdition's lip). The zone map marks the safe way down to the Long Drop.
A bot that walks, rolls and backs along each of those four edges for
30 s never takes a fatal fall.

**8. The camera goes into rock and walls.** Walking into the Telegraph
Hill slope fills the whole screen with flat orange. Backing toward a
building makes the drifter half see-through. At Brasscap Halt two of
eight bearings are wall. By Pruitt's the boom pushes into the drifter's
hat. *Fixed when:* the boom pulls in, and rises over the shoulder,
before any surface comes between it and the drifter. The drifter is
never see- through or cut, and no frame is more than half one flat
surface. In an eight-bearing orbit at Brasscap Halt, on the Telegraph
Hill slope, behind Pruitt's and at the mouth of Stagecoach Draw, 0 of 32
frames break that rule. Walking up the Telegraph Hill slope keeps the
drifter's boots in frame.

**9. Desktop aim is a hold.** Aiming takes holding the right mouse
button, and the hint says "hold". *Fixed when:* a right click raises the
guns and stays aimed. A second right click, holstering or a melee
attack lowers them. "Hold to aim" is a setting, off by default. The
hint's words match whichever mode is set.

**10. Travel sometimes names the wrong region.** Arriving at Underhalt
by hitching post once showed "The Stage Road, Lv 1-3". *Fixed when:*
travelling three times to every hitching post shows the arrival
region's name and band every time.

**11. Boiler Bess cannot be beaten cleanly.** A gun bot dropped beside
her dies in 20 s with her crew still shooting. A melee bot dies after 7
of her 13 crew. *Fixed when:* her crew obeys item 3, and a real-play bot
at level 11 in band gear wins 2 of 3 tries in under 4 minutes. It
shoots, rolls and drinks, with no damage cheats. One by-hand win is
recorded too.

**12. Small breaks on the opening route.** Each has its own check:
- **Full saddlebags refuse a quest hand-in.** The hand-in completes and
  the item waits at the depot's mail counter, with a one-line toast
  that says so.
- **The shooting gallery counted a zero as a first record,** and paid
  more than the sheriff's first job. A score of zero sets no record and
  pays nothing. No first-run payout tops the first main quest's.
- **Wen in her cage gets no talk close-up.** All 17 named NPCs get the
  close-up from normal talk range.
- **The tracker goes blank after a hand-in.** It names the next step,
  or "See <giver>" with a waypoint, within 1 s of the reward card
  closing.
- **Kill steps tied to a region don't name it.** The step says the
  place: "Run the rustlers off Telegraph Hill 0/6".
- **Hints use the wrong device's words.** After an input switch, the
  portrait HUD never shows desktop wording.
- **The bounty board looks open with nothing to offer at level 1.** It
  shows one level 1 poster, or a card saying what level opens the board.

## 2. Five borrows, ranked

### Borrow 1: Brasscap keeps its own hours

**Lifts:** M1 4 → 5, A7 4 → 6, W9 6 → 7 (with the fix-first list).

**Build.** Make the town and its outposts look busy whether or not the
drifter is watching.
- **Every named NPC gets a day of work.** Each of the 17 has an idle
  loop, a talk loop and a routine of two to four stops that loops every
  three to six minutes. The sheriff walks Main Street and stops at the
  bounty board. The gunsmith test-fires out back. The depot agent meets
  the platform when the Long Drop car comes up. The Doc sits on his
  porch. Hester feeds the stock.
- **Quest givers stay easy to find.** A giver never goes more than 25 m
  from their map pin, and the pin follows them. Talk works at any stop.
- **Ordinary townsfolk fill the street.** Add 10 to 14 people with no
  quests to Main Street and the depot: porters with crates, a
  water-carrier to the well, a drunk thrown out of the saloon, kids
  under the water tower, a rider leading a horse to the livery. Add 3 to
  5 more at each outpost: hands at Pruitt's, rail workers at Brasscap
  Halt, miners with lamps in Underhalt.
- **Other drifters work the zone.** Add 5 to 8 named drifters, each with
  a level and a title on the nameplate. They ride the stage road, work
  camps in their own band, rest at the saloon and the hitching posts,
  and gather when a happening fires. They never touch the player's
  kills or loot, and never join the party. One within 6 m tips their
  hat.
- **The town reacts to the world together.** The train whistle turns
  heads. A raid sends townsfolk indoors and bangs the shutters. A dust
  storm sends them under the awnings with kerchiefs up.

*Check:* a fixed 60 s shot of Main Street from the hitching post shows
at least 6 figures walking with purpose. Each named NPC is seen at 2 or
more stops over 10 minutes, and can be talked to within 25 m of their
pin at any time. A fresh 15-minute run on the main route passes at
least 3 named drifters. 10 s into a raid, no townsfolk are left in the
street.

**Source.** Cratefall (M1 8, and the best A7 at 6). It has 38 town and
outpost NPCs, porters on routes, and named simulated adventurers with
levels and titles who gather at the supply drop. The catalogue's outside
bar for A7 is a WoW or GW2 hub: NPCs on routines (open the shop, walk to
the well), an idle and a talk loop each, and townsfolk who are not quest
givers. Media: `showcase-zone-clean-room/docs/media/clips/town-life.mp4`
(9 s, "townsfolk walking their routes") and `features/adventurers.jpg`.
Avoid its weakness: "Lines and poses repeat within one session."

### Borrow 2: The wire (chat as an icon and a badge)

**Lifts:** U10 4 → 6, M4 6 → 7, M1 5 → 6.

**Build.** The Telegraph Office runs a wire across the zone, and the
drifter can read it. This is the zone's chat.
- **One icon, one badge.** On every layout the wire is a single
  telegraph-key icon. Its badge counts only lines meant for the drifter:
  a reply to them, a drifter asking for help at a happening, a letter
  waiting at the depot. Opening the wire clears it. No chat line is ever
  printed on the HUD.
- **Four tabs:** Wire (the zone), Trade, Posse, and Log. The Log keeps
  quests, loot, money in and out, and deaths, so loot lines leave the
  toast slot.
- **Talk at a pace you can read.** The wire carries one to three lines a
  minute on average. They come from the drifters and named NPCs of
  borrow 1, react to real things within 10 s, and stay in frontier
  voice: a happening starting ("Stage is stuck on the telegraph road,
  anybody close?"), a boss falling, the storm coming up the canyon, the
  drifter's level-up (two or three congratulations). At least 60 lines,
  and none repeats within 30 minutes.
- **Answer without typing.** The drifter can't type. Six quick replies
  ("Howdy", "On my way", "Obliged", "Need a hand?", "Nice shooting",
  "So long") and three emotes (tip the hat, wave, spin the revolver)
  post from the panel. A drifter within 40 m answers within 10 s.
- **Desktop docks it.** Desktop gets a wire window in the lower left,
  with the same tabs, that folds down to the icon.

*Check:* the icon is present on all three layouts, with no chat text on
the HUD. Over 10 minutes the Wire tab averages 3 or fewer lines a
minute, and the badge stays at 0 unless a line names the drifter.
Posting "Howdy" near a drifter gets a reply within 10 s. A level-up
draws at least one congratulation within 10 s.

**Source.** Cratefall (U10 7, M4 7). Chat is an icon with a badge that
opens to tabs and one-tap replies and emotes, and the zone's adventurers
answer. Media:
`showcase-zone-clean-room/docs/media/features/zone-chat.jpg` ("tabs
(all, zone, trade, group, system) ... quick replies and emotes ('o/',
Thanks!, On my way, Nice one)"). Avoid its weaknesses: about seven lines
a minute, "a badge at 9+ all the time", and chat lines previewed on the
HUD.

### Borrow 3: Reasons to ride back (blue hour, daily posters, a late sink)

**Lifts:** M11 5 → 7, M5 6 → 7.

**Build.** The sun never sets on Brasscap, but the sunset breathes, and
the sheriff's board changes every day.
- **Blue hour.** About every 24 minutes of play, the sun sinks under the
  far rim for 4 to 6 minutes. The sky goes violet, the lamps and windows
  light, and stars come out over the canyon. Then the sun climbs back to
  its low gold. There is never full night and never noon. A new save
  always starts in gold, and the golden places are framed in gold.
- **Blue-hour riders.** Three outlaw variants and one elite ride only in
  blue hour. Their lanterns can be seen 200 m away, and each drops a
  blue-hour trophy.
- **A second weather.** A dry thunderhead crosses the High Rim about
  once an hour for 2 to 3 minutes: forked lightning on the far mesas,
  thunder down the canyon, no rain.
- **Daily posters.** Each real day, at local midnight, the sheriff posts
  3 fresh posters: two in the drifter's band, and one with a rule
  ("bring him in roped, not shot", "no tonics"). A weekly line of 7
  railroad posters runs beside them, with progress shown on the board.
- **After hours at level 20.** Each of the three mini dungeons and the
  train fight can be run again under one of four daily rules, against
  bronze, silver and gold times, with the best kept.
- **Something to spend late money on:**
  - at least 8 items for levels 18 to 20 across the town's shops;
  - a three-rank tuning per gun at the gunsmith, each rank costing twice
    the last, the top rank about two sessions of level 20 bounty pay;
  - 4 to 6 cosmetics that show on the drifter: a hat band, a duster dye,
    a tooled saddle, a title.

*Check:* left standing for 30 minutes, the game shows one full blue hour
with lamps lit and at least one blue-hour rider in view. The board's
three posters change after the local date changes, and one carries a
rule. At level 20, a dungeon door offers today's rule and shows three
medal times. The gunsmith lists three tuning ranks with doubling prices,
and a bought cosmetic shows on the drifter.

**Source.** Cratefall (M11 8): "A fast day cycle into a starry night,
rain and storms, night-only elites and variants, a recurring supply drop
with variants, a daily board ... and after hours (backhaul orders,
Overtime under a daily rule with medals, the Long Shift)." Media:
`showcase-zone-clean-room/docs/media/clips/night-shift.mp4` ("Some
robots only come out at night") and
`features/after-hours-overtime.jpg` ("one of four rules a day, medals
against par"). The late sink's shape comes from Signal Dunes (M5 7):
"tiered weapons from 60 to 3375 marks gated by level ... with finite
stock", and Cratefall's tinker tunings. Brasscap's own Look asks for one
long sunset, so this keeps the sun low and adds a dip, not a day.

### Borrow 4: A quiet HUD that grows in a fight

**Lifts:** U3 4 → 6, U5 6 → 7.

**Build.** Show only what the moment needs. Exploring, fighting, aiming,
riding and talking each get their own set.
- **At rest** (full HP, no enemy within 30 m), show only:
  - the minimap with its region line, and one tracker line under it;
  - on touch, the stick, the primary, jump and roll;
  - one menu glyph, behind which the journal, bags, rider sheet and
    pause live (a tap on the minimap still opens the map).

  HP and its number, the level badge and money show on a change for
  2.5 s, then fade.
- **In a fight,** HP appears when the drifter is hurt or an enemy within
  30 m targets them, and fades 4 s after the last enemy drops. The
  tracker leaves the middle-right while fighting.
- **Buttons never move.** A fight shows at most 7 thumb buttons,
  counting the primary. Melee and guns share the same slots: drawing
  the revolvers changes the icons in the slots, never their places, and
  reload takes an existing slot. The landscape primary is about 18 % of
  the screen height (now about 23 %). Every other button is at least 44
  pt.
- **One toast at a time.** Toasts use one slot in the top band, 2.5 s
  each, queued. Loot merges into one line ("+3 pelts, $9") and the rest
  goes to the Log tab of borrow 2.
- **Keep the middle clear.** Region and "Discovered" banners sit in the
  top band. The happening timer becomes the chip under the minimap. The
  box from 30 to 70 % of the width and 22 to 75 % of the height holds
  only prompts, damage numbers, the crosshair and the waypoint. Damage
  numbers merge per target instead of piling into a cloud.
- **Desktop gets a full MMO frame.** It has:
  - a unit frame (portrait, HP, level, a thin XP bar);
  - a target frame with the target's target;
  - a buff and debuff row;
  - the centred keyed bar, with icons at least 48 px at 1440x900;
  - a menu bar with hotkeys, and the docked wire.

  The same rest and fight rules fade it out of combat.

*Check:*
- In town at rest on phone portrait, there are no more than 6 HUD
  elements: minimap, tracker line, stick, primary, jump and roll, plus
  the menu glyph.
- With the revolvers drawn in a fight, there are no more than 7 thumb
  buttons, and the slot rectangles match the melee stance to the pixel.
- Five events raised at once show one toast at a time.
- A capture mid-fight has nothing inside the middle box but the allowed
  four.
- Desktop at 1440x900 shows the unit and target frames in a fight, and
  only the bar and minimap at rest.

**Source.** The outside bar, since no room scores above 5 on U3: Jake's
own HUD rules. That means nothing permanent and busy, one chip under the
minimap, one toast slot for 2.5 s, HP only in combat, right-thumb
buttons that never move, and the middle kept for the game. Closest today
is Driftwood (engine), U3 5: "VITALS appears only in combat, and
explore, board and fight states change the verbs." Desktop comes from
Cratefall (U5 7): "unit frame, centred action bar with key labels, a
chat window with tabs, quest tracker, minimap with clock, a menu bar
with hotkeys and an XP bar". Media:
`showcase-zone-clean-room/docs/media/hud/exploring-p.jpg` ("Out of a
fight the HUD is nearly empty") against Brasscap's own
`docs/media/hud/exploring-p.jpg`. That one shows HP, money, the level
badge, four menu buttons and eleven thumb buttons at rest in town.

### Borrow 5: The front door (a live title and a loading screen worth watching)

**Lifts:** U1 5 → 7 (after fix-first item 2), U2 3 → 6.

**Build.** Make the first screen and the wait sell the Western before
the first step.
- **The title is the first frame, live.** It shows the stage road at
  sunset with the backlit water tower and the train crossing the canyon
  behind, moving, not a still. On it:
  - BRASSCAP MESA in the zone's serif;
  - one large "Ride in" button, with a line under it naming the journey
    (from level 1 at the trailhead to the thing at the end of the line);
  - on a save, a Continue card with level, the current main step and
    time played;
  - Settings.

  A train whistle and the score's theme play under it.
- **A short ride in.** New game plays a 5 to 8 s crane shot from the
  water tower down to the drifter at the North Trailhead, with a Skip
  button, then hands over control.
- **A loading screen worth watching:**
  - **A toy to play.** A quick-draw game: "Draw!" flashes after a random
    1 to 4 s wait, the player taps, and the reaction time shows. The
    best is kept on the device, and a tap before the flash counts as a
    foul.
  - **Tips.** 10 to 12 real play tips in frontier voice, one every 6 s.
  - **Named stages.** Four bars that move with the real load (the
    existing "Raising the mesa", "Laying track", "Saddling up", "Ride
    out").
  - **A picture behind it all.** A rendered vista of the mesa at sunset,
    not a plain gradient.

*Check:*
- A fresh load on all three layouts ends on the title, and two captures
  2 s apart differ (the scene is live).
- After a reload, Continue shows the right level, step and time.
- From "Ride in" to control takes 10 s or less, or 2 s with Skip.
- The draw game answers a tap within 100 ms, and keeps a best.
- At least 10 distinct tips appear, all four bars reach 100 %, and the
  plain gradient card never shows.

**Source.** Cratefall (U1 8, U2 8): "The live 3D town behind a bold
brass-orange CRATEFALL wordmark, one large START ('Level 1 in Brasswick
to the Crate Titan'), settings ... and a returning card with level,
quest and time played", and "A playable crate-stacking toy, rotating
lore tips and named stage bars". Driftwood (clean room, U1 8) adds the
short ride in: "one 'Wash ashore' button, then a five-second sail-in
with a Skip button." Media:
`showcase-zone-clean-room/docs/media/hud/title-p.jpg` and
`features/loading.jpg`. Avoid Cratefall's loading weakness, "a dark
panel stack, not a picture of the zone", by putting the vista behind it.

## 3. Projected scores

These scores assume the twelve fix-first items and the five borrows are
done. FF means the fix-first list, and B1 to B5 are the borrows. Rows
not listed stay as reviewed.

| Id  | Now | After | By     | Id  | Now | After | By     |
|-----|----:|------:|--------|-----|----:|------:|--------|
| G4  |   5 |     6 | FF8    | M11 |   5 |     7 | B3     |
| W1  |   7 |     8 | FF3-5  | M12 |   6 |     7 | FF, B1 |
| W9  |   6 |     7 | FF, B1 | A7  |   4 |     6 | B1     |
| W10 |   5 |     6 | FF4-7  | U1  |   2 |     7 | FF2,B5 |
| M1  |   4 |     6 | B1, B2 | U2  |   3 |     6 | B5     |
| M4  |   6 |     7 | B2     | U3  |   4 |     6 | B4     |
| M5  |   6 |     7 | B3     | U5  |   6 |     7 | B4     |
| M6  |   6 |     7 | FF3, B3| U10 |   4 |     6 | B2     |
| M7  |   4 |     6 | FF3    | P4  |   5 |     6 | FF7-8  |
| M9  |   6 |     7 | FF9    | P5  |   6 |     7 | FF1,6  |

| Cat | Now  | After | Why                                             |
|-----|-----:|------:|-------------------------------------------------|
| G   | 6.67 |  6.83 | Camera out of rock                              |
| W   | 6.92 |  7.17 | Fair opening, edges, bands, flow                |
| M   | 5.92 |  6.83 | Fair fights, life, chat, return, sink, aim      |
| A   | 6.12 |  6.38 | NPC routines                                    |
| U   | 5.40 |  6.70 | Title, loading, quiet HUD, chat (U4 still `?`)  |
| P   | 6.00 |  6.33 | Quit, edges, camera (P6 still `?`)              |
| All | 6.17 |  6.71 |                                                 |

Some of these are honest limits, not gains:
- **M7 stops at 6,** because a cap on attackers makes fights fair, not
  varied.
- **A7 stops at 6,** because routines without real reactions stay
  short of the bar.
- **U2 gains 3,** because it replaces a bare card with the whole shape
  of a loading screen worth watching.
- **P7 stays at 6** until someone sees a fresh, unboosted run from
  level 1 to the Silver Queen.

## 4. Not this round

- **Slab faces and brick hands in the talk close-up (A1, A6):** carve
  features or pull the camera back. Worth a round of its own.
- **Lariat onto the moving train (W12):** a pillar that was never built.
  It is a set piece, not a fix.
- **A full day and night:** left out on purpose, because the zone's Look
  is one long sunset. Borrow 3 only lets it dip.
- **Hinted secrets (W8 6):** clues in the world before a find (a glint,
  a trail, a silhouette), and a collection book.
- **Mine light (G3, P2):** the Sump, Underhalt and Crowe's cavern are
  murky. Sunlit storefronts bloom to blocks of gold.
- **Off-road polish (G2, P3):** plain plank building backs, open range
  of one dust colour and three scrub props.
- **The zone map flattens the three stacked worlds (U7):** it needs
  height filters or layers.
- **No horse until the third main step (M8, W1),** and slopes that slow
  the drifter to a crawl (4 m in 9 s).
- **An opening of six of the same kill, then six more (W3).**
- **First person at melee range fills the screen with a torso (M9).**
- **The Deacon kills a player who stands still in about 14 s.** Worth a
  real-thumb check before retuning.
- **A real iPhone for frame rate and touch (P6, U4),** and chunking the
  world geometry if it runs slow.
- **Audio has never been heard end to end (M10).**
- **A fresh level 1 to Silver Queen run with no teleports or cheat kills
  (P7).**

```json
{"room": "Brasscap", "slug": "brasscap", "author": "opus",
 "review_sha": "6bb9a5f",
 "fix_first": ["Dead Quit confirm", "No title screen",
               "More than two attackers; no off-screen warning",
               "Elite Old Scratch on the first quest road",
               "Band leaks into lesson areas",
               "Failed happening leaves its pack",
               "Unguarded lethal edges on quest routes",
               "Camera inside rock and walls",
               "Desktop aim is a hold, not a toggle",
               "Wrong travel arrival banner",
               "Boiler Bess has no clean fight",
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
 "projected": {"G": 6.83, "W": 7.17, "M": 6.83, "A": 6.38, "U": 6.7,
               "P": 6.33}}
```
