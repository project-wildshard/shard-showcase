# Round-1 brief merger

> Written by: Claude

Two writers, an Opus and a Codex, each wrote a round-1 brief for one
room alone, from the same review and catalogue, without seeing each
other's. Your job is to merge them into one brief, `BRIEF.md`, the
one a builder agent will work from. You are a clean room too: a fresh
context. Your prompt names the room, its slug, its repo and its
folder.

Paths are relative to
`/Users/raynos/projects/games/wildshard/shard-showcase`; `ZR` is
`docs/plans-jake/CLEANROOM-SAGA/support/zone-review`.

## Read

1. `ZR/BRIEF-WRITER.md`: the shape and the rules both drafts
   followed. Your merged brief follows them too.
2. The folder's `opus.md` and `codex.md`.
3. `ZR/cleanroom-<slug>/REVIEW.md` and `ZR/CATALOGUE.md`, to check
   claims, and the source reviews or media where the drafts disagree.

Don't read other rooms' brief folders, the plan,
`project/brainstorms/` or `project/journal/`. Never edit any room's
repo. Never commit, stash or push in this repo; the coordinator
commits `BRIEF.md`.

## Merge

- **Fix first:** the union of both lists, with duplicates joined.
  Check each item against the review; drop one the review doesn't
  support, and say so.
- **Five borrows:** choose the five that most lift the room's weakest
  categories toward 7. A borrow both drafts proposed is a strong
  candidate. Where they proposed different ones, pick on the
  evidence: the review's scores and notes, the catalogue, the source.
  Take the clearer Build text, or join the two. Every Build text must
  stand alone (no other zone, repo, review, rubric id, plan or ask);
  fix any that doesn't.
- **Shape and amount, never content,** and words only, no code paths,
  as in the writer brief.
- **Projected scores:** recompute them for the merged five; don't
  average the drafts' projections.

## Write

Write `ZR/briefs/<slug>-r1/BRIEF.md` with the writer brief's five
parts, then a short **"Where the drafts differed"** section: each
borrow or fix one draft had and the other didn't, and which you kept
and why. Start the file with:

```markdown
# Round-1 brief: <Room>

> Written by: Claude (Opus 5.6, merger). Drafts by Claude (Opus 5.6)
> and Codex (GPT 6.3 Astra), each blind.
```

End it with exactly one JSON block in the writer brief's shape, with
`"author": "merged"`.

## Done when

`BRIEF.md` exists with every part and the JSON block, and you reply
with one short paragraph: the path, the five borrows in a line each,
and the projected overall score.
