# Round-3 brief: Mossgate

> Written by: Claude (Opus 5.5, merger). Drafts by Claude (Opus 5.5)
> and Codex (GPT 6.2 sol), each blind.

- **Room:** Mossgate Hollow (`mossgate`), round 3. Repo
  `~/projects/game-demos/mossgate-clean-room`.
- **Review:** `ZR/cleanroom-mossgate-r3/REVIEW.md`, merged, at
  `ae09faebbeda30cb0ea820b91f81305dc0e18909`.
- **Overall 6.94** (2 `?`: U4, P6).

| Category                  | Score |
|---------------------------|------:|
| G Graphics                |  7.17 |
| W Zone, content, world    |  7.25 |
| M Good and fun MMO        |  7.17 |
| A Animated and detailed   |  6.88 |
| U UI and HUD              |  7.20 |
| P Polished, no slop       |  6.00 |

- **Weakest categories:** P (6.00) and A (6.88), the only two under 7.
  Rows under 7: W10 5, P4 5, P5 5, G4 6, M2 6, M7 6, A6 6, A8 6, P3 6,
  P7 6. Nothing scored 0–2.
- **Last round's asks** checked against the room's `docs/BORROW-R2.md`;
  items marked **still open from the last round** were asked for there
  and the newest play still meets them.
- **Author:** merged. **Date:** 2026-12-07.

## Fix first

Everything here is broken or unfair now, and comes before any borrow.

1. **The jump into the Long Stair** (still open from the last round).
   Two steps east of Maeve's kiln in the Hollow, a level-3 hero who
   jumps while steering south-east falls through the ground into the
   Long Stair among level-18 Hushlings, long before the stair's
   chapter; it happened four times across two separate plays and ends
   in death or a desperate climb. The barred well-house door is not
   enough: the ground around it leaks. *Fixed when:* from a level-3
   save before the stair's chapter, 50 jumps at every heading in a
   10 m circle round that spot, a walk, a sprint and a roll across the
   cut both ways, and a walk round the whole well-house footprint all
   leave the hero on the surface; the intended descent opens with the
   story and walks clean after it does.
2. **Two attackers at a time** (still open from the last round). Four
   mosslings attack a level-1 hero at once in the first five minutes
   and killed a fresh hero twice; three snuffers wind up together at a
   brazier. The off-screen warning marks work; the cap on attackers
   does not. One mossling lowers its cap and steps in while the rest
   circle outside staff reach; at a brazier one snuffer pulls the hero
   away while another goes for the fire. A foe already committed to a
   blow keeps its turn through its recovery, and a missed attack leaves
   a window to punish it before it strikes again. *Fixed when:* across
   20 fights in the first six bands, including a roll into a second
   pack, never more than two foes are in a windup or a swing at once
   (one at levels 1–3), the rest circle at 4–8 m, every off-screen
   strike warns at least 0.6 s ahead, and a fresh level-1 hero beats
   the first mossling pack by plain attacks in 9 of 10 tries.
3. **The camera keeps the fight and the moment** (still open from the
   last round). On the phone the hero sits at the bottom edge facing
   trees while the foe is off frame, and the yard wall, sluice rail and
   quarry wall fill the view. Scripted shots miss their subject: the
   Ford brazier's line plays over the tower's blank wall, Burrbeard's
   exit shows an empty rope lift, Old Hush's defeat shows only the
   hero's hat. *Fixed when:* in 30 s each of melee in the meadow, at
   the quarry wall and at the Cold Hearth, at 402×874 portrait and in
   landscape, hero and current target are both in frame in 95 % of
   sampled frames, foreground covers less than a fifth of the screen,
   and the camera draws in before it would sit inside rock or a body;
   replayed from their normal triggers, the Ford brazier shot shows
   the fire catching, Burrbeard's shows him leaving, and Old Hush's
   fall holds in frame for 2–3 s.
4. **Wake at the nearest lit fire.** When the last fire you lit has
   been snuffed (snuffers do this on purpose), you wake at the Hollow
   pond: a death in the Oldoak Thicket woke the hero 169 m back.
   *Fixed when:* die beside the Great Oak with its brazier lit, then
   again after a raid snuffs it while another Thicket fire burns: the
   first wakes at the Great Oak, the second at the nearest reachable
   lit fire on the same layer, within 60 m where one exists, with gear
   and quest progress kept; the same holds under the hills.
5. **The quarry wall trap.** On the quarry floor near (202, 192, -136),
   below the tower, a Cobble's blows push the hero into a wall that
   fills the view; steering and jumping barely move the hero, and
   "Return to the road" refuses during a fight, so death is the only
   way out. *Fixed when:* from both sides of the tower, including a
   knockback into the foot of the wall, the hero walks free within 1 s
   and reaches the ramp within 10 s alive; the camera pulls in rather
   than showing stone; and "Return to the road" works in a fight after
   a short channel or is never the only exit.
6. **Slopes, banks and the arrow** (partly still open from the last
   round). The hero slides on slopes and can stand on near-vertical
   banks; the wet Ford bank took repeated corrections; the arrow gives
   no help at the low wall by the pedlar, the mill and the quarry
   floor; the cold Stile brazier does not say the carried flame ran
   out. *Fixed when:* a walk of every waymarked road both ways (the
   pedlar to the gate, the Stile to the Ford by the mill, the quarry
   floor to the rope lift among them) has no stall over 1 s while
   following the arrow; the hero cannot stand on ground too steep to
   walk, and the Ford bank on foot or at a sprint stops on visible
   footing or leads back to the road; the arrow leads round each of
   those three walls without a jump or a guess; a cold brazier's prompt
   says the flame has gone out and points to a lit fire to take a new
   one from.
7. **Foes stay where they belong** (partly still open from the last
   round). A high-level toad killed a level-2 hero mid-way across the
   Stepping Stones; Burrbeard can engage on the road before his
   chapter. *Fixed when:* while a course's timer runs no roamer comes
   within 15 m of its line or landings, roamers turn back 40 m from
   home, and the signed Meadow route walks clean past Burrbeard's gate
   before his chapter until the hero approaches it on purpose.
8. **Courses tell the truth.** At the Archery Green a run recorded at 0
   points and 0 of 14 still opens the hand-in, and Pip says "You hit a
   wheel! A rolling one!"; on the Boar Run a hedge can hide the next
   hoop at a turn. *Fixed when:* a zero run offers a retry, not a
   hand-in; a scoring run with no wheel hit and one with a wheel hit
   each get a line naming only what was hit; the reward needs the
   offer's mark and pays once; at race pace the next hoop or its
   marker shows before each hedge turn.
9. **Old Hush's length** (still open from the last round). With 28 194
   health he falls in about 2:36 to a hero with a +5 axe, but an
   under-geared level-20 hero took about 7 minutes and a health boost.
   *Fixed when:* fights at level 20 with two loadouts the main line and
   the pedlar give by then, one with no extra kiln grinding, last 3–5
   minutes each with ordinary damage and healing and no boost; blows
   still glance off before the Cold Hearth is lit, and the relight and
   defence are still needed.
10. **One message at a time, and small HUD faults** (the toasts still
    open from the last round). Loot lines stack three deep under the
    tracker and an early fight stacked a tip, a quest change, threat
    names, coins and drops at once; the tracker can narrow to one of
    two objectives once its card fades; long steps truncate ("Light
    the Cold Hearth with the..."); a chat question picks the newest
    sighting, not the one asked about; on desktop the "Click to return"
    chip stays up when pointer lock is refused. *Fixed when:* one toast
    shows at a time for 2.5 s, one fight's loot merges into one line,
    and the first fight shows at most one tip and one toast together;
    "The Meadow Wakes" shows both counts after its card fades; the Cold
    Hearth step reads whole at portrait width; asking about an older
    sighting after a newer one arrives gives that sighting's bearing;
    a refused pointer lock leaves a working way back that clears.

The rest of last round's list (the main tracker, the wick drop, one
press at the Ford, Burrbeard's adds, Mother Brindle's title, the
archery bow and lift prompt, solid folk, touch words) is not named in
the newest play; confirm each still holds, then move on.

## Five borrows

### 1. A run from first flame to last that needs no help

P7 6 → 8 (supports P5 5 → 7, M6 7).

**Build:** Two fresh level-1 saves reach Old Hush, Wren's hand-in and
the zone-complete card with nothing forged: no unkillable hero, no
level or health edits, no staged or rebuilt saves, no foes moved by
hand. One run plays by touch at phone portrait (the zone's walk bot
may drive it), one by hand on desktop, both with ordinary inputs,
damage and progression, earning the gear, the gate levels and the Last
Ember on the way. Each includes at least one death and a wake at a
nearby fire, and a quit and Continue before the finale. To make that
true:

- The main line and the fights on its way bring the hero to each
  chapter's level on arrival, with no side grinding.
- Every mini dungeon on the main line has a rest fire at its door and
  one half way, and food on sale or dropped before it, so a hero in the
  pedlar's gear for that band clears it with three deaths or fewer.
- The save is written after every quest step and survives a phone
  browser being closed and reopened in every chapter.
- Every foe and boss the main line needs stands where the hero can
  reach and fight it.
- After the card, Keep playing, then quit: Continue on the title lands
  on the finished save with the completion, the rewards and the card's
  counts of fires, courses, bounties and secrets unchanged.

*Check:* a run log per chapter with time, deaths, level on arrival
against the chapter's level, and a line that says no debug tool was
used; shots of the opening save, a wake, Old Hush's defeat, the
hand-in and the card from each run, and the resumed finished save.

**Source:** Nalati (clean room), P7 8: "Both reached the end from a
fresh level-1 save with no forged state (Opus by the zone's bot on
touch, Codex by hand and bot) … Death woke the hero by the fire, and
the title's continue restored the finished save"
(`ZR/cleanroom-nalati/REVIEW.md`, P7; catalogue P7). The gap it closes:
the room's R3 P7 is 6 because no lane ran level 1 to the boss and the
room's own runs used immortality in chapters 9–12 and a rebuilt phone
save.

### 2. Cliffs, caves and banks finished all the way round

P3 6 → 7 (supports G2 7, G4).

**Build:** Finish the eight places where turning or dropping finds
blank ground, these four first: the Ford's cliff and bank, the quarry
walls and floor, the Toadstool Drop's shaft and the Cold Hearth; then
the bog basin's banks, the sluice and millrace, the Root Halls and the
Long Stair.

- Rock faces carry strata, ledges, cracks, moss pads and roots, with a
  change every 4–6 m of face, so no flat plane fills more than a third
  of any play frame; the Ford bank's stone courses meet its waterline,
  and the quarry floor has cut faces and spoil with visible footing.
- Cave roofs are closed: roots, dripstone and rock overhead, never the
  black of an empty sky. Looking up 45° from any cave floor shows a
  roof within 25 m; the Cold Hearth has a ceiling and a floor edge lit
  by its hearth.
- Cave floors are patches of flag, earth, root and pooled water, not
  one flat sheet; the Toadstool Drop's shaft is root-lined, drawn and
  lit from cap to cap through the last bounce.
- Each place keeps its own colour and light under the hills, so the
  Cold Hearth, the Root Halls and the Long Stair stop sharing one dark
  floor.

*Check:* at each place, from reachable footing and from its lower or
reverse route, a four-heading orbit by day and by night (with the near
fire lit and cold below ground), one camera looking up and one at hero
height in a fight; the full Toadstool Drop played. Eight sheets, none
with a blank plane over a third of the frame, a void, floating trim or
a seam at the ground.

**Source:** Sky Reach, P3 7: "Free-camera orbits of Kitewick (four
sides) and the Crown (four headings) hold up with no unfinished backs;
keels have strata from below, and bridge backs and island undersides
are authored, even seen in a fall" (`ZR/cleanroom-sky-reach/REVIEW.md`,
P3; catalogue P3). Still open from the last round ("Every metre"); the
R3 review still names flat cliffs, flat cave floors under a void and
the Toadstool Drop's black shaft.

### 3. Every face in the Hollow its own

A6 6 → 7 (supports A7 7, M1 7).

**Build:** Give each named person in the Hollow and the Lantern Market
a body, a face and hands of their own, so the job reads before the
name plate; Wren, Granny Teasel, Maeve and Bryony first.

- Bodies: height, girth, stoop and stance differ person to person; no
  two named folk share height (within a tenth), build and headwear.
- Faces: brows, eyes, nose and mouth differ, and in the talk shot the
  brows and lids move with the line.
- Hands: a thumb and parted fingers in the talk shot, closed round the
  trade tool.
- Workwear and a tool that say the trade at 10 m: Maeve's leather
  apron and soot, Bryony's halter over her shoulder, Marigold's shawl
  and purse, Old Ashby's long coat and stone-reading staff, Pip's
  quiver.
- A trade line under each name ("Charcoal burner", "Pedlar").
- The unnamed villagers and travellers use at least four body types.

*Check:* Wren, Granny Teasel, Maeve and Bryony seen front, side and
back at 10 m with names hidden: a player matches all four to their
trade; a lineup of every named person in flat black: someone who has
played matches nine of ten silhouettes to names; a talk close-up of
each shows fingers and moving brows.

**Source:** Brasscap R2, A6 7: "The close-ups hold up: Larkin's face,
eyes and brows, star, vest buttons and buckle; Fitch's apron and
Kessler's hat and porch posture name their roles before the plate
does, and each named NPC has a role tag and a look of their own"
(`ZR/cleanroom-brasscap-r2/REVIEW.md`, A6; catalogue A6). Still open
from the last round ("A Hollow with a day"); the R3 review still finds
"the same face and proportions on everyone".

### 4. Levels you can read at a glance

M2 6 → 7.

**Build:** Make the level ladder visible everywhere a player looks,
and make fighting the main way up it.

- Every foe's name and level carry a colour and a shape mark by the
  gap to the hero: grey for 5 or more below, green 2–4 below, yellow
  within 1, orange 2–3 above, red 4 or more above. The same colour
  rings the foe's dot on the minimap and the target frame.
- Quest givers show a grey "!" while the hero is too low, a yellow "!"
  once the quest can be taken, and a "?" when it is ready to hand in,
  over the head, on the minimap and on the zone map. Granny Teasel's,
  Fennick's and Old Ashby's locked rows say "Needs level N".
- Most of the climb comes from kills: in a fresh 15-minute session,
  more than half the experience comes from fights; finding a place
  gives no more than a tenth of a level; a chapter hand-in no more
  than a third.
- Each band-gate elite shows its level and colour from 30 m, so a gate
  reads as a gate before the fight.

*Check:* a level-3 hero sees a band-1 mossling green, a band-4 snuffer
orange and a level-18 Hushling red; a tier giver's "!" is grey just
before its level and turns yellow within a second of reaching it; the
experience ledger of a fresh 15-minute run, split into kills,
discoveries and hand-ins.

**Source:** Brasscap R2, M2 7: "plates show each foe's level with con
colours, the minimap and map show yellow '!' givers and '?' turn-ins,
the journal lists side jobs by level", levels 1 to 4 in 11–15 minutes
from kills and hand-ins (catalogue M2). Cratefall R3, M2 7: bands
labelled on gates and map, offers marked "needs level 2" (catalogue
M2). The grey and yellow "!" are also the room's own spec.

### 5. A boar worth winning over

A8 6 → 7 (supports M8 7).

**Build:** Make the loaner boar a mount with weight and life, the
headlong, snorting charge the zone promises.

- A size up: its shoulder at the rider's hip, the rider on a saddle
  blanket with a girth strap and a rope halter from Bryony's stable;
  tusks, a bristle crest, ears and tail that move.
- A trot and a full gallop with a head bob, a four-beat footfall and
  kicked-up turf. The gallop is at least 1.8 times the hero's run
  (about 11 m/s); retime the Boar Run's medals to suit.
- A jump that crouches, launches, tucks and lands with a skid and a
  grunt; hitting a wall is a stagger back and a head shake, never
  pushing in place.
- Standing, it snuffles, roots at the turf, flicks its ears and swishes
  its tail every few seconds.
- The glide's seed spirits get faces and tumble as they drift.

*Check:* a 10-second clip of a Boar Run lap shows trot to gallop, a
hedge jump with its landing and one wall bump; the speed log reaches
11 m/s; 20 seconds standing show at least three different idle moves.

**Source:** Cratefall R3, A8 7: "Biscuit has a recognisable head,
saddle and tack, an articulated gallop, and landing motion over
fences; the riding lap showed acceleration, cornering and jump
recovery"; its weakness, little life standing and pushing in place at
a blocked fence, is built against here
(`ZR/cleanroom-cratefall-r3/REVIEW.md`, A8). Media:
`showcase-zone-clean-room/docs/media/features/horse-p.jpg`. Speed
ratio from the catalogue's M8 note on Brasscap R2 (run 5.4 m/s, gallop
13 m/s); the R3 review measured this boar at about 7 m/s against a
6 m/s run.

## Projected scores

After the fix-first list and the five borrows. Rows not listed stay as
merged.

| Row | Now | Then | Why                                               |
|-----|----:|-----:|---------------------------------------------------|
| G4  |   6 |    7 | Fix 3: fights and set shots keep the subject      |
| W10 |   5 |    7 | Fixes 1, 4, 5, 6: no leak, trap or long run-back  |
| M2  |   6 |    7 | Borrow 4; fix 1 ends level-18 foes at level 3     |
| M7  |   6 |    7 | Fixes 2, 3, 9: two attackers, foe in frame        |
| A6  |   6 |    7 | Borrow 3                                          |
| A8  |   6 |    7 | Borrow 5                                          |
| P3  |   6 |    7 | Borrow 2                                          |
| P4  |   5 |    6 | Fixes 1, 3, 5, 6; no prop physics added           |
| P5  |   5 |    7 | Fixes 1 and 5 remove the fall and the trap        |
| P7  |   6 |    8 | Borrow 1: two unforged runs to the card           |

| Category                  |  Now | Then |
|---------------------------|-----:|-----:|
| G Graphics                | 7.17 | 7.33 |
| W Zone, content, world    | 7.25 | 7.42 |
| M Good and fun MMO        | 7.17 | 7.33 |
| A Animated and detailed   | 6.88 | 7.13 |
| U UI and HUD              | 7.20 | 7.20 |
| P Polished, no slop       | 6.00 | 7.00 |
| **Overall**               | 6.94 | 7.23 |

Every category reaches 7, but P only just: with P7 at 7 instead of 8,
P is 6.83 and the overall 7.21. W1 (first pack) and M6 (run-backs)
may rise with fixes 2 and 4 but are held at 7; U9 and U11 lose most of
their named faults to fixes 6 and 10 but are held at 7, and U4 and P6
stay `?` until a real phone.

## Not this round

- A fuller desktop HUD (buff row, party frame, chat pane): U5 is 7.
- A paper doll and gear slots on the character sheet: U8 is 7.
- Four large action circles at rest; tip cards in the middle band.
- New art and motion on the loading screen: U2 is 7.
- Mistfall and the stampede seen to their end or their fail: W11 is 7.
- A signature moment under the hills to match the waking: W12 is 8.
- Foe deaths beyond a fade; palette-swap foes given their own shapes:
  A3 and A4 are 7.
- Props and bodies that react to a hit (the outside bar for P4).
- A daily routine and job actions for every resident (A7 is 7).
- Night under rain too dark at phone size; thin rain streaks.
- Acorns piling up with little to buy before level 4.
- Fewer screens for a small trade; free chat beyond canned intents.
- More happenings, contracts, bosses or late-game gear tiers.
- The remaster plan's look ledger; it is the room's own art track.
- U4 and P6 wait for a real iPhone.

## Where the drafts differed

- **Codex's "A turn to strike" (M7, from Cratefall R3):** not kept as
  a borrow. It is the same ask as both drafts' attacker-cap fix (still
  open from the last round); its details (one steps in, snuffers split
  between hero and fire, a committed foe keeps its turn, a punish
  window, a roll into a second pack) are joined into fix 2.
- **Codex's "Follow the road, see the fight" (W10, G4, P4, outside
  bar):** not kept as a borrow. Its parts are fixes 3, 5 and 6, which
  both drafts already had; its numbers (foreground under a fifth, the
  camera drawing in before rock, three named road legs both ways,
  10 s back to the ramp) are joined into those fixes.
- **Opus's "A boar worth winning over" (A8, from Cratefall R3):**
  kept. A is the second-weakest category and A8 one of its only two
  rows under 7; with A6 alone, A lands at exactly 7.00. Codex left a
  new boar to "Not this round".
- **Codex joined A6 and M2 into one borrow;** split here, as Opus had
  them: folk shapes and the level ladder are separate builds, and the
  slot freed by dropping the two duplicate borrows goes to the boar.
- **P3 borrow:** Opus named eight places, Codex four. Kept the eight
  (last round asked for eight and the review names more than four),
  with Codex's four first and its reverse-route and lit/cold checks.
- **P7 borrow:** Opus asked for rest fires per dungeon and a save that
  survives a closed phone browser; Codex for a desktop run, a death
  and wake, and a quit and Continue before the finale. Joined. Opus's
  specifics from the room's own notes (Mistfall holds, the Giant's
  ground, quarry foes moved by hand) aren't in the review, so the
  Build says it generally.
- **Fix-first, Codex only:** Burrbeard before his chapter, the Boar
  Run's hidden hoop, the reward paying once, the tracker narrowing,
  the truncated Cold Hearth step, the chat sighting and the desktop
  return chip: all in the review's notes, kept (fixes 7, 8, 10).
  Codex's "the rolling wheel and wicker bird read against the pale
  range" is not in the review: dropped.
- **Fix-first, Opus only:** one toast at a time (the review's U3 note,
  still open from the last round), kept in fix 10. Opus's "a rare toad
  wandered into the course" is not in the review; the roamer line
  stands without it.
- **Projections:** recomputed for these five. W10 to 7 as both drafts
  had. W1 and M6 held at 7 (Opus had 8): neither borrow nor fix
  reaches past their named faults. P4 held at 6 (Codex had 7): the
  outside bar also wants props that react, not added here.

```json
{"room": "Mossgate Hollow", "slug": "mossgate", "author": "merged",
 "review_sha": "ae09faebbeda30cb0ea820b91f81305dc0e18909",
 "fix_first": [
   "The jump into the Long Stair (still open from the last round)",
   "Two attackers at a time (still open from the last round)",
   "The camera keeps the fight and the moment (still open)",
   "Wake at the nearest lit fire",
   "The quarry wall trap",
   "Slopes, banks and the arrow (partly still open)",
   "Foes stay where they belong (partly still open)",
   "Courses tell the truth",
   "Old Hush's length (still open from the last round)",
   "One message at a time, and small HUD faults"],
 "borrows": [{"title": "A run from first flame to last that needs no help",
              "criteria": ["P7"], "source": "Nalati (clean room)"},
             {"title": "Cliffs, caves and banks finished all the way round",
              "criteria": ["P3"], "source": "Sky Reach"},
             {"title": "Every face in the Hollow its own",
              "criteria": ["A6"], "source": "Brasscap R2"},
             {"title": "Levels you can read at a glance",
              "criteria": ["M2"], "source": "Brasscap R2, Cratefall R3"},
             {"title": "A boar worth winning over",
              "criteria": ["A8"], "source": "Cratefall R3"}],
 "projected": {"G": 7.33, "W": 7.42, "M": 7.33, "A": 7.13, "U": 7.2,
               "P": 7.0}}
```
