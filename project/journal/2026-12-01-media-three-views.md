# Three views for every clean-room still

> Written by: Claude

A30. Jake looked at the rooms' media and saw goldens and portrait
shots, nothing else. A count by JPEG size bore him out: of about
1,300 stills across the nine rooms, only the HUD section has any
landscape or desktop takes, and not on every shot. The kit shoots
portrait unless a shot asks for more, and almost none did. What he
called the desktop goldens are landscape phone frames with the HUD
off.

The MV plan changes the kit first, so a still is shot in all three
layouts by default, the checker fails on a missing take, and the
README shows the three side by side. Then one lane per room re-shoots
the still sections. The showcase site gets a three-up tile. Clips and
trailers stay as they are. Brasscap waits for CM9, which is still
shooting it with the old kit.

The real work is the looking. A lens framed for a tall phone often
shows the map's edge on a wide screen, so the kit grows per-view lens
overrides.

The file was first named `opus-2026-12-01-…md`, by the write-plan
skill's pattern. The Plans panel lists only `*-PLAN.md` files, so Jake
could not see it there. Renamed to the saga's `<date>-opus-…-PLAN.md`.

Later the same day the CM plan closed. t24 handed it over once
Brasscap's library landed. The site's pin bump moved Brasscap onto
6bb9a5f, its two stand-in frames came out of showcase.wildshard.io
(CM12), and the plan went to project/archive/ with its links fixed.

MV1, the kit side. A still with no `views` is now shot as p, l and d
(`-p`, `-l`, `-d`), and fewer views need `single: '<reason>'` plus the
same reason under "Single-view shots" in the room's media README.
shoot.mjs refuses a still that limits its views without saying why,
and takes `--view` so a lane can shoot a section one view at a time
under the 40-shot stall. The runner grew `M.v` and `M.lens`: any lens
object may carry p/l/d overrides, and a shot may carry its own `lens`,
so a bad desktop take is fixed in shots.js, not passed.

The floors had to change unit. HUD was "40 stills" split by view, but
the rooms have only 18 to 26 HUD shots, so counting files would have
been meaningless with three takes each. A still floor now counts
shots, and each view's floor counts takes. HUD went to 15 shots (45
takes). Pine Hollow's features land one short (19 of 20), which its
lane has to settle.

The checker found its own gap through the fixture. A shot naming
`views: ['p']` with all three files still on disk passed, though the
next shoot would refuse it. It now fails that too. Running it on
Mossgate from a scratch copy under this repo's tmp/ tripped the
foreign-name scan on the scratch path itself (it contains this repo's
name), so room runs go from `$TMPDIR`.

GitHub's renderer turns `height="180"` into `height:auto;
max-height:180px`. The aspect holds, so all three takes come out 180
px high: a 770 px row in an 804 px README column.

MV1 is marked done in the plan (`063d178`). Next come the room rows,
two at a time. Each lane starts from lane-brief.md's "Three-view
re-shoot".

MV3, Sky Reach, in about an hour. The room was idle and level with
GitHub, and its floors were the old template byte for byte, so the kit
copy was the whole move. The shoot itself was quick (four seconds a
take). The looking took the time, and twelve shots needed a new lens.
On a wide screen a near roof, a bush or a standing stone takes half
the frame. The flying elites drift out of it unless the camera pulls
back. No still needed `single`.

One trap is worth passing on. A shoot started by hand while a chained
run was still going used the same agent-browser session. The two
fought over the page, and one HUD landscape take came out with no HUD,
aimed at the rocks. Every take shot in that window was re-shot. Run
one shoot.mjs per session at a time, and wait for a backgrounded run
to end before starting another.

MV2, Nalati, in about an hour, at four to five seconds a take. Two
framing traps came up again and again. A fixed lens takes one field
of view for every shape, so a lens framed for a wide screen is a
narrow slice on a tall phone; every golden frame now opens wider in
portrait. The adapter's default goes the other way, 62 degrees in
portrait but 46 in landscape and desktop, which cut the rider off at
the bottom of seven over-the-shoulder zone shots. Foes that walk
between staging and the shutter drift out of a narrow portrait
frame, so four combat shots turn their portrait camera toward them.
Contact sheets (one row per shot, three takes at one height) made it
quick to look at all 384 takes. No still needed `single`.

MV11, the site (showcase.wildshard.io `4a609d7`). The rooms' new
README line already parsed into three stills per shot; the site
only showed the first. It now groups them by shot and shows a row
of three at one height, or the take a phone is held for. A room
not yet re-shot falls through to the old tile, so the pin bump can
bring rooms in one by one. The catch is length: one row per shot
makes the zone section several times taller on a desktop.

MV4, Signal Dunes, in a bit over an hour. The kit copy was the whole
move again, and the adapter already pinned a mood in place of an
hour. The looking found one fault over and over: the landscape and
desktop HUDs put the health bar across the bottom middle, right where
a follow camera puts the hero, so a vista that reads fine on a tall
phone hides the hero on a wide screen. Pitching the wide takes down,
or stepping the camera in, fixed most of the 22 shots. A shot's
setup can also read `M.v`: the Red Gate stands the hero further back
in the wide views. No still needed `single`.

MV5, Pine Hollow, in about 1.2 hours. Less to fix than the other
rooms: the adapter already opened fixed lenses to 72 degrees in
portrait, and the game's own camera rig picks its field of view per
layout, so most takes framed themselves. The plan's warning about
boughs was half right. A long lens on the Hunters' Blind hit a trunk;
walking round the blind to another side did what the long view was
meant to. The bigger fault was older: four foes stood straight
behind the hunter in every view, and the takes matched the old
portraits pixel for pixel, so the CM lane had shipped them hidden. A
small turn of the held camera fixed each. Shooting landscape-only
probe shots (temporary ids, deleted after) was a quick way to try
four approaches at once. Swimming, dropped in CM, came back as the
20th feature once the boom rose and looked away from the sun.

MV7, Driftwood, in about 1.3 hours. The plan's warning held: the
undersea and Dry Deep stills were the worst wide takes. Their boom
lenses sat low behind the hero, so in a wide frame a crystal, a kelp
stem or a rock filled a third of it. Raising the boom and looking down
fixed them. That needed the staging helpers to resolve per-view
options, so a shot's `lens` can move the boom, not only the camera.
A surprise: the underwater harpoon's shark, spawned at the old depth,
now sank through the sea floor into the Dry Deep, so every take showed
empty water. It spawns higher now. No still needed `single`.

MV6, Nine Dragon, in about 1.1 hours, at six seconds a take. The
stepped timers needed nothing: the adapter's `setTimeout` patch
already ran them on the frame clock. Fewer wide faults than the
desert or the sea, because the game's rig widens its own view in
portrait and the HUD's health bar sits below the hero here. What
broke the wide takes was the city's clutter: an awning, a stall
wall, a heap behind the Courier pulling the boom onto his back. Eight
shots got a lens. The old landscape-only dragon shot became a second
dragon shot in all three views. The MV3 trap bit again, by my own
hand: a one-shot retake started while the HUD run was going closed
the shared browser, and a later portrait run came back with a black
scene and a tiled panel. Re-shooting the whole set fixed both. Look
at every portrait too, not only the wide takes.

MV10, Brasscap, in about 1.1 hours, at three seconds a take. The
odd one out: CM9 framed its goldens in portrait, so the portraits are
kept as they were and only the wide takes needed thought. Most of
them did not: a fixed fov of 55 on a wide screen is close to what
the game's own rig gives. The faults were near rock and props in the
wide frames (a spire beside the Needles lens, a cave mouth showing
sky in the mines) and the trailing horse, which wanders into a wide
take that never saw it in portrait. Contact sheets of the three takes
side by side made the 136 shots quick to judge, and throwaway ids
shot in landscape only settled each fix in a minute.

MV8, Mossgate, in about 1.2 hours, at five seconds a take. The
special work was easy: desktop riding and gliding just work with keys,
so no shot needed `single`. The adapter's camera ignored `fov` on the
boom; wrapping the engine's `setFov` gave the rig a base fov while
the engine keeps its portrait widening. Like Brasscap, CM8 framed the
goldens in portrait, so they needed nothing. The faults were the
usual: the wide HUD's health bar on the hero (look up less), a near
root, banners and a rock wall. The Sleeper King had been a rock wall
since CM8; moving him into his own hall fixed every view and lifted
his Weak. One trap: the Walking Hill reads the clock, so it stood
somewhere else in each take, and the old portrait lens lost it.

Jake then said lanes work on the MacBook only, never the mini: the
fast-forward step is gone from the plan. Cratefall is shot from round
one on his word, while a round-two rework sits open on the mini.

MV9, Cratefall, took three shoots to land one. Round one was shot in
full from 7b216f4, but round two's remaster landed on origin before
the push, so those stills would have shipped stale. A second pass
from round two (511d70c) got zone and golden done, and then the mini
re-shot the whole one-view library on newer builds every few minutes,
so every rebase was a fresh pile of modify/delete clashes. Jake cut
it: push the landscape and desktop takes there are, call it done. So
Cratefall has zone and golden in three views and the rest as round
two shot it, and the room's checker says so instead of pretending:
`asShot` sections need one file per shot, with the reason in
floors.json. Two snags on the way: the kit's checker could not hold
the 13 elite tell sheets (any size, not shots), and the art
register's packager read the one-view stills by path, so it now reads
them from history. Fetches of that room pull big packs and took eight
minutes; a short timeout killed one and looked like a failed pull.

Wrapped up. Two pin-bump runs on showcase.wildshard.io moved every
room to its three-view commit (ba9101c for seven rooms, then
1fc554d for Cratefall), each a clean headless boot. The plan went to
project/archive/ with its links rewritten, the saga master and the
lane brief point there, and A30 is closed. What is left is not this
plan's: Cratefall's library is ~131 MB against a 120 MB cap (clips
and trailers are 85 MB of it), two weak wide takes are named in its
README, and the mini's Codex session will meet the deleted one-view
zone and golden files on its next rebase.

On the way out, the leftovers got queues instead of living in chat:
Cratefall's re-take of the landscape title frame (shot before the
layout fix), its two weak wide takes, its one-view sections and its
size are row PB5 of the Polish Brasswick plan; the A31 linter's two
unreached repos and two consumer gaps are repo-kit F11 and F12.
