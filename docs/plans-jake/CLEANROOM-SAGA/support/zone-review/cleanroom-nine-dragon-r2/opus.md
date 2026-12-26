# Nine Dragon, clean room, R2: blind review (opus)

> Written by: Claude

| Item      | Value                                              |
|-----------|----------------------------------------------------|
| Zone      | Nine Dragon                                        |
| Side      | clean room                                         |
| Repo      | `nine-dragon-clean-room`, from a prepared copy     |
| SHA       | `620d5cd5e04a40bffe3511d1847235e1b097da94`         |
| Author    | opus (Opus 5.6)                                    |
| Date      | 2026-12-26                                         |
| Renderer  | WebGPU, hardware (Apple, metal-3), headless Chrome |
| Prior     | No score of this zone was seen                     |

Launch, from the copy's root:
`node tools/media/serve.mjs --dir site --port 5594`. It worked at once.
Port 5504, the one given, was held by another process, so I used 5594.
The assigned browser session was closed under me three times, cause not
found, so I ran the same Chrome binary myself on debug port 5597, muted
and headless. I did not open the room's own repo, so whether it was idle
and level with its origin is not checked.

Captures are in
`tmp/zone-review/nine-dragon-r2-cleanroom-opus/cap/`.

## How it was played

I played through a small driver that sends real key, mouse and touch
events and reads the screen. Movement and fights were steered by it, so
"by hand" below means by input only, with no help from the game's code.

- **Unaided:** the title and mission 1 whole, from a fresh profile, in
  portrait by touch. Mission 2's opening climb in part. The walk home
  from the train, a contract, buying and wearing a coat, and mission 3
  whole, on desktop, to level 4.
- **By query (`from=`):** mission 2 from the train on, after I left its
  climb unfinished. Mission 20 from the final duel to the ending and the
  free play after it.
- **By the room's saves and debug travel:** the fights above level 6,
  the district tour, the activities, the find and the glide. The fights
  themselves were played by input at the save's level.
- **Bands fought:** 1-3, 4-6 (gang, level 5 to 6), 7-9 (Mrs Yiu), 10-12
  (two gangs), 13-15 (Fok, left at 2,177 of 8,161), 16-18 (hired
  blades), 19-20 (Fung, Zhen).
- **Not played:** missions 4 to 19, the arenas (placed in no district),
  a power cut or quarrel, and any ranged weapon (none can be had).
- **Not proven:** the game from level 1 to 20 in one unbroken run.
- **Not heard:** anything. Audio is scored on coverage alone.

## Category scores

| Id | Category                  | Score | `?` |
|----|---------------------------|------:|----:|
| G  | Graphics                  |   7.8 |   0 |
| W  | Good zone, content, world |   7.8 |   0 |
| M  | Good and fun MMO          |   7.0 |   0 |
| A  | Well animated, detailed   |   6.8 |   0 |
| U  | UI and HUD                |   7.0 |   1 |
| P  | Polished, no slop         |   6.3 |   1 |
|    | **Overall**               |   7.1 |   2 |

## Score table

Evidence names are captures in the `cap/` folder named above; each is a
`.jpg`. Names that start with `m` are contact sheets.

### G: Graphics

| Id  | Criterion                   | Score |
|-----|-----------------------------|------:|
| G1  | Look and feel               |     8 |
| G2  | Detail of the zone          |     8 |
| G3  | Light and image             |     8 |
| G4  | Composition                 |     7 |
| G5  | Biomes look distinct        |     9 |
| G6  | Effects                     |     7 |

**G1 Look and feel: 8**

Strength: A stacked Hong Kong at dusk with a style of its own: painted
plaster, wet stone, neon and lanterns under a violet sky. The title, the
cable car over the gorge and the first look down the Night Market are
all wow frames.

Weakness: Close up, some faces and hands are plain beside that city. The
violet dusk never changes, so the wow wears down over a long session.

Evidence: `001-title`, `070`, `076`, `m-dist1`, `m-dist2`, `g-3`

**G2 Detail of the zone: 8**

Strength: Set dressing is dense and particular: radios on a repair
shelf, desk fans on a counter, washing, gas bottles, market fruit,
hand-painted signs. Hum Street and the radio bench could each be a small
diorama.

Weakness: Some corners beside travel stops are bare concrete. Far towers
are flat boxes with a window pattern.

Evidence: `h-radio-0`, `h-radio-1`, `n-hum2-2`, `d-sparrow-b`, `142`,
`143`

**G3 Light and image: 8**

Strength: Warm lamps against a cold sky do most of the work, and they do
it well: slag glow in the Foundry, neon on wet paving, bulbs over
stalls. Rain and haze set the towers behind one another.

Weakness: It is one fixed evening. A few lanes and back rooms are so
dark that the hero is only a silhouette, and light shafts over finds are
strong enough to fight the lamps.

Evidence: `f-0`, `p-0`, `d-foundry-a`, `m-g11`, `143`

**G4 Composition: 7**

Strength: Arrivals are framed on purpose: the kite street, the Golden
Carp terrace, the garden tea house. The glide off the south edge gives
harbour on one side and a wall of windows on the other.

Weakness: From the last tower the city ends in a cut block on a flat
sea, with paper-flat skyline behind. Talk cameras sometimes put a post
or the hero's own hat in front of whoever speaks.

Evidence: `m-dist2`, `m-glide`, `e2-3`, `b-fung-talk`, `125-0`

**G5 Biomes look distinct: 9**

Strength: I saw more than twenty districts and could name most from one
still. Hum Street has wire and radios, the Foundry has orange slag,
Cloud Gardens has pines and lawn, Kite Roofs has fish kites, the Drowned
Market has water. Height, trade and palette all change together.

Weakness: All of them share the same dusk sky and the same concrete, so
the concrete ones (First Station, Coffin Row) sit closer together than
the rest.

Evidence: `m-dist1`, `m-dist2`, `m140`, `m-find`, `h-rivet-0`

**G6 Effects: 7**

Strength: Rain, sparks, lamp glow, slag light and the paper confetti of
Kite Roofs all belong to the painting. Parry and stagger cues read
clearly, and the dark lamp fight with Fok is an effect turned into a
rule.

Weakness: The ultimate, Nine Dragons, looked modest when I fired it with
nobody near. Ordinary cuts leave small marks and grey numbers.

Evidence: `115`, `m-fok`, `w-ult`, `m-g5`, `m-glide`

### W: Good zone, content, world

| Id  | Criterion                   | Score |
|-----|-----------------------------|------:|
| W1  | First five minutes          |     9 |
| W2  | Zone depth                  |     9 |
| W3  | Zone quests                 |     9 |
| W4  | Zone enemies                |     7 |
| W5  | Special bosses              |     8 |
| W6  | Combat activities           |     6 |
| W7  | Non-combat activities       |     8 |
| W8  | Exploring pays              |     8 |
| W9  | Density and flow            |     8 |
| W10 | Built well                  |     7 |
| W11 | Happenings                  |     6 |
| W12 | Pillars and charm           |     9 |

**W1 First five minutes: 9**

Strength: Within seconds a thief runs past and a dragon dance crosses
the square, and within a minute I stood on the roof of a moving cable
car. The first fight has a view, a hazard and a joke, and the way on was
always clear.

Weakness: The portrait camera starts very high in the crowd and the hat
fills part of the frame. The ten-man wave later in the mission goes on
too long.

Evidence: `002-load-0`, `003`, `005`, `008`, `009`, `015`, `018`, `025`

**W2 Zone depth: 9**

Strength: A whole city: 20 main missions, 31 side stories and about 110
built places from river to roofs for levels 1 to 20. Every district I
visited had its own trade, contract, food, people and head.

Weakness: Street gangs carry the same types up into the teens, so the
middle of the range leans on place more than on foes. Two arenas exist
in the data but stand in no district.

Evidence: `m-dist1`, `m-dist2`, `122`, `l-2`

**W3 Zone quests: 9**

Strength: The best thing here. Missions change shape each time: a duel
you cannot win, a stealth climb, a doorman beaten by standing still, a
painted door carried home. The writing is short, dry and human, and the
ending makes you choose with your hands.

Weakness: At the ending the tracker once said only "Both Hands 4 m", and
the three choices are not said to be held. Contracts between missions
are plain fetch-or-beat tasks.

Evidence: `m049`, `m062`, `134-3`, `m137`, `139-0`, `m-e5`, `m-e9`,
`m-f0`

**W4 Zone enemies: 7**

Strength: Cleavers, dockers, baton guards, toll guns, slingers, runners,
spears, dash swords and twin knives each ask for a different answer.
Tung's men using stolen front doors as shields is a great idea, and
elites lead patrols.

Weakness: The same street men I met at level 3 were there at level 11
with larger numbers. I saw little that belongs only to one height, and
no rare turned up in front of me.

Evidence: `126`, `127`, `131`, `m-g5`, `m-g11`, `g17-1`

**W5 Special bosses: 8**

Strength: I fought six bosses, five to the end, and each has a rule:
Kang must be moved one step, Mrs Yiu lifts you on chains, Fok fights
with the lamp out (left unfinished), deaf Fung feels your steps. Zhen
closes the story in a long duel that reads your dodges.

Weakness: Rail King's coach did not draw on either load, so he stood
over an open carriage with floating window panes. The last rooftop is
bare for such a duel.

Evidence: `m097`, `093`, `m134`, `m-yiu`, `m-fok`, `m-fung`, `m-e1`,
`m-e2`

**W6 Combat activities: 6**

Strength: Contracts post new gangs in every district, patrols walk the
streets, and heads can be fought again. Holding Kang's doorway against
fourteen was a proper stand.

Weakness: Outside missions the fights are mostly "beat three men". The
two wave arenas in the code are placed nowhere, so the clearest
repeatable fight in the game cannot be played.

Evidence: `115`, `m-g5`, `g17-1`, `m137`, `137-end`

**W7 Non-combat activities: 8**

Strength: I played dice at a real table, tuned a radio, raced to light
lamps, tapped rivets for the bad one and flew a fighting kite against a
rival. Each has its own staging, rules and medals, and none feels like
filler.

Weakness: The lamp race and rivets tell you the rule but not the next
lamp, and I failed both at first. The radio is a mood piece more than a
game.

Evidence: `m-dice`, `h-dice-3`, `h-lamp-1`, `h-radio-1`, `h-rivet-1`,
`m-kite`

**W8 Exploring pays: 8**

Strength: Every district lists its viewpoints and hidden things. A look
out and a satchel beside the slag paid about 1,300 experience each at
level 15, and one gave 145 coins. A look out also puts nearby finds on
the map.

Weakness: A tall light and a ring mark the finds, so many are seen
rather than discovered. Most hold coins.

Evidence: `f-0`, `f-3`, `m-find`, `m-ar`, `l-2`

**W9 Density and flow: 8**

Strength: On foot between missions there was something new every 5 to 15
seconds: a tea stall story, a patrol, a contract, a chest, a viewpoint,
a room to enter. Mission 1 lands four set pieces in about 18 minutes.

Weakness: The long wave in the first mission is six minutes with nothing
new to see. Part of that was my own slow play.

Evidence: `018`, `034`, `043`, `049`, `108`, `109`, `110`, `115`

**W10 Built well: 7**

Strength: Streets lead somewhere, stairs and lifts join the four
heights, and the tracker offers the quicker travel stop. A long fall
opens the umbrella instead of killing you. Unstuck works.

Weakness: Vertical routes are hard to read from the tracker, which
counts metres on foot. I snagged on crates and behind walls in fights,
and once ended up inside a cable car roof after an hour idle.

Evidence: `105`, `107`, `089`, `m-glide`, `053`, `060`

**W11 Happenings: 6**

Strength: The city's code has four small events that come round by
themselves: a thief, a quarrel, a shower and a power cut. I met the
thief and showers. The thief and the dragon dance in the first minute
sell the idea.

Weakness: In several hours I met few of them again after the opening. I
saw no large public event with a timer, a way to fail and a signal from
afar.

Evidence: `003`, `005`, `115`, `m-glide`

**W12 Pillars and charm: 9**

Strength: Height is the pillar and nearly everything uses it: hooks,
umbrella, lifts, fights on roofs. The signature moments (both hands on
the rope, the red door, the lever tied with a scarf) are the zone's own,
and the jokes are good.

Weakness: The vertical play is strongest in missions. In ordinary street
fights height matters much less.

Evidence: `m049`, `m056`, `138`, `m-e6`, `m-f0`, `g-4`

### M: Good and fun MMO

| Id  | Criterion                   | Score |
|-----|-----------------------------|------:|
| M1  | Feels alive                 |     7 |
| M2  | Levels, con colours, givers |     8 |
| M3  | A hub                       |     8 |
| M4  | Quests, chat and shops      |     7 |
| M5  | Loot and economy            |     5 |
| M6  | Core loop                   |     8 |
| M7  | Combat is fun and fair      |     8 |
| M8  | Movement and mounts         |     7 |
| M9  | Camera controls             |     5 |
| M10 | Audio (coverage)            |     7 |
| M11 | World systems and return    |     6 |
| M12 | Verdict                     |     8 |

**M1 Feels alive: 7**

Strength: Streets are busy with sellers, porters, eaters and passers-by
at real jobs. After a quest their lines change: "You can walk through
there now. I did. Twice."

Weakness: It is alive like a good single-player city, not like an MMO. I
met no other adventurers and found no chat of any kind.

Evidence: `p-1`, `p-2`, `n-hum2-2`, `117`, `121`

**M2 Levels, con colours, givers: 8**

Strength: Bands are stated on entering, red text warns when a place is
far above you, and plates carry levels. Kills, contracts, finds and
missions all feed one bar at a good pace.

Weakness: Some districts say "Gangs matched to your level", which
softens the bands. Late missions pay so much that small kills stop
mattering.

Evidence: `m-dist2`, `122`, `115`, `m-f0`

**M3 A hub: 8**

Strength: Dragon Gate Square and the Night Market work as hubs: traders,
tailor, smith, food, a contract board, stories and tables within a short
walk. The red door grows into a home.

Weakness: The services are spread over two squares and several levels,
and the first visit does not say which is the place to come back to.

Evidence: `150`, `l-1`, `076`, `121`, `123`

**M4 Quests, chat and shops: 7**

Strength: Accept, track, travel and turn in all worked every time. I
bought and wore a coat, sold scrap and ate at a cart for a timed effect.
Buying shows the change against what you wear.

Weakness: There is no chat system. I saw no way to undo a sale.

Evidence: `111`, `112`, `113`, `s-sell-0`, `s-sell-1`, `120`, `l-4`

**M5 Loot and economy: 5**

Strength: Drops have grades, named pieces and perks, and coins have uses
in food, gear, stakes and scrap for the smith.

Weakness: The bow slot is shown in the bag for the whole game, but the
code refuses to drop any bow, so it stays empty for good. At level 15
most drops were the same rail sword and sold for 6 to 16 coins.

Evidence: `l-3`, `s-sell-0`, `s-0-1`, `114`

**M6 Core loop: 8**

Strength: Fight, take the piece, learn a form from a district head, go
one street higher: it holds. Missions close on a title card, a line and
a level.

Weakness: The gain from gear is hard to feel beside the gain from
levels. With one sword the build never really changes.

Evidence: `113`, `117`, `139-0`, `m-f0`

**M7 Combat is fun and fair: 8**

Strength: Parry, dodge, hook and heavy each answer a clear sign, few
attack at once, and off-screen men get an arrow and a count. A level 5
and 6 gang fell in 18 seconds with eight parries and it felt earned.

Weakness: Once the signs are learnt, street gangs of the same level
hardly hurt. I only ever had the one kind of sword in twenty levels,
which is thin, and the hook was rarely needed in a street fight.

Evidence: `m-g5`, `m-g11`, `m-yiu`, `m-e1`, `131`

**M8 Movement and mounts: 7**

Strength: Run, dodge, hook and glide join up well, and the umbrella
glide is lovely. Riding on top of a cable car and a train is part of the
story.

Weakness: There is no mount. Climbing with my inputs was fiddly in the
second mission's wall.

Evidence: `m-glide`, `018`, `m084`, `m086`, `m097`

**M9 Camera controls: 5**

Strength: The third-person camera is smooth, turns freely and pulls back
for fights. Settings hold speed, sides and more.

Weakness: D35 cannot be met: no ranged weapon can be had, so there is no
first-person aim and nothing for the right-click toggle to do. In lanes
and under girders the camera lets walls and posts hide the hero.

Evidence: `w-bow-1`, `w-bow-2`, `g11-2`, `011`, `125-0`

**M10 Audio (coverage): 7**

Strength: Coverage is wide on paper: about 3,460 audio files, with
music, ambience, work sounds, fight cues, instruments and recorded
voices, plus captions and five sliders.

Weakness: Not heard: the browser was muted, so this scores what exists
and not how it sounds. The sound itself is `?` until somebody listens.

Evidence: `011`

**M11 World systems and return: 6**

Strength: A city clock moves shops, people and rare foes. Heads come
back, contracts refill, and medals, finds, complaint stories and
rematches are left after the ending. Showers pass over.

Weakness: Day and night do not show: the clock turns but the sky I saw
was dusk at every hour, and the code sets that one evening. The
description asks for real day and night.

Evidence: `s-0-1`, `m-glide`, `m-fung`, `l-4`, `m-dist2`

**M12 Verdict: 8**

Strength: Yes, I would play another zone by these people. Story, bosses
and place reward the hours, and the ending is moving.

Weakness: What holds it back is what an MMO needs between missions: a
second weapon, a repeatable fight and a changing sky.

Evidence: `m-e9`, `m-f0`, `m-fung`

### A: Well animated, detailed

| Id  | Criterion                   | Score |
|-----|-----------------------------|------:|
| A1  | Main character model        |     8 |
| A2  | Main character motion       |     7 |
| A3  | Combat animations           |     8 |
| A4  | Enemy models                |     7 |
| A5  | Enemy animations            |     7 |
| A6  | NPC models                  |     6 |
| A7  | NPC animations              |     7 |
| A8  | Mounts and creatures        |     4 |

**A1 Main character model: 8**

Strength: Ren Tao is a strong figure: woven hat, red scarf, layered blue
coat, plated shoulders. He reads at any distance, and coats and hats
change on him.

Weakness: His face is stiff in talks, and the painted portrait looks
finer than the model.

Evidence: `129-1`, `113`, `h-dice-1`, `p-0`

**A2 Main character motion: 7**

Strength: Run, dodge, hook, hang and glide have distinct poses, and
scarf and coat move with him. The umbrella pose is charming.

Weakness: Small turns and stops are abrupt, and in talks he stands still
for long stretches.

Evidence: `m-glide`, `m041`, `m084`, `m-bow`

**A3 Combat animations: 8**

Strength: Cuts have a clear start and end, parries stop the man in front
of you, and staggered foes fold. Throwing a man off the cable car with
the hook has weight.

Weakness: The chain of basic cuts repeats quickly. The ultimate is less
striking than its dragon button promises.

Evidence: `m-g5`, `m025`, `m-e1`, `w-ult`

**A4 Enemy models: 7**

Strength: Bosses are characters at a glance: the doorman, the lift
keeper, the lamp man, Zhen. Gear and stance tell most street types
apart.

Weakness: Dockers, runners and baton guards are plain men in grey-blue
work clothes and blur together in the dark.

Evidence: `m-g5`, `m-g11`, `m-yiu`, `m-fok`, `135`

**A5 Enemy animations: 7**

Strength: Wind-ups are readable and long enough to answer. The shield
doors, Kang's planted feet and Fung listening through the floor are
acted, not only labelled.

Weakness: Waiting men circle in much the same way. Some falls end in
stiff poses.

Evidence: `127`, `m134`, `m-fung`, `m-g5`, `g17-2`

**A6 NPC models: 6**

Strength: Named people have their own dress and a good painted portrait
each, and Yun and Mrs Fong are recognisable in the street.

Weakness: Bodies and faces are simpler than the city round them. For a
few seconds after a jump, people within arm's reach are bare low-detail
stand-ins, and one talk was held with Yun in that state.

Evidence: `129-1`, `y-0`, `h-radio-0`, `065-1`

**A7 NPC animations: 7**

Strength: People work: they mend, carry, sort, serve, eat and lean on
rails. The dice table has three players who sit and reach.

Weakness: In talks gestures are few and loops show. Some figures only
stand.

Evidence: `n-hum2-2`, `h-dice-1`, `p-2`, `f-4`

**A8 Mounts and creatures: 4**

Strength: The dragon dance and the kites are fine moving things, and
trains, cable cars and flying cabs run through the view.

Weakness: There is no mount at all, and I met no animal in the streets I
walked. The score is for the moving things that stand in for them.

Evidence: `005`, `m-kite`, `105`, `m-dist2`

### U: UI and HUD

| Id  | Criterion                   | Score |
|-----|-----------------------------|------:|
| U1  | Title screen                |     8 |
| U2  | Loading screen              |     8 |
| U3  | HUD minimal                 |     6 |
| U4  | HUD on the phone            |   `?` |
| U5  | HUD on desktop              |     8 |
| U6  | Minimap                     |     7 |
| U7  | World and zone map          |     8 |
| U8  | Character and inventory     |     7 |
| U9  | Quest HUD and log           |     8 |
| U10 | Chat and shop UI            |     6 |
| U11 | Hints once, no dev chrome   |     4 |

**U1 Title screen: 8**

Strength: The title sets the tone at once, and a returning player finds
a clean way back to his place.

Weakness: On the phone a returning player is first told "Still rough on
a phone. It plays best on a computer." and must press Play anyway.

Evidence: `001-title`, `013-0`, `m012`

**U2 Loading screen: 8**

Strength: A framed view of where you are going, the district's name and
levels, a line heard in the street, and honest rows of what is being
loaded. Loads took 8 to 13 seconds here.

Weakness: The rows read a little like a developer's log ("123 pieces",
"16 files"), and every district jump shows it again.

Evidence: `014-3`, `m014`, `002-load-3`

**U3 HUD minimal: 6**

Strength: One frame, one tracker, one log and a row of icons in one
style. Talks, rides and games clear the rest away.

Weakness: Health and breath stay on screen with nothing to fight. The
frame counter, the "Rough version. Not finished." chip and the Fly
button are always there, and the log keeps old lines.

Evidence: `h-rivet-2`, `076`, `m-land`, `k-1`

**U4 HUD on the phone: `?`**

Strength: Not scored in any lane. In emulation both layouts are clean:
one large cut disc, six smaller ones, a stick, nothing overlapping.

Weakness: Notes only: in portrait the tracker takes a good part of the
upper right, and the Fly button and frame counter sit under the health
bar.

Evidence: `m-port`, `m-land`

**U5 HUD on desktop: 8**

Strength: A full bar with keys, techniques, ultimate and experience, a
target frame with stagger, compass, tracker and log. It reads as an MMO
at once.

Weakness: The tracker panel sits on top of district signs and lit
windows. Long tracker text makes three blocks at once.

Evidence: `076`, `m-g5`, `h-lamp-0`

**U6 Minimap: 7**

Strength: It turns with you, draws the real street outline and marks
stops, food, shops, goals and foes in a few clear shapes.

Weakness: It is dark on dark, so lanes are faint, and in a city with
this much height it says little about what is above or below.

Evidence: `h-rivet-0`, `m-g5`, `m-dist1`

**U7 World and zone map: 8**

Strength: The city map is a lovely answer to a tall city: four sheets,
one above the other, with a line through where you stand, and a side
panel with finds, stories and a Travel button.

Weakness: Labels crowd on the middle sheet, and the top and bottom
sheets are thin strips. Capped at 8 for a single-zone room.

Evidence: `l-2`, `122`, `077`, `071`

**U8 Character and inventory: 7**

Strength: One clear screen: what you wear, what you carry, what changes
if you put it on, and coins and scrap below. The red and green compare
is quick to read.

Weakness: There is a Bow slot that can never be filled. Stats are few,
and the page I opened does not list the forms you have learnt.

Evidence: `l-3`, `113`, `072`

**U9 Quest HUD and log: 8**

Strength: The next step is named with a distance, a pointer and the
quicker way by stop. The log splits main, running and available stories
with a level on each.

Weakness: Two moments near the ending give a name and metres and no
instruction. "710 m on foot" can be a hundred metres straight down.

Evidence: `l-4`, `m074`, `107`, `e7-3`

**U10 Chat and shop UI: 6**

Strength: Buying and selling takes one click or one key, prices and
gains are on the row, and the trader answers you.

Weakness: There is no chat interface to score. Selling a stack of small
things is one row at a time.

Evidence: `s-0-1`, `s-sell-0`, `111`, `112`

**U11 Hints once, no dev chrome: 4**

Strength: Hints arrive when they are needed and are short ("Stand still.
Block."). They get out of the way afterwards.

Weakness: A frame counter is on by default, a "Rough version. Not
finished." chip never leaves, a Fly cheat is offered from the first
second, and a voice-tool credit is part of the page.

Evidence: `076`, `m-port`, `003`, `m134`

### P: Polished, no slop

| Id  | Criterion                   | Score |
|-----|-----------------------------|------:|
| P1  | No placeholder              |     5 |
| P2  | No slop                     |     7 |
| P3  | Every seen m2 polished      |     6 |
| P4  | Physics works               |     7 |
| P5  | Stability                   |     6 |
| P6  | Steady frame rate           |   `?` |
| P7  | Sanity check of done        |     7 |

**P1 No placeholder: 5**

Strength: In the streets I walked on desktop nothing was grey or
stencilled. The dressing is finished work.

Weakness: The coach in the train fight fails to draw, twice in two
loads. On the phone the game itself logs that signs, awnings and house
fronts keep "the plain boxes", and low-detail people stand close by
after a jump.

Evidence: `093`, `106`, `m097`, `h-radio-0`, `m-port`

**P2 No slop: 7**

Strength: One hand is visible across a very large city, in signs, names,
food and talk. I met no filler text.

Weakness: A few labels float inside bodies, a talk is framed on a post,
and some stops face a blank wall.

Evidence: `123`, `125-0`, `d-sparrow-b`, `m-dist2`

**P3 Every seen m2 polished: 6**

Strength: Most streets hold in a full turn, with something made for each
side.

Weakness: Turn round at some stops and there is an empty dark corner.
From height the edge of the city is a cut block in a plain sea.

Evidence: `142`, `143`, `d-sparrow-b`, `e2-3`, `cat-2`

**P4 Physics works: 7**

Strength: Falls, hooks, throws, pushed men and gliding behaved for
hours. The moving roofs carried me properly.

Weakness: Once I stood 0.7 m inside a cable car roof after an hour idle.
The camera and the hero can wedge behind crates in a fight.

Evidence: `m025`, `m-glide`, `053`, `060`

**P5 Stability: 6**

Strength: No crash, no lost save and no fall out of the world in many
hours, over desktop, portrait and landscape. The save is kept in two
places.

Weakness: A render pipeline fails for the hollow coach (17 values passed
between shader stages, limit 16), and warnings of people whose parts
never came are common.

Evidence: `093`, `106`, `m097`, `088`

**P6 Steady frame rate: `?`**

Strength: Not scored. On this quiet Mac the counter mostly read 45 to 60
in every layout, on WebGPU.

Weakness: First loads of a district had single frames of 200 to 550 ms.
Emulation is not a phone, so the row stays open.

Evidence: `m-port`, `m-land`, `h-radio-0`

**P7 Sanity check of done: 7**

Strength: All three parts exist. Missions 1 and 3 ran start to end
unaided, death puts you back at the wave with no loss, and the ending
has a title card, a reward and things to do after.

Weakness: I did not run levels 1 to 20 in one line. Mission 2 from the
train and mission 20 from the duel were entered by query, and the middle
bands used the room's saves and debug travel.

Evidence: `m062`, `m117`, `139-0`, `m-f0`

## W9 timings

Game clock, tool pauses out. The first part is mission 1 in portrait
from a fresh profile, 3,985 idle seconds taken out after 800. The second
is the walk home in mission 2 on desktop, after a load by query.

| Time (s) | What was new                       | Kind        |
|---------:|------------------------------------|-------------|
| 17       | Thief, then the dragon dance       | notice      |
| 49       | The Well and the cable car         | notice      |
| 118      | Fight on the cable car roof        | set piece   |
| 220      | Second wave                        | interaction |
| 275      | The other car                      | notice      |
| 289      | The car starts to move             | notice      |
| 316      | Hanging from the car by the hook   | set piece   |
| 418-789  | Ten-man wave, nothing new to see   | gap         |
| 790      | Ho                                 | notice      |
| 812      | Zhen, the duel you cannot win      | set piece   |
| 877      | Title card                         | set piece   |
| 911      | The fall into the market           | notice      |
| 993      | The sergeant                       | interaction |
| 1,019    | Mrs Fong                           | notice      |
| 1,074    | Mission done                       | payoff      |

| Time (s) | On foot, mission 2                 | Kind        |
|---------:|------------------------------------|-------------|
| 120      | The Odds, at the tea counter       | interaction |
| 133      | A new line in the street           | notice      |
| 139      | Patrol with an elite sergeant      | notice      |
| 155      | Contract: Let them wave            | interaction |
| 164      | A chest                            | interaction |
| 166      | New Tower, and a viewpoint         | notice      |
| 168      | A trader, and Floor thirty-one     | notice      |

A notice came every 5 to 15 seconds on foot and every 15 to 100 seconds
in the mission, apart from the long wave. Set pieces came 1 to 8 minutes
apart. The flow ebbs in the right places.

## Top five strengths

1. A city with a face of its own in every district, painted with one
   hand (G1, G5, W2).
2. Missions and dialogue that change shape each time and end on a real
   choice (W3, W12).
3. Bosses that each teach one rule and test it (W5, M7).
4. The first five minutes: thief, dragon, cable car, roof (W1).
5. Side games with their own staging: dice, kites, rivets, radio (W7).

## Top ten gaps

Ranked by how much fixing each would raise W and M.

1. **One weapon.** The bow slot is there but `NOT_YET` in
   `src/zone/haul.ts` keeps every bow out of the drops, and the other
   blades and guns in `src/combat/data.ts` never turned up. It holds
   down M5, M6, M7 and M9.
2. **No fight to come back to.** Two wave arenas ("The Tile Floor", "The
   Glass Floor") are written and stand in no district (W6, M11).
3. **The sky never changes.** The city clock runs a 48-minute day, but
   the picture is one fixed evening (M11, G3).
4. **Street foes repeat.** Dockers and cleavers from level 3 are still
   there at 11 (W4, A4).
5. **No large public event** with a timer, a fail and a signal seen from
   afar (W11, M1).
6. **It isn't alive as an MMO.** No chat and no other adventurers (M1,
   M4, U10).
7. **The Rail King's coach does not draw,** in his own set piece (W5,
   P1, P5).
8. **No mount and next to no animals** (M8, A8).
9. **Cameras lose their subject:** speakers behind posts, the hero
   behind girders (M9, G4).
10. **Gear hardly matters** beside levels, and most drops repeat (M5).

## Fix first

No P criterion scored 0 to 2. Broken or misleading things:

- **The hollow coach in mission 2's train fight.** Its pipeline fails on
  WebGPU: "location (16) too large, total 17 exceeds maximum (16)". Two
  loads of two. Pass one value fewer, or ask the device for a higher
  limit where the adapter has one.
- **The Bow slot** and its keys: hide them, or let a bow drop.
- **Player-facing dev chrome:** the frame counter, "Rough version. Not
  finished.", the Fly button and the voice-tool credit.
- **Low-detail stand-ins at arm's length** for a few seconds after a
  jump, once in a talk with Yun. I had travelled there by debug.
- **The ending's choices:** say that the key must be held, and give the
  walk to the red door an instruction.

## Verdict

Yes, this is a fun zone, and at its best it is well above the bar. The
city is beautiful and different at every height, the missions are
inventive and well written, and the bosses teach before they test. What
stops it from being a great MMO zone sits between the missions: one kind
of sword, street gangs that repeat, no arena or public event, a sky that
stays at dusk, and nobody else about. One set piece also fails to draw
and dev labels stay on screen. The story part is close to done; the part
you would come back to every night still needs work.

## Scores as data

```json
{"zone": "nine-dragon", "side": "cleanroom",
 "sha": "620d5cd5e04a40bffe3511d1847235e1b097da94",
 "author": "opus",
 "scores": {
   "G1": 8, "G2": 8, "G3": 8, "G4": 7, "G5": 9, "G6": 7, "W1": 9,
   "W2": 9, "W3": 9, "W4": 7, "W5": 8, "W6": 6, "W7": 8, "W8": 8,
   "W9": 8, "W10": 7, "W11": 6, "W12": 9, "M1": 7, "M2": 8, "M3": 8,
   "M4": 7, "M5": 5, "M6": 8, "M7": 8, "M8": 7, "M9": 5, "M10": 7,
   "M11": 6, "M12": 8, "A1": 8, "A2": 7, "A3": 8, "A4": 7, "A5": 7,
   "A6": 6, "A7": 7, "A8": 4, "U1": 8, "U2": 8, "U3": 6, "U4": null,
   "U5": 8, "U6": 7, "U7": 8, "U8": 7, "U9": 8, "U10": 6, "U11": 4,
   "P1": 5, "P2": 7, "P3": 6, "P4": 7, "P5": 6, "P6": null, "P7": 7
 }}
```
