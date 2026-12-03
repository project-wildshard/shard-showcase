# How well did the remaster manual work

> Written by: Claude

> **State:** done, 2026-12-03. Report `docs/graphics/REMASTER-AUDIT.md`,
> page https://claude.ai/artifact/69wnSfkPxpv9hBaWvD8CzZ, technique
> ledgers and the 92-technique audit in `support/remaster-audit/`. The
> redline (RA7) moved to the graphics bible plan as GB12. Ask: A34.

Saga: [cleanroom saga](../../docs/plans-jake/CLEANROOM-SAGA/2026-11-26-opus-cleanroom-saga-master-PLAN.md),
beside the zone review. Surveyed 2026-12-03 against this repo at
`7af215a5`, Brasscap at `55cc218`, Cratefall at `f565b75`.

## Why

Jake, 2026-12-03 (A34): *"Make a plan to audit & review the sessions,
audit the commits, audit the progress, audit the remaster manual. Come
up with a report for 'how well did the remaster manual work'. Basically
both agents took the experimental skill / manual and tried to use it to
have maximum impact on graphics. Was the manual good ? was the result
good ? how can we take these lessons and improve the manual"*.

His picks on the plan (question tool, 2026-12-03): four Opus lanes do
the reading; the result is judged by the zone review's re-reviews
(ZR11), not by a critic of this plan; the output is a report plus a
redline of the manual that waits for his yes; the report is a doc here
plus a private page.

Three questions, kept apart in the report:

1. **Was the manual good?** Did the agents follow it, where did it
   help, where did it mislead or cost time, and what did they do that
   it never asked for?
2. **Was the result good?** What changed on screen, and what do the
   re-reviews score.
3. **What changes in the manual?** Each change traced to a finding.

## Context a fresh executor needs

Read in this order:

1. [docs/graphics/REMASTER-MANUAL.md](../../docs/graphics/REMASTER-MANUAL.md)
   (1001 lines, landed `a369236d`, room copies `ad9d168e`, `7af215a5`),
   the skill
   [.agents/skills/remaster-room/SKILL.md](../../.agents/skills/remaster-room/SKILL.md)
   and
   [docs/graphics/2026-12-02-graphics-audit.md](../../docs/graphics/2026-12-02-graphics-audit.md).
2. Each room's brief, `docs/REMASTER.md`, and its handover:
   Brasscap `NEXT.md` (top section "The remaster: what is left"),
   Cratefall `docs/NEXT.md`, `docs/ALIGNMENT-PLAN.md`, `ROUND-2.md`.
3. The two runs. Both coordinators ran on Fable 5.2.

| Run | Log (under `~/.claude/projects/`) | Trailer |
|---|---|---|
| Brasscap | `…brasscap-clean-room/75bb834c….jsonl` | `01RWPv9PEG…` |
| Cratefall | `…shard-showcase/d068dd7f….jsonl` | `01RWPv9M1B…` |

- Brasscap: 571 MB, 74 subagent logs (Fable and Opus) in the folder of
  the same name, 23 Codex image lanes under
  `~/.codex/sessions/2026/12/02/` (cwd in the session's scratchpad or
  `$TMPDIR/brasscap-target-*`). Jake's ask at 2026-12-03T01:22Z, closed
  15:25Z.
- Cratefall: 375 MB, 22 Opus subagent logs. It was started in this
  repo and moved into the room at 01:01Z, so its log is filed here,
  not under the room. Many context compactions; each continuation's
  summary is a cheap timeline. Goal set by Jake:
  `/goal build the plan, lets align, improve, remaster this zone`.
- Not part of the audit: Cratefall's `5e49cc60` (the Fable art lane
  driven by t1h, ended 2026-12-02 00:34 local, never opens the manual).
4. The commit ranges. Base is the manual's last landing in the room.

| Room | Base | Head | Commits |
|---|---|---|---|
| Brasscap | `390b2ef` | `55cc218` | ~340 |
| Cratefall | `0386cf2` | `f565b75` | ~150 |

Most commits carry no session trailer; tie them to a run by time and
by the session's own `git commit` calls.

Read big logs with a script, never whole: `jq`/python over the jsonl
for user turns, assistant text, Skill/Read calls on the manual, and
`git commit` commands. Scratch goes in `tmp/remaster-audit/<lane>/`.

## Rows

Lanes RA1–RA4 run at once, each one Opus agent, read-only in the rooms.
RA4 does not see RA1–RA3's findings until it has written its own.

| Row | Work | Done when | State |
|---|---|---|---|
| RA1 | Brasscap run | lane file, all cited | done b30f0587 |
| RA2 | Cratefall run | lane file, all cited | done b30f0587 |
| RA3 | Commits, progress | counts by script | done b30f0587 |
| RA4 | Manual, read cold | lane file, all cited | done b30f0587 |
| RA5 | Result: ZR11 | both deltas in report | done b30f0587 |
| RA6 | Report and page | doc + page live | done 631185e5 |
| RA7 | Manual redline | Jake has it | moved to 2026-12-03-opus-graphics-bible-PLAN.md GB12 |
| RA8 | Technique ledger | doc + page lead | done 9507f824 |

Outputs go in `support/remaster-audit/` next to this plan.

- **RA8: the technique ledger** (Jake, 2026-12-03, on the report:
  *"nothing talks about 'what AAA graphics three.js techniques worked
  and failed'"*, *"Its supposed to be a list of technical threejs
  typescript techniques"*). One Opus lane per room writes
  `techniques-brasscap.md` and `techniques-cratefall.md`: every look
  technique the run tried, with the three.js API and code at head,
  the parameters, the visible effect, the cost, and a verdict
  (worked, failed, neutral) backed by frames, critic rounds and the
  re-review. The coordinator merges both into
  `docs/graphics/TECHNIQUES-THAT-WORKED.md` and leads the page with
  it. Done when every verdict cites a SHA, a frame or a critic round,
  and the merged doc ranks what to build first in the next room.

- **RA1, RA2 (one per run): `brasscap-run.md`, `cratefall-run.md`.**
  A timeline in phases (start, plan, each loop, handover) with
  timestamps; Jake's interventions quoted; which manual sections the
  run read, followed, skipped, reinterpreted or contradicted, each with
  a log timestamp; what it did that the manual never asked for (the
  critic loops, the face rounds, the Codex targets); where time went,
  in hours per activity and subagent count; stuck loops and reverts;
  how it judged "done" against the manual's done test. Ends with the
  ten findings that matter most for the manual, each with evidence.
  Done when every finding cites a log timestamp or a SHA.
- **RA3: `progress.md`.** Every commit in the two ranges sorted into
  manual stage or technique (§ number), non-graphics, process/docs,
  revert or churn. The manual's own finish line measured at base and
  head in each room: renderer, hand-written `ShaderMaterial` count,
  model files loaded, techniques built of the 92, phone numbers if
  measured. Before/after pairs from existing `docs/media/` and boards,
  no new shoot. Done when the counts are reproducible by a script kept
  in `support/remaster-audit/`.
- **RA4: `manual-read.md`.** The manual and skill read as a cold
  executor would: is the order buildable, is stage 0 sized for one
  session, is the done test reachable, what is ambiguous, what two
  readers would do differently, what the skill says that the manual
  does not. Then, only after writing that, RA1–RA3's findings checked
  against it: which the manual predicted, which it caused. Done when
  each claim cites a manual line.
- **RA5: the result.** Take each room's ZR11 re-review from the zone
  review plan when it lands, and the graphics criteria's delta against
  its earlier review (Brasscap R1 at `662149c`, Cratefall R2 at
  `ca38f48`). Held on ZR11; the report goes out without it and gains
  the section when it lands. Done when the report names both deltas.
- **RA6: `docs/graphics/REMASTER-AUDIT.md`** and a private artifact
  page with the before/after pairs. Answers the three questions with a
  verdict each, a scorecard per run and the cost (hours, commits,
  Fable and Opus spend from `support/fable-usage.md`). Done when both
  are live and every claim links to a lane file.
- **RA7: `docs/graphics/REMASTER-MANUAL-REDLINE.md`.** Proposed changes
  to the manual and the skill, each tied to a report finding, as
  before/after text. Nothing is applied to the manual, the skill or
  the nine room copies until Jake says yes; then
  `docs/graphics/room/room-copy.mjs` pushes the copies. Done when Jake
  has it with the question tool.

## Seams

- Main only, in this repo. This plan owns its own file,
  `support/remaster-audit/`, `docs/graphics/REMASTER-AUDIT.md` and the
  redline. It does not touch `docs/graphics/REMASTER-MANUAL.md` or the
  skill until RA7's yes.
- The rooms are read only. Other agents may be working in them; the
  session brief shows t1p on Cratefall's close-out. No commits, no
  worktrees, no servers left running there.
- The zone review plan (A28) owns ZR11 and the board; RA5 reads its
  output and writes nothing there.
- Nothing written into a room may point back here (clean rooms stand
  alone).

## Verification

- Before RA6 is called done, ten claims are picked at random from the
  lane files and re-checked against the log or git by someone who did
  not write them. Any wrong claim sends its lane file back.
- RA3's counting script runs again at the end and prints the same
  numbers.
- The page is opened on the phone (`ssh macbook open` its link) and
  its pairs load.

## Sync

- PRD: none, the manual is not product scope.
- Living docs: `docs/graphics/` gains the report and the redline; the
  manual changes only on Jake's yes.
- `docs/decisions.md`: none until Jake picks redline items; each
  accepted change that alters method gets a decision line then.
- AGENTS.md agent section: none.
- Saga master: one line pointing here.

## Open decisions for Jake

- None; the follow-up is the graphics bible plan.
