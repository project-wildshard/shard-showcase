# Grill: zone review, and rolling strengths out to every zone

> Written by: Claude

> **State:** done, 2026-11-30. Promoted to D41 and to the zone
> review plan's rows ZR7–ZR12. Goal: settle how the
> zone review feeds a roll-out, so every zone borrows the best of
> the others and the clean rooms all reach the same level. Settled
> answers are promoted to D-decisions in `docs/decisions.md`.

Ask: A28. Rubric:
`docs/plans-jake/CLEANROOM-SAGA/support/zone-review/RUBRIC.md`. Plan:
`docs/plans-jake/CLEANROOM-SAGA/2026-11-30-opus-zone-review-PLAN.md`.

Jake, 2026-11-30, opening the grill: *"basically we want to review
all zones, so that some zones can borrow concepts & tehcniques from
other zones. We basically want to take the strengths of the zones
( 9 cleanrooms; 4 in engine ) and kind of roll out the strenghts to
all zones. We want to beef up the cleanrooms, and have them borrow
from other cleanrooms to all beef up to the same level of quality,
graphics, polish, content, etc."*

Nine clean rooms means the eight zone rooms plus Cratefall. Brasscap
is one of them and is still building.

## Summary / key decisions

- **Output, in three layers (Q1):** a score for every criterion of
  every zone and clean room; strengths and weaknesses beside every
  score; then a separate strengths catalogue rolled up from those.

- **Who builds (Q2):** Jake's Fable sessions, from one text brief per
  room that agents write. D34 stands.
- **Engine zones (Q3):** a source only, for now. Concepts reach a
  clean room in plain words, never Wildshard code or names. Nothing
  rolls into them until the clean rooms are done.
- **Target (Q4):** round 1 is a floor of 7/10 in every category for
  every room; later rounds chase the best room, category by
  category.
- **Shared vs own (Q5):** techniques are shared; each room's look,
  palette and identity stay its own.
- **Brief (Q6, Q7):** one per room per round, the top 5 borrows, in
  words and media only (no code paths).
- **Order (Q8):** review all, then roll out.
- **Check (Q9):** a full 56-criterion re-review of a room after each
  of its rounds.
- **Content (Q10):** borrow the shape and amount, never the content.
- **Rounds (Q11):** round 1 for every room now; later rounds on
  Jake's word.
- **Peeking (Q12):** a Fable session may open other clean rooms if it
  helps; never the Wildshard repos.
- **Brasscap (Q13):** round 1 doesn't wait; it joins when done.
- **Engine zones' scores (Q14):** the same rubric, 0s and all.
- **Audio (Q15):** lanes score coverage; Jake judges the sound.
- **Polish Brasswick (Q16):** separate. Cratefall gets a round-1
  brief like every room; Polish Brasswick is a later, deeper pass.
- **Delivery (Q17):** each room's review and brief are dropped into
  the room, uncommitted, with the source of truth kept here.
- **Board (Q18):** one artifact (heatmap, cell detail, catalogue,
  brief links), re-published every round.
- **No source (Q19):** the bar comes from Jake's references, and it
  may still be one of the five items.
- **Calibration (Q20):** kept: two blind lanes on Cratefall first.
- **Fix first (Q21):** each brief opens with the room's broken things
  (P scored 0–2, broken mechanics), on top of the five borrows.
- **Engine reviews (Q22):** kept here; shard repos untouched.
- **Version (Q23):** each review pins the room's SHA.
- **Engine tag (Q24):** catalogue entries the engine should own one
  day are tagged "engine candidate" for phase 3.
- **Authors (Q25):** Codex lanes play and score; the Opus coordinator
  writes the catalogue and the briefs.
- **Fable order (Q26):** weakest rooms first, a few at a time.
- **Write-ups (Q27):** a short paragraph of strength and of weakness
  beside every score.

## Q&A log

### Q1: what the review hands back

- Asked: is the main output a strengths catalogue, a scorecard, or a
  transplant list?
- Captured: all of it, layered. *"I want to score each zone and
  cleanroom ; Then i want strenghts & weaknesses with each score of
  each zone & cleanroom. Then you can roll it up to a seperate
  strngthes catalogue etc."*
  - Layer 1: every zone and every clean room is scored on all 56
    criteria.
  - Layer 2: each score carries its own strengths and weaknesses,
    not only a zone-level top five or top ten.
  - Layer 3: a separate strengths catalogue is rolled up across
    zones afterwards (the "etc." leaves room for more roll-ups).
- Flags: none.

### Q2: who does the beefing up in the clean rooms

- Asked: briefs for Jake's Fable runs, Codex lanes editing rooms, or
  a mix by kind of work?
- Captured: **briefs for Jake's Fable runs.** Agents write one short
  text brief per room ("borrow X from Sky Reach, see these files"),
  and Jake pastes it into that room's Fable session. D34 stands:
  agents never edit a clean room's code, and each room keeps one
  author.
- Flags: none.

### Q3: the four engine zones' role

- Asked: source only, both ways now, or benchmark only?
- Captured: **source only, for now.** The four Wildshard zones are
  scored, and their strengths go in the catalogue. A clean-room
  brief may borrow a concept from them, written in plain words with
  no Wildshard code or names, so the rooms stay clean. Nothing is
  rolled into the engine zones until the clean rooms are done (the
  11-29 hold on format and engine work stands).
- Flags: none.

### Q4: what level every clean room aims for

- Asked: a floor of 7 then best-in-class, best-in-class straight
  away, or a fixed bar of 9?
- Captured: **a floor of 7, then best-in-class.** Round 1 lifts every
  room to at least 7/10 (Solid) in every category, borrowing from
  whichever room is best there. Later rounds chase the best room's
  score, category by category.
- Flags: none.
- Process note: Jake, during Q4: *"ask me 4 questions at a time in
  ask user tool"*. From Q5 on, questions go four at a time.

### Q5: what is shared, and what stays each room's own

- Asked: techniques shared and look own; one shared HUD and
  controls; or anything goes?
- Captured: **techniques shared, look own.** Rooms borrow how things
  are done: camera, HUD patterns, maps, physics, density, quest
  structure, animation tricks. Each room keeps its own art direction,
  palette and zone identity. No single shared HUD is imposed.
- Flags: none.

### Q6: how big one borrow-brief is

- Asked: top 5 per run, one borrow per run, or everything below 7?
- Captured: **the top 5 borrows per run.** One brief per room per
  round, holding the five borrows that most lift its weakest
  categories toward 7. One Fable run each, then a re-score.
- Flags: none.

### Q7: how a brief points Fable at the source

- Asked: name the source repo and files, words and media only, or
  agents extract snippets?
- Captured: **words and media only.** A brief describes the technique
  and links the source room's clip or still, with no code paths. Each
  room builds it its own way. (Recommended was naming repo and files;
  Jake chose against it.)
- Flags: whether a Fable session may still open another room's repo
  on its own. Answered in Q12: yes.

### Q8: the order of reviewing and rolling out

- Asked: review all then roll out, roll out as reviews land, or a
  pilot room first?
- Captured: **review all, then roll out.** Score all 12 now, with
  Brasscap joining when it is done; build the catalogue; then write
  the round-1 briefs. "The best room in each category" needs every
  score in first.
- Flags: none.

### Q9: how a room is checked after its Fable run

- Asked: a lane re-scores only the touched rows, a full re-review,
  or Jake plays it?
- Captured: **a full re-review.** All 56 criteria again for that room
  after every round. (Recommended was the touched rows only; Jake
  chose the full pass, at about four times the cost.)
- Flags: none.

### Q10: content gaps

- Asked: borrow the shape, borrow the idea too, or no content
  borrowing?
- Captured: **borrow the shape.** A brief borrows the structure and
  amount, e.g. "Sky Reach has 3 kinds of combat activity and a
  happening every 10 min; add 2 of your own, in your zone's theme".
  Never the actual content.
- Flags: none.

### Q11: how many rounds

- Asked: round 1 now and more on his word, until every room hits 7,
  or a fixed 3?
- Captured: **round 1 now, more on Jake's word.** Round 1 (the floor
  of 7) is planned and run for every room. Each later round starts
  only when he says go, after seeing the re-scores.
- Flags: none.

### Q12: may Fable open another room's repo

- Asked: words and media only, or may Fable look at other rooms if it
  wants?
- Captured: **yes, if it helps.** The brief names no paths, but a
  room's Fable session may open other clean rooms on its own to see
  how something was done. (Recommended was no; Jake allows it.) The
  Wildshard repos stay off limits (Q3: concepts in plain words only).
- Flags: none.

### Q13: does round 1 wait for Brasscap

- Captured: **don't wait.** The other eight clean rooms are reviewed
  and briefed now. Brasscap is reviewed when its `NEXT.md` says it
  plays to its boss, gets its own round-1 brief then, and its
  strengths join the catalogue late.
- Flags: none.

### Q14: scoring the four engine zones

- Captured: **the same rubric, 0s and all.** One rubric keeps every
  zone comparable. Their 0s on MMO and content rows are honest, and
  since they are only a source, what matters is where they score
  high.
- Flags: none.

### Q15: audio, when lanes can't hear

- Captured: **an inventory, and Jake judges.** The lane lists what
  exists (music per place and fight, SFX coverage, ambience) and
  scores the coverage. Sound quality is `?` until Jake listens.
- Flags: audio quality on all 12 -> Jake, by ear.

### Q16: Cratefall's round-1 brief and Polish Brasswick

- Captured: **kept separate.** Cratefall gets the same round-1 brief
  as every room. Polish Brasswick stays its own, later, deeper pass.
  (Recommended was letting round 1 fill Polish Brasswick's rows.)
- Flags: none.

### Q17: where briefs live and how they reach Fable

- Captured: **here, and dropped into each room.** Jake: *"1 we want
  to drop the 'review' and the 'brief' into the cleanroom"*. The
  source of truth is in this repo (`support/zone-review/`). Each
  clean room gets **both** its review (the scorecard with strengths
  and weaknesses) **and** its brief, dropped uncommitted, ready for
  Jake's Fable session.
- Flags: the file names in the room are not set yet; the draft uses
  `REVIEW-R1.md` and `BORROW-R1.md`.

### Q18: how Jake sees the results

- Captured: **one artifact board.** A single page: a 12-zone by
  56-criteria heatmap, where a cell opens that score's strength,
  weakness and evidence; the catalogue (best room per criterion); and
  links to each brief. Re-published after every round to show the
  climb.
- Flags: none.

### Q19: a weakness with no good source

- Captured: **the bar comes from references.** The catalogue marks it
  "no room does this well" and names the outside bar from Jake's own
  plans (GW2's map, Genshin's HUD, Wind Waker's style). It can still
  be one of the room's five items.
- Flags: none.

### Q20: calibration

- Captured: **keep it.** Two Codex lanes score Cratefall blind first,
  and the rubric is sharpened wherever they differ by 3 or more.
  Without it, a room could "improve" or "drop" only because a
  different lane scored it.
- Flags: none.

### Q21: broken things

- Captured: **a fix-first list on top of the five borrows.** Every
  brief opens with the room's fix-first list: anything scored 0–2 in
  Polished (P), and any broken mechanic. Then the five borrows. Fixes
  don't use up the five.
- Flags: none.

### Q22: engine zones' reviews

- Captured: **kept here only.** The four shards' reviews live in this
  repo's `support/zone-review/`. Their repos stay untouched (Q3).
- Flags: none.

### Q23: what version a review scores

- Captured: **pin the SHA.** Each review records the room's commit,
  idle and level with origin when the lane starts. The brief targets
  that state; the re-review scores the commit after the Fable run.
- Flags: none.

### Q24: engine candidates in the catalogue

- Captured: **tag them.** A catalogue entry is marked "engine
  candidate" when it is a technique the Wildshard engine should own
  (a HUD pattern, the camera, physics, maps). Nothing is built from
  it now; phase 3 starts from that list.
- Flags: none.

### Q25: who writes the catalogue and briefs

- Captured: **the Opus coordinator.** The Opus session rolls the 12
  scorecards up into the catalogue and writes each room's brief,
  since that is cross-zone judgement. Codex lanes only play and
  score.
- Flags: none.

### Q26: the order of the Fable runs

- Captured: **weakest first.** The lowest-scoring rooms start first,
  a few at a time, so the spend goes where the floor is furthest.
  (Recommended was all side by side.)
- Flags: how many at a time -> Jake, when round 1 starts.

### Q27: how long the strengths and weaknesses are

- Captured: **a short paragraph each.** Per criterion: the score, two
  or three sentences of strength, two or three of weakness, and the
  evidence. Richer briefs, longer reviews. (Recommended was one line
  each.)
- Flags: none.

### Q28: backstop

- Captured: **wrap it up.** Nothing more to cover.

## Parking lot (tangents / parallel threads)

## Open flags (pending input)

- Audio quality for every zone -> Jake, by ear (Q15).
- How many Fable runs at a time in round 1 -> Jake, when it starts
  (Q26).
- The file names a room gets (draft: `REVIEW-R1.md`, `BORROW-R1.md`)
  -> settled in the plan unless Jake objects (Q17).
