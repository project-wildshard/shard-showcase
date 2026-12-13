# Fable usage per clean room

> Written by: Claude. Two machines, added up: the Mac mini's last
> snapshot (2026-12-04 17:30 UTC; it's powered down) and the MacBook's
> (2026-12-13 10:33 UTC). Each machine saves its own,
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
| showcase     |      1,174 |          0 |   1,174 |        196% |
| brasscap     |      1,101 |          0 |   1,101 |        184% |
| nalati       |        301 |        541 |     842 |        140% |
| driftwood    |        152 |        558 |     710 |        118% |
| mossgate     |        533 |          0 |     533 |         89% |
| pine-hollow  |        471 |          0 |     471 |         78% |
| signal-dunes |        244 |          0 |     244 |         41% |
| sky-reach    |        211 |          0 |     211 |         35% |
| nine-dragon  |         86 |          0 |      86 |         14% |
| **total**    |      4,273 |      1,099 |   5,372 |        895% |

One weekly Fable allowance taken as $600 at list price (Jake,
2026-11-30: *"lets assume its like 600$"*).

## Codex: Astra and Sol

Jake, 2026-12-13: *"basically whatever your doign to measure fable &
opus claude usage, we need to do something ismilar for measuring astra
& sol codex sessions"*. `python3 -I codex-usage.py` prints these, from
the MacBook's Codex rollouts since 11-25 (the first clean room), as of
2026-12-13 10:35 UTC. The Mac mini's Codex (Pine Hollow's and
Mossgate's Astra batches, 12-03 and 12-04) is on its own disk and isn't
here.

| Clean room         | Astra $ | Sol $ | Codex $ | % of a week |  Mtok |
|--------------------|--------:|------:|--------:|------------:|------:|
| signal-dunes       |      49 |     8 |      58 |        2.8% |   125 |
| driftwood          |      51 |     1 |      52 |        6.8% |    58 |
| nalati             |      21 |     7 |      28 |        4.2% |    56 |
| (not a clean room) |      44 |   629 |     672 |       82.2% | 4,472 |
| (not in rollouts)  |       0 |     0 |       0 |       46.0% |     0 |
| **total**          |     165 |   644 |     810 |      142.0% | 4,712 |

| Clean room         | Runs | Wall h | Agent h | Astra # |  Sol # | Prompts |
|--------------------|-----:|-------:|--------:|--------:|-------:|--------:|
| signal-dunes       |    4 |    1.5 |     3.3 |     564 |    217 |      26 |
| driftwood          |  151 |    2.1 |     3.7 |     868 |     32 |       0 |
| nalati             |   28 |    2.9 |     3.0 |     274 |    404 |      14 |
| (not a clean room) |  744 |   48.5 |    90.9 |     513 | 21,292 |      20 |
| **total**          |  927 |   55.0 |   100.9 |   2,219 | 21,945 |      60 |

Runs are rollouts (sessions, sub-agent threads and jobs); Astra # and
Sol # are responses.

- **% of a week is measured.** Codex records its weekly meter in every
  rollout, so it doesn't need an assumed allowance like Fable's $600.
  Each rise of the meter is shared among the rooms by the Codex $ each
  spent since the last rise. By that measure, 100% of a Codex week is
  about **$843** of list-price Codex ($810 over the 96% the MacBook's
  rollouts moved).
- **(not in rollouts)** is meter that rose with no MacBook spend to
  explain it: 3% to 45% on 12-04, while the Mac mini ran its Astra
  batches, and 48% to 55% on 12-05 to 12-06.
- **(not a clean room)** is Codex in shard-showcase, shard-format,
  engine and other repos: mostly Sol lanes.
- **Dollars and meter disagree by room.** Driftwood's $52 moved 6.8%,
  Signal Dunes' $58 only 2.8% (its run is hours old and mostly cache
  reads). The meter doesn't track list price exactly, so read both.
- **Driftwood** is 151 small Astra jobs from its Claude session:
  concept-art targets, textures, look-loop gap lists, plus the
  `driftwood-astra-1` folder. **Signal Dunes** is one Codex TUI session
  on gpt-6.3-astra with Sol sub-agents. **Nalati** is Codex helpers to
  its Claude session: 19 in the room, 7 look-loop jobs from a scratch
  folder.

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
  per MTok; Opus 5.5 at $4, $20, $8 and $0.20. These are list-price
  equivalents, not what the subscription bills.
- **% of a week** is each session's Fable $ ÷ $600, the value Jake
  settled on for one weekly allowance. The transcripts don't record the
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
  $0.40 cached input, $40 output; Sol $2, $0.10, $10. Output includes
  reasoning. codex-auto-review has no price and counts tokens only. A
  rollout belongs to the clean room it ran in; a scratch-folder job to
  the room whose Claude transcript names that folder. Hours, turns and
  prompts are counted as for Claude; prompts are typed into a Codex TUI
  session only, never a job's brief.
- **Not counted:** Fable used outside the clean-room folders. The only
  such use on the Mac mini is $21 in project-wildshard-meta on 11-17
  and 11-18, a week earlier.
