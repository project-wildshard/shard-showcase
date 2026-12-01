# Clean-room stats

> Written by: Claude. Snapshot taken 2026-11-30 20:05 UTC: the
> Showcase is finished, and the eight zone rooms are running or
> paused. To refresh it, run `python3 -I cleanroom-stats.py` (it's in
> this folder) on the Mac mini and paste the tables in.
> `--csv` prints every column, one row per room: the data behind
> the Clean Room Stats dashboard
> (https://claude.ai/artifact/1t9grTKtPKg3B52me6XnBz, private to
> Jake), uploaded there as its rooms file.

Jake, 2026-11-30: *"lets start gathering some stats & data on each
cleanroom loc, files, commits, fable, opus etc"*, then *"Fable hours
is fun, fable turns is fun too. total agent hous is fun too"* and
*"wallclock hours, agent hours, fable agent hours"*.

## Build

| Clean room   |    Code |  Tests |  Files |  Shots | Commits |
|--------------|--------:|-------:|-------:|-------:|--------:|
| showcase     |  70,497 |      0 |    854 | 12,652 |     368 |
| nalati       |  48,693 |  5,210 |    350 |      0 |     234 |
| signal-dunes |  48,655 |      0 |    176 |    301 |     116 |
| sky-reach    |  47,606 |  9,830 |    178 |      0 |     147 |
| driftwood    |  32,580 |  6,141 |    147 |    315 |      86 |
| pine-hollow  |  23,613 |      0 |    174 |      0 |      66 |
| mossgate     |  34,785 |      0 |    155 |     94 |      47 |
| nine-dragon  |  24,803 |  1,999 |     97 |      0 |      46 |
| brasscap     |  38,027 |      0 |    143 |      0 |      35 |
| **total**    | 369,259 | 23,180 |  2,274 | 13,362 |   1,145 |

## Spend

| Clean room   | Fable $ | Opus $ | $ per kLOC | First commit | Last commit |
|--------------|--------:|-------:|-----------:|--------------|-------------|
| showcase     |   1,099 |    583 |       15.6 | 11-25 02:41  | 11-26 13:01 |
| nalati       |     301 |    152 |        6.2 | 11-26 23:06  | 11-30 14:56 |
| signal-dunes |     244 |    111 |        5.0 | 11-26 22:46  | 11-30 10:09 |
| sky-reach    |     211 |    104 |        4.4 | 11-26 23:30  | 11-30 10:10 |
| driftwood    |     152 |     91 |        4.7 | 11-26 23:58  | 11-30 10:18 |
| pine-hollow  |     118 |     86 |        5.0 | 11-27 00:18  | 11-30 10:13 |
| mossgate     |      92 |     89 |        2.6 | 11-30 12:10  | 11-30 15:05 |
| nine-dragon  |      86 |     30 |        3.5 | 11-29 22:02  | 11-30 11:12 |
| brasscap     |      68 |     46 |        1.8 | 11-30 12:39  | 11-30 14:52 |
| **total**    |   2,371 |  1,291 |        6.4 |              |             |

## Time

| Clean room   | Wallclock h | Agent h | Fable agent h | Fable turns | Prompts |
|--------------|------------:|--------:|--------------:|------------:|--------:|
| showcase     |        23.2 |    95.2 |          55.2 |       7,503 |      43 |
| nalati       |        12.9 |    22.1 |          11.8 |       2,184 |      26 |
| signal-dunes |        15.9 |    23.9 |          17.4 |       1,566 |      28 |
| sky-reach    |        13.3 |    19.2 |          13.3 |       1,449 |      18 |
| driftwood    |         7.3 |    11.9 |           7.3 |         984 |      13 |
| pine-hollow  |         6.9 |    12.1 |           6.9 |         767 |      10 |
| mossgate     |         2.9 |     7.9 |           2.9 |         462 |       7 |
| nine-dragon  |         3.5 |     5.4 |           3.5 |         442 |       9 |
| brasscap     |         2.4 |     5.1 |           2.4 |         284 |       5 |
| **total**    |        88.3 |   202.7 |         120.6 |      15,641 |     159 |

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
