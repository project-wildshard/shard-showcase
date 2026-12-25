> Written by: Claude

# Brasscap Mesa, clean room, round 3: the opus draft

- **Zone:** Brasscap Mesa. **Side:** cleanroom. **Author:** opus.
- **Repo:** the clean room of the zone, read only as the tree prepared
  for this review. **SHA:** `5244717b24a7ae473d43e263707be811fadf1738`
  (after V3.1). **Date:** 2026-12-25.
- **Launch:** `vite preview` of the prepared `dist` on
  `127.0.0.1:5473`. It worked first time. The build's own name reads
  the commit `8d4f6506`, which is the showcase repo's: it was built
  inside that repo. The code is the SHA above.
- **Earlier scores:** I met none, and did not look for the other
  draft.

## How it was played

By hand means real touches or keys sent in short turns, with a look at
the screen after each, through the room's `docs/v3/checks/seat.mjs`: a
muted headless browser whose clock is stepped in exact sixtieths. So
timings are game clock, and low frame rate cost nothing. The seat's own
helpers turned the camera to a foe and walked a path for me, so my aim
was better than a thumb's and my dodging in a crowd was worse. Fights I
lost say as much about that as about the game. Sound was never on.

- **Unaided, from a fresh profile, portrait:** the first 1,350 s:
  quests 1 to 4, up to and through the duel with Dandy Jim. Level 1
  to 6. This is where W1 and W9 come from.
- **By hand, from a chapter save** (`/chapters/index.html`, a staging
  page, not a cheat): the Deacon (won), Boiler Bess (two goes, to 53 %,
  not won), Ma Hobb (three goes, to 66 %, not won), Tinplate Crowe (one
  go, to 78 %, not won), the Silver Queen (won), the ending, the walk
  home, and the town after it. The elite Mule-Kick Malone, level 17, to
  23 %, not won.
- **Bands fought by hand:** 1 to 3, 4 to 6, 7 to 9, 10 to 12, 13 to 15,
  the level 17 elite, and 20.
- **By the room's own test tool** (`bosses.mjs --hands=person`: placed
  by debug, played by a program, with every switched-off moment on):
  Lou, Crowe, Old Thunder, Hobb and Bess, each beaten in 123 to 232 s.
  I used these to see the fights whole, not to score how they play.
- **After the story:** bought, sold and put on a gun; took a tonic;
  rode the horse, the train, the lift and the ore cart; the shooting
  gallery (gold), the bottles, the rim foot race, June's horse race
  (lost), a town raid (won), a silver strike (lost), one chest, one
  lookout.
- **Screens:** portrait 402 x 874 for nearly all of it; landscape
  874 x 402 and desktop 1440 x 900 for play, a fight and every window.

I ran no test suite and no whole-story bot: the Mac was under heavy
load all day.

**Layout, measured in emulation (for U4, which is not scored).** A
fight shows seven thumb controls in landscape: attack 62 px (15 % of
the height, against 18 % in the anchor) and six of 48 px, all icons,
all in the same places each time. The three layouts are one system over
the same slots. Get clear, timer cards and result cards are drawn in
the middle of the screen, which the anchor keeps for the game.

## Scores

**Overall 7.4** out of 10, the average of the six categories.

| Id | Category                  | Score |  ? |
|----|---------------------------|------:|---:|
| G  | Graphics                  |   7.5 |  0 |
| W  | Good zone, content, world |   8.2 |  0 |
| M  | Good and fun MMO          |   7.8 |  0 |
| A  | Well animated, detailed   |   7.2 |  0 |
| U  | UI and HUD                |   7.1 |  1 |
| P  | Polished, no slop         |   6.7 |  1 |

### All 56 at a glance

| Id  | Criterion                | Score |
|-----|--------------------------|------:|
| G1  | Look and feel            |     8 |
| G2  | Detail of the zone       |     7 |
| G3  | Light and image          |     8 |
| G4  | Composition              |     7 |
| G5  | Biomes look distinct     |     7 |
| G6  | Effects                  |     8 |
| W1  | First five minutes       |     9 |
| W2  | Zone depth               |     9 |
| W3  | Zone quests              |     9 |
| W4  | Zone enemies             |     8 |
| W5  | Special bosses           |     8 |
| W6  | Combat activities        |     8 |
| W7  | Non-combat activities    |     8 |
| W8  | Exploring pays           |     6 |
| W9  | Density and flow         |     9 |
| W10 | Built well, traverse     |     7 |
| W11 | Happenings               |     8 |
| W12 | Pillars, signature       |     9 |
| M1  | Alive like an MMO        |     8 |
| M2  | Levels, bands, colours   |     8 |
| M3  | The hub                  |     9 |
| M4  | Quests, chat, shops      |     8 |
| M5  | Loot and economy         |     8 |
| M6  | Core loop                |     8 |
| M7  | Combat is fun            |     7 |
| M8  | Movement and mounts      |     7 |
| M9  | Camera controls          |     8 |
| M10 | Audio (coverage)         |     8 |
| M11 | World systems, return    |     6 |
| M12 | Verdict                  |     8 |
| A1  | Hero model               |     8 |
| A2  | Hero motion              |     7 |
| A3  | Combat animations        |     7 |
| A4  | Enemy models             |     8 |
| A5  | Enemy animations         |     7 |
| A6  | NPC models               |     7 |
| A7  | NPC animations           |     7 |
| A8  | Mounts and creatures     |     7 |
| U1  | Title screen             |     8 |
| U2  | Loading screen           |     7 |
| U3  | HUD                      |     7 |
| U4  | HUD on the phone         |     ? |
| U5  | HUD on desktop           |     8 |
| U6  | Minimap                  |     7 |
| U7  | Maps                     |     8 |
| U8  | Character, inventory     |     7 |
| U9  | Quest HUD and log        |     8 |
| U10 | Chat and shop UI         |     7 |
| U11 | Hints, no dev chrome     |     4 |
| P1  | No placeholder           |     6 |
| P2  | No slop                  |     7 |
| P3  | Every m2 polished        |     6 |
| P4  | Physics works            |     6 |
| P5  | Stability                |     7 |
| P6  | Frame rate               |     ? |
| P7  | Sanity check of done     |     8 |

## The criteria, one by one

Captures are named by file; all of them are in
`tmp/zone-review/brasscap-r3-cleanroom-opus/shots/`. "Play log" is `notes.txt`
in the folder above it. Other paths are in the room at the SHA.

### G: Graphics, 7.5

#### G1 Look and feel: 8

**Strength.** A painted Western of its own: banded orange and violet rock, a
low sun that never leaves, chunky timber and brass. The first frame is a train
roof in a dust storm with the hero crouched on it, and the lift ride up the
canyon wall two minutes later is a second wow. Nothing in it looks like a
stock pack.

**Weakness.** The style holds better in the big shapes than up close. Faces
sit between painted and waxy, and some boulders and tunnel walls are flat
facets that look like an earlier pass of the same game.

**Evidence.** `open-a.jpg`, `up1.jpg`, `qe6.jpg`, `dk4.jpg`.

#### G2 Detail of the zone: 7

**Strength.** Main Street, the Halt, the mission and the wharf are thick with
things that belong there: signs, washing, crates, barrels, bunting, a cage, a
well ringed with candles. The strata on the canyon walls carry detail at every
distance.

**Weakness.** The dressing thins off the main places. Boulders at the rim and
in the gulch are bare many-sided lumps, chests are flat orange boxes, the
tunnel is long bare blue facets, and the cracked ground of the canyon floor
repeats.

**Evidence.** `st1.jpg`, `dk2.jpg`, `ci1.jpg`, `qd95.jpg`, `tv1.jpg`,
`df2.jpg`.

#### G3 Light and image: 8

**Strength.** The light does the work of a painter: a warm key from the west,
violet shade, long shadows across the street, lantern pools in the tunnel, and
bounced orange inside the mission. The hero always sits in the scene.

**Weakness.** It is one evening for the whole game, so the same light meets
you in every hour. Inside the butte and the tunnels some views fall to near
black, with only the crosshair and the HUD left to read.

**Evidence.** `qi2.jpg`, `ec26.jpg`, `dh2.jpg`, `dg1.jpg`.

#### G4 Composition: 7

**Strength.** Set pieces are framed like film: the coach held up over the
trestle, the bell rope, the duel cuts, the street opening from the train of
banners at the end. The road views usually have a butte or a bridge in the
right place.

**Weakness.** The follow camera is less careful. In portrait it often presses
on a wall or a post, posts and roofs dissolve into dots in front of the lens,
and in the Queen fight it went inside her body for several seconds.

**Evidence.** `qf7.jpg`, `du2.jpg`, `qk5.jpg`, `qg7.jpg`, `ed21.jpg`.

#### G5 Biomes look distinct: 7

**Strength.** You can tell the rim, the town, the ranch, Boot Hill, the inside
of the butte, the river floor, the hanging houses and the cold violet
Underhalt apart at a glance, by shape and by light.

**Weakness.** Above ground they share one rock, one sky and one palette, so
two canyon floor places can read as the same place. Only the mines and
Underhalt really change the colour of the game.

**Evidence.** `dc10.jpg`, `br2.jpg`, `ha12.jpg`, `qd1.jpg`, `qd0.jpg`,
`ub0.jpg`, `uh3.jpg`.

#### G6 Effects: 8

**Strength.** Powder smoke that hangs, shell cases, star flashes on a
telegraph, burning decks, bells that knock walls down, spray and scales when
the Queen turns. Hits and rings are in the same brass and orange as the rest.

**Weakness.** The red edge glow with the big orange ring floods the whole
phone screen in every heavy attack, and at close range it hides what you
should dodge. The flames are soft cards when the camera is near them.

**Evidence.** `he11.jpg`, `dk3.jpg`, `ee10.jpg`, `dg3.jpg`, `qh2.jpg`.

### W: Good zone, content, world, 8.2

#### W1 First five minutes: 9

**Strength.** Control in seconds on a moving train, a man chained up ahead, a
fight, a jump over the cars, and a title card after a scene that says what the
place does to people. By five minutes you have signed your name in the
deputy's book, lost your hat to a gunman and been given a badge.

**Weakness.** There is about a second and a half of black with the HUD already
up when control comes back at the Halt. The first real stretch of your own
choosing only comes after four minutes.

**Evidence.** `open-a.jpg`, `op-b2.jpg`, `op-c2.jpg`, `am1.jpg`, `st1.jpg`.

#### W2 Zone depth: 9

**Strength.** Six level bands on five layers of one mesa, each with its own
places: town, ranch, graveyard and mission, gulch, camps on the canyon floor,
hanging houses, three mines and a buried station. The data hold 44 quests, 80
kinds of enemy, 11 activities, 8 happenings and 56 finds, and those I met were
all made for their spot.

**Weakness.** I saw more of the places than of the side quests, and several of
the canyon floor camps are the same palisade and tents. The late bands lean on
the same Tin Hand and Tinplate crews with new hats.

**Evidence.** `me0.jpg`, `br2.jpg`, `dk2.jpg`, `ha12.jpg`, `qb1.jpg`, play
log, `ub0.jpg`.

#### W3 Zone quests: 9

**Strength.** Thirteen main quests that tell one story about counting people,
with turns you act in: the hat, the duel at the card table, the chase for the
foreman, the bell, the coach. Side quests come from people with a reason, and
each step has a new verb.

**Weakness.** A lot of the steps are still go to the mark and shoot who is
there. The ending asks for more than three minutes of watching in one scene,
however good it is.

**Evidence.** `du3.jpg`, `cz1.jpg`, `sd3.jpg`, `qj15.jpg`, `td9.jpg`, play
log.

#### W4 Zone enemies: 8

**Strength.** Twenty-nine base types, a rare form for nearly each and fourteen
named elites by band. In play they differ: cutthroats rush, dynamiters lob,
acolytes bless each other, bruisers in stovepipe armour soak, vultures cannot
be reached with a blade.

**Weakness.** Most fights are still men with a gun or a blade, and by the
river the names change more than the behaviour. Vultures circle out of reach
and chip at anyone who has a knife in hand.

**Evidence.** `ra4.jpg`, `dg4.jpg`, `he5.jpg`, `dc9.jpg`, `ci2.jpg`,
`uf0.jpg`.

#### W5 Special bosses: 8

**Strength.** The Deacon, Lariat Lou, Bess, Ma Hobb and the Silver Queen are
set pieces whose arena changes under you: the mission falls in and floods, a
ring of fire closes, the train is torn in two, the wharf burns, the Queen
lifts a coach of 21 people who answer to their names while you shoot. Crowe's
entrance, two eyes behind an iron slit, is the best villain's shot in the
game.

**Weakness.** Crowe's boiler fight and the ride on Old Thunder are built, and
I saw both in the room's own test tool, but they are switched off for players,
who get the plainer old fights. The Queen makes you ride 88 seconds with
nothing to do before she shows herself, and then the camera sits inside her
body for seconds.

**Evidence.** `dk5.jpg`, `dm27.jpg`, `ee8.jpg`, `he11.jpg`, `qe6.jpg`,
`qf8.jpg`, `qg4.jpg`, `uh2.jpg`, `bosses/lou-120.jpg`, `src/game/boss-on.ts`,
`qg7.jpg`.

#### W6 Combat activities: 8

**Strength.** Played: the bottle fence, Fitch's tin gallery (580 points,
gold), the quick-draw duel, a three-wave raid on Main Street with a clock and
a shouted warning for each wave, and the siege of the Lazy K. Each asks for a
different skill, and the gallery is a real fairground booth you reload over by
hand.

**Weakness.** At level 20 the raid still sends level 10 men, so it is a sweep.
The gallery's prompt only shows about two metres from the lamp post that marks
it, and I walked round it several times.

**Evidence.** `tn2.jpg`, `tn7.jpg`, `tf3.jpg`, `bq1.jpg`, `dv0.jpg`.

#### W7 Non-combat activities: 8

**Strength.** A foot race on the rim with a start line, clapping people and
light gates, a horse race with a board of best times, an ore cart that drops
60 m on the curves, a lift up the canyon wall, a faro table, lookouts with
names. The ore cart is the best two dozen seconds of travel in the game.

**Weakness.** The races show the next gate and nothing between: in Round the
Rim the second gate is behind the ranch house, and I ran the clock out on
fences. Rustlers and a snake attack you in the middle of the foot race.

**Evidence.** `tp1.jpg`, `tp14.jpg`, `tu2.jpg`, `tu12.jpg`, `uc3.jpg`.

#### W8 Exploring pays: 6

**Strength.** Fifty-six finds in five sets, 31 chests, lookouts and three
question marks on the map give a reason to leave the road, and the records
page counts them all. The fights drop brass caps for one set, so the hunt
starts without asking.

**Weakness.** What you find is often thin. The chest at the bunkhouse is a
plain orange box with $13 in it, for a hero with $5,900 in hand, and nothing
nearby hinted that it was there.

**Evidence.** `tv1.jpg`, `tj4.jpg`, `tp15.jpg`, play log.

#### W9 Density and flow: 9

**Strength.** Something new came every 10 to 25 seconds for the first ten
minutes, with six set pieces in fifteen minutes: the train roof, the arrival,
the lift, the bottles and raid, the rim scene, the siege and chase. It
breathes too, with the walk home beside Amos and the talk in the book room.

**Weakness.** The two minutes from 593 to 730 are talks, a reward, shop and
side quest cards with little to look at. Later, between chapters, the ride to
the Queen is 88 seconds with nothing to do.

**Evidence.** the W9 table, `op-b2.jpg`, `up1.jpg`, `ra4.jpg`, `lz4.jpg`.

#### W10 Built well, traverse: 7

**Strength.** One mesa on five levels, tied by a lift, bridges, stairs, a
wire, an ore railway and a train that really runs, with trails drawn on the
map as far as your goal. Five or more buildings on Main Street can be walked
into, from the jail to the hotel.

**Weakness.** The mark is a straight line, so indoors and by the river it
leads to a wall. I lost the way in the river under the wharf, where the ladder
back is a long swim off, and I hung on the ranch fences on the horse. To board
the train again you stand by the line for over a minute.

**Evidence.** `up3.jpg`, `uc2.jpg`, `tr1.jpg`, `hd93.jpg`, `ld10.jpg`.

#### W11 Happenings: 8

**Strength.** The raid has three waves and a three minute clock, the Silver
Strike throws a beam of light you see from the ranch, the stage is held up on
the road. Each runs down in front of you and can be lost: I stood too long by
the silver and got Out of time.

**Weakness.** Losing costs nothing and nobody mentions it afterwards. Two of
the eight started while I was busy with something else, and one put its card
in the middle of the fight with Lou.

**Evidence.** `tf0.jpg`, `tf3.jpg`, `tt0.jpg`, `tt9.jpg`, `lr1.jpg`,
`bosses/lou-165.jpg`.

#### W12 Pillars, signature: 9

**Strength.** The game knows what it is: a railway, a ledger of names, a
whistle and a town that will not be counted as stock. The roll call over the
trestle, the lanterns for the dead and the button that lets you answer Here
are things I have not met in another game.

**Weakness.** Its charm lives in the main line. Away from it, the happenings
and the camps could belong to any good Western.

**Evidence.** `qf8.jpg`, `qj2.jpg`, `qj16.jpg`, `te0.jpg`, `du3.jpg`.

### M: Good and fun MMO, 7.8

#### M1 Alive like an MMO: 8

**Strength.** The street has people sweeping, dancing, sitting in the hotel
lobby and talking as you pass; drifters with names and levels ride the roads,
events run on their own clock, and the train keeps its timetable on the map.
After the end the whole town hangs lanterns under a banner that says Welcome
home.

**Weakness.** There are no other players, only drifters written to look like
them, and what they do is walk and say a line. In a raid the hotel guests stay
in their chairs while the shooting goes on round them.

**Evidence.** `td1.jpg`, `tc6.jpg`, `tf1.jpg`, `st1.jpg`, `me4.jpg`.

#### M2 Levels, bands, colours: 8

**Strength.** Levels 1 to 20 over six bands, with the band on every place
card, foe names coloured by the gap, and new skills and gear locks as you
climb. Main quests, kills and pastimes all pay, and I could feel the jump from
8 to 13 to 16.

**Weakness.** The curve leans on the story: with all 13 main quests done and
no side quest I was at the cap, so the side quests pay in money only. A level
17 elite stands beside level 13 men with only a small gold name to warn you.

**Evidence.** `tr1.jpg`, `uc5.jpg`, `lz4.jpg`, `lz5.jpg`, `dg4.jpg`.

#### M3 The hub: 9

**Strength.** Main Street is a true hub: sheriff, gunsmith, store, saloon,
stable, telegraph and hotel, most of them open to walk into, each with a
person who has something to say. The bounty board is a joy: three jobs of
today, wanted posters with woodcut faces, and a railway car you can buy and do
up in five steps. Beside it a paper prints your last quest as its headline.

**Weakness.** Vendors leave their counters, so you chase Fitch along the porch
to trade. Pins and gold marks crowd the town on the map and minimap.

**Evidence.** `st1.jpg`, `td1.jpg`, `tg2.jpg`, `tj6.jpg`, `df2.jpg`.

#### M4 Quests, chat, shops: 8

**Strength.** Accept, track, hand in, talk, buy, sell and fit all work and
share one look. Selling shows what your purse will be after it, a gun is
compared with either of the two you carry, and dearer or odd goods sit under
the glass.

**Weakness.** The quest tracker holds one job, so side work vanishes until you
open the journal. Buying is three taps and a pop-up for each item, and there
is no way to sell all the pelts at once.

**Evidence.** `th1.jpg`, `ti4.jpg`, `ti6.jpg`, `th2.jpg`, `me1.jpg`.

#### M5 Loot and economy: 8

**Strength.** Five rarities, 54 weapons with traits of their own, gun
fittings, dynamite, tonics, hats that show, and money that has somewhere to
go: I sold ore, bought a $2,605 double gun, and the counter offered to cut a
name into it. A list of wants for you and the town keeps the purse useful to
the end.

**Weakness.** The first hour is poor: $53 at the first counter buys nothing on
it. By the end story rewards have outrun the shops, and most kills drop a few
dollars and a hide.

**Evidence.** `ti4.jpg`, `ti6.jpg`, `sh1.jpg`, `tc4.jpg`, `tl0.jpg`.

#### M6 Core loop: 8

**Strength.** Fight, loot, level, talk, new gun, harder place: the loop closes
every few minutes, and the first 15 minutes end on a won siege, level 5 and a
horse. Chapter saves show a hero who is visibly stronger at 8, 13, 15 and 20.

**Weakness.** In the first hour the story pays more than the kills, and a
steady hand is hardly ever in danger until Ma Hobb. There the jump in
difficulty is steep.

**Evidence.** `lz4.jpg`, `lz5.jpg`, `he14.jpg`, play log.

#### M7 Combat is fun: 7

**Strength.** Blade and gun swap by one button and play differently; the dodge
has a perfect window, blades stagger, guns reload and fan, and each hand
weapon brings two skills of its own. Telegraphs are honest: a star at the
muzzle, a ring on the floor, a word on the glass, and a red arrow for a shot
from behind.

**Weakness.** Crowds break the two attackers rule on paper: I counted 3 to 10
roused at once, even if few strike together. Early fights are soft for a
steady hand, and on roofs and decks the blade swings at men it cannot reach.

**Evidence.** `dg4.jpg`, `ec22.jpg`, `he9.jpg`, `ci1.jpg`, play log,
`ud1.jpg`.

#### M8 Movement and mounts: 7

**Strength.** Running is quick, the dodge covers ground, ledges and ladders
are climbed without fuss, and the whistle brings a horse in about three
seconds. You can shoot from the saddle, jump fences, take the train, the lift,
the wire and an ore cart, or let the horse ride to a hitching post.

**Weakness.** The horse takes the shortest way down anything, cliffs included,
and stands in the rock when it stops. On touch it turns wide and hangs on
fence corners, and Dismount fills the prompt slot the whole ride.

**Evidence.** `tq2.jpg`, `tu12.jpg`, `ch4.jpg`, `uc3.jpg`, `cz1.jpg`.

#### M9 Camera controls: 8

**Strength.** Drawing a gun goes to first person at once and holstering comes
back, with the hands, sights and reloads all drawn for it. The frame opens up
on the horse and on roofs, and on a desk right click aims and a second click
lets go.

**Weakness.** The follow camera tips to look straight down when you stand on a
ledge or against a slope, and I was left staring at my own hat for a minute in
Crowe's cavern. Indoors it needs constant help.

**Evidence.** `dr2.jpg`, `tn1.jpg`, `uj4.jpg`, `db0.jpg`,
`src/ui/panels.ts:2831`, `db1.jpg`.

#### M10 Audio (coverage): 8

**Strength.** Coverage only: 39 recorded music and effect files and 640 voice
lines. There are tunes for the street, the canyon, the mine, Boot Hill, the
train, the fight and every boss, beds for street, canyon and storm, and
separate guns, blows, steps and cries.

**Weakness.** The sound itself is ? until Jake listens. The room says nobody
has heard it on a phone, every voice comes from one speech model, and lines
without a recording stay as text.

**Evidence.** `dist/audio`, `docs/v3/build/sound.md`.

#### M11 World systems, return: 6

**Strength.** There are many reasons to come back: three jobs a day on the
board, a rule of the day for the dungeons, 14 pastimes with medals, five sets
of finds, a railway car to do up and a town to pay for. Dust storms roll over
the rim, and the town changes with the story.

**Weakness.** There is no day and no night. The game says it is one long
sunset, so the biggest world system on this list is missing by choice, and
weather is dust or no dust.

**Evidence.** `src/render/atmosphere.ts`, `tj4.jpg`, `open-a.jpg`, play log,
`df2.jpg`.

#### M12 Verdict: 8

**Strength.** Yes. The last hour lands harder than most full games in the
genre: the coach over the trestle, the names, the lanterns, the button that
says Here, then a street full of people you brought home and a roll of their
names. I would start a second zone by the same hand tonight.

**Weakness.** What would hold me back is wear in the middle: crowded fights in
red fog, a camera that loses the hero, and long walks back after a death in
the mines.

**Evidence.** `qf8.jpg`, `qk3.jpg`, `td1.jpg`, `td9.jpg`, `uf3.jpg`.

### A: Well animated, detailed, 7.2

#### A1 Hero model: 8

**Strength.** The three drifters are proper characters with their own build,
hair and clothes, and gear shows: duster, vest and bowler early, then brass
shoulder plates, a miner's cap and a slung rifle by level 20. The close-up at
the roll call holds up to a full screen face.

**Weakness.** The brown boots read as bare feet under the duster at phone
size, and with the coat on the hero is one yellow block. Hats hang off the
back in fights and hide the head, and the long coat cuts through the legs in a
wide stance.

**Evidence.** `qj17.jpg`, `qa20.jpg`, `hc2.jpg`, `dc9.jpg`, `front-who.jpg`.

#### A2 Hero motion: 7

**Strength.** The run has weight and changes with slope, the roll reads, the
hero climbs ladders, hauls up on ledges, sits a horse and steadies in a cart.
Standing still on a train roof she braces against the wind.

**Weakness.** Starts and stops are quick rather than graceful, and she slides
a little when turned on the spot. She will run on the spot against a wall, and
some stances spread the legs too wide.

**Evidence.** `op-b2.jpg`, `tp4.jpg`, `uc2.jpg`, `ub1.jpg`, `tk4.jpg`.

#### A3 Combat animations: 7

**Strength.** The maul comes down with real weight, the lever gun is worked
with the hand, and hits stop the frame for a moment. Blades leave a clean
trail and beaten men drop, kneel or fold.

**Weakness.** Attack buttons still fire when nobody is in reach, so the hero
swings at the air on roofs and ledges. The first person arms are thick plain
sleeves, and one hand hangs open in front of you while wading.

**Evidence.** `ha12.jpg`, `hb1.jpg`, `qe12.jpg`, `hd93.jpg`, `ee4.jpg`.

#### A4 Enemy models: 8

**Strength.** The Silver Queen is a real monster, plated and huge against the
train. The Deacon, Bess, Ma Hobb in her copper apron and the stovepipe
bruisers all read by outline alone, and the wyrms and crawlers are clearly
from the same hand.

**Weakness.** The rank and file share a body and a few coats, so at phone size
you tell a rifleman from a cutthroat by the label. Hobb's face is close to a
caricature.

**Evidence.** `qe7.jpg`, `qe6.jpg`, `dk2.jpg`, `ha10.jpg`, `he5.jpg`.

#### A5 Enemy animations: 7

**Strength.** Wind-ups are clear and long enough: the star at the muzzle, the
maul held high, the Deacon's raised arm before the bell. Bodies fall by the
blow, and beaten men sit down and give up.

**Weakness.** The Queen's heavy body slides more than it coils in the close
shots, and men at range stand still while they wait for their turn to fire.

**Evidence.** `ec22.jpg`, `dk3.jpg`, `dg3.jpg`, `qf9.jpg`.

#### A6 NPC models: 7

**Strength.** The named people are easy to know again: Ada and her book, Sam
and his whistle, Sato, Mags, Amos, the Deacon. Each has a face, a coat and a
job that fit.

**Weakness.** The sixty in the line share a few bodies and faces in new
colours, and two people standing side by side can be twins. In close-up some
eyes stare past you and mouths are hard, most of all on Mags and Amos.

**Evidence.** `qi2.jpg`, `qi7.jpg`, `qi13.jpg`, `sd11.jpg`, `ha10.jpg`.

#### A7 NPC animations: 7

**Strength.** People lean, work, hammer, take off their hats and answer when
their name is read, and passengers carry luggage along the platform after the
end. Talks have cuts, gestures and lip movement.

**Weakness.** Some poses clash: a hand goes through a chest or a hat in the
roll call, and after the ending I came back to play standing inside Sato.

**Evidence.** `qi7.jpg`, `qi12.jpg`, `qk5.jpg`, `qk11.jpg`.

#### A8 Mounts and creatures: 7

**Strength.** The bay is a proper horse: tack, saddlebags, a mane that moves,
and she stands beside you on the rider page. Steers, coyotes, snakes, bats,
vultures and the wyrm family all move in their own way, and the Queen is the
best creature in the game.

**Weakness.** In the gallop seen from behind the legs look short in their
stride, and she parks across the lens when she comes to a whistle. Bats and
vultures are more nuisance than animal.

**Evidence.** `tl0.jpg`, `tq2.jpg`, `ts0.jpg`, `ub3.jpg`, `qe7.jpg`.

### U: UI and HUD, 7.1

#### U1 Title screen: 8

**Strength.** The title is a wide painted street at dusk with a plain serif
name, one New game button and a Continue that says your horse is saddled.
Three drifters stand under Who is it? and one tap starts the story.

**Weakness.** It is a still. For a game with this much movement, a drifting
camera or smoke would sell it better.

**Evidence.** `title-p.jpg`, `title-cont.jpg`, `front-who.jpg`.

#### U2 Loading screen: 7

**Strength.** The load bar sits on the title picture, in the game's own brass,
with short lines such as Raising Brasscap and Lighting the lamps. From New
game to play took 6.6 s on a warm cache.

**Weakness.** It is one picture and one bar, with no tip or art of the place
you are going to. The room's own figure for a slow line is 42 s, and there is
nothing more to look at in that time.

**Evidence.** `load-0.jpg`, `load-1.jpg`, `load-2.jpg`.

#### U3 HUD: 7

**Strength.** Quiet by default: one line of quest with an arrow, a minimap,
and four or five faint buttons that wake when they matter. Health, ammunition
and the boss bar come with a fight and go again.

**Weakness.** The frame counter breaks the calm all game long. In a heavy
fight the red edge, Get clear, the boss's line, a boss bar and a foe bar all
stack in the top half, and the distance tag prints over the boss bar.

**Evidence.** `qi1.jpg`, `dk4.jpg`, `dm27.jpg`, `hb6.jpg`, `ee4.jpg`,
`lb5.jpg`, `da0.jpg`.

#### U4 HUD on the phone: ?

**Strength.** Not scored, as the rule says. Measured in emulation: see the
notes on layout at the top. Seven thumb controls at most in a fight, all
icons, all in fixed places in both orientations.

**Weakness.** Not scored. The result card, the timer card and Get clear sit in
the middle of the screen, against the rubric's own rule, and the glass was not
tried on a real phone.

**Evidence.** `tf0.jpg`, `lf_2.jpg`, `ub1.jpg`, `dg_0.jpg`.

#### U5 HUD on desktop: 8

**Strength.** A full desk layout and not a stretched phone: a hot bar of eight
to thirteen slots with keys and counts, health with numbers, level and
experience line, purse, big round minimap, quest line under it, and six
windows each with its key. Right click aims, and the windows open in two panes
in the middle of the screen.

**Weakness.** In a quiet moment health and the bar fade right out, which
leaves a wide screen with only a map and one line. Settings offer no picture
choices but the frame counter, and the talk window is a large empty page.

**Evidence.** `da0.jpg`, `da1.jpg`, `dg_0.jpg`, `db2.jpg`, `db6.jpg`,
`db7.jpg`.

#### U6 Minimap: 7

**Strength.** A round brass minimap with the road, the river, the train and
rings for foes, turned to your heading, with the place name under it. It turns
to a cave plan below ground and opens the big map at a tap.

**Weakness.** It is small and brown on brown, so on a bright wall only the
arrow reads. It leaves the screen when a gun is drawn, which is when you most
want to know who is behind you.

**Evidence.** `dc10.jpg`, `ec26.jpg`, `qc1.jpg`, `dg1.jpg`.

#### U7 Maps: 8

**Strength.** A hand drawn map of the mesa with tabs for rim, ledges, floor
and below, fog with question marks, a dotted route to the goal, a full legend,
and place cards with level, distance and Ride to. You can plan a whole evening
on it.

**Weakness.** Capped at 8, as a single zone. At phone size pins crowd round
the town, and a height you cannot walk straight up looks like open ground.

**Evidence.** `me0.jpg`, `ma0.jpg`, `ma1.jpg`, `si3.jpg`, `tr1.jpg`,
`lb0.jpg`.

#### U8 Character, inventory: 7

**Strength.** Outfit shows nine slots with real item pictures and a figure to
turn, skills are a page of their own, and the bags show compare arrows and
level locks. All of it uses the same leather and paper.

**Weakness.** The portrait comes up empty for about a second, and on a desk it
once showed only a necktie in the air. Item names wrap to three lines in
portrait, and the stats sit below the fold.

**Evidence.** `me3.jpg`, `me2.jpg`, `si1.jpg`, `tl0.jpg`, `db3.jpg`.

#### U9 Quest HUD and log: 8

**Strength.** One line at the top left with an arrow always says the next
thing to do, and in a boss fight it becomes the rule of the fight, such as
Rope her tender, or leap when the gap is small. The journal keeps the story,
side jobs and wants apart.

**Weakness.** The arrow points straight at the goal, not along the path, so
inside the butte and by the river it leads you into a wall. In first person
the only pointer left is a small distance tag at the edge.

**Evidence.** `ee7.jpg`, `dm27.jpg`, `dg6.jpg`, `hd0.jpg`, `me1.jpg`.

#### U10 Chat and shop UI: 7

**Strength.** Buy, Sell and Fit gun are three tabs, prices you cannot pay are
red, and a green number says how much better a gun is. Talk is a log with
quick replies, a ledger tab and a badge that counts only lines meant for you.

**Weakness.** In a town of ten people the talk log fills with one line barks,
and most of it is not worth opening. There is no sell all, so a bag of pelts
is sold row by row.

**Evidence.** `si0.jpg`, `si1.jpg`, `sh1.jpg`, `me4.jpg`, `ti4.jpg`,
`df2.jpg`.

#### U11 Hints, no dev chrome: 4

**Strength.** Hints come once, in plain words and at the right moment: jump,
parry, climb back up by the ladder. None comes back to nag.

**Weakness.** A green line with frame rate, worst frame, script time and the
pixel size sits at the bottom left for every player, on the plain address, all
game long. It can be switched off in Settings, but it is on by default and it
is in nearly every capture here.

**Evidence.** `op-b2.jpg`, `qi1.jpg`, `src/ui/panels.ts:456`.

### P: Polished, no slop, 6.7

#### P1 No placeholder: 6

**Strength.** No stencils, grey walls or missing art in anything I met: every
shop, sign, tool and camp is made for its place, and the item pictures match
the models.

**Weakness.** Some pieces are bare shapes next to rich ones: the chest is a
flat orange box with two black lines, the silver seam is a pile of boxes, and
boulders and cave spikes are plain many-sided lumps. They stand out because
the walls behind them are so good.

**Evidence.** `ci1.jpg`, `mo0.jpg`, `qd95.jpg`, `qe12.jpg`, `tv1.jpg`,
`to2.jpg`, `tt0.jpg`, `lf_4.jpg`.

#### P2 No slop: 7

**Strength.** One hand across the whole game: lettering, brass, paper, colour
and voice agree from the title to the last banner. The writing is far better
than the genre needs.

**Weakness.** The frame counter, a hero standing inside Sato after the ending,
and hands through hats in the roll call are the kind of slips that show at the
best moments.

**Evidence.** `qk5.jpg`, `qi12.jpg`, `qi1.jpg`, `st1.jpg`.

#### P3 Every m2 polished: 6

**Strength.** Places you are led to hold up from every side, and the canyon
walls stay detailed as you ride down past them.

**Weakness.** Go off the line and it thins: bare slopes above the river, soft
square rocks, a ground texture that repeats. Turning the camera near a wall
often gives a screen of plain wall.

**Evidence.** `hd93.jpg`, `mo2.jpg`, `ch5.jpg`, `dh2.jpg`.

#### P4 Physics works: 6

**Strength.** Bodies fall and settle well, decks break under you, the train
carries you without a jitter, and you can swim, wade and be hauled out.

**Weakness.** A horse slid down a cliff of about 100 m with no harm and stood
half in the rock at the foot. The camera cuts through walls, posts and the
Queen, and the hero overlaps people in talks and after scenes.

**Evidence.** `ch4.jpg`, `ch6.jpg`, `qg7.jpg`, `qk5.jpg`, `he12.jpg`.

#### P5 Stability: 7

**Strength.** Well over an hour of game clock over a dozen restarts and
chapters, with no crash, no fall out of the world, and no page error but a
missing favicon. A run saves itself, a kept save came back whole, and Unstuck
really works: first a nudge, then the hitching post.

**Weakness.** A talk with Ada was cut off when the train ran me down on the
line. On a desk the rider page showed the horse and, where the hero should
stand, only her necktie hanging in the air. I ran none of the test suites, as
the Mac was under heavy load.

**Evidence.** `tb2.jpg`, `hd93.jpg`, the browser's console, `db3.jpg`.

#### P6 Frame rate: ?

**Strength.** Not measured. The fixed clock tool draws at any speed, so its
frame counter says nothing, and the Mac was busy.

**Weakness.** The room's own notes say about 32 frames a second on a simulated
phone, and that nobody has run it on an iPhone yet.

**Evidence.** `NEXT.md`.

#### P7 Sanity check of done: 8

**Strength.** Four deaths, all clean: Gone to Boot Hill, then up at the Halt
in about four seconds, or hauled back aboard the train in the middle of the
Queen fight with her health kept. The end is a true zone complete: the roll
call, the banner over Main Street, then a street fair under a sign that says
Welcome home and a roll of everyone you saved.

**Weakness.** Die in the Pump House and you are put up at the first station,
at best a fast ride and the ore cart away from the fight. I played quests 1 to
4 unaided from a fresh profile and the rest from chapter saves, so no single
run to the end was seen. The room's own record says the same: its two bot runs
of the whole story were each done in two legs, and none on this release.

**Evidence.** `hb9.jpg`, `qf13.jpg`, `qk4.jpg`, `docs/v3/build/whole-run.md`,
`td1.jpg`, `te0.jpg`, `uf2.jpg`, `uf3.jpg`.

## W9 timings, first 900 s

Unaided, fresh profile, game clock. The bar is a notice per 20 to 40 s,
an interaction per 1 to 2 min, a set piece per 5 to 15 min.

| Kind        | Count | Pace seen                                  |
|-------------|------:|--------------------------------------------|
| Notice      |   ~45 | every 10 to 25 s; slower from 593 to 730 s |
| Interaction |    22 | first at 12 s; longest gap about 80 s      |
| Set piece   |     6 | first at 0 s; longest gap about 230 s      |

| Time       | What happened                                        |
|------------|------------------------------------------------------|
| 0–38 s     | Set piece: train roofs in a dust storm, first fight  |
| 38–64 s    | Set piece: arrival scene and title card              |
| 66 s       | Sato on the bench at the Halt                        |
| 87–136 s   | Set piece: the lift up the canyon wall               |
| 149–194 s  | Amos, sign the book, Dandy Jim shoots your hat off   |
| 195–266 s  | Ada, the badge, Fitch lends a gun                    |
| 296–322 s  | Coyotes on the road, gun drawn, first person         |
| 367–466 s  | Set piece: bottles against Amos, then rustlers       |
| 477–547 s  | A rare snake, level 3, walk home beside Amos         |
| 549–569 s  | Set piece: the scene on the rim                      |
| 593–730 s  | The quiet stretch: Ada, reward, shop, side jobs      |
| 730–797 s  | A stage held up on the road, the Longrope bridge     |
| 806–900 s  | Set piece: siege of the Lazy K, the bay, the chase   |

## Top five strengths

1. **The story line.** Thirteen quests about people being counted as
   stock, with turns you act in, and an ending that reads their names
   and lets you answer Here. (W3, W12)
2. **The bosses.** Five of the seven change the ground under you, and
   each tells you its rule in one line. (W5)
3. **The first fifteen minutes.** Something new every 10 to 25 seconds
   and six set pieces, with room to breathe. (W1, W9)
4. **Main Street.** Open houses, a board with jobs of the day, a paper
   that prints what you did, and a town that grows to a fair. (M3, M1)
5. **One hand everywhere.** Rock, light, brass, lettering and writing
   agree from the title to the credits, in all three layouts. (G1, U7)

## Top ten gaps

Ranked by how much a fix would raise the world and the fun (W and M).

1. **Finished boss moments are switched off.** Crowe's boiler, the ride
   on Old Thunder and Bess's side fight are in the build and work in
   the room's own tool. Turn them on. (`src/game/boss-on.ts`) (W5)
2. **Crowds and red fog.** Three to ten foes are roused at once, and in
   heavy fights the red edge, the ring and Get clear cover the phone
   screen you need to read. (M7, G6, U3)
3. **Where you wake up.** Die in the Pump House, or under Ma Hobb's
   wharf, and you stand at the first station, far from the fight; at
   best a fast ride and the ore cart again. Crowe and the Queen already
   do it right. (M6, W10)
4. **The camera in tight places.** It cuts through walls and the Queen,
   tips straight down at your hat, and turns posts to dots. (M9, G4)
5. **No day and night.** One sunset for 20 levels, and weather that is
   only dust. (M11)
6. **Dead time on the line.** Over a minute waiting for a train to come
   round, and 88 seconds of dark tunnel before the Queen. (W10, W5)
7. **The horse.** It slides down cliffs, stands in rock and hangs on
   fences, and the races draw no line between gates. (M8, W7, P4)
8. **Finds that pay little.** A plain box with $13 in it at level 20,
   and few hints that a find is near. (W8)
9. **The quest mark is a straight line.** In the butte, the river and
   the mines it points into a wall. (W10, U9)
10. **The extras stop growing.** At level 20 the raid sends level 10
    men, and a lost happening is never spoken of again. (W6, W11, M1)

## Fix first

No row in P scored 0 to 2, and no mechanic I tried is broken outright.
Still, before anything else:

- **Turn the frame counter off by default** (`fps: true`,
  `src/ui/panels.ts:456`). It is on every player's screen, all game.
- **The horse on cliffs:** about 100 m down with no harm, and left
  half in the rock (`ch4.jpg`, `ch6.jpg`).
- **The camera inside the Queen** for seconds of the last fight
  (`qg7.jpg`).
- **The hero stands inside Sato** when play comes back after the ending
  (`qk5.jpg`), and only her necktie shows on the desktop rider page
  (`db3.jpg`).
- **Plain pieces:** the chest, the silver seam, boulders and cave
  spikes (`tv1.jpg`, `tt0.jpg`, `to2.jpg`, `lf_4.jpg`).

## Verdict

Yes, this is a fun MMO zone at the bar, and in story, bosses and its
first hour it goes past it. It has a voice, a town worth coming back
to, and an ending I will remember. What keeps it from the top is wear
in the middle: crowded fights under a red screen, a camera that loses
the hero, long ways back after a death in the mines, and one endless
evening. Two of its best boss moments sit finished behind a switch, and
a developer's frame counter sits in front of every player. How it
sounds, how it feels under a thumb and how it runs on an iPhone are
still open.

```json
{"zone": "Brasscap Mesa", "side": "cleanroom",
 "sha": "5244717b24a7ae473d43e263707be811fadf1738",
 "author": "opus",
 "scores": {"G1": 8, "G2": 7, "G3": 8, "G4": 7, "G5": 7, "G6": 8, "W1": 9, "W2":
  9, "W3": 9, "W4": 8, "W5": 8, "W6": 8, "W7": 8, "W8": 6, "W9": 9,
  "W10": 7, "W11": 8, "W12": 9, "M1": 8, "M2": 8, "M3": 9, "M4": 8,
  "M5": 8, "M6": 8, "M7": 7, "M8": 7, "M9": 8, "M10": 8, "M11": 6,
  "M12": 8, "A1": 8, "A2": 7, "A3": 7, "A4": 8, "A5": 7, "A6": 7, "A7":
  7, "A8": 7, "U1": 8, "U2": 7, "U3": 7, "U4": null, "U5": 8, "U6": 7,
  "U7": 8, "U8": 7, "U9": 8, "U10": 7, "U11": 4, "P1": 6, "P2": 7, "P3":
  6, "P4": 6, "P5": 7, "P6": null, "P7": 8}}
```
