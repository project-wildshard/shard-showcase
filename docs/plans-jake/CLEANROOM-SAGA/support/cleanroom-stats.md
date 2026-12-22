# Clean-room stats

> Written by: Claude. Two machines, added up, both read by their own
> scripts: the Mac mini on 2026-12-17, the MacBook on 2026-12-22. The
> **Mac mini** ran the nine one-shots (11-25 to 12-06) and Sky Reach's
> V2 (on Codex alone, 12-16 to 12-17); its snapshot is
> [stats/mac-mini.csv](stats/mac-mini.csv), saved 19:05 UTC. Its Fable stopped at the 12-04 hand copy's $4,273: Mossgate's
> run after that was Codex, and so was Sky Reach's. The **MacBook**
> (Jake's M5 Max) took over on 12-07: Driftwood (12-07 to 12-08),
> Nalati's V2 (12-12 to 12-15), Signal Dunes' V2 (on Codex alone, from
> 12-13), Driftwood's V3 (12-22) and Nine Dragon's V2 from 12-21 (still
> running), the last two on Opus 5.6 with no Fable. Its snapshot is
> [stats/macbook.csv](stats/macbook.csv), saved 2026-12-22 18:08 UTC.
> The tables were printed on the MacBook, whose checkouts hold every
> room's whole history.
>
> **Missing: Nine Dragon, 12-18 to 12-20.** Its V2 made 1,284 commits on
> those days, signed Opus 5.5 and Fable 5.2, in sessions that are not on
> the MacBook. The Mac mini's snapshot is from before them, so Nine
> Dragon's dollars and hours, and the totals, are too low until the
> machine that ran them saves (row CS5 of the stats plan).
>
> To refresh it, run `python3 -I cleanroom-stats.py --save` (it's in
> this folder) on each machine that has run clean rooms. It rewrites
> that machine's `stats/<machine>.csv` and its Codex timeline
> (`<machine>-codex-spend.csv`, `<machine>-codex-meter.csv`) and prints
> the tables, with every other machine's saved files added in. Commit
> the three files, then print the tables on the machine with the most
> up-to-date clean-room checkouts and paste them in. Commit each
> machine's files from that machine (the MacBook's push goes through
> the Mac mini): copying them to the other machine and committing there
> leaves the first checkout dirty, and agents can't `git restore` it. Over SSH, run it
> in a login shell (`zsh -lc`): it needs Homebrew's python3 and cloc.
> Both machines, for sharing: the Clean-room usage dashboard
> (https://claude.ai/artifact/RfLNzqaWVdWbNm9rHdkcxK, public: Jake,
> 2026-12-18, *"yes should be public"*, though
> its numbers need a Claude sign-in; the private copy on his other
> account, 5rjKXDM6t8uKcQZpkGYtxQ, stops at 12-18),
> dollars and weeklies per room with each room's version. Its data
> comes from `python3 -I cleanroom-usage-dashboard.py <dir>` over the
> saved stats.
> The older Clean Room Stats dashboard
> (https://claude.ai/artifact/4Q2cgSZtvm8uLR9BrNDkrt, public,
> same account) shows the Mac mini's part only. Its data is two CSVs,
> `python3 -I cleanroom-stats.py --csv` (one row per room, all
> machines) and `python3 -I cleanroom-hourly.py` (one row per room per
> hour, this machine only), and its page is
> [cleanroom-dashboard.html](cleanroom-dashboard.html).
> Open work (the Codex meter per model) is in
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

| Machine    | Fable $ | Week % | Opus $ | Wall h | Agent h | Fable agent h |
|------------|--------:|-------:|-------:|-------:|--------:|--------------:|
| mac-mini   |   4,273 |   712% |  2,597 |  144.3 |   375.8 |         206.6 |
| macbook    |   1,732 |   289% |  3,900 |   78.2 |   386.7 |          82.3 |
| **total**  |   6,005 |  1001% |  6,498 |  222.6 |   762.5 |         288.9 |


Since the last save (12-18), on the MacBook, all of it on Opus 5.6 at
list price:

| Run                        | Opus $ | Wall h | Agent h | Commits |
|----------------------------|-------:|-------:|--------:|--------:|
| Driftwood V3, 12-22        |    724 |   12.6 |    82.3 |     319 |
| Nine Dragon V2, from 12-21 |    893 |   12.7 |    65.4 |   1,066 |

Nine Dragon's V2 was still running at the save, and its first three
days are missing (see the top).

## Build

From the MacBook's checkouts, which hold every room's whole history.
Shots are on-disk screenshots, so the Mac mini's 16,000+ (Sky Reach's
V2 3,724 of them) aren't here.

| Clean room   |    Code |  Tests |  Files |  Shots | Commits |
|--------------|--------:|-------:|-------:|-------:|--------:|
| nalati       | 147,829 | 26,079 |  2,926 |      0 |   1,474 |
| showcase     | 101,897 |  1,009 |  2,016 |     14 |   1,032 |
| brasscap     | 105,692 |      0 |  1,640 |      0 |     590 |
| driftwood    | 105,490 | 18,225 |  6,179 |    107 |     737 |
| mossgate     |  76,810 |      0 |  9,733 |      0 |   1,471 |
| pine-hollow  |  61,388 |  7,737 |  1,344 |      0 |     591 |
| signal-dunes | 140,267 |      0 |  2,186 |    679 |   1,315 |
| sky-reach    | 137,615 | 24,940 |  2,400 |      0 |     816 |
| nine-dragon  | 171,337 | 27,608 |  9,221 |      0 |   2,430 |
| nalati-horse |   8,734 |      0 |    174 |      0 |       8 |
| nalati-rider |   5,435 |      0 |     99 |      0 |      21 |
| **total**    | 1,062,494 | 105,598 | 37,918 | 800 | 10,485 |

## Spend

The machine columns are Fable $.

| Clean room   |  mac-mini |   macbook | Fable $ | Opus $ | $ per kLOC |
|--------------|----------:|----------:|--------:|-------:|-----------:|
| nalati       |       301 |     1,174 |   1,475 |  1,892 |       10.0 |
| showcase     |     1,174 |         0 |   1,174 |    587 |       11.5 |
| brasscap     |     1,101 |         0 |   1,101 |    380 |       10.4 |
| driftwood    |       152 |       558 |     710 |  1,343 |        6.7 |
| mossgate     |       532 |         0 |     532 |    606 |        6.9 |
| pine-hollow  |       471 |         0 |     471 |    551 |        7.7 |
| signal-dunes |       244 |         0 |     244 |    111 |        1.7 |
| sky-reach    |       211 |         0 |     211 |    104 |        1.5 |
| nine-dragon  |        86 |         0 |      86 |    923 |        0.5 |
| **total**    |     4,273 |     1,732 |   6,005 |  6,498 |        5.7 |

## Time

| Clean room   | Wall h | Agent h | Fable agent h | Fable turns | Prompts |
|--------------|-------:|--------:|--------------:|------------:|--------:|
| nalati       |   56.1 |   197.0 |          67.2 |      11,014 |     214 |
| showcase     |   26.2 |    98.1 |          57.7 |       7,862 |      55 |
| brasscap     |   26.1 |    76.5 |          53.5 |       7,590 |      31 |
| driftwood    |   28.7 |   157.4 |          34.2 |       5,359 |      53 |
| mossgate     |   19.8 |    63.0 |          20.1 |       4,025 |      26 |
| pine-hollow  |   20.4 |    56.7 |          22.0 |       3,276 |      21 |
| signal-dunes |   15.9 |    23.9 |          17.4 |       1,566 |      28 |
| sky-reach    |   13.3 |    19.2 |          13.3 |       1,449 |      18 |
| nine-dragon  |   16.2 |    70.8 |           3.5 |         442 |      93 |
| **total**    |  222.6 |   762.5 |         288.9 |      42,583 |     539 |

## Tokens

| Clean room   | Fable Mtok | Fable out Mtok | Opus Mtok | Opus out Mtok |
|--------------|-----------:|---------------:|----------:|--------------:|
| nalati       |    2,384.0 |           13.8 |   5,604.3 |          19.9 |
| showcase     |    1,780.5 |           11.3 |   1,811.6 |           5.8 |
| brasscap     |    1,654.3 |           10.0 |   1,048.1 |           5.1 |
| driftwood    |    1,187.4 |            6.7 |   3,226.5 |          15.6 |
| mossgate     |      935.4 |            3.9 |   1,738.3 |           7.1 |
| pine-hollow  |      752.3 |            3.8 |   1,485.6 |           7.1 |
| signal-dunes |      355.8 |            2.3 |     209.6 |           2.2 |
| sky-reach    |      336.2 |            1.8 |     206.6 |           1.9 |
| nine-dragon  |       94.3 |            1.0 |   1,268.2 |          14.5 |
| **total**    |    9,480.2 |           54.7 |  16,598.8 |          79.2 |

Both machines, from their own transcripts.

## Codex

Astra and Sol at list price, and each room's share of the Codex weekly
meter, from `codex-usage.py`, both machines. 100% of a Codex week is
about $1,168 at list. The clean rooms' 392% is most of the meter's 529%
since 11-25: 125% went to Codex in other repos and 12% to use neither
machine saw (the web or a third device). Sky Reach's V2 ran on the Mac
mini on gpt-6.3-astra with Sol helpers, 12-16 18:55 to 12-17 15:36
UTC, and took the meter from 20% to 90%. Per machine, and the runs,
are in [fable-usage.md](fable-usage.md).

| Clean room   | Astra $ | Sol $ | Codex % | Codex Mtok | Agent h | Prompts |
|--------------|--------:|------:|--------:|-----------:|--------:|--------:|
| signal-dunes |   1,371 |   238 |   86.5% |    4,231.8 |    65.6 |      76 |
| sky-reach    |     948 |   257 |   69.7% |    3,600.2 |    61.2 |      86 |
| mossgate     |     887 |   300 |  122.6% |    4,092.1 |    73.0 |     115 |
| showcase     |     586 |     6 |   75.4% |    1,029.4 |    31.1 |     123 |
| pine-hollow  |     164 |     0 |   21.0% |      269.1 |     8.0 |       1 |
| nalati       |      23 |    44 |    6.5% |      358.5 |     6.8 |      15 |
| driftwood    |      61 |     2 |    9.6% |       69.5 |     5.6 |       0 |
| brasscap     |       7 |     0 |    0.7% |        3.8 |     0.8 |       0 |
| nine-dragon  |       0 |     1 |    0.1% |        4.2 |     0.1 |       0 |
| **total**    |   4,048 |   849 |  392.2% |   13,658.5 |   252.2 |     416 |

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
  the Mac mini and the MacBook shared two active hours in all, in
  different rooms. A blank cell means not recorded, not zero.
- **Tokens** are every token the calls billed: input, output, cache
  writes and cache reads, each message once. Cache reads are most of
  it. **out** is output tokens alone.
- **Other folders.** `driftwood-astra-1` has no transcripts of its own.
  Subagents of the Driftwood clean-room sessions worked it, so its
  spend is in the Driftwood row, and so is its Codex.
- **Codex** columns (`astra_usd`, `sol_usd`, `codex_week_pct` and the
  rest in `stats/<machine>.csv`) come from `codex-usage.py`; how it
  counts is in [fable-usage.md](fable-usage.md). Dollars, tokens and
  hours add up across machines. **Codex %** doesn't: both machines read
  the same account meter, and in 11 hours both ran Codex at once, so
  each would claim the same rise. Each machine saves its timeline
  instead, and the meter is shared once over all of them (the CSV's
  `codex_week_pct` is that machine's rollouts alone, and isn't added).
