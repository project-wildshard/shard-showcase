# Grill: HOST-AUDIT, every decision needed to build it

> Written by: Claude

> **State:** done, 2026-12-05. Goal: every question and
> decision on the rebuilt HOST-AUDIT plan
> (`docs/plans-jake/CLEANROOM-SAGA/2026-10-22-opus-host-audit-PLAN.md`
> at `ccce5a5a`, review page
> https://claude.ai/artifact/J9jngGnEqpjfNi7kHWo69M) answered, so lanes
> can build it without asking. Settled answers are promoted to
> D-decisions in `docs/decisions.md` and the plan's picks.

Context read first: meta `project/grill/2026-12-05-wasm-host.md` (the
same-day WASM-HOST grill: draft until Jake approves, plan moves to
meta, fewest releases, restart old script state, server runs enough,
Simulator allowed, 3 Opus lanes MacBook only); shard-format
`docs/SHARDFILE.md` and `docs/dev.md` (J486: a change old files can't
meet ships a data-only migration in the same release); the saga
master plan (goal: every zone plays in Wildshard at its clean room's
bar).

## Summary / key decisions

Promoted to the plan's Decisions HD1–HD27 (meta
`docs/plans-jake/0review-2026-10-22-opus-host-audit-PLAN.md`) and
shard-showcase D44 (D38 settled).

- Draft until Jake says approved; HA0 coverage audit runs now (Q1, Q21).
- Old zones migrate (Q2); features designed against clean rooms +
  Kitchen Sink + old zones (Q3); build only replacements (Q5).
- A generic host per mechanic + shard WASM for quirks; mechanic names
  OK, zone nouns banned in engine and format, comments too (Q4, Q17,
  Q19, Q27); the rule is in engine and shard-format AGENTS.md now (Q22).
- Old uploads refused, ours rebuilt; saves keep progress, scripts
  restart; fewest releases, staging + prod together (Q6, Q7, Q23, Q26).
- New zone logic on WASM v2 after H13 (Q8); stealth a generic host
  (Q9); same-burn two-user systems fold in (Q10).
- Register and ruler stay, ruler fills it, Jake OKs keeps only;
  counters fail on growth (Q11, Q13, Q25).
- Agents design, Codex reviews, one review page per phase (Q12).
- Plan to meta, old support files archived (Q14).
- 3 Opus lanes, MacBook, parallel with WASM-HOST over hc (Q15, Q16).
- Done bar: tape + walk + Simulator + no perf loss (Q18); every
  `game/plugin/` file audited (Q20); hosts load on declare (Q24).

## Q&A log

### Q0: How to run the grill
- Captured: "ask me all the fucking questions, one by one four at a
  time, grill me, ask user tool." Four questions per question-tool
  call, short; Q1 (go-ahead) re-asked in the first batch.

### Q1: Go-ahead
- Asked: when may lanes start (Phase A now / all on my word / build
  all / wait for clean rooms)?
- Captured: "All on my word". Nothing starts, Phase A included, until
  Jake says approved. The 11-29 gate is not lifted by this grill.

### Q2: The six burn-era zones
- Asked: migrate them / delete and rebuild from clean rooms / freeze
  until replaced?
- Captured: "Migrate them". Each generic feature migrates its old-zone
  users (Pine, DW, Nal, Nine, Far, Dunes); they stay playable and are
  the feature's first real users. The plan's Phase B/C shape stands.

### Q3: What the generic features are designed against
- Asked: clean rooms as spec, or old zones only?
- Captured: "1+2 the features of the clean room have to go into the
  engine anyway. so do all the ktiche nsink features. So if your goign
  to make generic hosts, might as well audit all the ktichensink &
  cleanroom implementations". Both: each generic feature is designed
  against (a) the nine clean rooms' implementations, (b) the Kitchen
  Sink saga's features (`docs/plans-jake/KITCHEN-SINK-SAGA/`, its mini
  plans), and (c) the six old zones as first users.
- New scope: an audit row before Phase B: read every clean room's
  implementation and every Kitchen Sink mini plan, list the mechanics
  each generic feature must cover, and widen G1–G13 (or add G-rows)
  to fit. Each Phase B/C row's schema answers to that list.

### Q4: How mechanics enter Wildshard (settles D38)
- Asked: primitives + shard WASM (J365) / shared AS library / a host
  per mechanic?
- Captured: "1+3". Primitives plus shard WASM, and a host per
  mechanic: each mechanic (riding, boss arena, grapple, weather ...)
  may be its own engine host, as long as it is generic (any zone
  switches it on with rows, no zone nouns), with one zone's quirks in
  that shard's WASM. No shared AssemblyScript library as the main
  path. Read: "host per mechanic" names the unit, J365 (5) is the
  rule for what goes in it. Confirm in a later batch if it matters.

### Q5: Mechanics no zone uses yet
- Asked: build generic hosts for clean-room / Kitchen Sink mechanics
  with no Wildshard user, or only what replaces silly code?
- Captured: "Only replace silly code". Schemas are designed to fit the
  clean rooms and Kitchen Sink (Q3), but a host is built only when it
  replaces silly code with a real user. New mechanics come with the
  phase-3 port plans.

### Q6: Old uploads after a host is deleted
- Asked: rebuild ours and refuse old uploads, or keep a legacy reader?
- Captured: "Rebuild ours, refuse old". Each row rebuilds and
  re-uploads our own shards; an old upload naming a deleted host or
  kind is refused at upload with a validation code. No legacy readers
  are kept. (Data-only renames still ship J486 migrations.)

### Q7: Releases
- Asked: fewest releases, or a release per row?
- Captured: "Fewest releases". Code lands on main row by row; staging
  and production releases are batched, ideally one per phase. Same as
  WASM-HOST's Q3 (megabuild, no waiting on publishes).

### Q8: WASM v1 or v2 for new zone logic (plan pick 2)
- Asked: v1 now (H13 ports later) or v2, Phase C waiting on H13?
- Captured: "v2, Phase C waits for H13". New zone logic is written on
  v2 only; HA17–HA19 depend on WASM-HOST H13 (and H8 where a fixed
  rate is needed). Overrides the plan's recommendation of v1.

### Q9: Stealth (plan pick 3)
- Asked: delete / keep as a generic host / move to Nalati WASM?
- Captured: "Keep as a generic host". HA20 becomes: a generic senses
  and stealth host any zone switches on with rows (no zone nouns),
  Nalati its first user. Overrides the plan's "delete". Design it
  against the clean rooms' and Kitchen Sink's detection/crouch code
  (Q3).

### Q10: Two-user burn-era systems (plan pick 5)
- Asked: treat same-burn two-user systems like one-user rows?
- Captured: "Yes, fold them in". Quest page composition goes into G11,
  forest weather into G3; a second user from the same burn is not a
  second zone design.

### Q11: The register, the ruler, per-host approval
- Asked: delete register + ruler + per-host approval and keep J365
  plus CI counters / keep per-host approval / keep the register too?
- Captured: "Keep the register too". `engine/lint/host-register.json`
  stays as the list and is updated as rows land (each row's verdict
  changes when it lands). Overrides the plan's HA4 delete. Open: does
  the ruler stay, and does per-host approval (G595) stay? Ask next
  batch.

### Q12: Who approves each generic feature's design
- Asked: agents with one review page per phase / Jake per feature /
  agents, no pages?
- Captured: "Agents, one page per phase". Lanes design each schema
  against the audit list (Q3), with a cross-model review (Codex
  reviews Opus); Jake gets one review artifact per phase.

### Q13: Keeping the register true; per-host approval
- Asked: ruler fills it + Jake approves keeps / hand-kept, no ruler /
  ruler + approve every host?
- Captured: "Ruler fills it, you OK keeps". The ruler stays and
  recounts each host's real users in CI; each landed row updates its
  register verdict; Jake approves only a KEEP verdict on a one-user
  host (G595 narrowed to keeps). The 133 `pending` rows get a real
  verdict from SILLY-LIST. HA4 shrinks: delete only the dead lint
  lists (`shard-platform.json`, `shard-coupling.json`, the dead
  custom-section census), not the register or ruler.

### Q14: Plan home and the old support files (plan pick 4)
- Asked: move to meta and archive old / stay here / move, keep old?
- Captured: "Move to meta, archive old". Plan, SILLY-LIST and the
  review page source move to meta `docs/plans-jake/` beside WASM-HOST;
  shard-showcase keeps a moved-stub. `custom-sections-mini-plan.md`,
  `custom-sections-zero-mini-spike.md` and `shard-platform-rows.md`
  go to `project/archive/`.

### Q15: Lanes
- Asked: 3 Opus on MacBook / 3 Opus + 3 Codex / use the mini?
- Captured: "3 Opus, MacBook". Three Opus lanes on the MacBook
  (format, engine, shard migrations); Codex as the cross-model
  reviewer (Q12). No mini.

### Q16: Running beside WASM-HOST
- Asked: in parallel with Phase C after H13 / WASM-HOST first /
  HOST-AUDIT first?
- Captured: "1 and use hc --skill frequently to coordinate". Both
  plans run in parallel; Phase C waits for H13 (Q8). Lanes check
  `hc ls` and message the WASM-HOST lanes with `hc send` often,
  before touching shared engine shardfile/script files and when a
  row lands. Note: 3 + 3 Opus lanes on the MacBook at once; the load
  limits (one browser per agent, suites one at a time) still hold.

### Q17: The naming rule (confirms Q4)
- Asked: mechanic names OK with zone nouns banned, or the full ban?
- Captured: "Mechanic names OK, zone nouns banned". A generic host may
  be named for its mechanic (mount, boss.arena, stealth, weather);
  nothing may carry a zone noun or one zone's fields. The plan's
  "named after a mechanic" ban (PROTOTYPE-TO-MMO §9.2 (4)) is dropped.

### Q18: When a migrated zone is done on a row
- Asked: tape + walk + Simulator / tape + walk only / add a real phone?
- Captured: "Tape + walk + Simulator". Its proof tape replays, a
  staging walk passes on the new rows, the mechanic is played on the
  iOS Simulator (muted, one at a time), and load time and frame rate
  do not get worse (Pine under 30 s to PLAY, J546).

### Q19: Zone names in engine code
- Asked: zero in code and comments / code only?
- Captured: "Zero in code, comments too". No zone name anywhere in
  engine source, comments included; generated boot tables regenerate
  clean; a lint holds it at zero. HA3's done-when becomes zero, not
  "drops by the rows' hits".

### Q20: `game/plugin/` (17,600 lines)
- Asked: audit each file, or move only?
- Captured: "Audit each file". Every file is read: dead code deleted,
  one-zone code joins its silly row, the rest moves to the folder it
  belongs in; `ShardPlugin` deleted. HA5 grows (more lanes).

### Q21: When the clean-room + Kitchen Sink audit runs
- Asked: now, read-only, or as the first row after approval?
- Captured: "Now, read-only". One Opus subagent reads the nine clean
  rooms and the Kitchen Sink mini plans now and adds a "what each
  feature must cover" section to SILLY-LIST (and new G-rows where a
  mechanic needs one); nothing is built. Done before approval.

### Q22: Stop new silly code now
- Asked: write the rule into engine and shard-format AGENTS.md from
  today, or only once approved?
- Captured: "Yes, from today". Engine and shard-format AGENTS.md
  (agent section) get the rule now: no new zone noun, one-zone kind,
  host or section; J365 (5) decides; mechanic names OK (Q17). Every
  agent building anything else follows it.

### Q23: Player saves when a zone migrates
- Asked: keep progress and restart scripts, or reset migrated zones?
- Captured: "Keep progress, restart scripts". A data-only
  `saveMigration` keeps quest steps, items and tamed mounts; script
  state restarts (as WASM-HOST Q4); where no mapping exists, that part
  resets.

### Q24: Hosts load only when declared
- Asked: load a mechanic host only when the zone's rows switch it on?
- Captured: "Load on declare". The core loads a mechanic host (grapple
  today, `clientWorker.ts:55-56`) only when the zone declares it; part
  of HA5. Helps load time.

### Q25: What the counters enforce
- Asked: fail on growth with dropping ceilings, or report only?
- Captured: "Fail on growth, ceilings drop". CI fails if any count goes
  up; each landed row lowers its ceiling; the plan closes at zero or at
  Jake's approved keeps.

### Q26: Production at a phase release
- Asked: staging and production together (J540), or prod on Jake's
  word?
- Captured: "Both together". Once a phase's rows pass the done bar
  (Q18), its release and our zones' re-uploads go live on staging and
  production together, without asking.

### Q27: Zone nouns in shard-format
- Asked: zero in format too, or names only?
- Captured: "Zero in format too". No zone noun in any format module,
  schema, field or comment; the same lint as the engine (Q19).
  sharddev's biome words in templates (forest, meadow) are fine.

### Q28: Backstop
- Asked: anything not touched?
- Captured: "No, wrap it up".

### Round 2 (2026-12-08, after WASM-HOST finished)

- Asked: who builds, now that WASM-HOST's lanes are idle? Captured:
  "three fresh ones right, those 3 idle opus lanes are gone right ?
  they are closed". Yes: their hc terminals are plain shells now.
  Three fresh Opus lanes (as HD15).
- Asked: approve all now or phase by phase? Captured: "bro we got to
  ask questions and review, approval is slast step only bruv". No
  approval question until the questions and review are done.
- Asked: who signs off each schema? Captured: Codex reviews each
  against COVERAGE.md; Jake sees it on the phase page; the lane does
  not wait for him.
- Asked: refresh the review page first? Captured: no, he reads the
  plan.
- Jake asked for a subagent check that WASM-HOST really finished:
  every shard and shardfile on v2, v0 and v1 deleted from engine.
  Running.
- Confirmed (my HA0 calls): G18–G24 left to the port plans; Driftwood's
  water-column hole stays a known gap; HOST-AUDIT's HA9 wins over
  Kitchen Sink W11a. Nothing else before he reads and approves.
- WASM-HOST check: true for engine and the 10 pinned shards; gaps
  (sharddev on format 0.87.1, shard-stranger still v0/v1, dead names)
  became HOST-AUDIT HA25–HA27 ("yeah sure"). Stranger: "shard stranger
  ported to v2".

### Round 3 (2026-12-08, after the rooms re-audit)

Jake asked for subagents to re-audit the nine rooms since they moved
on ("Especially graphics was seriously boosted, so was HUD/GUI etc.",
"all those review R1/R2/R3 files", "so much media in those repos that
can just be looked at"). Three audits landed in meta
`support/host-audit/coverage-r2/` (`4e5f697e`).

- HUD: a generic HUD and UI feature, row HA28 in Phase B (~12 lanes),
  built only to replace silly HUD code (S72–S83); each room's full HUD
  comes with its port plan.
- Saves: reopen round 2 for this one: placement, saves, respawn,
  checkpoints and travel are built in HOST-AUDIT (all 9 rooms).
- Graphics: design all four new features (image chain and screen
  effects, scatter and vegetation, effects and particles, light bakes
  and world fields); build only what replaces silly code.
- Size: one plan, about 200 lanes.
- Simulated players: a single-player crutch, not ported; real players
  and platform chat replace them.
- Slow motion and pause: client presentation only; the server never
  slows.
- Combat rules (poise, dodge windows, finishers, openings): HOST-AUDIT
  reserves the fields on strike and species rows; the Kitchen Sink
  combat-engine piece builds them.
- Progression's replacement half (S30: icon lists, level and XP row):
  Phase B here.

### Round 4 (2026-12-08, "Ask me all questions & decisions")

- Old zones: migrate the minimum. Jake: "the whole point of migrating
  old zones is to delete dumb hosts / code from the wildshard format
  and the engine". No look or graphics polish on old zones; the ports
  bring the quality.
- Lanes: three, as decided.
- Phase pages: lanes keep going; Jake reads when he can and can veto.
- Usage: no cap.
- NPC routines: stay deferred to the port plans.
- Timed status effects: a timed-effect kind folds into HA14.
- Colliders: one authoritative set; graphics tier only changes what is
  seen.
- Wind-ups: a fixed minimum wind-up on the server; the edge warning is
  client presentation.
- Kitchen Sink's HUD rows (HC1 to HC7, LVH1 to LVH5) are rewritten onto
  the HUD feature after HA28.
- WebGPU goes to a renderer plan; schemas stay renderer-neutral.
- Nothing else; Jake reads the page and approves. (Plan HD36 to HD42.)

## Parking lot (tangents / parallel threads)

## Open flags (pending input)

- HA0 is done (meta a9de9dc36). Open: the WASM-HOST check (round 2).
