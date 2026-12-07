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
