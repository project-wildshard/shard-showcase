I couldn't write `findings-moss-repo.md`: the harness blocks report files from subagents. The full findings are below for you to save at `/Users/jakeverbaten/projects/games/wildshard/shard-showcase/tmp/bible-review/findings-moss-repo.md`.

**Summary**
1. Mossgate chose an ink-and-wash storybook look. The bible has no stylised technique, so the core of the night was invented: an ink line found from depth alone, a "veil" mask in scene alpha, paper wash and a wake front.
2. The bible entries that carried over held: §2.8 lamp map, §2.4 contact (changed to a multiply wash), §2.5 two-number fill, §9.4 (pushed to proven), §10.9 dials, §10.8 loading. §2.1 tiers, GTAO, §3.4 lobes and §5 form were never built.
3. After 19:21 the bible dropped out of the record. Only two read receipts exist. About 120 picture commits ran on a Codex target-painting loop that §11.2.3 forbids and Jake ordered.
4. The §11.5 critic was not run. One long-lived Codex lane painted the targets, read git and the previous scores, and scored the whole game. Its scores rose 6.19 to 7.78 against the lead's blind 7.21. G3 (light) sat at 7 for five passes over flame washout.
5. Laws 2, 9 and 10 were cited and then not followed: far-hill bands were painted over, bloom stayed at 0.92/0.55, and the low tier was shot only in the spike. No frame time came from a phone or a GPU-bound measurement.

**Three highest-value changes**
1. **A new stylised (NPR) section.** It should carry the depth-only ink line (code and traps), the veil in scene alpha (`veilBlend`), and the paint model's values and four traps (snow, grey-brown dawn, lilac page, lime firelight).
2. **Rewrite §11.2.3 and §11.5 together.** A generated target may drive a gap list of forms (what to build, sized in screen pixels), never colour values. The painter is never the critic. The critic's brief carries no scores, no bar, no plan and no git. Fault ids carry across rounds.
3. **Make laws 10 and §1.2 measurable.** Shoot the tier the phone gets, chosen at boot. Copy the budget ceilings into the room note (yard: 469 draws and 2.61M triangles against a 314 / 1.075M ceiling). A frame time at the display cap is not a reading; use render ms with `gl.finish()` or run uncapped. Never time frames while another lane shoots.

---

# Findings: Mossgate, from what the room ended up with (moss-repo)

Material: the room's commits since 2026-12-03 noon (`moss/commits.txt`, with diffs read through `git -C mossgate-clean-room show`) and its docs: `LOOK.md`, `look/`, `CRITIC-R1.md`, `REMASTER-PLAN.md`, `ROUND-1.md`, `ROUND-1-CHECK.md`, `REMASTER.md`, `NEXT.md`. I also read the critic's own brief and target notes from its scratch folder (`/private/tmp/claude-501/s/350859987179/scratchpad/astra/`: `BRIEF.md`, `MOCKUPS.md`, `targets/*.notes.md`, `loop/r1..r7`). Session digests were not read. Room HEAD is `f985a3c`.

## Summary
(The same five points as above.)

## The ten laws

**Law 2: fix the function, not the dressing**
- **Bible ref**: law 2; §5.2, §5.4–5.6
- **Verdict**: IGNORED
- **What happened**:
  - `REMASTER.md`'s first five listed "find the band in the height function first" as item 5.
  - The spike README said "the bands are in the height function (law 2), not in this shader".
  - Critic pass 1 fault D07 named "blocky green stripes" on the far hillside.
  - The fix was paint in the terrain shader: far drifts (`0008941`), tapering drifts (`21ae628`), hachure clusters (`742d031`, `adcac4c`).
  - `heights.ts` was touched once all night (`0db0404`, a barrow cut). `LOOK.md` records no debug view.
  - The fault still left the list: pass 2 "Far stripes were less apparent", pass 4 "the distant turf now breaks into patches".
  - §5 was never built, and the plan does not log it as a departure.
- **Evidence**: `docs/REMASTER.md:78`; spike README; `CRITIC-R1.md` lines 266, 563, 1116.
- **Change to the bible**: add to law 2: "In a painted or lined look, shader paint may end a band fault. Write that choice in `LOOK.md` first, with the light-only debug frame that shows where the band lives. A first-five row that is skipped goes in the plan's departures."

**Law 3: light first, and the subject's own term**
- **Bible ref**: law 3, §2.5
- **Verdict**: FAILED (in part)
- **What happened**:
  - The land's fill stayed at two numbers: `skyL = mix(ground, sky, up) * 1.55`, with the shade 40% toward a plum-tinted grey.
  - The living (`#ifdef ALIVE`) gained special cases one frame at a time, in ten `look.ts` commits: `0eb627f`, `59c3ca3`, `3e4bcf3`, `8216700`, `ab16bd5`, `dfd516a`, `7f930b0`, `c7199ed`, `57e6afc`, `e4eb2c5`. Plus `0255020`.
  - Two of the faults they patched: "a lilac page with a pink hero" at dawn, and an amber hood going brown on paper.
  - The result held: "The coloured hood at the paper pond tells me where to look" (critic pass 3, G1).
- **Evidence**: `src/render/look.ts:86-97, 137-139, 172-181, 240-244`.
- **Change to the bible**: add to §2.5: "Decide the subject's term once, in the receipt: a floor on its shade, and its share of the night, cave and mist washes."
  - Mossgate's final values: shade floor `luma(sun)*0.62 + luma(sky)*0.6` times (0.70, 0.67, 0.64).
  - The living take 45% of the night wash.
  - Mist on the living is cut by 62% inside 38–110 m.
  - "Never patch the hero frame by frame."

**Law 5: detail several pixels at the phone**
- **Bible ref**: law 5, §3.7 (rain)
- **Verdict**: WORKED
- **What happened**:
  - Rain went from 420 to 1050 drops a second. One in three falls 1.5–6.5 m from the lens, at size 0.07 and alpha 0.42. Ground rings went from 26 to 64 a second (`5f7426c`). The commit says "a phone's narrow frame held three or four streaks".
  - The gap notes were written in screen pixels ("about 1-2 screen pixels wide").
  - The critic never scored the rain.
- **Change to the bible**: add the rain values to §3.7 as "built, not judged".

**Law 9 and §10.5: bloom tight and high**
- **Verdict**: IGNORED
- **What happened**:
  - Lane S's receipt reads "Bloom untouched … 0.92, 0.55 as now", against the law's 1.15 / 0.22. `engine.ts:156-158` still has those values.
  - G3 was 7 in all five passes, and every pass named a flame over the hero:
    - pass 2: "Its flame washes out the hero at close range"
    - pass 3: "The lit Stile flame bleached the staff"
    - pass 4: "still laid yellow over the player's shoulder"
    - pass 5: "At ignition the pale flare covered the portrait hero"
  - The fixes were to the flame cards, not bloom: `0baa045` thins a flame over the hero to 0.06, `2c18010` thins a flame the lens stands in, `efa8386` lays the flare flat ("faced to the lens and sized to the flame … a pale disc metres across").
  - Bloom was never A/B'd.
- **Change to the bible**: add a §10.5 trap: "A room that keeps its old bloom logs it as a departure, with a before/after frame. Fire cards wash out a hero more than bloom does: thin a flame by the lens's distance from it, `mix(0.1, 1.0, smoothstep(w*0.45, w*1.1+0.4, d))`, and never billboard a flare sized to the flame."

**Law 10: every tier shows every read**
- **Verdict**: IGNORED
- **What happened**:
  - The low tier was shot only in the spike (four frames).
  - `docs/look/ink` holds 74 desktop frames and 18 at the 402x874 phone viewport.
  - The look tool shoots that viewport on the high tier unless `TIER=low` (`tools/look/stage.js:57`). The game itself picks `med` on a touch screen (`game.ts:102`).
  - Grass density and draw distance are fixed when the world is built, so setting a tier after load leaves them high (spike README).
  - The ink line on the low tier was "2 to 3 device pixels with stair-steps". No later frame shows it fixed.
- **Change to the bible**: "Shoot the tier the phone actually gets, chosen at boot (`?tier=` read before the world is built). A phone-sized viewport on the desktop tier is not the phone tier."

## 1. Render base, budget and the phone

**§1.8: a room whose look lives in hand-written GLSL**
- **Verdict**: MISSING
- **What happened**:
  - §1.8 assumes `MeshStandardMaterial` with `onBeforeCompile` patches, plus `EffectComposer`. Mossgate has 25 hand-written `ShaderMaterial`s and its own `Pass` class.
  - The whole look sits in one module, `look.ts`, spliced in as the first line of the shared `shade()` and `applyFog()`.
  - `?look=old` compiles the old shader text byte for byte.
  - It added zero draws (450 against 450).
- **Evidence**: `715babe`, `0eb627f`, `look.ts:259-265`.
- **Change to the bible**: add this pattern to §1.8 as the path for a ShaderMaterial room.

**§1.9: the frame-time governor, with a grass step**
- **Verdict**: MISSING (built, not judged on a phone)
- **What happened** (`f91cd65`):
  - Steps down: resolution 1 → 0.8 in steps of 0.1, then grass share 1 → 0.5 in steps of 0.125, then resolution 0.8 → 0.6.
  - It steps down above 21 ms and back up below 17.2 ms, on a moving average with weight 0.05, decided every 1.5 s.
  - Grass instances are shuffled at build time, so cutting `instanceCount` thins the cover evenly.
  - The reason: grass is half of an open hill's two million triangles, and lower resolution does nothing for those.
- **Evidence**: `engine.ts:362-383`; the `grass.ts` part of `f91cd65`.
- **Change to the bible**: make the governor an entry with this code; the shuffle is its trap.

**§1.2: budget ceilings and what counts as a measurement**
- **Verdict**: IGNORED
- **What happened**:
  - The yard draws 469 draws and 2.61M triangles at the phone viewport; the thicket 2.67M. The bible's phone ceiling is 314 / 1.075M. ROUND-1.md: "tiers barely change that (2.4 M at medium)".
  - The room has no budget gate.
  - Every place reads 16.7–17.0 ms, which is the display cap. The spike itself said such numbers say "nothing about a phone's fill rate".
  - The critic still scored frame rate (P6) 7 in every pass from frame-callback timings. Its pass-2 p95 of 22.5 ms was never explained.
  - One run made during another lane's shoot read 17.7 ms with seven frames over 33 ms.
- **Evidence**: `ROUND-1.md:366-395`; `CRITIC-R1.md` lines 509, 728; `NEXT.md:477-480`.
- **Change to the bible**: add to §1.2 / §11.2.5: "Copy the ceilings into the room note. Report render ms with `gl.finish()`, or run uncapped. The critic does not score frame rate from frame-callback timings. Never time frames while another lane shoots."

**§1.4: a cull sphere measured too early**
- **Verdict**: MISSING (trap)
- **What happened**: the Sunken Mill wheel's cull sphere was measured before the wheel had a world matrix, so it sat at the origin. The wheel was never drawn (fixed in `f00e398`).
- **Change to the bible**: add a trap: "Call `updateWorldMatrix(true, false)` before measuring a cull sphere."

## 2. Light

**§2.1: sun shadows with a moving sun**
- **Verdict**: CONFUSING, plus a MISSING fix
- **What happened**:
  - §2.1's zone maps are drawn once, which needs a static sun. A 26-minute day can't use them: "Not taken (one sun map and a moving sun)".
  - The room kept one 2048 map over 70 m, redrawn every frame.
  - `b77efb3` fixed the "flight of steps down every steep bank" by widening and doubling the filter taps on faces the sun only grazes:

```glsl
float graze = 1.0 - smoothstep(0.08, 0.5, dot(N, uSunDir));
float t = uShadow.x * mix(0.75, 2.1, graze);
// if graze > 0.02: 4 more axial taps at 0.62t
s = mix(s, s * 0.5 + s2 * 0.125, graze);
```

- **Change to the bible**: state the day-cycle baseline in §2.1, and add the grazing-angle kernel.

**§2.4: contact as a multiplied wash, and through grass**
- **Verdict**: WORKED, with other values
- **What happened**:
  - No GTAO; the room has no normal target.
  - The disc became a multiply blend (`DstColor × src`, destination alpha kept): 0.62 under open sky, 0.8 under the hills. The bible's 0.35 failed on the phone.
  - Radius `clamp(girth*1.25+0.16, 0.4, 1.9) * (1+0.22*lift)`; gone by 2.5 m off the ground; a dark core under the soles (`4ddae6e`).
  - Grass blades hid the disc, so the eight nearest bodies go to the grass and terrain shaders as `uBodies[8]` (`a94f5bb`).
  - Per-frame records are pooled now. The critic's code read found the allocation (C01, fixed in `03b1628`).
  - Still open in target-loop round 7: "boots have little contact".
- **Change to the bible**: "Multiply, 0.62 under open sky." Add the grass trap: "Pass the nearest 8 bodies to the grass shader."

**§2.5: fill as two numbers**
- **Verdict**: WORKED for the land: sky ×1.55, shade 40% toward the tinted grey, warm sun ×(0.99, 0.9, 0.74). No swing on the land all night.
- **Change to the bible**: none (the subject's term is under law 3).

**§2.8: lamp map, rebaked as fires are lit**
- **Verdict**: WORKED (`26e8b9c`)
- **What happened**:
  - 512² over 500 m in RGBA8, stored as `v/(1+0.25v)*127.5` so "a pool never clips to a flat disc".
  - The bible's falloff, with decay 1.6. Reach: lamps 12, fires 15, beacons 40.
  - Rebaked whenever the set of lit fires changes.
  - The point light keeps only the flicker, at about 43% of its old power.
  - Pools count by night (`uLamp.x` 0.1 → 1 with the sun) and on unwoken land; by night they are laid in broken strokes (`b5bc56b`).
  - Critic: "Flame changed the yard's value and colour."
- **Change to the bible**: add rebake-on-state-change, the 8-bit shoulder, and the baked-pool-plus-live-flicker split.

## 3. Atmosphere and sky

**§3.2: one function, regional inputs**
- **Verdict**: WORKED, plus MISSING values
- **What happened**:
  - One haze function serves every material and the grass.
  - `bd4dfa8` gave each country its own air as multipliers on sun, sky and fog plus a haze density, blended by where the eye stands:
    - bog: haze 2.4, fog (0.98, 0.97, 0.78)
    - ridge: haze 0.5, sky (0.82, 0.97, 1.26)
    - thicket: haze 1.7
  - The critic's G5 was 8 before and after, so the score change can't be credited to it.
- **Change to the bible**: "Regional air goes in as multipliers and a density into the one function, never a colour mixed over it", with this table.

**§3.4: cumulus lobes**
- **Verdict**: IGNORED (no harm seen)
- **What happened**: ink clouds stayed a noise threshold drawn as "paper left unpainted" (`fd2bd84`). The critic never named the sky.
- **Change to the bible**: a status note on §3.4.

## 4. Surfaces

**§4.9: procedural boards on round parts give moire**
- **Verdict**: MISSING (trap)
- **What happened**: board grain laid from world position and normal gave "fine moire rings on any round timber seen close". The fix (`7cab9b2`) lays bark strips by the angle round the grain, 14 to a turn, sized with `fwidth`, and switches on curvature:

```glsl
float bent = step(2e-5, dot(fwidth(N), vec3(1.0)));
float turn = atan(dot(N, cross(gd, gu)), dot(N, gu)) * (14.0/6.2832);
float girth = length(fwidth(vWp)) / max(fwidth(turn), 1e-5);
float across = bent > 0.5 ? turn + wander : dot(vWp, sd) / 0.23;
```

- **Change to the bible**: add this as a §4.9 trap.

## 5. Form, terrain and far distance
- **Verdict**: IGNORED (see law 2).
- **What happened**: law 1 was followed piece by piece: far crowns (`44b014e`: a 20-face ball "showed as a hexagon"), megaliths, towers and barrow stones were rebuilt as geometry. The terrain function was not touched.

## 6. Vegetation and water

**§6.1: grass cost, and the pen beside every blade**
- **Verdict**: WORKED in this look; WRONG-VALUE on cost
- **What happened**:
  - Painted three-value blades with combed swaths (`2d6394a`, `15f2689`). The far bands were gone by pass 4.
  - Cost is about 1M triangles of grass per open hill, against the 54k §6.1 quotes for all plants.
  - The crease test drew a fold beside every blade, "a field of grey stipple". The fix (`be2db6c`) requires all taps to lie on surfaces that take a line.
- **Change to the bible**: update the §6.1 cost line and point it at the governor.

**§6.3: crowns**
- **Verdict**: WORKED (under a line)
- **What happened**: `9b70bca` builds a crown from 3–4 icos at 0.58–0.78 of its radius, squashed 0.74, plus `3+rad` small sunlit lobes on top. No crown fault was named after pass 1.
- **Change to the bible**: a §6.3 status note: the Western failure was light on flat facets, not the solid crown.

**Water under an ink line**
- **Verdict**: MISSING
- **What happened**:
  - The pen was drawn through water ("a wader was a glass figure"). Water now writes its opacity into the veil (`3fc3ce4`).
  - Sky strokes laid in world axes became "hairs running from the far bank to your feet" 230 m out. They are now measured from the eye, as a bearing and a distance (`e433a56`).
- **Change to the bible**: goes in the new stylised section (M2, M4).

## 7. Characters

**§7.1: one face model**
- **Verdict**: WORKED
- **What happened**: blinks, mouth bursts in talk, brows (`c32349c`); a face per owner (`6489f65`); a seated speaker nods and lifts a hand (`0a44bea`); a smile at hand-in (`f8c2e6a`). Critic A7 went 5, 5, 6, 8, 8.
- **Change to the bible**: none.

**§7.5: rest-pose space for hides and cloth**
- **Verdict**: WORKED, as an extension
- **What happened**: `vRest` is used for every hide and cloth, projected on the normal's dominant axis "so it stays on the body" (`c66b701`, `3f12ef9`). A4 rose to 8.
- **Change to the bible**: widen §7.5 to "any pattern on a skinned body is laid in rest-pose space".

## 9. Effects and camera

**§9.4: the cut before the lens, made proven**
- **Verdict**: WORKED beyond the entry, plus a FAILED variant
- **What happened**:
  - Every non-living material is cut away "in the hero's own shape, hood to boots". The radius is constant on screen, applies with the hero 2–15 m off, and ends 0.45 m before them (`0baa045`).
  - A dithered foliage fade "hung as a dark stippled veil over half a phone" (`36335ba`). The fix drops whole clumps within 3 m of the lens-to-hero line, only above the hero's height + 2.2 m, plus anything within 0.9 m of the lens (`5512768`, `aca929e`).
  - Critic P3 (orbit) went 5 → 7; G4 (composition) went 5 → 8.
  - Folk are still not cut.

```glsl
vec3 atH = uCamPos + toF * (hl / max(along, 0.001));
float hy = clamp(atH.y - uPlayer.y, 0.3, 1.5);
float off = length(atH - vec3(uPlayer.x, uPlayer.y + hy, uPlayer.z));
if (off < mix(0.42, 0.74, smoothstep(0.3, 0.8, hy)) * (0.78 + 0.22*th)) discard;
vec3 mid = vWp - normalize(vN) * 1.4 - uCamPos;   // foliage: whole clumps
if (length(mid - wH / max(wl, 0.001) * wt) < 3.0) discard;
```

- **Change to the bible**: raise §9.4 to proven, with this code. Trap: "Never dither foliage out; cut whole clumps."

## 10. The image and the HUD

**§10.1: a post line has no AA**
- **Verdict**: MISSING (open)
- **What happened**: the line is computed after the MSAA resolve and there is no FXAA. It stair-steps on the low tier, and I found no commit that fixed it.
- **Change to the bible**: add a trap: "Run FXAA after the line, or draw it at device pixels, on the phone tier."

**§10.9: dials, then baked**
- **Verdict**: WORKED
- **What happened**: `?look=ink|paint|paper` on three cameras, with desktop, phone and low frames, a cost table and a ranking. Spike 19:00, board 19:09, ink the default at 19:17 (`0eb627f`). `?look=old` is kept until a phone reading.

**§10.8: the loading screen**
- **Verdict**: WORKED
- **What happened**: `e5b10d6`, `1c8dab6`; ROUND-1-CHECK Fix 01 "done"; title row U1 went 7 → 8.

## 11. Running a remaster

**§11.2.4: read receipts**
- **Verdict**: IGNORED (after the first hour)
- **What happened**:
  - `LOOK.md` has two receipts: lane S at 19:00 and the lead at 19:21.
  - About 120 later picture commits across §4, §6, §7, §9 and §10 have none.
  - The bible is named in two source comments and one commit body. LOOK.md's Rounds table stops at round 1.
- **Change to the bible**: "The first commit in an area adds its receipt row. The hand-over lists each area with its receipt or 'built without one'."

**§11.2.3: generated targets**
- **Verdict**: PROCESS (the bible conflicts with Jake's order)
- **What happened**:
  - Jake at 21:03: "the best way to remaster anything is to make target mockups ... and to loop in that direction."
  - Codex painted 12 targets plus character sheets. Over seven rounds it wrote 3–8 buildable gaps per frame (`astra/loop/r*`), and the lead built them.
  - Example: the yard notes became `7ff0778`, `c297f82`, `d7ce04a`, `ee05e24`, `93bfb12`.
  - One colour move followed the targets (`8216700`: paint at 0.7 of paper). No shade swing is visible after it.
- **Change to the bible**: rewrite §11.2.3: "A generated target may drive a gap list of forms, sized in screen pixels. It never sets a colour value. The painter is not the critic." Point to `MOCKUPS.md` as the model brief.

**§11.4: a style spike for a stylised room**
- **Verdict**: PROCESS (departure, and it worked)
- **What happened**: there was no renderer spike; the departure is logged. A style spike took its slot, ran under an hour, and decided the night.
- **Change to the bible**: add a style spike to §11.4 for rooms whose `LOOK.md` declares a stylised look.

**§11.5: the critic**
- **Verdict**: IGNORED
- **What happened**:
  - One Codex lane was critic, target painter, item checker and phone playtester. It was interrupted mid-report to paint.
  - Its brief told it to read REVIEW-R1's scores, the 7.5 bar, the plan and `git log --since="12 hours ago"`.
  - Each pass was scored "against the" previous one. Severities were blocker/major/minor, not 3/2/1.
  - Scores went 6.19 → 6.75 → 7.15 → 7.67 → 7.78. The lead's blind count was 7.21: "the critic gave 8 to many rows the lead holds at 7".
  - Its sixth look, judging changes made toward its own paintings: "All seven picture changes are **better**."
  - On the credit side, it found real code bugs (C01, D04, D11, D12) and kept fault ids across passes.
- **Evidence**: `astra/BRIEF.md`; `CRITIC-R1.md` lines 378-420, 1630.
- **Change to the bible**:
  - The critic is a fresh agent and never the painter.
  - Its brief has no scores, bar, plan or git.
  - Code review is a separate lane.
  - Faults carry ids across rounds.
  - A whole-game review is not the look critic: the six graphics rows went 6.50 → 7.67 while G3 never moved.

**§11.6: stop rules**
- **Verdict**: PROCESS (partly applied)
- **What happened**: the flame over the hero was named in four passes. The fixes were per effect; the last one did find the cause in code. No debug view came before the third fix, and bloom was never tested.
- **Change to the bible**: "For a fault named three times, list every system that draws on those pixels and A/B each before the next fix."

**§11.8: bible faults and where evidence goes**
- **Verdict**: IGNORED
- **What happened**: `NEXT.md` never mentions the bible. The critic's evidence (8 links in `CRITIC-R1.md`) and all the gap notes live in `/private/tmp` scratch; only the 14 target images reached the repo.
- **Change to the bible**: a mandatory "Bible faults" heading in `NEXT.md`, and critic evidence copied to `docs/look/critic/rN/` before the hand-over.

## Missing: a stylised (NPR) section

**M1. The ink line from depth alone** (`look.ts:392-421`)
- The 25 ShaderMaterials write only colour, so there is no normal target.
- Silhouettes come from the signed second difference of `near/z`, drawn on the nearer side only.
- Creases are a turn of more than about 35° between slopes, faded from 110 to 340 m.
- It costs 10 reads in the last pass and no draws.

```glsl
float r = ps * mix(1.25, 3.0, clamp(5.0 / z, 0.0, 1.0));
float lx = (wl + wr - 2.0*wc)/wc, ly = (wd + wu - 2.0*wc)/wc;
float sil = smoothstep(0.022, 0.05, max(-lx, -ly));
float turn = max(abs(atan((wc-wl)/pr) - atan((wr-wc)/pr)), abs(atan((wc-wd)/pr) - atan((wu-wc)/pr)));
float crease = smoothstep(0.6, 0.95, turn) * cont * (1.0 - smoothstep(110.0, 340.0, z)) * smoothstep(0.5, 0.9, vn);
float line = max(sil, crease*0.75) * pressure * mix(1.0, 0.55, smoothstep(50.0, 500.0, z)) * veil;
vec3 ink = min(vec3(0.085, 0.045, 0.062) + col*0.12, col*0.42);
```

- Traps:
  - Creases turn to noise past about 400 m at 24-bit depth.
  - A line on both sides of a silhouette rings every grass blade.
  - A crease needs all its taps on line-taking surfaces.
  - The ink must never be lighter than its ground.
  - Brightness cannot stand in for a mask.

**M2. The veil: scene alpha as the line's mask**
- Grass and glow write 0.
- Blended effects use `veilBlend` (`CustomBlending`; `blendSrcAlpha = Zero`, `blendDstAlpha = OneMinusSrcAlpha`).
- Water writes its opacity.
- Normal blending raises alpha, which defeats the mask.

**M3. A paint model**
- Paper (0.86, 0.79, 0.64); paint at `LK_BODY` 0.7 of paper; chroma capped at 0.86.
- Wake front: ±0.17 noise, `smoothstep(0.455, 0.5)`, the edge darkened 30%, a dry-brush fringe beyond it (`ffa5555`).
- Asleep land is a fixed step under paper white (`1ca7d90`).
- Night is an indigo wash on its own factor, not lamp gain (`3e4bcf3`). Firelit grass is straw on top, slate at the root (`7f930b0`).
- Under the hills: slate terraces (`ab16bd5`, `dfd516a`).
- Paper tooth ±5.5%, multiplied.
- Four traps, each law 3 met again in paint: snow, grey-brown dawn, lilac page, lime firelight.

**M4. Strokes measured from the eye**
- Use a bearing in whole turns and a distance from the eye (`e433a56`), never world axes.

**M5. A target loop as the look's engine**
- It conflicts with §11.2.3. The repo's own `look-loop` skill does the same thing, so the bible and the skill disagree; reconcile them.

## Process
- **Lanes on one machine and one checkout** (PROCESS):
  - Other lanes' edits reload the dev page and drop a staged camera.
  - Vite needs `--bypass-lock` for a second dev server in one checkout.
  - The critic played from an archived copy of HEAD.
  - A frame run made during another lane's shoot was noise.
  - Change: every lane serves its own copy of HEAD on its own port, and nobody times frames during another lane's shoot.
- **One change, one frame pair, one commit** (WORKED):
  - Jake withdrew the Fable subagents at 18:54 (`2dc4816`).
  - The lead alone made about 120 picture commits in 12 hours, with 92 before/after frames.
  - Change: put that cadence into §11.3.
- **Scope beyond graphics** (PROCESS):
  - The whole-game brief made the look one phase of ten.
  - The bar was met at pass 4 (00:00), and the session kept building to 08:52 on Jake's "Still building".
  - Change: none.

## Jake's words in the room
The room records no verdict of Jake's on the finished look. His reactions are in the session digests, which are left to the other reviewers.
- 12-03 18:42 (`c3c62f2`): "the full V2", "all the graphics and polish you can muster", "turn this slop tech demo into a fully finished game".
- 12-03 18:42, decisions table:
  - Art style: "Ink and wash storybook. Spike all three, board it".
  - Bar: "7.5+ overall, no review row under 6".
  - Scoring: "Lead runs a blind self-review; Jake the official".
- 12-03 18:54 (`2dc4816`, paraphrased in the plan): "Jake withdrew the Fable subagents."
- 12-03 21:03 (`7407964`): "the best way to remaster anything is to make target mockups ... of what the ultimate AAA PS5 version is and to loop in that direction."