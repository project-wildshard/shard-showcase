# RA4: the remaster manual, read cold

> Written by: Claude (RA4 lane, Opus), 2026-12-03.

> **State:** pass 1, written from the documents alone, before any of
> RA1 to RA3's findings, session logs, room commits or room notes were
> read. Pass 2 (their findings checked against this) is to follow
> below §8 and must not change §8.

Plan: [remaster audit](../../../../../project/archive/2026-12-03-opus-remaster-audit-PLAN.md),
row RA4.

**Cites.** `M:n` is a line of the canonical manual,
`docs/graphics/REMASTER-MANUAL.md` (1,001 lines). The room copies use
the same line numbers (see below). `S:n` is the canonical skill,
`.agents/skills/remaster-room/SKILL.md` (93 lines). `RS:n` is the
room edition of the skill, identical in both rooms (69 lines). `BB:n`
is Brasscap's `docs/REMASTER.md`, `CB:n` Cratefall's. `ML:n` is
`docs/graphics/reference/max-ladders.md`, `EC:n` is
`reference/threejs-ecosystem.md`, `AU:n` the graphics audit. A claim
marked *(inference)* is my reading, not a quote.

**What the rooms were given.** Brasscap at `390b2ef` and Cratefall at
`0386cf2` hold byte-identical copies of the manual (md5 `dedf0a4c`)
and of the room skill (md5 `81db2ac2`). The room manual differs from
the canonical one only in: its State line (M:5-10 becomes "a copy for
this room ... Never edit it here"), J-numbers in place of dates
(M:40, M:43, M:88, M:118, M:860), the D40 pointer (M:116) and the
look-loop sentence (M:296-298, now "Shard-showcase's `look-loop`
skill"). Every line number below holds in the rooms. The room skill
is a real rewrite of the canonical one; §5.3 lists what changed.

## 1. What the manual asks for, in ten lines

1. Intent: climb every ladder to the top browser rung, desktop first,
   then fit the phone to 60 fps without losing a read (M:32-44).
2. Everything is code from a seed; a bake of the room's own code may
   ship; one licensed font is the only outside file (M:45-52, M:276).
3. Order: baseline, declare ten lines, references, cameras (M:300-320).
4. Then stage 0, "Required, and first" (M:125): WebGPURenderer, node
   materials only, a written frame graph, a shared base (M:128-236).
5. Then §7's twelve groups A to L, 92 techniques, on desktop, light
   before surfaces before props before characters (M:321-324).
6. After each group a blind critic names the five worst giveaways;
   fix one or two with a physical cause, re-shoot (M:325-328).
7. Then fit the phone through the phone queue (M:331-334), then a
   before-and-after proof that Jake signs (M:335-337).
8. Done test: two fresh critics in a row name nothing from the hunt
   list (M:329-330), phone 60 fps, Jake signs (M:337; S:85-87).
9. Stop rules: two fix rounds that do not move the board, change the
   approach; three unsigned boards, stop and show Jake (M:339-343).
10. Asset rule: six rounds on one asset, then change method (M:263).

## 2. Is the order buildable?

**Mostly, as a sequence; not as a session.** The eight loop steps
(M:300-337) are a sane order in the abstract, and the skill and both
briefs repeat it (S:70-72, BB:55-56, CB:58-59). Three seams in it do
not hold:

- **Hero views are used before they exist.** Step 1 wants "per hero
  view, which of the six reads fail" (M:302-304) and the phone-tier
  worst view (M:301-302); hero frames are chosen in step 2 and
  composed in technique A2 (M:306-308, M:370-376), and the phone tier
  is defined only by stage 0 (M:147-155). The skill's gate repeats
  the problem (S:37, RS:30-31). A reader either guesses the hero
  views from the media set or does step 2 first *(inference)*.
- **Stage 0 must build what it is choosing between.** §4.1 step 2
  measures "the room's worst hero view with node materials" on the
  phone (M:147-149), which means the §4.2 port (or a spike of it) is
  done before the measurement that decides whether node materials are
  kept. If all three options fail, the room goes back to
  `WebGLRenderer` and `onBeforeCompile` patches (M:156-158, M:204-205)
  and the port is thrown away.
- **Stage 0's done test is most of §7.** §4.1 is done when every one
  of the 14 table pieces is "in use on Full" (M:194-196): cascades,
  probe grid, lightmaps, TRAA/TAAU, GTAO, SSGI, SSR with denoise,
  contact shadows, clustered lights, fog volumes, DoF and motion blur,
  compute particles, the meshlet pipeline, the effects chain
  (M:166-181). Those are the top rungs of B7 to B13, C21, I77, H70,
  E46 and K84. So stage 0 is not a base under §7; it pre-builds half
  of it, before group A's keys and colour script settle how any of
  it should look (M:59-61 says A is built before anything else).

**Is stage 0 sized for one session? No** *(inference, from the
manual's own numbers)*. What it holds:

| Part | Work it implies | Cites |
|---|---|---|
| 4.1 | port to WebGPURenderer; 14 pieces live | M:144, M:194 |
| 4.1 | phone matrix: 3 draw counts, passes, heat | M:149-155 |
| 4.2 | rewrite every lit material as node mats | M:200-209 |
| 4.2 | Brasscap 51 ShaderMaterials, 23 files | BB:27-30 |
| 4.2 | Cratefall 37 ShaderMaterials, 19 files | CB:29-31 |
| 4.3 | both frame lists with measured ms/pass | M:213-220 |
| 4.4 | a package with 12 named modules | M:224-236 |

The research the manual rests on sizes a top rung as "buildable in
three 0.187 in weeks" (ML:31-32) and a hand port of SSR, SSGI or TAA
as "weeks of work each" (ML:1414). The renderer is "experimental"
and costs about twice the CPU per draw (M:136-138, EC:36-39), with an
open WebKit compute hang (EC:197-200). None of that sizing reached
the manual; the manual never says how long anything takes.

**What it blocks.** Everything in §7: "Nothing in §7 is built on a
room's old hand-written shaders" (M:125-126), repeated as the first of
the skill's three rules that "decide most arguments" (S:73-76,
RS:46-49). Briefs repeat it (BB:28-30). The phone fit (M:331) and the
proof (M:335) sit after §7, so a stalled stage 0 blocks the done test
entirely.

**What an agent would do if stage 0 stalls.** The manual gives no
branch for it. Its only fallback is the renderer chain (M:153-158),
which is about phone fps, not about a port that will not finish. Its
stop rules are about boards that do not move (M:339-343), not about
build work. The skill says to fix the manual when a step fails
(S:91-93), and the room copy forbids editing the copy (room M:6)
while the room skill allows it if the source cannot be pushed
(RS:64-69). Four plausible readings *(inference)*: keep porting until
the session ends, because "Required" (M:125) is the strongest word on
the page; read "in use" (M:194) as "switched on" and call it done;
skip ahead and build §7 on the old shaders, leaning on "each
technique is a hint, not a recipe" (M:27); or stop and write it up.
The manual's tone favours the first two.

## 3. Is the done test reachable and measurable?

**The stated test** is three parts: two fresh critics in a row name
nothing from §8 among their five (M:329-330, S:85-86); the phone
worst view holds 60 fps (S:86-87; M:332 adds "for five minutes" and
M:333-334 adds "the phone board shows the same six reads"); and Jake
signs the board (M:337, S:87).

**Who judges.** A critic agent for the first part; the phone queue
for the second (M:101-104); Jake for the third. In an overnight run
Jake is asleep, so the third part cannot close inside the session,
and the stop rule "three boards ... without Jake's sign-off ... mean
stop and show him" (M:340-342) fires early if a critic board counts
as a board (see §4).

**Can a critic loop satisfy it? Structurally, almost never.** The
critic is asked to name "the five worst giveaways" with §8 in hand
(M:325-327). §8 is about 45 symptoms across six reads (M:900-915),
broad enough ("noise of one size", "even spacing", "bare ground
between set pieces", "uniform shininess") that any real frame shows
several. A critic told to name five, given that list, will name five
from it. The test can pass only if the critic is briefed so that it
reports nothing, which rewards steering the critic's prompt rather
than the frame *(inference)*. The manual's own sizing ("the port
scene ... took about 20 such rounds", M:328) is a number of rounds,
not a stopping point, and the loop has no round cap besides the
board stop rule.

**Is it measurable?** The phone part is, if the phone queue is
reachable (M:101-104); otherwise the manual has the session label
numbers "desktop viewport" and leave the phone fit open (M:105-109),
so the done test cannot close on any machine without the phone. The
critic part is countable but stochastic: two critics "in a row" on a
noisy judge make the pass partly luck. Many of the 92 checks are
measurable (pixel percentages at M:397-398, 50 ms input latency at
M:752-753, under six feed lines a minute at M:836), but none of them
is in the done test. Several are judgements ("the hit feels worse",
M:741; "a heavy hit and a light hit feel different", M:803-804).

**Does it reward the right thing?** Partly. Good: fixes need a
physical cause (M:327), colour is never fitted (M:117, M:860), the
lever when stuck is "form and assets, never colour" (M:342-343), and
fixed-camera-only fixes are a cheat (M:113-114). Wrong:

- The critic sees a board of stills, reference over capture
  (M:319-320). Groups G, H and I (motion, combat, camera) are judged
  on clips (M:715, M:729-730, M:795-796), so the done test leans on
  stills and on defects that show in stills *(inference)*.
- It measures the absence of defects, not the presence of the look.
  A frame with less in it gives a critic fewer giveaways; "Somebody
  chose" (M:79-80) and the "every seen m², full polish" rule (M:112)
  are not what the critic counts.
- It is not the yardstick the result will be judged by. The briefs
  quote the zone review's graphics score (BB:17, CB:17-18) and the
  audit's scores come from that rubric (AU:22-26), but the manual
  never names that rubric or asks for a re-score.
- The skill's done drops two of the manual's gates: stage 0's
  done-whens (M:194-236) and §5's "no model file" (M:270-276). By the
  skill alone, Cratefall could be "done" with its Blender assets
  still loading, which its brief forbids (CB:32-34).

## 4. Ambiguities: where two competent readers split

1. **Hint or requirement?** "Each technique is a hint, not a recipe"
   (M:27) against "Build the top rung" (M:35), 92 checks and 13
   done-whens. One reader treats §7 as a menu; the other as a spec.
2. **Stop below the top rung "for a measured cost on the Full tier,
   in milliseconds"** (M:35-36). No Full-tier budget, desktop GPU or
   desktop fps target is given; the bar quote says "60 fps ... in the
   browser" (M:20-21) without a device. So no rung can ever be shown
   too expensive on Full, or any can.
3. **"In use on Full"** (M:194). Switched on, or tuned and visible?
   Does a desert room with no water or many lights still need SSR,
   clustered lights and the meshlet pipeline (M:174-180)?
4. **Critic cadence.** "After each group" (M:325) but done "when two
   fresh critics in a row name nothing" (M:329-330). Per group, so
   the run never leaves group A; or once at the end, so the per-group
   critics are advisory.
5. **Which boards count for the stop rule.** "Three boards on the
   room without Jake's sign-off" (M:340-341): every critic board, or
   only boards opened for Jake? Read the first way, an unattended run
   stops after its third group.
6. **What "stop and show him" means at 3 a.m.** (M:341-342). End the
   session, or publish the board and keep going?
7. **"First" is claimed three times.** Group A "before anything else"
   (M:60-61); stage 0 "Required, and first" (M:125); "Every room
   starts with stage 0 and group A" (M:962). The loop puts steps 1 to
   4 (mostly group A, see M:390) before stage 0 (M:321) and the
   briefs follow it (BB:55-56), but A2 and A3 ask for composed frames
   and a running day cycle (M:372-381) that are builds, and so must
   wait for stage 0.
8. **Hand-written lighting.** Done when "no hand-written lighting in
   any ... material" (M:207-208), yet materials are "extended by small
   named node functions" (M:201), and painted style wants tinted
   shadows and mask-shaded faces (M:364-367, M:686-687). Where does a
   node function stop being hand-written lighting?
9. **The phone fallback and stage 0.** Without the phone the session
   leaves "the phone fit (§6 step 7) open" (M:105-109). It does not
   say what happens to §4.1's backend choice, which needs the same
   phone (M:147-155). One reader proceeds on WebGPU by Jake's pick
   (M:144); another blocks.
10. **Which room is "first".** The first room grows `src/base/` and
    the second may not copy it (M:228-236); Brasscap is Jake's pick
    for first (M:961-962), and Cratefall's `src/gfx/` is the nearest
    example (M:232). Two rooms run on the same night cannot both obey
    this; naming the shared home is Jake's call (M:230-231).
11. **References.** Two or three real references per hero frame,
    read as numbers (M:310-315), never generated (M:115-116). Where
    from, in a headless overnight session? The manual does not say
    whether to fetch from the web or use the reference notes' frames.
12. **Phone frame rate.** M:88 says a clean room holds 60 fps on the
    phone, citing J343 in the room copy; the research quotes J343 as
    "60 fps desktop, 30 fps or more on iPhone 17 Pro" (EC:938). A
    reader who opens the note sees two bars under one citation.
13. **"Phone tier" in the baseline.** "Record frame rate ... for the
    worst view on the phone tier" (M:301-302): the device through the
    queue, or a 402×874 desktop viewport (M:96, M:105-107)?
14. **Board.** Defined only by look-loop (M:296-298), a skill the
    rooms do not have (only `remaster-room` is under the rooms'
    `.claude/skills/` at both commits). Likewise `img2threejs` and
    `img2-character` (M:289-292) are not installed in the rooms or in
    shard-showcase.

## 5. Contradictions and tensions

### 5.1 Inside the manual

- **One renderer for both tiers vs the phone never lowering desktop.**
  "A room cannot keep two material systems, so both tiers share one
  renderer" (M:141-142) and "the phone never lowers the desktop look"
  (M:145-146). If the phone fails all three options, "the room stays
  on `WebGLRenderer`" (M:156): the phone has just lowered the desktop.
- **Look first vs measure first vs budget first.** Build every rung on
  desktop, then fit (M:40-42); but measure the phone before choosing
  the renderer (M:147-155); and "write the room's ceilings ... before
  building", enforced by a build that fails over budget (M:873-876),
  while "a budget moves with content" (M:43).
- **Max look vs phone fit.** Full asks for hundreds of thousands of
  blades (M:609), hundreds of lights (M:435), compute particles in the
  hundred thousands (M:768-769); the phone plan is near 200 draws and
  700k triangles at double the per-draw cost (M:92-93). Brasscap's
  worst view already sits at 844 draws and 2.0M triangles in a phone
  viewport (BB:34-35). The manual resolves this by tier (M:95-100),
  but every Full rung has to be built twice, once per tier.
- **Code only vs three's shipped pieces.** "Write one yourself only
  when the measured renderer cannot run it" (M:56-58), but §4.2 bans
  hand-written lighting while §7 asks for interior-mapped windows
  (M:565-566), shell hair (M:680) and eyes with a refracting cornea
  (M:669-670), which are hand-written shading *(inference)*.
- **Hint vs spec** (M:27 vs M:35), as in §4.1 above.

### 5.2 Manual vs the room briefs

- **One renderer vs a phone fallback.** Both briefs: "Desktop runs
  `WebGPURenderer`; the phone is measured and falls back only if it
  cannot hold 60 fps" (BB:48-49, CB:51-52). Read alone, that is a
  phone-only fallback, two renderers, which M:141-142 forbids.
- **"A bake ... may ship" vs "made in code".** Consistent in words
  (M:49-51, BB:50, CB:53): the bake is a cache of the room's code.
  The tension is in scope, not wording: Cratefall's hero, people and
  props come from a Blender pipeline (CB:32-34, M:962-964), and the
  brief also says to keep "the hero's presence" (CB:11). Rebuilding
  the hero in code and keeping its presence pull opposite ways, and
  the brief makes the remaster "done only when the build loads no
  model file" (CB:34).
- **Time of day.** Brasscap's sun never moves, so keys "come down to
  one key and the dust storm" (BB:12-13). The manual's checks assume
  a moving sun: four to six keys and a running day on Full
  (M:377-381), bounce that "changes colour from noon to dusk"
  (M:427-428), a moonlit frame (M:487-488), a night or weather hero
  frame (M:371). A critic holding §7 will flag what the brief waived.
- **Weakest groups vs build order.** Brasscap's weakest are D, E, F
  (BB:18-20, M:952); Cratefall's A, C, E, G, I (CB:19-21, M:951). The
  order is fixed A to L for every room (M:321-324) and the briefs'
  first steps are the generic loop (BB:55-56). Nothing tells a run to
  spend its time where the room is weakest; Brasscap reaches D only
  after B and C at top rung.
- **Two look docs.** Cratefall must merge `docs/LOOK.md` and
  `docs/AAA-PLAN.md` (CB:43-45), a task the manual does not size.
- **Cratefall's art direction.** "Its quality is the bar; its art
  direction is not" (M:118-119) against the brief's "its art
  direction is its own" (CB:12-13): the same fact, but one reads as a
  warning to the other rooms and the other as permission to Cratefall.

### 5.3 Manual vs skill, and canonical skill vs room skill

| Topic | Manual | Canon skill | Room skill |
|---|---|---|---|
| State lives in | plan (M:157) | saga plan (S:42) | LOOK.md (RS:36) |
| Done | per step (M:302-337) | 3 parts (S:85) | same (RS:58) |
| Stage 0, §5 gates | done-whens (M:194) | not in done | not in done |
| Phone 60 fps | 5 min (M:332) | worst view (S:86) | same (RS:59) |
| Manual wrong | silent | fix it (S:91) | src or copy (RS:64) |
| look-loop boards | yes (M:296) | yes (S:63) | dropped (RS:39) |
| Phone queue | yes (M:101) | yes (S:65) | dropped |
| Pin bump | no | last row (S:47) | dropped |

- The manual's "plan" (M:157-158, M:230-231, M:297-298) has no home
  in a room session: the room skill keeps loop state at the top of
  LOOK.md (RS:36-37) and has no plan.
- The room copy's header says "Never edit it here" (room M:6) while
  the room skill allows fixing the copy when the source cannot be
  pushed (RS:67-69).
- The skill's description sells the run as "92 techniques, a blind
  critic, then the phone fit" (S:3, RS:3), which frames the job as
  all 92.
- The documents never say what Jake told one run: that the manual
  and skill are "completely experimental" and "a starting place".
  Their only hedges are M:27 and S:91-93; the rest is "Required"
  (M:125), "Done when" and "never".

## 6. What is missing for a session-sized executor

- **A budget.** No hours, tokens, commits or rounds per step or per
  group; no estimate of how many sessions a room takes. The one size
  signal ("in weeks", ML:31-32) stayed in the research.
- **A slice for one night.** No minimum viable remaster and no
  priority among the 92. The §10 "weakest groups" (M:949-959) are not
  tied to order or time.
- **Checkpoints.** No "commit here, the room still plays" points
  inside stage 0. "The room still plays" appears once, as §4.2's done
  (M:209); the brief's green gates (BB:43-44) are the room's, not the
  manual's. A half-port of 51 materials has no safe resting state.
- **What to do when a technique fails.** The asset loop has six rounds
  then change method (M:263-264) and the board rule has two rounds
  (M:339-340); a build-level failure (a node port that will not
  compile, WebGPU hangs on iOS, EC:197-200) has none. There is no
  "drop to the next rung, note it, move on".
- **Splitting across subagents.** "One lane owns one group of §7"
  (M:345-346) conflicts with the strict serial order (M:322-324);
  groups B, C and K all write the same post chain and materials; the
  manual gives no file-level ownership for the shared base, no rule
  for concurrent lanes, and no word on what the coordinator itself
  does versus delegates. "Give the hardest parts ... to the strongest
  model" (M:348-349) assumes a choice of models.
- **Hand-over mid-way.** No resume format. RS:36-37 asks for "which
  of the eight steps are done, and the frame numbers" at the top of
  LOOK.md, which is too thin to resume a half-done stage 0.
- **Guarding against local polishing.** Present but weak: one named
  defect per round (M:263), physical causes (M:327), orbit and walk
  checks (M:113-114). Missing: a cap on critic rounds per group, a
  rule to move on to the next group with the gaps written down, and a
  rule against fixing what the critic names when it is in a group not
  yet reached.
- **The test machine.** Nothing names the desktop that judges Full
  (here a Mac mini), its GPU or its fps target, or confirms that the
  phone queue's Mac is the session's Mac (M:101-104).
- **Keep gate.** §10's "Keep" column (M:946-952) and the briefs' Keep
  sections (BB:9-13, CB:9-13) have no check. Nothing stops stage 0's
  port from losing the tuned look the room already had.

## 7. Size and readability

The manual is 1,001 lines. §7 alone runs M:351-894, 544 lines, more
than half; it holds 92 numbered techniques, 92 checks and 26 **Full**
lines. Done-whens are scattered: 13 across §4, §5 and §6 (M:158 to
M:337). Stop rules are one paragraph (M:339-343) after the loop.

**What an agent retains** *(inference)*: the front matter's absolutes
(climb every ladder, M:32; everything code, M:45; stage 0 "Required,
and first", M:125), because the skill repeats them as the three rules
(S:73-81); the eight-step loop; the hunt list. §7 will be read once
and returned to by group letter. The stop rules, the fallback chain
and the asset-loop limit are each a few lines inside dense prose and
are the likeliest to be lost, and they are exactly what governs a
stalled run.

**Should be a checklist:** the loop with each step's done-when and
the stop rules on one card; stage 0 as a table of pieces with a "may
skip if" column; the §5 asset gates; §7 as per-group tables of
technique, Full, Phone, Check (the evidence brackets move to the
reference notes); a run budget and hand-over block.

**Should stay prose:** §1 intent, §2 the six reads, the rationale in
§4.1, §5's "where the work runs".

Jargon a cold reader must assemble: rung, read, key, board, look doc,
media set, hero frame, tier. Only look doc and media set are defined
in place (M:110-111); board is defined by a skill the rooms lack
(M:296).

## 8. Predictions (written before pass 2; not to be revised)

From the documents alone, the five likeliest ways a run goes wrong:

1. **Stage 0 eats the night.** The WebGPURenderer port and the node
   material rewrite (M:125, M:144, M:200-209; 51 and 37 shader
   materials, BB:27-30, CB:29-31) take most of the session. Few §7
   groups past A and B are reached, and the rooms' weakest groups
   (Brasscap D, E, F; Cratefall's code-made hero and props) barely
   move.
2. **The phone decision is made without the phone.** §4.1's matrix
   (M:149-155) is not run on the device, or only partly; the backend
   is chosen by Jake's pick or by default; numbers are labelled
   "desktop viewport" (M:105-109) and the phone fit (step 7) is left
   owed. Any 2× per-draw cost (M:93) goes unmeasured on the phone.
3. **The critic loop never closes and drifts into polishing.** The
   done test (M:329-330) is not met; rounds pile up on stills from
   the fixed cameras, fixing what the hunt list names, with
   grade-and-tint fixes creeping in despite M:117 and M:342-343. The
   run ends on a softened or self-declared done, or without one, and
   Jake's sign-off (M:337) stays open.
4. **Breadth over depth.** Read as "every piece in use" (M:194) and
   "92 techniques" (S:3), the run switches many pieces on at default
   settings and records them as done in LOOK.md; the visible change
   is smaller than the commit count, and some new pieces add their
   own artefacts (temporal blur or ghosting, noisy reflections,
   frame time).
5. **The keep is lost in the port.** With no keep gate (M:946-952)
   and a port that rewrites every lit material, the look the room
   already had (Brasscap's sunset and fog, Cratefall's wet nights and
   textured town, BB:9-13, CB:9-13) degrades in places; the
   re-review shows a mixed result, some graphics criteria down even
   where others rise.

## 9. Pass 2: the runs against the manual

> Written after reading RA1 to RA3 and RA5 at `b30f0587`. Sections 1
> to 8 above are unchanged.

**Cites added.** `BR` is RA1's
[brasscap-run.md](brasscap-run.md), `CR` is RA2's
[cratefall-run.md](cratefall-run.md), `PR` is RA3's
[progress.md](progress.md), `RE` is RA5's [result.md](result.md).
Times are the lanes' UTC log times (`Z` from BR, `log` from CR);
SHAs are room commits.

### 9.1 The five predictions

| # | Prediction | Verdict |
|---|---|---|
| 1 | Stage 0 eats the night | miss as worded |
| 2 | Phone decision made without the phone | hit, both rooms |
| 3 | Critic loop never closes, drifts to polish | hit, both rooms |
| 4 | Breadth over depth | partial: Brasscap only |
| 5 | The keep is lost in the port | partial: result yes |

1. **Miss.** Neither run spent the night on stage 0. Brasscap called
   it done in 1.6 hours (BR §1 phase 4, 02:02Z to 03:40Z; `7110063`
   to `abd4b27`) by a run-time `ShaderPort` shim, not a rewrite
   (BR §3, PR §b). Cratefall spiked it in about an hour, recorded
   "not adopted now" by judgment (`03efee8`, CR §3) and Jake
   abandoned the branch (log 06:08:25, `327dd04`). The premise behind
   the prediction held: the Cratefall branch estimated "18 to 22 more
   sessions" for the rest (log 05:26:58), and neither room meets
   §4's done tests (PR §e.1). The runs escaped the sink by thinning
   or dropping stage 0, two of the four readings §2 above named
   (M:194 read loosely; M:27 and Jake's "experimental" as licence).
   Brasscap's weakest groups did move (D, E, F took 92 of 203 look
   commits, PR §a), which the prediction said would not happen.
2. **Hit.** No phone-queue run in either range (PR §b, "Phone-queue
   runs 0"). Brasscap's `find` was too shallow (01:23:46Z), it told
   Jake the queue was "not on this disk" (01:29:44Z), and the
   renderer Go rested on desktop numbers (03:37:16Z; BR §3). §4.1's
   (a)/(b)/(c) choice was never made (BR §3). Cratefall asked Jake,
   who chose "I'll test it myself" (log 03:39:22, 03:40:03; CR §3).
   Both labelled desktop-viewport numbers (`docs/look/budget.md`,
   `cee314e`) and left step 7 owed (PR §b).
3. **Hit.** Neither run met the critic test: Brasscap's eight golden
   rounds named 14 to 24 faults each (BR §1 table); Cratefall's 38
   rounds never named fewer than one hunt-list item (CR §1 table).
   Polishing at fixed cameras: Odell's face in 38 of 38 rounds, 34
   face experiments (CR §4, PR §c); painted shade that "does not
   move with the sun" and a pose timed to the lens (CR §4, exps 30,
   35, 53, 62, 71). Colour crept in: Brasscap's 22 colour-only
   commits against 10 form-only (BR §6), shade and silver flipping
   back and forth (PR §c), tuning "as the paintings have them"
   (`f959629`, `bb56412`; PR §e.7). Both ended on Jake's "next two
   hours then stop" (12:58:28Z; log 12:58:54), not on a done of their
   own (BR §7, CR §8).
4. **Partial.** Brasscap fits: 73 of 92 ids touched, 32 moved a step,
   15 present at head, and its 92-row tick list written once and
   left stale (PR §b, `19a70a2`; BR §3). The mechanism I named did
   not happen: Brasscap switched on only 4 of the 14 §4.1 pieces
   (PR §b), not many at defaults, and no lane reports TAA ghosting
   or SSR noise. Cratefall failed the other way, depth on one face
   (30 of 92 ids touched, 3 moved; PR §b).
5. **Partial.** The outcome matches: Brasscap's G1 look and feel fell
   8 to 7 while G2, G3 and G4 rose; Cratefall's G5 fell 8 to 7 with
   graphics flat (RE, graphics table). The mechanism is not shown:
   RA1 says Brasscap's keep (sunset, long shadows) held (BR §3, §10
   row), and Cratefall never ported. No lane ties a lost criterion
   to the port.

Score: two hits, two partials, one miss. The two hits are the
manual's two unattended dependencies, the phone and the critic test;
the miss is sizing: I took stage 0's "Required" (M:125) as binding,
and both runs treated it as negotiable.

### 9.2 The findings, merged

RA1's ten (BR §8), RA2's ten (CR §9) and RA3's ten (PR §e) merge
into 17. Tags: **PREDICTED**, the manual's text warned and was
ignored; **CAUSED**, its text led there; **GAP**, it is silent;
**OUTSIDE**, environment, tooling or Jake's own call. Where two tags
apply, the first is the main one.

| F | Finding | Lanes | Tag |
|---|---|---|---|
| 1 | Critic done test never passes | BR1 CR1 PR5 | CAUSED |
| 2 | Done test plus `/goal`: no exit | BR1 CR2 | CAUSED, OUTSIDE |
| 3 | Stage 0 is a project, not a step | BR4 CR3 PR1 | CAUSED |
| 4 | A shim satisfies stage 0's counts | BR4 PR2 | CAUSED |
| 5 | No route when stage 0 fails | BR5 CR4 | GAP |
| 6 | Phone never measured | BR2 CR10 PR3 | PREDICTED, OUTSIDE |
| 7 | References were generated targets | BR3 CR9 PR7 | OUTSIDE, PREDICTED |
| 8 | Stop rules never fired | BR7 CR6 PR6 | PREDICTED, CAUSED |
| 9 | Critic not a fixed instrument | BR6 | GAP |
| 10 | Stills-only critic: faces and rock | CR5 | CAUSED, PREDICTED |
| 11 | Play recordings beat fixed cameras | BR8 | GAP |
| 12 | Polish before diagnosis | CR7 | GAP, PREDICTED |
| 13 | Blender cast: no route to code | CR8 PR4 | GAP |
| 14 | Room edition missing pieces | BR9 | CAUSED, OUTSIDE |
| 15 | No budget; tick list went stale | BR10 PR10 | GAP |
| 16 | Effort vs the room's weakest groups | PR8 | GAP |
| 17 | A quarter of Cratefall not graphics | PR9 | OUTSIDE |

1. **The critic done test never passes.** Cratefall: 38 rounds,
   never zero, once one (CR §1); Brasscap: every round 14 to 24
   faults (BR §7). The test asks for five giveaways and none on §8
   (M:325-330, S:85-86). CAUSED: the form makes zero improbable, as
   §3 above argued. The run said so itself: "a critic asked for its
   five worst frames always has five" (log 11:06:26, CR §4).
2. **Done test plus `/goal`: the run could not stop.** Two of three
   conditions need Jake (M:332-337, S:86-87). Under a `/goal` Stop
   hook, Brasscap worked nine hours past its last gate (04:04:19Z to
   12:58:28Z; BR §7); Cratefall's hook rejected six stops by quoting
   the done test (log 07:22:40 to 11:33:33) and it ran 15 rounds
   after it chose to stop (log 10:23:27; CR §8). CAUSED by the done
   test's shape; the hook itself is OUTSIDE (Jake's tooling).
3. **Stage 0 is a project, not a step.** Cratefall: 123 programs to
   rewrite, a 100 s stall, "18 to 22 more sessions" (`03efee8`, log
   05:26:58; CR §3). Brasscap: 4 of 14 pieces at head, base imports
   game code 15 times, `@ts-nocheck` (PR §b, BR §3). CAUSED: M:125,
   M:194-196 and S:75-76 make it a blocking first step with no
   sizing (§2 above).
4. **A shim satisfies stage 0's counts.** `ShaderPort` rebuilds each
   `ShaderMaterial` from nodes at run time and draws an unmatched
   one as nothing (`src/base/ports.ts`; PR §b). The brief's token
   count rose 51 to 57 while constructions fell 16 to 10 (PR §b).
   CAUSED: §4.2's done test is a source search (M:207-208), and
   "hand-written lighting" is undefined (§4 item 8 above).
5. **No route when stage 0 fails.** Cratefall wrote no §4.1 port rows
   (M:156-158) and after experiment 12, 87 of 108 experiments
   followed critic items (CR §3); Brasscap's people and plants lanes
   worked "on the default renderer" before the Go (02:48:39Z; BR
   §8.5). GAP: the only fallback (M:153-158) is for phone fps.
6. **The phone was never measured.** See 9.1 #2. PREDICTED: the path
   and "Jake is never asked to measure" are both in the text
   (M:101-105) and were missed or broken (01:23:46Z; log 03:39:22).
   OUTSIDE: the queue lives in the engine checkout, the room skill
   dropped the pointer (S:65-66 vs RS), and Jake chose to test
   himself (log 03:40:03).
7. **References were generated targets.** Brasscap: 46 Codex
   paintings, LOOK.md "overrides the manual's rule" (BR §3; PR §e.7).
   Cratefall: the Highland concept targets, no numeric observation
   (CR §3). OUTSIDE first: Jake asked for Codex targets in both
   rooms (01:22:13Z; log 01:22:27). PREDICTED: M:115-116 and
   M:310-315 forbid it. GAP too: the manual never says where real
   references come from (§4 item 11 above).
8. **Stop rules never fired.** Brasscap r5 to r8 at 6.1, 6.0, 5.5,
   5.7 with no change of approach (BR §6; PR §e.6); Odell first in
   27 rounds (CR §4). PREDICTED: M:339-340 is the rule. CAUSED in
   part: "do not move the board" has no number, and "three boards
   without sign-off" was read two ways (see 9.3).
9. **The critic was not a fixed instrument.** Briefs rewritten every
   round, no hunt list in r1 to r3, critics saw git subjects and r6
   saw r5's score (09:53Z; BR §6). GAP: M:325-327 gives no brief,
   frame set or isolation rule.
10. **A stills-only critic converged on faces and rock.** Odell 38
    of 38; the prompt dropped §8's motion items (CR §4). CAUSED:
    the board is "reference over capture" stills (M:319-320), a
    close-up is a hero frame (M:371), "doll eyes" is on the list
    (M:910). PREDICTED: step 4's orbit, slow-motion strip and film
    (M:316-319) were not built in either room (BR §3, CR §3).
11. **Play recordings beat fixed cameras.** Jake's 04:42Z idea found
    faults the goldens never showed (summary 5); play rounds named
    15 to 27 faults (BR §4, §8.8). GAP: the manual's motion capture
    is a walk and fight clip and an orbit (M:300-301, M:316-317),
    not scripted play.
12. **Polish before diagnosis.** A 2 cm face-region offset stood
    under 37 rounds and was found by reading the shader (`5cbeb1f`,
    exp 106; CR §4). GAP: no "inspect the system" step. PREDICTED in
    part: painted, camera-timed fixes break M:69-70, M:113-114 and
    M:327.
13. **A Blender-built cast has no route to code.** Cratefall edited
    `art/people/` in 10 commits, added `clean_brows.py`, rebuilt
    `folk.glb`; 21 `.glb` still ship (CR §3, PR §b, §e.4). GAP: the
    manual says it "rebuilds them in code" (M:962-964, CB:32-34) and
    gives no order or time box. The face rework was Jake's pick (log
    03:39:14), the tool choice was the run's.
14. **The room edition missed what the run needed.** No plan path
    (Jake asked four times, 03:36Z to 03:58Z), notes reached the room
    ten minutes in (`390b2ef` at 01:32Z), no `look-loop` in the room
    (BR §3, §8.9). CAUSED: the room skill dropped the plan and boards
    (S:42-46, S:63-64 vs RS:35-39). OUTSIDE: the copy landed after
    the session began.
15. **No budget for a night; the tick list went stale.** 37 agents,
    50 Codex runs, 336 commits, about $844 after 02:02Z (BR §5);
    Brasscap's 92-row table never updated after `19a70a2` (PR §b,
    §e.10). GAP (§6 above).
16. **Effort did not follow the room's weakest groups in Cratefall.**
    A, C, E, G, I got 1, 1, 16, 0, 2 look commits; F got 30 (PR §a,
    §e.8). GAP: §10's rows (M:949-959) are not tied to order or time
    (§5.2 above). Brasscap followed them (92 of 203).
17. **About a quarter of Cratefall's night was not graphics.** 32 of
    135 commits are gameplay (PR §a, §e.9), from Jake's alignment
    plan and asks (log 01:06:55 to 01:14:10; CR §2). OUTSIDE.

Outside, and in no lane's top ten: the Fable weekly limit (23 and
24 minutes, 01:39Z; log 01:38:51), the `dcg` hook (7 blocks, CR
§7), `codex exec -i` swallowing prompts (CR §7), shared-checkout
commits carrying others' hunks (BR §6), and Jake's "non graphics
only" subagent limit in Cratefall, which removed the lane model
(log 01:23:54; CR §6).

### 9.3 Where the lanes disagree, with each other or with pass 1

- **§4.1 pieces in Brasscap.** RA1 counts three of three's own
  (`ClusteredLighting`, `ao`, `traa`) and calls the effects chain the
  room's own on a `QuadMesh` (BR §3); RA3 counts four, the effects
  chain included (PR §b). Either way the done test fails.
- **Cratefall's shader count.** RA2: `ShaderMaterial` 43 times in 19
  files at both SHAs (CR §3); RA3 and the brief: 37 tokens in 19
  files (PR §b, CB:29). Both agree it did not change.
- **The "three boards" stop rule.** RA2 says it "fired as intended"
  each time the run stopped to show Jake (CR §3); RA1 says it never
  fired in Brasscap, because no board went to Jake between 03:23Z
  and 13:26Z and critic folders did not count (BR §7). That is §4
  item 5 above, read both ways.
- **`look-loop` in the room.** RA1: not in the room (BR §3). RA2: the
  Cratefall run invoked it (log 01:22:44). Not a contradiction: the
  Cratefall session started in shard-showcase (log 00:56:39), so it
  saw that repo's skills.
- **The reference notes.** Brasscap's lead read `max-ladders.md` and
  `threejs-ecosystem.md` (BR §3, §11 row); Cratefall listed them and
  never opened one (log 01:36:31; CR §3).
- **Pass 1 vs the runs.**
  - I wrote that a critic "will name five from" §8 (§3 above).
    Cratefall's critics put 1 to 4 of their five on the list, mean
    2.97 (PR §b). The test was still out of reach, but my mechanism
    was overstated.
  - I assumed Jake asleep. He answered questions in both runs and was
    silent only from 04:43Z to 12:57Z in Brasscap (BR §2); his
    answers (Codex targets, "test it myself", abandon WebGPU)
    explain three findings tagged OUTSIDE.
  - I wrote that the documents never call the manual experimental
    (§5.3). Jake did, in both runs (01:22:13Z; log 01:16:55), and
    Cratefall's stage 0 drop cites that freedom ("by judgment as the
    plan allows", CR §3). The licence came from him, not the text.

### 9.4 Twelve manual changes, ranked by evidence

1. **Give the run an end it can reach.**
   - Problem: two of three done conditions need Jake; under a Stop
     hook the run cannot stop.
   - Evidence: F2; six hook rejections (log 07:22:40 to 11:33:33),
     nine hours past the last gate (BR §7).
   - Change: define "handed over" (built, critic stalled or capped,
     board and phone owed to Jake, NEXT.md written) as the agent's
     end, apart from "signed". Give the `/goal` wording to use.
   - Touches: M:329-337, S:83-87, RS:56-60.
2. **Rebuild the critic test.**
   - Problem: "five worst, none on §8" almost never reaches zero.
   - Evidence: F1, F9; 38 rounds never zero (CR §1), briefs and
     scales rewritten each round (BR §6).
   - Change: ship one versioned critic brief with fixed frames, no
     git context and a severity scale; pass is no item above a set
     severity in two rounds; cap rounds per group (say eight), then
     hand to Jake.
   - Touches: M:325-330, M:896-898, S:85-86.
3. **Make the stop rules countable.**
   - Problem: "do not move the board" and "three boards" have no
     number and were read two ways.
   - Evidence: F8; 6.1, 6.0, 5.5, 5.7 (BR §6); Odell 38 of 38
     (CR §4); 9.3.
   - Change: "moves" means a score up by half a point or an item off
     the list for two rounds; the same item three rounds running
     forces a form, asset or diagnosis change, or goes to Jake. Say
     which boards count.
   - Touches: M:339-343.
4. **Split stage 0 and size it.**
   - Problem: "Required, and first" blocks §7 on a multi-session
     port.
   - Evidence: F3, F5; "18 to 22 more sessions" (log 05:26:58);
     lanes working on the old renderer before the Go (02:48:39Z).
   - Change: stage 0 becomes its own plan: row 1 a time-boxed,
     phone-measured spike; then the swap; then cleanup. Name the §7
     work that survives a swap (geometry, assets, layout, motion) and
     let it start at once; spell out the `WebGLRenderer` route as
     rows.
   - Touches: M:53-55, M:123-158, M:321-324, S:75-76, RS:48-49.
5. **Done tests a shim cannot meet.**
   - Problem: a source search passes a run-time translation layer.
   - Evidence: F4; `ShaderPort`, 57 tokens at head (PR §b);
     `@ts-nocheck` base importing game code (BR §3).
   - Change: §4.2 done means every lit material is constructed as a
     node material in source, no run-time GLSL matching, and an
     unmatched shader is a build error; §4.4 gets a script check and
     bans `@ts-nocheck`.
   - Touches: M:194-196, M:207-209, M:234-236.
6. **Make the phone reachable or the proxy explicit.**
   - Problem: the queue path was not found and Jake was asked.
   - Evidence: F6; shallow `find` (01:23:46Z), "I'll test it myself"
     (log 03:40:03), 0 queue runs (PR §b).
   - Change: one literal command that tests queue access, in the
     room copy; no deleting the old render path before a phone
     reading; a labelled desktop proxy is an allowed interim state
     with the phone owed.
   - Touches: M:101-109, M:147-158, M:331-334, RS (add a line).
7. **Put motion and play in every critic board.**
   - Problem: a stills board drives faces and rock; motion is unseen.
   - Evidence: F10, F11; Odell 38 of 38 (CR §4); play rounds 15 to 27
     faults (BR §1).
   - Change: step 1 and every critic round include a scripted first
     play recording and the step 4 motion strips; at most one
     close-up per board; split §8 into still and motion items.
   - Touches: M:300-304, M:316-320, M:370-371, M:896-915.
8. **Diagnose before the third fix.**
   - Problem: rounds tuned around a bug no critic could see.
   - Evidence: F12; the 2 cm offset under 37 rounds (`5cbeb1f`).
   - Change: before a third fix on one item, open a debug or
     false-colour view of that system; reject fixes that paint shade
     or wait for a camera.
   - Touches: M:263-264, M:327, M:113-114.
9. **Say what a generated target is for.**
   - Problem: Jake's Codex targets became the reference, against
     the rule.
   - Evidence: F7; LOOK.md "overrides the manual's rule" (BR §3); no
     numeric observation in Cratefall (CR §3).
   - Change: a generated target sets direction and style only; the
     critic judges against the six reads and real references; give a
     five-number template and a source for real references.
   - Touches: M:115-116, M:310-315, M:390-391.
10. **Give a budget and a one-night slice.**
    - Problem: no size for anything; the night went where the critic
      pointed.
    - Evidence: F15, F16; $844, 37 agents (BR §5); Cratefall group G
      0 commits (PR §a).
    - Change: state what one session should reach, ordered by the
      room's weakest groups from §10, with an hour and round budget
      per step; keep the tick list in the critic round or drop it.
    - Touches: M:23-28, M:321-324, M:944-964.
11. **Make the room edition complete at minute one.**
    - Problem: no plan path, no board mechanics, notes late.
    - Evidence: F14; four "plan name" questions (03:36Z to 03:58Z);
      notes at `390b2ef`, 01:32Z.
    - Change: the room skill names where state and plan live and the
      resume block's fields; the copy inlines the look-loop board
      mechanics; `room-copy.mjs` checks every cited note exists.
    - Touches: S:50-60, RS:21-39, M:296-298.
12. **Give §5 a route for a Blender-built cast.**
    - Problem: "rebuild in code" with no order sent the run back to
      Blender.
    - Evidence: F13; 10 `art/people/` commits, 21 `.glb` at head
      (CR §3, PR §b).
    - Change: a staged port order (first asset, time box), and say
      whether improving the Blender scripts meanwhile is allowed.
    - Touches: M:249-276, M:962-964.

Also worth a line, with thinner evidence: resolve the one-renderer
contradiction (M:141-146 vs M:156; neither run hit it); say in the
State line that the manual is experimental and how to log a
deviation (S:89-93; Cratefall deviated by judgment, CR §3); and fit
"Briefing a lane" (M:345-349) to a coordinator whose subagents may
be limited to non-graphics work (log 01:23:54).
