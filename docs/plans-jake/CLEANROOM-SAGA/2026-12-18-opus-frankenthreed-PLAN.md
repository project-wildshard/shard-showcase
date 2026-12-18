# FrankenThreeD on the nine clean rooms

> Written by: Claude

> **State:** approved, 2026-12-18. Jake approved it as he asked for it
> (*"Needs to be a new plan file, auto approved"*,
> FRANKENTHREED D1). Nothing is built yet. FT1, the licence call,
> waits on Jake, and every row that runs FrankenThreeD is blocked on
> it. FT2 reads only our own room
> code, so it can start now.
>
> Ask: A53.

## What FrankenThreeD is

[frankenthreed.com](https://frankenthreed.com/), source
[Dicklesworthstone/franken_threed](https://github.com/Dicklesworthstone/franken_threed),
read 2026-12-18. It is a build step for Three.js pages. A Rust/Wasm
core plus a WebGPU renderer, written by Jeffrey Emanuel.

- **`f3d build <page>/index.html [--standalone] --out <file>`** reads a
  page and every module it imports. It decides whether it can take over
  the page's `WebGLRenderer` (or, with `--route-webgpu-renderer`, its
  `WebGPURenderer`). Then it writes a new page plus a
  `<name>.f3d-report.json` that says what it changed and why.
  `--standalone` packs everything into one HTML file.
- **Two looks.** `--visual-preset parity` aims to draw the frame stock
  Three.js draws: 249 of 279 official examples are within one colour
  level. **Studio**, the default, relights scenes it recognises:
  - streets get masonry, wet paving and a sky;
  - water gets refraction, caustics and wakes;
  - rooms get baked bounce light;
  - glossy floors get planar reflections;
  - tiles get bevels;
  - every routed scene gets auto exposure, PCSS shadows and contact
    shading.
- **It routes only what it can see.** The build takes over the renderer
  only when it can see every use the code makes of it. The site lists
  what blocks that:
  - `renderer.getContext()`;
  - `capabilities.maxTextures` or `getMaxAnisotropy()`;
  - integer picking targets;
  - the Inspector;
  - framebuffer copies;
  - the page's own post-processing passes;
  - `autoClear = false` for a HUD.
- **Pinned to Three.js r186.** The rooms are on 0.187 (remaster-audit
  `techniques-brasscap.md`, `techniques-cratefall.md`).
- **Early.** The README's honest status is phase 0/1: 0 of 5 kill
  gates closed and no speed-up claimed yet. Its numbers come from Chrome
  159 and Safari 27 on Apple silicon. Nothing is measured on a phone.

## The licence (why FT1 comes first)

The licence is MIT with an "OpenAI/Anthropic rider". It grants no rights
to OpenAI or Anthropic, or to anyone acting "on behalf of, for the
benefit of, or under the direction of" either. It also forbids making
the software or anything derived from it available to them. Its "use"
covers executing, testing, benchmarking or analysing the software, or
putting it into "any dataset, training corpus, evaluation harness, or
pipeline for machine learning or other automated systems". A breach
ends the licence at once.

Every lane here is Claude (Anthropic) or Codex (OpenAI). Suppose an
agent runs `f3d build` on a room, reads its report or ships its output.
That plausibly sends the software and its derivatives to a Restricted
Party, inside an automated pipeline. So no agent runs, reads, vendors
or ships FrankenThreeD until Jake rules on FT1. This plan's author read
only the public site, the README and the LICENSE to write it.

## Why

Jake, 2026-12-18 (A53): *"make a new plan to use this thing, whatever
this thing is, on the 9 clean rooms"*. The saga's goal is nine rooms at
their quality bar, played on a phone. FrankenThreeD claims a better
look (Studio) and, later, a faster frame for an unmodified Three.js
page. That is the room's look without hand-porting shaders, which is
what the remaster audit found eats the night (`manual-read.md` §1).

## The rooms

The nine clean rooms are in `~/projects/game-demos/`:

- `showcase-zone-clean-room` (Cratefall);
- `driftwood-clean-room`;
- `pine-hollow-clean-room`;
- `nalati-clean-room`;
- `nine-dragon-clean-room`;
- `sky-reach-clean-room`;
- `signal-dunes-clean-room`;
- `mossgate-clean-room`;
- `brasscap-clean-room`.

Jake owns their GitHub and Pages (D34). Known from the remaster audit:

- Cratefall is on `WebGLRenderer` (`src/gfx/renderer.ts:107`), with 21
  `ShaderMaterial` constructions and 30 `onBeforeCompile` patches.
- Brasscap is on `WebGPURenderer` with node materials and its own
  post chain (`src/base/gfx.ts:519`).
- The other seven are not yet counted. FT2 counts them.

## Rows

| Row | Work | Done when | State |
|-----|------|-----------|-------|
| FT1 | **The licence call.** Jake reads the rider (§ The licence) and picks one: (a) humans only: Jake runs `f3d` by hand and agents see only screenshots he chooses to share; (b) he gets Jeffrey Emanuel's written permission for agent use, and the plan runs as written; (c) drop FrankenThreeD and close the plan. | Jake's pick is FRANKENTHREED D2, and FT3–FT8 are re-stated to match it. | waiting on Jake |
| FT2 | **Qualify census of the nine rooms.** Read each room's own code. Never FrankenThreeD's. For each room record: three version; renderer class and file:line; and each blocker from the site's list (`getContext`, `capabilities.*`, integer targets, the Inspector, framebuffer copies, its own post passes, `autoClear = false`). Also record its `ShaderMaterial` and `onBeforeCompile` counts and which Studio rules its scenes would trigger (street, water, room, glossy floor, tiles). Rank the rooms by how likely the build is to route them. | `support/frankenthreed/census.md` has one row per room with file:line for each finding, and a ranked pilot pick. | open |
| FT3 | **Pin bridge.** FrankenThreeD pins r186; the rooms are on 0.187. Build one scratch copy of the pilot room on 0.186 (in `./tmp/frankenthreed`, never on the room's main). Record what breaks; the 0.186→0.187 changelog is the guide. | The pilot room plays on 0.186 in scratch, or the plan records why it can't and what f3d would need. | blocked on FT1 |
| FT4 | **Pilot build, one room.** Run `f3d build` on FT2's top room twice: `--visual-preset parity` and Studio, each `--standalone`. Keep each `f3d-report.json` summary: routed or not, every reason, and its size. | Both builds load in headless Chromium (`--mute-audio`, mock keychain) and play from start to the first quest without a page or GPU error. The reports' route decisions are quoted in the commit body. | blocked on FT1 |
| FT5 | **Pilot board and phone.** Shoot stock, parity and Studio from the room's fixed look-loop cameras and golden-frame angles onto one board. Run all three on the iPhone 13 through engine's phone queue (`phone-queue.mjs submit`) for fps and load time, and on the desktop under `desktop-gpu.lock`. | A board artifact in front of Jake with the three columns, and phone and desktop fps, frame time and load time for each in the commit body. | blocked on FT1 |
| FT6 | **Jake's keep or drop on the pilot.** He looks at FT5's board and numbers and says keep Studio, keep parity (speed only), or drop. | His words are FRANKENTHREED D3. | blocked on FT5 |
| FT7 | **Roll out, one room at a time.** In FT2's rank order, for each room FT6 keeps: add `f3d build` to its build as a second output (`?f3d` or a sibling page), never replacing the stock page. Then shoot its board, run it on the phone, and record its route reasons. A room the build won't route gets its blockers listed, not hand-patched, unless Jake asks. | Each of the nine rooms has a census verdict: shipped with f3d (sha, board, phone fps) or not routed (why). | blocked on FT6 |
| FT8 | **Ship and verify end to end.** Each room that took f3d serves its f3d page from its live Pages URL, and plays to its boss on the phone on that page. | A phone playthrough to the boss on the live f3d page of every room FT7 shipped, against its golden frames. | blocked on FT7 |

## Seams

- **Other saga plans.** FAST-MEDIA owns the capture pool and boards,
  and FT5 and FT7 use its tools. ZONE-REVIEW owns golden frames.
  UNSTUCK edits the same rooms, so take FT7's build-step change in its
  own commit.
- **The engine.** The engine is Three.js 0.186 on `WebGLRenderer` only
  (`repo-study-engine.md` §Renderer), which is FrankenThreeD's pin.
  The saga's gate (Jake, 2026-11-29: *"we cant continue the format stuff
  until the cleanrooms are done"*) keeps engine work out of this plan.
  A good FT6 verdict is a note for phase 3, not a row here.
- **Fable.** Jake runs Fable (D34). This plan prompts no Fable session.

## Verification

- FT2: the census table's file:line findings check out against each
  room's head.
- FT4–FT5: real builds in a real browser and on the real phone. No
  numbers are copied from frankenthreed.com.
- FT8: the live Pages URL on the phone.

## Decisions

- **FRANKENTHREED D1** (Jake, 2026-12-18): this plan is approved on creation:
  *"Needs to be a new plan file, auto approved."*
- **FRANKENTHREED D2**: FT1's licence pick. Open.
- **FRANKENTHREED D3**: FT6's keep or drop. Open.
