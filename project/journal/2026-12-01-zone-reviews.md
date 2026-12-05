# Zone reviews land

> Written by: Claude

A28, the reviews themselves. Each zone gets an Opus and a Codex
review, written blind, then an Opus merge.

Sky Reach merged at 5.8 (Opus 5.9, Codex 6.35). The merger settled two
disagreements from the captures and the code, with no fresh play,
because an engine release held the browser slots.

Nalati merged at 6.16 (Opus 6.15, Codex 6.48). Its weakest category
is UI (4.9): there is no loading screen at all.

Wildshard Driftwood merged at 5.24 (Opus 4.81, Codex 5.90), with 13
disagreements settled from captures and source. Its own dev server
will not start a run at the latest commit (a 404 on the packs file),
which tops its fix-first list.

Cratefall merged at 7.07 (Opus 7.2, Codex 7.14), the best so far. As
the rubric pilot it passed: no criterion split by 3 or more. The
reviewers did split on method in six places (what a notice is, what
"drawn" means, partial evidence for P7, and so on), and those calls
are now anchors in RUBRIC.md for the zones still to run.

Signal Dunes merged at 5.94 (Opus 6.02, Codex 6.24), the first merge
to run on the pilot anchors. Its reviewers, like Cratefall's, had
servers and browsers killed from outside during play; the engine
release reclaiming browser slots is the likely cause.

Two engine zones (Driftwood, Nalati) would not play under their own
wildshard dev build, so the reviewer brief now says: score it under P5
and play staging instead.

Pine Hollow (clean room) merged at 5.40 (Opus 5.23, Codex 6.09). Its
animation is the weakest category so far (4.25): the hub NPCs stand
still and the enemies are boxy up close.

Nalati (engine) merged at 4.88 (Opus 4.90, Codex 5.29), scored against
staging because its own dev build freezes the player. The zone select
card for Nalati says "MOSSGATE HOLLOW".

Driftwood (clean room) merged at 5.80 (Opus 5.80, Codex 6.05). Its shop
never opens, and it has no loading screen at all.

Nine Dragon (clean room) merged at 6.14 (Opus 6.07, Codex 6.59). The
merger found in the code that dying on the Crown heals the dragon to
full while it stays in phase two.

Nine Dragon (engine) merged at 3.00 (Opus 2.61, Codex 3.78). The grapple
split was feedback, not a bug: READY shows with no ring locked. The
zone select cards are crossed: Nalati says MOSSGATE HOLLOW, Nine
Dragon says SIGNAL DUNES.

The board was previewed with nine zones: it needed a charset, wider
zone headers, and a best marker only where one zone is best alone.

Pine Hollow (engine) merged at 4.59 (Opus 4.47, Codex 5.11). Its main
quest is fine; staging reverts every flag the page sets, likely a
shell and cook engine mismatch. Its zone card reads "Nalati
Grasslands": the staging zone cards are crossed for three zones.

Mossgate merged at 5.76 (Opus 5.44, Codex 6.26), the last of the 12.
The board is built from the 12 REVIEW.md files and published. Cratefall
leads at 7.07, the other clean rooms sit between 5.4 and 6.2, and the
four engine zones between 3.0 and 5.2. No clean room reaches 7 in UI
or Polish. None of the four engine zones plays under its own
wildshard dev, and staging's zone cards are crossed for three of them;
both are worth a word to the engine side.

## Brasscap media lane (CM9)

Jake called Brasscap done and asked to finish the media plan with it,
then archive. Brasscap on the mini was clean and level at `61b5ae6`
with no agent in it, so I cloned it here and started one Opus lane on
port 27370 with the shared lane brief. It uses npm, not pnpm, and
bakes before it builds; the brief said so.

## Cratefall's review, into the room

Jake asked for the Cratefall review in its repo, pushed. The merged
review pointed back here in a few places (the evidence key, the launch
lines, D35, the rubric calibration section), so the copy in the room
drops or rewords those to keep the room standalone. It is
`docs/REVIEW-R1.md` at `7b216f4`; the mini was fast-forwarded.

## Brasscap's media landed (CM9, CM10)

The lane shot Brasscap at `61b5ae6`, eight sections all at or above
the floor, and pushed `6bb9a5f`; I re-ran its checker here and it
passes. The index has its line, so every room is in it. I meant to
archive the plan, but the media agent had added CM12 (the site's
interim Brasscap frames) and CM14 (the hype trailer recut), both
waiting on this lane, so the plan stays live until they land.

## Brasscap review started (ZR12)

Brasscap now meets ZR12: its NEXT.md plays to the Silver Queen and
its media library landed. The room was idle and level at `6bb9a5f`,
so the Opus reviewer (port 5340) and the Codex lane (5341) started on
it blind; the merge follows.

## Brasscap Opus draft

The Opus reviewer was cut off once by an expired login and resumed
from its own scratch. Its draft scores `6bb9a5f` at 6.08 with three
`?` rows; the Codex lane is still playing.

## Brasscap Codex draft

The Codex lane scored the same SHA 6.77 with two `?` rows, so the
two drafts sit 0.7 apart overall; the merge goes next.

## Brasscap merged (ZR12)

The merge settled Brasscap at 6.17 with two `?` rows. It orbited
seven places itself to settle P3 (6), and confirmed that Save and Quit
to Title is broken: the confirm button is invisible. The board now
holds 13 zones.

## ZC5 closed

Jake said close ZC5: Brasscap plays to the Silver Queen, has its media
and is reviewed, so the zone clean rooms plan has only ZC-F open.

## ZR6 and ZR7: the pairs and the catalogue

Jake said go on the roll-out. The pairs and the catalogue are rolled up
from the 13 merged reviews by a script (`board/rollup.py`), with the
judgment written by hand in `rollup_hand.py`: a take per pair, a note
per category, the outside bar for the eight criteria no zone does well
and the engine candidates. Cratefall leads or shares the lead on most
rows, so the catalogue names a second zone wherever one is level, to
spread the borrowing. The clean room wins all four pairs overall, but
Driftwood's engine zone wins 13 criteria, mostly made things. The
board's cells now carry each criterion's catalogue entry. Brasscap
came out second overall (6.17), a hair over Nalati (6.16); I first
told Jake fourth, which was wrong.

## ZR8 started

The brief writers needed their own instructions, like the reviewers
had: BRIEF-WRITER.md and BRIEF-MERGER.md. The key rule is that each
borrow has a standalone Build part (no other zone or repo named) and a
separate Source part, so the brief can go into its room with the
sources stripped. Wave 1 is the five weakest rooms, Opus and Codex
each.

## First briefs merged

Signal Dunes (5.94, projected 6.48) and Sky Reach (5.84, projected
6.55) have merged briefs. Every writer reached for fair fights and a
quiet HUD, and most for other adventurers with a light chat: the
same gaps the board showed in every room.

Driftwood (projected 6.56) and Pine Hollow (6.16) merged next. Pine
Hollow stays the weakest room even after its brief, because its
animation (A) starts at 4.25.

Mossgate merged at a projected 6.50; its merger gave the fifth slot
to the quiet HUD because U is its weakest category.

Nine Dragon merged at a projected 6.57, led by fair fights and a map of
every level.

Nalati merged at a projected 6.82, the highest after Cratefall; its
fifth borrow is the barrow and its bosses in their own forms.

Cratefall merged at a projected 7.44 with every category at 7 or more,
the first brief that clears the bar on paper.

## ZR8 done

Brasscap merged last at a projected 6.72, so all nine briefs exist.
Every room's brief reaches for the same three things the board showed:
fair fights, a quiet HUD and other people with a light chat. The room
copies come from `board/room_copy.py`, which strips the Source parts,
the drafts' differences and the JSON and refuses any other room's
name. Its first run caught a numbered "Where the drafts differed"
heading in Cratefall's brief that it had missed. The board's zone
panels now show each brief.

## ZR9 held, tmp trimmed

Jake chose Hold for ZR9: he reads the briefs before any room gets
them. tmp/zone-review went from 14 GB to 6.8 GB by deleting the 25
reviewer source copies (git archive of pinned SHAs, rebuildable);
every capture and log the reviews cite is kept.

## Nalati first

Jake asked for the Nalati prompt, so Nalati goes first of the eight
(Cratefall has 270 game commits since its review and is being built
already). `board/review_copy.py` makes the standalone review: header
and evidence key naming only the room, a room-only launch, D35 spelled
out. Both files sit uncommitted in the MacBook checkout of the room.

Jake found the room brief "ridiculously huge" and asked for at most
400 words for a Fable 5.2 builder. The room now gets the short cut
(`briefs/nalati-r1/ROOM.md`): problems, the five borrows with only the
numbers that set a bar, and what done means. The per-item Checks, score
tables and flavour stay in `BRIEF.md` as the record; ZR11 scores the
room on the rubric either way.

## Short briefs in the rooms

A subagent cut the other seven briefs to Nalati's shape (396 to 410 by
wc), merging or dropping some fix-first items to fit. Signal Dunes has
no ending card yet, so its done line says the last main-quest step.
`review_copy.py` now handles every review's header shape. All eight
rooms hold `docs/REVIEW-R1.md` and `docs/BORROW-R1.md`, uncommitted.
Cratefall is being re-reviewed at `5b8326f` first.

## Cratefall round 2

Jake asked for a rescore of the showcase clean room at its latest
commit, by the same process. Both lanes scored `5b8326f` blind (Opus
6.82, Codex 7.59), and the merge settled on 7.14 against R1's 7.07.
UI (+0.60) and MMO (+0.33) rose; graphics fell 0.50 on plain interiors,
walls in the camera and photo faces on low-poly bodies. The merger
reproduced the gauntlet door snag at the court II to III pier.

The board shows Cratefall R2 as its own row beside R1 (14 rows); the
catalogue still counts Cratefall once, from R1.

Cratefall's round-2 short brief (408 words) targets graphics, polish and
animation from the R2 review; it and a scrubbed review sit in the room
as docs/BORROW-R2.md and docs/REVIEW-R2.md, uncommitted. All nine rooms
now hold a short brief.

## Pushed to the rooms

Jake: "ok all borrow and review must be committed and pushed", since
the mac mini only sees what is on origin. Each room got one commit of
its two files by pathspec, pushed to main: Pine Hollow 8bf41dd,
Mossgate 874c8b5, Driftwood 95453a3, Sky Reach d50f8a3, Signal Dunes
4963f2d, Nine Dragon e086975, Nalati 4f917d9, Brasscap 662149c,
Cratefall (R2) ca38f48. Cratefall had moved 71 commits past 5b8326f by
then; the R2 review stays as is.

Exit: ticked ZR9 and ZR12, and added ZR13 for the 8.3 GB of review
scratch, kept with a .keep until the re-reviews are done because the
reviews cite it. What's left is Jake's Fable runs and ZR11 after each.

## Brasscap round 2

Jake said Brasscap and the showcase room finished their remasters, so
both get a fresh triple. Brasscap's media had been re-shot on the
remastered look, so its review went straight on at `55cc218`: Opus
6.52, Codex 7.17, merged 6.82 with no disagreement of 3 or more (R1
was 6.17). The camera inside tents and porches, fence snags and an
11-to-13-button phone layout are what hold it back; the Longrope and
the Silver Queen on the train are what lift it. The lock file had
moved past the room's installed node_modules, so every lane ran
`npm ci` in its scratch copy instead of linking.

Cratefall's media was 50 to 100 game commits stale, so a media lane
is re-shooting it before its R3 review. The briefs wait on both: Jake
wants them, and a full redo of the other seven rooms' R1 briefs, to
borrow from a catalogue rebuilt from each room's latest review.

The old board link belongs to another account and can't be updated
from here, so the board is republished as a new artifact.

## Cratefall round 3

Cratefall's media was re-shot on `f565b75` first (room `17710a1`), and
on Jake's word the two reviews started alongside it. Opus 6.75, Codex
7.40, merged 7.02, a shade under R2's 7.14: 15 criteria down a point
(combat animation two), 7 up. The remaster made ranged weapons first
person, and the first-person bow is crude; gear is weapons only; the
first band punishes standing still but not fighting. The merger played
it out: a careless bot took no deaths to level 3 but died five times
to the Titan at level 18, so "too easy after" was wrong at the top. It
found one CSS rule that pins every quest-log bar near empty
(`src/ui/panels.css:188`) and dropped Opus's wrong-waypoint finding.
Codex had seen part of an old playtest before scoring; the merger
weighed that.

## ZR14: the catalogue from the newest rounds

The rollup now counts one review per zone, its newest round, so the
briefs borrow from the remastered Brasscap and Cratefall rather than
from what they were. Composition (G4) and no slop (P2) no longer have
a room at 7, because the 7 was Cratefall R1's: both get an outside bar
written from Jake's own words. Density (W9), fair fights (M7) and a
quiet HUD (U3) moved up a step. The category notes were rewritten to
the new numbers.

## Round-2 and round-3 reviews in the rooms; first brief drafts

Brasscap's round-2 review and Cratefall's round-3 review went into
their rooms as `docs/REVIEW-R2.md` and `docs/REVIEW-R3.md`, made by
`review_copy.py`, which now takes a round. The blind brief drafts that
are finished (Brasscap R2, Cratefall R3, Nalati, Signal Dunes, and
Sky Reach's Codex draft) are committed as they land; the merges follow.

## ZR15, ZR16: nine fresh briefs

All nine rooms got a brief written against the rebuilt catalogue: an
Opus and a Codex draft each, blind, then a merge cut to 400 words.
The writers took five to seven minutes each, far faster than the
reviews, because they read rather than play. The briefs converge:
nearly every room borrows Cratefall R3's two-attacker cap and other
adventurers with a chat icon, and the outside bar for a camera that
stays out of walls and a quiet HUD. That is the engine-candidate
list showing through. Projected lifts run from +0.2 (Cratefall) to
+0.8 (Sky Reach, Driftwood, Mossgate).

## ZR13: scratch emptied

On Jake's word the whole review scratch went, 11 GB with the
reviewers' own shots; the fast-media scratch (1.3 GB) went too.

## Pine Hollow round 2 started

Pine Hollow's V2 build session closed at `035c546`, 474 commits past
the R1 brief. I checked it before anything else: typecheck clean, the
build passes, 349 of 349 tests, the title and a new game boot. Its
media is from `8f0c51c`, before V2, and the kit's check fails on four
V2 shots never taken and on V2's own review folders, so a media lane
re-shoots the library while the two blind reviewers start beside it,
as Cratefall R3 did. The reviewers are told the library is stale and
to cite their own frames, and kept off the room's own interim
reviews (R2i to R4i) and the V2 plan, which carry scores.

The Pine Hollow re-shoot landed in the room (139 stills, 17 clips, 4
trailers, 42 min of shooting on 3 browsers), and both blind drafts are
in: Opus 6.18, Codex 6.98. Brasscap needs nothing: Jake named it only
as the precedent. Mossgate is ready too, so it goes the same way.

## Pine Hollow round 2: 6.42

Merged at 6.42, up from R1's 5.40, the biggest jump of any room so
far. The merger settled its four wide gaps from the captures and the
fresh library without playing. What holds it back is no longer
content: crowded fights where legends wander into each other,
traversal snags at banks and abutments, and close-up finish (flat
gun sights, a box for a wagon, cloned faces). The board labels now
say R1 and R2 for Pine Hollow and Mossgate, and a Wildshard zone
keeps its plain name. Jake's next ask: the R2 briefs, then the five
other rooms' R1 briefs redone to borrow from the four rebuilt rooms,
once Mossgate's review is in.

## Mossgate re-shot; fast media in practice

Mossgate's library is one build now (`f985a3c`), 36 min on the pool
with nothing failed. Its first run froze every page a few frames in:
the browser's 30 fps cap delays a frame with setTimeout, and the
room's adapter had moved setTimeout onto the game clock, so each
waited on the other. The gotcha is in the kit README now. Jake asked
whether fast media works: the pool does (one command, no stalls,
crashes retried), but 36-42 min is not the 15-min target while fast
pump is off in every room. Codex scored Mossgate R2 7.27; the Opus
draft is still playing.

Mossgate's Opus draft came in at 6.95 against Codex's 7.27, the
closest pair yet. Opus fell into the level 18-20 Long Stair from the
well-house at level 1, twice, and needed a debug HP floor to beat
Old Hush; the merger is told to check the first.

## Mossgate round 2: 7.07, top of the board

Merged at 7.07 (R1 5.76) with no criterion 3 apart, so the first R2
with nothing to settle. The merger played the stair hole: a fresh
level-1 hero drops into the level 18-20 Long Stair by keys alone, but
can walk back out, so it is a trap and not a soft lock. Mossgate now
edges Cratefall R3 (7.02) for first and is the first room at 7 on no
slop (P2). The catalogue counts the four rebuilt rooms' newest rounds;
the pairs script still read Pine Hollow's R1 and crashed once the R2
existed, so it now takes each side's newest round. The regenerated
markdown has to go through md-wrap, or the diff looks like the
catalogue lost half its text.

## Paused mid-briefs

Jake had to close the laptop, so the brief lanes were stopped. Ten
blind drafts were complete and are committed: both for Pine Hollow
R2, Mossgate R2, Nalati and Signal Dunes, and the Codex drafts for
Sky Reach and Nine Dragon. The two mergers and four writers were
killed before they wrote anything, so no half-file is left. ZR18 and
ZR19 say where to pick up. The board is back on this account's copy
(AVcxt...), since the newer one belongs to the other account.

## ZR18, ZR19: seven briefs in their rooms

Picked up after the pause: the four missing drafts, then a merge per
room. Pine Hollow R2 projects 6.42 to 6.92 and Mossgate R2 7.07 to
7.44, every category over 7 on paper. The five redone R1 briefs land
between 6.5 and 6.7. Every room borrows the same two things first:
Cratefall R3's two-attacker cap and other adventurers with a chat
badge, and Mossgate is now a source for minimaps, mounts and chat.
The board's brief panel was hardwired to round 1, and its
briefs.json had never taken the R2/R3 briefs or the ZR16 redo, so
board/briefs_json.py now builds it from every merged brief. Jake made
ZR17 optional, so it is dropped as a rule.

## Fast pump on in nine rooms, and two round reports

FM13 ran one room at a time: two plain shoots and a fast one, diffed.
Fast staging cut each take's staging from 5–8 s to 1–3 s and halved
clip times. The surprise was that plain staging is the noisy one now:
under the 30 fps cap, CSS fades and timers run on wall time, so the
library, shot before the cap, often agrees with fast over plain. Nine
shots opted out, mostly fights that wobble at any pace. Driftwood had
Mossgate's frame-timer deadlock too, and nothing shot until its
adapter learned the exception.

Jake asked how Pine Hollow and Mossgate actually used their round-1
briefs; two Opus audits against the R2 reviews became two pages. Both
beat their projections mostly on work the brief never asked for (a
loading screen, a horse, Mossgate's ink-and-wash look), and both
skipped the brief's top fix, the two-attacker cap, which is still a
top gap in each. Pine Hollow: https://claude.ai/artifact/24aWF5FyeWHqVz1kWkdQ1t,
Mossgate: https://claude.ai/artifact/PesAmDgSeiDKGtftYiuozJ.
