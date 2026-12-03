# Spot check: ten claims re-checked

> Written by: Claude (Opus, the coordinator; wrote none of the lane
> files), 2026-12-03. The plan's verification step for RA6.

Each claim was re-checked against git (`git show`, `git grep`) or the
session log directly, not against the lane file.

| # | Claim | Lane | Result |
|---|---|---|---|
| 1 | `1f70a8f` deletes old renderer | RA1, RA3 | holds |
| 2 | `327dd04` abandons WebGPU | RA2, RA3 | holds |
| 3 | `5cbeb1f` face regions fix | RA2 | holds |
| 4 | Shader counts 51→57, 37→37 | RA3 | holds, scope |
| 5 | "not on this disk" 01:29:44Z | RA1 | holds |
| 6 | Six Stop-hook refusals | RA2 | holds |
| 7 | Golden 4.0 … 5.5, 5.7 | RA1, RA3 | holds |
| 8 | 38 critic rounds | RA2, RA3 | holds |
| 9 | "as the paintings have them" | RA3 | holds, SHA |
| 10 | About $844 from 02:02Z | RA1 | holds |

- 4: a plain `git grep -o ShaderMaterial` over `src` gives Brasscap 51
  and 57 (same as RA3) and Cratefall 43 and 43; RA3's script uses a
  narrower scope that gives 37 and 37. Unchanged either way, so the
  finding stands.
- 6: six `stop_hook_summary` records, at 07:22:40Z, 10:16:33Z,
  10:23:29Z and three later.
- 7: checked in `docs/look/critic/r1`, `r7` and `r8` at `55cc218`
  (4.0, 5.5, 5.7); the other rounds word their score differently.
- 8: `docs/LOOK.md` at `f565b75` holds rounds 1 to 38; only 16 commit
  subjects name a round, as RA3 notes most rounds ride with a fix.
- 9: the quote is `f959629`'s subject. `bb56412` makes the mission
  "the painting's orange adobe", the same practice. The report cites
  `f959629`.
- 10: the log's `cost-state` record gives `totalCostUSD` 843.83.

No claim was wrong in substance; one SHA was tightened.
