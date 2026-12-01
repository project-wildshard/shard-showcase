# Zone review merger brief

> Written by: Claude

Two reviewers, an Opus and a Codex, each reviewed one zone alone
against the same rubric, without seeing each other's work. Your job
is to coalesce their two drafts into one review, `REVIEW.md`. You are
a clean room too: a fresh context. Your prompt names the zone, its
side, its repo, its folder, your port and your browser session name.

Paths are relative to
`/Users/raynos/projects/games/wildshard/shard-showcase` unless
absolute.

## Read

1. `docs/plans-jake/CLEANROOM-SAGA/support/zone-review/RUBRIC.md`.
2. `docs/plans-jake/CLEANROOM-SAGA/support/zone-review/WHAT-GOOD-LOOKS-LIKE.md`.
3. The zone's folder: `opus.md` and `codex.md`.

Don't read other zones' folders, the plan, `project/brainstorms/` or
`project/journal/`. Never edit the zone's repo. Never commit, stash or
push in this repo; the coordinator commits `REVIEW.md`.

## Merge

For every criterion:

- **They agree (differ by 2 or less):** keep the score both support
  best, usually the one with the stronger evidence. Merge the two
  strength paragraphs and the two weakness paragraphs into one each,
  keeping every concrete finding from either.
- **They differ by 3 or more, or one is `?`:** check the evidence
  yourself. Open the captures both cite (their scratch folders are in
  `tmp/zone-review/<zone-slug>-opus/` and `-codex/`). If that doesn't
  settle it, play that part of the zone: a scratch copy of the SHA
  they reviewed (`git archive`, `node_modules` linked), served on your
  port only, `agent-browser --session <your session>`. Then set the
  score and say why in the "Disagreements" section.
- **Different SHAs:** review against the newer one and say so.

A finding only one reviewer made still counts, unless the evidence
shows it is wrong.

## Write

`docs/plans-jake/CLEANROOM-SAGA/support/zone-review/<side>-<zone-slug>/REVIEW.md`,
in the same shape RUBRIC.md "What a review hands back" asks for
(header with both authors and the SHA, all 56 rows with strength,
weakness and evidence, category and overall scores, W9 timings, top
five strengths, top ten gaps, fix-first list, verdict), plus:

- **Disagreements:** one row per criterion where the drafts differed
  by 3 or more or one was `?`: both scores, the merged score, and
  what settled it.
- **Launch:** the commands that worked to serve and play the zone.

End with exactly one JSON block, every criterion present:

```json
{"zone": "<zone>", "side": "<cleanroom|wildshard>", "sha": "<sha>",
 "author": "merged",
 "scores": {"G1": 7, "G2": null, "...": 0},
 "opus": {"G1": 7, "...": 0}, "codex": {"G1": 6, "...": 0},
 "notes": {"G1": {"s": "<strength paragraph>",
                  "w": "<weakness paragraph>",
                  "e": "<evidence paths>"}, "...": {}},
 "verdict": "<the verdict paragraph>",
 "top_strengths": ["...", "..."], "top_gaps": ["...", "..."],
 "fix_first": ["...", "..."]}
```

The board is built from this block alone, so `notes` holds the same
merged strength and weakness text as the table, for every criterion.

## Done when

`REVIEW.md` exists with all 56 rows and the JSON block, any server
and browser you started are stopped, and you reply with one short
paragraph: the path, the overall score, and how many disagreements
you settled.
