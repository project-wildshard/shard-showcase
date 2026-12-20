// What a body leaves on the ground the hub draws, where no game draws it: its
// shadow (solids only the shadow maps see), the sand its feet throw, and the
// light that runs away along the road from where one body became the other.
// And the air that rushes past in a dive.
// options of `flight`: marks: { steps: [[frame, how hard, height of the ground (left out: where the feet are), 'water'], ...],
// tint: [r, g, b], sand: [r, g, b], level (of the water), wind: [from, to] }
import * as THREE from 'three';
import { json } from '../grid/files.js';
import { cell, lerp, smooth } from '../../core/rng.js';

const LIFE = 40, EACH = 60, GRAVITY = 9.8;

export async function marks(root, ctx) {
  const S = ctx.options.sheet, C = S.change, o = { steps: [], tint: [0.5, 0.85, 1.15], sand: [0.62, 0.47, 0.28], ...ctx.options.marks }, { walk } = await json(`${ctx.options.layers}/camera.json`), last = S.frames - 1;
  const feet = (f) => { const g = Math.max(0, Math.min(last, f)), i = Math.floor(g), w = walk[g < C.frame ? 0 : 1], a = w[i] ?? w[w.length - 1], b = w[i + 1] ?? a; return a.map((v, k) => lerp(v, b[k], g - i)); };
  // ---- the shadow
  const solid = new THREE.ShaderMaterial({ side: THREE.DoubleSide, vertexShader: 'void main(){ gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: '#include <common>\n#include <hub_pars>\nvoid main(){ if(uHubPass==0) discard; gl_FragColor=vec4(1.); }' });
  const ball = new THREE.SphereGeometry(1, 14, 10), body = (list) => { const g = new THREE.Group(); for (const [x, y, z, a, b, c, tilt = 0] of list) { const m = new THREE.Mesh(ball, solid); m.position.set(x, y, z); m.scale.set(a, b, c); m.rotation.x = tilt; m.castShadow = true; m.frustumCulled = false; g.add(m); } root.add(g); return g; };
  const flyer = body([[0, 0.02, 0, 0.26, 0.05, 0.85], [0, 0.95, 0, 0.2, 0.4, 0.2], [0, 1.5, 0.04, 0.16, 0.17, 0.16], [0, 0.42, 0.22, 0.1, 0.42, 0.1, 0.35], [0, 0.42, -0.22, 0.1, 0.42, 0.1, -0.35], [0, 1.1, 0.35, 0.07, 0.07, 0.34], [0, 1.1, -0.35, 0.07, 0.07, 0.34]]);
  const runs = body([[0, 1.05, 0.04, 0.22, 0.38, 0.2, 0.2], [0, 1.52, 0.1, 0.17, 0.18, 0.17], [0.22, 1.05, 0.1, 0.07, 0.28, 0.07, 0.5], [-0.22, 1.05, -0.02, 0.07, 0.28, 0.07, -0.5], [0.1, 0.45, 0, 0.09, 0.45, 0.1], [-0.1, 0.45, 0, 0.09, 0.45, 0.1]]);
  // ---- sand from under the feet: grains and puffs, each on its own arc
  const n = Math.max(1, o.steps.length) * EACH, g = new THREE.InstancedBufferGeometry(), one = new THREE.PlaneGeometry(2, 2); g.index = one.index; g.setAttribute('position', one.attributes.position);
  const at = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4), look = new THREE.InstancedBufferAttribute(new Float32Array(n * 2), 2); g.setAttribute('at', at); g.setAttribute('look', look); g.instanceCount = n; const wet = new THREE.InstancedBufferAttribute(new Float32Array(n).map((_, i) => (o.steps[Math.floor(i / EACH)]?.[3] ? 1 : 0)), 1); g.setAttribute('wet', wet);
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uC: { value: new THREE.Vector3(...o.sand) } },
    vertexShader: 'attribute vec4 at; attribute vec2 look; attribute float wet; varying vec2 vP,vLook; varying float vWet; void main(){ vP=position.xy; vLook=look; vWet=wet; vec4 p=viewMatrix*vec4(at.xyz,1.); vLook.x*=smoothstep(1.5,4.,-p.z); p.xy+=position.xy*at.w*(at.w>.07?vec2(1.7,mix(.55,1.,wet)):vec2(1.)); gl_Position=projectionMatrix*p; }',
    fragmentShader: `varying vec2 vP,vLook; varying float vWet; uniform vec3 uC;
      #include <common>
      #include <hub_pars>
      void main(){ float r=length(vP); if(r>1.||vLook.x<=0.) discard; float q=hubFbm(vP*1.4+vLook.y*31.), b=smoothstep(1.,.1,r+(q-.5)*.8); gl_FragColor=vec4(mix(uC,vec3(.86,.95,.97),vWet)*(uSunCol*.2+hubAir(vec3(0.,.4,0.))*.4),b*vLook.x); }` }));
  m.frustumCulled = false; m.renderOrder = 5; m.name = 'flight-sand'; root.add(m);
  // ---- the light along the road's middle
  const u = { uT: { value: -1 }, uOn: { value: 0 }, uHubTime: ctx.hub.uHubTime, uTint: { value: new THREE.Vector3(...o.tint) }, uAt: { value: new THREE.Vector2(...C.at) } };
  const ring = new THREE.Mesh(new THREE.PlaneGeometry(14, 520).rotateX(-Math.PI / 2).translate(C.at[0], 0.03, C.at[1]), new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor,
    vertexShader: 'varying vec3 vW; void main(){ vW=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }',
    fragmentShader: 'varying vec3 vW; uniform float uT,uOn,uHubTime; uniform vec3 uTint; uniform vec2 uAt; void main(){ vec2 p=vW.xz-uAt; float a=abs(p.y), w=uT*95., line=exp(-p.x*p.x*90.)+.13*exp(-p.x*p.x*1.3), run=exp(-pow((a-w)/(2.+w*.16),2.))*exp(-uT*2.2), tail=smoothstep(w,0.,a)*exp(-uT*4.)*.4; if(uT<=0.) run=tail=0.; float flow=.75+.25*sin(p.y*.35+uHubTime*5.)*sin(p.y*.13-uHubTime*3.); gl_FragColor=vec4(uTint*line*(run+tail+uOn*flow*smoothstep(260.,200.,a)),1.); }' }));
  ring.frustumCulled = false; ring.renderOrder = 4; ring.name = 'flight-line'; root.add(ring);
  // ---- rings and a wake on the water where a foot went in
  const rings = o.steps.filter((q) => q[3]), RG = new THREE.PlaneGeometry(2, 2).rotateX(-Math.PI / 2), foam = rings.map(([born, hard], s) => {
    const v = { uT: { value: 0 }, uS: { value: s } }, w = feet(born), ring1 = new THREE.Mesh(RG, new THREE.ShaderMaterial({ uniforms: v, transparent: true, depthWrite: false, vertexShader: 'varying vec2 vP; void main(){ vP=position.xz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
      fragmentShader: `varying vec2 vP; uniform float uT,uS;
        #include <common>
        #include <hub_pars>
        void main(){ float r=length(vP)+.16*(hubNoise(vP*5.+uS*7.)-.5), R=.15+.8*sqrt(uT), a=smoothstep(.13,.02,abs(r-R))*(1.-uT)+smoothstep(R,R*.2,r)*exp(-uT*5.)*.8; a*=smoothstep(.25,.6,hubNoise(vP*9.+uS*3.)+.35*(1.-uT)); gl_FragColor=vec4(vec3(.85,.95,.96)*(uSunCol*.16+.35),a*.85); }` }));
    ring1.position.set(w[0], o.level + 0.05, w[2]); ring1.renderOrder = 4; ring1.frustumCulled = false; ring1.name = 'flight-ring'; root.add(ring1); return (f) => { const t = (f - born) / 30; ring1.visible = t > 0 && t < 1; v.uT.value = t; ring1.scale.setScalar(1.5 * hard * (0.8 + 0.7 * t)); };
  });
  // ---- streaks of air along the way she falls
  const W = 46, wg = new THREE.InstancedBufferGeometry(), wa = new THREE.InstancedBufferAttribute(new Float32Array(W * 4), 4), wb = new THREE.InstancedBufferAttribute(new Float32Array(W * 3), 3); wg.index = one.index; wg.setAttribute('position', one.attributes.position); wg.setAttribute('a', wa); wg.setAttribute('b', wb); wg.instanceCount = W;
  const air1 = new THREE.Mesh(wg, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide,
    vertexShader: 'attribute vec4 a; attribute vec3 b; varying vec3 vK; void main(){ vec3 p=mix(a.xyz,b,position.x*.5+.5), d=normalize(b-a.xyz), s=normalize(cross(d,cameraPosition-p)); vec4 q=viewMatrix*vec4(p,1.); vK=vec3(position.xy,a.w*smoothstep(.8,2.2,-q.z)); p+=s*position.y*.0021*max(-q.z,2.); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }',
    fragmentShader: 'varying vec3 vK; void main(){ gl_FragColor=vec4(vec3(1.,.97,.95),vK.z*(1.-vK.y*vK.y)*smoothstep(-1.,.6,vK.x)*smoothstep(1.,.8,vK.x)); }' }));
  air1.frustumCulled = false; air1.renderOrder = 7; air1.name = 'flight-wind'; root.add(air1);
  const wind = (f) => {
    const [a, b] = o.wind ?? [0, 0], on1 = smooth(a, a + 12, f) * (1 - smooth(b - 8, b, f)); air1.visible = on1 > 0; if (!on1) return;
    const p = feet(f), q = feet(f + 1), d = q.map((v, i) => v - p[i]), l = Math.hypot(...d) || 1, way = new THREE.Vector3(...d).divideScalar(l), side = new THREE.Vector3(way.z, 0, -way.x).normalize(), up = new THREE.Vector3().crossVectors(way, side), base = new THREE.Vector3(p[0], p[1] + 1, p[2]);
    for (let i = 0; i < W; i++) {
      const SPAN = 26, run = (cell(i, 1) * SPAN + f * (0.8 + 0.5 * cell(i, 4))) % SPAN, turn = cell(i, 2) * 6.283, r = 1.1 + 4.2 * cell(i, 3), c = base.clone().addScaledVector(way, SPAN * 0.6 - run).addScaledVector(side, Math.cos(turn) * r).addScaledVector(up, Math.sin(turn) * r), e = c.clone().addScaledVector(way, 0.4 + l * (0.35 + 0.4 * cell(i, 6)));
      wa.setXYZW(i, c.x, c.y, c.z, on1 * (0.1 + 0.22 * cell(i, 5)) * smooth(0, 4, run) * (1 - smooth(SPAN - 5, SPAN, run))); wb.setXYZ(i, e.x, e.y, e.z);
    }
    wa.needsUpdate = wb.needsUpdate = true;
  };
  return (f) => {
    for (const u1 of foam) u1(f);
    const p = feet(f), q = feet(f + 0.5), first = f < C.frame - 6, b = first ? flyer : runs; flyer.visible = first && p[1] < 40; runs.visible = !first && p[0] < 313.5; b.position.set(...p); b.rotation.y = Math.atan2(q[0] - p[0], q[2] - p[2]);
    if (!first) [4, 5].forEach((k, i) => { const a = 0.75 * Math.sin(f * 0.5 + i * Math.PI), l = runs.children[k]; l.rotation.x = a; l.position.set(i ? -0.1 : 0.1, 0.9 - 0.45 * Math.cos(a), -0.45 * Math.sin(a)); });
    o.steps.forEach(([born, hard, ground, water], s) => {
      const w = feet(born).map((y, c) => (c === 1 ? ground ?? y : y)), v = feet(born + 1), way = [v[0] - w[0], v[2] - w[2]], l = Math.hypot(...way) || 1, t = (f - born) / 30;
      for (let e = 0; e < EACH; e++) {
        const k = s * EACH + e, id = s * 71 + e; if (t <= 0 || t * 30 >= LIFE) { look.setXY(k, 0, 0); continue; }
        const puff = e < (water ? 5 : 26), a = cell(id, 1) * 6.283, r = cell(id, 2), up = puff ? 0.15 + 0.5 * r : 1.4 + 2.8 * cell(id, 3) * hard, out = (puff ? 1 : 1.2 + 1.6 * r) * hard, slow = puff ? 1.4 * (1 - Math.exp(-t / 0.35)) * 0.5 : t;
        const y = puff ? up * slow * hard + 0.1 : up * t - 0.5 * GRAVITY * t * t; if (y < -0.1) { look.setXY(k, 0, 0); continue; }
        const back = puff && !water ? 1.5 * hard * cell(id, 8) : 0; at.setXYZW(k, w[0] - way[0] / l * back + (Math.cos(a) * out - way[0] / l * (puff ? 0.4 : 1.6) * hard) * slow, w[1] + y + 0.03, w[2] - way[1] / l * back + (Math.sin(a) * out - way[1] / l * (puff ? 0.4 : 1.6) * hard) * slow, puff ? (0.16 + 0.5 * Math.sqrt(t) * (0.6 + r)) * Math.sqrt(hard) : (water ? 0.02 : 0.012) + (water ? 0.04 : 0.022) * r * r);
        look.setXY(k, puff ? (water ? 0.42 : (hard > 1 ? 0.2 : 0.09)) * smooth(0, 0.12, t) * (1 - t * 30 / LIFE) ** 1.6 : 0.85, cell(id, 5));
      }
    });
    wind(f);
    at.needsUpdate = look.needsUpdate = true; const t = (f - C.frame) / 30; u.uT.value = Math.max(t, 0); u.uOn.value = 0.75 * smooth(20, 58, f) * (1 - 0.5 * smooth(96, 120, f)); ring.visible = f > 20;
  };
}
