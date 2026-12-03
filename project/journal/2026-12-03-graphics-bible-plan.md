# A plan for one graphics bible (2026-12-03)

- Jake, after the remaster audit: the manual was process, not
  technique; he wants one HOW-TO-GRAPHICS-BIBLE.md that the other
  seven rooms can run and get the best result. Plan written: one file
  with ten laws, an index, one section per area with code that
  compiles, values, cost and a worked/failed/untried status from the
  two rooms; process on one page; a starting note per room; the old
  manual, redline and notes archived.
- The audit plan is done; its redline row moved to this plan (GB12).
- Jake's picks: keep `reference/` as cited sources, no code for
  untried techniques, the read receipt as a written rule. GB1 landed:
  the bible's skeleton, ten laws each from the rooms' evidence, the
  entry template, the index.
- GB2: section 1 of the bible, the render base. Brasscap's real code
  at 55cc218 (the renderer and pipeline, the tier picker, the material
  factory swap, meshopt far LOD, the warm-up override, the ShaderPort
  bridge), the porting traps from both rooms, and Cratefall's WebGL
  route with its port order. Numbers checked against the ledgers.
- GB3: section 2, light: tiered cached sun shadows, the near map
  that borrows the zone map, the evening glow, GTAO plus contact
  discs, the fill light as a light node, baked sky visibility, the
  clustered lamp pool, Cratefall's baked lamp pools, the desaturated
  sun, wrap light, additive spill for one hero prop; failures and the
  untried rungs. Jake then asked to fan out: GB4–GB11 and GB15 go to
  eight subagents in parallel, gathered here.
