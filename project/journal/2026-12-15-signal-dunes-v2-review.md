# Signal Dunes V2: re-shoot, then R2 (A49, ZR22)

> Written by: Claude

Jake: update the Dunes media, then the full V2 review. The room
finished its V2 run (`b5521f8`, now `6c24d35` with NEXT.md tidied)
and went live as V2 on the showcase site today. Its media library is
from `b970912` on 2026-12-01, 1149 commits back, so every frame a
reviewer would cite shows a game that no longer exists. Same call as
Mossgate R3: re-shoot first, review after.

The room's `tools/media/` has drifted from the kit (its own
`shoot.mjs`, `init.js`, `cut.mjs` and a `bake-arrival.mjs`), so the
media lane uses the room's tools as they are. Lanes run one after
another to stay inside the two-lane MacBook rule: media alone (3
browsers), then the Opus and Codex reviewers side by side, then the
merger. Ports 5430 (media), 5431 (its audio render), 5432 (Opus),
5433 (Codex).
