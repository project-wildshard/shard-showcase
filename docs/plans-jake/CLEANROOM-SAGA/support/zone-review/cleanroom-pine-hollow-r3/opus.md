# Pine Hollow, clean room, round 3 (after V3.1): opus

> Written by: Claude (opus reviewer), 2026-12-26

## Header

 - Zone: Pine Hollow. Side: cleanroom. Author: opus.
 - Repo: the pine-hollow clean room, read only as the prepared source
   copy. I did not open the room's own repo or its history.
 - SHA: `ea3729114d32900f6cf36821f3b985b0ec39e7e5`
 - Scores seen: none for this zone, from any round.
 - Launch: `vite preview` of the prepared `dist` on 127.0.0.1:5483.
   Worked, title in about 4 s, no page errors in my sessions.
 - Bots: dev server on 5493 (`PH_PORT=5493 PH_NOHMR=1 node
   node_modules/vite/bin/vite.js --bypass-lock`). Worked. The stock
   `story.sh` waits a fixed 9 s for the load and died twice on this
   busy Mac; my scratch copy waits for the game object instead.
 - All capture names below are in
   `tmp/zone-review/pine-hollow-r3-cleanroom-opus/cap/`, and the logs
   (`play.log`, `story.log`, `story2.log`, `story3.log`) sit beside it.
   Names like `s42` are contact sheets of that batch.

### How each part was played

"By hand" means a script that sends the same key, mouse and touch
inputs a player has, steered by me. It aims faster than most people.

 - **Unaided** (fresh profile, bare URL, no query): 0 to 1,301 s of
   game time, level 1 to 4. Quests 1 and 2 done, quest 3 begun.
   Portrait, then landscape, then desktop.
 - **On that same save, desktop:** the horse, and the four-wave Barrow
   Sawmill defence (levels 4 to 6).
 - **Staged by query, a debug quest advance and teleports, then fought
   or played by hand:** Garrick Vane (6), the gate hall crawlers (8),
   the mine cart, the Whisper Lift, the Wisp Bloom event (11), the
   Taproot Engine (13), the root hall and the Hollow King (15), the
   ending, one expedition, the mill wheel, the zipline, one cache and
   both pond scenes.
 - **Bot only:** quests 4 to 9 walked end to end, and the three world
   bosses. See P7 and W5.
 - **Not played:** the canoe, fishing, crafting, the dam and forge
   works, the Guide and Keeper expeditions, sleeping in the lodge bed.

## Scores

| Id  | Score | Id  | Score | Id  | Score | Id  | Score |
|-----|-------|-----|-------|-----|-------|-----|-------|
| G1  | 8     | W9  | 7     | A1  | 8     | U7  | 8     |
| G2  | 7     | W10 | 6     | A2  | 7     | U8  | 7     |
| G3  | 8     | W11 | 8     | A3  | 6     | U9  | 7     |
| G4  | 7     | W12 | 8     | A4  | 7     | U10 | 5     |
| G5  | 8     | M1  | 7     | A5  | 7     | U11 | 7     |
| G6  | 7     | M2  | 7     | A6  | 5     | P1  | 7     |
| W1  | 7     | M3  | 8     | A7  | 6     | P2  | 6     |
| W2  | 8     | M4  | 8     | A8  | 7     | P3  | 6     |
| W3  | 8     | M5  | 7     | U1  | 8     | P4  | 5     |
| W4  | 7     | M6  | 7     | U2  | 8     | P5  | 6     |
| W5  | 8     | M7  | 7     | U3  | 6     | P6  | ?     |
| W6  | 7     | M8  | 6     | U4  | ?     | P7  | 7     |
| W7  | 8     | M9  | 7     | U5  | 5     |     |       |
| W8  | 7     | M10 | 7     | U6  | 8     |     |       |
|     |       | M11 | 8     |     |       |     |       |
|     |       | M12 | 8     |     |       |     |       |

| Category         | Average  | `?` |
|------------------|----------|-----|
| G Graphics       | 7.50     | 0   |
| W World          | 7.42     | 0   |
| M MMO and play   | 7.25     | 0   |
| A Animation      | 6.63     | 0   |
| U Interface      | 6.90     | 1   |
| P Polish         | 6.17     | 1   |
| **Overall**      | **6.98** | 2   |

## G: Graphics

### G1 Look and feel: 8

**Strength.** The misty amber forest is its own place from the title
onward: giant trunks fading into fog, wet tracks, lantern light, one
restrained palette. The field view with the doe on the track could be
a store page.

**Weakness.** The level drops when you come close. The King's crown
has blunt faceted stumps and flat orange antlers, and the sluice gates
are plain blocks.

**Evidence.** 02-title-p, 67-u1, 68-r03, 54-e2, 69-c

### G2 Detail of the zone: 7

**Strength.** Hollow Lodge is dense and readable: log joints, racks,
hanging hides, a workbench, stone steps. The market hall has bunting,
stalls, carts and glowing mushrooms, and the banks have reeds, cobbles
and roots.

**Weakness.** Detail is uneven. The hunting board is bare planks with
no notices on it, the gate hall repeats one stone texture over every
surface, and the aerie deck is mostly empty.

**Evidence.** 57-e08, 60-a, 46-c, 45-c, 49-aerie

### G3 Light and image: 8

**Strength.** Fog, sun shafts and warm lamps sit objects in depth, and
rain darkens the scene and rings the water. The torch in the pond
scene lights the fur and the mud properly.

**Weakness.** The mine cart ride goes nearly black for a stretch. Far
giant trunks can turn into flat grey slabs, and the brightest lamp
panes are plain pale rectangles.

**Evidence.** 62-a, 68-r02, s46, 18-turn, 57-e00

### G4 Composition: 7

**Strength.** Staged views are framed with care: the title, both pond
scenes, the lift ride and the zipline off the crag. Roads bend towards
lamps and signposts.

**Weakness.** Ordinary play loses the frame often. Trunks, a market
awning and fir boughs fill the lens, and the end of my expedition was
hidden behind a branch.

**Evidence.** 43-zip4, s47, 46-c, 65-w0, 04-walk2

### G5 Biomes distinct: 8

**Strength.** Four realms read at a glance: green fog, torchlit stone,
pale open canopy, and red-gold heartwood with sap running in the
walls. Each has its own shapes, light and people.

**Weakness.** Within the forest, the Reeds, Birch Run and Castor Wood
lean on the same firs and ferns. The gate hall and the Engine's room
share one wall texture.

**Evidence.** 67-u1, 46-d, 49-plaza, 53-a, 51-a

### G6 Effects: 7

**Strength.** Rain on water is lovely, the torch flame is good, and the
mill wheel starts with a real sheet of falling water. Attack warnings
are clear orange cones, strips and rings.

**Weakness.** Brazier fire is a cluster of round blobs, and some shots
and wisps are plain discs. The orange strips tower over the scene in
the canopy and look like interface, not world.

**Evidence.** 62-a, 70-d, 46-d, s51, s50

## W: World

### W1 First five minutes: 7

**Strength.** The hook works: a doe on the track, a clear road, then a
wolf with amber seams walking past a flame at about 3 minutes. The
question "why does it not fear fire" carries the whole story.

**Weakness.** The first hunt stalled me. A wolf killed before the step
did not count, and the marker then sat on an empty camp from t=330 to
428 s until I walked away and it refilled.

**Evidence.** s03, s10, s12, play.log

### W2 Zone depth: 8

**Strength.** Four stacked realms with nine main quests, eleven side
quests, camps, a town in each culture and the inside of a giant tree.
I stood in all four, and the bot needed 39 minutes at a run for quests
4 to 9 alone.

**Weakness.** The canopy decks felt thin next to the forest: big empty
boards between points of interest. I reached the upper bands by query,
so I cannot say how they feel to a player who earned them.

**Evidence.** 46-c, s47, 49-plaza, 53-a, story3.log

### W3 Zone quests: 8

**Strength.** The main story is told, voiced and paid off: the King is
freed, not killed, and the wolf at the pond fears fire again. Steps
offer choices, such as crouching at a scent lure instead of shooting
the stag.

**Weakness.** Kill counts still carry many steps, and a step can wait
on a beast that is not there. The mill quest ends with one line and
three tonics.

**Evidence.** s09, s30, 56-e1, 68-r03, 70-d

### W4 Zone enemies: 7

**Strength.** I fought about ten kinds by hand across five bands, and
three blue-named rares, the Ironbristle Boar, Ember Wisp and Sapglow
Crawler. The Ashcloaks fight as people with hounds.

**Weakness.** Many share one rhythm: a long orange strip, then a hit.
The wisps mostly hover and shoot, and the crawler of the mines comes
back in new colours inside the Heartpine.

**Evidence.** s27, s35, 45-e02, s50, 53-e03

### W5 Special bosses: 8

**Strength.** Three bosses by hand, three different counters: ring the
bell, shoot the rising piston, break the bright knots on the antlers.
The King asking to be freed at the last phase is the best idea in the
zone.

**Weakness.** They are short, about a minute each for the Chief and
the Engine, and the King's release is not framed: he knelt while my
camera faced the other way. Of the world bosses the bot beat Ashmantle
(232 s) and the Tarnmother (193 s), but never finished Stormcrest in
12 minutes, which deserves a look.

**Evidence.** s42, 51-e6, 56-e1, 56-e2, 56-z0

### W6 Combat activities: 7

**Strength.** I played a road ambush, a four-wave sawmill defence and a
three-wave moonwell guard, and the board adds bounties, elite bounties
and daily contracts. Named hunters came to help on the road.

**Weakness.** The formats are close cousins: hold a spot and clear
waves. In the bot's sawmill run the last raider idled 25 m off for
minutes, with nothing pointing to it and the wave stuck at "1 left".

**Evidence.** s19, s35, s50, 59-b, bot-barrow

### W7 Non-combat activities: 8

**Strength.** Real variety, and I did five: the false trail, the mill
wheel, the zipline, a mine cart, and a tracking expedition where you
read two signs and watch a stag without spooking him. The wheel then
visibly turns.

**Weakness.** Some are thin once the idea lands. Cutting roots is three
presses, and watching Snowtip took 2.5 seconds from behind a bush.

**Evidence.** s30, 70-d, 43-zip4, 46-g1, 64-e

### W8 Exploring pays: 7

**Strength.** Townsfolk tell rumours and the journal marks the ground:
I heard of the Smuggler's Crate, found it under a fir and got 40
silver and a recipe. There are 24 caches and four sets of lore.

**Weakness.** Walking near a cache also marks it on the map by itself,
which spoils the hunt. The crate gave a line of text and nothing to
see.

**Evidence.** s25, 69-a, 69-b, 66-j0

### W9 Density and flow: 7

**Strength.** Something new to notice about every 24 s, an interaction
roughly every minute, and three set pieces in 15 minutes: the pond,
the ambush and the elite boar. That meets the target on average.

**Weakness.** One dead wait of 98 s at the empty wolf camp, right when
the zone should be proving itself. A quiet minute also follows Birch
Hollow, from 43 to 103 s.

**Evidence.** The W9 table below, play.log

### W10 Built well: 6

**Strength.** Roads have lamps, signs and reasons, and the lodge bluff,
crag and lift are landmarks. The layered map makes a vertical zone
readable, and the bot walked 9.7 km of it without a teleport.

**Weakness.** The guide line to Barrow cut straight through logs a
horse cannot jump and stuck me twice. In the mines I ran into a wall
following the marker to the market and gave up for a teleport.

**Evidence.** s34, 46-b3, 62-a, 24-f-map, story3.log

### W11 Happenings: 8

**Strength.** A horn calls out place, distance and seconds, hunters set
off, a timer runs, waves come, and ignoring it fails it: "The carter
turned back for shelter". I met five different ones.

**Weakness.** Wolves at the Reed Turn came up in most of my sessions
and soon felt like a loop. The call lands on top of other text at the
worst moments.

**Evidence.** s19, s50, play.log, 68-r08

### W12 Pillars, signature moment, charm: 8

**Strength.** It knows what it is: a hunter's zone about seeing before
shooting. The signature is the mirrored pond scene, wolf against
flame at the start and again at the end.

**Weakness.** That second scene did not play in my own ending, where I
arrived at the lodge by teleport. I had to stage a walk along the shore
to see it, and nothing in the quest text points there.

**Evidence.** s10, 68-r02, 68-r04, 58-e06

## M: MMO and play

### M1 Alive like an MMO: 7

**Strength.** People walk, work and chat in pairs, named hunters ride
out and fight beside you, and they report sightings you can mark. The
lodge feels lived in.

**Weakness.** The hunters' messages repeat a few templates, and their
horses overlapped mine at the lodge. The canopy plaza had only a few
still figures.

**Evidence.** 16, s19, s32, 49-pb

### M2 Levels and bands: 7

**Strength.** Kills and quests took me from 1 to 4 in 22 minutes, and
the bot rose from 6 to 15 with the story and no grinding. Every area
shows its band, names are coloured, and givers carry "!" and "?".

**Weakness.** A level is mostly more health and a wider shop. I saw no
choice to make on levelling up.

**Evidence.** s27, 24-d-hunter, 45-c, story3.log

### M3 Hub: 8

**Strength.** Hollow Lodge has the warden, a shop, a huntmaster, a
board, a workbench, a paddock and a trophy wall, all in a short walk.
It is the warmest and best dressed place in the zone.

**Weakness.** The market hall and canopy plaza are lighter copies. A
passer-by's head filled the lens at the shop.

**Evidence.** 57-e08, 59-a, 46-c, 17-shop

### M4 Quests, chat, shops as systems: 8

**Strength.** Accept, track, choose a reply, hand in and get paid all
worked. The shop buys, sells and buys back with a compare panel, and
hunters answer a chat reply.

**Weakness.** Replies change a line, not an outcome. The chat system is
sound but its card is badly placed (see U10).

**Evidence.** 09-talk3, 22-shop, 23-sell, 68-q2

### M5 Loot and economy: 7

**Strength.** Drops have names and rarity colours, silver buys tonics
and guns, caches give recipes and bosses give their own pieces. The
daily shop item gives a reason to look again.

**Weakness.** Loot arrives as a line of text. I never compared two
drops and felt torn, and I did not craft anything.

**Evidence.** 22-shop, s51, 56-z3, 69-b

### M6 Core loop: 7

**Strength.** Hunt, trophy, silver, better gun, harder ground: the loop
was clear by minute 15, and each new weapon handles differently.

**Weakness.** I skipped levels to see the later game, so I cannot vouch
for how the middle feels by hand. Strength comes mainly from the next
weapon.

**Evidence.** s23, s27, 45-e02, 53-e04

### M7 Combat is fun: 7

**Strength.** Fair and readable: at most two attackers at once, hits
warned in advance, a dodge that works, weak spots that pay. The King
killed me twice and the reasons were plain.

**Weakness.** Raised sights on the Thunderbore put a black slab over
the lower middle of the screen. Fights are mostly strafing round
strips.

**Evidence.** s35, 51-e2, s54, 56-e2

### M8 Movement and mounts: 6

**Strength.** Running, crouching, jumping and swimming all work, the
horse comes to a whistle, and the lift, cart and zipline are a joy to
ride.

**Weakness.** My horse wedged on the corner post of the Reed Turn
bridge for about 80 s. Neither back, sideways nor jump freed it, and
only dismounting did.

**Evidence.** 62-a, 62-e, 63-a, 63-e, 64-0

### M9 Camera controls: 7

**Strength.** It follows the rule: third person, first person with a
drawn gun, a right-click toggle on desktop and an over-the-shoulder
option in settings.

**Weakness.** The following camera squeezes into trunks and boulders.
In landscape the chat card eats the move stick, so control is lost
until it is closed.

**Evidence.** 31-game-d, 60-b, 04-walk2, 69-e0, 28-s4

### M10 Audio, coverage only: 7

**Strength.** Coverage is wide: 374 voice files ship, and the code has
music by place, ambience beds, creature calls, guns, riding and doors.
Dialogue has a replay key.

**Weakness.** I played muted, so quality is `?` until Jake listens.
Many townsfolk and some replies are text only.

**Evidence.** 374 files in `src/dist/voice`, `src/src/audio/`, s09

### M11 World systems and return: 8

**Strength.** Weather moves through fog, sun and rain. After the ending
there are ten legends, daily contracts with a streak, 32 deeds, 35
trophies and three careers of replayable expeditions.

**Weakness.** At level 15 the board still offered contracts for 55 xp
and small silver. I did not see a full night.

**Evidence.** 58-e08, 59-b, 66-j1Careers, 66-j4Deeds, 62-a

### M12 Verdict: 8

**Strength.** Yes, I would play another. The King's release, "Welcome
home" and a board full of odd jobs left me wanting to stay.

**Weakness.** The wish comes from the story and the place more than the
gunplay. Snags like the horse and the empty camp are what I would warn
a friend about.

**Evidence.** 56-e1, 58-e03, 58-e08, 59-b

## A: Animation and models

### A1 Main character model: 8

**Strength.** The hooded ranger is detailed and on style: cloak trim,
quiver, straps, bracers, and the guns he owns on his back. He reads
well at every distance.

**Weakness.** You almost never see a face, and the character page has
no model to admire. Little of what I earned shows beyond weapons.

**Evidence.** 49-plaza, 67-still0, 64-a, 24-d-hunter

### A2 Main character motion: 7

**Strength.** Walk, run, crouch, swim, ride and lift poses are all
there, with cloak movement. Crouching reads clearly from behind.

**Weakness.** On the zipline the hands hang in the air beside the bar.
Arms stand away from the body in falls, which looks stiff.

**Evidence.** 66-xrun3, 65-w0, 43-zip4, 48-w3

### A3 Combat animations: 6

**Strength.** First-person hands, reloads and recoil are clear, and
each weapon has its own hold. The crossbow and Thunderbore feel heavy.

**Weakness.** Some weapon models are blocky up close, such as the
revolver's flat grip. Hits on enemies read more from numbers and smoke
than from bodies.

**Evidence.** 45-e02, 28-s4, 51-e2, 53-e05

### A4 Enemy models: 7

**Strength.** The wolf is excellent: layered fur, amber seams, real
weight. Crawlers with glowing bellies and the brass Engine are strong,
clear shapes.

**Weakness.** The King is thin under his antlers, which are one flat
orange. Wisps are a ball with a few spikes.

**Evidence.** s10, 68-r03, 53-a, 51-e6, 54-e2

### A5 Enemy animations: 7

**Strength.** Wind-ups are easy to read: the Engine lifts its arms, the
wolf pads with weight, and its flinch from the torch sells the ending.

**Weakness.** Many beasts strafe on a loop between attacks. Deaths are
quick drops, apart from the King.

**Evidence.** 51-e5, 68-r02, 68-r04, s35

### A6 NPC models: 5

**Strength.** Clothing separates the peoples: fur collar and brooch for
the warden, long beards for dwarves, pale robes for the elves.

**Weakness.** Faces are the weakest art in the zone: crude noses, small
flat eyes, one look repeated. The Speaker is a grey, shapeless block
in the longest close-up of the canopy.

**Evidence.** 58-e02, 49-s0, 49-s6, 46-t2, 46-n1

### A7 NPC animations: 6

**Strength.** People turn to you, move a hand while talking, walk
routes and chat in pairs. Mouths move with the lines.

**Weakness.** Talking is one small hand gesture on a still body, held
through long speeches. Close-ups make this plain.

**Evidence.** 58-e00, 49-s2, 46-t4, 16

### A8 Mounts and creatures: 7

**Strength.** The horse is a solid model with a good seat and gait. The
doe and calf listen when you stand still and bolt when you run at
them.

**Weakness.** On the bridge the horse's legs swung through the post and
over the water. Other riders' horses passed through mine.

**Evidence.** 61-a, 67-u1, 66-xrun1, 62-a, s32

## U: Interface

### U1 Title: 8

**Strength.** The misty pond, the logo and one line, "The wolves no
longer fear fire", set the tone at once. Continue shows level and
current quest.

**Weakness.** It is a quiet picture with little movement. I found
nothing broken.

**Evidence.** 02-title-p, 31-title-d

### U2 Loading: 8

**Strength.** Themed, with a progress bar, a status line in the zone's
voice and a tip. Short enough not to tire.

**Weakness.** Going between realms uses a black cut with the buttons
still floating on it.

**Evidence.** 01-loading-p, 31-load-d, 45-b

### U3 HUD: 6

**Strength.** One elegant system in every form: health fades when you
are safe, the tracker is short, the boss bar states the counter.

**Weakness.** Text piles up. Toasts, subtitles, prompts and the chat
card overlap each other, and a subtitle can stay up for 20 s after its
moment.

**Evidence.** 68-r00, 68-r08, 68-q0, 68-q7, 69-a, 18-turn

### U4 HUD on the phone: ?

**Strength.** Not scored, as agreed for every lane. In emulation the
fire button is large and the others are of thumb size.

**Weakness.** Measured: the chat card covers the move stick and the
left fire button in landscape, and the sights in portrait.

**Evidence.** 28-s4, 29-land-clear, s12

### U5 HUD on desktop: 5

**Strength.** Clean, with key labels on slots and prompts, and a
working mouse and keyboard scheme.

**Weakness.** It is the phone HUD without the buttons, not a full MMO
HUD: four slots, one bar, no buffs, no target frame, no hunters list.
Text is small at 1440 by 900.

**Evidence.** 31-game-d, 49-plaza, bot-barrow

### U6 Minimap: 8

**Strength.** A handsome round map with roads, water, buildings, people
and enemies, the guide line, and a cut-away side view inside the
Heartpine.

**Weakness.** At desktop size its small names are hard to read. The
last raider of a wave was not shown on it.

**Evidence.** 49-plaza, 53-a, bot-barrow

### U7 World and zone map: 8

**Strength.** Four stacked layers, fog of discovery, legend, pins and
zoom. You can plan a route through a vertical zone.

**Weakness.** 8 is the cap for a single-zone room. The straight guide
line does not always match how you must walk.

**Evidence.** 24-f-map, 25-b-mapout, 25-c-canopy, 25-d-mines

### U8 Character and inventory: 7

**Strength.** Items, loadout and hunter tabs are clear and handsome,
with real damage numbers for body and weak spot, charms and tallies.

**Weakness.** There is no view of the character. The hunter page is a
list of text rows.

**Evidence.** 23-inv, 24-c-loadout, 24-d-hunter

### U9 Quest HUD and log: 7

**Strength.** The next step is a short line with a distance and a guide
line. The field sketches, one per main quest, are charming and hold
real hints.

**Weakness.** The marker can point at an empty camp, or at the post you
defend while the last raider stands elsewhere.

**Evidence.** 25-a-sketch, 66-j0, bot-barrow, s12

### U10 Chat and shop UI: 5

**Strength.** The shop is excellent, with compare, sell and buy back.
Hunters' messages have useful one-tap answers.

**Weakness.** The chat should be an icon that waits. It opens itself,
stays until dismissed (over 70 s for me), reopens on the next message
and has reply buttons 25 px tall over the thumb stick.

**Evidence.** 22-shop, 28-s4, 13-chatcover, 68-r08

### U11 Hints once, no dev chrome: 7

**Strength.** Hints were short and each came once. I saw no debug text
or numbers anywhere.

**Weakness.** The first hint lands on top of the zone's name. The
rescue message "You were stuck" is honest but shows the seams.

**Evidence.** s03, 53-z

## P: Polish

### P1 No placeholder: 7

**Strength.** I met no stand-ins: every place I reached is textured and
dressed.

**Weakness.** A few things look unfinished: the bare hunting board, the
sluice gates with an octagon for a wheel, and some plain dark walls.

**Evidence.** 60-a, 69-c, 46-b2

### P2 No slop: 6

**Strength.** One style and one voice hold across four realms, menus
and writing.

**Weakness.** A boulder beside the mill tears into floating shards when
the camera is near it. A speckled grey wedge sticks out under the
lodge porch roof.

**Evidence.** 69-c, 69-e0, 16, 17-shop

### P3 Every metre polished: 6

**Strength.** Roads, the lodge, the pond and the market hold up when
you turn round. The forest floor is good nearly everywhere.

**Weakness.** Off the main line it slips: grey trunk slabs, stretched
rock faces, bare decks. Fading branches turn into a visible dot
screen. I did not shoot a full set of orbits.

**Evidence.** 18-turn, 65-w0, 49-aerie, 55-e1

### P4 Physics: 5

**Strength.** Walking, stairs, swimming, lifts and carts behave, and I
never fell out of the world.

**Weakness.** The horse wedged on a bridge post for 80 s with no
rescue. A 123 m fall from the lift landing cost nothing, and the game
had to unstick me on foot at least six times, some of them after my
own bad steering or a teleport.

**Evidence.** 63-a, 63-e, 48-w1, 48-w4, 53-z

### P5 Stability: 6

**Strength.** No page errors in my sessions, and the save came back
correctly after a reload.

**Weakness.** The rescue pulled me out of the root hall mid-fight and
put me 240 m away at the start of the zone. My staged start explains
why that was the respawn point, but not why a fight ended in a rescue.

**Evidence.** 53-z, 31-title-d, play.log

### P6 Frame rate: ?

**Strength.** About 30 fps, steady, in portrait and desktop.

**Weakness.** The Mac was shared with other work, so this is not a
measurement of the game.

**Evidence.** None that counts.

### P7 Sanity check of done: 7

**Strength.** The three parts hold, in pieces. Quests 1 and 2 were
unaided by hand. From a query start at level 6 the bot walked quests 4
to 9 to the end: 2,337 s, 9.7 km, one death, no teleports, level 15.
Death costs nothing but the walk: you wake close by with full health,
and the King kept the damage I had done. The ending screen and the
free play after it both work.

**Weakness.** No single run went from level 1 to the end. The bot got
stuck twice before that, on the first wolves and on Barrow's second
wave. I passed both by hand, so they are not walls, but both are spots
where enemies stop coming. All three of my boss wins were staged.

**Evidence.** story.log, story2.log, story3.log, bot-end, bot-barrow,
54-z1, 58-e08

## W9 timings (game clock, unaided, from 0 s)

| Time (s) | What                                             | Kind |
|----------|--------------------------------------------------|------|
| 0–3      | Opening line, quest, South Track, doe            | N    |
| 27–29    | Birch Run, sage to pick                          | N, I |
| 36, 43   | Reed Turn, Birch Hollow                          | N    |
| 103      | Reedwater Shore (60 s since the last)            | N    |
| 122–126  | Hollow Lodge, hint of a hidden cache             | N    |
| 133–161  | Maren, first talk                                | I    |
| 172      | Amber Shore, the wolf and the flame              | Set  |
| 232–309  | First wolves, West Reeds, Amber Reeds, level 2   | N, I |
| 330–428  | **Empty camp, 98 s wait**                        | Gap  |
| 460–480  | Townsfolk                                        | I    |
| 506–536  | Horn, happening announced                        | N    |
| 543–632  | Wolves at the Reed Turn; wolf quest done at 572  | Set  |
| 668–682  | Dock, hunting board, root cut                    | N, I |
| 699–713  | Maren, reward, revolver                          | I    |
| 721–758  | Shop, then Aldo                                  | I    |
| 791–795  | Birch Run, horn                                  | N    |
| 825–836  | Howl over Stillwater, Tanner's Camp              | N    |
| 841–893  | Ironbristle Boar, level 3, trophy, deed          | Set  |
| 897–927  | Tanner's trail to the blind                      | N, I |

N = notice, I = interaction, Set = set piece. Notices average about
one every 24 s; the longest gap is 98 s. Interactions come about once
a minute. Set pieces start at 172, 543 and 841 s, so five to six
minutes apart.

## Top five strengths

 1. The story pays off: free the King, then see the wolf fear fire.
 2. Four realms that each look and light like their own country.
 3. Bosses with a physical counter you do, not just a health bar.
 4. A happenings system with warning, helpers, a timer and failure.
 5. After the ending: expeditions, careers, legends, daily contracts.

## Top ten gaps, by gain to W and M

 1. Quest camps and waves can leave you waiting. Count early kills,
    refill at once, and send or mark the last raider.
 2. The horse wedges on props with no rescue. Free it, and run the
    stuck check while mounted.
 3. The chat card opens itself over the stick and the sights. Make it
    an icon that waits.
 4. The guide line ignores logs a horse cannot clear.
 5. The King's release and boss victories pass unframed. Turn the
    camera to him and let it breathe.
 6. The second pond scene is easy to miss. Make sure it plays.
 7. Attacks share one orange-strip rhythm. Give each band its own.
 8. Speakers' faces and bodies are weak in the longest close-ups.
 9. The Reed Turn event repeats too often. Rotate places and kinds.
 10. Desktop has no true MMO HUD: target frame, buffs, hunters list.

## Fix first

No P score is 0 to 2. Broken mechanics:

 - The horse stuck on the Reed Turn bridge post, no rescue (P4).
 - Landscape chat card over the move stick: a drag there pressed a
   chat reply instead of walking (U10).
 - The first wolf camp left empty with 3 of 4 done for 98 s (W1).
 - The last sawmill raider idles away, and the wave waits until you go
   and find it (W6, seen in the bot's run).
 - The rescue can lift you out of a fight and far away (P5).
 - Stormcrest: the bot could not finish it in 12 minutes. Check that
   she comes back into reach (W5, not fought by hand).
 - The boulder by the mill that tears apart near the camera (P2).
 - Subtitles that stay on screen for about 20 s (U3).

## Verdict

Pine Hollow is a real zone with something to say. It has a proper
hook, three good bosses by my own hand, a moving end and plenty to do
afterwards, all in a forest that looks its own. It is not yet smooth.
A stuck horse, an empty camp, a chat box over the controls and stiff
faces keep breaking the spell, and most of those are fixes, not
redesigns. As it stands it is a solid, characterful zone, close to
very good.

```json
{"zone": "Pine Hollow", "side": "cleanroom", "sha": "ea3729114d32900f6cf36821f3b985b0ec39e7e5",
 "author": "opus",
 "scores": {"G1": 8, "G2": 7, "G3": 8, "G4": 7, "G5": 8, "G6": 7,
  "W1": 7, "W2": 8, "W3": 8, "W4": 7, "W5": 8, "W6": 7, "W7": 8, "W8": 7, "W9": 7, "W10": 6, "W11": 8, "W12": 8,
  "M1": 7, "M2": 7, "M3": 8, "M4": 8, "M5": 7, "M6": 7, "M7": 7, "M8": 6, "M9": 7, "M10": 7, "M11": 8, "M12": 8,
  "A1": 8, "A2": 7, "A3": 6, "A4": 7, "A5": 7, "A6": 5, "A7": 6, "A8": 7,
  "U1": 8, "U2": 8, "U3": 6, "U4": null, "U5": 5, "U6": 8, "U7": 8, "U8": 7, "U9": 7, "U10": 5, "U11": 7,
  "P1": 7, "P2": 6, "P3": 6, "P4": 5, "P5": 6, "P6": null, "P7": 7}}
```
