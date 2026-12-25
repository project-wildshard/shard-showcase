# shard-showcase: decisions

Living doc. Decisions that bind this repo, newest last. Cross-repo
decisions (J-numbers) are Jake's and live in
`Raynos/project-wildshard-meta` `docs/plans/MULTI-REPO-SAGA/decisions/`;
this repo's own are D-numbers. The Kitchen Sink plan's rulings (§2) bind
the shard itself.

- **D25**: 2026-11-04: a commit of 30+ changed lines stages a
  `project/journal/` entry (`.githooks/pre-commit`).
- **D27**: 2026-11-04: main only. Superseded by D29.
- **D28**: 2026-11-05, tightened 2026-11-25 (A9): the strictest lint
  on `src/`: every oxlint category an error, nursery too, type-aware,
  unused disable directives are errors; strict `tsc`.
- **D29**: 2026-11-24: many agents on `main` only: no worktrees, no
  `plan/*` branches, no `land`. Replaces D27 and its 2026-11-12
  relaxation (Jake's decisions of 2026-11-10 and 2026-11-12). Jake: "put
  this repo into 'many agents on main only, no worktrees, no landing'
  mode". The pre-push gate runs the same `pnpm check` as CI, so
  landing's CI wait bought little.
- **D30**: 2026-11-26 (A19): the cleanroom saga lives in this repo,
  in `docs/plans-jake/CLEANROOM-SAGA/`, after meta's multi-repo saga. It
  covers Fable clean rooms of all nine zones, then the path that gets
  them into Wildshard. Jake: "This is going to become a saga lol".
  Grill: `project/brainstorms/2026-11-26-cleanroom-saga.md`.
- **D31**: 2026-11-26: each of the 8 zone clean rooms gets one Fable
  one-shot only. An AAA push happens later, and only for zones Jake
  picks (the Showcase's push used the whole allowance, about $580).
- **D32**: 2026-11-26: the zone bar. Every zone description asks for:
  - levelled enemies and content for at least levels 1–10 (15 or 20
    if the zone has room; only the Showcase must reach 20);
  - a multi-step main quest, side quests and NPCs;
  - a boss at the end of the main quest;
  - elites;
  - several weapons;
  - peaceful and combat content.

  A town or hub, a mini dungeon and a raid boss are optional. Each is
  built around the zone's current identity, *"improving existing
  zones"* while keeping *"the heart & charm of each original zone"*.
- **D33**: 2026-11-26: Signal Dunes is the pilot. After it, the clean
  rooms run one at a time. One is done when it plays on a phone from
  level 1 to the main-quest boss, an Opus audit passes D32, and its
  golden frames are shot. Amended 2026-11-30: the pilot order was
  overtaken. The rooms ran side by side from 11-26, and Jake picks
  which goes next. Amended again 2026-11-30 (A27, Jake: *"Zone
  cleanroom plan is the 'implement zone cleanroom'"*): a room is done
  when it is implemented, meaning its own `NEXT.md` says it plays from
  level 1 to the main-quest boss and a bot has shown it. The phone
  playthrough, the audit and the golden frames are no longer part of
  done.
- **D34** (its Fable rules superseded by D46): 2026-11-26: Jake runs
  every Fable session himself; agents never spawn or prompt Fable. Agents hand him a starter pack, a local
  `~/projects/game-demos/<zone>-clean-room` folder after `git init`
  (no GitHub), holding:
  - the brief (`README.md`);
  - `ZONE-DESCRIPTION.md`, drafted by Opus and reviewed by Jake;
  - `concept/` (superseded by D40: no concept images).

  The brief names TypeScript, three.js and Rapier, and says *"to save
  costs and tokens, delegate non-visual work to opus"*.
  Amended 2026-11-30: "no GitHub" held only at hand-off. Every room now
  has its own repo, `Raynos/<slug>-clean-room`.
- **D35**: 2026-11-26: the camera rule, for the clean rooms and later
  the engine:
  - third person by default, and melee is third person only;
  - drawing a ranged weapon switches to first person, like a shooter,
    and holstering goes back to third person;
  - on horseback it's third person, and horseback archery is first
    person.
- **D36**: 2026-11-26: art direction. Each zone description names
  the zone's own look in plain words, and each clean room gets three
  concept images Jake approves. They are picked from about nine
  candidates made with Codex's default `image_gen`. (The concept
  images are superseded by D40.)
  The Showcase's new concept art is painted in the Kitchen Sink's
  orange-and-grey style (ruling 19ab). It is the target for both a
  Cratefall restyle and the Kitchen Sink. Jake runs the Cratefall
  restyle in his own Fable session, after the pilot. Cratefall's
  quality is the bar; its art direction is not (A18).
- **D37**: 2026-11-26: phase 2 is a public docs site for the shard
  format, built in the shard-format repo and served at
  `format.wildshard.io` on Cloudflare, like www. It has pages for
  humans and pages for agents, plus artifacts that explain things to
  Jake. It is not a versioned spec: *"the public github repo the
  source code should be the spec"*. Started 2026-11-26.
- **D38**: 2026-11-26: five meta plans move into the saga:
  PROTOTYPE-TO-MMO, PS5-feel, WASM-HOST, HOST-AUDIT and Procedural RPG
  lessons. How clean-room mechanics get into Wildshard (a host per
  mechanic, or primitives) is decided after phase 2. Settled by D44:
  a generic host per mechanic, plus shard WASM for one zone's quirks.
- **D39**: 2026-11-26: plans are named
  `<date>-<model>-<title>-PLAN.md`, with the date and model of the
  plan's first commit, as in meta's `a80a03d8`.
- **D40**: 2026-11-26: no concept images for the clean-room
  one-shots. Jake, on the 81 candidates: *"they just dont look like
  real game screenshots, its all that openai sloppy vibe"*, and *"I
  dont think we need any concept images for the fable one shots"*.
  Fable sets each zone's art itself; the brief gives it high-level
  direction in the zone's existing vibe: *"We want each zone to have
  their own vibe and they already have their own vibes."* Signal Dunes
  goes first. Supersedes D36's concept images and D34's `concept/`.
- **D41**: 2026-11-30: the zone review feeds a roll-out of strengths.
  Jake: *"we want to review all zones, so that some zones can borrow
  concepts & tehcniques from other zones … We want to beef up the
  cleanrooms, and have them borrow from other cleanrooms to all beef
  up to the same level"*. From the grill
  (`project/brainstorms/2026-11-30-zone-review.md`, Q1–Q28):
  - every zone is scored on RUBRIC.md's 56 criteria, with a short
    paragraph of strength and of weakness beside each score; a
    separate strengths catalogue is rolled up from them;
  - the four Wildshard zones are a source only: scored on the same
    rubric, their concepts reach clean rooms in plain words, and
    nothing rolls into them until the clean rooms are done;
  - round 1 lifts every clean room to at least 7 in every category;
    later rounds chase the best room, and start only on Jake's word;
  - Jake's Fable sessions do the building (D34 stands). Each room
    gets its review and a brief dropped in uncommitted: a fix-first
    list, then the five borrows that most lift its weakest
    categories. Briefs are words and media only, though Fable may open
    other clean rooms; content borrows the shape and amount, never
    the content; techniques are shared, each room's look stays its
    own;
  - review all first, then roll out; Brasscap joins when done;
    Fable runs go weakest room first; every run is followed by a full
    re-review; the board is one artifact, re-published each round;
  - Codex lanes play and score; the Opus coordinator writes the
    catalogue and the briefs, and tags "engine candidate" techniques
    for phase 3. (Authors superseded by D42.)
- **D42**: 2026-11-30: every zone review and every brief is made
  twice, blind, then merged. Jake: *"We need one independent cleanroom
  review from an Opus 5.5 high subagent. We need one independent
  cleanroom review from a Codex 6.2 Sol high lane. Then those two
  reviews must be merged by another third indepdenent cleanroom opus
  5.5 high subagent who's job it is to coalese and merge the
  reviews."* The same for briefs: *"an opus & and a codex write a
  cleanroom brief on how to improve the thing. Then a seperate third
  opus merges those two briefs into one brief"*. It covers the four
  Wildshard zones and the eight clean rooms. Clean room here means a
  fresh context per agent: no agent sees the other draft, and only
  the merger reads both. Supersedes D41's "Codex lanes play and
  score; the Opus coordinator writes the briefs".
- **D43**: 2026-12-03: one graphics document. Jake: *"Its one fucking
  document bro, combine them"*, *"maybe it should be one fucking
  HOW-TO-GRAPHICS-BIBLE.md file"*.
  `docs/graphics/HOW-TO-GRAPHICS-BIBLE.md` replaces the remaster manual
  and its redline (archived in `project/archive/graphics/`): proven
  three.js code with values, costs and verdicts from the rooms, no code
  for untried techniques, `reference/` kept as cited sources, the read
  receipt as a written rule (not a hook). A room gets it through
  `room-copy.mjs`, which names no other room and no back link.
- **D44**: 2026-12-05: HOST-AUDIT's build decisions, from Jake's grill
  (`project/brainstorms/2026-12-05-host-audit-build.md`, Q1–Q28; the
  plan's HD1–HD27, in meta
  `docs/plans-jake/0review-2026-10-22-opus-host-audit-PLAN.md`):
  - nothing is built until Jake says approved (*"All on my word"*);
    the read-only coverage audit (HA0) runs now;
  - mechanics enter Wildshard as a generic host per mechanic, named
    for the mechanic, plus shard WASM for one zone's quirks
    (*"1+3"*); zone nouns are banned in engine and format code,
    comments included. Settles D38;
  - each generic feature is designed against the clean rooms, the
    Kitchen Sink and the six old zones (*"might as well audit all the
    ktichensink & cleanroom implementations"*); hosts are built only
    to replace silly code; the old zones migrate and stay playable;
  - new zone logic is written on WASM v2 only, after WASM-HOST H13;
    stealth becomes a generic senses host; the register and ruler
    stay, Jake approves only one-user KEEP verdicts;
  - three Opus lanes on the MacBook, in parallel with WASM-HOST,
    coordinating over hc; fewest releases, staging and production
    together; the plan lives in meta.
- **D45**: 2026-12-18: HundredX's decisions (A54,
  `docs/plans-jake/CLEANROOM-SAGA/2026-12-18-opus-hundredx-PLAN.md`):
  - it aims at the nine clean rooms. Jake: *"its just a plan but it
    show aim for the clean rooms yes"*. The engine rows stay held
    behind the saga gate;
  - the WASM SIMD kernel is written in Rust (`no_std`,
    `core::arch::wasm32`), not C or AssemblyScript;
  - the sim worker passes transferable buffers; a SharedArrayBuffer
    ring is used only where the host already sends COOP/COEP;
  - Mossgate is the pilot room.
- **D46**: 2026-12-22: Opus 5.6 replaces Fable 5.2 for all work,
  graphics included, in every clean room. Jake: *"opus 5.6 is the new
  king and replaces fable 5.2 for graphics everywhere"*. No agent
  starts a Fable lane. This supersedes the Fable parts of D31, D34,
  D40 and D41, and the bible's old "graphics work fable only". Codex
  keeps its jobs: target pictures and the second review.
- **D47**: 2026-12-25: the zone reviews' scorers are Codex on GPT 6.3
  Astra at medium effort and Claude on Opus 5.6 at high effort. Jake:
  *"i think we want to update the scoring system to use astra 6.3
  medium & opus 5.6 high for scoring"*. It changes D42's models and
  nothing else: still two blind drafts and an Opus merge, for reviews
  and briefs. Brasscap R3 is the first round scored this way. Earlier
  rounds keep their scores, so a room scored before it was marked by a
  different Codex (GPT 6.2 sol, high).
