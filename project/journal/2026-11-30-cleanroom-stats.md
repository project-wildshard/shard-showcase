# Clean-room stats

> Written by: Claude

Jake asked for stats on each clean room: lines of code, files,
commits, Fable and Opus. `cleanroom-stats.py` reads each room's git
checkout (read-only) and reuses `fable-usage.py`'s transcript tally
for the spend. Its snapshot is in `cleanroom-stats.md`.

At 17:50 UTC: 304k lines of code over nine rooms, 1,062 commits,
$2,229 Fable and $1,170 Opus at list price.
- **Showcase:** the biggest and costliest per line, at $15.6 per 1k
  lines. It was the first run, and the brief was still being learned.
- **The zones:** cost $3.5 to $6.5 per 1k lines.

Gotchas I hit:
- cloc's first pass counted untracked tool output, which tripled
  Nalati to 127k. It now counts only git-tracked code files.
- `fable-usage.py` ran `main()` on import. It is now behind a
  `__main__` guard.
