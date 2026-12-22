# Round-3 brief: Mossgate Hollow

> Written by: Claude (Opus 5.6, merger). Drafts by Claude (Opus 5.6)
> and Codex (GPT 6.2 sol), each blind.

- **Room:** Mossgate Hollow. **Round:** 3, a refresh against today's
  catalogue. It replaces the room's current brief. 2026-12-22.
- **Review:** the merged round-3 review, made at
  `ae09faebbeda30cb0ea820b91f81305dc0e18909`. Overall **6.94**, two
  criteria unscored (phone touch and phone frame rate).

| Category                | Score | Criteria under 7       |
|-------------------------|------:|------------------------|
| P Polished, no slop     |  6.00 | P3 6, P4 5, P5 5, P7 6 |
| A Animated and detailed |  6.88 | A6 6, A8 6             |
| G Graphics              |  7.17 | G4 6                   |
| M Good and fun MMO      |  7.17 | M2 6, M7 6             |
| U UI and HUD            |  7.20 | none                   |
| W Zone, content, world  |  7.25 | W10 5                  |

- **Weakest:** P, then A. The other four are over 7, and three of them
  have one or two rows holding them down.
- **Aim:** every scored row at 6 or more, and A, P3, P5 and P7 at 7.

## Fix first

**Already fixed since the review: being trapped by the land.** A hero
who is wedged or buried is now set free by the game, and the menu has an
Unstuck button whose first press works in the middle of a fight. The
quarry wall is no longer a trap that only death ends. Don't spend a fix
on it, only a recheck: at the foot of the quarry wall, with a Cobble
hitting you, get out alive three times out of three. The wall filling
the view there is still open; borrow 1 covers it.

No commit since the review touches the rest.

1. **The fall into the Long Stair.**
   - *Wrong:* a few steps east of Maeve's kiln, a jump to the south-east
     drops the hero through the ground into the Long Stair. A level-3
     hero lands among level-18 Hushlings and dies, and the barred door
     is bypassed. The new rescue doesn't help: to the game, he is simply
     standing in a cave.
   - *Fixed when:* 200 jumps round the kiln and the well-house, in every
     direction, on foot, rolling and on the boar, all land above ground
     while the door is barred, with no rescue firing. Do the same where
     any other tunnel runs close under walkable grass. The door still
     lets you in once the story opens it.
2. **The first packs swarm.**
   - *Wrong:* four mosslings go for a level-1 hero together in the
     meadow, and three snuffers wind up at once at a thicket brazier.
     The meadow pack killed one new player twice in six minutes.
   - *Fixed when:* one foe at a time attacks a hero of level 1 to 3, and
     never more than two after that. Near and far attackers share that
     one count, from the start of the windup to the end of the blow.
     Those waiting circle, taunt or creep. Log every windup for ten
     minutes in each of the six surface bands. Three fresh 15-minute
     runs have at most one death each, and a hero who stands still must
     still lose health.
3. **Waking far from where you fell.**
   - *Wrong:* when snuffers put out the last fire you lit, you wake by
     the Hollow's pond, however far off that is. One death in the
     thicket cost 169 m, and snuffing fires is what snuffers do.
   - *Fixed when:* you wake by the nearest fire still burning that you
     could walk to: on the same side of the ground, over or under the
     hills, and not behind a closed gate. The pond is only the last
     resort. In each of the six surface countries and one below, put out
     the last-lit fire with another lit nearby and die: seven of seven
     wake at the nearer fire.
4. **Foes where they don't belong.**
   - *Wrong:* a high-level bog toad wandered on to the Stepping Stones
     and killed a level-2 hero in mid-run, and Burrbeard can start his
     fight with someone just walking the road before his chapter.
   - *Fixed when:* nothing hostile comes within 20 m of a course while
     its clock runs, unless the course is a fight; run each of the
     thirteen once at its lowest level, and the Stepping Stones three
     times with a toad beside the bank. Burrbeard holds his own marked
     ground and fights only when you step on to it: walk the road past
     him five times and he never starts.
5. **Praise for a run that scored nothing.**
   - *Wrong:* a run of 0 points on the Archery Green can be handed in,
     and Pip says you hit a rolling wheel.
   - *Fixed when:* the hand-in needs what the quest asks for, and Pip's
     line matches the board: one for a wheel, one for butts and birds
     only, one kind line for nothing at all with "try again" next to
     it. The reward pays once. Hand in the worst possible run to every
     other course giver and check the same.
6. **An arrow that gives up at walls.**
   - *Wrong:* the arrow is no help at the low wall by Marigold's cart,
     at the mill on the way to the Ford, or on the quarry floor below
     Flint, and the Ford's wet bank slides you back down.
   - *Fixed when:* at each of the three, the arrow points at the next
     turn you can really take (the stile, the plank, the ramp) and holds
     it until you have passed it. Follow it blindly from three starts at
     each place: nine of nine arrive with no turning back and no snag.
     The wet bank has one plain way up that never slides you back.
7. **Small things that mislead.**
   - *Wrong:* when your carried flame has died, a cold brazier asks for
     a flame but never says yours went out or where to get another. The
     Cold Hearth's step is cut off with dots. On desktop "Click to
     return" stays up if the browser refuses the mouse. In zone chat,
     "where was it?" answers with the newest sighting, not the one you
     asked about.
   - *Fixed when:* the prompt says the flame is out and names the
     nearest burning fire, and the arrow leads there and then back to
     the step. Every main step reads in full in the log in portrait. The
     return chip goes away or works on the next click. With two rares
     called out, asking about the older one gives its bearing and
     distance.

## Five borrows

### 1. A lens that keeps its subject

**Lifts:** G4 6 → 7, M7 6 → 7 (with fix 2), P4 5 → 6 (with fixes 1 and
6).

**Build.** One rule for every fight and every story shot: what matters
is in the picture. Today a phone fight shows the hero at the bottom edge
looking at trees while the foe is out of frame, and three story shots
miss their subject.

- **Both of you in the picture.** From the first windup the lens eases
  back and up, within half a second, until the hero and the foe he faces
  are both whole in the frame. The hero stands between 15 and 25 % of
  the frame's height, clear of the thumb buttons. A second attacker is
  in the frame too, or has his mark at its edge at least 0.6 seconds
  before the blow lands.
- **Never in the stone.** The lens slides along a wall or lifts over it;
  it never goes inside rock, trunk, hedge, rail or cottage. Backed
  against a cliff, it climbs and looks down over the hero's head.
  Whatever still stands between lens and hero is cut away in the hero's
  shape.
- **The thumb wins.** Any drag on the view is obeyed at once and left
  alone for two seconds.
- **The great fights have a third subject.** Against Old Hush the lens
  also keeps the hearth, or an edge mark in the hearth's colour when he
  pulls you to the far wall. Every elite and boss shows his head and his
  weapon at each windup.
- **Three story shots, framed again.** The meadow's last brazier shows
  the fire and the daisies opening behind it, not the tower's blank
  wall. Burrbeard's exit shows Burrbeard going, not an empty lift. Old
  Hush's defeat shows his face and the hearth as he folds down, not the
  hero's hat. Then walk every other scripted shot in the main line by
  the same rule.

*Check.* Stage eight fights: the first meadow pack, the Ford bank, the
quarry floor with your back to the wall, a thicket brazier, the bog
causeway, the ridge, the Great Barrow and the Cold Hearth. Film 20
seconds of each in portrait and landscape and take two frames a second.
In at least 90 % of the 640 frames the hero and his foe are both in view
and not hidden; in none is the lens inside something; and no near
surface fills half the frame for longer than half a second. In the three
story shots, played from their live triggers in portrait, landscape and
desktop, the subject is whole and in the middle half of the frame for at
least two thirds of the shot.

**Source.** Driftwood R3 for framing: G4 7, the only zone there
(*"Cutscenes frame faces and hands well, and the ending is composed shot
by shot"*), and M7 7 for *"ground telegraphs and off-screen arrows"*.
See `docs/media/features/story-the-supper-d.jpg` in its repo. It isn't
the model for the fight lens: *"The camera fails in the big fights"* is
its own weakness. No zone reaches 7 on P4, so the wall rule comes from
the catalogue's outside bar, Breath of the Wild: *"the camera pulls in
rather than clipping through"*.

### 2. A sky under the hills, and no blank wall

**Lifts:** P3 6 → 7. G2, P1 and W12 should feel it too; not counted.

**Build.** Off the roads the land goes plain: flat dark floors under a
black nothing below the hills, and big pale faces above them. Finish
both.

- **A roof you can look up at.** In each of the seven countries under
  the hills the roof is the underside of the hill: folded bands of earth
  and rock with painted light on their edges, and the roots of what
  grows above hanging through. You can tell where you are by looking up:
  the Great Oak's roots over the Root Halls, lamp-lit beams of root over
  the Lantern Market, rivers of glowworms over their caves, bog water
  dripping over the Drowned Places, old laid stone over the Barrow
  Roads, dressed steps and arches down the Long Stair, smoke-black rock
  with one thread of daylight over the Cold Hearth.
- **The roof wakes.** The land's own magic, upside down: light a fire
  under the hills and colour runs up the nearest root and out across the
  roof for about four seconds, to 40 m round, and stays. Every fire down
  there does it. The first one, in the Root Halls, holds the lens on the
  roof while it happens.
- **Floors with a lie to them.** Each country has its own ground: leaf
  mould over ridges of root, laid flags with ruts, blue silt with still
  pools, drowned boards, an ash-ringed, cracked floor for the Cold
  Hearth. No more than 8 m of level bare floor in a line, arenas apart,
  and an arena's floor carries its own mark.
- **The Toadstool Drop.** From the lip you see the bottom glowing far
  below. The shaft's wall has shelves of fungus, roots and old rope
  pegs, the caps have gills when seen from below, and each cap you land
  on lights the ring of wall beside it, so the way down is a lit spiral
  above you by the end.
- **Pale faces.** The Ford bank, the quarry walls, the bog's banks, the
  sluice's panels and the slopes behind the archery butts get ledges,
  broken corners, seams of a second stone, tongues of moss, ferns, seeps
  and nests, carried round every corner. Seen from 3 m, no bare patch is
  larger than 4 m by 4 m. Asleep, the same detail shows in pencil.

*Check.* Pick three spots by lot, off the road, in each of the fourteen
countries. At each, turn through eight headings in portrait: 336 frames.
Open sky and water apart, not one has a single flat tone over more than
40 % of it or near-black over more than 30 %. Stand in each
under-country and look straight up: a fresh agent given only the seven
pictures and the seven names matches them all. Nothing gets heavier: no
place draws more than today's worst place, and memory after a walk
through all fourteen is no higher than before the work.

**Source.** Driftwood R3: P3 7, level with the best, and G2 8 and P1 8,
the best. Its under-land is *"a full second map with its own town, not a
cave"*, *"Backs and undersides seen from the zipline and the water are
real"*, and it is called *"a second wow as strong as the first"*. The
shape to take is a ceiling that is the view, and a different floor for
each place: `docs/media/zone/dry-deep-ceiling-d.jpg` and
`docs/media/zone/lanternroot-p.jpg` in its repo. The memory line in the
check is a warning from the same review: that build refreshes or crashes
on Jake's iPhone, memory suspected.

### 3. One honest climb, from level 1 to Old Hush

**Lifts:** M2 6 → 7, P7 6 → 7. It is also the proof behind P5 and W10.

**Build.** You can always tell what you can fight, the borders hold, and
the whole road has been walked once without help.

- **Danger you can read.** Foes' names are already tinted by level, and
  players don't notice. Use one scale everywhere: grey (5 or more levels
  below you), green (2 to 4 below), yellow (within 1), orange (2 or 3
  above), red (4 or more above). Make it strong enough to read on a
  phone over pale ground, and use the same five on the target's frame,
  the minimap, and each country's levels on the map and the fingerposts.
  The first orange foe you meet brings one short hint, once.
- **Givers by level.** A grey "!" stands over anyone whose work is still
  too high for you, seen from 40 m, with the level it needs when you
  come near. It turns yellow the moment you reach that level, and one
  line says who: "Fennick has work for you now."
- **Levels from fighting.** At least 60 % of each level's experience
  comes from fights. Take the share from hand-ins and finds and give it
  to foes; don't cut the total, because the main line alone must still
  bring you to every chapter at its level.
- **Borders that hold.** Roaming foes turn back at the edge of their
  country. On a road, nothing is more than three levels over what the
  last fingerpost promised.
- **A fair last fight.** A level-20 hero with the weapon the main line
  gives and no kiln work beats Old Hush in four minutes or less of good
  play; today that is about seven. A well-forged weapon still makes it
  about two and a half. Trim his health, not his attacks, his helpers or
  the hearth. At the last fire before each dungeon boss and before him,
  a pot on the coals fills you up to three cakes each time you wake
  there, so a second try is never a bare one.
- **The proof.** One unbroken run from a new save to the ending card on
  the phone layout with ordinary touch input: no protected hero, no
  moved foe, no rebuilt save. On the way, close the game once under the
  hills and Continue, turn the phone once in the middle of a fight, die
  once in the thicket, and lose once to Old Hush and win the rematch.
  Level, pack, chapter and lit fires are the same after each. After the
  card, press Keep playing, reload, and the finished story is still
  there.

*Check.* The run's log shows the level at the start of every chapter
(never more than one from the chapter's own), the share of experience
from fights at each level, every death and wake, and the total time. It
has no page errors, no falls through the land and no rescues. A fresh
agent shown ten foes in the five colours picks out the ones to leave
alone.

**Source.** Driftwood R3: M2 7 and P7 7, both level with the best.
*"Bands are clear by place, and the main path keeps pace: the bot ended
at level 19 to 20 with no grind"*, and *"Bots cleared all 13 quests from
level 1 to the ending without an edited save, death and retry work with
boss checkpoints"*. Its two misses are the warnings here: *"The colours'
meaning is never explained"* and *"used-up food means a bare retry"*.
The grey or gold marks over givers are Sky Reach R2's (M2 7), and the
reload, death and turn-the-phone steps are Cratefall R3's (P5 7:
*"deaths, night, supply drops, checkpoint loads, landscape and desktop
reflows"*), because Driftwood's own P5 is 4.

### 4. Folk you'd know by their shadow

**Lifts:** A6 6 → 7.

**Build.** Today everyone in the Hollow is one block body with mitten
hands and one face, told apart by hat and colour. Twelve people get a
body and a face of their own: Wren, Granny Teasel, Fennick, Old Ashby,
Marigold, Cinder Maeve, Bryony, Osier, Pip, Sedge, Glim and Dunmow at
the Kettle and Wick.

- **Builds.** At least five different ones, from about three quarters of
  the hero's height to a third taller: a bent back, a barrel chest, a
  long thin reach, a low round one, a child's size. Shoulders, hips,
  elbows and knees show under the cloth; nobody is a cone on legs.
- **The outline says the job.** Wren leans forward with wick scissors at
  the waist; Granny Teasel is low and round-shouldered with a
  twig-handled basket; Fennick is spare, with a crook and a knotted
  cape; Marigold is square, with a pack of hanging pans; Maeve has broad
  forearms, tongs and a scorched apron; Bryony stands wide in high boots
  with a lead rope; Osier has a half-made basket on one arm; Sedge has
  the pole. The thing is held in a hand and used.
- **Faces.** Each has its own nose, brow, jaw and eye shape, and shows
  its age. Four looks each: at rest, glad, worried, cross. Hands have a
  thumb and fingers that close round things.
- **One piece of work each.** Everyone has one job they do with their
  hands, 8 to 20 seconds long, and stops to turn to you when you come
  within 3 m.
- Passing adventurers and market folk draw on the same five builds, so a
  crowd of eight never shows the same outline three times.

*Check.* Print the twelve as black shapes 120 pixels high: a fresh agent
given the twelve names and jobs matches ten. From six metres in a
portrait walk, with names hidden, the six you meet first can still be
told apart. In the talk shot no hand is a mitten and no two of the
twelve share a face. Stand in the yard for three minutes: at least six
people do something with their hands.

**Source.** Driftwood R3: A6 9, the best in the catalogue (*"A cast you
would know from a shadow"*, with faces that *"hold up in close shots"*).
See `docs/media/features/voiced-talk-p.jpg` in its repo. Its background
folk *"repeat a few bodies and hats"* and mostly idle at their posts,
hence the crowd rule and the one piece of work each.

### 5. A boar worth whistling for

**Lifts:** A8 6 → 7. M8 gets better inside its 7.

**Build.** The boar looks small and plain under his rider. He is meant
to charge at well over twice a runner's speed, yet the review's players
got about 7 m/s out of him, hardly more than running. The zone promises
a headlong, snorting charge.

- **First, let him run.** Find out why a player on a phone doesn't reach
  the charge, and make it the natural thing: stick held full, one press,
  and he is at full charge within a second and a half. The loaner too.
- **The beast.** Bigger: his shoulder at the hero's chest, wide enough
  to fill a gate. A bristling ridge down the back, a low heavy head,
  curved tusks, a hump of shoulder and tucked haunches that work as he
  runs. A proper saddle cloth, girth and bridle.
- **Three paces you can name from the side.** Walk, trot and charge,
  each with its own footfall, lean and dust. The rider rises with the
  trot, goes flat along the neck in the charge while the lens drops and
  widens, and sits back when the boar digs in to stop.
- **Weight.** He plants his outside feet in a tight turn, gathers before
  a wall and lands forefeet first. Hedges burst. A wall up to the hero's
  waist is cleared with no loss of speed; at a higher one he props and
  slides along it, never running on the spot. A stop from the charge is
  a skid of 5 or 6 m.
- **He is somebody.** Four things he does when left alone: rooting,
  scratching on a post, shaking off rain, falling asleep. The one you
  win over differs from Bryony's loaner: his own coat, a torn ear, a
  lantern on the bridle.
- **The drifters.** The seed spirits beside a long glide are plain green
  blobs. Make three kinds, with husks, feathery tails and faces that
  show against the sky. They draw in on a gust, copy your turns and peel
  off before you land.

*Check.* Eight still frames from the side, two in each pace and two
standing: a fresh agent sorts them by pace. On the phone layout, 100 m
of open downs from a standing start takes under 8 seconds, on your own
boar and on the loaner. Ride ten hedges and ten low walls at the charge
without dropping below 9 m/s. Three laps of the Boar Run show the next
hoop from every bend, and its medal times are set again if laps get
faster. On one glide, pick out all three spirits against sky and against
pale rock.

**Source.** Nalati R2: A8 8, *"The horses are the zone's best assets"*,
with *"a readable walk, trot and canter"* and *"the rider dropping into
a gallop posture"*, and 14.3 m/s about 1.4 s after the burst *"with a
lower gallop camera"* (M8). See
`docs/media/clips/gallop-the-wolf-road.mp4` in its repo. Driftwood R3
was looked at first and is level at A8 8, but its mounts are a boat and
a swimming manta; a boar needs a four-legged gallop.

## Projected scores

| Category | Now  | After    | What moves                       |
|----------|-----:|---------:|----------------------------------|
| G        | 7.17 | 7.33     | G4 6 → 7                         |
| W        | 7.25 | 7.33     | W10 5 → 6                        |
| M        | 7.17 | 7.33     | M2 6 → 7, M7 6 → 7               |
| A        | 6.88 | 7.13     | A6 6 → 7, A8 6 → 7               |
| U        | 7.20 | 7.20     | nothing; no row is under 7       |
| P        | 6.00 | 6.83     | P3 6 → 7, P4 5 → 6, P5 5 → 7,    |
|          |      |          | P7 6 → 7                         |
| Overall  | 6.94 | **7.19** |                                  |

- **P5** goes to 7 because only the Long Stair fall and the quarry trap
  held it at 5; no session logged an error. A real phone could still
  change that: nobody has run this build on one, and one session held
  632 MB.
- **P4 and W10** stop at 6 because no zone has done better on either.
- **P stays just under 7.** If borrow 2 clears every blank face the
  review names, P1 could reach 8, which makes P 7.00 and the overall
  7.22. That is the upside, not the forecast.

## Not this round

- **Phone frame rate, heat and memory.** Unmeasured. The worst place
  draws about 2.5 million triangles, so ask for a real iPhone run around
  borrow 2.
- **Thin rain, dark wet nights** and washed-out glide views at phone
  size (G3, G6).
- **People's daily rounds**, somewhere else to be after dark, and an
  acted scene for each chapter (A7 is at 7).
- **Small foes fade out** instead of falling with their own end (A3 is
  at 7), and some share a shape: Gloomling, Road Bogle, Hushling (A4).
- **Bounty rows that are mostly kill counts** (W6), and secrets that
  only show up close (W8).
- **Mistfall and the stampede** were not seen to the end by any
  reviewer, and the shrine's rain doesn't show its time left from afar
  (W11).
- **Acorns pile up early**, with little to buy before level 4 (M5).
- **No gear slots or paper doll**, and gear doesn't change the hero's
  look (U8, A1).
- **HUD crowding in the first fights**, and four thumb circles on a
  quiet walk (U3, U11).
- **The loading picture** repeats the title's view (U2).

## Where the drafts differed

**Fixes**

- **Both had:** the Long Stair fall, the packs, the far wake, Pip's
  praise, the toad on the Stepping Stones and the dead flame. Joined.
  From Codex: no rescue may fire in the jump test, the wake respects
  closed gates, the reward pays once.
- **The quarry wall pinch (Codex): not a fix.** Opus had it as already
  solved, and the save commits show it: automatic rescue, plus an
  Unstuck button that works in a fight. It is a recheck, and its view is
  in borrow 1.
- **Three story shots (Opus a fix, Codex part of a borrow): moved to
  borrow 1.** The review calls them real but keeps them out of its
  fix-first list, and they are the same job as the fight lens.
- **Burrbeard on the road (Codex; Opus left it out): kept** in fix 4.
  The review names it under W5.
- **The arrow at three walls and the wet bank (Codex, in a borrow): kept
  as fix 6.** The review ranks local route cues ninth of its gaps.
- **The cut-off step, the return chip and the chat reply (Codex): kept**
  as one small fix, 7. All three are in the review's notes.

**Borrows**

- **Folk and the boar:** both drafts, same sources. Folk takes Opus's
  twelve people and builds with Codex's props. Its daily rounds and
  thirteen acted scenes are dropped, because A7 is already at 7.
- **The boar's speed is corrected.** Opus asked for a charge of 13 to
  14 m/s. The room's boar is already set to go faster than that, at the
  reviewed version too, so the job is to let players reach it.
- **The lens:** a full borrow in Opus, half of one in Codex. Kept as a
  full one, since it is the review's third-largest gap and lifts three
  rows. Opus's deaths for small foes are dropped (A3 is at 7).
- **The land:** Opus did all fourteen countries, Codex four places. Kept
  Opus's, because the review names void roofs and flat floors across the
  whole under-land, and added Codex's quarry corners and cap gills.
- **The climb:** Opus's levels and colours joined with Codex's reloads,
  deaths and rematch. Codex left levels out, but M2 is one of M's two
  rows under 7. Opus wrote the colours as new; the room already tints
  names and has a grey mark on its map, so the ask is to make them read.
- **Walkable approaches (Codex) isn't a borrow.** Its route half is fix
  6 and its lens half is borrow 1. The Tumbledown ball check is dropped;
  the review names no fault there.
- **Projections:** both drafts had P at 7.00, Codex through P4 at 7 and
  Opus through P1 at 8. Neither is counted: no zone is above 6 on P4,
  and P1 is a hope.

```json
{"room": "Mossgate Hollow", "slug": "mossgate", "author": "merged",
 "review_sha": "ae09faebbeda30cb0ea820b91f81305dc0e18909",
 "fix_first": ["The fall into the Long Stair",
               "The first packs swarm",
               "Waking far from where you fell",
               "Foes where they don't belong",
               "Praise for a run that scored nothing",
               "An arrow that gives up at walls",
               "Small things that mislead"],
 "borrows": [
  {"title": "A lens that keeps its subject",
   "criteria": ["G4", "M7", "P4"],
   "source": "Driftwood R3, with outside (Breath of the Wild)"},
  {"title": "A sky under the hills, and no blank wall",
   "criteria": ["P3"],
   "source": "Driftwood R3"},
  {"title": "One honest climb, from level 1 to Old Hush",
   "criteria": ["M2", "P7"],
   "source": "Driftwood R3, with Sky Reach R2 and Cratefall R3"},
  {"title": "Folk you'd know by their shadow",
   "criteria": ["A6"],
   "source": "Driftwood R3"},
  {"title": "A boar worth whistling for",
   "criteria": ["A8"],
   "source": "Nalati R2"}],
 "projected": {"G": 7.33, "W": 7.33, "M": 7.33, "A": 7.13, "U": 7.2,
               "P": 6.83}}
```
