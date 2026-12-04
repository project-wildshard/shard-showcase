# Clean-room stats

> Written by: Claude. Snapshot taken 2026-12-04 17:30 UTC. Since
> 12-03 only Mossgate and Pine Hollow did new work (their round-2
> re-shoots: $693 of Fable, 95 agent hours, about 900 commits); every
> room also got a small docs commit. To refresh it, run
> `python3 -I cleanroom-stats.py` (it's in this folder) on the Mac
> mini and paste the tables in.
> The Clean Room Stats dashboard
> (https://claude.ai/artifact/4Q2cgSZtvm8uLR9BrNDkrt, private to
> Jake) shows the whole saga, all nine rooms: totals, a room-by-day
> heatmap, spend per room, every hour, and the Fable burn. Its data
> is two CSVs,
> `python3 -I cleanroom-stats.py --csv` (one row per room) and
> `python3 -I cleanroom-hourly.py` (one row per room per hour), and
> its page is [cleanroom-dashboard.html](cleanroom-dashboard.html).
> To refresh it, re-upload both CSVs as its rooms and hourly files.
> The older 12-01 dashboard
> (https://claude.ai/artifact/1t9grTKtPKg3B52me6XnBz) belongs to an
> account Claude Code here can't reach.

Jake, 2026-11-30: *"lets start gathering some stats & data on each
cleanroom loc, files, commits, fable, opus etc"*, then *"Fable hours
is fun, fable turns is fun too. total agent hous is fun too"* and
*"wallclock hours, agent hours, fable agent hours"*.

## Build

| Clean room   |    Code |  Tests |  Files |  Shots | Commits |
|--------------|--------:|-------:|-------:|-------:|--------:|
| showcase     |  99,902 |      0 |  2,008 | 12,779 |     997 |
| brasscap     | 102,972 |      0 |  1,622 |      0 |     572 |
| mossgate     |  58,849 |      0 |  1,353 |    222 |     533 |
| pine-hollow  |  59,180 |  6,809 |  1,332 |      0 |     570 |
| nalati       |  49,805 |  5,210 |    615 |      0 |     247 |
| signal-dunes |  51,658 |      0 |    743 |    301 |     138 |
| sky-reach    |  51,000 |  9,830 |    726 |      0 |     169 |
| driftwood    |  35,735 |  6,141 |    726 |    315 |     108 |
| nine-dragon  |  28,154 |  1,999 |    615 |      0 |      69 |
| **total**    | 537,255 | 29,989 |  9,740 | 13,617 |   3,403 |

## Spend

| Clean room   | Fable $ | Opus $ | $ per kLOC | First commit | Last commit |
|--------------|--------:|-------:|-----------:|--------------|-------------|
| showcase     |   1,174 |    583 |       11.8 | 11-25 02:41  | 12-04 11:45 |
| brasscap     |   1,101 |    378 |       10.7 | 11-30 12:39  | 12-04 11:45 |
| mossgate     |     533 |    597 |        9.0 | 11-30 12:10  | 12-04 11:45 |
| pine-hollow  |     471 |    551 |        8.0 | 11-27 00:18  | 12-04 11:46 |
| nalati       |     301 |    152 |        6.0 | 11-26 23:06  | 12-04 11:45 |
| signal-dunes |     244 |    111 |        4.7 | 11-26 22:46  | 12-04 11:45 |
| sky-reach    |     211 |    104 |        4.1 | 11-26 23:30  | 12-04 11:45 |
| driftwood    |     152 |     91 |        4.3 | 11-26 23:58  | 12-04 11:45 |
| nine-dragon  |      86 |     30 |        3.0 | 11-29 22:02  | 12-04 11:45 |
| **total**    |   4,273 |  2,596 |        8.0 |              |             |

## Time

| Clean room   | Wallclock h | Agent h | Fable agent h | Fable turns | Prompts |
|--------------|------------:|--------:|--------------:|------------:|--------:|
| showcase     |        25.8 |    97.7 |          57.7 |       7,862 |      49 |
| brasscap     |        25.7 |    76.2 |          53.5 |       7,590 |      26 |
| mossgate     |        19.5 |    62.7 |          20.1 |       4,025 |      23 |
| pine-hollow  |        20.4 |    56.7 |          22.0 |       3,276 |      21 |
| nalati       |        12.9 |    22.1 |          11.8 |       2,184 |      26 |
| signal-dunes |        15.9 |    23.9 |          17.4 |       1,566 |      28 |
| sky-reach    |        13.3 |    19.2 |          13.3 |       1,449 |      18 |
| driftwood    |         7.3 |    11.9 |           7.3 |         984 |      13 |
| nine-dragon  |         3.5 |     5.4 |           3.5 |         442 |       9 |
| **total**    |       144.3 |   375.7 |         206.6 |      29,378 |     213 |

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
- **Time** comes from the transcripts too: the main session and every
  subagent, each one its own transcript file.
  - **Agent h** adds up the active time of every transcript. A gap
    between two events of up to 10 minutes counts as work; a longer
    gap counts as idle. Agents running side by side each count, so
    Agent h can be more than Wallclock h.
  - **Fable agent h** is the part of Agent h spent on Fable. A gap
    counts as Fable when the last model to answer in that transcript
    was Fable.
  - **Wallclock h** is the time anything in the room was working:
    the union of all the active gaps, so side-by-side agents count
    once.
  - **Fable turns** are Fable API calls, each message counted once.
  - **Prompts** are messages a person typed into the main session.
    Tool results and injected notices are left out.
