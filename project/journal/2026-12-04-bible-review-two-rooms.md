# The graphics bible after Mossgate and Pine Hollow (2026-12-04)

- Jake asked for a review of the first two rooms remastered from the
  experimental bible, including the Codex "astra" sessions and every
  subagent, and for the bible to be as good as it can be before the
  other five rooms (A37).
- The material was huge: two Fable leads (820 MB and 596 MB of
  session log), 44 lanes, four Codex runs (one of them 305 MB) and
  about 890 room commits. A digest script cut it to about 10 MB of
  readable text; seven Opus reviewers each took one slice (lead, lanes
  or repo per room, plus Codex) against one brief. Subagents can't
  write report files here, so their final messages were saved from the
  task logs.
- The striking finding: the bible's techniques mostly held where they
  were used, but its process fell apart after about two hours in both
  rooms. One Fable session was building, judging and keeping the books
  at once (Jake's "graphics fable only" rule), so receipts, the critic
  and the plan rows lapsed. Jake's target-mockup loop, which the
  bible forbade, ran anyway and tuned light to generated pictures: Pine
  Hollow's fog swung three times in six hours. Mossgate's "blind
  critic" was the same Codex session that painted the targets and was
  told what got fixed.
- The biggest technique gaps were a stylised look (Mossgate invented
  a depth-only ink line, now §10.12) and a WebGL cost path (Pine
  Hollow's per-instance and per-cascade culling, 4.53M to 1.90M
  triangles with no pixel changed, now §1.4b). Codex's engine batches
  produced the best render-base work: a WebGL warm-up (3 s to 38 ms)
  and a resize that waits on a GPU fence.
- Jake picked, before stepping away: the target loop becomes core with
  guardrails (§11.9: registered edits, form not light numbers, fixed
  proof cameras, painter never scores), and staffing is his rule plus
  up to two Fable look lanes (§11.3). §11 was rewritten around those;
  the rest went in as entries, traps and second-room values.
- room-copy.mjs missed two-word room names wrapped across a line
  ("Pine\nHollow") and would have leaked them into other rooms; fixed.
