# The Wildshard MMO trailer: one spirit, one lap, eight bodies

> Written by: Claude

> **State:** held, 2026-12-22: G2 passed, Jake watched it ("trailer is
> done thanks"), no changes. Don't ask again. Not posted: MT22 waits
> for his "post it". Final cut
> built (voice B, Jake's pick) in `tmp/mmo-trailer/final/`: web copy,
> master, poster, captions. Blind reviews 6, 6.5, 6.5, 6.5 (r3, r4);
> on 2026-12-20 Jake chose to finish after r4's two fixes rather than
> chase the 8. After his word: publish, then delete the lanes' kept takes and layers.
> Coordinator: this session (Opus). Lanes work from
> [the lane brief](support/trailers/mmo-lane-brief.md). Asks: A59, A60.

## Why

Jake, 2026-12-18 (A59): *"The wildshard mmo concept is that you are a
human from earth and you get isekai to another world, wildshard world.
There you are a shape shifting spirit, the world is fractured and
there's all these new zones made by mad gods. when you enter the zone
you shapeshift from a spirit into the playable character of that
zones."* And: *"We have 8 zones and we can place them on a grid"*, *"a
grassy area with a village and some fields"*, *"complete the challenges
the mad gods left behind"*, *"How do we kind of make the full mmo
trailer"*.

## The concept

You fall out of a rainy Earth street into a broken land and wake as a
spirit of light. A village elder tells you that mad gods broke the land
into squares, and that crossing a border gives you the body its world
needs. Then you run one lap of the grid in a single unbroken shot,
through eight borders and eight bodies.

**That lap is the heart of it.** The
[60 s reel](support/trailers/reel-brief.md) is blows on a beat, cut
between strangers. This is one traveller and one camera move, with a
reason to go. No frame range from the reel's `edit.json` is used again.

### Concepts rejected

- **The elder's tale.** All told at a stone table, with zones rising
  from it as models. It is a lecture: the player watches and never
  moves. The table survives as one shot.
- **The eight gods.** One god presents each zone, like a villain
  line-up. It needs eight new characters and invented lore, and it
  turns into the reel's boss act.
- **Real play on staging.** The most honest, since the live grid and
  other players are real. But a crossing there is a 5 s count and a
  loading screen, Cratefall is not on it, nobody shapeshifts, and the
  zones look plainer than the rooms.

## What is true today

Read on 2026-12-18. Commits and sources are in
[the shot list](support/trailers/mmo-shot-list.md#sources).

- **The rooms were built to tile.** All eight are 500 m square cubes
  in their own code, with x east and z south, and a road entrance at
  the middle of each side. They fit a grid with no turning or scaling.
- **The live grid is 5 x 5, not 3 x 3:** 10 zones and 15 open plots,
  on 562.5 m centres, with 15 m roads between. Driftwood is its centre.
- **A live crossing is not seamless.** You stand in a gate for 5 s,
  then a full loading screen. Walk-through crossing was built and
  dropped (J352). From the road you see every zone, in low detail.
- **The engine's zones are separate, older-looking builds** of the
  same places. The rooms are richer, so all zone pictures come from
  the rooms.
- **The story exists nowhere.** No Earth, spirit, shapeshift, mad god
  or starting village in the engine, the shards, the rooms or meta's
  vision docs. The closest things are a cyan shimmer on live borders
  and concept paintings of squares joined by roads.
- **Blender 5.2 is installed but was not reachable.** The MCP could
  not connect, and its addon is out of date. Nothing here needs it.

## The grid

The village is the centre and the eight zones are the ring (my reading;
question 1). North is up.

```text
  +--------------+--------------+--------------+
  |  CRATEFALL   | PINE HOLLOW  |   MOSSGATE   |
  |  steel night |  dark forest |  storybook   |
  +--------------+--------------+--------------+
  | SIGNAL DUNES |  THE VILLAGE |    NALATI    |
  |  pale sand   | grass, fields|  wide steppe |
  +--------------+--------------+--------------+
  |   BRASSCAP   |  SKY REACH   |  DRIFTWOOD   |
  |  red canyon  |  gold clouds |   blue sea   |
  +--------------+--------------+--------------+
```

- **Six of the eight stand where they stand in the live game today:**
  Pine Hollow, Nalati, Sky Reach, Signal Dunes, Brasscap and Mossgate.
  Cratefall takes Glowfen's live square and Driftwood takes Nine
  Dragon's, as the village needs the centre. So the trailer's map is
  close to the real one.
- **The lap runs anticlockwise from Pine Hollow:** Cratefall, Signal
  Dunes, Brasscap, Sky Reach, Driftwood, Nalati, Mossgate. Each step is
  a real shared side.
- **Every border is a hard change,** which is the point of a border:
  forest to steel, steel to sand, sand to red rock, red rock to cloud,
  cloud to sea, sea to steppe, steppe to storybook. Two are weak in
  colour: Dunes to Brasscap gets pale dawn against red dusk, and Nalati
  to Mossgate gets storm grey against bright morning.
- **Skyline:** Sky Reach's islands and Driftwood's Emberpeak are the
  tall shapes to the south, the Heartpine and Cratefall's cranes to the
  north. The fly-over looks south-west from above Mossgate, a low,
  bright corner, so the tall zones stand behind the village.

**How the trailer shows it is one world:**

1. The elder's table has nine stones. The lens drops to it, then the
   stones become the land itself.
2. The fly-over holds all nine squares in one frame, each with its own
   light. The eight rooms are lit by eight different suns, which no
   grade can hide, so the story says it: *each god hung its own sun*.
3. One column of light stands over the village. It is in the background
   of every zone on the lap, because the lens runs outside the ring and
   looks in.
4. A small nine-square mark lights one square at each border, beside
   the zone's name.
5. The lap closes: the last border leads back to the first side.

## The beat sheet

**90 s.** The reel holds eight zones in 60 s by explaining nothing. This
needs about 40 s of story before the first border, and the lap needs
room to breathe. Anything longer means more scenes that don't exist yet.
The tempo is 100 bpm, so a beat is exactly 18 frames and the whole is
150 beats.

| Time      | Beat            | Picture                          |
|-----------|-----------------|----------------------------------|
| 0.0-3.0   | Cold open       | Half spirit, half gunslinger     |
| 3.0-9.0   | Earth           | Rain, a crossing, a wrong puddle |
| 9.0-13.8  | The fall        | Nine panes crack; clouds         |
| 13.8-19.8 | Waking          | Light gathers in tall grass      |
| 19.8-30.6 | The village     | Fields, the elder, the gods      |
| 30.6-42.0 | The grid        | Nine squares, one world          |
| 42.0-48.0 | The first border| Spirit becomes the hunter        |
| 48.0-64.8 | The lap         | Seven more borders, unbroken     |
| 64.8-67.8 | The breath      | The lap closes; the sky moves    |
| 67.8-81.0 | The challenges  | One attack, eight bodies         |
| 81.0-90.0 | The ending      | Other spirits, the grid, the card|

- **Cold open.** The cover is the one picture that is only this
  trailer's: a runner split by a border, light on one side, a
  gunslinger on the other, two worlds behind. No text.
- **Earth.** Through your own eyes, so no actor is needed. Wet street,
  headlights, strangers' umbrellas. The puddle at your feet reflects a
  sky that isn't there. It cracks into nine squares and you fall in.
- **Waking.** Grass from ground level. Light gathers into a body, looks
  at its own see-through hands and stands, face to the lens.
- **The village.** A walk in through the fields, with other spirits
  about. Then the elder at the stone table. Then up: eight vast shapes
  stand behind the clouds.
- **The grid.** The table's stones turn into the land. The lens climbs
  off the village and swings wide until all nine squares are in frame.
- **The lap.** Each zone has its own way to move: on foot, a zipline, a
  dune slide, a gallop, a sky dive, a manta, the wild herd, a boar
  charge.
- **The challenges.** One blow is begun by one body and landed by the
  next, across all eight final bosses, 1.2 s each. It ends on the
  gods' eyes opening.
- **The ending.** At dawn, other spirits gather in the village and
  scatter to the eight roads. The lens lifts until their trails light
  the whole grid, and the title stands over it.

### Words

Story is told by picture first. The text alone must carry it, because
the home page plays silent. The voice, if Jake likes it, is the elder's
and no one else's.

| At    | On screen                      |
|-------|--------------------------------|
| 3.6   | EARTH                          |
| 14.4  | YOU WAKE WITHOUT A SHAPE       |
| 21.0  | MAD GODS BROKE THIS LAND       |
| 32.0  | EIGHT GODS. EIGHT WORLDS.      |
| 37.0  | CROSS A BORDER. BECOME SOMEONE.|
| 65.0  | EACH GOD LEFT A CHALLENGE      |
| 84.0  | WILDSHARD                      |

The elder, 57 words:

- 15 s: *"Easy, little light. Everyone arrives without a shape."*
- 21 s: *"This was one land. Then the gods went mad, and broke it
  between them."*
- 31 s: *"Eight gods. Eight worlds, each with its own rules, its own
  sun."*
- 37 s: *"Cross a border, and you become who that world needs."*
- 65 s: *"They left a challenge in every one."*
- 82 s: *"So. Who will you be first?"*

The card: **WILDSHARD** / "Eight zones. Play them now in your browser."
/ `showcase.wildshard.io` / small: "Zones are from the games. The world
that joins them is a concept."

## The signature shot

A spirit runs left to right with the lens level beside it. A thin wall
of light stands across the road. As the body passes through, the part
beyond the wall is the new hero, in the new world. Nothing cuts.

**It works because the wall is a window.** Four layers, one camera file:

1. **The room, as played.** In the zone's own game, its hero runs a
   straight stretch under a side lens that holds them at one size and
   one spot in frame, horizon at mid-height.
2. **The same take as light.** Recorded again on the same seed and
   clock, with everything hidden but the hero, drawn as light on black.
   So the spirit has the hero's own outline and stride, and the two
   halves meet to the pixel.
3. **The near world.** Our own scene (village road, or the strip
   between zones) under the same camera. The wall is a flat pane in it
   that shows layer 1, placed by screen position. The scene's own depth
   sorts what is in front.
4. **The light spill** on the ground, the wall's glow and the sparks,
   added in our scene.

On the lap, two walls stand about 4 m apart, so for half a second three
worlds share one frame: old hero, spirit, new hero. A warm spark stays
in each new hero's chest for a dozen frames, so the eye follows one
person.

- **Different sizes.** Driftwood's and Mossgate's heroes are
  child-shaped and the rest are taller. The camera file scales with the
  hero's height, so each fills the same part of the frame.
- **Different styles and light.** Left alone. A border should look like
  a border.
- **Different engines.** Seven rooms use WebGL and Brasscap uses
  WebGPU. Only recorded frames are shared, so it doesn't matter here.
- **The unknowns:** whether two takes on one seed match exactly, and
  whether each hero can be drawn alone. Both are MT1.
- **Fallback:** the wall flares and fills the frame for 3 frames, with
  matched pose and speed on either side. It's a hidden cut, and cheaper.
  It is used for any single border that fails twice.

## What has to be made

Costs are agent lanes of an hour or less *(estimate)*. No row spends
money.

**Our own scene (the hub).** One small three.js scene for everything
that isn't a zone. It runs inside Sky Reach's dev server and borrows
that room's grass, people and building code, the way the reel's
`score.js` borrows Pine Hollow's instruments. Its look sits between the
toon rooms and the realistic ones.

| Part           | Chosen                        | Lanes |
|----------------|-------------------------------|-------|
| Earth          | Small street in the hub       | 1     |
| The spirit     | Heroes redrawn as light       | 1     |
| Village land   | New slab in the hub           | 2     |
| Grid fly-over  | Real rooms, layered           | 3     |
| Mad gods       | Cloud-hidden shapes in the hub| 1     |

- **Earth.**
  - Choice: street, puddle, rain and lit windows in the hub, seen
    through your eyes.
  - Others: Blender, rendered on this Mac, would look more real but
    needs the addon fixed and hours of rendering. Paid video generation
    can't be matched to the puddle shot. Nine Dragon's neon street is
    ready, but it's a zone and would confuse the story.
  - Risk: it looks cheap beside the zones. It is 6 s, dark and wet,
    which hides much. If it still fails at G1, try Blender.
- **The spirit.**
  - Choice: each room's hero as light, as above. In the village it
    borrows Sky Reach's body, plainer and without her hair or scarf.
  - Others: one new modelled spirit would never match eight outlines
    at the border. A ball of light is easy but has no face or hands.
  - Risk: it reads as a ghost effect. It needs a face and a warm core.
- **The village land.**
  - Choice: a broken slab with a dozen houses, fields, a crossroads,
    the stone table and eight villagers.
  - Others: filming Mossgate's village is nearly free, but viewers
    would then see one place twice. The engine's zones are plainer.
  - Risk: it looks like Sky Reach. So: clear daylight, thatch, wheat,
    and no floating islands overhead.
- **The grid fly-over.**
  - Choice: fly one camera path through all eight rooms, with sky and
    far scenery off and only the 500 m square kept. Stack the results
    far to near. The squares never overlap, so the order is exact.
  - Others: the live grid's far views are low detail, and Jake has
    parked them as bad. Moving eight worlds into one scene or into
    Blender loses their shaders.
  - Risk: the highest here. Four rooms draw only 840 to 2,400 m and the
    path needs about 3,000 m, Pine Hollow is thick with fog, and
    Driftwood's sea runs to the horizon.
  - Fallback per room: a relief model made from a top-down picture and
    its heights. Fine for far squares. Poor for Sky Reach, whose
    islands overlap.
- **The mad gods.**
  - Choice: eight huge dark shapes behind cloud, each crowned with a
    sign of its zone, never clearly seen.
  - Others: eight designed characters would cost more than the rest of
    the trailer and fix lore Jake has not written.
  - Risk: vague. Their eyes opening at 81 s must land.

## What is real and what is not

| Seconds | What                              | Status          |
|---------|-----------------------------------|-----------------|
| 9.6     | The eight blows                   | Game, staged    |
| 25.8    | Cold open, first border, lap      | Game plus joins |
| 11.4    | The grid                          | Game, assembled |
| 43.2    | Earth, village, gods, ending      | Concept         |

- **Playable now:** the eight zones, each alone, one player, no link
  between them, at `showcase.wildshard.io`.
- **Also live, not shown:** the online game at `play.wildshard.io`, with
  its own plainer versions of seven of these zones, other players, and
  the gate and loading screen between zones.
- **Not playable anywhere:** Earth, the spirit, shapeshifting, the
  village, the gods, the seamless run, and this 3 x 3 world.
- **How it stays honest:** the card promises only the eight zones and
  says the rest is a concept. No date, no "play the MMO", no player
  count. Nothing is shown in a zone that the zone can't do. The post
  that carries it repeats the card's small line.

## Rows

Code lives in `src/scripts/mmo-trailer/`. The rooms are read, never
changed: our scripts are added to the page while recording. Frames go to
`tmp/mmo-trailer/`. Shots, per-room settings and the bar's changes are
in [the shot list](support/trailers/mmo-shot-list.md).

### First, the proof (4 lanes)

- **MT1. Can every room give the layers?** The recorder: a room's take
  as played, hero as light, and hero or land as a mask.
  - Done when a table shows, for all eight rooms, the difference between
    two takes on one seed, and a still of each layer. Any room that
    can't is named with its fallback.
- **MT2. The first border.** Village (grey-box grass and road) into
  Pine Hollow, the real 6 s shot, plus one still of Mossgate's small
  hero halfway through.
  - Done when a fresh reviewer who is told nothing writes that a figure
    of light became the hunter without a cut, and the two halves meet
    within 4 pixels on every frame.
- **MT3. The grid.** 4 s of fly-over with the three hardest rooms for
  real (Driftwood, Pine Hollow, Brasscap) and flat maps for the rest.
  - Done when the clip plays with clean edges on all three squares, and
    the settings each room needed are written down.
- **MT4. The animatic.** All 90 s: existing footage, grey boxes, real
  text, a temporary score, and the elder in two voices. MT2 and MT3 are
  in it.
  - Done when it plays at 90.0 s with a picture and a sound plan on
    every beat, in three versions: voice A, voice B, text only.

**G1: Jake looks.** He gets the border, the grid and the animatic, and
can stop it or change it. After his approval on 2026-12-18 the build
does not wait for that look. If the border fails,
the trailer drops to the hidden cut or stops. If only the grid fails,
it uses relief models.

### Then the build (18 lanes)

- **MT5. Village land.** Done when three fixed views match their
  targets on a look board.
- **MT6. Villagers, the elder and the table.** Done when the elder's
  shot reads at full size with no stiff or sliding figure.
- **MT7. The spirit.** Done when waking, walking and a crowd of 40 all
  read as people of light, each with a face.
- **MT8. Earth and the fall.** Done when 3.0-13.8 s is cut and a fresh
  reviewer can say what happened.
- **MT9. The gods.** Done when a still says "eight giants in the sky"
  to someone told nothing.
- **MT10. The other five rooms' land layers.** Done when all eight have
  the full path recorded, or their fallback.
- **MT11. The grid shot.** Done when all nine squares hold together
  for 11.4 s, and the table's stones become the land without a jump.
- **MT12a-h. Eight zone takes, one lane each.** Listed in the shot
  list. Done when both layers are recorded, feet match the ground, and
  the hero holds the agreed place and size in frame.
- **MT13. The lap.** Done when 42.0-64.8 s plays as one shot, and a
  fresh reviewer stepping through each border finds no double body.
- **MT14. The challenges.** Done when eight blows connect on their beat
  and no frame comes from the reel.
- **MT15. Sound.** Done when the checks below pass.

### Then finish

- **MT16. The cut.** `cut.mjs` makes the master, a web copy under 24 MB,
  a poster and captions with one command. Done when `review.mjs` passes
  with the changes listed in the shot list.
- **MT19. One world, really walked** (Jake, 2026-12-19, after the third
  cut: "I'm missing the really hype zone transitions. Like playing in
  dunes and the. Going to the edge walking over the road and walking
  into another zone and seeing it all in engine in 3D. Need to somehow
  put all the zones in one mega game and record it lol. I'm missing the
  hype of seeing zones from other zones on the horizon."). All eight
  rooms stand at their places on the grid under one lens, joined by
  depth, with roads, one air and the others on the horizon. Proof first:
  Signal Dunes over the road into Brasscap, one take, behind the hero.
  Then the trailer's run is made this way and replaces the side-on lap.
  **The road is the alpha's** (Jake, 2026-12-19, on the first stills:
  "The real crossing is missing the 62.5m road of the grid from the
  current alpha mmo"): solid ground 62.5 m wide between two squares,
  with a 15 m asphalt road along its middle, lamps, name signs and
  roundabouts, as in the engine's `roadLayout.ts`. No bridge over a drop.
  The map flight and the walk-in still show cloud in the gaps: they get
  the same road once it is built.
  - *Done when:* Jake has seen the proof clip, and a fresh eye says of it
    that it is one world, walked through without a cut.
- **MT17. Blind review** at 8/10 or better, in rounds, by someone who
  made none of it. Before reading the bar they write down the story they
  saw. It must hold: Earth, another world, a new body at each border,
  one world of nine squares, the gods' challenges.

**G2: Jake watches with sound.** Nothing is published before his word.

- **MT22. Publish and clean, after G2.** On Jake's word: the trailer
  (`tmp/mmo-trailer/final/`, web copy also in his Downloads) and the
  flyover (A63) go on the showcase site, with the zones.json version
  bump. Then delete `tmp/mmo-trailer/` except `final/`, and the rooms'
  `tmp/trailer30/` frames (take out Driftwood's `node_modules` link
  first). Done when the site serves both films and `tmp/mmo-trailer/`
  holds only `final/`.

**If time runs short,** cut in this order: the crowd at the end, the
umbrellas on Earth, the gods' second look, then the challenges from
eight blows to five. The lap is never cut.

**Time** *(estimate, agents running)*: MT1-MT4 take about 2 to 3 hours:
MT1, then MT2 and MT3 side by side, then MT4. MT5-MT17 take about 6 to 10
hours more: 18 lanes at four at a time, then two or three rounds of cut
and review. The basis: the eight 30 s trailers took from 17:07 to 20:54
on 2026-12-18 with four lanes and 27 reviews, and the reel's second
cut took 19 minutes. Those had no new scene to build, so the village and the fly-over are the soft part of this number. At most four
lanes plus one reviewer, one or two browsers each.

## Sound

Nobody hears this before Jake, so he hears it early and it is measured
often.

- **Jake hears it twice before it is final,** at G1 and G2. At G1 he is
  asked three things: voice A, B or none; is the music right; does
  anything hurt.
- **The score** is written note by note, as the reel's was, at 100 bpm.
  One tune runs through all 90 s and changes instruments at each border.
  It stops for the puddle and again at 64.8 s.
- **The voice** is made on this Mac with VoxCPM2, which is free for
  commercial use. It is labelled as AI in the credits or post.
- **Each zone's own effects** sit on its pictures. The border has one
  sound, the same eight times, a step higher each time.
- **Checks:** -14 LUFS and true peak as in the bar; loudness every
  0.1 s, with no hole except the two written ones; the tone balance
  within 3 dB of the eight trailers' average; no single tone 9 dB above
  its neighbours (the reel had one); and Whisper, listening to the
  finished mix, writes down the elder's lines correctly.

## Seams

- **Owns:** `src/scripts/mmo-trailer/`, `tmp/mmo-trailer/`,
  `support/trailers/mmo-*`.
- **Reads, never writes:** the eight rooms and their
  `tmp/trailer30/frames`, `src/scripts/showcase-reel/`, the kit.
- **FrankenThreeD (A53) and HundredX (A54)** may change room render or
  sim code. Record from the commits named in the shot list, built in a
  scratch copy, so nothing moves mid-way.
- Work is on `main`, committed by pathspec with a journal line.

## Verification

- MT1's table is the test of the method. It goes red if a room stops
  repeating itself on one seed.
- `review.mjs` with the real cut times, then the blind review (MT17).
- Frame-by-frame strips of all eight borders, at full size.
- Jake at G1 and G2.

## Sync

- **PRD:** none. Media is not in the product spec.
- **Living docs:** the shot list carries the bar's changes for this
  trailer; `TRAILER-BAR.md` stays as the 30 s bar.
- **decisions.md:** none until Jake answers. If he confirms the story or
  the grid for the game itself, that belongs in meta's vision docs.
- **AGENTS.md:** none. No working rule changes.

## Not verified

- That any room repeats a take exactly, or can draw its hero alone.
- That any room looks right from the fly-over's distance with its sky
  off and fog down.
- That the border reads as one move. Only MT2 can say.
- The live crossing's behaviour: read from a survey of 2026-12-01, not
  run again.
- What VoxCPM2's English sounds like. Nobody has listened to it.
- Blender's tools, since it was not running.

## Open decisions for Jake

1. **Is the village the centre square, with the eight zones round it?**
   Recommended: yes. It makes exactly 3 x 3, and six zones keep their
   live places.
2. **May it go public while the story isn't in the game?**
   Recommended: yes, with the small line on the card saying so, and a
   link to the eight zones only.
3. **Do we see the mad gods?** Recommended: only as giant shapes behind
   the clouds, and the bosses are what they left behind. That keeps your
   lore open.
4. **A voice for the elder, or text only?** Recommended: decide by ear
   at G1, where you get both. The cut works silent either way.
