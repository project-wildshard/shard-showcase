// What a hero leaves on the drawn road, where no game draws it for him: his
// shadow (solids that only the shadow maps see) and the dust behind him.
// options of `world`: trail: { dust: [colour, colour], every: puffs a frame,
// more: [[frame, times], ...] (how thick it is) }
import * as THREE from 'three';
import { json } from '../grid/files.js';
import { cell, lerp, smooth } from '../../core/rng.js';
import { line } from '../spirit/motion.js';

const LIFE = 26;

export async function trail(root, ctx) {
  const S = ctx.options.sheet, C = S.change, o = { dust: [[0.60, 0.43, 0.27], [0.50, 0.19, 0.09]], every: 9, ...ctx.options.trail }, { walk } = await json(`${ctx.options.layers}/camera.json`);
  const rider = S.change.mounted, foot = !S.change.lift || rider; // the next one is on foot too, not on a horse; mounted: the first one is the rider
  const last = S.frames - 1, dir = Math.sign(S.road.to[2] - S.road.from[2]), from = S.road.from[2] * dir, to = S.road.to[2] * dir, drawn = S.heroes[0].spirit; // along the way he goes
  const feet = (f) => { const g = Math.max(0, Math.min(last, f)), i = Math.floor(g), j = Math.min(last, i + 1), w = walk[g < C.frame ? 0 : 1], a = w[i], b = w[j] ?? a; return a.map((v, k) => lerp(v, b[k], g - i)); };

  // ---- the shadow
  const solid = new THREE.ShaderMaterial({ side: THREE.DoubleSide, vertexShader: 'void main(){ gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: '#include <common>\n#include <hub_pars>\nvoid main(){ if(uHubPass==0) discard; gl_FragColor=vec4(1.); }' });
  const ball = new THREE.SphereGeometry(1, 14, 10), body = (list) => { const g = new THREE.Group(); for (const [x, y, z, a, b, c, tilt = 0] of list) { const m = new THREE.Mesh(ball, solid); m.position.set(x, y, z); m.scale.set(a, b, c); m.rotation.x = tilt; m.castShadow = true; m.frustumCulled = false; g.add(m); } root.add(g); return g; };
  const one = body([[0, 1.1, 0.06, 0.24, 0.42, 0.2, 0.25], [0, 1.62, 0.2, 0.14, 0.16, 0.15], [0.25, 1.15, 0.12, 0.08, 0.3, 0.08, 0.5], [-0.25, 1.15, -0.02, 0.08, 0.3, 0.08, -0.5], [0, 0.75, -0.12, 0.2, 0.35, 0.12, 0.4], [0.1, 0.45, 0, 0.09, 0.47, 0.1], [-0.1, 0.45, 0, 0.09, 0.47, 0.1]]);
  const two = body([[0, 1.15, 0, 0.3, 0.34, 0.85], [0, 1.55, 0.95, 0.15, 0.5, 0.2, 0.7], [0, 1.85, 1.3, 0.12, 0.15, 0.32, 0.5], [0, 1.95, -0.1, 0.24, 0.45, 0.2, 0.2], [0, 2.5, 0, 0.26, 0.15, 0.26], [0.17, 0.5, 0.6, 0.07, 0.55, 0.08], [-0.17, 0.5, 0.7, 0.07, 0.55, 0.08], [0.17, 0.5, -0.6, 0.08, 0.55, 0.09], [-0.17, 0.5, -0.7, 0.08, 0.55, 0.09]]);

  // ---- the dust
  const n = LIFE * o.every, g = new THREE.InstancedBufferGeometry(); g.index = new THREE.PlaneGeometry(2, 2).index; g.setAttribute('position', new THREE.PlaneGeometry(2, 2).attributes.position);
  const at = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4), look = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4); g.setAttribute('at', at); g.setAttribute('look', look); g.instanceCount = n;
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uA: { value: new THREE.Vector3(...o.dust[0]) }, uB: { value: new THREE.Vector3(...o.dust[1]) } },
    vertexShader: 'attribute vec4 at,look; varying vec2 vP; varying vec4 vLook; varying float vNear; void main(){ vP=position.xy; vLook=look; vec4 p=viewMatrix*vec4(at.xyz,1.); p.xy+=position.xy*at.w; vNear=smoothstep(1.5,5.,-p.z); gl_Position=projectionMatrix*p; }',
    fragmentShader: `varying vec2 vP; varying vec4 vLook; varying float vNear; uniform vec3 uA,uB;
      #include <common>
      #include <hub_pars>
      void main(){ float r=length(vP); if(r>1.||vLook.x<=0.) discard; float q=hubFbm(vP*1.5+vLook.z*31.), b=smoothstep(1.,.15,r+(q-.5)*.9); vec2 s=vec2(dot(uSunDir,normalize(vec3(uHubCamWorld[0]))),uSunDir.y+.3);
        vec3 c=mix(uA,uB,vLook.y)*(uSunCol*.16*(1.+.6*dot(vP,normalize(s)))+hubAir(vec3(0.,.4,0.)*1.)*.45); gl_FragColor=vec4(c,b*b*vLook.x*vNear); }` }));
  m.frustumCulled = false; m.renderOrder = 5; m.name = 'world-dust'; root.add(m);

  return (f) => {
    const p = feet(f), mine = f < C.frame; const tall = mine ? rider : !foot; one.visible = !tall && (drawn || p[2] * dir > from - 2) && p[2] * dir < to + 3; two.visible = tall && p[2] * dir < to + 3; const b = tall ? two : one, q = feet(f + 0.5); b.position.set(...p); b.rotation.y = Math.atan2(q[0] - p[0], q[2] - p[2]);
    if (!tall) [5, 6].forEach((k, i) => { const a = 0.75 * Math.sin(f * 0.42 + i * Math.PI), l = one.children[k]; l.rotation.x = a; l.position.set(i ? -0.1 : 0.1, 0.92 - 0.47 * Math.cos(a), -0.47 * Math.sin(a)); }); // legs from the hip
    if (tall) [5, 6, 7, 8].forEach((k, i) => { two.children[k].rotation.x = 0.7 * Math.sin(f * 0.62 + i * 1.6); });
    const now = Math.floor(f); let k = 0;
    for (let j = 0; j < LIFE; j++) for (let e = 0; e < o.every; e++, k++) {
      const born = now - j + cell(now - j, e + 3), age = f - born; if (age <= 0 || age >= LIFE || born < 0) { look.setX(k, 0); continue; }
      const w = feet(born), id = now - j, t = age / LIFE, on = smooth(4, 12, born) * (1 - 0.6 * smooth(to - 2, to + 12, w[2] * dir)) * (born > C.frame ? 0.7 : 1) * line(o.more ?? [[0, 1]], born), r1 = cell(id, e + 20) - 0.5, r2 = cell(id, e + 40), r3 = cell(id, e + 60), heavy = born < C.frame ? 1 : 0.85;
      at.setXYZW(k, w[0] + r1 * (0.7 + 3.4 * Math.sqrt(t)) + 1.1 * t, w[1] + 0.08 + (0.25 + 1.1 * r2) * Math.sqrt(t) * heavy, w[2] + (r3 - 0.5) * 0.7 + 1.8 * dir * (1 - (1 - t) ** 2), (0.1 + 0.85 * Math.sqrt(t) * (0.5 + r3)) * heavy);
      look.setXYZW(k, on * 0.26 * smooth(0, 0.06, t) * (1 - t) ** 1.5 * (0.5 + r2), smooth(0.25, 0.75, (w[2] * dir - from) / (to - from)), cell(id, e + 80), 0);
    }
    at.needsUpdate = look.needsUpdate = true;
  };
}
