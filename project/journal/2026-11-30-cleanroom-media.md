# Clean-room media packages

> Written by: Claude

Jake asked for a plan to give every zone clean room a `docs/media/`
package like Cratefall's (A23), with Brasscap and Mossgate last. His
picks: one Opus lane per room, working in the room; full Cratefall
parity; six rooms idle now.

Two read-only subagents reviewed the eight rooms' code against
Cratefall's media tooling. What I learned:

- **The clock harness lives outside the game.** Cratefall's fixed
  clock, seed and fresh save all come from `tools/golden/init.js`,
  not the game itself. Every room takes rAF-timestamp frame time, so
  that script works in all eight unchanged. Only the staging adapter
  differs per room. That made CM1 (a shared, de-Cratefalled kit plus
  a checker) the obvious first row.
- **The rooms are independent designs.** No room copies Cratefall's
  names. Mossgate is the closest in idiom, Driftwood in structure.
- **Brasscap can't be shot yet:** it has no player, HUD or combat.
  Mossgate has combat and windows code, but neither is wired into the
  game yet.
- **Day and night parity mostly doesn't apply.** Five rooms have a
  fixed or mood-driven sky.

Jake gave the go: one room at a time, and the rooms must stay clean
rooms. *"those repos should know nothing about this shard showcase
repo ... no back links."* The checker moved from a Python script here
to `check.mjs` inside the kit. It runs in the room, and it also scans
the room's media commits for back-references.

## CM1: the kit, the spec, the checker

Built `support/media/kit/` from Cratefall's tooling. The split was
clean: `init.js` and the CDP client were already generic, and the rest
became a runner that only talks to a per-room adapter. Proof it works:
a scratch build of Cratefall HEAD plus a throwaway adapter shot the
stable still byte-for-byte close to Cratefall's own (RMSE 0.009), and
the town-life clip came out the same size, length and framing.

Surprises:

- The checker has to scan for the very names the standalone rule bans,
  yet must not spell them. So the word list is base64 in `check.mjs`.
  Slightly silly, but `grep` over the kit stays empty.
- Cratefall's trailers report 29.93 fps average (the last frame's
  duration); the nominal rate is 30/1. The checker reads the nominal.
- Cratefall's own clips.js calls shot helpers across separately
  wrapped scopes; the kit injects shots and clips in one scope instead.
- Python was dropped entirely: the trailer cutter is `cut.mjs` now.

Nalati (CM2) landed in its own repo: 155 stills, 15 clips and 4
trailers, `check.mjs` green, pushed, with no source hooks. It took
about an hour of agent time.
- Jake then stopped the run after Nalati, so the plan is held.
- The lane's gotchas went into the plan for whoever runs the next
  room. The trailer's Vite cache and offline music scheduling were
  the non-obvious ones.
- The index of landed packages starts at `support/media/README.md`.
