# Mossgate R3: re-shoot first, then review (A28, ZR11)

> Written by: Claude

Jake asked which of the nine rooms had moved since their last media
and review. Fetched all nine: seven had only docs and media commits
since review (our own briefs and fast-pump work), Brasscap had two
small mob collision fixes today, and Mossgate had run a whole
remaster: 912 commits on 12-04..06, 258 of them in the game. Its R2
(7.07, the top zone) and its 12-04 library describe a game that no
longer exists.

He said go: new media, then a full review. The media lane goes first
so the reviewers cite current frames (Codex leans on library frames,
see ZR17). One catch for the lane: the remaster edited the room's own
`tools/media/` (shoot, runner, init, check differ from the kit, plus
room-only helpers), so the brief says use the room's tools and don't
copy the master kit over them. Ports 5400 (media), 5401 (Opus), 5402
(Codex).

## Later: the round landed

The media lane shot the whole library in about 20 minutes on three
browsers, the first full room on the fast kit with fast pump on, and
37 minutes of agent time in all. Its lessons (a pool that gives up on
a three-browser crash, audio as a hidden fourth browser, a second port
for the render) are for FM15.

R3 merged at 6.94, a hair under R2's 7.07, though the remaster
plainly lifted the look. Polish fell to 6.0: Codex found you can jump
past Maeve straight into the level-18 Long Stair at level 3, and the
merger reproduced it twice. Opus's "mudlurks can't be hit" was the
wrong place (no mudlurks in the bog); its respawn bug was real. The
rebuilt catalogue and pairs only rewrapped, so the pairs were left
alone. The old board links are dead from this account, so the board
is a new artifact.

## The brief

Jake: do BORROW-R3, properly. So the full triple, ZR18's way, with the
writers allowed one extra read: the room's own `BORROW-R2.md`, so they
could say what is still open. A lot is. The Long Stair leak was R2's
first fix and is R3's first fix again; the two-attacker cap and the
fight camera carry over too. Codex spent two of its five borrows on
those, and the merger folded them back into fix-first, keeping Opus's
boar for the animation score. 7.23 projected, ROOM.md at 399 words.

## On the way out

Jake couldn't open the board artifact, which fits the old note that
board links die between accounts. So the nine-room scores page went
up as an artifact and as a self-contained file to him. Today's media
lessons are FM16, and Codex lanes failing their node hooks (exit 127)
is ZR20; both are open rows, not loose notes.
