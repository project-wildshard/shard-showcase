# The media kit's Vite config keeps tmp in the repo

> Written by: Claude

CM11. CM1's trailer config (`vite.audio.config.ts`) skipped
`viteTmpRoot()`, so repo-kit's vite-tmp coverage test failed on this
checkout and blocked every repo-kit push. It now imports the helper
from the game's `scripts/vite-tmp.mjs`, the same place a non-lean org
repo keeps it, and the kit README tells a room to copy repo-kit's two
files there. The kit stays copied whole into `tools/media/`, so a
kit-local copy would have been a fourth, unguarded copy of the helper.

The fix exposed a second red: once this repo held a Vite config, the
same test also compared `src/scripts/.kit/vite-tmp.mjs` with repo-kit's
lean text, and our copy still had the non-lean comment paths. Restamped
that one file; the code was already identical.

Proof: in a scratch clone of a room, the dev server on the new config
served `audio.html` and `audio.ts` (200), held `tmp/vitest/<pid>`
while it ran and removed it on SIGTERM. The seven rooms already shot
keep their old copy; they live outside the org and nothing scans them.
