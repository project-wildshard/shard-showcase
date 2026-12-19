// 13.8-19.8 s: light comes out of the air into the grass and is somebody. They
// look at their hands, see through them, get up, and find you there.
import * as THREE from 'three';
import { Figure, V } from '../figure.js';
import { OVER, RECIPE } from '../look.js';
import { arm, clamp, drift, hold, line, spring, step, trail, ypr } from '../motion.js';
import { Drift, Gather, History } from '../wisps.js';
import { AT, BEATS, YAW } from '../score.js';

const A = -30, B = 186;
const { ignite, burst, formed, eyes, hands, rise, up, turn: look } = BEATS;

const ARMS = (s) => ({
  lap: hold(s, { hand: [-0.02, -0.40, 0.20], point: [-0.55, -0.35, 0.8], palm: [0.1, 0.95, 0.1], curl: [0.5, 0.55, 0.6, 0.65, 0.7] }),
  lift: hold(s, { hand: [-0.04, -0.14, 0.31], point: [-0.35, 0.35, 0.85], palm: [0.1, 0.9, -0.4], curl: [0.35, 0.35, 0.42, 0.48, 0.55] }),
  see: hold(s, { hand: [-0.045, -0.005, 0.345], point: [-0.22, 0.86, 0.42], palm: [0.12, 0.35, -0.93], curl: [0.12, 0.12, 0.16, 0.2, 0.26], spread: 0.16, pole: [0.8, -1, -0.2] }),
  over: hold(s, { hand: [-0.085, 0.02, 0.345], point: [-0.35, 0.82, 0.45], palm: [-0.75, 0.1, 0.66], curl: [0.15, 0.06, 0.1, 0.16, 0.24], spread: 0.2, pole: [1, -0.8, 0] }),
  fold: hold(s, { hand: [-0.07, -0.03, 0.32], point: [-0.4, 0.75, 0.5], palm: [0.1, 0.4, -0.9], curl: [0.5, 0.62, 0.72, 0.8, 0.85], spread: 0, pole: [0.8, -1, -0.2] }),
  knee: hold(s, { hand: [0.02, -0.36, 0.28], point: [-0.3, -0.25, 0.92], palm: [0, -1, -0.15], curl: [0.25, 0.3, 0.32, 0.34, 0.36], spread: 0.1, pole: [1, -0.3, -0.5] }),
  side: hold(s, { hand: [0.16, -0.42, 0.05], point: [0.35, -0.8, 0.45], palm: [-0.2, -0.75, -0.6], curl: [0.2, 0.2, 0.25, 0.3, 0.35], spread: 0.15, pole: [0.6, -0.2, -1] }),
  heart: hold(s, { hand: [-0.105, -0.185, 0.175], point: [-0.92, 0.36, 0.12], palm: [0.1, 0.05, -1], curl: [0.1, 0.14, 0.18, 0.24, 0.32], spread: 0.22, pole: [0.45, -1, -0.1] }),
  hang: hold(s, { hand: [0.075, -0.478, 0.055], point: [-0.05, -1, 0.14], palm: [-0.9, 0, -0.35], curl: [0.25, 0.3, 0.36, 0.42, 0.48], pole: [0.5, -0.2, -1] }),
});

export default async function waking(root, ctx) {
  const g = new Figure(ctx.set, root, { own: true, hair: 0.0009, shade: 0.14 }), { body } = g, r = ctx.rng('waking'), y0 = ctx.heightAt(...AT), at = V(AT[0], y0, AT[1]), K = (keys) => (f) => line(keys, f), S = (keys, hz, damp) => spring(K(keys), A, B, hz, damp);

  // the whole of them: first the hips, then what follows the hips
  const lift = S([[rise + 4, 0], [up, 1]], 2.6, 0.82), ahead = S([[0, -0.07], [rise - 4, -0.07], [rise + 9, 0.075], [up, 0.055]], 2.6, 0.8);
  const lean = S([[0, 34], [burst, 31], [hands, 17], [rise - 5, 15], [rise + 7, 37], [rise + 19, 24], [up + 1, 1], [B, 2]], 2.4, 0.7), back = S([[0, 16], [formed, 12], [hands + 10, 8], [rise, 8], [up, -2], [look + 10, -3]], 2, 0.8);
  const nod = S([[0, 52], [formed - 6, 46], [hands - 2, 27], [rise - 12, 24], [rise + 8, 24], [up - 4, 2], [look - 2, -5], [look + 10, 1], [B, 1]], 2.4, 0.75), yaw = S([[0, 4], [hands, 0], [hands + 16, -5], [hands + 30, 6], [rise, 2], [up - 6, 7], [look - 5, 10], [look + 8, -33], [B, -33]], 2.9, 0.82);
  const twist = S([[up - 2, 0], [look - 1, 2], [look + 12, -11], [B, -11]], 2.0, 0.8), tilt = S([[hands, 0], [hands + 16, 4], [hands + 30, -4], [rise, 0], [look, 0], [look + 14, 3]], 1.8, 0.8);
  const arms = {};
  for (const [s, n] of [['l', 1], ['r', -1]]) {
    const P = ARMS(n), k = (list) => S(list, 3.1, 0.72);
    arms[s] = s === 'l' ? k([[0, P.lap], [formed - 12, P.lap], [formed + 2, P.lift], [hands + 3, P.see], [hands + 22, P.see], [hands + 28, P.fold], [rise - 1, P.lift], [rise + 8, P.knee], [rise + 20, P.knee], [up + 2, P.hang], [look - 1, P.hang], [look + 15, P.heart], [B, P.heart]])
      : k([[0, P.lap], [formed - 9, P.lap], [formed + 5, P.lift], [hands + 6, P.see], [hands + 13, P.see], [hands + 22, P.over], [hands + 29, P.see], [rise + 1, P.lift], [rise + 10, P.side], [rise + 18, P.side], [up + 7, P.hang], [B, P.hang]]);
  }
  const play = { l: spring((f) => [0, 1, 2, 3, 4].map((i) => 0.16 * Math.sin((f - i * 3.4) * 0.21 + 1) * step(hands - 4, hands + 4, f) * (1 - step(rise - 8, rise, f)) + 0.035 * drift(f, i + 2)), A, B, 4, 0.8), r: spring((f) => [0, 1, 2, 3, 4].map((i) => 0.14 * Math.sin((f - i * 4.1) * 0.19 + 2.4) * step(hands, hands + 8, f) * (1 - step(rise - 8, rise, f)) + 0.035 * drift(f, i + 9)), A, B, 4, 0.8) };
  const hip = body.h('pelvis').y, sole = body.h('foot_l').y, ball = body.h('ball_l').z - body.h('foot_l').z;
  const breath = (f) => Math.sin((f - 20) / 30 * 2 * Math.PI / 3.1);

  /** the body alone, in its own space; also what the hair and the motes are worked out from */
  const pose = (f) => {
    const k = lift(f), b = breath(f), w = 0.012 * drift(f, 3, 1.6) * k, put = step(rise + 18, up + 1, f), stride = Math.sin(Math.PI * put);
    const pel = V(0.02 * Math.sin(Math.PI * clamp(k)) + w, 0.305 + (hip - 0.014 - 0.305) * k + 0.004 * b, ahead(f) + 0.03 * Math.sin(Math.PI * clamp(k))), la = lean(f), chest = ypr(twist(f) + 0.6 * drift(f, 1), la + 1.2 * b + back(f) * 0.6, -w * 60 + tilt(f) * 0.25);
    // the right foot is tucked under, on its toes, till the hips are over the left; then it comes up beside it
    const tuck = 68 * (1 - put) + 26 * stride, rad = tuck * Math.PI / 180, heel = sole * Math.cos(rad) + ball * Math.sin(rad);
    const feet = { l: { at: V(0.105, sole, 0.17), pitch: 0, yaw: 9 }, r: { at: V(-0.10 - 0.01 * put, Math.max(sole, heel) + 0.05 * stride, -0.34 + 0.40 * put), pitch: tuck, yaw: -8 - 6 * put, toe: 0.05 } };
    body.pose({ pelvis: { p: pel, q: ypr(twist(f) * 0.35, la * 0.42 + 4 * (1 - k), -w * 70) }, feet, back: ypr(0, back(f) * 0.35), chest, neck: ypr(yaw(f) * 0.45 + twist(f) * 0.3, la * 0.55 + nod(f) * 0.42, tilt(f) * 0.4), head: ypr(yaw(f) + drift(f, 5), nod(f) + 0.8 * drift(f, 6), tilt(f)),
      arms: { l: arm(arms.l(f), chest, (i) => play.l(f)[i]), r: arm(arms.r(f), chest, (i) => play.r(f)[i]) } });
    body.push(at, YAW, 1);
  };
  const was = new History(g, pose, A, B), headAt = (f) => { pose(f); return V(0, 0.12, 0).add(body.p.head).applyMatrix4(body.world); }, lag = trail(headAt, A, B);

  // the body's front runs out from the heart: metres along the skin at each frame
  const form = K([[0, -0.6], [burst - 6, -0.6], [burst, -0.1], [burst + 18, 0.36], [formed - 12, 0.70], [formed - 2, 1.20], [formed + 6, 1.95], [formed + 8, 9]]), when = (far) => { let f = burst; while (form(f) < far && f < formed + 8) f += 0.5; return f; };
  const gather = new Gather(root, g, was, r, { count: 9000, when, size: 0.0021 }), off = new Drift(root, g, was, r, { count: 1500, size: 0.0013, life: 1.5, wind: [0.2, -0.09], rise: 0.13 });
  const lamp = new THREE.PointLight(0xffbe74, 0, 3.2); root.add(lamp);
  const fire = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms: { uK: { value: 0 }, uR: { value: 0.3 }, uAt: { value: V() }, uT: { value: 0 } }, ...OVER, depthWrite: false,
    vertexShader: 'varying vec2 vC; uniform vec3 uAt; uniform float uR; void main(){ vC=position.xy; vec4 v=viewMatrix*vec4(uAt,1.); v.xy+=position.xy*uR; gl_Position=projectionMatrix*v; }',
    fragmentShader: `#include <common>
      #include <hub_pars>
      varying vec2 vC; uniform float uK,uT; ${RECIPE}
      void main(){ if(uHubPass!=0) discard; float d=length(vC), a=atan(vC.y,vC.x), ray=.7+.6*hubNoise(vec2(a*5.,uT*1.4)); float ed=smoothstep(1.,.45,d), core=exp(-d*d*420.), halo=exp(-d*5.5)*ed*(.45+.75*ray*ray); vec3 c=mix(S_rose*.8+S_warm*.3,mix(S_warm,S_gold,.45),smoothstep(.1,.6,halo))*halo*1.15+S_gold*(core*9.+exp(-d*16.)*1.5); gl_FragColor=vec4(c*uK,clamp((halo*.85+core)*uK,0.,.97)); /* it dims the day round itself, so that it can be bright */ }` }));
  fire.frustumCulled = false; fire.renderOrder = 4002; root.add(fire);
  const burn = K([[ignite - 8, 0], [ignite - 3, 0.5], [ignite, 0.85], [ignite + 8, 0.95], [burst, 1.05], [burst + 5, 1.0], [burst + 20, 0.4], [formed - 14, 0]]), shine = K([[ignite - 6, 0], [ignite, 0.5], [burst, 0.8], [burst + 8, 1.2], [formed, 1.2], [rise, 1], [B, 0.9]]);
  const lids = K([[0, 1], [eyes, 1], [eyes + 5, 0.62], [eyes + 8, 0.7], [eyes + 15, 0.05], [hands + 18, 0.05], [hands + 21, 1], [hands + 25, 0.05], [rise + 8, 0.1], [rise + 11, 1], [rise + 15, 0.05], [look - 2, 0.12], [look + 3, 1], [look + 5, 1], [look + 12, 0.07], [B, 0.04]]);
  const wonder = S([[eyes, 0], [hands + 4, 1], [rise, 0.7], [up, 0.35], [look + 6, 0.75], [B, 0.6]], 2, 1), glad = S([[hands, 0], [hands + 20, 0.3], [rise, 0.15], [look + 4, 0.1], [look + 16, 0.42], [B, 0.55]], 2, 1), gaze = S([[hands - 4, 0], [up - 12, 0], [up - 8, 1], [look - 7, 1], [look - 4, 2], [B, 2]], 7, 1);

  const lie = nest(ctx, at, K([[ignite, 0], [burst, 0.15], [burst + 10, 0.8], [formed, 0.7], [B, 0.72]]));
  let flies; const clear = () => { // no butterfly crosses right in front of the lens
    flies = root.parent?.getObjectByName('butterflies') ?? true; const a = flies.geometry?.attributes.aFrom; if (!a) return;
    const p = ctx.camera(90).p; for (let i = 0; i < a.count; i++) { const x = a.getX(i) - p.x, z = a.getZ(i) - p.z, d = Math.hypot(x, z); if (d < 4) { a.setX(i, p.x + 4.5 + x); a.setZ(i, p.z - 4.5 + z); } } a.needsUpdate = true;
  };
  const beside = (eye) => eye.add(V(0.10, 0.05, 0)); // not into the lens: at somebody just by it
  return { update(f) {
    if (!flies) clear();
    const n = (f - burst) / 22; pose(f); lie(f); const palm = body.where('middle_01_r').lerp(body.where('middle_01_l'), 0.5 + 0.5 * Math.sin(clamp((f - hands) / 34) * 6.283)), far = body.where('head').add(V(0.5, -0.02, 2).applyQuaternion(ypr(YAW + 12))), eye = ctx.camera(f).p, z = gaze(f), to = z < 1 ? palm.lerp(far, z) : far.lerp(beside(eye), z - 1);
    g.settle({ t: f / 30, look: to, form: form(f), lag: lag(f), pulse: breath(f), gain: 1 + 0.15 * Math.exp(-n * n * 3), face: { blink: lids(f), browIn: 1.25 * wonder(f), browUp: 0.35 * wonder(f), part: 0.20 * wonder(f), jaw: 0.04 * wonder(f), smile: glad(f) } });
    if (f < burst + 2) for (const c of g.casts) c.visible = false; else for (const c of g.casts) c.visible = true;
    g.cast(ctx.sample); gather.update(f, g.heart()); off.update(f, form(f) - 0.2); lamp.position.copy(g.heart()).add(V(0, 0.02, 0)); lamp.intensity = shine(f) * (1 + 0.06 * Math.sin(f * 0.6) + 0.05 * Math.sin(f * 1.7));
    const u = fire.material.uniforms; u.uAt.value.copy(g.heart()); u.uK.value = burn(f); u.uT.value = f / 30; u.uR.value = 0.46 + 0.02 * Math.sin(f * 0.7);
  } };
}

/** the grass lies down in a ring round the one who comes, and lets the lens through */
function nest(ctx, at, how) {
  const U = { uNest: { value: new THREE.Vector4(at.x, at.z, 0.95, 0) }, uLane: { value: new THREE.Vector4() } }, done = new Set();
  for (const { mat } of ctx.parts.grass?.rings ?? []) {
    if (done.has(mat)) continue; done.add(mat); const was = mat.onBeforeCompile, key = mat.customProgramCacheKey();
    mat.customProgramCacheKey = () => key + '-nest';
    mat.onBeforeCompile = (s, r) => { was(s, r); Object.assign(s.uniforms, U); s.vertexShader = s.vertexShader.replace('void grow(){', 'uniform vec4 uNest,uLane;\nvoid grow(){').replace('float bl=length(bend);', `{ vec2 nd=xz-uNest.xy; float nl=length(nd), nk=uNest.w*smoothstep(uNest.z,uNest.z*.3,nl); vec2 lv=uLane.zw-uLane.xy; float lt=clamp(dot(xz-uLane.xy,lv)/max(dot(lv,lv),1e-4),0.,1.); vec2 ld=xz-uLane.xy-lv*lt; float ll=length(ld), lk=.85*smoothstep(.46,.14,ll);
      bend=bend*(1.-.5*max(nk,lk))+nd/max(nl,.05)*nk*1.15+ld/max(ll,.03)*lk*.9; h*=1.-max(.45*nk,.62*lk); } float bl=length(bend);`); };
    mat.needsUpdate = true;
  }
  return (f) => { const p = ctx.camera(f).p; U.uNest.value.w = how(f); U.uLane.value.set(p.x, p.z, at.x, at.z); };
}
