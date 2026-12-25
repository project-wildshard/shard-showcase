# Brasscap V3.1: media, R3 and the borrow file (A73, ZR32)

> Written by: Claude

Brasscap jumped from V2 to V3.1 in two days, about 1190 commits: a new
voiced story, seven bosses, new people, eight rooms. The daily pin bump
had already put it live, still labelled V2 and still showing pictures
from the start of December. The site takes a point version now, so the
card says V3.1.

Jake also changed who scores. Codex moves to GPT 6.3 Astra at medium
effort, Claude to Opus 5.6 at high (D47). The rubric still named Opus
5.5 and Codex 6.2 sol. The other eight rooms were marked by that older
Codex, so a small gap between Brasscap and a neighbour may come from the
scorer and not from the game.

This room's build run also had its own judge, whose marks are spread
through its docs. The reviewers get source trees with all of that taken
out, and the room itself is left as it is. A28's status line lost a
number for the same reason: the session brief prints it to the Codex
lane.

The media lane and both reviewers run side by side from `5244717b`.

## The media, and both drafts

The media lane took 2 h 24 min: 185 stills in three views, 20 clips and
the trailer, pinned on the site at room `20758275`. V3 stages its bosses
as set pieces, so every fight had to be stepped to its moment, and two
fights nearly got captions for scenes that are switched off in the build.
The engine session next door asked for quiet on the graphics card, twice;
both lanes wrote captions and rows meanwhile, and it cost about 23
minutes.

The two drafts are as close as Signal Dunes R2's: no row splits by 3. The Opus one
saw some bosses with their switched-off moments turned on, so the merger
is told to score only what a player gets. It also found the frame counter
on by default for everybody, which the room's own source confirms
(`fps: true` in `src/ui/panels.ts`).

## R3 merged, second of nine

7.21, a little under both drafts, because where they sat a point apart
the other draft or a still usually showed the fault the higher score had
missed. World ties Driftwood for best. UI and polish are the two under 7,
and the frame counter alone took U11 from 7 to 4: one default in one
file.

The scores page has yet another link, since the last one lives on a
different Claude login. Its paragraphs had crept back to "up from 5.94",
which Jake asked to leave out, so those are gone again.

## The follow file, and a fault in our own pictures

Both writers picked the same five subjects, so the merge was mostly
wording: one voice in a fight, no bare backs, a trail that ends at the
door, belongings to track down, and weather that bites. The lamplit
evenings after the credits are marked as Jake's call, because the still
sunset was a choice. Projected 7.67, under both drafts.

The Opus writer noticed the hot bar's slots drawn over each other in the
desktop stills. That one is ours. The media adapter lets the game lay
itself out for touch and then relabels it as desktop, and V3's new bar
has already placed its slots by then. Neither the media lane nor my own
check caught it, and the pictures were live by the time a brief writer
did. The game's bar is fine. The desktop stills are being shot again.

## Closed

166 desktop stills and one clip re-shot, bars checked across the whole
set this time, and the site moved to them. Two things in the pictures
look like the game's own: train, zipline and ladder hints talk about a
"stick" on a desktop, and a thin orange streak slants down the sky by Old
Thunder and Ma Hobb. Neither is in the follow file, since no reviewer
scored them; they are here so the next run can look.
