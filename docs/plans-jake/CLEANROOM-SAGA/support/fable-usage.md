# Fable usage per clean room

> Written by: Claude. Snapshot taken 2026-12-04 17:30 UTC. Since
> the 12-03 snapshot only Mossgate and Pine Hollow (their round-2
> re-shoots) used more Fable: $693 between them. To refresh
> it, run `python3 -I fable-usage.py` (it's in this folder) on the
> Mac mini and paste the table in. Every new agent session on the Mac mini
> prints the running total as one line
> (`.agents/hooks/fable-usage.sh`).

Jake, 2026-11-29: *"we used 100% of the fable of two accounts, plus
one fable reset, so like 3 weeks worth of fable in wall clock week
and its all on this machine"*, then *"we are at 15% of the fable
weekly btw"* and *"so it adds up to 315%"*. He asked how much of the
weekly Fable allowance each clean-room session used, and how many
Fable dollars.

| Clean room   | Fable $ | % of a week | Opus $ | Fable from–to (UTC) |
|--------------|---------|-------------|--------|---------------------|
| showcase     |   1,174 |        196% |    583 | 11-25 → 12-03       |
| brasscap     |   1,101 |        183% |    378 | 11-30 → 12-03       |
| mossgate     |     533 |         89% |    597 | 11-30 → 12-04       |
| pine-hollow  |     471 |         79% |    551 | 11-30 → 12-04       |
| nalati       |     301 |         50% |    152 | 11-27 → 11-30       |
| signal-dunes |     244 |         41% |    111 | 11-27 → 11-30       |
| sky-reach    |     211 |         35% |    104 | 11-27 → 11-30       |
| driftwood    |     152 |         25% |     91 | 11-27 → 11-30       |
| nine-dragon  |      86 |         14% |     30 | 11-30 → 11-30       |
| **total**    |   4,273 |        712% |  2,596 |                     |

One weekly Fable allowance taken as $600 at list price (Jake,
2026-11-30: *"lets assume its like 600$"*).

## How it's counted

- **Source:** the Claude Code transcripts on the Mac mini, under
  `~/.claude/projects/-Users-jakeverbaten-projects-game-demos-<zone>-clean-room/`,
  subagent transcripts included. Each zone is one Fable session. Every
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
- **Not counted:** Fable used outside the clean-room folders. The only
  such use on this machine is $21 in project-wildshard-meta on 11-17
  and 11-18, a week earlier.
