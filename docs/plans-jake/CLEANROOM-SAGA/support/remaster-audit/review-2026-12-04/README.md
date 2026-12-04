# The graphics bible after its first two rooms (2026-12-04)

> Written by: Claude (Opus 5.5), for ask A37. Jake: *"review the
> commits & sessions of those two clean rooms. Identify what worked
> and what didnt work in the bible. ... learn everything you can learn
> and update the bible based on the experiences those sessions had in
> using it."*

Mossgate and Pine Hollow were remastered overnight 2026-12-03/04 from
`docs/graphics/HOW-TO-GRAPHICS-BIBLE.md`, each by a Fable 5.2 lead
with Opus lanes and one Codex (gpt-6.2-astra) worker. Seven Opus
reviewers read everything they left; their findings are here, and
the bible was revised from them the same day.

## Sources

| What                    | Where (on Jake's Mac)                      |
|-------------------------|--------------------------------------------|
| Mossgate lead           | `~/.claude/projects/…mossgate-clean-room/` |
|                         | `fdc1925e-….jsonl`, 820 MB, 14 lanes       |
| Pine Hollow lead        | `~/.claude/projects/…pine-hollow-…/`       |
|                         | `9a8a4c21-….jsonl`, 596 MB, 30 lanes       |
| Codex (astra), 4 runs   | `~/.codex/sessions/2026/12/03/` and `/04/` |
| Mossgate commits        | 410 since 12-03 noon, head `f985a3c`       |
| Pine Hollow commits     | 481 on all branches, head `035c546`        |

`digest.py` turned each session log into a readable digest (prompts,
prose, short tool calls, errors, lane results).

## The findings

| File            | Read                                          |
|-----------------|-----------------------------------------------|
| `moss-main.md`  | the Mossgate lead's session                   |
| `moss-lanes.md` | the 14 Mossgate lanes                         |
| `moss-repo.md`  | Mossgate's commits, diffs and docs            |
| `pine-main.md`  | the Pine Hollow lead's session                |
| `pine-lanes.md` | the 30 Pine Hollow lanes                      |
| `pine-repo.md`  | Pine Hollow's commits, diffs and docs         |
| `codex.md`      | the four Codex sessions and their hand-offs   |

## What it came to

- **Held**: law 1 (shape was the fault in every review), law 2 (both
  rooms ended faults by fixing a function, with a test), law 6's
  2–3× (measured again: 7 µs against 3 µs a draw), §1.2's phone
  budget (found again from scratch), §2.8's lamp map, §9.1's hot rim,
  §10.8's loading frame, the renderer spike's brief.
- **Broke or missing**: no stylised look (Mossgate invented its ink
  line, now §10.12–10.13); no WebGL cost path (Pine Hollow's culling,
  now §1.4b–1.4c, 1.5, 1.8c, 1.8d); the phone tier never forced in a
  headless browser (law 10); §1.8 assumed patched standard materials;
  no camera boom, weapon layer, fur, indoors switch or effect check.
- **Process**: receipts, the critic and the plan lapsed after two
  hours in both rooms; Jake's target loop ran without rules and
  tuned light to generated pictures; the Mossgate critic was not
  blind; a passed spike was never acted on; both nights ended on the
  usage limit. §11 was rewritten around these, with Jake's two picks
  of 2026-12-04: the target loop is core with guardrails (§11.9), and
  staffing is his rule plus up to two Fable look lanes (§11.3).

Neither room's look has Jake's own verdict yet; the reviews and
critics quoted in the bible are agents. Pine Hollow's round-2 zone
review landed later the same day (`5454287`, `docs/REVIEW-R2.md`):
overall 5.40 → 6.42, graphics 5.8 → 6.83 (G1 form 7, G3 light 7, G4
composition 6, G6 effects 6: "models break it", "foliage-cam and pale
slabs", "fixed sun, murk").
