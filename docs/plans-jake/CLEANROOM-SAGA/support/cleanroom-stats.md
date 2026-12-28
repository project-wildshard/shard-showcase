# Clean-room stats

> Written by: Claude. Two machines, added up, each read by its own
> scripts: the **Mac mini** on 2026-12-28 at 14:40 UTC (A81), the
> **MacBook** on 2026-12-25 at about 17:45 UTC. The Mac mini ran the
> nine one-shots (11-25 to 12-06), Sky Reach's V2 (on Codex alone,
> 12-16 to 12-17), nearly all of Nine Dragon's V2 (12-18 to 12-26,
> Claude and Codex), Pine Hollow's V3.1 (Codex, 12-26) and the
> Showcase's V4 (Cratefall, Codex, 12-26 to 12-27); its snapshot is
> [stats/mac-mini.csv](stats/mac-mini.csv). The MacBook (Jake's M5
> Max) ran Driftwood (12-07 to 12-08, and V3 on 12-22), Nalati's V2
> (12-12 to 12-15), Signal Dunes' V2 (on Codex alone, from 12-13), a
> day of Nine Dragon's V2 (12-21 to 12-22) and Brasscap's V3 (12-22 to
> 12-24). Its snapshot is [stats/macbook.csv](stats/macbook.csv);
> whatever it ran after 12-25 isn't here yet.
>
> To refresh it, run `python3 -I cleanroom-stats.py --save` (it's in
> this folder) on each machine that has run clean rooms. It rewrites
> that machine's `stats/<machine>.csv` and its Codex timeline
> (`<machine>-codex-spend.csv`, `<machine>-codex-meter.csv`) and prints
> the tables, with every other machine's saved files added in. Commit
> the three files, then print the tables on the machine with the most
> up-to-date clean-room checkouts and paste them in. For the other
> machine, leave its checkout alone: copy the `*.py` here and `stats/`
> to a temp folder there over SSH, run `--save` in it with
> `/opt/homebrew/bin` first on PATH (it needs Homebrew's python3 and
> cloc), and copy its three CSVs back. A `--save` inside its checkout
> would leave that dirty, and agents can't `git restore` it.
> The weeklies and real hours take three more on each machine, saved in
> `stats/weekly/`: `claude-weeklies.py --save`, `cleanroom-hourly.py >
> stats/weekly/<machine>-hourly.csv` and `cleanroom-stats.py --csv >
> stats/weekly/<machine>-rooms.csv`. Then `claude-weeklies.py` prints
> its two tables.
> Both machines, for sharing: the Clean-room usage dashboard
> (https://claude.ai/artifact/RfLNzqaWVdWbNm9rHdkcxK, public: Jake,
> 2026-12-18, *"yes should be public"*, though
> its numbers need a Claude sign-in; the private copy on his other
> account, 5rjKXDM6t8uKcQZpkGYtxQ, stops at 12-18),
> dollars, weeklies, real hours and agent hours per room with each
> room's version. Its data
> comes from `python3 -I cleanroom-usage-dashboard.py <dir>` over the
> saved stats.
> The older Clean Room Stats dashboard
> (https://claude.ai/artifact/4Q2cgSZtvm8uLR9BrNDkrt, public,
> same account) shows the rooms' code, commits and every hour as well.
> Both still show 2026-12-25 and take their data from that one
> script, which writes the second one's two CSVs too; its page is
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

## At a glance

Jake, 2026-12-25 (A74): *"you also need to count weeklies"*, *"agent
hours real hours, dollars, weeklies etc."* Claude and Codex, both
machines, from `claude-weeklies.py` and the tables below.

| Clean room   | Total $ | Claude wk | Codex wk | Weeklies | Real h | Agent h |
|--------------|--------:|----------:|---------:|---------:|-------:|--------:|
| nine-dragon  |  17,741 |      3.82 |     0.86 |     4.68 |  144.4 | 2,017.7 |
| brasscap     |   5,549 |      1.73 |     0.61 |     2.33 |   58.7 |   438.5 |
| showcase     |   5,151 |      1.35 |     2.05 |     3.40 |   73.3 |   240.8 |
| nalati       |   3,434 |      2.05 |     0.07 |     2.11 |   56.1 |   203.8 |
| mossgate     |   2,326 |      0.71 |     1.23 |     1.94 |   38.3 |   136.0 |
| driftwood    |   2,113 |      1.03 |     0.08 |     1.11 |   28.8 |   162.0 |
| signal-dunes |   1,965 |      0.27 |     0.85 |     1.12 |   43.0 |    89.4 |
| sky-reach    |   1,521 |      0.23 |     0.70 |     0.93 |   33.3 |    80.4 |
| pine-hollow  |   1,445 |      0.63 |     0.33 |     0.96 |   23.8 |    74.7 |
| **total**    |  41,245 |     11.82 |     6.77 |    18.58 |  499.7 | 3,443.3 |

- **Weeklies** are shares of a weekly allowance at the size it had then:
  Claude's all-models week, and Codex's.
- **Real h** is when anything ran in the room, Claude or Codex, so it is
  more than the Claude-only Wall h below. Counting rooms that ran side by
  side once, it is 375.6 hours. **Agent h** adds every agent up.

### What fills a Claude week

The MacBook logs `/usage` every hour for Jake's three accounts
(`~/.claude/usage-log`). Twelve stretches where one account's meter
climbed, set against what both machines spent on it meanwhile, give the
list price of a full week (least squares):

| A full week of                        | List price |
|---------------------------------------|-----------:|
| Opus                                  |     $2,895 |
| Opus, holiday 2x (12-21 to 01-03)     |     $4,922 |
| Fable, of the all-models week         |     $1,065 |
| Fable's own weekly limit              |       $558 |

So $600 for a Fable week, Jake's guess, was close. The fit against the
meter, by account:

| Meter climb (UTC)         | Acct | Opus $ | Fable $ | Read | Fit |
|---------------------------|------|-------:|--------:|-----:|----:|
| 11-25 04:17 to 11-26 21:17 | B    |  2,385 |      45 |  86% | 87% |
| 11-27 06:17 to 11-27 15:17 | A    |    441 |     436 |  53% | 56% |
| 12-06 14:17 to 12-08 06:17 | B    |  1,261 |     542 |  96% | 94% |
| 12-08 12:17 to 12-11 04:17 | C    |  2,750 |       7 |  97% | 96% |
| 12-11 21:17 to 12-13 10:17 | A    |  1,350 |     527 |  94% | 96% |
| 12-13 13:17 to 12-14 06:17 | B    |  1,434 |     469 |  90% | 94% |
| 12-15 16:17 to 12-18 21:17 | C    |  2,189 |      63 |  81% | 82% |
| 12-19 01:17 to 12-19 13:17 | A    |    924 |     492 |  85% | 78% |
| 12-21 01:17 to 12-23 01:17 | B    |  3,995 |       0 |  83% | 81% |
| 12-23 03:17 to 12-23 12:17 | A    |  4,190 |       0 |  84% | 85% |
| 12-24 13:17 to 12-25 17:17 | A    |  2,578 |       0 |  53% | 52% |
| 12-24 13:17 to 12-25 17:17 | C    |  2,021 |       0 |  39% | 41% |

## By machine

| Machine    | Fable $ | Week % | Opus $ | Wall h | Agent h | Fable agent h |
|------------|--------:|-------:|-------:|-------:|--------:|--------------:|
| macbook    |   1,732 |   289% |  6,657 |  109.9 |   676.7 |          82.3 |
| mac-mini   |   4,854 |   809% | 17,192 |  260.0 | 2,239.3 |         235.7 |
| **total**  |   6,586 |  1098% | 23,849 |  369.8 | 2,916.1 |         318.0 |

The Mac mini since its last save (12-25 16:30 UTC to 12-28 14:40 UTC),
all of it Opus 5.6 and gpt-6.3-astra. Weeklies add Claude's and Codex's:

| Run on the Mac mini     | Claude $ | Codex $ | Total $ | Weeklies | Real h |
|-------------------------|---------:|--------:|--------:|---------:|-------:|
| Showcase V4, 12-26 on   |       37 |   2,717 |   2,753 |     1.30 |   24.4 |
| Nine Dragon V2 to 12-26 |    2,246 |       0 |   2,246 |     0.46 |   20.8 |
| Pine Hollow V3.1, 12-26 |        0 |     258 |     258 |     0.12 |    3.4 |
| **clean rooms**         |    2,283 |   2,975 |   5,258 |     1.87 |   48.6 |
| (not a clean room)      |      486 |      24 |     510 |     0.12 |      – |

Everything the clean rooms ran on the Mac mini since 11-25:

| Clean room   | Fable $ | Opus $ | Codex $ | Total $ | Weeklies | Real h |
|--------------|--------:|-------:|--------:|--------:|---------:|-------:|
| nine-dragon  |     627 | 14,583 |   1,635 |  16,845 |     4.50 |  140.0 |
| showcase     |   1,214 |    625 |   3,308 |   5,147 |     3.40 |   72.9 |
| mossgate     |     533 |    598 |   1,187 |   2,317 |     1.93 |   38.0 |
| sky-reach    |     211 |    104 |   1,205 |   1,521 |     0.93 |   33.3 |
| brasscap     |   1,101 |    378 |       7 |   1,486 |     1.17 |   25.8 |
| pine-hollow  |     471 |    551 |     422 |   1,445 |     0.96 |   23.8 |
| nalati       |     301 |    152 |       0 |     453 |     0.33 |   12.9 |
| signal-dunes |     244 |    111 |       0 |     355 |     0.27 |   15.9 |
| driftwood    |     152 |     91 |       0 |     243 |     0.17 |    7.3 |
| **total**    |   4,854 | 17,192 |   7,765 |  29,811 |    13.67 |  369.8 |

## Build

Each room from the checkout with the most commits: the Mac mini's,
2026-12-28, but for Nine Dragon (its folder left the Mac mini on 12-26)
and the two Nalati side rooms, which are the MacBook's. Shots are
screenshots on that machine's disk.

| Clean room   |    Code |  Tests |  Files |  Shots | Commits |
|--------------|--------:|-------:|-------:|-------:|--------:|
| nalati       | 147,829 | 26,079 |  2,926 |      0 |   1,476 |
| showcase     | 158,896 | 16,160 |  2,656 |  2,084 |   1,137 |
| brasscap     | 278,975 |      0 |  5,597 |      0 |   4,279 |
| driftwood    | 106,493 | 18,393 |  6,288 |    315 |     761 |
| nine-dragon  | 300,570 | 54,686 | 13,856 |      0 |   6,921 |
| mossgate     |  76,810 |      0 |  9,733 |    222 |   1,473 |
| pine-hollow  |  71,902 |  9,888 |  2,176 |      0 |     644 |
| signal-dunes | 140,267 |      0 |  2,186 |    301 |   1,317 |
| sky-reach    | 137,615 | 24,940 |  2,400 |  3,724 |     818 |
| nalati-horse |   8,734 |      0 |    174 |      0 |       8 |
| nalati-rider |   5,435 |      0 |     99 |      0 |      21 |
| **total**    | 1,433,526 | 150,146 | 48,091 |  6,646 |  18,855 |

## Spend

The machine columns are Fable $.

| Clean room   |   macbook |  mac-mini | Fable $ | Opus $ | $ per kLOC |
|--------------|----------:|----------:|--------:|-------:|-----------:|
| nalati       |     1,174 |       301 |   1,475 |  1,892 |       10.0 |
| showcase     |         0 |     1,214 |   1,214 |    630 |        7.6 |
| brasscap     |         0 |     1,101 |   1,101 |  3,137 |        3.9 |
| driftwood    |       558 |       152 |     710 |  1,343 |        6.7 |
| nine-dragon  |         0 |       627 |     627 | 15,476 |        2.1 |
| mossgate     |         0 |       532 |     532 |    606 |        6.9 |
| pine-hollow  |         0 |       471 |     471 |    551 |        6.6 |
| signal-dunes |         0 |       244 |     244 |    111 |        1.7 |
| sky-reach    |         0 |       211 |     211 |    104 |        1.5 |
| **total**    |     1,732 |     4,854 |   6,586 | 23,849 |        4.6 |

## Time

| Clean room   | Wall h | Agent h | Fable agent h | Fable turns | Prompts |
|--------------|-------:|--------:|--------------:|------------:|--------:|
| nalati       |   56.1 |   197.0 |          67.2 |      11,014 |     214 |
| showcase     |   28.8 |   102.5 |          59.9 |       8,173 |      72 |
| brasscap     |   57.7 |   366.5 |          53.5 |       7,590 |     106 |
| driftwood    |   28.7 |   157.4 |          34.2 |       5,359 |      53 |
| nine-dragon  |  129.2 | 1,929.9 |          30.4 |       4,189 |     370 |
| mossgate     |   19.8 |    63.0 |          20.1 |       4,025 |      26 |
| pine-hollow  |   20.4 |    56.7 |          22.0 |       3,276 |      21 |
| signal-dunes |   15.9 |    23.9 |          17.4 |       1,566 |      28 |
| sky-reach    |   13.3 |    19.2 |          13.3 |       1,449 |      18 |
| **total**    |  369.8 | 2,916.1 |         318.0 |      46,641 |     908 |

## Tokens

| Clean room   | Fable Mtok | Fable out Mtok | Opus Mtok | Opus out Mtok |
|--------------|-----------:|---------------:|----------:|--------------:|
| nalati       |    2,384.0 |           13.8 |   5,604.3 |          19.9 |
| showcase     |    1,843.2 |           11.7 |   1,872.1 |           6.3 |
| brasscap     |    1,654.3 |           10.0 |   7,163.2 |          35.3 |
| driftwood    |    1,187.4 |            6.7 |   3,226.5 |          15.6 |
| nine-dragon  |      928.2 |            6.3 |  34,813.5 |         177.4 |
| mossgate     |      935.4 |            3.9 |   1,738.3 |           7.1 |
| pine-hollow  |      752.3 |            3.8 |   1,485.6 |           7.1 |
| signal-dunes |      355.8 |            2.3 |     209.6 |           2.2 |
| sky-reach    |      336.2 |            1.8 |     206.6 |           1.9 |
| **total**    |   10,376.7 |           60.5 |  56,319.8 |         272.6 |

Both machines, from their own transcripts.

## Codex

Astra and Sol at list price, and each room's share of the Codex weekly
meter, from `codex-usage.py`, both machines. 100% of a Codex week is
about $1,513 at list. The clean rooms' 677% is most of the meter's 826%
since 11-25: 135% went to Codex in other repos and 14% to use neither
machine saw (the web or a third device). The Showcase's V4 ran on the
Mac mini on gpt-6.3-astra, 12-26 to 12-27: $2,717 and 1.29 weeks, its
24 folders of blind playtests and critics included. Per machine, and
the runs, are in [fable-usage.md](fable-usage.md).

| Clean room   | Astra $ | Sol $ | Codex % | Codex Mtok | Agent h | Prompts |
|--------------|--------:|------:|--------:|-----------:|--------:|--------:|
| showcase     |   3,302 |     6 |  204.6% |    5,937.3 |   138.4 |     152 |
| nine-dragon  |   1,518 |   121 |   86.3% |    3,353.1 |    87.8 |     104 |
| signal-dunes |   1,371 |   238 |   85.5% |    4,231.8 |    65.6 |      76 |
| brasscap     |   1,311 |     1 |   60.6% |    2,380.3 |    72.0 |      17 |
| sky-reach    |     948 |   257 |   69.7% |    3,600.2 |    61.2 |      62 |
| mossgate     |     887 |   300 |  122.6% |    4,092.1 |    73.0 |      51 |
| pine-hollow  |     422 |     0 |   32.9% |      708.6 |    18.0 |      35 |
| nalati       |      23 |    44 |    6.5% |      358.5 |     6.8 |      15 |
| driftwood    |      58 |     2 |    8.0% |       67.2 |     4.6 |       0 |
| **total**    |   9,840 |   969 |  676.6% |   24,729.0 |   527.3 |     512 |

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
- **Sonnet** isn't in the tables: $22 in Nalati, $4 in Nine Dragon.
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
- **Other folders.** Nine Dragon's row takes in the Mac mini's
  `nine-dragon-v2-plan` folder (4 sessions, 12-22). `driftwood-astra-1` has no transcripts of its own.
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
