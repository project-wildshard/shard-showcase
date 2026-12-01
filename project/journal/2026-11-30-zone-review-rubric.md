# A rubric before twelve zone reviews

> Written by: Claude

A28. Jake wanted a full review of the four Wildshard zones and the
eight clean rooms, then stopped it before it started: the rubric comes
first. He named the lenses as he went (the Kitchen Sink's goal, a fun
zone, the expected standards), then asked what his own plans already
say a good zone, a good MMO, a good HUD and "polished & finished" are.

A background agent searched meta, singleplayer and this repo and found
the four plans he named: GW2-ZONES and WORLDCLAW-SHARD in
singleplayer, and PS5-feel and prototype-to-MMO here. It also found
about fifteen others, from the HUD grill to FINISH-LINE. I
spot-checked six of its quotes against the files before using any.
They go in `support/zone-review/WHAT-GOOD-LOOKS-LIKE.md`, with the
seven places his plans contradict each other.

The rubric has four lenses, one per question, and 46 criteria. Each
scores 0–4 with evidence, and "?" when it isn't measured. A two-lane
calibration on Cratefall is the plan's own test: if two lanes can't
agree within a point, the rubric isn't ready. The draft lets the
newest decision win each contradiction, and asks Jake to confirm.

Later the same night, Jake ruled on everything the draft had left
open. The biggest change is the bar. It is no longer AAA PS5 realism:
the top score is a style nailed the way Wind Waker or Mario Odyssey
nail theirs, and the scale is built around AA or indie polish with
no junk, no placeholder and nothing broken. He also added one
requirement no plan had before: on desktop, right-click aim is a
toggle, not a hold.

On Jake's ask the rubric moved out of the plan into its own file,
`support/zone-review/RUBRIC.md`, so there is one copy to read and the
plan points at it.

Jake then asked for scores out of 10 instead of 0-4. The six bands
keep the same meanings, with "decent" added in the middle so a 5 or 6
means finished but plain. Calibration now fails at a gap of 3 or more.

Jake then set the categories himself: six roll-ups (graphics; zone,
content and world; a good and fun MMO; animation and detail; UI and
HUD; polish with no slop), with each item from his list as its own
criterion. The four lenses folded into them, and the rubric grew from
47 criteria to 56. Audio, which he listed without a roll-up, sits
under the MMO category.

Then a grill (28 questions, four at a time once Jake asked for that)
turned the review into the first half of a roll-out. Every zone is
scored; the clean rooms borrow from each other until each reaches 7 in
every category, through briefs that Jake hands his own Fable sessions.
He went against my recommendation four times: full re-reviews rather
than touched rows, words-only briefs that Fable may still look past,
weakest rooms first, and a paragraph per score rather than a line. All
four cost more and buy depth. D41 holds it; ZR7-ZR12 are the new rows.

Jake then made every review and every brief a triple: an Opus 5.5 and
a Codex 6.2 sol draft, each blind in a fresh context, merged by a third
Opus. Two models disagreeing is now the calibration, so the Cratefall
step became a pilot of the triple. Where the drafts differ by 3 or more,
the merger checks the evidence itself instead of averaging. D42.

Jake approved the plan and said go on all twelve reviews. Cratefall's
HUD study sharpened the HUD anchors before the freeze (an action budget,
context-driven HUDs, a clear middle). The reviewers and mergers share
two briefs, so the two blind drafts differ by model, not by
instructions. They run in waves of four zones, so at most eight
headless browsers share the machine.

Reviews are under way. One Opus reviewer found that two rooms on this
Mac (Nalati, Cratefall) have no node_modules, and a plain pnpm install
in a scratch copy under tmp/ walks up into this repo's workspace. No
harm was done, and the brief now says --ignore-workspace. The merger
JSON also carries every strength and weakness, so the board can show
them from that block alone.

The --ignore-workspace line itself missed the first commit (the brief had
been reflowed) and landed in the next.
