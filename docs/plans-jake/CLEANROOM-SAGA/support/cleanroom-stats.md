# Clean-room stats

> Written by: Claude. Two machines, added up. The **Mac mini** ran the
> nine one-shots (11-25 to 12-04); its numbers are its last snapshot,
> 2026-12-04 17:30 UTC, saved in [stats/mac-mini.csv](stats/mac-mini.csv).
> It is powered down, so anything it ran after that snapshot isn't
> counted. Its transcripts are on its own disk: Mossgate went from 533
> to 1,456 commits between 12-04 and 12-07, and that run's spend is
> missing. The **MacBook** (Jake's M5 Max) took over on 12-07 with the
> Driftwood clean room: $558 of Fable, 93% of a week, between 12-07
> 23:42 and 12-08 12:31 UTC. Its snapshot was taken 2026-12-08 14:00
> UTC and is in [stats/macbook.csv](stats/macbook.csv).
>
> To refresh it, run `python3 -I cleanroom-stats.py --save` (it's in
> this folder) on each machine that has run clean rooms. It rewrites
> that machine's `stats/<machine>.csv` and prints the tables, with every
> other machine's saved file added in. Commit the CSV and paste the tables in.
> The Clean Room Stats dashboard
> (https://claude.ai/artifact/4Q2cgSZtvm8uLR9BrNDkrt, private to
> Jake) shows the Mac mini's part only. It belongs to an account the
> MacBook's Claude Code can't reach. Its data
> is two CSVs,
> `python3 -I cleanroom-stats.py --csv` (one row per room, all
> machines) and `python3 -I cleanroom-hourly.py` (one row per room per
> hour, this machine only), and its page is
> [cleanroom-dashboard.html](cleanroom-dashboard.html).
> Open work (Mac mini recovery, a two-machine dashboard) is in
> [the stats plan](../2026-12-08-opus-cleanroom-stats-PLAN.md).
> The older 12-01 dashboard
> (https://claude.ai/artifact/1t9grTKtPKg3B52me6XnBz) belongs to an
> account Claude Code here can't reach.

Jake, 2026-11-30: *"lets start gathering some stats & data on each
cleanroom loc, files, commits, fable, opus etc"*, then *"Fable hours
is fun, fable turns is fun too. total agent hous is fun too"* and
*"wallclock hours, agent hours, fable agent hours"*. On 2026-12-08
(A43): *"I want how much Fable, how many wall hours, how many agent
hours to be multi-machine."*

## By machine

| Machine    | Fable $ | % of a week | Opus $ | Wall h | Agent h | Fable agent h |
|------------|--------:|------------:|-------:|-------:|--------:|--------------:|
| mac-mini   |   4,273 |        712% |  2,597 |  144.3 |   375.8 |         206.6 |
| macbook    |     558 |         93% |    542 |    9.8 |    64.1 |          26.9 |
| **total**  |   4,831 |        805% |  3,139 |  154.1 |   439.9 |         233.5 |

## Build

From the MacBook's checkouts, which hold every room's whole history.
Shots are on-disk screenshots, so the Mac mini's 12,000+ aren't here.

| Clean room   |    Code |  Tests |  Files |  Shots | Commits |
|--------------|--------:|-------:|-------:|-------:|--------:|
| showcase     |  99,903 |      0 |  2,008 |     14 |   1,000 |
| brasscap     | 103,133 |      0 |  1,623 |      0 |     577 |
| driftwood    |  69,575 | 11,678 |  3,795 |    107 |     398 |
| mossgate     |  74,731 |      0 |  9,721 |      0 |   1,456 |
| pine-hollow  |  59,181 |  6,809 |  1,333 |      0 |     574 |
| nalati       |  49,806 |  5,210 |    615 |      0 |     251 |
| signal-dunes |  51,659 |      0 |    743 |      0 |     142 |
| sky-reach    |  51,001 |  9,830 |    726 |      0 |     173 |
| nine-dragon  |  28,155 |  1,999 |    615 |      0 |      74 |
| **total**    | 587,144 | 35,526 | 21,179 |    121 |   4,645 |

## Spend

The machine columns are Fable $.

| Clean room   |  mac-mini |   macbook | Fable $ | Opus $ | $ per kLOC |
|--------------|----------:|----------:|--------:|-------:|-----------:|
| showcase     |     1,174 |         0 |   1,174 |    587 |       11.8 |
| brasscap     |     1,101 |         0 |   1,101 |    380 |       10.7 |
| driftwood    |       152 |       558 |     710 |    618 |       10.2 |
| mossgate     |       533 |         0 |     533 |    605 |        7.1 |
| pine-hollow  |       471 |         0 |     471 |    551 |        8.0 |
| nalati       |       301 |         0 |     301 |    152 |        6.0 |
| signal-dunes |       244 |         0 |     244 |    111 |        4.7 |
| sky-reach    |       211 |         0 |     211 |    104 |        4.1 |
| nine-dragon  |        86 |         0 |      86 |     30 |        3.1 |
| **total**    |     4,273 |       558 |   4,831 |  3,139 |        8.2 |

## Time

| Clean room   | Wall h | Agent h | Fable agent h | Fable turns | Prompts |
|--------------|-------:|--------:|--------------:|------------:|--------:|
| showcase     |   26.2 |    98.1 |          57.7 |       7,862 |      55 |
| brasscap     |   26.0 |    76.5 |          53.5 |       7,590 |      31 |
| driftwood    |   16.1 |    75.0 |          34.2 |       5,359 |      34 |
| mossgate     |   19.8 |    63.0 |          20.1 |       4,025 |      25 |
| pine-hollow  |   20.4 |    56.7 |          22.0 |       3,276 |      21 |
| nalati       |   12.9 |    22.1 |          11.8 |       2,184 |      26 |
| signal-dunes |   15.9 |    23.9 |          17.4 |       1,566 |      28 |
| sky-reach    |   13.3 |    19.2 |          13.3 |       1,449 |      18 |
| nine-dragon  |    3.5 |     5.4 |           3.5 |         442 |       9 |
| **total**    |  154.1 |   439.9 |         233.5 |      33,753 |     247 |

## Tokens

| Clean room   | Fable Mtok | Fable out Mtok | Opus Mtok | Opus out Mtok |
|--------------|-----------:|---------------:|----------:|--------------:|
| showcase     |          – |              – |      6.4* |          0.1* |
| brasscap     |          – |              – |      2.9* |          0.0* |
| driftwood    |     965.7* |           5.3* |  1,605.0* |          5.4* |
| mossgate     |          – |              – |     22.0* |          0.1* |
| pine-hollow  |          – |              – |         – |             – |
| nalati       |          – |              – |         – |             – |
| signal-dunes |          – |              – |         – |             – |
| sky-reach    |          – |              – |         – |             – |
| nine-dragon  |          – |              – |         – |             – |
| **total**    |     965.7* |           5.3* |  1,636.4* |          5.5* |

\* The MacBook only. The Mac mini's snapshot has no token counts, and
its transcripts are out of reach. – means no machine recorded any.

## How it's counted

- **Code** is cloc's count of code lines, with no blanks or comments,
  in each room's git-tracked files. It leaves out data and prose
  (JSON, Markdown, YAML and the like). Untracked output never counts:
  node_modules, dist and shots. **Tests** is the part under `tests/`;
  some rooms keep their tests inside `src/`, so 0 doesn't mean
  untested.
- **Files** are git-tracked files. **Shots** are files under `shots/`
  on disk, mostly untracked screenshots.
- **Commits** are the room's own local git history (`HEAD`) on the
  machine that ran the script. Git history is shared, so commits and
  code are never added across machines. Commit times are that
  machine's local time.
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
- **Machines.** Every machine's transcripts stay on that machine, so each
  one saves a snapshot, `stats/<machine>.csv` (machine = hostname,
  shortened in `fable-usage.py`'s ALIASES). Dollars, tokens, hours,
  turns and prompts add up across the files. Wallclock adds up too:
  the Mac mini and the MacBook never ran clean rooms at the same time.
  A blank cell (the Mac mini's tokens) means not recorded, not zero.
- **Tokens** are every token the calls billed: input, output, cache
  writes and cache reads, each message once. Cache reads are most of
  it. **out** is output tokens alone.
- **Other folders.** `driftwood-astra-1` has no transcripts of its own.
  Subagents of the Driftwood clean-room sessions worked it, so its
  spend is in the Driftwood row. Codex spend is never counted.
