# The nine rooms' usage, both machines

> Written by: Claude

Jake asked for the usage of all nine clean rooms from the MacBook and
the Mac mini (A72), and said yes to reading the mini over SSH. It had
not been read since 12-17, so three days of Nine Dragon were known to be
missing. What was missing turned out to be most of the money: Nine
Dragon's V2 has since used about $12,300 of Opus there.

The nine rooms are at $35,966 of list price: $6,586 Fable, $21,545 Opus
and $7,834 Codex. Nine Dragon is $15,474 of it, Brasscap $5,549.

Two things the scripts got wrong, now fixed:

- A second Nine Dragon folder (`nine-dragon-v2-plan`) wasn't counted.
- A Codex job run from a scratch folder went to the first room, by
  alphabet, whose transcripts named the folder. As sessions quote each
  other's work more, Brasscap was taking Driftwood's jobs. It now goes to
  the room in the folder's path, or the one that names it most.

The mini's own checkout is behind and was left alone. The scripts ran
from a temp folder there and the three CSVs were copied back, so nothing
on it is dirty.
