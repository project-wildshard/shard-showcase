# Clean-room plans, audited against the rooms

> Written by: Claude

Jake asked why the media plan showed zero rows in the Herdr UI, then
for an audit of the zone and Showcase clean-room plans.

**Zero rows.** The dotfiles `plans` mod reads rows from three shapes
only: a table whose first header is Row, # or ID and that has a
Work-like column, a `- [ ] **ID …**` checklist, or a `**Progress:**`
line. The media plan wrote its rows as `### CM1` headings, and its one
`| Row | Room | Special work |` table has no Work column, so the mod
found nothing. It now has a `| Row | Work | State |` table at the top
of its Rows, as the write-plan skill asks. Run through the mod's own
`parsePlan`, it reads 2 of 10. ZC-F in the zone plan still isn't
counted: the mod wants letters then digits.

**What had drifted:**

- The zone plan still said five rooms were building and Jake writes
  three descriptions himself. All eight descriptions are final, six
  rooms have a V1 a bot plays to the boss, and Mossgate and Brasscap
  are still building. It now has a table of where each room stands.
- D33's pilot-then-one-at-a-time and D34's "no GitHub" no longer
  match: the rooms ran side by side and all eight are on GitHub. I
  left `decisions.md` alone and put both under Open decisions.
- No room has been played on a real phone or audited. Every room's own
  `NEXT.md` says so first.
- The Showcase plan hadn't moved since 11-29. Its seam named an agent
  (`t14`) that is long gone, and CR5 still waited on a pilot that was
  overtaken. Its state is now "held".
- Signal Dunes is 9 commits ahead of `origin` with an uncommitted
  description edit. That is Jake's; I noted it and touched nothing.

## Later: D33 and D34 amended

Jake said to amend both. Each keeps its text and gains a dated line:
D33's pilot order was overtaken and its done-when stands; D34's "no
GitHub" held only at hand-off. The zone plan's open decision on them
is gone.

Ask receipt claimed late, at exit: A26, done.
