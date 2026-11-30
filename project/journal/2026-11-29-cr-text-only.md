# CR goes text only

Jake, asked what CR and ZC wait on: *"i think i already said concept
art is skimmed and we are doing text prompt cleanrooms only"*. He had,
in D40 on 11-26, but only ZC was updated then. CR4 still waited on
picks of the nine Brasswick candidates, CR1 and CR5 still pointed at
three concept images, and the saga's state line still said ZC3.

- CR4 is struck through as dropped by D40. The nine candidates stay in
  `support/showcase/candidates/` because this session didn't make them.
- CR1's style target and CR5's restyle brief are now in words, aimed
  at the 19ab orange-and-grey look, with no `concept/` folder.
- The saga master's state, its look rule and its phase notes lose the
  concept images. Its state now notes that Signal Dunes, Nalati, Sky
  Reach and Driftwood have Fable builds in game-demos (101, 197, 96
  and 52 commits) and none is audited yet.

Then Jake answered in one batch: keep the candidates as a record, with
image 1 of each set picked (record only, not a target). Hold CR1 and
CR2. The four built zones are still building, so no audits yet, and he
does the next four descriptions himself. The format site is fine for now.

The push was red on main itself: `staged-check-tree.test.mjs` failed
with "Invalid package.json in ../../../package.json". The cause is
corepack's pnpm shim, which walks up to the nearest package.json with a
`packageManager` field. The fixture had none, so from the gate copy
under `tmp/push-gate/` the walk reached the root package.json that the
test breaks on purpose. The fixture now pins `packageManager` from the
real package.json. The real repo was never affected because it pins one.

Jake on what comes next: *"we cant continue the format stuff until the
cleanrooms are done"*. That gate is now in the saga state line, so no
agent proposes phase 2 or 3 work early. The only next steps are his
zone builds and descriptions.

Jake asked how much Fable each clean room used. The transcripts on the mini
give it at list price: $1,834 of Fable in total, $1,099 of it the Showcase
(about 24 h). His "three weeks of Fable" puts a week near $611, which
matches the $580 he quoted for the Showcase's first 100%. It lives in
`CLEANROOM-SAGA/support/fable-usage.md`, with a re-runnable `fable-usage.py` beside it.

Jake: the current week is at 15%, so it adds up to 315%. The usage file now
divides by 3.15 (a week is about $596, even closer to his $580), and the script
defaults to 3.15.

Jake: *"lets assume its like 600$"*. The usage file and script now use a fixed
$600 week instead of dividing his 315% by 3.15. The total comes out at 314%.

On the way out: claimed A20 (test fix) and A21 (Fable usage) as done, and
made the ZC state line say which runs are building and that audits wait for
Jake.
