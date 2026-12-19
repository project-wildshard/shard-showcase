// The road over the gap: an old causeway of worn slabs on a neck of rock, sand
// blown over it from the one land and red dust from the other. It lies on the
// same line as the solid the heroes run on (the sheet's road).
// options of `world`: road: { dust: [colour, colour], rock: [colour, colour] }
import * as THREE from 'three';
import { Mesher, hex, surface } from '../../core/mesh.js';
import { cell, lerp, noise2, smooth } from '../../core/rng.js';

const PAVED = /* glsl */ `
  vec2 rp=vRoad.xz; float al=(rp.y-uRoadZ.x)/(uRoadZ.y-uRoadZ.x), nA=hubFbm(rp*.35), nB=hubNoise(rp*3.1), nC=hubNoise(rp*13.), nD=hubNoise(rp*47.), farR=length(vRoad-uHubEye);
  // slabs in rows, no two alike
  float row=floor(rp.y/1.45+.16*hubNoise(vec2(rp.x*.5,floor(rp.y/1.45)))), fy=fract(rp.y/1.45+.16*hubNoise(vec2(rp.x*.5,floor(rp.y/1.45)))), wide=1.5+1.1*hubHash(vec2(row,3.)), sx=rp.x/wide+hubHash(vec2(row,7.))*5., fx=fract(sx); vec2 idS=vec2(floor(sx),row);
  float tone=hubHash(idS), px=min(fx,1.-fx)*wide, py=min(fy,1.-fy)*1.45, gapS=min(px,py)+.05*(nB-.5), open=1.-smoothstep(.02,.075,gapS);
  float cr=smoothstep(.035,.0,abs(hubNoise(rp*.9+idS*3.7)-.5))*step(.55,hubHash(idS+9.)); open=max(open,cr*.8);
  vec3 stoneC=mix(vec3(.25,.20,.155),vec3(.44,.355,.265),tone)*(.72+.4*nB*.6+.25*nC+.15*nD);
  // blown sand and dust: in the joints first, in drifts, and thick where the land is near
  float side=smoothstep(4.5,7.5,abs(rp.x-uRoadX)), near1=smoothstep(.42,.02,al), near2=smoothstep(.52,.95,al);
  float drift1=smoothstep(.62,.36,nA+.12*nB+.35-near1*.75-side*.25-open*.22), drift2=smoothstep(.62,.36,nA+.12*nB+.35-near2*.85-side*.2-open*.22);
  vec3 d1=uDustA*(.86+.2*nC+.1*nD+.12*sin(rp.y*9.+rp.x*2.+nA*9.)*near1), d2=uDustB*(.78+.3*nC+.2*nD);
  vec3 colR=mix(stoneC,stoneC*.35,open); colR=mix(colR,d1,drift1*smoothstep(.75,.35,al)); colR=mix(colR,d2,drift2*smoothstep(.35,.75,al));
  float bare=1.-max(drift1*smoothstep(.75,.35,al),drift2*smoothstep(.35,.75,al));
  diffuseColor.rgb=colR;
  float hR=(-open*.05+(tone-.5)*.03)*bare+nC*.012+nD*.005+nA*.05;`;

export function road(root, ctx) {
  const S = ctx.options.sheet.road, o = { dust: [[0.62, 0.44, 0.26], [0.42, 0.135, 0.055]], rock: [0x9a7a5c, 0x8a4a32], ...ctx.options.road }, [x0, yA, zA] = S.from, [x1, yB, zB] = S.to, half = S.half, seed = 11.3; void x1;
  const line = (z) => lerp(yA, yB, Math.max(0, Math.min(1, (z - zA) / (zB - zA)))), from = zA - 1, to = zB + 1, nz = 300, nx = 56;
  // the broken sides: bites out of them, deeper in the middle
  const rim = (z, s) => half + 0.5 - 2 * cell(Math.floor((z + 2 * noise2(z * 0.4, s)) / 2.9), seed + s) ** 2.5 - 0.9 * cell(Math.floor(z / 0.9), seed + s * 2) ** 3 + 2.4 * (smooth(zA + 9, zA + 2, z) + smooth(zB - 9, zB - 2, z));
  const p = [], ix = []; for (let j = 0; j <= nz; j++) { const z = lerp(from, to, j / nz), l = rim(z, 1), r = rim(z, 2); for (let i = 0; i <= nx; i++) { const u = i / nx * 2 - 1, x = u < 0 ? u * l : u * r, e = Math.abs(u); p.push(x0 + x, line(z) - 0.02 - 0.25 * smooth(0.93, 1, e) - 0.04 * Math.abs(noise2(x * 0.5, z * 0.5)), z); if (i && j) { const a = (j - 1) * (nx + 1) + i - 1, b = a + nx + 1; ix.push(a, b, b + 1, a, b + 1, a + 1); } } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix); g.computeVertexNormals();
  const mat = new THREE.MeshStandardMaterial({ roughness: 0.93 }), v3 = (a) => ({ value: new THREE.Vector3(...a) });
  ctx.patch(mat, 'world-road', (s) => {
    Object.assign(s.uniforms, { uRoadZ: { value: new THREE.Vector2(zA + 4, zB - 4) }, uRoadX: { value: x0 }, uDustA: v3(o.dust[0]), uDustB: v3(o.dust[1]) });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vRoad;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvRoad=position;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vRoad; uniform vec2 uRoadZ; uniform float uRoadX; uniform vec3 uDustA,uDustB;').replace('#include <map_fragment>', PAVED)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        { vec3 px3=dFdx(vRoad),py3=dFdy(vRoad); vec3 nn=vec3(0.,1.,0.), r1=cross(py3,nn), r2=cross(nn,px3); float det=dot(px3,r1); vec3 gr=sign(det)*(dFdx(hR)*r1+dFdy(hR)*r2); vec3 wn=normalize(abs(det)*nn-gr*smoothstep(55.,12.,farR)); normal=normalize((viewMatrix*vec4(wn,0.)).xyz); }`);
  });
  const top = new THREE.Mesh(g, mat); top.receiveShadow = true; top.name = 'world-road'; top.frustumCulled = false; root.add(top);

  // the neck of rock under it, and what is left of a kerb
  const m = new Mesher(), [ra, rb] = o.rock.map((h) => hex(h)), rows = 110, round = 22, rings = [];
  for (let j = 0; j <= rows; j++) {
    const s = j / rows, z = lerp(from, to, s), e = Math.abs(s * 2 - 1), l = rim(z, 1), r = rim(z, 2), deep = 5 + 16 * e ** 2.2 + 3 * noise2(z * 0.13, seed), c = ra.map((v, k) => lerp(v, rb[k], smooth(0.35, 0.65, s))), ring = [];
    for (let q = 0; q <= round; q++) { const w = 1 - q / round * 2, off = w < 0 ? w * l : w * r, out = Math.abs(w), h = deep * (1 - out ** 2.6) ** 0.75 * (0.75 + 0.5 * cell(j >> 2, q >> 2)), y = q === 0 || q === round ? -0.12 : -0.9 - h, bed = cell(Math.floor((y + 2 * noise2(z * 0.1, 3)) / 1.7), 5); ring.push(m.v(x0 + off * (1 + (bed - 0.5) * 0.12) + 0.7 * (cell(j, q) - 0.5), line(z) + y + 0.5 * (cell(j + 50, q) - 0.5), z, c.map((v) => v * (0.6 + 0.6 * bed)), null, seed)); }
    rings.push(ring);
  }
  for (let j = 0; j < rows; j++) for (let q = 0; q < round; q++) { const a = rings[j], b = rings[j + 1]; m.tri(a[q], b[q + 1], b[q]); m.tri(a[q], a[q + 1], b[q + 1]); }
  const tone = (z, k) => ra.map((v, i) => lerp(v, rb[i], smooth(0.35, 0.65, (z - zA) / (zB - zA))) * k);
  for (const s of [1, 2]) for (let z = zA + 3, k = 0; z < zB - 3; k++) { const L = 0.5 + 1.2 * cell(k, seed + s * 5), big = cell(k, s + 90) ** 3, mid = z + L / 2; if (cell(k, seed + s * 9) < 0.72) m.stone(x0 + (s === 1 ? -1 : 1) * (rim(mid, s) - 0.5 + 0.3 * (cell(k, s + 3) - 0.5)), line(mid) + 0.02, mid, 0.26 + 0.3 * big, 0.2 + 0.75 * big, L * 0.56, tone(mid, 0.75 + 0.4 * cell(k, s + 7)), { seed: k + s * 31, detail: 2, sharp: 0.8 }); z += L; }
  for (let k = 0; k < 190; k++) { const z = lerp(zA + 2, zB - 2, cell(k, 61)), s = cell(k, 62) < 0.5 ? 1 : 2, near = cell(k, 63) < 0.55, r = near ? 0.06 + 0.2 * cell(k, 64) ** 2 : 0.4 + 2.2 * cell(k, 64) ** 3, off = near ? rim(z, s) - 0.5 - 1.8 * cell(k, 65) ** 2 : rim(z, s) + 1.5 + 12 * cell(k, 65), y = near ? line(z) + r * 0.3 : line(z) - 2 - 12 * cell(k, 66); m.stone(x0 + (s === 1 ? -1 : 1) * off, y, z, r * 1.2, r * 0.8, r, ra.map((v, i) => lerp(v, rb[i], smooth(0.35, 0.65, (z - zA) / (zB - zA))) * (0.7 + 0.5 * cell(k, 67))), { seed: k, detail: 1, sharp: 1 }); }
  const rock = new THREE.Mesh(m.geometry({ normals: 'smooth' }), surface(ctx, 'stone', { rough: 0.95, side: THREE.DoubleSide })); rock.castShadow = true; rock.name = 'world-neck'; rock.frustumCulled = false; root.add(rock);
}
