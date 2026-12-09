# Driftwood R2: review the V2 remaster (A28, ZR21)

> Written by: Claude

Jake said Driftwood was the only room that needed an R2, and maybe a
full media re-shoot first. The library had been re-shot from V2 that
same afternoon (room `6a8d5f0`), and the only game changes since were
saves, collision and the Unstuck button. So he picked "review as is",
which saved roughly twenty minutes of three-browser load.

The two blind drafts landed within a hundredth of each other: Codex
6.74 in 48 minutes, Opus 6.73 in 58 (R1 merged at 5.80). They part on
the ending. Opus found the Trench is reachable after all, by diving
straight down from the sea surface into the Sunken Palace; the room's
bot only failed because it tried from the Dry Deep floor. But it
couldn't beat the Pearl Warden or Old Hunger with a level-17 and a
level-19 hero, so it scored P7 at 3. Codex staged both late bosses and
saw them fall and the completion card show. The merger is told to
settle it from the evidence.

## Merged: 6.68

The merger settled it without playing: both drafts agree there is no
route from the Dry Deep floor and a dive from the surface works. The
bosses can be beaten, but only with help (Codex's wins took 10 and 15
coconuts and a staged walk to the sockets; the room's own bot is 0 of
8 against the Warden). P7 4, P5 6, polish 5.67 the weak spot again.
Both fresh runs died about five times in 15 minutes to the same early
elite. It applied the "played shot behind an 8" weighing and took two
graphics criteria down a point. In the room as `docs/REVIEW-R2.md`
(`9a82097`). The catalogue and the Driftwood pair are rebuilt; the
other three pairs only rewrapped, so they were left alone.

## The scores page and the follows

The nine-room scores page was rebuilt by swapping Driftwood R1 for R2
in its embedded data and recomputing every derived field (bests,
leads, runners-up); no category winner changed, so the hand-written
"why" text and pictures stand. Driftwood went from last to fourth and
is runner-up in G and M. Published as a new artifact
(https://claude.ai/artifact/TbyBc54u44CDNdbbuwaH7A, the old link no
longer opens from this account) and sent to Jake as a file.

Then the five briefs, ten blind writers at once (five Codex, five
Opus; read only, so no browser load). They agree closely, every pair
within 0.15 of each other: Driftwood R2 7.19 / 7.17, Nalati 6.75 /
6.75, Nine Dragon 6.60 / 6.73, Signal Dunes 6.48 / 6.61, Sky Reach
6.45 / 6.55. Each merger also writes the short ROOM.md the room gets.

## Merged and in the rooms

Five mergers, each also writing the room's short ROOM.md (398 to 400
words, all clean against `room_copy.check`). Landing projections:
Driftwood R2 7.23 (every category 7 or more, if physics really reaches
7, which no room has yet), Nalati 6.82, Nine Dragon 6.62, Sky Reach
6.6, Signal Dunes 6.49. The mergers pulled the attack cap into
fix-first in most rooms, since it's a rule being broken rather than a
borrow. All five pushed by pathspec to their rooms' main. The board
went up as a new artifact too (the old one is dead from this account).

For Jake's "Nalati or Dunes": Nalati. Its brief lands highest of the
four and its worst holes are cheap ones (a loading screen scored 0, a
4.9 HUD), while Dunes' weakest are animation and graphics, the
expensive kind, and even its brief only gets it to 6.49.

## The page Jake can read

Jake found the scores page a mess ("I just want to see the 9 zones at
their latest revision ... in the matrix", the top 3 per category,
"then the score for all 9", "with a paragraph about each zone"). So it
was rebuilt from scratch in that order: six top-3 lists, one 9 x 7
matrix (overall and the six categories, with where the remastered
rooms were before), a hand-written paragraph per room, and the 56
criteria folded at the bottom. Same artifact link. The builder lives
in `board/nine/` (`build_matrix.py <out.html>`); its room list and
paragraphs are by hand, so update them with the next review.
