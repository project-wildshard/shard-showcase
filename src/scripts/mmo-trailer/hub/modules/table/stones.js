// The nine stones on the table: a map of the land, north to the north. Each is
// a worn square slab with its zone's sign cut into it. A stone wakes from its
// middle outward: light runs along the cuts, then settles.
import * as THREE from 'three';
import { glow, MIDDLE, PITCH, STONE, STONES, TOP } from '../people/score.js';
import { LIT } from './glow.js';

const THICK = 0.026, PX = 512;
const ROCK = { 'pine-hollow': 0x7f8376, cratefall: 0x7c7f84, 'signal-dunes': 0xa5937a, brasscap: 0x8f7466, 'sky-reach': 0x8d868f, driftwood: 0x758285, nalati: 0x94958b, mossgate: 0x85836a, village: 0x9e9584 };

/** the signs, drawn on a square from -1 to 1 */
const SIGN = {
  'pine-hollow': (l) => { for (const [y, w] of [[-0.62, 0.26], [-0.28, 0.4], [0.08, 0.54]]) l([-w, y + 0.3], [0, y], [w, y + 0.3]); l([0, -0.62], [0, 0.66]); },
  cratefall: (l) => { const h = 0.56, q = 0.31; l([0, -0.64], [h, -0.64 + q], [h, 0.02 + q], [0, 0.64], [-h, 0.02 + q], [-h, -0.64 + q], [0, -0.64]); l([-h, -0.64 + q], [0, -0.02], [h, -0.64 + q]); l([0, -0.02], [0, 0.64]); },
  'signal-dunes': (l, arc) => { arc(0, 0.02, 0.3, Math.PI, 2 * Math.PI); for (const a of [-60, -30, 0, 30, 60]) { const s = Math.sin(a * 0.01745), c = -Math.cos(a * 0.01745); l([s * 0.45, 0.02 + c * 0.45], [s * 0.62, 0.02 + c * 0.62]); } for (const y of [0.22, 0.5]) l(...Array.from({ length: 13 }, (_, i) => [-0.66 + i * 0.11, y - 0.1 * Math.sin(i / 12 * 6.283 + (y > 0.3 ? 2.4 : 0))])); },
  brasscap: (l, arc) => { l(...Array.from({ length: 11 }, (_, i) => { const a = i * Math.PI / 5, r = i % 2 ? 0.27 : 0.66; return [Math.sin(a) * r, -Math.cos(a) * r + 0.04]; })); arc(0, 0.04, 0.1, 0, 6.283); },
  'sky-reach': (l) => { l([-0.62, 0.06], [-0.2, -0.6], [0.04, -0.24], [0.2, -0.46], [0.62, 0.06]); l([-0.62, 0.06], [0.62, 0.06]); l([-0.42, 0.2], [0, 0.66], [0.42, 0.2]); },
  driftwood: (l) => { for (const y of [-0.4, 0, 0.4]) l(...Array.from({ length: 25 }, (_, i) => { const x = -0.64 + i * 1.28 / 24; return [x, y - 0.13 * Math.sin(i / 24 * 12.566 + y * 2)]; })); },
  nalati: (l) => { l([-0.5, 0.64], [-0.4, 0.3], [-0.3, 0.02], [-0.24, -0.28], [-0.1, -0.5], [-0.02, -0.68], [0.08, -0.5], [0.24, -0.38], [0.44, -0.14], [0.6, 0.06], [0.54, 0.2], [0.4, 0.22], [0.22, 0.08], [0.12, 0.1], [0.16, 0.34], [0.3, 0.64]); l([0.16, -0.24], [0.2, -0.22]); l([-0.36, -0.42], [-0.5, -0.1], [-0.6, 0.22]); },
  mossgate: (l, arc) => { l([-0.5, 0.64], [-0.5, -0.06]); arc(0, -0.06, 0.5, Math.PI, 2 * Math.PI); l([0.5, -0.06], [0.5, 0.64]); l([-0.66, 0.64], [0.66, 0.64]); l([0, 0.42], [0, -0.1]); l([-0.2, -0.04], [0, 0.18], [0.2, -0.04]); l([-0.17, 0.2], [0, 0.38], [0.17, 0.2]); },
  village: (l, arc) => { l([-0.62, 0.02], [0, -0.58], [0.62, 0.02]); l([-0.44, -0.12], [-0.44, 0.6], [0.44, 0.6], [0.44, -0.12]); arc(0, 0.2, 0.15, 0, 6.283); },
};

/** red: how deep the cut; green: a wider soft halo of it; blue: fine cracks */
function signs(ctx) {
  const size = PX * 3, sheets = [0, 1].map(() => new OffscreenCanvas(size, size)), r = ctx.rng('signs');
  const draw = (g, width, wander) => STONES.forEach((s, i) => {
    g.save(); g.translate(((i % 3) + 0.5) * PX, (Math.floor(i / 3) + 0.5) * PX); g.strokeStyle = '#fff'; g.lineWidth = width; g.lineCap = g.lineJoin = 'round'; const k = PX * 0.40;
    const hand = (x, y) => [(x + wander * ctx.noise2(x * 3 + i * 9, y * 3)) * k, (y + wander * ctx.noise2(y * 3 - i * 7, x * 3 + 5)) * k];
    const line = (...p) => { g.beginPath(); p.forEach((q, j) => { if (!j) { g.moveTo(...hand(...q)); return; } for (let u = 1; u <= 8; u++) g.lineTo(...hand(p[j - 1][0] + (q[0] - p[j - 1][0]) * u / 8, p[j - 1][1] + (q[1] - p[j - 1][1]) * u / 8)); }); g.stroke(); };
    SIGN[s.zone](line, (x, y, R, a, b) => line(...Array.from({ length: 28 }, (_, j) => { const t = a + (b - a) * j / 27; return [x + Math.cos(t) * R, y + Math.sin(t) * R]; }))); g.restore();
  });
  const [cut, crack] = sheets.map((c) => c.getContext('2d', { willReadFrequently: true }));
  cut.filter = 'blur(2px)'; draw(cut, 17, 0.03); const deep = cut.getImageData(0, 0, size, size).data;
  cut.clearRect(0, 0, size, size); cut.filter = 'blur(13px)'; draw(cut, 24, 0.03); const soft = cut.getImageData(0, 0, size, size).data;
  crack.strokeStyle = '#fff'; crack.filter = 'blur(0.8px)'; crack.lineCap = 'round';
  for (let i = 0; i < 9; i++) for (let n = 0; n < 9; n++) { // cracks run in from the rim
    const X = (i % 3) * PX, Y = Math.floor(i / 3) * PX; let side = r.int(0, 3), t = r.range(0.1, 0.9) * PX, x = side === 0 ? 0 : side === 1 ? PX : t, y = side === 2 ? 0 : side === 3 ? PX : t, a = Math.atan2(PX / 2 - y, PX / 2 - x) + r.range(-0.6, 0.6); const len = r.int(5, 13);
    crack.save(); crack.beginPath(); crack.rect(X, Y, PX, PX); crack.clip();
    for (let k = 0; k < len; k++) { a += r.range(-0.6, 0.6); const nx = x + Math.cos(a) * 22, ny = y + Math.sin(a) * 22; crack.lineWidth = 3.4 * (1 - k / len) + 0.7; crack.beginPath(); crack.moveTo(X + x, Y + y); crack.lineTo(X + nx, Y + ny); crack.stroke(); x = nx; y = ny; } crack.restore();
  }
  const thin = crack.getImageData(0, 0, size, size).data, out = new Uint8Array(size * size * 4);
  for (let i = 0; i < out.length; i += 4) { out[i] = deep[i + 3]; out[i + 1] = soft[i + 3]; out[i + 2] = thin[i + 3]; out[i + 3] = 255; }
  const t = new THREE.DataTexture(out, size, size); t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.anisotropy = 8; t.needsUpdate = true; return t;
}

/** a slab with a worn top: a fine grid bent down at its broken rim. +z is south, and down on the sign. */
function slab(ctx, i) {
  const n = 84, g = new THREE.PlaneGeometry(1, 1, n, n), p = g.attributes.position, uv = g.attributes.uv, h = STONE / 2, seed = i * 13.7;
  for (let k = 0; k < p.count; k++) {
    let x = p.getX(k) * 2, z = -p.getY(k) * 2; uv.setXY(k, ((i % 3) + 0.5 + x / 2) / 3, (Math.floor(i / 3) + 0.5 + z / 2) / 3);
    const d = 1 - Math.max(Math.abs(x), Math.abs(z)), along = Math.abs(x) > Math.abs(z) ? z : x, side = Math.abs(x) > Math.abs(z) ? (x > 0 ? 0 : 1) : (z > 0 ? 2 : 3);
    const chip = 0.035 * Math.max(0, ctx.noise2(along * 3.1 + seed, side * 7 + seed) + 0.25) + 0.016 * ctx.noise2(along * 11 + seed, side * 5);
    const round = 0.11 * Math.max(0, Math.abs(x) + Math.abs(z) - 1.78) * 2.2, s = 1 - chip - round, edge = Math.max(0, 1 - d / 0.14);
    const y = THICK * (1 - 0.16 * edge ** 2.2) + 0.0014 * ctx.noise2(x * 2.3 + seed, z * 2.3) + 0.0005 * ctx.noise2(x * 9, z * 9 + seed) - (d < 0.012 ? THICK * 0.45 : 0) - (d < 1e-6 ? THICK : 0);
    p.setXYZ(k, x * h * s, y, z * h * s);
  }
  g.computeVertexNormals(); return g;
}

export function buildStones(root, ctx, ground, awake) {
  const tex = signs(ctx), top = ground + TOP, list = [];
  STONES.forEach((s, i) => {
    const u = { uAwake: { value: 0 }, uAge: { value: 0 }, uColor: { value: new THREE.Vector3(...s.color) }, tSign: { value: tex } };
    const m = new THREE.MeshStandardMaterial({ color: ROCK[s.zone], roughness: 0.78 });
    ctx.patch(m, 'nine-stones', (sh) => {
      Object.assign(sh.uniforms, u);
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vS; varying vec3 vAt;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvS=uv; vAt=position+modelMatrix[3].xyz*3.;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vS; varying vec3 vAt; uniform sampler2D tSign; uniform float uAwake,uAge; uniform vec3 uColor;')
        .replace('#include <color_fragment>', `#include <color_fragment>
          vec3 sg=texture2D(tSign,vS).rgb; { vec3 gn=normalize(cross(dFdx(vAt),dFdy(vAt))); sg*=smoothstep(.35,.75,abs(gn.y)); } // the signs are on the top, not down the sides
          float a0=hubFbm3(vAt*31.),a1=hubNoise3(vAt*160.),a2=hubNoise3(vAt*620.);
          float bump0=a0*.0016+a1*.0005+a2*.00016-sg.r*.0016-sg.b*.0007; diffuseColor.rgb*=(.5+.5*a0+.28*a1+.2*a2)*(1.-.62*sg.r)*(1.-.6*sg.b);
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.06,.08,.03),.5*smoothstep(.62,.8,hubFbm3(vAt*19.+4.))*(1.-smoothstep(0.,.3,uAwake)*.5));`)
        .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
          { vec3 px=dFdx(vAt),py=dFdy(vAt); float hx=dFdx(bump0),hy=dFdy(bump0); vec3 nn=inverseTransformDirection(normal,viewMatrix); vec3 r1=cross(py,nn),r2=cross(nn,px); float det=dot(px,r1);
            vec3 wn=normalize(abs(det)*nn-sign(det)*(hx*r1+hy*r2)); normal=normalize((viewMatrix*vec4(wn,0.)).xyz); }`)
        .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
          { vec2 c=fract(vS*3.)-.5; float d=length(c)*1.45+.12*hubNoise(vS*60.); float run=smoothstep(d,d+.16,uAge*2.6); float front=exp(-pow((uAge*2.6-d-.08)/.09,2.));
            float core=sg.r*sg.r, live=.82+.36*hubNoise(vS*34.+uAge*.9);
            vec3 hot=mix(uColor,vec3(1.),.14+.2*core)*core*5.6*live+uColor*(sg.g*1.15+sg.b*1.5+.05); totalEmissiveRadiance+=hot*uAwake*run+uColor*front*(core*9.+sg.b*4.+.35)*min(uAwake,1.)+uColor*core*.05; }`);
    });
    const mesh = new THREE.Mesh(slab(ctx, i), m), x = MIDDLE[0] + s.cell[0] * PITCH, z = MIDDLE[1] + s.cell[1] * PITCH;
    mesh.position.set(x, top - 0.003, z); mesh.rotation.y = 0.03 * ctx.noise2(i * 3.3, 1.7); mesh.castShadow = true; mesh.name = 'stones'; root.add(mesh);
    LIT.uStoneP.value[i].set(x, top + THICK, z); list.push({ s, u });
  });
  const sparks = buildSparks(root, ctx, top + THICK);
  const set = (f) => list.forEach(({ s, u }, i) => {
    const g = awake === true ? glow(s, f) : awake === 'all' ? 1 : 0; u.uAwake.value = g; u.uAge.value = awake === 'all' ? 9 : Math.max(0, (f - s.wake) / 30);
    LIT.uStoneC.value[i].set(...s.color).multiplyScalar(g * 26);
  });
  set(0); return { set(f) { set(f); sparks(awake === true ? f : -1e3); } };
}

/** grains of light that lift off a stone as it wakes */
function buildSparks(root, ctx, top) {
  const r = ctx.rng('stone sparks'), n = 9 * 16, quad = new THREE.PlaneGeometry(1, 1), g = new THREE.InstancedBufferGeometry(); g.index = quad.index; g.attributes = { position: quad.attributes.position };
  const at = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4), tint = new THREE.InstancedBufferAttribute(new Float32Array(n * 3), 3); g.setAttribute('at', at); g.setAttribute('tint', tint); g.instanceCount = n;
  const m = new THREE.ShaderMaterial({ depthWrite: false, transparent: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor,
    vertexShader: 'attribute vec4 at; attribute vec3 tint; varying vec2 q; varying vec3 c; void main(){ q=position.xy*2.; c=tint; vec4 p=viewMatrix*vec4(at.xyz,1.); p.xy+=position.xy*at.w; gl_Position=projectionMatrix*p; }',
    fragmentShader: 'varying vec2 q; varying vec3 c; void main(){ float d=dot(q,q); if(d>1.) discard; gl_FragColor=vec4(c*(exp(-d*9.)*1.6+exp(-d*3.)*.12),0.); }' });
  const mesh = new THREE.Mesh(g, m); mesh.frustumCulled = false; mesh.name = 'stones'; root.add(mesh);
  const list = STONES.flatMap((s) => Array.from({ length: 16 }, () => ({ s, x: r.range(-0.45, 0.45), z: r.range(-0.45, 0.45), t: r.range(-1, 9), up: r.range(0.05, 0.17), life: r.range(16, 40), ph: r.range(0, 6.28), w: r.range(0.003, 0.0065) })));
  return (f) => {
    list.forEach((p, i) => {
      const t = (f - p.s.wake - p.t) / p.life, on = t > 0 && t < 1 ? Math.min(1, t * 8) * (1 - t) ** 1.4 : 0, h = p.up * (1 - (1 - Math.max(0, t)) ** 2);
      at.setXYZW(i, MIDDLE[0] + p.s.cell[0] * PITCH + p.x * STONE + 0.012 * Math.sin(t * 5 + p.ph), top + h, MIDDLE[1] + p.s.cell[1] * PITCH + p.z * STONE + 0.012 * Math.cos(t * 4.3 + p.ph), on > 0 ? p.w : 0);
      tint.setXYZ(i, ...p.s.color.map((c) => (c * 0.75 + 0.25) * on * 5));
    }); at.needsUpdate = tint.needsUpdate = true;
  };
}
