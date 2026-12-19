# Eight polished trailers: a bar before the lanes

Jake wants eight new 30 s trailers, one per clean room but Nine Dragon,
and each one 10/10. His words for the old ones were "too sloppy": the
hero faces the wrong way, the clips are bad.

The kit already records clean frames on a fixed clock from a scripted
camera, so the tooling was never what went wrong. What was missing was
a bar that says what sloppy means, and someone other than the cutter
to judge against it. So this commit is the bar first: thirty lines,
B1-B30, six of them checked by a new `review.mjs`. Pointed at the old
cuts it went red at once: 3.5 Mbps video, a white flash frame into
Driftwood's card, Mossgate opening on a pale mist wash. The other
twenty-four lines are for a blind reviewer who reads shot strips.

`polish.mjs` is the hype cut's sound-design layer pulled out as a
tool: booms, risers, whooshes and a sting under the game's own score,
mastered to -14. Jake picked landscape only and about 10 Mbps, and the
new cuts sit beside the old ones until he has watched them.

Driftwood went first and shipped. It found the master overshooting true
peak by 0.4 dB in AAC, a white flash in its own title card, and lightning
that the review read as flash cuts. Its staging helpers are the real prize:
a lens placed by bearing from the hero's own facing, and the HUD the game
draws in the world switched off. Those went into the brief for the other
seven.

Sky Reach shipped second. Its lesson that matters most: every committed
version of a 40 MB cut stays in the room forever, so lanes commit the mp4
once. Pine Hollow took its slot.

The blind review earned its keep at once: Driftwood scored itself 30/30,
the blind reviewer gave it 6/10. The hero shot spun on the spot facing
away, a boss bobbed alone, a ghost idled through a fight. Exactly the
sloppiness Jake meant. The lane is fixing it, and the brief now lists
those fails for everyone.

Brasscap shipped third, and caught a bug of mine in review.mjs: --card was
read twice, the first read ate the flag, so the card was never exempt. Fixed
in the kit from its copy.

Cratefall shipped fourth and gave review.mjs a --cuts flag: scene detection
missed 7 of its 18 cuts, an arena in one palette reads as one long shot.
polish.mjs now masters at -2 dBTP, since AAC overshot -1.5 too.

The second blind review: Sky Reach 6/10, Brasscap 4/10. Same story every
time: the world shots hold, the hero and the fights are small, still and
locked-off, and the lane grades itself near-perfect. The blind review is
the only honest gate here. Brasscap went back to its lane; Sky Reach waits
for a slot, its fix list kept in support/trailers/blind/.

Jake set the pass mark at 8/10 from the blind reviewer: "10/10 is a bit
silly right." The reviewer still lists every fail; an 8 ships with its
leftovers noted.

Blind round two: Driftwood still 6 after a full fix round, Cratefall 6.5.
The reviewer fixed-then-found: each round turns up new nits. So the bar now
has score anchors (8 is a polished indie launch trailer, nits allowed) and
reviewers split glaring fails from nits. Only glaring fails hold a cut
under 8.

Nalati scored 7 on the new anchors: breadth and light earn the wow, three
fights look like stiff captures. Its lane is fixing just those three.
Brasscap came back from its fix round with two-shot push-ins and a real
Queen fight from the train; blind review next. The kit polish.mjs comment
named a room, which the rooms forbid in their files; reworded.

Pine Hollow shipped with hits landing on chosen frames (a cadence helper)
and a last limiter in polish.mjs, since a cut full of hits overshot true
peak again. Both went to the kit. Sky Reach got its fix round.

Brasscap round two: 6, up in every way that was asked for, down on four
clips nobody fixed because nobody had named them yet (bottles that never
break, an A-pose draw, a throw nobody throws, a boss made of white blocks).

Pine Hollow scored 7 with the same shape as Nalati: breadth earns it, the
spectacle act has four sloppy clips. Its lane is fixing them. Nalati came
back from its fix round; second blind review next.

Nalati held at 7 on its second review: the misses that remain are hits
that do not connect. New rule in the brief: two takes, then cut the shot.
A usage limit stopped all five agents mid-work; all resumed, nothing lost.

Mossgate opened at 7, the best first cut with Nalati and Pine Hollow. The
later lanes start higher because the brief carries what the early ones got
wrong.

Nalati passed: 8/10 on its third review, the first room through. What got
it there was making every blow touch, and cutting the one that never would.

Pine Hollow stayed at 7: old faults fixed, but the hero shot hid her face
and Greybark stood with his back to the fight. Round three.

Sky Reach's `levels.mjs` joins the kit: the master was flattening every
trailer's quiet-to-loud shape, and two rooms had already fought it.

Sky Reach passed at 8, and its reviewer caught what nothing else had:
every trailer we ever cut with the kit dropped one frame in six and
showed the next twice. ffmpeg reads a list of JPEGs at 25 fps unless told
otherwise. One option per line fixes it, and `review.mjs` now checks for
it. Nalati and Sky Reach are re-encoded; the running lanes have the fix.

Mossgate stayed at 7. The helper that holds a foe at striking range left
the Thorn Queen galloping on the spot, which no contact frame shows.

Pine Hollow is at 7 a third time, with four named fixes left. Each round
the reviewer finds new faults a level down, so the lists are shorter and
pickier. Driftwood gets the free slot first: it has the most left to do.

Signal Dunes, the last first cut, opened at 7. Its blows all land; what
failed is two holes in the sound, a shrugging hero shot and a Singer ride
nobody can read.

Brasscap went 4, 6, 7. The bottles break at last. The Silver Queen's
close-up is now the worst shot in the cut, at the climax.

Mossgate's lane found its own frames were 1680x945, enlarged to 1080p by
the cut. I measured all eight rooms: only Mossgate had it, and it has
re-shot everything.

Cratefall is at 7.5, one clip from passing: the Big Pallet counter, where
Rook's back is to us. The Titan fight finally reads as a fight.

Mossgate passed at 8 on its third review: three of eight through. What
is left there is polish, led by a Walking Hill that doesn't quite walk.

From Pine Hollow's round 4: `pops.py`, which finds one-frame model swaps,
and a kit fix for cuts that ended one frame short. Six shipped files have
that, on the still card, so they stay as they are.

Pine Hollow is at 7.5. Every old fault is fixed, but a cape flickers on
the zip line and a wolf runs on the spot. Round five touches only those.

Driftwood went from 6 to 7.5 in one round. One shot stands between it and
a pass: the hero in the vent, holding a glider that isn't there.

Brasscap passed: 4, 6, 7, 8. Half the rooms are through. Its Silver Queen
is dressed up for the camera beyond what the game shows, so Jake gets to
say whether that stays.

The kit's cut also put the title card up one frame early: its JPEGs had
another pixel format, and ffmpeg loses a frame at the change. Pine
Hollow's lane found it by comparing every encoded frame with its source.

Pine Hollow passed on its fifth review: 7, 7, 7, 7.5, 8. Five of eight
are through.

Cratefall passed: 6.5, 7.5, 8. Six of eight are through, with Signal Dunes
in review and Driftwood on its vent shot.

Signal Dunes stayed at 7. The sound is fixed, but the hero stands like a
mannequin while a Finback swims through his legs. Round three.

Driftwood passed: 6, 6, 7.5, 8. Its last frame was a starved keyframe,
smeared, and players hold on the last frame, so it was left off. Only
Signal Dunes is still short of 8.

Signal Dunes passed, so all eight are at a blind 8. It took 27 reviews.
The lanes over-scored themselves nearly every time; a stranger with a
list of fixed anchors did not. Next is Jake's own eye (PT9).

Jake approved all eight, and asked for four more things: the website,
the rooms' tooling, the old cuts gone, and a 60 s reel. The catch is
size: the site's host takes 25 MiB a file and these are about 40 MB, so
each room also keeps a web copy and a short silent loop.

The kit now makes a trailer in one command. `make.mjs` holds every step
after recording, which eight READMEs had each written out by hand with
their own typed list of cut times. `edit.mjs` works those times out from
the edit, and matched all eight lists. Recording now takes the edit's shots
only, landscape only, and nothing is published unless the review is green.
Re-encoding never gives the same bytes twice (x264's rate control is
threaded), so the approved masters stay as files, not as something to
rebuild.

Signal Dunes is the first room on it: 5 min 11 s from nothing to a green
review, and the remade trailer matches the approved one shot for shot. The
steps for the other seven rooms are at the end of `retire-brief.md`,
with what differs in each written down, so no lane finds it twice.

All eight rooms hold one trailer and one command that remakes it, and
showcase.wildshard.io plays them. Five approved masters bring their card
up one frame early, so a 26 s loop flashed it; those loops end a frame
sooner. Nine Dragon's pin stayed put, as its V2 is half built.
