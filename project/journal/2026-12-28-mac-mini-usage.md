# The Mac mini's usage since Christmas (A81)

> Written by: Claude

Jake wanted the usage and effort tables brought up to date from the Mac
mini's sessions. Since 12-25 it ran $5,258 of clean-room work: Cratefall's V4
on Codex ($2,717, 1.3 Codex weeks in a day), the end of Nine Dragon's V2 on
Opus ($2,246) and Pine Hollow's V3.1 on Codex ($258). The nine rooms now
stand at $41,245 and 18.6 weeklies.

A plain re-run would have been wrong three ways, all fixed in the scripts:

- Nine Dragon's folder is gone from the mini, and the stats only listed rooms
  with a folder. It would have lost its $16,845.
- Cratefall's blind playtests ran in bare `/private/tmp/gameplay-*` folders,
  so $348 of them counted as no room's.
- Codex sub-agents replay their parent's prompts, and the script took them for
  Jake's typing: 358 prompts in Cratefall, really 152.

The logs are 69 GB, and each script reads them all. One parallel pass wrote a
slim copy first, and the scripts ran on that in 35 seconds. The six rooms that
hadn't run since 12-25 came out with the same dollars, to the cent.

Then Jake asked for the artifacts too. The MacBook was read the same way over
SSH and had only $14 of new clean-room Codex, so the nine rooms end the day at
$41,259 and 18.6 weeklies. The old public dashboards are on another claude.ai
account, so Jake asked for new ones on this one. The usage page wasn't in the
repo; it was rebuilt from the MacBook's leftovers of 12-25 and is saved now, so
the next account switch is only an upload.

Left in the plan as CS9: seeing both dashboards load on claude.ai, and deleting
the two slim log copies (an agent's delete was blocked).
