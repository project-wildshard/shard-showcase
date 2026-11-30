# Fable usage per clean room

> Written by: Claude. Snapshot taken 2026-11-30 00:56 UTC, while
> Nalati, Signal Dunes, Sky Reach, Driftwood and Pine Hollow were
> still building. To refresh it, run `python3 -I fable-usage.py` (it's
> in this folder) on the Mac mini and paste the table in.

Jake, 2026-11-29: *"we used 100% of the fable of two accounts, plus
one fable reset, so like 3 weeks worth of fable in wall clock week
and its all on this machine"*. He asked how much of the weekly Fable
allowance each clean-room session used, and how many Fable dollars.

| Clean room   | Fable $ | % of a week | Opus $ | Fable from–to (UTC) |
|--------------|---------|-------------|--------|---------------------|
| showcase     |   1,099 |        180% |    583 | 11-25 → 11-26       |
| nalati       |     261 |         43% |    126 | 11-27 → 11-30       |
| signal-dunes |     215 |         35% |    111 | 11-27 → 11-30       |
| sky-reach    |     164 |         27% |     84 | 11-27 → 11-30       |
| driftwood    |      92 |         15% |     86 | 11-27 → 11-30       |
| pine-hollow  |       3 |          0% |      0 | 11-30 → 11-30       |
| **total**    |   1,834 |        300% |    990 |                     |

One weekly Fable allowance ≈ $611 at list price.

## How it's counted

- **Source:** the Claude Code transcripts on the Mac mini, under
  `~/.claude/projects/-Users-jakeverbaten-projects-game-demos-<zone>-clean-room/`,
  subagent transcripts included. Each zone is one Fable session. Every
  assistant message is counted once, by its message id.
- **Dollars** are API list price for each message's usage: Fable 5.2
  at $8 input, $40 output, $16 per 1h cache write and $0.20 cache read
  per MTok; Opus 5.5 at $4, $20, $8 and $0.20. These are list-price
  equivalents, not what the subscription bills.
- **% of a week** is an estimate, because the transcripts don't record
  allowance %. It takes Jake's three weeks (two accounts used up, plus
  one reset) as all clean-room Fable use, so one week is the total
  divided by 3, about $611. That agrees with Jake's figure from the
  Showcase run: 100% of a week was about $580
  ([cleanroom-research.md](cleanroom-research.md) §2). Measured against
  $580, every share is about 5% higher (Showcase 190%).
- **The Showcase** ran Fable for about 24 hours (11-25 07:48 to 11-26
  08:03 UTC). It went through the first allowance at about $580 and
  kept going on the next one.
- **Not counted:** Fable used outside the clean-room folders. The only
  such use on this machine is $21 in project-wildshard-meta on 11-17
  and 11-18, a week earlier.
