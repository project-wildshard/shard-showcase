# Clean-room stats

> Written by: Claude. Snapshot taken 2026-11-30 17:50 UTC: the
> Showcase is finished, and the eight zone rooms are running or
> paused. To refresh it, run `python3 -I cleanroom-stats.py` (it's in
> this folder) on the Mac mini and paste the tables in.

Jake, 2026-11-30: *"lets start gathering some stats & data on each
cleanroom loc, files, commits, fable, opus etc"*.

## Build

| Clean room   |    Code |  Tests |  Files |  Shots | Commits |
|--------------|--------:|-------:|-------:|-------:|--------:|
| showcase     |  70,497 |      0 |    854 | 12,652 |     368 |
| nalati       |  46,508 |  5,210 |    127 |      0 |     226 |
| signal-dunes |  48,655 |      0 |    176 |    301 |     116 |
| sky-reach    |  47,606 |  9,830 |    178 |      0 |     147 |
| driftwood    |  32,580 |  6,141 |    147 |    315 |      86 |
| pine-hollow  |  23,613 |      0 |    174 |      0 |      66 |
| nine-dragon  |  24,803 |  1,999 |     97 |      0 |      46 |
| mossgate     |   9,999 |      0 |     59 |      4 |       6 |
| brasscap     |       0 |      0 |      2 |      0 |       1 |
| **total**    | 304,261 | 23,180 |  1,814 | 13,272 |   1,062 |

## Spend

| Clean room   | Fable $ | Opus $ | $ per kLOC | First commit | Last commit |
|--------------|--------:|-------:|-----------:|--------------|-------------|
| showcase     |   1,099 |    583 |       15.6 | 11-25 02:41  | 11-26 13:01 |
| nalati       |     301 |    152 |        6.5 | 11-26 23:06  | 11-30 10:09 |
| signal-dunes |     244 |    111 |        5.0 | 11-26 22:46  | 11-30 10:09 |
| sky-reach    |     211 |    104 |        4.4 | 11-26 23:30  | 11-30 10:10 |
| driftwood    |     152 |     91 |        4.7 | 11-26 23:58  | 11-30 10:18 |
| pine-hollow  |     118 |     86 |        5.0 | 11-27 00:18  | 11-30 10:13 |
| nine-dragon  |      86 |     30 |        3.5 | 11-29 22:02  | 11-30 11:12 |
| mossgate     |      15 |     13 |        1.5 | 11-30 12:10  | 11-30 12:44 |
| brasscap     |       2 |      0 |          – | 11-30 12:39  | 11-30 12:39 |
| **total**    |   2,229 |  1,170 |        7.3 |              |             |

## How it's counted

- **Code** is cloc's count of code lines, with no blanks or comments,
  in each room's git-tracked files. It leaves out data and prose
  (JSON, Markdown, YAML and the like). Untracked output never counts:
  node_modules, dist and shots. **Tests** is the part under `tests/`;
  some rooms keep their tests inside `src/`, so 0 doesn't mean
  untested.
- **Files** are git-tracked files. **Shots** are files under `shots/`
  on disk, mostly untracked screenshots.
- **Commits** are the room's own local git history (`HEAD`). Commit
  times are Mac mini local time.
- **Fable $ and Opus $** come from the same transcript tally as
  [fable-usage.md](fable-usage.md): API list price, each message
  counted once. **$ per kLOC** is Fable $ per 1,000 lines of code.
