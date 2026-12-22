# Driftwood Isle (V3): zone review, Opus draft

> Written by: Claude (Opus 5.6)

- **Zone:** Driftwood Isle. **Side:** clean room. **Repo:**
  driftwood-clean-room, read only through the prepared scratch copy.
- **SHA:** a7e9b133 (round 3, after the V3 run). **Author:** opus. **Date:**
  2026-12-22.
- **Launch:** `node node_modules/vite/bin/vite.js preview --host 127.0.0.1
  --port 5463 --strictPort` in the prepared `src/`. Worked first time. Story
  bot: `node tools/bots/road.mjs --form portrait`, with my browser session
  name put into the scratch copy. Worked.
- **Scores seen:** none of this zone. `NEXT.md` says the aim is 9 in every
  row, and `V3.1.md` names rows an earlier reviewer wanted more from, without
  numbers. I read both after my first play.
- **Evidence paths** are under `tmp/zone-review/driftwood-r3-cleanroom-opus/`;
  bare picture names are in its `shots/` folder. Names starting `s-` are
  contact sheets. No media package was supplied, so every picture is mine or
  the bot's.

## How I played

- **By hand, unaided, real touch or mouse input:** the first 18.5 minutes from
  a fresh profile in portrait (quests 1 to 4, Old Pincer, Swift Admiral Gull,
  Rustjaw, two side quests, the shop, every screen), then landscape to the
  lighthouse and part of quest 5.
- **By hand from bot saves:** the manta ride and dive (portrait), Captain
  Scuttle (desktop), the sail, whirlpool and Admiral Maw (landscape, lost
  once, won in 82 s), Old Hunger and the ending (portrait), and life after the
  ending.
- **Hand means scripted input:** I sent real key, mouse and touch events
  through small helper scripts and looked at the frames. The game was frozen
  between my commands, so idle time does not count.
- **Debug help, declared:** teleport to reach the Dry Deep floor, Port
  Barnacle, the pirate deck, far regions and finds; the ring race started
  (twice) through the game's own event hook; and Old Hunger's health set to
  49.9 % once to pass the flood phase I had lost three times. I also fell once
  before engaging him and once in the last phase. His tentacle phase and last
  phase I won by hand.
- **By bot:** the whole story, portrait phone size, 60 Hz stepped clock, no
  forged save, in three legs from its own saves. The first leg was killed by
  an outside cause, the second stalled in Port Barnacle harbour, the third
  reached the ending.
- **Fights by hand per band:** 1-3 crabs and Old Pincer; 4-6 raiders and
  Rustjaw; 7-9 cutthroats at Turtle Rock; 10-12 coral golem and Scuttle; 13-15
  Maw; 16-18 hollow stalkers; 20 Old Hunger.
- **Side activities by hand:** Feeding Frenzy, Race the Tide, the Flying-Fish
  Race (lost and won), a vista, a bottle, a shell, a chest, the bounty board.
  The skull riddle I read but did not solve.
- **Not checked:** the easy and hard settings and the second and third
  first-person feels exist in the menu, but I played only the defaults. The
  two bosses Cindermaw and the Pearl Warden I saw through the bot only.

## Scores

| Category                   | Score | `?` |
|----------------------------|------:|----:|
| G: Graphics                |  8.17 |   0 |
| W: Good zone and content   |  8.08 |   0 |
| M: Good and fun MMO        |  8.00 |   0 |
| A: Well animated, detailed |  8.00 |   0 |
| U: UI and HUD              |  7.90 |   1 |
| P: Polished, no slop       |  7.50 |   1 |
| **Overall**                |  7.94 |   2 |

### G: Graphics (8.17, 0 `?`)

| Id  | Criterion                   | Score |
|-----|-----------------------------|------:|
| G1  | Look and feel               |     9 |
| G2  | Detail of the zone          |     8 |
| G3  | Light and image             |     8 |
| G4  | Composition                 |     7 |
| G5  | Biomes look distinct        |     9 |
| G6  | Effects                     |     8 |

**G1 Look and feel: 9**

Strength: One confident ink-and-cel style holds from the storm opening to the
last supper: painted clouds, a ringed planet, bold outlines, saturated sea. It
reads like Wind Waker grown up, not like a copy. The Dry Deep, a land under a
hanging sea, is a second wow of the same strength.

Weakness: The loading art is an older, faceted look that the game no longer
has. Long swims through open water fall back to plain blue.

Evidence: `s-open.jpg`, `s-33.jpg`, `s-64.jpg`, `s-50.jpg`

**G2 Detail of the zone: 8**

Strength: Port Barnacle has bunting, stalls, cranes, timber houses with lit
windows and flower boxes on every side. Beaches and slopes are thick with
palms, broad leaves and red flowers. Lanternroot and the forge are dressed as
fully as the first island.

Weakness: Seabed between landmarks is thin during the dive. Some cliff and
floor faces are large flat planes when the camera gets close.

Evidence: `s-64.jpg`, `333-lantern.jpg`, `310-*.jpg`, `s-60.jpg`

**G3 Light and image: 8**

Strength: Dawn, noon, dusk, night and storm each have their own palette, and
long warm shadows sit under people and props. Lit windows, the lighthouse beam
and light shafts through the sea ceiling do real work. Maelstrom Keep and the
forge are lit as places, not just tinted.

Weakness: In boss fights the image can go very dark or wash to white with
impact flashes. Night on the camp beach is flat on faces at a distance.

Evidence: `s-58.jpg`, `s-65.jpg`, `s-37.jpg`, `391a.jpg`

**G4 Composition: 7**

Strength: Views from the road are framed: the Crown Stones, lighthouse and
Emberpeak anchor almost every horizon. Cutscenes frame faces and hands well,
and trees between camera and hero fade out. The ending is composed shot by
shot.

Weakness: The camera fails in the big fights. Inside Old Hunger the portrait
frame is often one flat blue or pink wall; Rustjaw and Scuttle also put
planks, rigging or the boss at the lens.

Evidence: `s-45.jpg`, `s-46.jpg`, `s-48.jpg`, `s-20.jpg`, `s-37.jpg`

**G5 Biomes look distinct: 9**

Strength: Every region reads at a glance: palm camp, white port, red volcano,
mushroom village, bone dunes, blue crystal quarry, purple spider hollow, pearl
palace. Shape, colour and light all change, above and below the sea. I toured
six far regions in one minute and never confused two.

Weakness: The small surface islets share the same rock and grass kit. The
shallow reefs look alike.

Evidence: `s-56.jpg`, `s-33.jpg`, `s-34.jpg`, `395-palace.jpg`

**G6 Effects: 8**

Strength: Foam, wakes, caustics, rain, lightning and waterspouts all match the
drawn style. Hits have chunky sparks, rings, white flashes and big numbers.
The whirlpool ride is the best effect in the zone.

Weakness: The event beacon shows as a pale column with a hard vertical edge
when you are near it, covering up to a third of the screen. The ink and hit
flashes pile up in the final boss until nothing reads.

Evidence: `s-39.jpg`, `s-37.jpg`, `034a.jpg`, `402-9.jpg`

### W: Good zone and content (8.08, 0 `?`)

| Id  | Criterion                   | Score |
|-----|-----------------------------|------:|
| W1  | First five minutes          |     9 |
| W2  | Zone depth                  |     9 |
| W3  | Zone quests                 |     9 |
| W4  | Zone enemies                |     8 |
| W5  | Special bosses              |     8 |
| W6  | Combat activities           |     7 |
| W7  | Non-combat activities       |     8 |
| W8  | Exploring pays              |     8 |
| W9  | Density and flow            |     8 |
| W10 | Built well                  |     6 |
| W11 | Happenings                  |     8 |
| W12 | Its own pillars             |     9 |

**W1 First five minutes: 9**

Strength: It opens in a storm at sea, voiced, and washes you ashore with one
goal: find your sister. By 1:40 I had talked, fought, levelled and met the
first ambush; by 2:30 an event was running. The marker and tracker always gave
one next step.

Weakness: The first event beacon broke the picture while I stood in it. Three
planks on a beach is a plain second quest.

Evidence: `log/play1.txt` clock 0-300, `s-open.jpg`, `s-5.jpg`

**W2 Zone depth: 9**

Strength: 37 named places on two layers, for levels 1 to 20, with six story
bosses and optional ones. The seabed is a full second map with its own town,
not a cave. The bot's story alone passed 29 of them, and the ones I visited
each had a purpose.

Weakness: Several outer islets are one chest and one view. The dive down is
long and empty.

Evidence: `392b.jpg`, `s-56.jpg`, `s-33.jpg`, `310-*.jpg`

**W3 Zone quests: 9**

Strength: Thirteen main quests tell one story with a turn, a confession, a
villain with a reason and an ending that lands. Allies you helped return,
voiced, in the last fight. Side quests are funny and short, and the writing is
the best of any part here.

Weakness: Some steps are plain errands (planks, nets, three lanterns). When
all is done the log only says to look for marks, with no pointer to the boss
echoes.

Evidence: `s-50.jpg`, `s-45.jpg`, `log/run-r3.log`, `391b.jpg`

**W4 Zone enemies: 8**

Strength: 39 creatures on the bounty list, several per band, with Swift,
Frenzied and Warded variants that change the fight. Raiders, golems, bone
hounds, stalkers and gulls need different spacing. Old Pincer at level 3 was a
true soft gate: he beat me three times.

Weakness: Some elites are hollow: Swift Admiral Gull died in about six
seconds. Pirates repeat a lot across the middle levels.

Evidence: `392a.jpg`, `s-34.jpg`, `s-57.jpg`, `log/play1.txt` clock 203-411

**W5 Special bosses: 8**

Strength: Each boss is a set piece in its own arena: a drained wreck, a
sailing ship, a keep under a whirlpool, the throne itself. Old Hunger has
three real phases and keeps your progress when you fall. Mid-fight story lines
make Maw and Scuttle people, not health bars.

Weakness: The camera spoils the largest moments. Old Hunger's flood phase beat
me three times running, food is not refilled for a retry, and nothing on
screen says his tentacles are the target.

Evidence: `s-37.jpg`, `s-39.jpg`, `s-41.jpg`, `s-45.jpg` to `s-50.jpg`

**W6 Combat activities: 7**

Strength: Raids, the Feeding Frenzy, ambushes, lone elites, a lamp to defend
and boss echoes after the story all exist and differ. Raids name a town and
count kills. The Echo of Captain Scuttle was waiting at Skull Cove as
promised.

Weakness: No arena or wave trial you can choose to enter. The bounty board
only pays for first kills, so it is a trophy list, not contracts. A raid is
cancelled when a boss starts nearby.

Evidence: `393a.jpg`, `394b.jpg`, `log/play1.txt` clock 150, 538

**W7 Non-combat activities: 8**

Strength: I sailed the Flying-Fish Race, lost it once and won it once; it is a
proper little event. The harpoon is also a grapple, ziplines cross islands,
Skimmer the manta dives through the sea floor. There are tide bells, a
three-lever skull riddle and ten vistas.

Weakness: The race has no arrow to the next ring, so it can be off screen with
no hint. A vista is only a notice: no camera move, and at Kraken's Teeth a
rock stood in the view. Race the Tide has a frozen clock.

Evidence: `s-58.jpg`, `s-59.jpg`, `398a.jpg`, `394b2.jpg`, `120-*.jpg`

**W8 Exploring pays: 8**

Strength: 24 letters from Marin in bottles, 40 golden shells, 16 caches, 10
vistas and many chests, all counted in one Finds page. Vistas mark nearby
finds on the map. The letters are funny and add to the story.

Weakness: The story path never crosses them: after the bot's whole story the
page still read 0 of 24, 0 of 40, 0 of 10 and 0 of 16. Chest rewards are
mostly coins and pearls.

Evidence: `392b.jpg`, `393b.jpg`, `394a2.jpg`, `394d2.jpg`

**W9 Density and flow: 8**

Strength: About 34 new things in the first 15 minutes, one per 26 s, with
seven set pieces. It ebbs well: sail, land, fight, climb, storm, quiet town.
Walking stretches never went past about 20 s without something.

Weakness: Long single fights fill the gaps: Old Pincer took over three minutes
with losses. Events sometimes stack toasts on top of quest banners.

Evidence: W9 table below; `log/play1.txt`

**W10 Built well: 6**

Strength: Stairs, ropes, lifts, ziplines and boat docks give several ways
everywhere, and swimming is always a way out. Discovery names flow in a
sensible order. Most legs were clean.

Weakness: Guidance is the weak system. The marker pointed through a hut at
Stiltwick, straight through the harbour wall at Port Barnacle, and at a wall
for 24 s after Maw; the lighthouse path text flipped back and forth for 75 s.
The story bot was stuck 420 s in that harbour.

Evidence: `120-*.jpg`, `s-38.jpg`, `s-41.jpg`, `s-22.jpg`,
`road/r2-012-stop.jpg`

**W11 Happenings: 8**

Strength: Seven kinds, each with a timer, a tally and a real fail branch. I
saw won and lost results, and the Finds page keeps the record. A light column
marks them from afar and other sailors call them out in chat.

Weakness: The column looks broken up close. Starting a boss wipes the event
for everyone, and losing costs nothing but the reward.

Evidence: `s-59.jpg`, `392b.jpg`, `s-5.jpg`, `log/play1.txt` clock 150-857

**W12 Its own pillars: 9**

Strength: The sea that leaves, and the land beneath it, is a true signature
and every system uses it. Falling through the sea floor into a sky made of
water is a moment people will describe to friends. The supper at the end pays
off the first scene.

Weakness: The tide is less of a threat than it promises, because its clock
stops during the Rustjaw step.

Evidence: `s-33.jpg`, `s-50.jpg`, `log/play1.txt` clock 586, 1070

### M: Good and fun MMO (8.00, 0 `?`)

| Id  | Criterion                   | Score |
|-----|-----------------------------|------:|
| M1  | Feels alive like an MMO     |     8 |
| M2  | Levels and bands            |     8 |
| M3  | A hub                       |     8 |
| M4  | Quest, chat, shop systems   |     8 |
| M5  | Loot and economy            |     7 |
| M6  | Core loop                   |     8 |
| M7  | Combat is fun               |     8 |
| M8  | Movement and mounts         |     8 |
| M9  | Camera controls             |     9 |
| M10 | Audio (coverage)            |     8 |
| M11 | World systems and return    |     8 |
| M12 | Verdict                     |     8 |

**M1 Feels alive like an MMO: 8**

Strength: Named adventurers sail, fight, chat and react to what is happening
near you, with their level and class shown. Boats and the pirate ship cross
the horizon on their own business. Events start and end without you.

Weakness: It is a small cast of eight, and chat is six quick replies with no
free typing. In the port square people mostly stand at their posts during the
day.

Evidence: `110-chat.jpg`, `s-35.jpg`, `s-64.jpg`, `s-65.jpg`

**M2 Levels and bands: 8**

Strength: Bands are clear by place and the main path keeps pace: the bot ended
at level 19 to 20 with no grind. Level numbers and bar colours show danger,
and the log gives each quest a level.

Weakness: With side quests I was three levels ahead by the lamp, which softens
the middle. Colour meaning is never explained.

Evidence: `391b.jpg`, `log/run-r3.log`, `s-35.jpg`, `s-34.jpg`

**M3 A hub: 8**

Strength: Four home towns with vendors, fires, quest givers and jokes.
Castaway Camp has the bounty board and, after the ending, Marin living in it.
Port Barnacle is a real harbour town.

Weakness: One board in the whole zone, and it only pays out. Later hubs have
fewer reasons to return to than the first.

Evidence: `390-after.jpg`, `393a.jpg`, `340-port.jpg`, `333-lantern.jpg`

**M4 Quest, chat, shop systems: 8**

Strength: Accept, track, turn in, buy, sell and use all worked the first time
by touch, and accepting and tracking also by mouse. The quest card shows
rewards before you accept. Selling junk has per-item and sell-all buttons.

Weakness: Buying is one tap per item with no quantity. Tapping outside the
button does not advance talk.

Evidence: `104.jpg` to `108-sold.jpg`, `341-1.jpg`, `103.jpg`

**M5 Loot and economy: 7**

Strength: Weapons with different feels, charms, boat parts and food give real
choices. Early coins matter and drops are readable. Boss drops grow your
blade.

Weakness: Money loses its point: the end save holds 5,700 sand dollars. Most
drops are plain junk to sell, and I saw no late sink that could use that
purse.

Evidence: `105-shop.jpg`, `322-bag.jpg`, `s-50.jpg`, `390-after.jpg`

**M6 Core loop: 8**

Strength: Fight, level, new weapon, harder place works from the first crab. My
first 15 minutes ended on Rustjaw, a true payoff. Titles and level banners
land often.

Weakness: Coins drop out of the loop late. Repeat deaths cost only time and
food, and food runs out at the worst moment.

Evidence: `log/play1.txt` clock 0-1076, `125-win.jpg`

**M7 Combat is fun: 8**

Strength: Combos, a heavy, a whirl, guard breaks, perfect dodges and
finishers, with ground telegraphs and off-screen arrows. Timed play did twice
the damage of mashing against Rustjaw. Each weapon and boss asks for something
different.

Weakness: Rustjaw is long if you mash (13,500 health). When the camera is
inside a boss you cannot see the telegraph that kills you. Seven coconuts gone
means a bare retry.

Evidence: `s-20.jpg`, `s-37.jpg`, `s-41.jpg`, `s-48.jpg`

**M8 Movement and mounts: 8**

Strength: Running, sprint, double jump, glide, climbing, swimming, grapple and
ziplines all chain. The Sandpiper comes to a whistle and is quick; Skimmer is
fast at about 25 m/s. The whirlpool ride is a joy.

Weakness: The boat needs a wide turn and gives no hint of it, so I circled a
ring for a minute. In Port Barnacle the whistle can bring it to a pocket
behind the wall.

Evidence: `s-39.jpg`, `s-59.jpg`, `302-*.jpg`, `s-38.jpg`

**M9 Camera controls: 9**

Strength: Right-click aim is a toggle, checked: one click in, still in after
1.5 s, one click out. Drawing goes to true first person on phone and desktop
with a lovely harpoon model. Aim feel, aim help, turn-to-aim and inverted look
are all settings.

Weakness: Melee enemies at arm's length fill the first-person view. (Collision
is scored in G4 and P4.)

Evidence: `s-60.jpg`, `s-66.jpg`, `392d.jpg`

**M10 Audio (coverage): 8**

Strength: 13 recorded music tracks: day, night, sail, town, deep, trench,
underwater, combat, two boss themes, finale, theme and one for Marin. 505
voice clips cover story and townsfolk by day and night. Four volume sliders
and subtitle sizes.

Weakness: I cannot hear it, so the sound itself is `?` until Jake listens. The
score is for coverage only.

Evidence: `src/public/music`, `src/public/voice`, `src/src/audio`, `392d.jpg`

**M11 World systems and return: 8**

Strength: Day and night, storms and a visible tide clock all change play.
After the ending there are boss echoes, 39 bounties, collections and unmet
happenings. Three difficulty levels give a reason to replay.

Weakness: No daily or weekly pull and no shared goal. The log after the ending
does not point at any of it.

Evidence: `392b.jpg`, `394b.jpg`, `390-after.jpg`, `s-58.jpg`

**M12 Verdict: 8**

Strength: Yes, I would play the next zone, mostly to see these people again.
The ending is warm and earned, and "Keep exploring" is offered straight away.

Weakness: The last boss is where the camera is worst, so the final fight
itself is the least comfortable part.

Evidence: `s-50.jpg`, `s-46.jpg`

### A: Well animated, detailed (8.00, 0 `?`)

| Id  | Criterion                   | Score |
|-----|-----------------------------|------:|
| A1  | Hero model                  |     8 |
| A2  | Hero motion                 |     8 |
| A3  | Combat animation            |     8 |
| A4  | Enemy models                |     8 |
| A5  | Enemy animation             |     8 |
| A6  | NPC models                  |     9 |
| A7  | NPC animation               |     7 |
| A8  | Mounts and creatures        |     8 |

**A1 Hero model: 8**

Strength: Kit has a clear silhouette, big hair, scarf, patched shorts and a
face that acts. The anchor, sword, harpoon gun and charms show on his body.

Weakness: Clothes stay the same for the whole story. In close cutscenes the
hands are simple.

Evidence: `322-bag.jpg`, `s-63.jpg`, `s-50.jpg`

**A2 Hero motion: 8**

Strength: Run, sprint, jump, land and stop flow without popping in stepped
frames, with dust at the feet. Swimming, sitting in the boat and riding have
their own poses.

Weakness: Turning on the spot is quick and a little weightless. Tall grass
hides the feet much of the time.

Evidence: `s-61.jpg`, `s-63.jpg`

**A3 Combat animation: 8**

Strength: The anchor swings with real weight: wind-up, sweep, overhead slam
into a crouch. Hit-stop, white flash, knockback and a break-and-finish beat
sell each blow.

Weakness: Boss reactions to normal hits are small. Flash and sparks can hide
the pose.

Evidence: `s-63.jpg`, `s-37.jpg`, `s-41.jpg`

**A4 Enemy models: 8**

Strength: Pirates, golems, hollow stalkers, bone hounds and the pearl warden
are distinct by outline alone. Old Hunger, with a wreck on his back and a lamp
on his brow, is a superb design.

Weakness: Seen up close, his tentacle bulbs and belly are big plain shapes.
Common pirates share one body.

Evidence: `s-57.jpg`, `s-34.jpg`, `s-50.jpg`, `395-palace.jpg`

**A5 Enemy animation: 8**

Strength: Wind-ups read before the ground marker does, and each boss attack
has its own pose. Scuttle fights with a swagger and Maw plants his trident.
Deaths and stuns are clear.

Weakness: Close to the big bosses the motion is lost off screen. Small crabs
and gulls have few moves.

Evidence: `s-37.jpg`, `s-40.jpg`, `s-57.jpg`

**A6 NPC models: 9**

Strength: A cast you would know from a shadow: Nana Koa, Pip in the paper hat,
Keeper Fitch, Odessa in the blue coat, Elder Lumen, Marin. Faces are drawn
with real character and hold up in close shots.

Weakness: Background port folk repeat a few bodies and hats.

Evidence: `s-50.jpg`, `341-1.jpg`, `391a.jpg`, `333-lantern.jpg`

**A7 NPC animation: 7**

Strength: Story talk is acted: Marin holds the crown overhead, hugs, sits,
laughs over supper. People blink, gesture and turn to you.

Weakness: In the open world I mostly saw idles; over 12 s in the port square
the vendor only shifted weight. Work rounds and lamplighting are in the code
but I did not catch one.

Evidence: `s-50.jpg`, `s-49.jpg`, `s-65.jpg`

**A8 Mounts and creatures: 8**

Strength: Skimmer has soft wing beats, glowing spots and a saddle, and banks
as you steer. Dolphins and gulls keep the sea busy. The Sandpiper leans and
trims.

Weakness: Skimmer often hides under the surface line, so you see mostly water.
Ambient land animals are few.

Evidence: `302-*.jpg`, `s-36.jpg`, `362-pen.jpg`

### U: UI and HUD (7.90, 1 `?`)

| Id  | Criterion                   | Score |
|-----|-----------------------------|------:|
| U1  | Title screen                |     9 |
| U2  | Loading screen              |     7 |
| U3  | HUD                         |     7 |
| U4  | HUD on the phone            |     ? |
| U5  | HUD on desktop              |     8 |
| U6  | Minimap                     |     8 |
| U7  | World and zone map          |     8 |
| U8  | Character and inventory     |     8 |
| U9  | Quest HUD and log           |     8 |
| U10 | Chat and shop UI            |     8 |
| U11 | Hints                       |     8 |

**U1 Title screen: 9**

Strength: A living view of the world with the logo, and on return it shows
your own place, chapter and level. One clear button starts or continues.

Weakness: Nothing important. The return card is a touch small on a phone.

Evidence: `003-title.png`, `019.jpg`, `300-title.jpg`

**U2 Loading screen: 7**

Strength: Eight named steps, tips and a stone-skipping toy to play while you
wait. It is a kind idea and it works by touch.

Weakness: The picture behind it is the older faceted art, with different
clouds and planet from the game. It is the only place where two styles meet,
and it comes first.

Evidence: `001-load.png`, `002-load.png`, `004-load.jpg`

**U3 HUD: 7**

Strength: Context decides: riding, sailing, aiming, fighting and talking each
show their own buttons, and health fades when full. The tracker is one short
card.

Weakness: In portrait things stack at the top left. An echo boss writes its
title over its own health bar, the purse line sits under the boss name, and
toasts pile up beside a banner.

Evidence: `395-palace.jpg`, `394b.jpg`, `124-*.jpg`, `s-41.jpg`

**U4 HUD on the phone: ?**

Strength: Measured in emulation at 402x874 and 874x402: attack button about 84
px, others 50 to 60 px, six buttons in a fight plus food when hurt. Buttons
kept their places, and left-handed layout and text size are settings.

Weakness: Not scored: needs a real iPhone. Seen in emulation: a hint tag half
under the jump button, landscape toasts under the stick, portrait overlaps as
in U3.

Evidence: `s-66.jpg`, `s-41.jpg`, `200-land.jpg`

**U5 HUD on desktop: 8**

Strength: A proper MMO hotbar with key labels and cooldowns, target frame, XP
bar, square map, tracker, party list and chat window. Panels open as windows,
not blown-up phone sheets.

Weakness: Text on the map, purse and tracker is small at 1440x900. Hotbar keys
cannot be changed that I could find.

Evidence: `320-desk.jpg`, `s-32.jpg`, `s-34.jpg`

**U6 Minimap: 8**

Strength: Drawn like a sea chart, round on phone and square on desktop, with
the tide clock built in. Quest, event, vendor and fire marks are clear, and it
changes for the Dry Deep.

Weakness: Event rings are hard to pick out while racing. Dark blue on navy
underwater is low in contrast.

Evidence: `s-59.jpg`, `s-66.jpg`, `s-34.jpg`

**U7 World and zone map: 8**

Strength: Three layers (Surface, Sea, Dry Deep), fog with a percent, legend,
rumoured places and pins. You can plan a sail or a dive from it. Capped at 8
for a single zone.

Weakness: It does not show how to get between the layers clearly enough, given
how much the story needs that.

Evidence: `110-map.jpg`, `321-map.jpg`

**U8 Character and inventory: 8**

Strength: Your hero turns in 3D beside clear slots, stats and items. It reads
well both as a phone sheet and as a desktop window.

Weakness: Many items are only for sale and crowd the grid.

Evidence: `110-bag.jpg`, `322-bag.jpg`

**U9 Quest HUD and log: 8**

Strength: NOW and WHERE lines in the log make the next step plain. The tracker
names the leg: walk, swim, sail, take the lift, with metres.

Weakness: The leg text changes many times a second near a border (boat, swim,
walk) and at the lighthouse path. The final boss hides the tracker when you
most need the goal.

Evidence: `110-log.jpg`, `323-log.jpg`, `s-36.jpg`, `s-22.jpg`

**U10 Chat and shop UI: 8**

Strength: Chat is one icon with a badge on the phone and a small window on
desktop, with quick replies. The shop is clear, with prices, owned counts and
sell-all.

Weakness: No buy quantity. No typed chat on desktop, where a player expects
it.

Evidence: `105-shop.jpg`, `107-sell.jpg`, `421-chat.jpg`

**U11 Hints: 8**

Strength: Hints come once at the moment of use (ride, dive, whistle), in plain
words, and death gives one useful tip. A full How to play page sits in the
menu. No dev text seen.

Weakness: No hint for the key trick of the last boss. The same roll tip came
after every one of my deaths to him.

Evidence: `377-dead.jpg`, `392d.jpg`, `s-47.jpg`

### P: Polished, no slop (7.50, 1 `?`)

| Id  | Criterion                   | Score |
|-----|-----------------------------|------:|
| P1  | No placeholder              |     8 |
| P2  | No slop                     |     8 |
| P3  | Every seen m² holds up      |     7 |
| P4  | Physics                     |     7 |
| P5  | Stability                   |     7 |
| P6  | Frame rate                  |     ? |
| P7  | Sanity check of done        |     8 |

**P1 No placeholder: 8**

Strength: I met no grey boxes, stand-ins or missing models on either layer.
Every person I met has a face, voice and name.

Weakness: The loading picture is left over from the older version of the game.

Evidence: `s-56.jpg`, `s-64.jpg`, `001-load.png`

**P2 No slop: 8**

Strength: One hand seems to have made everything, from buttons to bosses. Text
is edited, funny and free of filler.

Weakness: The loading art, the hard-edged beacon and the echo title over its
bar are clear misses in a very clean game.

Evidence: `034a.jpg`, `395-palace.jpg`, `s-open.jpg`

**P3 Every seen m² holds up: 7**

Strength: A full turn in Port Barnacle has no bad side. Far regions I dropped
into cold were all finished.

Weakness: Close to walls the camera shows bare planes, once a whole screen of
sand. Long seabed swims are the weakest ground.

Evidence: `s-64.jpg`, `s-56.jpg`, `044-1.jpg`, `310-*.jpg`

**P4 Physics: 7**

Strength: I never fell through the world and the moving pirate ship carries
you solidly through a whole fight. Boats, swimming and grapple are stable.

Weakness: The camera passes into wrecks, bodies and awnings. Foes stand inside
the hero at close range, and the boat wedges between jetty and wall.

Evidence: `s-37.jpg`, `s-45.jpg`, `s-38.jpg`, `s-64.jpg`

**P5 Stability: 7**

Strength: No page errors in any session I checked. The bot had 0 falls in the
whole story, and an Unstuck button exists.

Weakness: The inner harbour at Port Barnacle is close to a soft lock: it
stopped the bot for 420 s and held me for about 85 s. It is not a hard lock;
steering away from the marker freed the boat.

Evidence: `road/r2-012-stop.jpg`, `s-38.jpg`, `362-pen.jpg`, `log/run-r2.log`

**P6 Frame rate: ?**

Strength: Not scored. This Mac was heavily loaded and its browser is capped at
30 fps by a machine-wide setting.

Weakness: Needs a real phone. The zone's own notes say no one has run this
version on an iPhone.

Evidence: none

**P7 Sanity check of done: 8**

Strength: All three parts were seen: the story runs from level 1 to the ending
with no forged save, death and retry work with boss checkpoints, and the
ending has a proper card. The bot finished in about 42 game minutes.

Weakness: The bot run was in three legs from its own saves, one restart
because of the harbour stall. I did not finish the last boss unaided.

Evidence: `log/run-r1.log`, `run-r2.log`, `run-r3.log`, `s-50.jpg`

## W9 timings

Game clock, first 15 active minutes by hand (clock 0 to about 1000 s, with
about 88 s of tool pauses taken out). Notices are new things only: places,
people, events, reveals. The notice count is from my log, by judgement, so
read it as plus or minus three.

| Measure            | Target          | Seen                        |
|--------------------|-----------------|-----------------------------|
| Notices            | one per 20-40 s | 34, one per 26 s            |
| Interactions       | one per 1-2 min | about one a minute          |
| Set pieces         | one per 5-15 min| 7 in 15 min                 |
| Longest quiet walk | short           | about 20 s                  |
| Longest one fight  | -               | 192 s, Old Pincer, 3 losses |

| Clock | What                                                      |
|------:|-----------------------------------------------------------|
|     0 | Storm opening (set piece)                                 |
|    23 | Nana Koa, first quest                                     |
|   100 | Ambush                                                    |
|   150 | Feeding Frenzy event                                      |
|   202 | The nest, Swift Admiral Gull                              |
|   219 | Old Pincer, elite (set piece)                             |
|   425 | The Sandpiper launched (set piece)                        |
|   436 | Mossback, Coral Gardens, Twin Palms, Crown Stones by 467  |
|   477 | Raiders at the lighthouse, storm (set piece)              |
|   526 | Keeper Fitch, harpoon, climb, zipline                     |
|   538 | Raid event                                                |
|   586 | The tide bell: the sea leaves (set piece)                 |
|   606 | Rustjaw, first try (set piece); lost at 770               |
|   776 | Stiltwick, Granny Wren, shop, Race the Tide               |
|   857 | Storm Front event                                         |
|   865 | Rustjaw again (set piece); won at 1045                    |

## Top five strengths

1. A story with a heart: voiced, funny, and paid off by a supper scene that
   made the whole trip matter.
2. The land under the sea. The dive through the floor and the Dry Deep are a
   signature no other zone has.
3. A complete, confident art style across two layers, six moods of light and
   many distinct regions.
4. Combat with depth on a phone: heavies, breaks, perfect dodges, off-screen
   warnings, and true first-person aiming.
5. Menus, maps, settings and desktop HUD at the level of a shipped game.

## Top ten gaps, by how much fixing them lifts W and M

1. **Camera in boss fights** (W5, M7, M12, G4, P4). Old Hunger, Rustjaw and
   Scuttle fill or block the lens, worst in portrait. Pull back and fade the
   boss body when it is within a few metres.
2. **Route guidance** (W10, U9). Markers point through the Stiltwick hut, the
   Port Barnacle wall and Maw's keep wall; leg text flips at the lighthouse
   path and near boats.
3. **The Port Barnacle harbour pocket** (W10, M8, P5). The whistled boat lands
   where the marker drives you into the breakwater. Bring it outside the wall.
4. **Old Hunger's flood phase and retries** (W5, M7). Say what to hit, and
   give back some food at a checkpoint.
5. **Frozen tide clock** (W7, W12). It holds at 0:16 through the Rustjaw step,
   so Race the Tide has no pressure at all.
6. **No chosen combat activity** (W6). Add an arena or repeatable contracts to
   the board.
7. **Coins without a use late on** (M5, M6). 5,700 left at the end. Add a sink
   worth wanting.
8. **The race shows no way to the next ring** (W7, W11). Add an edge arrow,
   and draw the beacon without its hard edge.
9. **After the ending the log goes quiet** (M11, W3). List the boss echoes and
   unmet happenings.
10. **Weak elites and flat vistas** (W4, W7). Swift Admiral Gull falls in six
   seconds; vistas need a camera move.

## Fix first

Nothing in P scored 0 to 2. Broken or near-broken mechanics:

- Tide clock stuck at 0:16 during quest 4's boss step, which empties Race the
  Tide (`src/src/game/wreckTide.ts` line 27 sets `holdLow`; `120-*.jpg`).
- Boat and marker in Port Barnacle's inner harbour (`s-38.jpg`,
  `road/r2-012-stop.jpg`).
- Camera inside the boss, Old Hunger first (`s-45.jpg`, `s-46.jpg`,
  `s-48.jpg`).
- Echo boss title drawn over its own health bar in portrait (`395-palace.jpg`,
  `394b.jpg`).
- Hard-edged event beacon (`034a.jpg`, `402-9.jpg`).
- Old loading picture (`001-load.png`).

## Verdict

Yes: this is a fun MMO zone at the bar, and in story, style and sense of place
it goes past it. I wanted to know what happened to Marin, the jokes land, and
the fall through the sea floor is a real surprise. What stops it from being a
9 is not content but comfort: the camera loses the hero in exactly the fights
that matter most, and the guide marker sometimes points at a wall. Fix those
two and most W and M rows rise together. Sound, touch feel and frame rate
still need Jake and a real iPhone.

```json
{"zone": "Driftwood Isle", "side": "cleanroom", "sha": "a7e9b133",
 "author": "opus",
 "scores": {"G1": 9, "G2": 8, "G3": 8, "G4": 7, "G5": 9, "G6": 8, "W1": 9, "W2": 9,
  "W3": 9, "W4": 8, "W5": 8, "W6": 7, "W7": 8, "W8": 8, "W9": 8, "W10": 6,
  "W11": 8, "W12": 9, "M1": 8, "M2": 8, "M3": 8, "M4": 8, "M5": 7, "M6":
  8, "M7": 8, "M8": 8, "M9": 9, "M10": 8, "M11": 8, "M12": 8, "A1": 8,
  "A2": 8, "A3": 8, "A4": 8, "A5": 8, "A6": 9, "A7": 7, "A8": 8, "U1": 9,
  "U2": 7, "U3": 7, "U4": null, "U5": 8, "U6": 8, "U7": 8, "U8": 8, "U9":
  8, "U10": 8, "U11": 8, "P1": 8, "P2": 8, "P3": 7, "P4": 7, "P5": 7,
  "P6": null, "P7": 8}}
```
