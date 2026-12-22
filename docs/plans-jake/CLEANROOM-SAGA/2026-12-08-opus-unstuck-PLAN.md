# Never stuck, never falsely rescued: nine clean rooms

> Written by: Claude

> **State:** in progress, 2026-12-08. Saves, open-ground checks and the
> no-progress watch are live in all nine rooms (round two), and the
> false-rescue hotfix is live in six (round three); see A44 for every
> commit. Jake wrapped up before the rows below were built. Each was
> found by the break-it pass (session scratchpad `break-it/lane-A.md`,
> `lane-C.md`, now gone) and is described here in full.
>
> Ask: A44. Jake: "we should never be stuck in the terrain. It should
> be an unstuck facility."

| Row | Work | Done when | State |
|-----|------|-----------|-------|
| US1 | **Dead-jump rule in Brasscap, Pine Hollow, Sky Reach.** Copy round three's change: in each room's copy of Driftwood's watch (brasscap `src/physics/never-stuck.ts`; grep `deadJump` in pine-hollow and sky-reach), a jump that goes nowhere no longer sets `tried`; feed the watch only jumps the controller started. Model: nine-dragon ac07246, nalati e09e41b. Lid test freed by opposite pushes. | each room pushed with tests (dodge+jump, swing+jump, one jump at a leaning rock: 0 rescues in 6 s, walks away), then pin-bump. | open |
| US2 | **Break-it pass for the five rooms never fully checked.** Mossgate, Nine Dragon, Brasscap, Pine Hollow, Sky Reach: try to trap the hero and to make the watch rescue a hero who is free (walls from 8 sides, corners, NPCs, slopes, water, idle, dodge/swing/jump at walls, lag). Fix what breaks. | a report per room with repros, every break fixed and pushed. | open |
| US3 | **Driftwood older false rescues.** `wedged-in-air` (player.ts ~749, UNSTICK.wait 0.5) fired in 38 of 43 wall runs and lifts heroes 3-10 m up 30-57 deg slopes; stalagmite/rock gaps of 0.68-0.76 m fire `trapped` on a stick wiggle (e.g. (194.10, 85.53, -26.40)). Re-run the 269,828 site-floor sweep after ffe62a6 (was 1,883 flagged). | wall runs, steep slopes and the gap wiggles give 0 rescues; the sweep flags 0 floors. | open |
| US4 | **Nalati: idle in deep water.** `unstuck.ts` HOLD.water rescues a rider standing still over his head for 3 s, though Nalati has no drowning. Rescue only when he pushes and makes no headway. Optionally treat a string version "99" as newer. | idle 20 s in deep water, no rescue; a pushing, going-nowhere swimmer is still freed. | open |
| US5 | **Cratefall: second-tab save and the map edge.** `State.save` (state.ts:279) checks only the boot-time `State.newer`, so an old tab overwrites a newer save; re-read storage on each save. Also the 'underground while sliding' rescue at the map edge near (248.5, 28.4, 228.9). | a newer save written after boot survives this build's saves; sliding at the edge gives no rescue. | open |
| US6 | **Look at moved spots in a browser.** Brasscap ladder walk_4 top exit moved 1.1 m (`src/world/houses.ts`, `rails-data.ts` not regenerated); Cratefall shortcut-gate respawn moved 5 m back; Mossgate thistle and Drift start post moved off the ridge trail; Sky Reach Mossback's path raised 16 m past Kite Camp. | each looked at in the room's browser build and fine, or fixed. | open |
| US7 | **Cratefall's "never push" rule.** Its CLAUDE.md says agents never push; A44 lanes pushed twice on the coordinator's brief. Jake picks: keep the rule (and the room's pushes go through him) or drop it. | the rule matches what Jake chose. | open: Jake's pick |
| US8 | **Driftwood: the boat snags on the shallows near (-40, -30).** Sailing south from (-40, 30), at some tides it catches there and is shoved free, 30-50 m made in 4 s in place of 65. Seen on `9a267130` and on `4cd62f8b`, in the room's `tools/smooth/phone.mjs` after its other steps; alone it passes. | the full `phone.mjs` passes its sail line 5 times in a row. | open |
| US9 | **Driftwood on an iPhone 13: does it still refresh?** The lighter picture is live (A69, `4cd62f8b`), measured only in the Simulator, which has no memory limit. If it still refreshes: the next triangle cuts, with estimates, are at the end of the room's `docs/v3/handover/smooth.md` (Stiltwick, Lanternroot, camp plants, corals). | Jake plays 20 minutes on the phone with no refresh. | open: Jake's phone |
