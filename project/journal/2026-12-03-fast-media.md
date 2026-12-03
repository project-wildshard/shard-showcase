# Fast media plan (A35)

Cratefall's re-shoot was crawling and Jake asked for it fast, for all
nine rooms. Measured first: the kit's shooter is ~4 s a take on
Nalati, so a whole library is ~35 min of machine time done serially.
The 1.5-2 h a lane takes is mostly the agent opening every take, the
shooter stalling every ~40 shots, and clips and trailers done by hand
one after another. Each take also reloads the game, and the server
sends every asset with no-store.

So the plan is a worker pool, caching, await instead of poll, an
opt-in stage-once-three-views, clips and trailers in the pool, and a
QA script with contact sheets so the agent reads ~10 sheets, not ~500
takes. Jake took all four recommendations, including moving Cratefall
onto the shared kit.

## FM6: the checks

`kit/qa.mjs` decodes every take small with ffmpeg (16 at once) and
flags black, flat, loading and title-card frames, a take that is
another shot's, takes that changed a lot or not at all in a re-shot
section, and clips that go black, freeze or carry the wrong poster.
Every planted fault was caught on Nalati and Sky Reach, with no hard
false flag on either clean library. It runs in about 7 s and draws
one contact sheet per section, so the agent reads sheets, not takes.

## FM9: Cratefall on the kit

Cratefall's pre-kit tooling is gone; it has an adapter and the same
shot lists in the kit's format, and its trailer runs on the kit too.
Static takes match the old ones; live fights and the intro don't even
repeat with the old tool, so take-match checks must use static shots.

## FM1-FM3, FM5: the pool

A whole Nalati library in 5.5 minutes from one command, where the old
kit took an hour for the stills alone. Half of that hour was a stall
nobody had named: agent-browser closes a browser after five minutes
without a CLI call, and the shooter only speaks CDP, so every few
dozen shots the browser died and the shooter polled a dead page for
five minutes. A ping a minute fixed it. Eight workers is the default:
twelve is a little faster but saturates the Mac and the takes drift.
Caching barely mattered; staging at 60 Hz is the floor, and stepping
frames off the animation clock (FM10) is the next big cut.

## FM8: the kit in all nine rooms

Every room now shoots with the pool, the idle ping, the bench and the
checks. The copy turned up stale takes that `qa.mjs` flags in four
rooms, which the next re-shoot fixes. Then Jake's load rule arrived
(one browser per agent, no parallel pools): the pool stays in the
kit, but runs at one worker on this MacBook unless he says otherwise.

## The pool goes to three

Jake picked three browsers as the default after his load rule: a
library in roughly ten minutes instead of five, at a third of the
load. The FM4 lane, which holds the kit files, makes the change.

## FM4, FM10: the staging options

Stepping frames back to back (FM10) is the real win: a take drops
from about seven seconds to about one and a half, and Nalati's takes
still match. Staging once for three views (FM4) is faster still but
breaks on anything that moves or eases its camera, so it stays off
until a room writes its own reframe hook. Both are opt-in; no room
has turned either on. The lane also found that Nalati's camera sets
its aspect to 1, so its landscape and desktop shots are stretched,
in the library too. And the kit's browser launcher strips
`AGENT_BROWSER_INIT_SCRIPTS`, so takes now run at 30 fps; the fixed
clock keeps the frames the same, only slower.

## Exit

Plans and asks set true for the night; the leftovers (Nalati's
stretched views, the 60 fps opt-in, the flagged takes) are rows
FM11-FM13, and the reviewer-gap rule is ZR17, waiting on Jake.
