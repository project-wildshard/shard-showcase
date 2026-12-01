# Round-1 brief: Mossgate

> Written by: Claude (Opus 5.5, merger). Drafts by Claude (Opus 5.5)
> and Codex (GPT 6.2 sol), each blind.

- **Room:** Mossgate Hollow (`mossgate`), repo
  `~/projects/game-demos/mossgate-clean-room`
- **Review:** `ZR/cleanroom-mossgate/REVIEW.md`, at room SHA
  `3fa7f64919a847b1077499d4aa4972a02abca252`
- **Overall:** 5.76 (two `?`: U4, P6)
- **Categories:** G 5.67, W 6.17, M 6.33, A 6.12, U 5.10, P 5.17
- **Weakest:** U (5.10), P (5.17), G (5.67); every category is under
  7. Lowest rows: U2 0, W10 4, M1 4, U3 4, U10 4.
- **Author:** merged (from `opus.md` and `codex.md`)
- **Date:** 2026-12-01

The heart is there: the lamplighter pillar, the meadow's toys, the
second land below, the parchment windows. What holds the zone back is
where the player loses the next decision (waypoints, the Millrace
exit, the camera, dead hub services, the finale's order), a world with
no one else in it, a busy HUD, and thin ground between the landmarks.
Fix the broken first, then spend the five borrows on the roads and
ground, the fight camera, other folk, the HUD and the finale.

## Fix first

Everything broken, before any new work. Words only; each item stands
alone.

**F1. A loading screen, and no upside-down first frame.** A cold start
shows a blank page, a flat sky, then a frame of the terrain and the
pond seen from below, then the title: no art, no words, no progress.
Build a loading screen in the storybook look on the very first painted
frame: a painted Hollow at first light (the pond and its lanterns);
progress drawn as the lamplighter's flame creeping along a wick, with
three or four named stages in the zone's voice that each report a real
step ("Waking the hills", "Calling the folk home", "Finding your
place", "Lighting the braziers"); one line of lamplighter lore or a
tip, changing every 5 s; and a small thing to do while waiting (tap
the lanterns on a string and each one catches). Reveal the title only
after its dawn camera has drawn a correctly framed frame. Don't stretch
the load to show the screen off. Check: record three cold starts (one
throttled to a slow phone) and a warm Continue at phone portrait size,
a frame every 50 ms from first paint to the title; every frame is
loading art or a correctly framed scene, none has the camera under the
ground or the water, and on the throttled start every stage name shows
in order and at least two lines rotate.

**F2. Waypoints point at the next reachable objective.** First Light's
marker can lead to the pond brazier before Wren, and into the yard
wall rather than through the gate; an area goal points at the middle
of the pond, not the brazier. The Meadow Wakes' waypoint and map pin
send a level-1 hero to the South Gate, about 200 m off in the level
16-18 Barrow Downs, instead of the four meadow braziers. Point every
goal at the nearest reachable unfinished objective by walking
distance, never at a gate or region beyond the quest's band; the
tracker names the target and the count left; at a blocked sightline
the marker points through the next gate or path junction; after the
last objective it leads back to the giver. Map pin, minimap and
tracker name the same place at every step. Check: on a fresh save the
marker leads to Wren, then to each of the three yard braziers through
the gate. Just after First Light the waypoint, minimap and map all
point at a meadow brazier within 150 m; following it from each of the
four in turn, and again after a reload, never shows a region banner
above levels 1-3, and after the fourth it leads to Granny Teasel.

**F3. The ford and the Millrace finish out of Old Gulper's reach.** The
chapter-two Ford Brazier, a level-1 objective, sits on a ledge under a
cliff inside the reach of Old Gulper, a level-10 elite, who kills a
level-1 hero on the approach. The barrel's gold finish drops a level-3
hero into his attack radius, the medal card and Gulper's name and bar
draw on top of each other, and the ravine has no visible way back up.
Move the Ford Brazier onto the walkable meadow bank with a ramp from
the road. Give Gulper a marked den in a side pool, reached by a signed
spur off the road, his red level showing from 40 m. Give the barrel a
flat landing shelf on the safe side of the pool, keeping the medal
timing line before the dismount, and a path, steps or rope lift, seen
from the pool, up to the mill road. Show the medal card on its own.
Check: at level 1 light the Ford Brazier and walk back; at level 3
finish the Millrace at gold pace (about 22 s) and once slower. In all
three runs the hero stays at least 10 m outside Gulper's aggro and
pursuit range, no foe above level 5 turns on the hero, the walk back
to the mill road takes under 20 s, and no two HUD panels overlap. At
level 10, walk the signed spur: Gulper can still be fought.

**F4. The bounty board opens.** The board by the Hollow gate is
discovered and named, but gives no prompt, and no talk or menu opens
the bounties, so ready rewards can never be claimed. Check: walk up
and a "Read the bounties" prompt shows within 3 m; the bounty window
opens; accept a posted hunt, see its progress, and claim it at the
board; an already-earned elite reward pays its acorns and its trophy
hangs on the inn wall; each is credited exactly once across closing,
reopening and reloading.

**F5. Bryony's stable works.** "Visit the stable" just re-enters her
greeting. Check: choosing it opens the stable within 2 s, with the
loaner boar, the sty for a boar you have won and the way to the first
pennant; take a loaner, mount, pass the first pennant, return it and
take it out again; reload mid-loan and the stable offers the right
next action.

**F6. Burdock's root lift works.** "Ride the root lift" in the Lantern
Market does nothing. Check: it carries the hero between the Lantern
Market and the Hollow in a short ride, both ways and again after a
reload, and sets them down on solid ground facing the way out at each
end; when the lift is locked, the offer says why.

**F7. Lamp Oil relights the flame.** The item says it relights your
flame anywhere; it is used up and does nothing. Check: let the staff's
flame go out in Dewfall Meadow away from any brazier, use one Lamp Oil,
and the flame, a full flame timer and the flame HUD come back together,
then count down; repeat with a ranged weapon drawn; a use that can't
restore a flame leaves the bottle in the pack.

**F8. The ending waits for Old Hush.** "Morning, all the way down"
fires when the Cold Hearth is lit, with Old Hush still at most of his
health. Lighting the hearth may advance the fight, but the ending beat
fires only once the hearth is lit and Old Hush is down. Check: light
it at high boss health and no ending shows; die and retry; win, and
the ending plays exactly once; reload, and it doesn't play again.

**F9. Desktop right-click is aim.** On desktop right-click is the heavy
attack and its held charge. With a bow or sling drawn, one right-click
enters first-person aim and stays there with no button held, and a
second returns to third person; a setting offers hold instead. The
heavy attack, tap and held charge, moves to its own key shown on the
action bar; melee stays in third person. Check: with mouse and
keyboard, the longbow and the sling each toggle aim; the heavy attack
works from its new key; the prompts, key badges and Controls screen
match the actions that fire.

**F10. The camera and the hero keep out of solid things.** The camera
passes into the yard wall, the inn roof, the cottages, tree trunks and
the rock face by the ford (and sits against it after a Ford respawn),
losing the hero or the view; the hero stands inside Wren in talk. Pull
the camera in before it passes into a wall, roof, trunk or rock and
ease it back out in the clear; stop the hero at least 1.2 m from
whoever they talk to. Check: walk the yard's west wall, the gate, an
inn corner, the cottages, the drover's east approach and a thicket
trunk, and respawn at the ford, in portrait, landscape and desktop,
capturing every 0.25 s: no frame has the view inside a mesh and the
hero is never hidden for more than 0.3 s; talk to Wren from both sides
and the two never overlap.

**F11. No overlapping HUD, one toast at a time, a minimap over the
downs, a hint that retires.** In portrait the archery clock crosses
the quest tracker, the toast stack runs into the tracker, and the
Millrace result overlaps the elite's stat group; in landscape the extra
flame button covers the tracker; snuffer toasts stack three deep, two
of them identical; the minimap greys out over the Barrow Downs; the
desktop log keeps "Find Wren Tallow by the hearth. WASD walk..." into
chapter five. Let a course clock take the objective slot until the
attempt ends; give the flame button a fixed slot of its own; show one
toast at a time, 2.5 s each, queued, with identical lines merged into
one with a count ("Snuffers at the Gate Brazier ×3"); draw terrain,
the hero and nearby pins on the minimap over the downs; retire the
opening hint once Wren is met. Check: one archery attempt, one flame
use, one Millrace finish and one snuffer raid in portrait, landscape
and desktop: measured panel rectangles overlap nowhere, no frame shows
two toasts, and the tracker returns when play resumes; in the downs the
minimap shows terrain, position and pins; after meeting Wren the
opening hint shows nowhere.

## Five borrows

### 1. Roads that lead, and ground that says where you are

Lifts W10 4 → 6 (with F3), W9 6 → 7 (with F2, F3), G2 5 → 6,
G5 6 → 7, P1 5 → 6, P3 5 → 6.

**Build:** The sites are dressed; the walk between them is bare green
slope, plain tan block walls and banded slab cliffs, and a straight
line snags.

- **The first road walks clean:** one continuous waymarked walk from
  the Pondside Brazier through the yard's gate to the Stile, the Mill
  Pond, the ford and the Archery Green, with a direction cue at each
  fork and the next landmark in sight (a coppiced willow by the mill
  road, the Green's pennants above its bank). Move the drover's kit out
  of the east approach; cut a ramp or steps into the Archery Green's
  bank; replace the Long Stair's 51° top pitch with two switchback
  flights of dressed steps and a waymarked landing, no steeper than 30°
  on the main line. Leave 2 m clear on foot routes and 3 m where a
  rider goes.
- **Edges that hold:** a drystone wall, hedge or split-wood rail beside
  every abrupt drop on a road, with visible openings at the places
  meant for going down; every course finish has a way back to its
  start that you can see from within 30 m of the finish.
- **A landmark always in view:** from any point on a waymarked road,
  one of the beacon towers, the quarry giant, the mill wheel or the
  Hollow's smoke is in sight.
- **Made things along the way:** drystone walls with mossy tops and
  through-stones in place of the plain block walls, the yard's
  included; along the roads, stiles and field gates, waymark stones
  carved with a flame that glow once their region wakes, hay ricks,
  sheepfolds, log benches, wayside shrines with small offerings,
  hedgerows, peat stacks in the bog and rope-and-post rails on the
  quarry rim. Finish each round the back and down to its footing.
- **Each region its own ground:** meadow a warm gold-green with daisies
  and buttercups; thicket deep moss, ferns, leaf litter and low roots;
  bog ochre sedge, reeds, cotton grass and black pools; quarry pale
  chippings, fractured shelves, spoil heaps and hoist ropes; ridge
  short wind-combed grass, heather and bent thorn trees; downs pale
  chalk turf, barrow mounds and leaning stones. Waking a region warms
  its own colours, never one shared lime. At one junction players
  actually cross in each of the six, dress a 25-40 m approach fully in
  that ground with the region's landmark outline.
- **Rock and caves:** break the banded cliffs seen from the roads into
  stepped ledges with moss, grass tufts and scree at the foot; give
  cave floors roots, stones, puddles and glowing moss; carve and
  lichen the Thornring's stones.

Check: a bot walks every waymarked leg both ways at run speed, and the
rider route on the loaner boar, and logs any stop over 1 s against
geometry and any jump or scramble needed: zero. Sample a point every
50 m along every road: two or more made things within 20 m of each,
and a landmark in view. Six phone-size shots of the six dressed
approaches, in daylight and in mist, HUD and region names hidden: a
first-time viewer names all six by ground and outline. Orbit each
dressed approach: no bare block backs, gaps or snags. On a fresh save,
time the first 15 minutes on the game clock: no stretch over 60 s
without something new to see, the meadow and the Millrace return
checked on their own.

**Source:** The outside bar for the roads (W10 and W9: no zone above
6). The catalogue's W10 bar: Wind Waker's landmark always in view,
Jake's "not … a low texture, blurry cliff" from the road, a railed
edge wherever a path runs beside a drop, no snag on a waymarked route;
W9's GW2 density (a notice every 20-40 s) timed on a fresh save.
Closest today, Nalati (clean room), W10 6: "the river road, bridge and
switchback carry the big climbs". Cratefall for the dressing and the
ground: G2 7, "The fields carry crates, outpost stalls, derricks,
smelters, signal towers and pallet racking that look like things
people use"; G5 8, "Each band reads at a glance by silhouette before
its label". Media:
`~/projects/game-demos/showcase-zone-clean-room/docs/media/zone/brasswick-market.jpg`
(dense props at walking pace) and `.../zone/crate-fields.jpg` (a band
read by its ground, a landmark on the road).

### 2. A camera that shows the fight, the threat and the speaker

Lifts G4 5 → 6 (with F10), M7 6 → 7 (with F3), M9 6 → 7 (with F9),
A7 5 → 6 (with borrow 3).

**Build:** In portrait the hero fills the middle and hides whoever you
talk to or fight, foes drop out of the view, and hits land from off
screen with no warning.

- **Pull the boom out:** in portrait, about a fifth farther back and
  half a metre higher, with the lamplighter in the lower third,
  slightly left of centre, and about 12-18 % of the screen's height;
  the ground ahead shows. Landscape and desktop keep the proportion.
- **Frame the fight:** the foe attacking the hero and the ground
  between them stay in view; the camera turns up to about 20° to keep
  a second attacker on screen.
- **Two at a time:** at most two foes, melee and ranged together, are
  committed to an attack on the hero at once; a slot stays taken until
  its attack can no longer hurt.
- **The tell is in the pose:** every damaging attack shows a pose and a
  ground footprint at least 0.45 s before it lands. Three common tells
  read from the pose alone: the mossling dips its cap before lunging,
  the burrback tucks its head before rolling, the marsh wisp gathers
  its glow before firing.
- **Warn from off screen:** one arrow at the screen's edge per
  off-screen committed attacker, in its level colour, from the start
  of the wind-up to the hit or the cancel.
- **Reach the floaters:** a soft lock (tap a foe, or the nearest foe
  ahead within 8 m is taken); after firing, a marsh wisp dips into the
  staff's reach for a full second and a locked swing turns to meet
  it; a wisp out of reach shows a small "too high" mark.
- **Frame the speaker:** on talk, the camera moves within 0.5 s to an
  over-the-shoulder shot: the speaker's head and shoulders fill about a
  third of the portrait height, the hero is at most a shoulder at the
  frame's edge, and the speaker's talk gestures show. Leaving talk
  returns the camera.

Check: at the intended levels, record one live fight in each band and
one exchange with Old Hush in portrait. In a five-foe pull of melee and
ranged foes, never more than two are committed at once and every hit
from off screen was preceded by an edge arrow. Dodge each of the three
tells by its pose alone; land a staff hit on a wisp in its dip; repeat
the pull with the bow drawn at eye level. Talk to Wren, Granny Teasel,
Bryony and Marigold in portrait: each face is in frame and clear of the
hero.

**Source:** The outside bar for the fight (M7: no zone above 6): GW2's
fair fight, at most two attackers, every hit telegraphed, a warning
for an attacker off screen. Closest today, Cratefall (M7 6):
"off-screen attacker arrows at the screen edge"; its own weakness,
"Tight portrait framing and stacked sparks lose the threatening bodies
even with edge arrows", is why the boom moves first. Cratefall for the
talk shot (M3 8): each conversation is a framed close-up. Media:
`~/projects/game-demos/showcase-zone-clean-room/docs/media/hud/conversation-p.jpg`
(speaker in close-up, line and replies over the scene).

### 3. Other folk on the roads, chat, and a Hollow that keeps hours

Lifts M1 4 → 6, M4 6 → 7, U10 4 → 6, A7 5 → 6, U5 6 → 7 (with
borrow 4).

**Build:** Folk stand at their work all visit, no one else travels the
hills, and there is no chat. Make the hills feel shared.

- **The Hollow keeps hours:** at least six of the Hollow's folk walk a
  short job route of two or more stops (Wren checks the hearth and the
  gate lamp; the basket weaver carries reeds from the pond to her
  bench; Bryony walks between the trough and the stable), and over the
  26-minute day the routes shift: work at morning, the pond or the
  cart at midday, the Kettle and Wick at dusk, a lit window at night.
  Each has a walk, a task motion, an idle and a talk loop. Their
  prompts stay on them while they walk, and they pick the route back
  up after talk. Add two or more townsfolk who give no quests
  (children chasing soot sprites, a drover with his sheep).
- **Wayfarers:** about eight named travellers in the hills at a time,
  each with a two-part folk name, a level and a joke title in the
  bounty board's style ("Pip Dunnock, level 5, Bane of Burrbacks").
  Each works the band that matches its level: fights its foes,
  relights fires the snuffers put out, runs its courses, rests at its
  fires and shelters at a shrine in rain. They use their own routes and
  never take the hero's kills, quest targets or loot. At least two are
  in or by the Hollow in the first two minutes of a new save; three or
  more gather at a happening (a snuffer raid, Mistfall's beacons, the
  Walking Hill).
- **Chat:** an icon with an unread badge that opens a compact drawer
  with two tabs, Hills and Notices, and three to five one-tap replies
  and emotes (wave, cheer, thank, "on my way", "need a light?"), at
  least one fitting the moment; the player can't type. Ambient lines
  run one to two a minute, never more than three, and most answer
  something real: the rain starting, a raid at a brazier, the Walking
  Hill striding past, your level-up ("Look at that glow! Well lit!"). A
  reply or emote from you is answered within 10 s. The badge counts
  only lines that name you or a happening, so it is empty most of the
  time. On desktop chat is a dock at the bottom left with the same
  tabs.

Check: stand at the pond for five minutes of game time: four or more
folk walk to a new spot, two or more wayfarers pass through, and chat
shows 3 to 10 lines. Talk to someone mid-route and they walk on after.
Level up, and a wayfarer answers in chat within 10 s. A snuffer raid
draws three or more wayfarers. Open chat, tap a reply: it posts, is
answered, and the badge clears. Buy and sell one item at the cart on
touch: the chat icon and drawer never cover the shop.

**Source:** Cratefall (M1 8, U10 7). M1: "38 town and outpost NPCs,
porters on routes, named simulated adventurers with levels and titles
who fight beside you and gather at the drop, zone/trade/group chat
with LFG, 'ding! grats' on a level". Its weaknesses, chat at "about
seven lines a minute, too busy to read as people" and a badge that
"sits at '9+' all the time", are why this brief caps the rate and the
badge. A7's outside bar (no zone above 6): a WoW or GW2 hub, NPCs on
routines with an idle and a talk loop each, and a few townsfolk who
aren't quest givers. Media:
`~/projects/game-demos/showcase-zone-clean-room/docs/media/clips/town-life.mp4`
(townsfolk walking their routes), `.../features/zone-chat.jpg` (tabs,
quick replies, emotes), `.../features/adventurers.jpg`.

### 4. A quiet HUD that changes with what you're doing, and hints once

Lifts U3 4 → 6 (with F11), U11 5 → 7 (with F11), U5 6 → 7 (with
borrow 3), U6 6 → 7 (with F11), U9 6 → 7 (with F2), P2 5 → 6 (with
F11).

**Build:** In peaceful travel the HUD keeps HP, XP, acorns, five menu
buttons, the minimap and the tracker up all the time; cold braziers and
offers repeat their prompts; there is no first-use hint for the bow,
the dodge or the touch zones.

- **Exploring:** the minimap; one chip under it with the tracked step
  and its distance; the flame timer as a ring round the weapon button
  while you carry a flame; one menu button that opens the pack,
  quests, map, character and settings. HP and XP hide at full health
  out of a fight; acorns show in the pack and the shop, and for 2.5 s
  after they change.
- **Fighting:** HP shows on the first hit or aggro, with a target frame
  (name, level in its colour, health); both fade 3 s after the last foe
  drops.
- **Activities:** a course, the archery butts or the Thornring take
  over the chip with their clock; nothing else is added.
- **Talking:** everything but the conversation hides.
- **Loot:** goes to a badge on the menu button, not a stream of lines.
- **The middle is the game's:** between 30 and 70 % of the width and 22
  and 75 % of the height, only prompts, damage numbers, the crosshair
  and the waypoint.
- **Minimap:** the next goal sits as a pip on the rim when it is off
  the disc; nearby marks are cut to the four kinds that matter (the
  goal, fires lit and cold, folk with a "!", foes).
- **Hints once:** each hint shows once, in context, in the device's
  words ("drag left to walk" on a phone, "WASD to walk" on desktop),
  and is retired the first time you do the thing. Add first-use hints
  for drawing the bow, the dodge and the touch zones. A repeated
  prompt (a cold brazier, an offer) shrinks to its icon after you have
  used it three times.
- **Desktop:** the target frame, the chat dock, and body text at 14 px
  or more at 1440 x 900.

Check: an idle exploring frame in portrait (10 s, nothing changing)
shows four HUD items or fewer besides the thumb controls. In five
states, exploring, a fight, archery with its clock, a course result
with an elite nearby, and talk, in portrait, landscape and desktop,
measured rectangles overlap nowhere and nothing but the four allowed
kinds sits in the middle box. On a fresh save each first-use hint shows
once and never again after the action; no keyboard words show on a
phone and no touch words on desktop. Walk away from the goal until it
leaves the disc: its pip sits on the rim.

**Source:** The outside bar (U3: no zone above 5): Jake's HUD rulings
(UIP 2026-11-03, HUDG 2026-11-19), nothing permanent and busy, one chip
under the minimap that an activity takes over, one toast slot for
2.5 s, HP only in combat; and the rubric's sharper anchors for U3-U5
(context decides, the middle box, anything used less than once a
minute in a menu). Closest today, Driftwood (engine), U3 5: "Exploring
shows a minimap, one quest chip and a coin count; VITALS appears only
in combat". Brasscap for the hints (U11 7): "Hints come once, in
context, and match the device". Media:
`~/projects/game-demos/showcase-zone-clean-room/docs/media/hud/README.md`,
"The quick wheel" (rare actions in one wheel, not on screen).

### 5. Old Hush as a set piece, and a "morning came" card

Lifts W5 5 → 7 (with F3, F8), M12 6 → 7, P7 5 → 7 (with F8); helps P1
(the Cold Hearth's floor).

**Build:** Old Hush is a proper boss, but the Cold Hearth reads as a
flat grey cave, nobody has beaten him by hand, and the zone ends on a
chapter line and a talk, with no card.

- **A deliberate way in:** at the end of the last chapter's road, a
  curtain of cold mist across the Cold Hearth's mouth that parts only
  when the chapter is ready and you hold your flame to it ("Old Hush
  waits beyond"); before then it says what is still to do. A lit
  brazier just outside is where you wake if you fall.
- **Dress the Cold Hearth:** an arch of braided roots round the great
  hearth, a ring of six dead fire-stones, hanging curtains of old
  candle wax, Old Hush's cloak draped from the roof, frost on the
  stones; amber cinders pick out two safe routes across a floor of
  stone, ash and roots; each fire-stone throws a warm pool of light
  once lit.
- **An entrance:** a letterboxed 3-6 s intro: the candles gutter, Old
  Hush rises out of the hearth ash, his name card ("Old Hush, the Last
  Snuffer, level 20"), then control. On a retry it is cut short.
- **Three named phases on the fire and the cloak, each with a tell and
  an answer:** "Hush" (to two thirds): a sweep of his cloak snuffs the
  ring's stones one by one; relight them with your flame or the burning
  arc, and with three or more lit his cloak burns away and he takes
  more harm. "Smother" (to one third): hushlings come from the dark and
  he gathers for a wave over a telegraph floor; after each wave he
  stands glowing and open for about 2.5 s. "Last Ember": the cavern
  goes dark but for your flame and the stones you hold; the flame
  timer matters, and he falls. His silhouette and the warm pools on the
  floor show each change.
- **The real ending:** with Old Hush down, light the Cold Hearth, and
  morning climbs the roots and the stair in a 6-10 s reveal that reads
  in portrait, with "Morning, all the way down" once.
- **The card:** after the closing talk, a storybook card with the
  tale's tally: level, chapters 13 of 13, fires lit of 55, courses with
  a medal of 13, coffers found, bounties claimed, time played. "Carry
  on" returns you to a walkable, woken Hollow that is celebrating
  (lanterns over the pond, folk gathered), chapters and trophies
  intact; the title then shows the tale as complete.
- **Fair length:** at level 20 with the pedlar's and the kiln's best,
  the fight takes 3 to 6 minutes by hand and can be won on a first or
  second try.

Check: play a fresh level-1 save to level 20 with normal inputs, no
invulnerability, no boosts and no struck-dead boss. Try the mist before
the chapter is ready: it holds and says why. Once it opens: the intro
plays; die once, wake at the brazier outside and walk back; the three
phase names show in order; win by hand. Record the reveal and the card
in portrait: every tally is above zero and matches the save. Dismiss
the card and reload through the title: the fight stays won, the tale
shows complete, and the ending has played exactly once.

**Source:** Cratefall for the set piece (W5 8): "The Crate Titan is
entered by a deliberate portal, assembles from crates in a letterboxed
intro and fights in three named phases (Stacked, Unpacked, Core
Exposed) with a planted-fist window"; its fist stays planted about
2.6 s, hence this window. Nalati (clean room) for the gate and the
card: W5 8, "all gated by quest and never met by accident"; P7 8,
"Both reached the end from a fresh level-1 save with no forged state
... and got the 'The steppe is quiet' card with level, tales, places
and keepsakes". Media:
`~/projects/game-demos/showcase-zone-clean-room/docs/media/clips/titan-fist.mp4`
(the punish window) and
`~/projects/game-demos/nalati-clean-room/docs/media/hud/ending-p.jpg`
(the ending card with its tally).

## Projected scores

After F1-F11 and the five borrows. Criteria not named stay at the
review's score. No row moves more than two points.

| Id  | Now | After | By                                       |
|-----|----:|------:|------------------------------------------|
| G2  |   5 |     6 | B1 made things along roads, cliffs, caves|
| G4  |   5 |     6 | B2 boom out, fight and speaker framed    |
| G5  |   6 |     7 | B1 a ground and palette per region       |
| W1  |   6 |     7 | F2, F3 the way stays clear past 4 min    |
| W5  |   5 |     7 | F3, F8, B5 gate, phases, ending in order |
| W6  |   5 |     6 | F4 the bounty board's hunts open         |
| W9  |   6 |     7 | F2, F3, B1 no Millrace or meadow trough  |
| W10 |   4 |     6 | F3, B1 clean roads, rails, landmarks     |
| M1  |   4 |     6 | B3 routines, wayfarers, chat             |
| M3  |   6 |     7 | F4, F5, F6 board, stable, root lift      |
| M4  |   6 |     7 | B3 chat as a working system              |
| M7  |   6 |     7 | F3, B2 two slots, pose tells, arrows     |
| M9  |   6 |     7 | F9 aim toggle, B2 boom                   |
| M12 |   6 |     7 | B5 a winnable finale and a card          |
| A7  |   5 |     6 | B3 routines, B2 talk gestures seen       |
| U2  |   0 |     6 | F1 a painted loading screen with stages  |
| U3  |   4 |     6 | F11, B4 HUD by context, one toast slot   |
| U5  |   6 |     7 | B3 chat dock, B4 target frame, type size |
| U6  |   6 |     7 | F11 downs, B4 goal pip, fewer marks      |
| U9  |   6 |     7 | F2 right waypoint, B4 goal pip           |
| U10 |   4 |     6 | B3 chat with icon, badge, replies        |
| U11 |   5 |     7 | F11, B4 hints once, in device words      |
| P1  |   5 |     6 | B1, B5 no block walls, flat cave floors  |
| P2  |   5 |     6 | F11, B4 no stacked toasts or overlaps    |
| P3  |   5 |     6 | F10, B1 dressed cliffs, no camera clips  |
| P4  |   5 |     6 | F10 camera pulls in, no clipping in talk |
| P5  |   6 |     7 | F1, F3 no bad boot frame, no ravine trap |
| P7  |   5 |     7 | F8, B5 real run, ending in order, card   |

| Category | Now  | After |
|----------|-----:|------:|
| G        | 5.67 |  6.17 |
| W        | 6.17 |  6.75 |
| M        | 6.33 |  6.92 |
| A        | 6.12 |  6.25 |
| U        | 5.10 |  6.60 |
| P        | 5.17 |  6.33 |
| Overall  | 5.76 |  6.50 |

U4 and P6 stay `?` until Jake plays on a phone. U2 at 6, not 8: a
painted screen with stages, lines and a small toy is decent; a
loading screen that is itself a show is a later round. The least sure
rows are W9 (it rests on a re-timed 15 minutes with the troughs gone)
and M7 (the fight becomes fair, but a button-masher may still beat the
normal bands). A5 stays 6: the pose tells help, but every small foe
still dies with the same squash and fade.

## Not this round

- Hinted secrets: a clue seen from the road for each coffer and a
  per-region hint line in the treasure list (W8 6).
- Five chapter gates where quest-only play arrives a level short:
  point an under-levelled hero at a nearby hunt or course, or raise
  chapter XP (W3, M2, M6 are already 7).
- Wayfarers' best times on each course's board (M11 is already 7).
- Combat depth: distinct deaths per kind and hit reactions with weight
  instead of a full-body red tint (A3, A5).
- A hero who reads less like an orange gourd from behind, and gear that
  shows on the outfit (A1).
- Light: soft contact shadows, less milky fog (G1, G3).
- Thicker rain under a darker sky, and a signal from afar (smoke, a
  bell) for each happening (G6, W11).
- The acorn pile in late play: a long sink such as kiln tiers or
  dressing your own cottage (M5).
- Under-hill kin that are palette swaps of surface foes (A4, W4).
- Region names and level bands on the zone map (U7).
- Fall damage, so the quarry jump stops being the quick way down (P4).
- Courses that reset or rotate for return play (M11).
- Desktop action-bar customisation (U5).

## Where the drafts differed

Fix first:

- **Camera clipping and talk overlap (F10)** and **overlaps, toasts,
  the downs minimap and the stale hint (F11):** Codex's as fixes; Opus
  had the camera's collision inside its camera borrow and the toast
  slot and hint retirement inside its HUD borrow, and left the
  greyed-out downs minimap out. Kept as fixes: the review names each as
  a defect (camera into walls, roofs, trunks and the ford's rock; the
  hero inside Wren; overlaps measured in pixels; the downs minimap
  greying out; the hint still there at chapter five). The borrows build
  on them.
- **First Light's marker into the yard wall (F2):** Codex's; Opus
  covered only chapter two. Kept: the review records it under W1 and
  U9.
- **Loading screen and boot frame:** Opus split them, Codex joined
  them; joined as F1, with Opus's stages and toy and Codex's warm
  Continue and every-frame check.
- **Stable and root lift:** Opus joined them, Codex split them; kept
  split (F5, F6) with Codex's reload checks and Opus's 2 s.
- **Millrace walk back:** Opus said 40 s to the mill pond, Codex 20 s
  to the mill road; kept Codex's 20 s and its level-10 check that
  Gulper can still be fought. Codex's text cited the review for the
  gold time; reworded so the fix stands alone. No fix in either draft
  lacked the review's support, so none was dropped.

Borrows:

- **Both drafts proposed** other folk and chat, the fight camera, the
  roads, and the finale; all four are in, joined.
- **Other folk (B3):** Opus asked for about 10 wayfarers and eight
  folk on routines, Codex for three of each. Took about eight
  wayfarers and six folk: three would not read as a population in a
  five-minute stand, and Cratefall's own 8 rests on numbers; took
  Codex's lower chat rate (Cratefall's seven lines a minute is its
  noted flaw) and its "prompt stays on the walker" rule.
- **Fight camera (B2):** took Codex's shared attack slots for melee and
  ranged and its three pose tells, Opus's soft lock and speaker framing;
  the collision moved to F10.
- **Roads (B1):** joined Codex's road (switchbacks at 30° or less,
  clear widths, rails with openings, the drover's kit, the Green's
  ramp, a timed 15-minute pass) with Opus's landmark in view, way back
  from each finish, dressing and ground per region. The dressing amount
  sits between the two: Opus's every-30 m rule, eased to two things per
  50 m sample, plus Codex's fully dressed approach in each region.
- **Finale (B5):** three named phases (Opus, the stronger source
  shape) over Codex's two beats; took Codex's quest-gated crossing that
  says why it holds, the 6-10 s morning reveal and the reload check;
  kept Opus's 2.5 s open window over Codex's 5 s.
- **Fifth slot:** Opus's quiet HUD (B4) over Codex's waysides borrow.
  U is the weakest category and U3 the lowest scored row after U2; the
  waysides' ground and dressing went into B1, and their hinted clues
  (W8, at 6) went to Not this round.
- **Codex's level-gate pointers** (inside its roads borrow) moved to Not
  this round: W3, M2 and M6 are already 7.
- **Opus's wayfarer times on the course boards** moved to Not this
  round: M11 is already 7.

Scores:

- The drafts misread two baselines: W5 is 5 (Codex had 6) and W10 is 4
  (Opus's borrow line had 5); recomputed from the review.
- W9 6 → 7 is Codex's call, taken with the timed check written into
  B1; Opus held it at 6. A5 6 → 7 (Codex) not taken: deaths stay
  alike.

```json
{"room": "Mossgate", "slug": "mossgate", "author": "merged",
 "review_sha": "3fa7f64919a847b1077499d4aa4972a02abca252",
 "fix_first": ["Loading screen and no upside-down first frame",
               "Waypoints point at the next reachable objective",
               "Ford Brazier and Millrace finish out of Old Gulper's reach",
               "Bounty board opens",
               "Bryony's stable works",
               "Burdock's root lift works",
               "Lamp Oil relights the flame",
               "Ending waits for Old Hush",
               "Desktop right-click is an aim toggle",
               "Camera and hero keep out of solid things",
               "No HUD overlaps, one toast, downs minimap, hint retires"],
 "borrows": [
   {"title": "Roads that lead, and ground that says where you are",
    "criteria": ["W10", "W9", "G2", "G5", "P1", "P3"],
    "source": "outside (built-well roads, GW2 density); Cratefall"},
   {"title": "A camera that shows the fight, the threat and the speaker",
    "criteria": ["G4", "M7", "M9", "A7"],
    "source": "outside (GW2 fair fight); Cratefall"},
   {"title": "Other folk on the roads, chat, and a Hollow that keeps hours",
    "criteria": ["M1", "M4", "U10", "A7", "U5"],
    "source": "Cratefall"},
   {"title": "A quiet HUD by context, and hints once",
    "criteria": ["U3", "U11", "U5", "U6", "U9", "P2"],
    "source": "outside (Jake's HUD rulings); Driftwood (engine); Brasscap"},
   {"title": "Old Hush as a set piece, and a morning-came card",
    "criteria": ["W5", "M12", "P7"],
    "source": "Cratefall; Nalati (clean room)"}],
 "projected": {"G": 6.17, "W": 6.75, "M": 6.92, "A": 6.25, "U": 6.6,
               "P": 6.33}}
```
