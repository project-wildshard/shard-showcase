# WASM-HOST state

> Moved from meta `docs/plans/support/wasm-host/STATE.md` at `386423cbea` into the cleanroom saga (D38, 2026-11-26).

**Phase (2026-12-05):** draft (grill Q1), waiting on Jake to review it and
answer its questions. Rewritten in place from
[AUDIT-2026-12-05.md](AUDIT-2026-12-05.md), then checked against the real
MMO server ([MMO-AUDIT-2026-12-05.md](MMO-AUDIT-2026-12-05.md)). Questions 1
to 7 have grill answers; 8 to 10 are new. No lane works its rows until he
says approved.

- (10-20) Designed; council rounds 1 (26 findings) and 2 (18) folded in;
  round files in singleplayer `project/archive/2026-10-20-wasm-host-council/`.
- (10-21) G570 started H0, H0b, H1 to H6, H9 and H13 for Pine and Driftwood;
  G595 and G604 widened it. Lanes sp-x9, sp-x8 and sp-o4 built the v2 core
  by 10-24; the rows were never ticked until this rewrite.
- (11-04) G1009 stopped the work; J366 (11-15) parked it in meta; D38 (11-26)
  moved it here.
- (12-05) Done: H0b, H1, H2, H3, H4, H5, H6, H6b, H9, D1. Open: H0 (bench
  built, readings owed), H2b (new), H7, H8, H10 to H14, H17, H19 (new). H18
  (new) waits on Jake. H15 and H16 stay parked.
- (12-05) v2 ships beside v0 and v1 in Nalati, Driftwood and Nine Dragon;
  the v2 format and compiler have not changed since their 11-05 to 11-07
  import.
- (12-05) MMO audit (lane opus-wasm-mmo): online a script sees one player
  and no input edges; two server view guests write the sim; no server
  script budget or stagger; a host-side throw near a guest ends the
  server process. New rows H20 to H24; H7, H8, H13, H17, H18, H19
  corrected; Questions 8 to 10 added.
