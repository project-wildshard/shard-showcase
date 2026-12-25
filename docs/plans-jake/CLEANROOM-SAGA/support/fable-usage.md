# Fable usage per clean room

> Written by: Claude. Two machines, added up: the Mac mini's snapshot
> and the MacBook's, both 2026-12-25, about 17:45 UTC. Each
> machine saves its own,
> `stats/<machine>.csv`, with `python3 -I cleanroom-stats.py --save`. To
> refresh this table, run that on each machine, then
> `python3 -I fable-usage.py` (both are in this folder) and paste the
> table in. Every new agent session prints the running total, all
> machines, as one line (`.agents/hooks/fable-usage.sh`).

Jake, 2026-11-29: *"we used 100% of the fable of two accounts, plus
one fable reset, so like 3 weeks worth of fable in wall clock week
and its all on this machine"*, then *"we are at 15% of the fable
weekly btw"* and *"so it adds up to 315%"*. He asked how much of the
weekly Fable allowance each clean-room session used, and how many
Fable dollars.

| Clean room   |   mac-mini |    macbook | Fable $ | % of a week |
|--------------|-----------:|-----------:|--------:|------------:|
| nalati       |        301 |      1,174 |   1,475 |        246% |
| showcase     |      1,214 |          0 |   1,214 |        202% |
| brasscap     |      1,101 |          0 |   1,101 |        183% |
| driftwood    |        152 |        558 |     710 |        118% |
| nine-dragon  |        627 |          0 |     627 |        105% |
| mossgate     |        532 |          0 |     532 |         89% |
| pine-hollow  |        471 |          0 |     471 |         79% |
| signal-dunes |        244 |          0 |     244 |         41% |
| sky-reach    |        211 |          0 |     211 |         35% |
| **total**    |      4,854 |      1,732 |   6,586 |       1098% |

One weekly Fable allowance taken as $600 at list price (Jake,
2026-11-30: *"lets assume its like 600$"*). Measured since on the
accounts' own meters: $558 fills Fable's weekly limit, and the rooms
filled it 11.8 times over. Weeklies per room, Opus included, are in
[cleanroom-stats.md](cleanroom-stats.md#at-a-glance).

## Codex: Astra and Sol

Jake, 2026-12-13: *"basically whatever your doign to measure fable &
opus claude usage, we need to do something ismilar for measuring astra
& sol codex sessions"*; 2026-12-15: *"merge the macbook & mini totals
correctly"*, *"for both claude & codex"*. `python3 -I codex-usage.py`
prints these, both machines' rollouts since 11-25 (the first clean
room), as of 2026-12-25. The machine columns are Codex $.
Jake, 2026-12-17: *"we worked on that 8th zone with astra ( update
claude & codex ) stats"*: Sky Reach's V2, the eighth room past V1.

| Clean room         | mac-mini |  macbook | Astra $ | Sol $ | Week % |
|--------------------|---------:|---------:|--------:|------:|-------:|
| nine-dragon        |    1,635 |        4 |   1,518 |   121 |  86.3% |
| signal-dunes       |        0 |    1,610 |   1,371 |   238 |  85.5% |
| brasscap           |        7 |    1,304 |   1,311 |     1 |  60.6% |
| sky-reach          |    1,205 |        0 |     948 |   257 |  69.7% |
| mossgate           |    1,187 |        0 |     887 |   300 | 122.6% |
| showcase           |      591 |        0 |     586 |     6 |  75.4% |
| pine-hollow        |      164 |        0 |     164 |     0 |  21.0% |
| nalati             |        0 |       67 |      23 |    44 |   6.5% |
| driftwood          |        0 |       60 |      58 |     2 |   8.0% |
| (not a clean room) |      192 |    1,260 |     757 |   696 | 134.4% |
| (not in rollouts)  |        0 |        0 |       0 |     0 |  14.0% |
| **total**          |    4,983 |    4,305 |   7,622 | 1,665 | 684.0% |

Per machine. The Mac mini:

| Clean room         | Runs | Wall h | Agent h | Astra # |  Sol # | Prompts |
|--------------------|-----:|-------:|--------:|--------:|-------:|--------:|
| nine-dragon        | 1,056 |   35.9 |    86.7 |  20,585 |  4,585 |     104 |
| sky-reach          |   13 |   20.0 |    61.2 |  11,632 |  8,066 |      86 |
| mossgate           |   36 |   27.9 |    73.0 |  11,771 | 10,153 |     115 |
| showcase           |   63 |   24.2 |    31.1 |   6,558 |    526 |     123 |
| pine-hollow        |    3 |    7.9 |     8.0 |   1,912 |      0 |       1 |
| brasscap           |   32 |    0.3 |     0.8 |     140 |      0 |       0 |
| (not a clean room) |  141 |    6.3 |    13.1 |   2,093 |    882 |      19 |
| **total**          | 1,344 |  122.5 |   273.9 |  54,691 | 24,212 |     448 |

The MacBook:

| Clean room         | Runs | Wall h | Agent h | Astra # |  Sol # | Prompts |
|--------------------|-----:|-------:|--------:|--------:|-------:|--------:|
| signal-dunes       |    9 |   27.1 |    65.6 |  15,933 |  6,985 |      76 |
| brasscap           |   18 |   14.4 |    71.1 |  15,841 |     32 |      17 |
| nalati             |   46 |    6.4 |     6.7 |     316 |  1,839 |      15 |
| driftwood          |  191 |    2.8 |     4.6 |     942 |    137 |       0 |
| nine-dragon        |   30 |    0.3 |     1.0 |     121 |      0 |       0 |
| (not a clean room) |  781 |   75.1 |   129.7 |   7,240 | 23,603 |      41 |
| **total**          | 1,075 |  126.0 |   278.7 |  40,393 | 32,596 |     149 |

Runs are rollouts (sessions, sub-agent threads and jobs); Astra # and
Sol # are responses.

- **Week % is measured.** Codex records its weekly meter in every
  rollout, so it doesn't need an assumed allowance like Fable's $600.
  Each rise of the meter is shared among the rooms by the Codex $ each
  spent since the last rise. By that measure, 100% of a Codex week is
  about **$1,386** of list-price Codex ($9,288 over the 670% both
  machines' rollouts moved).
- **One meter, both machines.** The two machines are on one Codex
  account and read the same meter (3,594 paired readings agree
  exactly). In 11 hours both ran Codex at once, so meter shared per
  machine and added up would count those rises twice. Each machine
  saves its timeline (`stats/<machine>-codex-spend.csv`, $ per minute
  per room, and `-codex-meter.csv`, the meter's new highs) and the
  meter is shared once over both. Every timeline is rounded the same
  way, so both machines print the same table.
- **(not in rollouts)** is meter that rose with no spend in either
  machine's rollouts: 14%, the web or a third device. Most of the rise
  from 5% is two jumps on 12-15 (22:14 to 22:53 UTC, 6% to 12%, and
  on to 15% by 00:20) that neither machine's rollouts show. Each
  machine alone left 42% to 46% unexplained, the other machine's runs.
- **(not a clean room)** is Codex in shard-showcase, shard-format,
  engine and other repos: mostly Sol lanes.
- **Dollars and meter disagree by room.** Driftwood's $60 moved 8.0%,
  Nine Dragon's $1,638 86.3%, Brasscap's $1,312 60.6%, Signal Dunes'
  $1,610 85.5%, Sky Reach's $1,205 69.7% and Mossgate's
  $1,187 122.6%. The meter doesn't track list price exactly, so read
  both. Signal Dunes and Sky Reach, both on gpt-6.3-astra, took about
  $1,750-1,860 per 100%; the Showcase and Pine Hollow, on Astra 6.2,
  about $780.
- **Nine Dragon** is Codex sessions in its folder on the Mac mini
  ($1,197 of Astra on 12-20 alone) and about 1,000 small jobs from its
  Claude sessions. **Brasscap** is 18 runs on the MacBook.
- **Driftwood** is 191 small jobs from its Claude sessions: 151 for V2
  (concept-art targets, textures, look-loop gap lists, plus the
  `driftwood-astra-1` folder) and 40 for V3 on 12-22, Astra and Sol. **Signal Dunes** is one Codex TUI session
  on gpt-6.3-astra with Sol sub-agents, and so is **Sky Reach**'s V2,
  on the Mac mini (13 runs, 12-16 18:55 to 12-17 15:36 UTC, meter 20%
  to 90%). **Nalati** is Codex helpers to
  its Claude session: in the room and look-loop jobs from scratch
  folders. On the Mac mini, **Mossgate** and **the Showcase** ran
  Codex beside their Claude sessions (the Showcase from 12-01, Mossgate
  mostly on 12-06), and **Pine Hollow** one Astra batch on 12-04.

## Last 24 hours on the MacBook

Jake, 2026-12-13: *"update it based on usage on this macbook in the
last 24 hours for both claude & codex, theres the signal dunes and
nalati cleanroom work"*. Window: 2026-12-12 10:33 to 2026-12-13 10:33
UTC, both runs still going. `python3 -I recent-usage.py [hours]`
prints these.

| Clean room   | Fable $ | Opus $ | Sonnet $ | Claude $ | Fable % |
|--------------|--------:|-------:|---------:|---------:|--------:|
| nalati       |     541 |    417 |       20 |      978 |     90% |
| signal-dunes |       0 |      0 |        0 |        0 |      0% |
| **total**    |     541 |    417 |       20 |      978 |     90% |

| Clean room         | Astra $ | Sol $ | Codex % |  Mtok | Agent h | Prompts |
|--------------------|--------:|------:|--------:|------:|--------:|--------:|
| signal-dunes       |      46 |     7 |    2.8% | 112.2 |     3.2 |      26 |
| nalati             |      21 |     7 |    4.2% |  56.3 |     3.0 |      14 |
| **total**          |      67 |    14 |    7.0% | 168.5 |     6.2 |      40 |

Nalati ran on Claude, with Codex helpers; Signal Dunes ran on Codex
alone, from 09:08 UTC today. Fable % is Fable $ over $600; Codex % is
the room's share of the Codex weekly meter (0% at 12-12 13:30, 7% now;
it resets 2026-12-19 04:48 UTC).

## How it's counted

- **Source:** each machine's Claude Code transcripts, under
  `~/.claude/projects/-Users-<user>-projects-game-demos-<zone>-clean-room/`,
  subagent transcripts included. Each machine's tally is saved in
  `stats/<machine>.csv` and the files add up; Opus $ is in
  [cleanroom-stats.md](cleanroom-stats.md). Every
  assistant message is counted once, by its message id.
- **Dollars** are API list price for each message's usage: Fable 5.2
  at $8 input, $40 output, $16 per 1h cache write and $0.20 cache read
  per MTok; Opus 5.5 and 5.6 at $4, $20, $8 and $0.20 (Anthropic's
  price page, checked 2026-12-22). These are list-price
  equivalents, not what the subscription bills.
- **% of a week** is each session's Fable $ ÷ $600, the value Jake
  settled on for one weekly allowance (measured since: $558). The transcripts don't record the
  meter, so the $600 comes from two checks that agree: Jake's meter
  read 315% in all on 11-29 (two accounts used up, one reset used
  up, 15% of the current week), and the $1,878 counted then ÷ 3.15 ≈
  $596; and the Showcase run
  hit 100% at about $580
  ([cleanroom-research.md](cleanroom-research.md) §2). The script
  takes another value as an argument (`fable-usage.py 580`). It
  assumes the meter tracks list-price dollars.
- **The Showcase** ran Fable for about 24 hours (11-25 07:48 to 11-26
  08:03 UTC). It went through the first allowance at about $580 and
  kept going on the next one.
- **Codex** comes from `~/.codex/sessions` (`.jsonl` and `.jsonl.zst`),
  sub-agent threads included. Each response is counted once, by the
  `response_id` in its `token_usage_record`, and priced at OpenAI's
  standard list price per MTok: Astra (gpt-6.2 and gpt-6.3) $8 input,
  $0.40 cached input, $40 output; Sol $2, $0.10, $10 (gpt-6-sol's cached input is $0.20). Output includes
  reasoning. codex-auto-review has no price and counts tokens only. A
  rollout belongs to the clean room it ran in; a scratch-folder job to
  the room in that folder's path, else the room whose Claude transcripts
  name it most (until 2026-12-25 it was the first by alphabet, which
  gave Driftwood's jobs to Brasscap once Brasscap quoted them). Hours, turns and
  prompts are counted as for Claude; prompts are typed into a Codex TUI
  session only, never a job's brief.
- **Not counted:** Fable used outside the clean-room folders. The only
  such use on the Mac mini is $21 in project-wildshard-meta on 11-17
  and 11-18, a week earlier.
