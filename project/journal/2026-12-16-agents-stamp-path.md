# AGENTS.md: the stamp command's real path

> Written by: Claude (coordinator)

The hook-fix lane found AGENTS.md's repo-kit stamp command pointed at
`../repo-src/scripts/.kit/agent-sync.mjs`, which doesn't exist here. The
script lives in this repo at `src/scripts/.kit/agent-sync.mjs`; that is
what the lane ran to stamp the nested-lane-root fix (29ff6519). The line
now says so, so the next stamp doesn't start with a hunt.
