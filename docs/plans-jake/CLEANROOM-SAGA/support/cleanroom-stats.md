# Clean-room stats

> Written by: Claude. Snapshot taken 2026-12-03 22:30 UTC. Every
> room was built by 12-01; since then Brasscap's remaster (paused)
> and the Showcase took more Fable, and every room got the shared
> media kit, zone reviews and graphics-bible docs, so all rooms
> gained files, code and commits. To refresh it, run
> `python3 -I cleanroom-stats.py` (it's in this folder) on the Mac
> mini and paste the tables in.
> `--csv` prints every column, one row per room: the data behind
> the Clean Room Stats dashboard
> (https://claude.ai/artifact/1t9grTKtPKg3B52me6XnBz, private to
> Jake), uploaded there as its rooms file. The dashboard still shows
> the 12-01 snapshot: it belongs to a Claude account that Claude Code
> on the Mac mini can't reach, so Jake uploads the new CSV himself.

Jake, 2026-11-30: *"lets start gathering some stats & data on each
cleanroom loc, files, commits, fable, opus etc"*, then *"Fable hours
is fun, fable turns is fun too. total agent hous is fun too"* and
*"wallclock hours, agent hours, fable agent hours"*.

## Build

| Clean room   |    Code |  Tests |  Files |  Shots | Commits |
|--------------|--------:|-------:|-------:|-------:|--------:|
| showcase     |  99,902 |      0 |  2,008 | 12,779 |     996 |
| brasscap     | 102,972 |      0 |  1,622 |      0 |     571 |
| nalati       |  49,805 |  5,210 |    615 |      0 |     246 |
| signal-dunes |  51,658 |      0 |    743 |    301 |     137 |
| sky-reach    |  51,000 |  9,830 |    726 |      0 |     168 |
| mossgate     |  42,987 |      0 |    728 |    190 |     126 |
| driftwood    |  35,735 |  6,141 |    726 |    315 |     107 |
| pine-hollow  |  26,991 |      0 |    666 |      0 |      86 |
| nine-dragon  |  28,154 |  1,999 |    615 |      0 |      68 |
| **total**    | 489,204 | 23,180 |  8,449 | 13,585 |   2,505 |

## Spend

| Clean room   | Fable $ | Opus $ | $ per kLOC | First commit | Last commit |
|--------------|--------:|-------:|-----------:|--------------|-------------|
| showcase     |   1,174 |    583 |       11.8 | 11-25 02:41  | 12-03 16:36 |
| brasscap     |   1,101 |    378 |       10.7 | 11-30 12:39  | 12-03 16:34 |
| nalati       |     301 |    152 |        6.0 | 11-26 23:06  | 12-03 17:10 |
| signal-dunes |     244 |    111 |        4.7 | 11-26 22:46  | 12-03 17:24 |
| sky-reach    |     211 |    104 |        4.1 | 11-26 23:30  | 12-03 17:26 |
| mossgate     |     193 |    117 |        4.5 | 11-30 12:10  | 12-03 17:05 |
| driftwood    |     152 |     91 |        4.3 | 11-26 23:58  | 12-03 17:05 |
| pine-hollow  |     118 |     86 |        4.4 | 11-27 00:18  | 12-03 17:10 |
| nine-dragon  |      86 |     30 |        3.0 | 11-29 22:02  | 12-03 17:10 |
| **total**    |   3,581 |  1,652 |        7.3 |              |             |

## Time

| Clean room   | Wallclock h | Agent h | Fable agent h | Fable turns | Prompts |
|--------------|------------:|--------:|--------------:|------------:|--------:|
| showcase     |        25.8 |    97.7 |          57.7 |       7,862 |      49 |
| brasscap     |        25.7 |    76.2 |          53.5 |       7,590 |      26 |
| nalati       |        12.9 |    22.1 |          11.8 |       2,184 |      26 |
| signal-dunes |        15.9 |    23.9 |          17.4 |       1,566 |      28 |
| sky-reach    |        13.3 |    19.2 |          13.3 |       1,449 |      18 |
| mossgate     |         5.9 |    12.8 |           5.9 |       1,292 |      16 |
| driftwood    |         7.3 |    11.9 |           7.3 |         984 |      13 |
| pine-hollow  |         6.9 |    12.1 |           6.9 |         767 |      10 |
| nine-dragon  |         3.5 |     5.4 |           3.5 |         442 |       9 |
| **total**    |       117.2 |   281.2 |         177.3 |      24,136 |     195 |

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
