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
- Fanout, ~30 minutes: eight Opus subagents wrote sections 3–10 and
  the seven room notes into scratch from the ledgers and the rooms'
  code; this session wrote §11 (one page of process, the redline's
  essentials), spliced, and checked: every THREE.* and three.js
  class name in the bible exists in 0.187 (a checker over all of
  three's src and addons exports), all 92 old ids appear, no table
  over 80 columns, no code line over 90. Fixed the agents' loose
  cross-references and 1.9's claim that no governor exists (Cratefall
  and Sky Reach have one). The bible is 4,400 lines, 121 entries.
- GB13 as planned (tsc over every block) does not fit: blocks are
  room excerpts that lean on their files; the API-name check against
  three 0.187 is the check that goes red on a wrong name, and each
  block names its file and SHA.
- GB14: the skill and the room skill are pointers to the bible;
  room-copy.mjs copies the bible, notes and skill, removes the old
  manual and audit copies, and makes every copy stand alone (other
  rooms become "the Western room" etc., links out dropped) and fails
  if a cited note is missing or a copy names this repo. It caught
  "Wildshard" in a reference note on its first run. Manual, redline
  and audit report archived. D43 records it.
- GB15: starting notes for the seven other rooms (look to keep in its
  own words, weakest areas, first five bible entries, traps, one night
  in order), and Brasscap's and Cratefall's notes rewritten to start
  where their remasters left off.
- GB14 commit: skill pointers, the standalone room copy, the manual,
  redline and audit report moved to project/archive/graphics/, D43.
- (GB15 notes committed after GB14.)
- Room copy run into Brasscap (455b2d7) and Cratefall (02217f6). Its
  first real run dropped links between notes inside the room too; it now
  drops only links that leave what the room gets. One ledger file name
  left the bible.
- Done: every GB row has its SHA; both 12-03 plans (the audit and the
  bible) archived to project/archive/ with their links repointed; A34
  done; the saga master points at the bible.
- Jake: "remaster the other 7", "LFG mega build". Copied the bible,
  notes and skill into the seven other rooms and pushed each by
  pathspec. Signal Dunes had a week-old uncommitted brief edit; Jake
  said discard, and by the time dcg blocked my restore someone had
  already dropped it. Sky Reach hid `.claude/` in its local
  `.git/info/exclude`, not `.gitignore`; narrowed to
  `.claude/worktrees/` and pushed the skill. The runs themselves are
  Jake's (he runs Fable in the rooms); budget flagged to him.
