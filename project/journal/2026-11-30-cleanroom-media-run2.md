# Clean-room media, run 2: two lanes at a time

> Written by: Claude

Jake picked the media plan back up and gave the go for CM3–CM7, with
two Opus lanes running side by side. The odd part was where to work.
The rooms live on mini-ts, and this session is on the MacBook, whose
`~/projects/game-demos` held none of them. Jake chose clones from
GitHub on the MacBook. Each lane pushes to `origin/main`, and I
fast-forward the mini's checkout afterwards. The mini's
own dirty files (Driftwood's untracked `items2.png`, Signal Dunes'
`ZONE-DESCRIPTION.md` edit) stay untouched.

Signal Dunes was 9 commits ahead of `origin`, so its lane would have
shot old code. Jake pushed it mid-question, so it's back in the queue,
last. GitHub's head is `aa92536`, the commit the review surveyed.

Each lane gets the same written brief: read order, the standalone
rule, the commit shape copied from Nalati's media commits ("Media: …"
plus the Assisted-by line), a port block (273x0) and an agent-browser
session of its own. Sky Reach and Pine Hollow go first. Nine Dragon,
Driftwood and then Signal Dunes take the free lane as each finishes.
CM8 and CM9 still wait for Mossgate's and Brasscap's Fable sessions.

The dcg hook blocked a python heredoc edit and any git command built
from a loop variable, so the plan edits went through Edit and the
clones through literal commands.

## Sky Reach landed

CM3 finished in about 75 minutes: 210 stills, 21 clips and 4 trailers,
no source hooks. The game already had `?nogov` and `?fresh`, which the
review had listed as missing. I re-ran its checker and the foreign-name
grep here before trusting the report, then fast-forwarded the mini.
Nine Dragon took the free lane. Its brief now carries Sky Reach's
lessons and points at the finished library as a second example.

## Pine Hollow landed

CM5 took about 85 minutes. Like Sky Reach, it needed no source hooks.
The review had listed four missing hooks (ready, camera, rain,
quality), and `__ph` turned out to carry enough to patch all four
from the page. It is the first room with real "Below the floor"
lines: no night and no melee, both true to the game. Its lane hit a
context reset mid-run and lost the reason for each dropped zone shot,
so the brief now says to keep a dropped-shots file. Driftwood took
the free lane; Signal Dunes is the last one queued.

## Driftwood landed, Mossgate added

Driftwood was the room the review sized at a day and a half, for its
undersea half. It took about 70 minutes, faster than Pine Hollow. The
fixed-step sim turned out to be the easy part: snap the accumulator
from the page and every frame is one step. Again no source hooks;
`__dw` already had a storm-front starter. Signal Dunes took the free
lane.

Jake then said Mossgate is ready for media. Its mini checkout is
clean and level at `cd66428`, and no agent is working in it. The
"mosscap" Herdr tab is a bash pane in Signal Dunes, not in Mossgate.
It's cloned here and queued for Nine Dragon's lane. Only Brasscap is
left on hold.

## Nine Dragon landed, Mossgate shooting

Nine Dragon passed its checker, and when I re-ran it here it passed
again. It's the fourth room in a row with no source hooks: the kit's
stepped clock carried its wall-clock streaming and boss-end timers.
Every review verdict assumed hooks would be needed. Across four rooms
none were, because each game's debug handle exposes enough to drive
the shot from the page. Its lane hit the 80 MB guide and dropped a
weak clip, not a strong one, to stay under.

Mossgate took the free lane at `cd66428`. Its brief tells it to
re-read what is wired now; the review was written before combat and
the windows landed.

## Mossgate landed

Mossgate finished in about 70 minutes, before Signal Dunes, which had
started earlier. The review had called it "after wiring". By
`cd66428` everything was wired, and like the other four it needed no
source hooks. Its lane amended an unpushed commit after chaining two
commits with `;` instead of `&&`; nothing pushed was rewritten. Only
Signal Dunes is still running. Brasscap is the one room without a
go, so the second lane sits idle.

## Signal Dunes landed; the run is done

Signal Dunes was the last lane, at about 90 minutes. It used moods for
hours and needed no source hooks. Its lane did patch the adapter so
holding the camera also ends a boss cutscene, which otherwise hides
the HUD. It is the one room whose mini checkout I left behind: the
deal with Jake was to fast-forward only a clean checkout, and his
`ZONE-DESCRIPTION.md` edit is still there. A pull would be safe, but
it is his to run.

The run's total: six rooms in about seven and a half hours of
wall-clock time on two lanes. Each took 70–90 minutes, against the
review's estimate of a day. None of the six needed a source hook. The
review read missing hooks off the code, but each game's debug handle
already had enough to drive the shot from the page. Seven rooms are
indexed. Brasscap is the only one left, and it waits for Jake.

The lane brief that grew through the run (read order, standalone
rule, one block of lessons per lane) was a scratchpad file. Its
lessons are folded into the plan's per-room notes, so nothing is lost
when the scratchpad goes.

Correction: only Sky Reach's and Pine Hollow's lessons had made it
into the plan. The whole brief now lives at
`support/media/lane-brief.md`, with its paths moved to
`docs/plans-jake/`, and CM9 points at it. While I was finishing, the
plans moved to `docs/plans-jake/` (`02a42f1`). My rebased CM8 commit
followed the rename, but my next edits went to the old paths and had
to be redone.
