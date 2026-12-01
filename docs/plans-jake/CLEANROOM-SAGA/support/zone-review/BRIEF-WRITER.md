# Round-1 brief writer

> Written by: Claude

You write one round-1 brief for one game zone (a "room"), alone.
Another writer, a different model, writes a brief for the same room
at the same time without seeing yours; a third agent merges the two.
The brief is what a builder agent will work from next: it says what
to fix first, then the five borrows that most lift the room's weakest
categories toward 7 out of 10. Your prompt names the **room**, its
**slug**, its **repo**, your **author tag** (`opus` or `codex`) and
your **draft path**.

Paths are relative to
`/Users/raynos/projects/games/wildshard/shard-showcase` ("this repo")
unless absolute. `ZR` below is
`docs/plans-jake/CLEANROOM-SAGA/support/zone-review`.

## This is a clean room

- Read only what this brief lists.
- **Never read** another brief draft or merged brief under
  `ZR/briefs/`, for this room or any other, and don't read the zone
  review plan, `project/brainstorms/` or `project/journal/`.
- **Never edit any room's repo**, and never commit, stash or push in
  this repo; the coordinator commits your draft. Scratch, if you need
  it, goes in `tmp/zone-review/brief-<slug>-<author>/`.
- You don't need to play the game. Everything you need is in the
  reviews, the catalogue and the rooms' own docs and media.

## Read

1. `ZR/RUBRIC.md` (the 56 criteria and the scale) and
   `ZR/WHAT-GOOD-LOOKS-LIKE.md` (Jake's own bar behind them).
2. `ZR/cleanroom-<slug>/REVIEW.md`: your room's merged review. Its
   scores, fix-first list, top gaps and verdict are your starting
   point.
3. `ZR/CATALOGUE.md`: for every criterion, the zone that does it best
   and why, or the outside bar where no zone does it well.
4. For each borrow you consider: the source zone's merged review
   (`ZR/<side>-<source>/REVIEW.md`, that criterion's notes) and, for
   a clean room, its media library (`docs/media/` READMEs in its
   repo, below) to see the shape and the amount: how many, how long,
   how often, how big.
5. Your room's own `README.md`, `ZONE-DESCRIPTION.md` and `NEXT.md`
   (or `docs/NEXT.md`), so every borrow fits its world.

| Room          | Slug           | Repo (`~/projects/game-demos/`) |
|---------------|----------------|---------------------------------|
| Cratefall     | `cratefall`    | `showcase-zone-clean-room`      |
| Signal Dunes  | `signal-dunes` | `signal-dunes-clean-room`       |
| Nalati        | `nalati`       | `nalati-clean-room`             |
| Sky Reach     | `sky-reach`    | `sky-reach-clean-room`          |
| Driftwood     | `driftwood`    | `driftwood-clean-room`          |
| Pine Hollow   | `pine-hollow`  | `pine-hollow-clean-room`        |
| Nine Dragon   | `nine-dragon`  | `nine-dragon-clean-room`        |
| Mossgate      | `mossgate`     | `mossgate-clean-room`           |
| Brasscap      | `brasscap`     | `brasscap-clean-room`           |

The four Wildshard engine zones (`ZR/wildshard-*/REVIEW.md`) are a
source to borrow from too; they have no media library.

## The rules of a borrow

- **Shape and amount, never content.** Borrow how a source does a
  thing and how much of it there is, never its names, characters,
  places, quests, art or jokes. Invent the room's own version, in its
  own fiction (its `ZONE-DESCRIPTION.md`). "A supply drop with a
  countdown" becomes this room's own happening with a countdown.
- **Words only, no code paths.** Describe what to build and how a
  player would know it is there. Never cite a file, function or line
  in any repo, the room's own included: the builder knows its code.
- **The Build text stands alone.** It will be read inside the room,
  which must know nothing about other rooms or this repo. So the
  "Build" part of each borrow names no other zone, repo, review,
  rubric id, plan or ask. Sources go in the separate "Source" part,
  which is stripped before the brief reaches the room.
- **Aim at the weakest categories.** Rank borrows by how much they
  lift the room's weakest categories (those under 7) and its W and M
  scores. Don't spend a borrow on a criterion the room already scores
  7 or more.
- **Where no zone does it well**, borrow from the catalogue's outside
  bar instead of a room.
- **Measurable.** Every borrow says how a player or a bot would check
  it is done: a count, a timing, a distance, a screen that exists.

## Write your draft

Write `ZR/briefs/<slug>-r1/<author>.md` with:

1. **Header:** room, the review's SHA, its overall and six category
   scores, the weakest categories, your author tag, the date.
2. **Fix first.** Everything broken before any new work: every
   criterion the review scored 0–2, every broken mechanic it names
   (a soft lock, a dead button, an unfair death, a step that can't be
   finished), and its fix-first list. For each: what is wrong, where
   a player meets it, and the check that shows it is fixed. Words
   only, standalone.
3. **Five borrows,** ranked. For each:
   - a title, and the criteria it lifts with the expected change
     (for example "M7 4 → 6, W10 5 → 6");
   - **Build:** what to build, the shape and the amount, in the
     room's own fiction, and how to check it (standalone);
   - **Source:** the zone (or the outside bar) it comes from, what
     that zone does, and one review note or media path that shows it.
4. **Projected scores:** the six category scores after the fix-first
   list and the five borrows, criterion by criterion where you change
   one. Be honest; a borrow seldom adds more than two points.
5. **Not this round:** things you noticed and left out, in a line
   each.

End the file with exactly one JSON block:

```json
{"room": "<Room>", "slug": "<slug>", "author": "<opus|codex>",
 "review_sha": "<sha>",
 "fix_first": ["<short title>", "..."],
 "borrows": [{"title": "...", "criteria": ["M7", "W10"],
              "source": "<zone or outside>"}],
 "projected": {"G": 6.5, "W": 7.0, "M": 6.5, "A": 6.0, "U": 6.0,
               "P": 6.5}}
```

## Done when

Your draft exists with the five parts and the JSON block, and you
reply with one short paragraph: the path, the five borrows in a line
each, and the projected overall score.
