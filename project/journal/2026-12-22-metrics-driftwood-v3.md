# Metrics after Driftwood V3

> Written by: Claude

Jake asked for the clean-room metrics and for Driftwood V3 on the
showcase site. V3 is the first room built on Opus 5.6, and the stats
script had no price for it, so it would have stopped. The official page
has it at the same price as 5.5. gpt-6-sol was worse: the Codex script
counts an unpriced model as $0 without a word, so V3's hero sheets would
have been free.

The Codex script also took minutes in one grep over 9 GB of transcripts.
It uses ripgrep now, which gave the same counts in two seconds.

One hole: Nine Dragon has 1,284 commits from 12-18 to 12-20 with no
transcripts on the MacBook. The commit count gave it away, not the
dollars. The totals are too low until the machine that ran them saves.

The push took an hour: at a load of 70 to 80 the gate's stopwatch tests
failed one after another. The other session's `lsof` fix let it through.
Then Jake asked for two Driftwood fixes (A69). The mouse camera shipped
first, since it was ready; the iPhone refresh is still being worked on.
