# Zone reviewer brief

> Written by: Claude

You review one game zone, alone, against a fixed rubric. Another
reviewer, a different model, reviews the same zone at the same time
without seeing your work; a third agent later merges the two. Your
prompt names: the **zone**, its **side** (clean room or Wildshard),
its **repo**, your **author tag** (`opus` or `codex`), your **port**
and your **browser session** name.

Paths below are relative to
`/Users/raynos/projects/games/wildshard/shard-showcase` ("this repo")
unless absolute.

## This is a clean room

- Read only what this brief lists, and the zone itself.
- **Never read** any other file under
  `docs/plans-jake/CLEANROOM-SAGA/support/zone-review/` except
  `RUBRIC.md` and `WHAT-GOOD-LOOKS-LIKE.md`: no other `opus.md`,
  `codex.md` or `REVIEW.md`, for this zone or any other. Don't read
  the zone review plan, `project/brainstorms/` or `project/journal/`.
- **Room docs can quote a score.** A room's own `NEXT.md`, plans or
  release notes sometimes cite an earlier score of the zone (its own
  review or one of ours). Skim past any line with a score in it; if
  you saw one, say so in your draft's header and score from play only.
- **Never edit the zone's repo.** No commits, no file writes, no
  `pnpm install` in it, no pushes. `git fetch` is fine.
- Everything you write goes to two places: your draft (below) and
  scratch in `tmp/zone-review/<zone-slug>-<author>/` in this repo.
- **Never commit, stash or push in this repo either.** Many agents
  share its checkout; the coordinator commits your draft.

## Read first

1. `docs/plans-jake/CLEANROOM-SAGA/support/zone-review/RUBRIC.md`:
   the scale, the six categories, all 56 criteria, what a review hands
   back, how a zone is played. It is the law for this job.
2. `docs/plans-jake/CLEANROOM-SAGA/support/zone-review/WHAT-GOOD-LOOKS-LIKE.md`:
   the ground and Jake's own words behind each criterion.
3. The zone's own description. A clean room: `README.md`,
   `ZONE-DESCRIPTION.md`, `docs/NEXT.md` (or `NEXT.md`), and the
   media library index `docs/media/README.md`. A Wildshard shard:
   `GUIDE.md` (the "Walking your shard" part), `docs/prd.md`, and its
   quests and world under `src/`.

## Run it

1. **Pin the commit.** In the zone's repo: `git fetch origin` and
   record `git rev-parse origin/main` (or `HEAD` if it has no origin)
   as the SHA you review. Note `git status -sb`.
2. **Scratch copy.** `git archive <sha>` into
   `tmp/zone-review/<zone-slug>-<author>/src` and work there. Link
   its `node_modules` to the repo's own (`ln -s <repo>/node_modules`)
   rather than installing. If the repo has no `node_modules`, install
   in the scratch copy with `pnpm install --ignore-workspace`: a plain
   `pnpm install` there walks up into this repo's workspace and
   installs this repo instead.
3. **Serve it on your port only.**
   - Clean room: `npx vite --port <port> --strictPort` from the
     scratch copy (or `vite build` then `vite preview --port <port>`).
   - Wildshard shard: `wildshard dev src` from the scratch copy, on
     your port if the cli takes one; otherwise note the URL it prints.
     Its walk proofs and `wildshard prove` are your bots. If the local
     dev build won't play (Driftwood and Nalati froze the player or
     404ed), score that under P5 and play staging instead
     (`staging.wildshard.io`, zone select). Check that staging's build
     carries the same content as your SHA, and say so in the header.
4. **Browser.** Use the `agent-browser` CLI with
   `--session <your session name>` on every call, so you never touch
   another reviewer's browser. Viewports: phone portrait 402×874,
   phone landscape 874×402, desktop 1440×900. Close your session when
   done.
5. **Bots.** A clean room usually has its own (`tools/playthrough.sh`,
   `tools/play.sh`, `tools/bot/`, a `?god` or debug flag). Use them
   for the walk between the fights you play.
6. **Play, as RUBRIC.md "How a zone is reviewed" says:** the first 15
   minutes by hand, timing W9 as you go; one fight in every level
   band; an elite; the boss; every screen (title, loading, map,
   character, inventory, quest log, chat, shop).
7. **Capture** every frame or clip a score cites into your scratch
   folder. A clean room's `docs/media/` frames count as evidence too;
   cite them by path.
8. **Stop every server and browser you started.**

The machine is shared with up to seven other reviewers. Frame rate is
measured under that load: report what you see, and score P6 `?` unless
the evidence is clear either way.

## Write your draft

Write
`docs/plans-jake/CLEANROOM-SAGA/support/zone-review/<side>-<zone-slug>/<author>.md`
(`<side>` is `cleanroom` or `wildshard`). Follow RUBRIC.md "What a
review hands back" exactly:

- a header: zone, side, repo, SHA, author, date, the launch commands
  you used and whether they worked;
- the score table for all 56 criteria, in rubric order. For each: the
  score (0–10 or `?`), a short paragraph of strength, a short
  paragraph of weakness (two or three sentences each), and the
  evidence path(s);
- the six category scores and the overall score, each with its `?`
  count;
- the W9 timings table;
- the top five strengths, the top ten gaps (ranked by how much fixing
  each would raise W and M), and the fix-first list;
- the verdict paragraph.

End the file with this block, exactly one, valid JSON, every
criterion present (`null` for `?`):

```json
{"zone": "<zone>", "side": "<cleanroom|wildshard>", "sha": "<sha>",
 "author": "<opus|codex>",
 "scores": {"G1": 7, "G2": null, "...": 0}}
```

Be honest and specific. A score with no evidence is `?`. A 9 or 10 is
rare: it means the style is nailed and detailed, like Wind Waker. Do
not inflate.

## Done when

Your draft exists with all 56 criteria and the JSON block, your
servers and browser session are stopped, and you reply with one
short paragraph: the path, the overall score, and the three things
that most stand out.
