# Fable usage per clean room

> Written by: Claude. Two machines, added up: the Mac mini's last
> snapshot (2026-12-04 17:30 UTC; it's powered down) and the MacBook's
> (2026-12-13 10:00 UTC). Each machine saves its own,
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
| nalati       |        301 |        505 |     806 |        134% |
| driftwood    |        152 |        558 |     710 |        118% |
| mossgate     |        533 |          0 |     533 |         89% |
| pine-hollow  |        471 |          0 |     471 |         78% |
| signal-dunes |        244 |          0 |     244 |         41% |
| sky-reach    |        211 |          0 |     211 |         35% |
| nine-dragon  |         86 |          0 |      86 |         14% |
| **total**    |      4,273 |      1,063 |   5,336 |        889% |

One weekly Fable allowance taken as $600 at list price (Jake,
2026-11-30: *"lets assume its like 600$"*).

## Last 24 hours on the MacBook

Jake, 2026-12-13: *"update it based on usage on this macbook in the
last 24 hours for both claude & codex, theres the signal dunes and
nalati cleanroom work"*. Window: 2026-12-12 09:59 to 2026-12-13 09:59
UTC, both runs still going. `python3 -I recent-usage.py [hours]`
prints these tables.

Claude, at list price. Fable % is Fable $ over a $600 week.

| Clean room   | Fable $ | Opus $ | Sonnet $ | Claude $ | Fable % |
|--------------|--------:|-------:|---------:|---------:|--------:|
| nalati       |     505 |    398 |       20 |      923 |     84% |
| signal-dunes |       0 |      0 |        0 |        0 |      0% |
| **total**    |     505 |    398 |       20 |      923 |     84% |

Codex, in tokens. There's no list price here for its models, so no
dollars. Cached is the share of input read from cache.

| Clean room   | Sessions | Codex Mtok | Cached | Out Mtok |
|--------------|---------:|-----------:|-------:|---------:|
| nalati       |       26 |       54.3 |    95% |     0.23 |
| signal-dunes |        4 |       22.9 |    96% |     0.07 |
| **total**    |       30 |       77.2 |    96% |     0.29 |

- **Nalati** ran on Claude: one main session plus its subagents, Fable
  and Opus about evenly. Its 26 Codex sessions were helpers: 19 in the
  room (gpt-6.2-sol and gpt-6.2-astra, plus codex-auto-review), and 7
  look-loop jobs (target painting, gap lists) in a scratch folder that
  the Nalati Claude session started.
- **Signal Dunes** ran on Codex alone: the V2 remaster, started
  2026-12-13 09:08 UTC, on gpt-6.3-astra (20.7 Mtok) and gpt-6.2-sol
  (2.2 Mtok). It has no Claude transcripts.
- **Codex weekly meter:** 0% at 12-12 13:30 to 5% at 12-13 09:59 UTC,
  for both rooms together (the account's whole meter: no other Codex
  ran on this machine in the window); it resets 2026-12-19 04:48 UTC. Split by
  tokens, that's about 3.5% Nalati and 1.5% Signal Dunes.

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
- **Codex** is in the last-24-hours section only, in tokens and its
  weekly meter: each rollout under `~/.codex/sessions`, its
  `token_count` events' `last_token_usage`. A session belongs to the
  room it ran in; a scratch-folder job belongs to the room whose
  Claude transcript names that folder.
- **Not counted:** Fable used outside the clean-room folders. The only
  such use on the Mac mini is $21 in project-wildshard-meta on 11-17
  and 11-18, a week earlier.
