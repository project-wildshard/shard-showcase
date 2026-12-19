// Building shapes in code: points, faces and a colour on each point, merged
// into one mesh per material.
import * as THREE from 'three';
import { noise2 } from './rng.js';

export const hex = (h, k = 1) => { const c = new THREE.Color(h); return [c.r * k, c.g * k, c.b * k]; };
export const tint = (c, k, warm = 0) => [c[0] * k * (1 + warm), c[1] * k, c[2] * k * (1 - warm)];

export class Mesher {
  constructor() { this.p = []; this.c = []; this.n = []; this.x = []; this.i = []; this.m = new THREE.Matrix4(); this.stack = []; this.smooth = false; }
  push(m) { this.stack.push(this.m.clone()); this.m.multiply(m); return this; }
  pop() { this.m = this.stack.pop(); return this; }
  /** run fn with everything moved: place(x, y, z, turn about y, fn) */
  place(x, y, z, ry, fn) { this.push(new THREE.Matrix4().makeRotationY(ry).setPosition(x, y, z)); fn(this); return this.pop(); }
  tilt(euler, fn) { this.push(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(...euler))); fn(this); return this.pop(); }

  /** extra is one free number a point carries to the shader (a sway, a kind) */
  v(x, y, z, c, n, extra = 0) {
    const q = new THREE.Vector3(x, y, z).applyMatrix4(this.m); this.p.push(q.x, q.y, q.z); this.c.push(c[0], c[1], c[2]); this.x.push(extra);
    if (n) { const w = new THREE.Vector3(...n).transformDirection(this.m); this.n.push(w.x, w.y, w.z); } else this.n.push(0, 0, 0);
    return this.p.length / 3 - 1;
  }
  tri(a, b, c) { this.i.push(a, b, c); }
  quad(a, b, c, d) { this.i.push(a, b, c, a, c, d); }
  /** flat face from points in order, counter-clockwise from outside */
  face(points, c, extra = 0) {
    const [a, b, d] = points.map((q) => new THREE.Vector3(...q)), n = b.clone().sub(a).cross(d.clone().sub(a)).normalize().toArray();
    const ids = points.map((q) => this.v(...q, c, n, extra));
    for (let k = 1; k < ids.length - 1; k++) this.tri(ids[0], ids[k], ids[k + 1]);
  }

  /** a box with worn edges: centre, half sizes, colour, how far its faces wander */
  box(cx, cy, cz, hx, hy, hz, c, { bevel = 0.015, wobble = 0, seed = 0, extra = 0, shade = 0 } = {}) {
    const b = Math.min(bevel, hx * 0.9, hy * 0.9, hz * 0.9), w = (x, y, z, k) => wobble * noise2(x * 3.1 + seed * 7.7 + k * 13, y * 2.7 + z * 3.3 + seed);
    const corner = (sx, sy, sz) => {
      const x = sx * hx, y = sy * hy, z = sz * hz, dx = w(x, y, z, 1), dy = w(x, y, z, 2), dz = w(x, y, z, 3);
      const at = (ix, iy, iz) => [cx + sx * (hx - ix) + dx, cy + sy * (hy - iy) + dy, cz + sz * (hz - iz) + dz];
      return { x: at(0, b, b), y: at(b, 0, b), z: at(b, b, 0) };
    };
    const k = {}; for (const sx of [-1, 1]) for (const sy of [-1, 1]) for (const sz of [-1, 1]) k[`${sx}${sy}${sz}`] = corner(sx, sy, sz);
    const g = (x, y, z) => k[`${x}${y}${z}`], lo = tint(c, 1 - shade), e = tint(c, 1.12);
    this.face([g(1, -1, 1).x, g(1, -1, -1).x, g(1, 1, -1).x, g(1, 1, 1).x], c, extra); this.face([g(-1, -1, -1).x, g(-1, -1, 1).x, g(-1, 1, 1).x, g(-1, 1, -1).x], c, extra);
    this.face([g(-1, 1, 1).y, g(1, 1, 1).y, g(1, 1, -1).y, g(-1, 1, -1).y], c, extra); this.face([g(-1, -1, -1).y, g(1, -1, -1).y, g(1, -1, 1).y, g(-1, -1, 1).y], lo, extra);
    this.face([g(-1, -1, 1).z, g(1, -1, 1).z, g(1, 1, 1).z, g(-1, 1, 1).z], c, extra); this.face([g(1, -1, -1).z, g(-1, -1, -1).z, g(-1, 1, -1).z, g(1, 1, -1).z], c, extra);
    for (const s of [-1, 1]) for (const t of [-1, 1]) {
      const q = (a, b2, c2, d2) => (s * t > 0 ? this.face([a, b2, c2, d2], e, extra) : this.face([d2, c2, b2, a], e, extra));
      q(g(s, t, 1).x, g(s, t, -1).x, g(s, t, -1).y, g(s, t, 1).y); q(g(-1, s, t).z, g(1, s, t).z, g(1, s, t).y, g(-1, s, t).y); q(g(s, 1, t).z, g(s, -1, t).z, g(s, -1, t).x, g(s, 1, t).x);
    }
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) for (const sz of [-1, 1]) { const q = g(sx, sy, sz); this.face(sx * sy * sz > 0 ? [q.x, q.y, q.z] : [q.x, q.z, q.y], e, extra); }
    return this;
  }

  /** a beam from a to b, width w and depth d */
  beam(a, b, w, d, c, opts = {}) {
    const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), L = A.distanceTo(B), m = new THREE.Matrix4().lookAt(B, A, Math.abs(A.x - B.x) + Math.abs(A.z - B.z) < 1e-3 ? new THREE.Vector3(0, 0, 1) : new THREE.Vector3(0, 1, 0));
    m.setPosition(A.clone().add(B).multiplyScalar(0.5)); this.push(m); this.box(0, 0, 0, w / 2, d / 2, L / 2, c, opts); return this.pop();
  }

  /** a round limb through points [x, y, z, radius], closed at both ends */
  tube(points, sides, color, { tip = null, seed = 0, rough = 0, extra = null, cap = true } = {}) {
    let X = new THREE.Vector3(1, 0, 0), prev = null; const P = points.map((q) => new THREE.Vector3(q[0], q[1], q[2])), n = P.length, rings = [];
    for (let k = 0; k < n; k++) {
      const t = P[Math.min(k + 1, n - 1)].clone().sub(P[Math.max(k - 1, 0)]).normalize();
      X = X.clone().addScaledVector(t, -X.dot(t)); if (X.lengthSq() < 1e-4) X.set(0, 0, 1).addScaledVector(t, -t.z); X.normalize();
      const Y = t.clone().cross(X), r = points[k][3], c = tip ? color.map((v, q) => v + (tip[q] - v) * (k / (n - 1))) : color, ring = [];
      for (let s = 0; s < sides; s++) {
        const a = s / sides * Math.PI * 2, d = X.clone().multiplyScalar(Math.cos(a)).addScaledVector(Y, Math.sin(a)), rr = r * (1 + rough * noise2(Math.cos(a) * 1.7 + seed + k * 0.6, Math.sin(a) * 1.7 + k * 0.45));
        const q = P[k].clone().addScaledVector(d, rr); ring.push(this.v(q.x, q.y, q.z, c, d.toArray(), extra ? extra(k / (n - 1)) : 0));
      }
      if (prev) for (let s = 0; s < sides; s++) { const m = (s + 1) % sides; this.quad(prev[s], prev[m], ring[m], ring[s]); }
      prev = ring; rings.push(ring);
    }
    if (cap) for (const [ring, q, dir] of [[rings[0], P[0], -1], [rings[n - 1], P[n - 1], 1]]) {
      const t = P[1].clone().sub(P[0]).normalize().multiplyScalar(dir), m = this.v(q.x, q.y, q.z, color, t.toArray());
      for (let s = 0; s < sides; s++) { const b = (s + 1) % sides; if (dir > 0) this.tri(m, ring[s], ring[b]); else this.tri(m, ring[b], ring[s]); }
    }
    return this;
  }

  /** a stone: a ball of points pushed about until it looks broken, not rolled */
  stone(cx, cy, cz, rx, ry, rz, c, { seed = 0, detail = 1, sharp = 0.5, flat = true, top = null, extra = 0 } = {}) {
    const g = stones(detail), pos = g.p.map((q, k) => {
      let d = 1; // cut the ball with a few planes
      for (let j = 0; j < 9; j++) { const a = noise2(j * 5.1 + seed, 1.3) * 9, b = noise2(j * 3.7 - seed, 7.9) * 1.6, n = [Math.cos(a) * Math.cos(b), Math.sin(b), Math.sin(a) * Math.cos(b)], o = 0.62 + 0.3 * Math.abs(noise2(j * 2.3 + seed * 1.7, 3.3)), dot = q[0] * n[0] + q[1] * n[1] + q[2] * n[2]; if (dot > 0.05) d = Math.min(d, o / dot); }
      d = 1 + (d - 1) * sharp + 0.06 * noise2(q[0] * 3 + seed, q[1] * 3 + q[2] * 2.2 + k * 0);
      return [cx + q[0] * rx * d, cy + q[1] * ry * d, cz + q[2] * rz * d];
    });
    if (flat) for (const [a, b, d] of g.f) { const u = pos[a], v = pos[b], w = pos[d]; const up = (v[2] - u[2]) * (w[0] - u[0]) - (v[0] - u[0]) * (w[2] - u[2]), l = Math.hypot(up, (v[1] - u[1]) * (w[2] - u[2]) - (v[2] - u[2]) * (w[1] - u[1]), (v[0] - u[0]) * (w[1] - u[1]) - (v[1] - u[1]) * (w[0] - u[0])) || 1;
      this.face([u, v, w], top && up / l > 0.55 ? top : c, extra); }
    else { const ids = pos.map((q, k) => this.v(...q, c, g.p[k], extra)); for (const [a, b, d] of g.f) this.tri(ids[a], ids[b], ids[d]); }
    return this;
  }

  geometry({ normals = 'keep' } = {}) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3)); g.setAttribute('extra', new THREE.Float32BufferAttribute(this.x, 1));
    g.setIndex(this.i); if (normals === 'smooth') g.computeVertexNormals(); else g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3));
    g.computeBoundingSphere(); return g;
  }
  get triangles() { return this.i.length / 3; }
}

const cache = {};
function stones(detail) {
  if (cache[detail]) return cache[detail];
  const g = new THREE.IcosahedronGeometry(1, detail), q = g.attributes.position, p = [], f = [], seen = new Map();
  const id = (k) => { const key = [q.getX(k), q.getY(k), q.getZ(k)].map((v) => v.toFixed(4)).join(); if (!seen.has(key)) { seen.set(key, p.length); p.push([q.getX(k), q.getY(k), q.getZ(k)]); } return seen.get(key); };
  for (let k = 0; k < q.count; k += 3) f.push([id(k), id(k + 1), id(k + 2)]);
  return (cache[detail] = { p, f });
}

/** surfaces with fine detail from noise: kind is 'stone' | 'wood' | 'plaster' | 'straw' | 'plain' */
export function surface(ctx, kind, { rough = 0.9, side = THREE.FrontSide, defines = {}, moss = 0 } = {}) {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: rough, side });
  Object.assign(m.defines, defines);
  const body = {
    stone: 'float a=hubFbm3(q*2.3), b=hubNoise3(q*11.), c=hubNoise3(q*37.); tone=.62+.5*a+.22*b+.16*c; bump=a*.05+b*.014+c*.004; float cr=smoothstep(.06,.0,abs(hubNoise3(q*1.7+9.)-.5)); tone*=1.-.35*cr; bump-=cr*.02;',
    wood: 'vec3 w=q*vec3(5.,5.,5.); float a=hubNoise3(w), b=hubNoise3(q*vec3(31.,7.,31.)), c=hubNoise3(q*vec3(83.,9.,83.)); tone=.62+.3*a+.34*b+.22*c; bump=b*.006+c*.003;',
    plaster: 'float a=hubFbm3(q*.9), b=hubFbm3(q*5.), c=hubNoise3(q*41.); tone=.8+.24*a+.12*b+.05*c; bump=b*.02+c*.0025; col=mix(col,col*vec3(.74,.64,.5),smoothstep(.9,.0,q.y-.1+a)*.55);',
    straw: 'float a=hubFbm3(q*.8), b=hubNoise3(q*vec3(23.,3.,23.)); tone=.68+.4*a+.22*b; bump=b*.012;',
    plain: 'float a=hubFbm3(q*3.); tone=.86+.28*a; bump=0.;',
  }[kind];
  ctx.patch(m, `surface-${kind}-${moss}`, (s) => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vAt; varying vec3 vNo; attribute float extra; varying float vExtra;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>\nvExtra=extra; vec4 hq=vec4(transformed,1.); vec3 hn=objectNormal;
        #ifdef USE_INSTANCING
        hq=instanceMatrix*hq; hn=mat3(instanceMatrix)*hn;
        #endif
        vAt=hq.xyz; vNo=normalize(mat3(modelMatrix)*hn);`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vAt; varying vec3 vNo; varying float vExtra;
      float hubDetail(vec3 q,inout vec3 col,out float tone){ float bump=0.; tone=1.; ${body} return bump; }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        float tone; vec3 col=diffuseColor.rgb; float bump0=hubDetail(vAt,col,tone); diffuseColor.rgb=col*tone;
        ${moss ? `{ float mo=smoothstep(.35,.75,vNo.y*.75+hubFbm3(vAt*2.1)*.7-.12+(${moss.toFixed(2)}-.5)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.085,.12,.03)*(.6+.9*hubNoise3(vAt*17.)),mo*.85); }` : ''}`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        { vec3 px=dFdx(vAt),py=dFdy(vAt); float hx=dFdx(bump0),hy=dFdy(bump0); vec3 nn=inverseTransformDirection(normal,viewMatrix);
          vec3 r1=cross(py,nn),r2=cross(nn,px); float det=dot(px,r1); vec3 gr=sign(det)*(hx*r1+hy*r2);
          float k=clamp(abs(det),1e-9,1.); vec3 wn=normalize(abs(det)*nn-gr*step(1e-9,k)*smoothstep(60.,15.,length(vAt-uHubEye))); normal=normalize((viewMatrix*vec4(wn,0.)).xyz); }`);
  });
  return m;
}
