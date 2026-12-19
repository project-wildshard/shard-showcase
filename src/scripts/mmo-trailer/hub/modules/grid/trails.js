// Light running out from the village along the eight ways, into every zone and
// on along its roads: the spirits that left it (shots/scatter.js), seen from far
// above. Places in a zone are metres from its middle, read off its top view.
import * as THREE from 'three';
import { heightAt, PATHS, ROADS } from '../../core/ground.js';
import { clamp, lerp, noise2, smooth } from '../../core/rng.js';
import { ZONES } from './zones.js';

// in: from its edge to its middle; then the ways on from there. A third number is a height, where there is no ground to follow
const WAYS = {
  'pine-hollow': { in: [[0, 250], [2, 180], [-4, 110], [0, 40]], on: [[[-60, 5], [-150, 12], [-245, 0]], [[70, 5], [150, 0], [245, 2]], [[6, -60], [-4, -140], [0, -245]]] },
  cratefall: { in: [[262, 262], [215, 200], [190, 100], [178, 4], [80, -2], [-21, 1]], on: [[[-90, -6], [-170, 8], [-245, 0]], [[-24, 60], [-10, 150], [0, 245]], [[-24, -60], [-14, -160], [0, -245]]] },
  'signal-dunes': { in: [[250, -5], [170, -4], [100, 10], [10, 14]], on: [[[-80, 20], [-170, 14], [-245, 2]], [[-4, -60], [-24, -140], [-36, -245]], [[34, 70], [10, 150], [10, 245]]] },
  brasscap: { roof: 45, in: [[262, -262], [200, -190], [100, -165], [40, -150], [-18, -170]], on: [[[-20, -120], [-85, -110], [-150, -60], [-190, 0], [-245, 0]], [[-60, -190], [-140, -200], [-200, -185]], [[-18, -215], [0, -245]]] },
  'sky-reach': { in: [[0, -250, 4], [-10, -190, 34], [-40, -120, 66], [-20, -20, 110]], on: [[[-90, -50, 96], [-150, -130, 120], [-215, -200, 150]], [[70, -60, 110], [130, -130, 130], [205, -200, 150]], [[-60, 60, 80], [-120, 130, 60], [-190, 200, 50]], [[60, 60, 90], [140, 60, 70], [170, 160, 60]]] },
  driftwood: { in: [[-262, -262, 3], [-160, -170], [-60, -70], [0, -10]], on: [[[-90, 0], [-160, 6], [-220, -6]], [[20, -90], [4, -170], [0, -215]], [[0, 80], [-10, 150], [0, 200]], [[80, 20], [130, 50], [160, 130]]] },
  nalati: { in: [[-250, 0], [-160, 10], [-90, 3], [-20, 0]], on: [[[60, 2], [130, -4], [245, 0]], [[2, -40], [-22, -95], [18, -150], [0, -245]], [[-8, 50], [-6, 130], [0, 245]]] },
  mossgate: { in: [[-262, 262], [-190, 190], [-105, 150], [-70, 97], [10, 84], [2, 10]], on: [[[14, -60], [14, -140], [0, -245]], [[90, 6], [170, -8], [245, 0]], [[-30, -2], [-90, 20], [-245, 0]]] },
};
const OUT = { 'pine-hollow': [ROADS[0]], 'sky-reach': [ROADS[1]], nalati: [ROADS[2]], 'signal-dunes': [ROADS[3]], brasscap: [{ pts: [[0, 0], ...PATHS[0].pts.slice().reverse().slice(0, 8), [-98, 114]] }, PATHS[2]], cratefall: [{ pts: [[0, 0], [-46, -2]] }, PATHS[3]], mossgate: [{ pts: [[0, 0], [58, 1]] }, PATHS[4]], driftwood: [{ pts: [[0, 0], [2, 45], [-1, 92]] }, PATHS[5]] };

/** a smooth line through the points, a step each 4 m */
function walk(points) {
  const c = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(p[0], p[2] ?? 0, p[1])), false, 'centripetal'), n = Math.max(4, Math.round(c.getLength() / 4)); return c.getSpacedPoints(n);
}
const village = (x, z) => heightAt(x, z);

export function trails(root, ctx, lands) {
  const o = ctx.options.trails, T = { from: -60, speed: 8.6, ...(o === true ? {} : o) }, at = [], ahead = [], par = [], side = [], ix = [];
  const ribbon = (pts, s0, seed, strength) => {
    for (const lane of [0, 1, 2]) {
      const n = pts.length, base = at.length / 3, shift = (lane - 1) * 2.6; let s = s0;
      const P = pts.map((p, i) => { const q = pts[Math.min(n - 1, i + 1)], r = pts[Math.max(0, i - 1)], dx = q.x - r.x, dz = q.z - r.z, l = Math.hypot(dx, dz) || 1, w = shift + 1.8 * noise2(i * 0.13 + lane * 9, seed); return new THREE.Vector3(p.x - dz / l * w, p.y, p.z + dx / l * w); });
      P.forEach((p, i) => {
        if (i) s += p.distanceTo(P[i - 1]); const q = P[Math.min(n - 1, i + 1)].clone().sub(P[Math.max(0, i - 1)]).normalize();
        for (const e of [-1, 1]) { at.push(p.x, p.y, p.z); ahead.push(q.x, q.y, q.z); side.push(e); par.push(s, seed + lane * 3.7, strength * (lane === 1 ? 1 : 0.55), clamp(i / 3) * clamp((n - 1 - i) / 3)); }
        if (i) { const b = base + i * 2; ix.push(b - 2, b - 1, b, b, b - 1, b + 1); }
      });
    }
  };
  let longest = 0;
  ZONES.forEach((Z, i) => {
    const way = WAYS[Z.zone], [cx, cz] = Z.centre, land = lands[i], roof = way.roof ?? Z.roof ?? 400;
    // the ground is read along the way and evened out, so the light rides over small things
    const lay = (pts) => {
      const raw = pts.map((p) => { const inside = Math.max(Math.abs(p.x - cx), Math.abs(p.z - cz)) < 249; let y = inside ? land.low(p.x - cx, p.z - cz, 3) : Math.max(Math.abs(p.x), Math.abs(p.z)) < 250 ? village(p.x, p.z) : NaN; if (y > roof || y < -30) y = NaN; return y; });
      const fill = raw.map((y, k) => { if (!Number.isNaN(y)) return y; let a = k, b = k; while (a >= 0 && Number.isNaN(raw[a])) a--; while (b < raw.length && Number.isNaN(raw[b])) b++; if (a < 0 && b >= raw.length) return 0; if (a < 0) return raw[b]; if (b >= raw.length) return raw[a]; return lerp(raw[a], raw[b], (k - a) / (b - a)); });
      return pts.map((p, k) => { let y = 0, w = 0; for (let q = -4; q <= 4; q++) { const v = fill[k + q]; if (v === undefined) continue; y += v * (5 - Math.abs(q)); w += 5 - Math.abs(q); } return new THREE.Vector3(p.x, Math.max(y / w, fill[k]) + 2.2, p.z); });
    };
    const real = way.in[1].length === 3, first = [...OUT[Z.zone].flatMap((r) => r.pts), ...(real ? [] : way.in.map(([x, z]) => [cx + x, cz + z]))], tidy = first.filter((p, k) => !k || Math.hypot(p[0] - first[k - 1][0], p[1] - first[k - 1][1]) > 1);
    let main = lay(walk(tidy)); if (real) main = [...main, ...walk(way.in.map(([x, z, y]) => [cx + x, cz + z, y])).slice(2)];
    ribbon(main, 0, i * 11.3, 1); let s = 0; for (let k = 1; k < main.length; k++) s += main[k].distanceTo(main[k - 1]);
    const end = way.in[way.in.length - 1];
    for (const [k, b] of way.on.entries()) { const line = [end, ...b].map(([x, z, y]) => [cx + x, cz + z, y]), p = walk(line); ribbon(real ? p : lay(p), s, i * 11.3 + k + 1, 0.7); }
    longest = Math.max(longest, s);
  });
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(at, 3)); g.setAttribute('aAhead', new THREE.Float32BufferAttribute(ahead, 3)); g.setAttribute('aSide', new THREE.Float32BufferAttribute(side, 1)); g.setAttribute('aPar', new THREE.Float32BufferAttribute(par, 4)); g.setIndex(ix);
  const u = { uFront: { value: 0 }, uPale: { value: new THREE.Vector3(...(T.pale ?? [0.30, 0.62, 1.0])) }, uGold: { value: new THREE.Vector3(1.0, 0.76, 0.4) }, uPower: { value: T.power ?? 1 }, uHot: { value: T.hot ?? 3.2 } };
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor,
    vertexShader: `attribute vec3 aAhead; attribute float aSide; attribute vec4 aPar; varying float vS; varying vec4 vP; varying vec3 vW; uniform vec3 uHubEye;
      void main(){ vec3 v=uHubEye-position; float d=length(v); v/=d; vec3 s=normalize(cross(aAhead,v)); float w=max(6.,d*.0034); vS=aSide; vP=aPar; vW=position; vec3 p=position+s*aSide*w+v*min(14.,d*.01); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,
    fragmentShader: `varying float vS; varying vec4 vP; varying vec3 vW; uniform float uFront,uPower,uHot,uHubTime; uniform vec3 uPale,uGold;
      #include <common>
      #include <hub_pars>
      void main(){ float s=vP.x, back=uFront-s; float core=exp(-vS*vS*22.), halo=exp(-vS*vS*4.2)*smoothstep(1.,.55,abs(vS));
        // what they leave behind: a line that stays, and beads of the ones who follow
        float line=smoothstep(0.,70.,back)*(.42+.28*hubNoise(vec2(s*.03-uHubTime*.5,vP.y)));
        float head=0.; for(int i=0;i<7;i++){ float b=back-float(i)*(74.+30.*hubHash(vec2(float(i),vP.y)))-30.*hubHash(vec2(vP.y,3.)); head+=(b>0.?exp(-b/24.):exp(-b*b/9.))*(i==0?1.:.55); }
        vec3 c=uPale*(line*(core*.9+halo*.28)+head*halo*.55)+mix(uGold,vec3(1.),.35)*head*core*uHot;
        gl_FragColor=vec4(c*vP.z*vP.w*uPower,1.); }` }));
  m.frustumCulled = false; m.renderOrder = 8; m.name = 'trails'; root.add(m);
  void smooth;
  return (f) => { u.uFront.value = T.from + T.speed * f; };
}
