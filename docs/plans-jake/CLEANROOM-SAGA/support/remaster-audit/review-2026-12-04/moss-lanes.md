I couldn't create `findings-moss-lanes.md`: the tool refused, saying subagents return findings as text instead of writing report files. The whole findings document is below, ready to save at `/Users/jakeverbaten/projects/games/wildshard/shard-showcase/tmp/bible-review/findings-moss-lanes.md`.

**Five-line summary**
1. Only two lanes were briefed from the bible: S (three-style spike) and C (camera). Jake cut both after about 11 minutes, but the lead built ink from S's spike and the camera from C's numbers, unchanged.
2. The bible has no entry for a stylised look. Lane S had to invent a depth-only ink line, a mask in scene alpha (the "veil") and a paper texture, all in GLSL. This is the biggest gap, and it has the best code to bring back.
3. The Opus lanes never opened the bible, yet built what it lists as untried or missing: a camera boom with a crane (§9.7), a quiet HUD and a loading screen re-baked by script (§10.8, §10.11), and tests that check the height function (law 2, §5.2).
4. §11 was mostly set aside: a style spike replaced the renderer spike, `LOOK.md` got two read receipts and one round all night, and no brief pasted a section. Jake, not the bible, decided who may do graphics.
5. The shared checkout cost lanes time until a private copy of HEAD (`tools/look/view.sh`) fixed it. That belongs in §11.

**Three highest-value changes**
1. **New entry: an ink line from depth alone.** Put it in §10 after 10.1, with lane S's GLSL (`src/render/look.ts:350-430`), the veil-blend code, the values and the traps listed below. It added zero draws, survived the low tier, and became the room's whole look.
2. **§11.3 and §11.8, the lane model.**
   - The lead does all look work.
   - At most three Opus lanes run at once, on engine and backend work; a form fault with a numeric test may go to one as geometry only.
   - Lanes are asked to wrap up, never killed.
   - A look lane's first commit is a handover note: measured baseline, design with starting values, traps.
   - Every lane shoots from a private copy of HEAD with hot reload off.
3. **§9.7 moves to a new §9 entry: travel framing as numbers, and a boom that respects walls.**
   - Framing: the `TRAVEL` table, the tilt formula, and a script that checks the hero's share of screen height.
   - Boom: the Rapier `stopAtPenetration` trap, the crane, the hero-shaped cut-away shader, and a check that replays the critic's exact input and logs every frame.

---

# Findings: the Mossgate lanes against the bible

> Written by: Claude (Opus, reviewer `moss-lanes`), 2026-12-04

Material: the 14 Mossgate subagent digests in `moss/agent-*.txt`. I read S, C, R, X, H, U and P in depth, and searched G and K with grep. I checked the claims against the room (`/Users/jakeverbaten/projects/game-demos/mossgate-clean-room`, `git log` and `git show`). Digest times are UTC. The room's git times are local (UTC-5): lane S's start at 23:44 UTC is 18:44 in `git log`.

## Summary

1. Only two lanes were briefed from the bible: S (style spike) and C (camera). Both were Fable lanes, and Jake cut them after 11 minutes ("graphics work fable only" in the lead). Their handovers still carried the night: the lead built ink from S's spike and camera framing from C's paper design, using C's numbers unchanged.
2. The bible has no entry for a stylised (non-photoreal) look. Lane S had to invent the ink line from depth, the "veil" in scene alpha and the paper tooth, and wrote all of it in GLSL. This is the biggest gap and has the best code to bring back.
3. The Opus engine lanes (G, R, P, U, K) never opened the bible, yet built things it lists as untried or missing: a camera spring arm with a crane (§9.7), a quiet HUD and a loading still re-baked by script (§10.8, §10.11), and invariant tests that fix the height function (law 2, §5.2).
4. §11 was mostly set aside: no renderer spike (a style spike instead), only two read receipts and one logged round all night, and no sections pasted into briefs. Who may do graphics was decided by Jake, not by the bible.
5. The shared checkout cost lanes time: hot reloads dropped staged shots, other lanes' half-written files broke the page, and Vite refused a second server. A private copy of HEAD (`tools/look/view.sh`) fixed it and should be in §11.

## Findings by bible section

### Law 9 (emitters are lamps), §10.5 bloom
- **Bible ref**: law 9, §10.5
- **Verdict**: WRONG-VALUE (did not transfer), plus a MISSING trap
- **What happened**: lane S's receipt kept the room's bloom as it was, "0.92, 0.55 as now". Those values are still at head (`src/render/engine.ts:157-158`: `bloom: 0.55`, `threshold: 0.92`). Law 9's 1.15 / 0.22 were never tried. While building the ink veil, lane S found that brightness cannot separate emitters from lit surfaces here: "a sunlit cream wall is as bright in linear light as the edge of a flame".
- **Evidence**: `engine.ts:157-158`; `docs/look/spike/README.md`, Traps; `2c18010` (a flame the lens stood inside whited out half the screen; it was fixed by thinning the flame, not by bloom).
- **Change**: under law 9, add: "1.15 / 0.22 are Brasscap's numbers on Brasscap's exposure. In a bright, low-contrast picture a sunlit pale wall reaches a flame's linear value (Mossgate), so no threshold separates them: mark emitters (scene alpha or a mask) and bloom only what is marked."

### §1.2 Two tiers chosen once (and law 10)
- **Bible ref**: §1.2, law 10
- **Verdict**: MISSING (trap)
- **What happened**: lane S shot all 24 "phone" frames at 402x874 in headless Chrome, and every one ran on the high tier, because "the headless browser has a mouse". Setting the low tier after load still kept high's grass density and draw distance, "because they are fixed when the world is built". §1.2's own `pickTier` (`isTouch && small`) behaves the same way.
- **Evidence**: spike README, "The frames"; lane S report, 00:10.
- **Change**: add a trap: "A desktop browser at 402x874 is the desktop tier: `pickTier` reads touch. Shoot the phone with `?tier=phone` in the URL, never by switching after load (grass and draw distance are fixed when the world is built). Label any frame without it 'desktop tier at phone size'."

### §1.8 The WebGL path
- **Bible ref**: §1.8
- **Verdict**: WORKED, but the bible covers only half the case (CONFUSING)
- **What happened**: Mossgate has 25 hand-written `ShaderMaterial`s, not `MeshStandardMaterial` with patches, so §1.8's recipe did not fit.
  - Lane S put every term of the look in one module, `src/render/look.ts`, as GLSL strings that `glsl.ts`'s shared chunks include. Each string is empty when the look is off.
  - It proved the default picture unchanged by diffing every shader's text with those strings emptied.
  - The lead's receipt: "The room stays on WebGL (§1.8), so each entry is built in the room's own GLSL". Every TSL code block in §2 to §10 had to be translated by hand.
- **Evidence**: `715babe`; spike README; `LOOK.md` "Lead: the look built"; REMASTER-PLAN "Departures from the bible".
- **Change**: add a third case to §1.8, "Hand-written `ShaderMaterial`s": put every look term in one module as chunks that are empty strings when off, prove the old picture is unchanged by diffing the shader text, and plan for porting each TSL entry by hand. Give proven entries a short GLSL sketch, or say that none exists.

### §2.4 Contact: GTAO, and the veil
- **Bible ref**: §2.4
- **Verdict**: CONFUSING (the WebGL API line), and WORKED (the veil carried over to a new use)
- **What happened**:
  - §2.4 says "On the WebGL path, `GTAOPass`". Lane S found this room cannot feed it: the shaders write only `gl_FragColor`, a second target would have to be written by all 25, and an override prepass "cannot place the grass".
  - The lead skipped GTAO: "no normal target on this path; the line and the disc do the job of contact".
  - §2.4's veil trap became the ink line's mask (receipt row: "No line on glow | §2.4 trap: coverage in alpha").
- **Evidence**: spike README, "Building ink for real"; `LOOK.md` tables; `src/render/look.ts:334-347`.
- **Change**: add a trap: "On WebGL with hand-written shaders, `GTAOPass` needs a normal pass that an override material cannot draw for grass or wind moved in the vertex shader. Use a contact disc, or a depth-only line." Then say the veil is a general mask for any screen-space pass, and show the blend that lets blended materials lower it:
```ts
// Mossgate src/render/look.ts:341
m.blending = THREE.CustomBlending;
m.blendSrc = THREE.SrcAlphaFactor;
m.blendDst = additive ? THREE.OneFactor : THREE.OneMinusSrcAlphaFactor;
m.blendSrcAlpha = THREE.ZeroFactor;
m.blendDstAlpha = THREE.OneMinusSrcAlphaFactor;
```

### §2.5, §2.8 Fill light and lamp pools (the lead's receipt)
- **Bible ref**: §2.5, §2.8
- **Verdict**: WORKED as followed; the outcome was judged only by the lead
- **What happened**: the receipt follows §2.5 ("two numbers, not eleven"; sky x1.55, 40% plum) and §2.8 (a 512 px baked map over 500 m, decay 1.6, reach 12; fires reach 15, the beacon 40). Round 1, "Lanterns light nothing", was fixed by these pools (`26e8b9c`).
- **Evidence**: `LOOK.md` receipt and "Round 1"; `26e8b9c`.
- **Change**: none to the entries. Add Mossgate's values to §2.8 as a second room.

### §5.2 Fix the height function (law 2)
- **Bible ref**: §5.2, law 2
- **Verdict**: WORKED, with a new method: an invariant test, run by a non-graphics lane
- **What happened**:
  - Lane R was sent to fix the ford's water hanging as a slab. It first wrote a test: at every step of the drawn ribbon, the land at each edge is no more than 0.15 m below the water.
  - On HEAD, 61 of 128 edges failed (worst 4.33 m) and 69 water samples lay on the lane.
  - The fix changed the function, not the dressing. `streamBank` only raises land: 0.4 m over the water from 3.6 m out, a 31 degree inner face, a 2.5 m crest, an 18 degree shoulder. `waterAt` now reads the same triangles that are drawn. Both counts went to zero.
  - The same lane then fixed the Great Barrow's "brown teeth": a test failing on 11 hole cells, then a cut by half cells.
- **Evidence**: `fa044f5`, `69db2cb`, `0db0404`; `src/world/streambank.test.ts`, `src/world/mouths.test.ts`.
- **Change**: add: "Write the fault as a test over the function before fixing it: it must fail on HEAD and pass after. A form fault with a numeric test can go to an engine lane if the brief says 'geometry only, not the shader'."

### §9.4 Screen-door mask for posts
- **Bible ref**: §9.4
- **Verdict**: CONFUSING for this room; the room built a different mask (not judged in my material)
- **What happened**: lane C found §9.4 did not fit: "Kit posts are merged into wall meshes and cannot be masked alone without an attribute". Folk also have thin colliders, so they need their own fade. The lead then added a cut to every toon material: fragments between the lens and the hero are discarded in the hero's shape, with a dithered rim. The camera sweep passes through cylinders thinner than `THIN = 0.72` m.
- **Evidence**: `docs/media/v2/camera/HANDOVER.md`; `59cccba`, `0baa045`; `camera.ts:389`.
- **Change**: add as the alternative for rooms without a per-material attribute:
```glsl
// Mossgate src/render/toon.ts at 0baa045
vec3 toH = uPlayer.xyz + vec3(0.0, 0.95, 0.0) - uCamPos;
float hl = length(toH); vec3 hd = toH / max(hl, 0.001);
vec3 toF = vWp - uCamPos; float along = dot(toF, hd);
if (hl < 15.0 && hl > 2.0 && along > 0.0 && along < hl - 0.45) {
  vec3 atH = uCamPos + toF * (hl / max(along, 0.001));
  float hy = clamp(atH.y - uPlayer.y, 0.3, 1.5);
  float off = length(atH - vec3(uPlayer.x, uPlayer.y + hy, uPlayer.z));
  float th = fract(dot(gl_FragCoord.xy, vec2(0.7548777, 0.5698403)));
  if (off < mix(0.42, 0.74, smoothstep(0.3, 0.8, hy)) * (0.78 + 0.22 * th)) discard;
}
```
  Trap: a sweep that skips thin cylinders also passes through folk, so folk need their own fade.

### §9.5 A composed first frame, §10.8 the loading screen
- **Bible ref**: §9.5, §10.8
- **Verdict**: WORKED; §10.8's trap was hit once and fixed; a new cause of the first-frame fault
- **What happened**:
  - Lane U built the loading screen from a still of the game's own title shot. A script, `tools/bake-loading.sh`, bakes it again (`?bake=1` holds the title at t = 0).
  - The still stays up until the first frames have compiled every shader.
  - It found why the first frame was upside down: the title shot started before the camera rig had ever updated, so "the shot began 236 m underground".
  - Critic scores for the loading screen went 0 (REVIEW-R1), then 7. Pass 3 noted "Its buildings had a different value from the live paper village", which is §10.8's stale-capture trap. After the re-bake (`1c8dab6`) the score was 8.
- **Evidence**: `e5b10d6`, `1c8dab6`; `docs/CRITIC-R1.md:491, 941, 1206`.
- **Change**: in §10.8, keep a bake script, run it after every look commit, and keep the still up until the first frames have compiled. This might explain Brasscap's unexplained light pop between title and load (my inference, untested). In §9.5, add a trap: a shot started before the camera rig's first update begins at the origin.

### §9.7 A spring arm that respects walls (untried in the bible)
- **Bible ref**: §9.7, and travel framing (missing)
- **Verdict**: MISSING, now built by lanes C and G and the lead; unproven (the critic still names one bend)
- **What happened**:
  - Lane C measured the baseline: in portrait the hero was 0.24 of the screen's height, feet at 0.27, dead centre.
  - Its paper design was built by the lead with the same numbers (`4635439`):

    | Layout    | Boom  | Feet | Shoulder |
    |-----------|-------|------|----------|
    | Portrait  | 6.6 m | 0.15 | 0.5 m    |
    | Landscape | 5.7 m | 0.10 | 0.6 m    |
    | Desktop   | 6.1 m | 0.10 | 0.7 m    |

    Desktop feet were later moved to 0.2. The tilt is solved from depth: `tilt = atan(-(feetNdc*tan(vfov/2) + anchor/depth))`. The lens is a 0.22 m ball.
  - Lane G hit a Rapier trap. With `stopAtPenetration` true, a boom that starts touching a wall reads zero room, so the lens slammed in to the hood and out again several times a second. The fix is `castShape(..., !leaving, ...)`.
  - Lane G added a crane: a list of swings tried cheapest first, `[shoulder kept, swing up in radians]` = `[[1,0],[1,0.15],[0,0],[1,0.3],[0,0.15],[1,0.45],[0,0.3],[1,0.6],[0,0.45],[1,0.75],[0,0.6],[0,0.75]]`. It looks 1.3x further than it reaches, swings in fast (damp 25), lets down slowly (1.6), and keeps the boom inside the cave grid underground.
  - Not closed: the Long Stair's first covered bend was named in five critic passes. Lane R "could not reproduce the short boom".
- **Evidence**: `27414fe`, `4635439`, `ca7322c`, `68a30b7`, `5850fcd`, `f24969a`; `camera.ts:195-330, 385-398`; `physics.ts:183-195`; `docs/CRITIC-R1.md:805, 889, 1075, 1174, 1335, 1539`.
- **Change**: a new §9 entry, "Travel framing as numbers, and a boom that respects walls", marked unproven. It should have the framing table, the tilt formula, a projection script that checks the hero's share of screen height, and the crane list. Traps:
  - The `stopAtPenetration` pumping above.
  - A collider meant only for the hero must be in a group the camera ignores (`f24969a`).
  - The check is a replay of the critic's exact input, logging boom length and hero visibility every 0.25 s.

### §9.7 Hit-stop (untried in the bible)
- **Verdict**: MISSING, now built on the rules side; not judged
- **What happened**: lane K added hit-pause values, in ms:

  | Blow   | ms  | Kill tier | ms  |
  |--------|-----|-----------|-----|
  | Light  | 50  | Normal    | 80  |
  | Ranged | 20  | Rare      | 110 |
  | Heavy  | 90  | Elite     | 180 |
  | Stagger| 120 | Boss      | 260 |
  | Block  | 35  |           |     |

  The pause plays at 4% speed, then the swing holds its contact pose for two more frames.
- **Evidence**: `src/game/combat/weight.ts:8-16`; `docs/COMBAT.md` "Hit weight".
- **Change**: add these as Mossgate's starting values in §9.7, still unjudged.

### §10.1 Edges in tones (as used by the ink line)
- **Verdict**: WORKED. Lane S's receipt row: "Line drawn in tones | §10.1: edges after the curve | after the grade". The line comes after the curve and grade and before the vignette, the paper tooth and the dither.
- **Change**: none to §10.1. The new ink entry should cite it.

### §10.9 Live look dials, then baked
- **Verdict**: WORKED as a tool; IGNORED on the bake
- **What happened**: the spike ran behind one dial (`?look=ink|paint|paper`), and the default was proven unchanged. After ink was chosen, `?look=old` stayed in for comparing ("it goes when the look is done"). It was still in `look.ts:4-11` in the morning, against §10.9's trap.
- **Change**: "A style spike is a dial of whole looks. Delete the losers in the commit that makes the winner the default. If the old look is kept for comparing, put its removal in `NEXT.md`."

### §10.11 A quiet HUD (untried in the bible)
- **Verdict**: MISSING, now built and passed by the critic (not yet judged by Jake)
- **What happened**: lane U wrote the rules as pure functions with tests (`c078121`, `aede1cd`):
  - At most five elements at rest (a phone shows 4).
  - The middle of the screen, 30-70% across and 22-75% down, belongs to the game.
  - One notice lane, 2.5 s per item, repeats folded into one line with a count.
  - Each tip is shown once.
  - `hud.check()` measures the boxes in three layouts and fails on any overlap.

  The critic's "HUD minimal" score went 6, 7, 7, 8.
- **Evidence**: `docs/CRITIC-R1.md:492, 711, 943, 1208`; `tools/hud-check.sh`.
- **Change**: move it into §10 as built, with these numbers and the overlap check as its Check line.

## Missing

### A stylised look: the ink line from depth, the veil, the paper
- **Verdict**: MISSING. This is the highest-value gap.
- **What happened**: the Brasscap survey said at 23:34, before any build: "There are no toon outlines in this room; the bible's only outline advice is 'no outline drawn' for clouds." Lane S invented a depth-only ink line in about 15 minutes of work. The room adopted it as its whole look (`0eb627f`) 17 minutes after the spike's last commit.
  - Cost at the yard camera: draws 450 / 426 / 349 with or without ink; render time 1.8 to 1.9 ms on this Mac, within noise.
  - Per pixel: 5 depth reads, 1 scene read and 4 noise reads. Phone fill rate was not measured.
- **Evidence**: `715babe`, `0ddd3a3`, `0eb627f`; `look.ts:350-430`.
- **Change**: a new entry in §10 after 10.1, "An ink line from depth alone", status built, adopted and unjudged by Jake:
```glsl
// Mossgate src/render/look.ts (head). w = near/z is linear across the
// screen on any plane: its second difference is 0 except at a jump or crease.
float invDepth(vec2 uv){ return 1.0 - texture2D(tDepth, uv).r * (1.0 - uNearFar.x / uNearFar.y); }
vec2 uvw = vUv + (texture2D(uNoiseTex, q / 420.0).rg - 0.5) * 2.6 * ps * uView.xy; // wobble
float wc = invDepth(uvw), z = uNearFar.x / wc;
float r = ps * mix(1.25, 3.0, clamp(5.0 / z, 0.0, 1.0));           // thicker near
float lx = (wl + wr - 2.0 * wc) / wc, ly = (wd + wu - 2.0 * wc) / wc;
float sil = smoothstep(0.022, 0.05, max(-lx, -ly));                // nearer side only
float pr = uView.z * r * wc;
float turn = max(abs(atan((wc-wl)/pr) - atan((wr-wc)/pr)), abs(atan((wc-wd)/pr) - atan((wu-wc)/pr)));
float cont = 1.0 - smoothstep(0.03, 0.06, max(abs(lx), abs(ly)));
float crease = smoothstep(0.6, 0.95, turn) * cont * (1.0 - smoothstep(110.0, 340.0, z)) * smoothstep(0.5, 0.9, vn);
float line = max(sil, crease * 0.75);
line *= clamp(0.72 + 0.5 * texture2D(uNoiseTex, q / 150.0).b, 0.0, 1.0) * mix(1.0, 0.55, smoothstep(50.0, 500.0, z));
line *= clamp(sc.a, 0.0, 1.0) * (1.0 - smoothstep(3.0, 6.0, max(sc.r, max(sc.g, sc.b)))); // the veil
vec3 ink = min(vec3(0.085, 0.045, 0.062) + col * 0.12, col * 0.42); // never lighter than its ground
col = mix(col, ink, line * 0.92);
```
  - **Values**: about 1.5 css px far and 3 px near; creases fade from 110 to 340 m; the ink is never above 42% of its ground (round 1: "Night line glows orange"); paper tooth `col *= 1 + (tooth - 0.5) * 0.11`.
  - **API**: a `DepthTexture` on the scene target, which three resolves from MSAA. No normal pass, no MRT.
  - **Traps**:
    - 24-bit depth turns creases to noise past about 400 m; fade them.
    - Draw silhouettes on the near side only, or every grass blade gets a line.
    - Brightness cannot stand in for the veil.
    - Fire and smoke need `veilBlend`, because normal blending raises alpha.
    - A bilinear read of the veil gives accidental hatching on thin blades; the lead kept it on purpose (`742d031`).
    - On the low tier (503 px wide, no MSAA) the line is 2-3 px with stair-steps.
    - Two tones make banding in the height function louder (law 2).
    - The asleep wash and the shade must differ in value, not only in hue (round 1: "Asleep land reads as snow").

### Measuring frame cost on a WebGL room
- **Verdict**: MISSING
- **What happened**: the brief asked for a requestAnimationFrame median. Every look sat at the 16.7 ms vsync cap, so it said nothing. Lane S timed `render()` plus `gl.finish()` instead, which was still within noise: the table "shows only that no look adds draws or triangles ... nothing about a phone's fill rate".
- **Change**: add to §1.9: "On desktop the rAF gap sits at vsync. Time `render()` plus `gl.finish()`, report draws and triangles from `renderer.info`, and treat a difference under about 0.3 ms as noise. For a post pass, count texture reads per pixel and mark phone fill rate as owed."

## Process (§11)

### §11.3 Who does graphics
- **Verdict**: PROCESS (Jake overrode the bible)
- **What happened**: Jake at 23:54: "all fable in main agent and max 3 opus subagents" and "graphics work fable only, opus work for engine & backend". The plan was rewritten (`2dc4816`) and every later lane was Opus and kept out of `src/render/**`. Graphics went to engine lanes only as geometry with a numeric test: lane R's `water.ts` and `terrainMesh.ts` work, under the lead's carve-out "geometry only, not its shader".
- **Change**: replace "at most 20 subagents" with: "The lead does all look work. At most three lanes run at once, on engine and backend work. A form fault with a numeric test may go to a lane as geometry only. Running lanes are asked to wrap up, never killed."

### §11.4 The renderer spike, replaced by a style spike
- **Verdict**: PROCESS (a departure, logged as §11.8 asks)
- **What happened**: the plan says "No renderer spike (§11.4) ... The night goes to the style." Instead it ran three looks behind one dial on three fixed cameras, at desktop and phone size, with a cost table, a ranking, next steps and traps. Ink was built 17 minutes later.
- **Change**: add §11.4b "The style spike": two or three styles at the render level only, behind one URL dial, on three cameras chosen for the room's mechanic (Mossgate: one with the wake edge in frame). Shoot desktop and `?tier=phone`, report draws and per-pixel reads, board it, pick one, delete the rest. Time box two hours.

### A stopped lane's handover carried the work
- **Verdict**: PROCESS (worked)
- **What happened**: lane C was stopped after 12 minutes with no code. Its handover (baseline, design with starting values, hooks, nine traps) was built by the lead four minutes later, numbers unchanged, along with its private-copy script (`27414fe` then `4635439`). Lane S's shot scripts became `tools/look/`.
- **Change**: in §11.3: "A look lane's first commit, before any code, is a handover note: measured baseline, design with starting values, traps."

### Shooting from a shared checkout
- **Verdict**: PROCESS (agents lost time here)
- **What happened**:
  - Hot reload restarted the page on every other lane's save and dropped staged cameras (lanes C, S, U).
  - Another lane's half-written import broke the page.
  - Vite 8 refused a second dev server without `--bypass-lock`.
  - The fixes: lane C served `git archive HEAD` plus its own files with hot reload off, and lane X used a worktree. The lead turned C's script into `tools/look/view.sh` (`4635439`). After that every brief named it, and lanes R and P shot from it for hours without these faults.
- **Change**: add to §11.8: "Shoot only from a private copy, HEAD plus your own files, with hot reload off."

### Read receipts and rounds
- **Verdict**: IGNORED after the first hour
- **What happened**: `LOOK.md` has two receipts (lane S, and the lead's light and atmosphere) and one round. Dozens of `Look:` commits followed with no receipt (cloth `3f12ef9`, hides `c66b701`, flowers `e31b3c4`, bark `7cab9b2`, the dry-brush front `ffa5555`). Lane S's receipt shows receipts work when a lane's brief asks for one.
- **Change**: "One line per area before that area's first commit. At hand-over, compare the `Area:` prefixes in `git log` with the receipts and rounds; anything missing goes in `NEXT.md`."

### "A lane brief carries its section pasted in"
- **Verdict**: IGNORED without harm, and CONFUSING as a rule
- **What happened**: S's and C's briefs named § numbers instead. Both lanes grepped the headings and read by line range within their first five calls; S also read §3.2 and §3.4 on its own. Context was the scarce resource: lanes X and U compacted after 13 and 27 minutes of reading their lists.
- **Change**: "A brief names the entries to read whole; the lane reads them by heading. Never paste a whole section."

### §11.6 Stop rules on a camera fault
- **Verdict**: PROCESS (the rule's look-only wording did not fit)
- **What happened**: the Long Stair bend was named in passes 1, 3, 4, 5 and 6. Three lane G commits and one lane R commit tried it. Lane G built a probe asking every 0.25 s whether the hero is in the picture; lane R still could not reproduce the fault. The critic had its own script, `bend.mjs`, and the lanes replayed it only partly.
- **Change**: "For a camera or motion fault, the debug view is a replay of the critic's exact input script, logging boom length and hero visibility each frame. Ask the critic for the script. A fix lands when the replay passes."

### A full real-input playthrough as its own lane
- **Verdict**: PROCESS (worked)
- **What happened**: lane P (5 h 20 min) played all 13 chapters by hand, beat the last boss on the second try, and logged 59 problems with owners. It found a phone freeze where one throw stopped the frame loop for good; the fix asks for the next frame first and guards each system (`5763475`). It routed visual faults to the lead, such as "The ending line says morning, but the Hollow behind Wren was night."
- **Change**: add to §11.3: "One lane plays the whole game by real input while the look is built, and sends visual faults to the lead with coordinates and a frame." Add to §1.5: "The frame loop requests the next frame first and guards each system."

## Jake's words (UTC)

My lane material holds no verdict from Jake on the finished look: he was asleep while it was built.

- 2026-12-03 23:30: "The art style is cute, lets double down on some kind of unique art style here."
- 23:30: "We are going to make a plan together, on how to take this mmo zone to the next level, brasscap & showcase have had the most remaster work, so borrowing from them is a start."
- 23:54: "i think im going to regret what i said, i think 'all fable in main agent and max 3 opus subagents' is a far better approach."
- 23:54: "Also graphics work fable only, opus work for engine & backend."
- 23:54: "ALso don't kill subagents, let the subagents finish their current task, checkpoint and gracefully wrap up etc."
- 2026-12-04 00:47: "continue, resume & rescue any subagents"
- 13:30: "You have to finish and commit what you have also"
- 16:14: "Are you done"
- Quoted by the lead in `docs/REMASTER-PLAN.md` (no timestamp): "the full V2", "all the graphics and polish you can muster", "turn this slop tech demo into a fully finished game".