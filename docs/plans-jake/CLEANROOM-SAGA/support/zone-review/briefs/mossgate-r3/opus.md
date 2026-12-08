# Mossgate Hollow: Round-3 brief (opus draft)

> Written by: Claude (Opus 5.5 writer lane, author tag `opus`)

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
- **Also read in the room:** `README.md`, `ZONE-DESCRIPTION.md`,
  `NEXT.md`, `docs/BORROW-R2.md`, `docs/REMASTER-MEGA-PLAN.md`,
  `docs/CEL-ADVENTURE-PLAN.md`.
- **Author:** `opus`. **Date:** 2026-12-07.

## Fix first

Everything here is broken or unfair now, and comes before any borrow.
Items marked **still open from the last round** were asked for last
round and the newest play still meets them.

1. **The jump into the Long Stair** (still open from the last round).
   Two steps east of Maeve's kiln in the Hollow, a level-3 hero who
   jumps while steering south-east falls through the ground and lands
   in the Long Stair among level-18 Hushlings, long before the stair's
   chapter; it happened four times in two separate plays and ends in
   death or a desperate climb. The barred well-house door is not
   enough: the ground around it leaks. *Fixed when:* from a level-3
   save before the Long Stair chapter, 50 jumps at every heading in a
   10 m circle round that spot, and a walk round the whole well-house
   footprint, all leave the hero on the surface; no route reaches the
   stair before its chapter.
2. **Two attackers at a time** (still open from the last round). Four
   mosslings attack a level-1 hero at once in the first five minutes
   and killed a fresh hero twice; three snuffers wind up together at a
   brazier. The off-screen warning marks work; the cap on attackers
   does not exist. *Fixed when:* across 20 fights in bands 1–6, never
   more than two foes are in a windup or a swing at once (one at levels
   1–3), the rest circle at 4–8 m; and a fresh level-1 hero beats the
   first mossling pack by plain attacks in 9 of 10 tries.
3. **The camera keeps the fight and the moment** (still open from the
   last round). On the phone the hero sits at the bottom edge facing
   trees while the foe is off frame, and the yard wall, sluice rail and
   quarry wall fill the view. Scripted shots miss their subject: the
   Ford brazier's line plays over the tower's blank wall, Burrbeard's
   exit shows an empty rope lift, Old Hush's defeat shows only the
   hero's hat. *Fixed when:* hero and current target are both in frame
   in 95 % of fight frames at 402×874 portrait; no wall or body fills
   more than half a frame; every scripted shot keeps its speaker or
   subject in the middle half of the frame for its whole hold, and Old
   Hush's fall stays in frame for 2–3 s.
4. **Wake at the nearest lit fire.** When the last fire you lit has
   been snuffed (snuffers do this on purpose), you wake at the Hollow
   pond: a death in the Oldoak Thicket woke the hero 169 m back.
   *Fixed when:* you always wake at the nearest fire you have lit that
   still burns; ten deaths in the Thicket after the Great Oak brazier
   is snuffed each wake at a fire within 60 m of the death, or the
   Hollow only when no lit fire is nearer.
5. **The quarry wall trap.** On the quarry floor near (202, 192, -136)
   the wall fills the view, steering and jumping barely move the hero
   under a Cobble's blows, and "Return to the road" refuses during a
   fight, so death is the only way out. *Fixed when:* from any contact
   with that wall the hero walks free within 1 s, the camera pulls in
   rather than showing stone, and "Return to the road" either works in
   a fight after a short channel or is never the only exit.
6. **Slopes, banks and the arrow** (partly still open from the last
   round). The hero slides on slopes and can stand on near-vertical
   banks; the wet Ford bank took repeated corrections; the arrow gives
   no help at the low wall by the pedlar, the mill and the quarry
   floor, and a cold brazier does not say the flame ran out. *Fixed
   when:* a walk of every waymarked road both ways has no stall over
   1 s; the hero cannot stand on ground too steep to walk; the arrow
   leads round walls at those three places; a cold brazier's prompt
   says the flame has gone out and where to take a new one.
7. **Foes stay where they belong.** A high-level toad killed a level-2
   hero mid-way across the Stepping Stones and a rare toad wandered
   into the course; Burrbeard can engage on the road before his
   chapter. *Fixed when:* while a course runs no foe comes within 15 m
   of its line, roamers turn back 40 m from home, and Burrbeard cannot
   be pulled before his chapter.
8. **The Archery Green praises a zero run.** A run recorded at 0
   points and 0 of 14 still opens the hand-in, and Pip says "You hit a
   wheel! A rolling one!". *Fixed when:* a run under the quest's mark
   cannot be handed in, and Pip's line names what was actually hit.
9. **Old Hush's length** (still open from the last round). With 28 194
   health he falls in about 2:36 to a hero with a +5 axe, but an
   under-geared level-20 hero took about 7 minutes and a health boost.
   *Fixed when:* three fresh fights at level 20 with the gear the main
   line and the pedlar give by then last 3–5 minutes each, with no
   boost.
10. **One message at a time** (still open from the last round). Loot
    lines stack three deep under the tracker, and an early fight
    stacked a tip, a quest change, threat names, coins and drops at
    once. *Fixed when:* one toast shows at a time for 2.5 s, loot from
    one fight merges into one line, and the first fight shows at most
    one tip and one toast together.

The rest of last round's list (the main tracker, the wick drop, one
press at the Ford, Burrbeard's adds, Mother Brindle's title, the
archery bow and lift prompt, solid folk, touch words) is not named in
the newest play; confirm each still holds, then move on.

## Five borrows

### 1. A run from first flame to last that needs no help

P7 6 → 8, M6 7 → 8 (holds W5 8).

**Build:** A fresh level-1 save, played on a phone-sized touch layout,
reaches Old Hush and the zone-complete card with nothing forged: no
unkillable hero, no level or health edits, no staged saves, no foes
moved by hand, no save rebuilt. Two such runs: one by the zone's own
walk bot on touch, one by hand. To make that true:

- The main line and the fights on its way bring the hero to each
  chapter's level on arrival, with no side grinding.
- Every mini dungeon (the Great Barrow, the Giant, the Glowworm Sky
  and the rest) has a rest fire at its door and one half way, and food
  on sale or dropped before it, so a hero in the pedlar's gear for that
  band clears it with three deaths or fewer.
- The save is written after every quest step and survives a phone
  browser being closed and reopened in every chapter.
- Every foe at the Mistfall holds and the Giant stands on ground the
  hero can reach.
- After the card, a reload shows Continue on the title, and it lands
  on the finished save in the Hollow with the card's counts unchanged.

*Check:* a run log per chapter with time, deaths, level on arrival
against the chapter's level, and a line that says no debug tool was
used; the ending card shot from each run; the Continue shot after a
reload.

**Source:** Nalati (clean room), P7 8: "Both reached the end from a
fresh level-1 save with no forged state (Opus by the zone's bot on
touch, Codex by hand and bot), beat Altyn Khan from the saddle at
level 15 and got the 'The steppe is quiet' card … Death woke the hero
by the fire, and the title's continue restored the finished save"
(`ZR/cleanroom-nalati/REVIEW.md`, P7). Media:
`nalati-clean-room/docs/media/hud/README.md`, "The ending card". The
gap it closes: the room's own runs used an unkillable hero in chapters
9–12, rebuilt a lost phone save in chapter 6 and moved eight quarry
foes by hand (`NEXT.md`); the R3 review's P7 is 6 for that.

### 2. Levels you can read at a glance

M2 6 → 7.

**Build:** Make the level ladder visible everywhere a player looks,
and make fighting the main way up it.

- Every foe's name and level carry a colour by the gap to the hero:
  grey for 5 or more below, green 2–4 below, yellow within 1, orange
  2–3 above, red 4 or more above. The same colour rings the foe's dot
  on the minimap and the target frame.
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
orange and a level-18 Hushling red; a tier-2 "!" is grey at level 6
and turns yellow within a second of reaching level 7; the experience
ledger of a fresh 15-minute run, split by source.

**Source:** Brasscap R2, M2 7: "plates show each foe's level with con
colours, the minimap and map show yellow '!' givers and '?' turn-ins,
the journal lists side jobs by level", levels 1 to 4 in 11–15 minutes
(`ZR/cleanroom-brasscap-r2/REVIEW.md`, M2). Cratefall R3, M2 7: bands
labelled on gates and map, quest offers marked "needs level 2"
(`ZR/cleanroom-cratefall-r3/REVIEW.md`, M2). The grey and yellow "!"
are also the room's own spec (`ZONE-DESCRIPTION.md`, Quests).

### 3. Cliffs, caves and banks finished all the way round

P3 6 → 7 (supports G4 6, G2 7).

**Build:** Finish the eight places where the camera finds blank
ground: the quarry walls and floor, the bog basin's banks, the Ford's
cliff and bank, the sluice and millrace, the Root Halls, the Cold
Hearth, the Long Stair and the Toadstool Drop's shaft.

- Rock faces carry strata, ledges, cracks, moss pads and roots, with a
  change every 4–6 m of face, so no flat plane fills more than a third
  of any play frame.
- Cave roofs are closed: roots, dripstone and rock overhead, never the
  black of an empty sky. Looking up 45° from any cave floor shows a
  roof within 25 m.
- Cave floors are patches of flag, earth, root and pooled water, not
  one flat sheet, and the Toadstool Drop's walls are drawn and lit
  from cap to cap.
- Each place keeps its own colour and light under the hills, so the
  Cold Hearth, the Root Halls and the Long Stair stop sharing one dark
  floor.

*Check:* at each of the eight places a four-heading orbit by day and
by night, one camera looking up and one at hero height in a fight:
eight sheets of eight frames, none with a blank plane over a third of
the frame and none with a void.

**Source:** Sky Reach, P3 7: "Free-camera orbits of Kitewick (four
sides) and the Crown (four headings) hold up with no unfinished backs;
keels have strata from below, and bridge backs and island undersides
are authored, even seen in a fall"
(`ZR/cleanroom-sky-reach/REVIEW.md`, P3). Media:
`sky-reach-clean-room/docs/media/golden/rootvault-heart-p.jpg`, a
dungeon with "roots and stone instead of sky". Still open from the
last round (its "every metre" borrow); the R3 review still names flat
cliffs, flat cave floors under a void and the Toadstool Drop's black
shaft.

### 4. Every face in the Hollow its own

A6 6 → 7 (supports A7 7, M1 7).

**Build:** Give each named person in the Hollow and the Lantern Market
a body, a face and hands of their own, so the job reads before the
name plate.

- Bodies: height, girth, stoop and stance differ person to person; no
  two named folk share height (within a tenth), build and headwear.
- Faces: brows, eyes, nose and mouth differ, and in the talk shot the
  brows and lids move with the line, with at least three expressions
  each (plain, glad, worried).
- Hands: a thumb and parted fingers in the talk shot, closed round the
  trade tool.
- Clothes and tools that say the trade at 10 m: Maeve's leather apron
  and soot, Bryony's halter over her shoulder, Marigold's shawl and
  purse, Old Ashby's long coat and stone-reading staff, Pip's quiver.
- A trade line under each name ("Charcoal burner", "Pedlar").
- The unnamed villagers and travellers use at least four body types.

*Check:* a lineup of every named person side by side in flat black:
someone who has played can match nine of ten silhouettes to names; a
talk close-up of each shows fingers and moving brows.

**Source:** Brasscap R2, A6 7: "The close-ups hold up: Larkin's face,
eyes and brows, star, vest buttons and buckle; Fitch's apron and
Kessler's hat and porch posture name their roles before the plate
does, and each named NPC has a role tag and a look of their own"
(`ZR/cleanroom-brasscap-r2/REVIEW.md`, A6). Media:
`brasscap-clean-room/docs/media/zone/gunsmith-d.jpg`. Still open from
the last round ("a Hollow with a day": own silhouette, trade tool at
10 m); the R3 review still finds "the same face and proportions on
everyone".

### 5. A boar worth winning over

A8 6 → 7 (supports M8 7).

**Build:** Make the loaner boar a mount with weight and life, a
headlong, snorting charge as the zone promises.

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
wall jump with its landing and one wall bump; the speed log reaches
11 m/s; 20 seconds standing show at least three different idle moves.

**Source:** Cratefall R3, A8 7: "Biscuit has a recognisable head,
saddle and tack, an articulated gallop, and landing motion over
fences; the riding lap showed acceleration, cornering and jump
recovery"; its weakness, little life standing and pushing in place at
a fence, is built against here (`ZR/cleanroom-cratefall-r3/REVIEW.md`,
A8). Media: `showcase-zone-clean-room/docs/media/features/horse-p.jpg`
("A mount with weight: gallop, jumps, a lap timer"). Speed from the
catalogue's M8 note on Brasscap R2: run 5.4 m/s, gallop 13 m/s.

## Projected scores

After the fix-first list and the five borrows. Rows not listed stay as
merged.

| Row | Now | Then | Why                                               |
|-----|----:|-----:|---------------------------------------------------|
| G4  |   6 |    7 | Fix 3: fights and set shots keep the subject      |
| W1  |   7 |    8 | Fix 2: the first pack stops killing new heroes    |
| W10 |   5 |    7 | Fixes 1, 4, 5, 6: no leak, trap or long run-back  |
| M2  |   6 |    7 | Borrow 2; fix 1 ends level-18 foes at level 3     |
| M6  |   7 |    8 | Fixes 2, 4 and borrow 1: sessions end on a payoff |
| M7  |   6 |    7 | Fixes 2, 3, 7: two attackers, the foe in frame    |
| A6  |   6 |    7 | Borrow 4                                          |
| A8  |   6 |    7 | Borrow 5                                          |
| P3  |   6 |    7 | Borrow 3                                          |
| P4  |   5 |    6 | Fixes 1, 5, 6; no prop physics added              |
| P5  |   5 |    7 | Fixes 1 and 5 remove the fall and the trap        |
| P7  |   6 |    8 | Borrow 1: an unforged run to the card             |

| Category                  |  Now | Then |
|---------------------------|-----:|-----:|
| G Graphics                | 7.17 | 7.33 |
| W Zone, content, world    | 7.25 | 7.50 |
| M Good and fun MMO        | 7.17 | 7.42 |
| A Animated and detailed   | 6.88 | 7.13 |
| U UI and HUD              | 7.20 | 7.20 |
| P Polished, no slop       | 6.00 | 7.00 |
| **Overall**               | 6.94 | 7.26 |

Every category reaches 7. U stays at 7.20: fix 10 tidies the toasts,
but the four action circles at rest and the lean desktop HUD remain.

## Not this round

- A fuller desktop HUD (buff row, party frame, chat pane): U5 is 7.
- A paper doll and gear slots on the character sheet: U8 is 7.
- New art and motion on the loading screen: U2 is 7.
- Mistfall and the stampede seen to their end or their fail: W11 is 7.
- A signature moment under the hills to match the waking: W12 is 8.
- Foe deaths beyond a fade; palette-swap foes (Gloomling, Road Bogle,
  Hushling) given their own shapes: A3 and A4 are 7.
- Props and bodies that react to a hit (the outside bar for P4).
- Night under rain too dark at phone size; thin rain streaks.
- Acorns piling up with little to buy before level 4.
- Fewer screens for a small trade; free chat beyond canned intents.
- The remaster plan's 20-loop look ledger; it is the room's own art
  track, not this brief.
- U4 and P6 wait for a real iPhone.

```json
{"room": "Mossgate Hollow", "slug": "mossgate", "author": "opus",
 "review_sha": "ae09faebbeda30cb0ea820b91f81305dc0e18909",
 "fix_first": [
   "The jump into the Long Stair (still open from the last round)",
   "Two attackers at a time (still open from the last round)",
   "The camera keeps the fight and the moment (still open)",
   "Wake at the nearest lit fire",
   "The quarry wall trap",
   "Slopes, banks and the arrow (partly still open)",
   "Foes stay where they belong",
   "The Archery Green praises a zero run",
   "Old Hush's length (still open from the last round)",
   "One message at a time (still open from the last round)"],
 "borrows": [{"title": "A run from first flame to last that needs no help",
              "criteria": ["P7", "M6"], "source": "Nalati (clean room)"},
             {"title": "Levels you can read at a glance",
              "criteria": ["M2"], "source": "Brasscap R2, Cratefall R3"},
             {"title": "Cliffs, caves and banks finished all the way round",
              "criteria": ["P3"], "source": "Sky Reach"},
             {"title": "Every face in the Hollow its own",
              "criteria": ["A6"], "source": "Brasscap R2"},
             {"title": "A boar worth winning over",
              "criteria": ["A8"], "source": "Cratefall R3"}],
 "projected": {"G": 7.33, "W": 7.5, "M": 7.42, "A": 7.13, "U": 7.2,
               "P": 7.0}}
```
