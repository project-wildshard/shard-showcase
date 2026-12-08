# The Simulator is unblocked, muted

> Written by: Claude (agent). 2026-12-08.

Jake, 2026-12-08: "what the fuck is blocking the simulator? Find it and
like unblock the simulator." Two hooks refused every `simctl
boot|launch|openurl` since 11-24: this repo's kit-stamped
`.agents/hooks/no-sound-guard.mjs` (repo-kit `509d73a`) and the global
dotfiles `guard-chrome-keychain.py` (dotfiles `80d35c0`), which ignored
`ALLOW_AGENT_SOUND=1`. That is why A44 could not use the Simulator.

Both now refuse a Simulator command only while the Mac's output is not
muted (repo-kit `1ef3461`, stamped here; dotfiles `4d9b6d8`). Engine's
`src/scripts/sim-lane.sh lease <device> [min]` mutes the Mac before a
boot and restores the earlier state on release or reap (engine
`f6f2a793b`), so from here: lease, drive with `xcrun simctl openurl` /
`idb`, screenshot, release.
