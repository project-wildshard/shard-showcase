# RA4: the remaster manual, read cold

> Written by: Claude (RA4 lane, Opus), 2026-12-03.

> **State:** pass 1, written from the documents alone, before any of
> RA1 to RA3's findings, session logs, room commits or room notes were
> read. Pass 2 (their findings checked against this) is to follow
> below §8 and must not change §8.

Plan: [remaster audit](../../2026-12-03-opus-remaster-audit-PLAN.md),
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
