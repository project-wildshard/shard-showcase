# 2026-12-05 WASM-HOST against the real MMO server

- Jake: "a subagent needs to review & audit the plan to make sure its MMO
  server ready, it looks like the plan predates the actual engine & MMO
  server lol." Lane opus-wasm-mmo read engine `79ff949f3` (dedicated
  server, cells, net, saves, every guest host) and meta's architecture
  docs; nothing outside this repo was touched.
- He was right where it counts. The wire was built MMO-shaped (64 player
  rows, a 6-tick lag window), but online every script sees one player,
  the nearest, and no input edge ever reaches a guest. The stagger is
  coded but every module runs in phase 0. Two view guests (slot heights,
  the Titan pose) write real positions on the server. There is no server
  script budget, sleeping zones stop script timers silently, and a
  host-side throw next to a guest ends the whole server process.
- What already holds: sim guests only run in server code (cell or the
  page's worker), the rope bridge is built on the server, guests never
  cross cells, and per-seat chapter lanes save in the player doc.
- Rows H20 to H24 added (players and edges, server budget, outputs to the
  page, script parity guard, module isolation, H24 first); H7, H8, H13,
  H17, H18, H19 corrected; Questions 8 to 10 for Jake. W1 to W13 untouched.
- Evidence: meta `docs/plans-jake/support/wasm-host/MMO-AUDIT-2026-12-05.md` (moved 12-05).
