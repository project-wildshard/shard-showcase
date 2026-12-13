# Clean-room stats

> Written by: Claude. Two machines, added up. The **Mac mini** ran the
> nine one-shots (11-25 to 12-04); its numbers are its last snapshot,
> 2026-12-04 17:30 UTC, saved in [stats/mac-mini.csv](stats/mac-mini.csv).
> It is powered down, so anything it ran after that snapshot isn't
> counted. Its transcripts are on its own disk: Mossgate went from 533
> to 1,456 commits between 12-04 and 12-07, and that run's spend is
> missing. The **MacBook** (Jake's M5 Max) took over on 12-07 with the
> Driftwood clean room: $558 of Fable, 93% of a week, between 12-07
> 23:42 and 12-08 12:31 UTC. Nalati's V2 run followed from 12-12
> 12:09 UTC: $541 of Fable, 90% of a week, by the 2026-12-13 10:33
> UTC snapshot, and still going.
> The MacBook's snapshot is in [stats/macbook.csv](stats/macbook.csv).
> Codex (Astra and Sol) is in its own table below, the MacBook's only;
> Signal Dunes' V2 runs on Codex alone. Its details, and the last 24
> hours of both, are in [fable-usage.md](fable-usage.md).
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
| macbook    |   1,099 |        183% |    959 |   29.9 |   127.7 |          51.9 |
| **total**  |   5,372 |        895% |  3,556 |  174.2 |   503.5 |         258.5 |


## Build

From the MacBook's checkouts, which hold every room's whole history.
Shots are on-disk screenshots, so the Mac mini's 12,000+ aren't here.

| Clean room   |    Code |  Tests |  Files |  Shots | Commits |
|--------------|--------:|-------:|-------:|-------:|--------:|
| showcase     | 101,606 |  1,009 |  2,022 |     14 |   1,003 |
| brasscap     | 105,017 |      0 |  1,637 |      0 |     579 |
| nalati       |  84,276 |  9,918 |  1,772 |      0 |     591 |
| driftwood    |  71,373 | 12,514 |  3,855 |    107 |     411 |
| mossgate     |  76,393 |      0 |  9,735 |      0 |   1,461 |
| pine-hollow  |  60,710 |  7,737 |  1,341 |      0 |     576 |
| signal-dunes |  60,768 |      0 |    835 |      0 |     184 |
| sky-reach    |  52,918 | 10,956 |    735 |      0 |     176 |
| nine-dragon  |  29,669 |  2,709 |    626 |      0 |      78 |
| nalati-horse |   8,302 |      0 |     83 |      0 |       2 |
| nalati-rider |   2,856 |      0 |     19 |      0 |       1 |
| **total**    | 653,888 | 44,843 | 22,660 |    121 |   5,062 |

## Spend

The machine columns are Fable $.

| Clean room   |  mac-mini |   macbook | Fable $ | Opus $ | $ per kLOC |
|--------------|----------:|----------:|--------:|-------:|-----------:|
| showcase     |     1,174 |         0 |   1,174 |    587 |       11.6 |
| brasscap     |     1,101 |         0 |   1,101 |    380 |       10.5 |
| nalati       |       301 |       541 |     842 |    569 |       10.0 |
| driftwood    |       152 |       558 |     710 |    619 |        9.9 |
| mossgate     |       533 |         0 |     533 |    605 |        7.0 |
| pine-hollow  |       471 |         0 |     471 |    551 |        7.8 |
| signal-dunes |       244 |         0 |     244 |    111 |        4.0 |
| sky-reach    |       211 |         0 |     211 |    104 |        4.0 |
| nine-dragon  |        86 |         0 |      86 |     30 |        2.9 |
| **total**    |     4,273 |     1,099 |   5,372 |  3,556 |        8.2 |

## Time

| Clean room   | Wall h | Agent h | Fable agent h | Fable turns | Prompts |
|--------------|-------:|--------:|--------------:|------------:|--------:|
| showcase     |   26.2 |    98.1 |          57.7 |       7,862 |      55 |
| brasscap     |   26.0 |    76.5 |          53.5 |       7,590 |      31 |
| nalati       |   33.0 |    85.6 |          36.8 |       5,498 |     124 |
| driftwood    |   16.2 |    75.1 |          34.2 |       5,359 |      38 |
| mossgate     |   19.8 |    63.0 |          20.1 |       4,025 |      25 |
| pine-hollow  |   20.4 |    56.7 |          22.0 |       3,276 |      21 |
| signal-dunes |   15.9 |    23.9 |          17.4 |       1,566 |      28 |
| sky-reach    |   13.3 |    19.2 |          13.3 |       1,449 |      18 |
| nine-dragon  |    3.5 |     5.4 |           3.5 |         442 |       9 |
| **total**    |  174.2 |   503.5 |         258.5 |      37,067 |     349 |

## Tokens

| Clean room   | Fable Mtok | Fable out Mtok | Opus Mtok | Opus out Mtok |
|--------------|-----------:|---------------:|----------:|--------------:|
| showcase     |          – |              – |      6.4* |          0.1* |
| brasscap     |          – |              – |      2.9* |          0.0* |
| nalati       |     665.4* |           5.9* |    986.5* |          5.5* |
| driftwood    |     965.7* |           5.3* |  1,606.1* |          5.4* |
| mossgate     |          – |              – |     22.0* |          0.1* |
| pine-hollow  |          – |              – |         – |             – |
| signal-dunes |          – |              – |         – |             – |
| sky-reach    |          – |              – |         – |             – |
| nine-dragon  |          – |              – |         – |             – |
| **total**    |   1,631.1* |          11.3* |  2,624.0* |         11.0* |

\* The MacBook only. The Mac mini's snapshot has no token counts, and
its transcripts are out of reach. – means no machine recorded any.

## Codex

Astra and Sol at list price, and each room's share of the Codex weekly
meter, from `codex-usage.py` (the MacBook's rollouts; the Mac mini's
Codex isn't recorded). 100% of a Codex week is about $843 at list.

| Clean room   | Astra $ | Sol $ | Codex % | Codex Mtok | Agent h | Prompts |
|--------------|--------:|------:|--------:|-----------:|--------:|--------:|
| signal-dunes |      47 |     7 |    2.8% |      113.8 |     3.2 |      26 |
| driftwood    |      51 |     1 |    6.8% |       57.6 |     3.7 |       0 |
| nalati       |      22 |     7 |    4.2% |       56.3 |     3.0 |      14 |
| **total**    |     119 |    15 |   13.8% |      227.8 |     9.9 |      40 |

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
  spend is in the Driftwood row, and so is its Codex.
- **Codex** columns (`astra_usd`, `sol_usd`, `codex_week_pct` and the
  rest in `stats/<machine>.csv`) come from `codex-usage.py`; how it
  counts is in [fable-usage.md](fable-usage.md). The Mac mini's CSV
  predates them, so its Codex is blank, not zero.
