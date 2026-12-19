// The ground between the squares and the asphalt on it: one surface for all
// strips and junctions. Its shape comes down from each land's edge to the flat
// by the road; its markings are drawn in the shader from where a point lies, so
// they are sharp from any distance.
import * as THREE from 'three';
import { heightAt } from '../../core/ground.js';
import { cell, lerp, noise2, smooth } from '../../core/rng.js';
import { hex } from '../../core/mesh.js';
import { HALF, ZONES } from '../grid/zones.js';
import { FLAT, GAP, JUNCTIONS, point, SEGMENTS, SIDE, slope } from './layout.js';

/** each land's ground as it comes to its edge, and how much of it blows over the road */
const EDGE = { 'pine-hollow': [0x4a4a22, 0.2], cratefall: [0x6a6c5e, 0.35], 'signal-dunes': [0xffbe86, 1], brasscap: [0xc0603a, 0.85], 'sky-reach': [0x8a6a44, 0.3], driftwood: [0xd8c08a, 0.7], nalati: [0x7b8a36, 0.2], mossgate: [0x7f8a40, 0.2], village: [0x6f8032, 0.2], none: [0x6c6860, 0.3] };
const ACROSS = [0, 3.5, 7.5, 8.2, 10, 12.5, 15, 17.5, 20, 22.5, 25, 27.5, 29.5, GAP, GAP + 0.8, GAP + 2, GAP + 3.5, GAP + 5.5, GAP + 8, GAP + 14], OVER = 8, LOW = -18, HIGH = 15, VOID = -60;

/** the sand itself, to its crest; what stands on it left out */
const bare = (land, x, z) => { const lo = land.low(x, z, 1), y = land.at(x, z); return Number.isNaN(lo) || Number.isNaN(y) || y - lo > 1.6 ? lo : y; };

/** a height read from the recorded room, where the map from above has it wrong */
const bank = (banks, q, side, t) => { const b = banks?.[`${q?.zone}:${side}`]; if (!b || t < b[0][0] || t > b[b.length - 1][0]) return null; const k = Math.max(1, b.findIndex((p) => p[0] >= t)); return lerp(b[k - 1][1], b[k][1], (t - b[k - 1][0]) / (b[k][0] - b[k - 1][0])); };

/** height of a square's land at its edge (side n e s w, t along it); VOID where there is none */
function edges(lands, ends, banks, calm) {
  const memo = new Map();
  const one = (q, side, t) => {
    const at = (d) => ({ n: [t, -HALF + d], s: [t, HALF - d], w: [-HALF + d, t], e: [HALF - d, t] })[side]; if (q.zone === 'village') return heightAt(...at(16));
    const i = ZONES.findIndex((z) => z.zone === q.zone), y = EDGE[q.zone][1] < 0.85 ? lands[i].low(...at(1.5), 1) : bare(lands[i], ...at(1)); return Number.isNaN(y) || y < LOW * 1.6 ? VOID : y;
  };
  return (q, side, t) => {
    if (!q) return VOID; const b = bank(banks, q, side, t); if (b !== null) return b; const key = `${q.zone}:${side}:${Math.round(t * 4)}`; if (memo.has(key)) return memo.get(key);
    const gate = ends[`${q.zone}:${side}`] ?? (q.zone === 'village' || q.zone === 'sky-reach' ? 0 : one(q, side, 0)), near = smooth(EDGE[q.zone][1] < 0.85 ? 16 : 9.5, 6, Math.abs(t)); let s = 0, w = 0, none = 0;
    if (calm) { // for the view from above: a post or a tree at the edge is no ground, and the ground only meets the foot of a rock that stands there
      if (q.zone === 'sky-reach' && near < 0.5) { memo.set(key, VOID); return VOID; } // islands in the air
      const Z = ZONES.find((z) => z.zone === q.zone), cap = Z?.cap ?? (Z?.roof ? 6 : 1e4), all = [], way = gate > LOW && gate <= cap ? gate : 0; for (let k = -8; k <= 8; k++) { const y = one(q, side, Math.max(-248, Math.min(248, t + k * 2))); if (y === VOID) none++; else if (y <= cap) all.push(y); }
      all.sort((a, b) => a - b); const y = none > 8 && near < 0.5 ? VOID : lerp(all.length ? all.slice(all.length >> 2, Math.max(1, all.length - (all.length >> 2))).reduce((a, b) => a + b, 0) / all.slice(all.length >> 2, Math.max(1, all.length - (all.length >> 2))).length : 1, way, near); memo.set(key, y); return y;
    }
    for (let k = -4; k <= 4; k++) { const y = one(q, side, Math.max(-248, Math.min(248, t + k * (EDGE[q.zone]?.[1] >= 0.85 ? 0.2 : 0.6)))); if (y === VOID) none++; else { s += y; w++; } }
    const y = none > 4 && near < 0.5 ? VOID : lerp(w ? s / w : 0, gate > LOW ? gate : 0, near); memo.set(key, y); return y;
  };
}

/** sand and dust lie on over the land's own ground for OVER metres and thin out, so that its edge is no cut: the height there */
function within(lands, q, side, s, h, banked) {
  if (!q || EDGE[q.zone][1] < 0.85 || h <= VOID) return null; const land = lands[ZONES.findIndex((z) => z.zone === q.zone)], s1 = Math.max(-248, Math.min(248, s)); let last = h, d0 = 0;
  if (banked) return (d) => (d > OVER ? h - 3 : h - 0.06 * d + 0.12 * smooth(0, 1.5, d));
  return (d) => { const D = HALF - Math.max(d, 1), y = bare(land, ...{ n: [s1, -D], s: [s1, D], w: [-D, s1], e: [D, s1] }[side]), on = Number.isNaN(y) || Math.abs(y - last) > 0.5 + 1.1 * (d - d0) ? last : y; last = on; d0 = d; return d > OVER ? on - 2 : lerp(h, on + 0.16, smooth(0, 2, d)); };
}

/** the rows over the ground: height u metres from the road's middle toward a side whose edge is at H */
const across = (u, H, x, z, rough = 1, steep = false) => {
  const bump = 0.22 * rough * smooth(FLAT, 20, u) * smooth(GAP + 2, 26, u);
  if (H <= VOID && steep) return u <= 20 ? -0.6 * smooth(FLAT, 24, u) + bump * noise2(x * 0.13, z * 0.13) : -46 - 9 * (u - 22.5);
  if (H <= VOID) { const lip = 21 + 5 * noise2(x * 0.06, z * 0.06) + 3 * cell(Math.floor((x + z) / 5), 3); return u < lip ? -0.6 * smooth(FLAT, 24, u) + bump * noise2(x * 0.13, z * 0.13) : lerp(-2, -46, smooth(lip, lip + 9, u)); }
  return Math.max(LOW, Math.min(HIGH, H)) * slope(u) + bump * (noise2(x * 0.13, z * 0.13) + 0.5 * noise2(x * 0.41, z * 0.41)) - (u > GAP ? 0.5 + 0.06 * (u - GAP) ** 1.2 : 0);
};

const SHADER = /* glsl */ `
  vec2 rp=vGround.xz, ruv=rp-floor(rp/562.5)*562.5-281.25; float ru=abs(ruv.x), rv=abs(ruv.y), far1=length(vGround-uHubEye);
  bool cross1=ru<31.25&&rv<31.25; bool alongZ=ru<rv; float rt=alongZ?ruv.x:ruv.y, rs=alongZ?rp.y:rp.x; rs=rs-floor(rs/562.5+.5)*562.5; float at1=abs(rt), as1=abs(rs), rr=length(ruv);
  float n0=hubFbm(rp*.045), n1=hubFbm(rp*.31), n2=hubNoise(rp*2.3), n3=hubNoise(rp*9.), n4=hubNoise(rp*41.), n5=hubNoise(rp*120.); float fine=smoothstep(60.,10.,far1), mid=smoothstep(220.,50.,far1);
  // ---- the asphalt: the road, the turn-ins, the ring
  float onroad=at1-7.5; float turnin=max(as1-4.,0.-(31.25-at1+.001)*0.); turnin=as1-4.; if(at1<7.5) turnin=99.; float tar=min(onroad,turnin); if(cross1){ tar=min(min(ru,rv)-7.5,rr-15.5); }
  float wear=0.; for(int k=0;k<4;k++){ float c=k==0?1.:k==1?2.6:k==2?4.3:5.9; wear=max(wear,exp(-pow((at1-c)/.42,2.))); } if(cross1||at1>7.5) wear=.4;
  vec3 stone1=mix(vec3(.030,.031,.034),vec3(.062,.061,.062),n1*.8+.2*n0); stone1*=mix(1.,.62+.75*n4*.7+.45*n5*.6,fine); stone1=mix(stone1,stone1*.72+.004,wear*.55);
  float patch1=step(.80,hubHash(floor(vec2(rs/11.,(rt+7.5)/3.75))+7.))*step(abs(fract((rt+7.5)/3.75)-.5),.46)*step(abs(fract(rs/11.)-.5),.40); stone1=mix(stone1,vec3(.021,.022,.025)*(.8+.4*n4),patch1*.75*(cross1||at1>7.5?0.:1.));
  vec2 cq=rp*.42+2.2*vec2(n1,hubNoise(rp*.7+9.)); float crack=smoothstep(.028,.0,abs(hubNoise(cq)-.5))*smoothstep(.48,.6,hubNoise(rp*.11+31.))*fine; stone1*=1.-.75*crack;
  stone1*=1.-.35*smoothstep(.62,.74,hubNoise(rp*.23+50.))*(1.-n3*.5);
  // ---- its lines, as the alpha draws them
  vec2 dw=fwidth(vec2(rt,rs))*.7+1e-4; float dr=fwidth(rr)*.7+1e-4;
  #define LN(x,c,w,a) (clamp(((w)*.5+(a)-abs((x)-(c)))/(2.*(a)),0.,1.)*min(1.,(w)/(a)))
  float yellow=0., white=0.;
  if(!cross1){ if(at1<7.6){ yellow=LN(at1,.17,.12,dw.x); float ph=mod(rs-5.,12.); white=LN(at1,3.55,.12,dw.x)*LN(ph,1.5,3.,dw.y); float edge=LN(at1,7.,.15,dw.x); if(as1<4.) edge*=LN(mod(rs,2.),.5,1.,dw.y); white=max(white,edge); }
    else white=LN(as1,3.9,.15,dw.y)*step(at1,46.); }
  else { float out1=max(ru,rv), in1=min(ru,rv), aa=dw.x+dw.y; float arm=step(18.5,rr);
    yellow=LN(in1,.17,.12,aa)*arm; white=max(LN(in1,3.55,.12,aa)*LN(mod(out1,12.),1.5,3.,aa)*arm,LN(in1,7.,.15,aa)*step(16.,rr)); if(in1>7.) white=max(white,LN(rr,15.,.15,dr)); white=max(white,LN(rr,6.45,.15,dr));
    float ang=atan(ruv.y,ruv.x)*10.75; white=max(white,LN(rr,10.75,.12,dr)*LN(mod(ang,6.),1.5,3.,dr*1.5));
    vec2 d1=ru>rv?vec2(sign(ruv.x),0.):vec2(0.,sign(ruv.y)); float side1=dot(ruv,vec2(d1.y,-d1.x)); // the lane that comes in
    if(side1>.3&&side1<7.) white=max(white,LN(out1,16.55,.3,aa)*LN(mod(side1-.4,.9),.3,.6,aa)); }
  float worn=smoothstep(.18,.62,n2*.45+n3*.4+n4*.35*fine+.12*(1.-fine)); yellow*=mix(.5,1.,worn); white*=mix(.45,1.,worn);
  vec3 tarC=mix(mix(stone1,vec3(.62,.36,.045)*(.75+.35*n4),yellow*.92),vec3(.60,.60,.56)*(.75+.35*n4),white*.9);
  // ---- the ground beside it: grey gravel by the kerb, going over into the land's own
  float side2=cross1?min(ru,rv):at1; float own=smoothstep(8.,22.,side2+(n0-.5)*9.+(n1-.5)*5.);
  float peb=smoothstep(.55,.8,n3)*.6+smoothstep(.6,.85,n4)*.5; vec3 grit=vec3(.185,.172,.155)*(.62+.5*n1+.28*n3+.3*n4*fine);
  float rip=sin(dot(rp,vec2(.35,1.))*5.2+n1*13.)*.5+.5; vec3 landC=vEdge*(.70+.34*n1+.16*n2+.2*n4*fine); landC*=mix(1.,.86+.2*rip,vBlow*mid); landC=mix(landC,vec3(dot(landC,vec3(.33)))*.8,(1.-vBlow)*.35*smoothstep(.45,.7,n2));
  if(uMeadow>0.){ float green=step(vBlow,.25)*uMeadow, m1=hubFbm(rp*.075+3.), m2=hubNoise(rp*.17+20.), m3=hubNoise(rp*.6); landC*=1.+.25*green; landC=mix(landC,landC*vec3(.42,.55,.40),smoothstep(.44,.56,m1+.10*(m3-.5))*.85*green); landC=mix(landC,vec3(.25,.19,.11)*(.8+.4*n3),smoothstep(.66,.74,m2+.12*(m3-.5))*.75*green); own=smoothstep(8.,22.,side2+(n0-.5)*9.+(n1-.5)*5.+green*((m1-.5)*22.+(m3-.5)*6.)); }
  vec3 gr=mix(grit,landC,own); gr*=1.-.3*peb*(1.-own*.6)*(n4-.3)*fine;
  // ---- sand and dust on the road: from the kerb inward, in tongues with the wind, thick in the turn-in
  float tongue=hubFbm(vec2(dot(rp,vec2(.92,.39))*.16,dot(rp,vec2(-.39,.92))*1.5)), kerb=smoothstep(3.2,7.6,at1)*(cross1?0.:1.);
  float cover=vBlow*mix(.45,1.,smoothstep(.86,.98,vBlow))*clamp(.95*smoothstep(.70,1.08,tongue*.5+n1*.14+kerb*.62-.10*wear)+.10+.10*smoothstep(.45,.75,tongue)*(1.-wear*.6),0.,1.); if(at1>7.5||cross1) { float dune=smoothstep(.86,.98,vBlow); cover=max(cover,vBlow*(mix(.04,.52,dune)+mix(.55,.45,dune)*smoothstep(.35,.95,n1*.2+tongue*.3+smoothstep(mix(20.,12.,dune),mix(33.,27.,dune),side2)*.8))); }
  // it lies as grains, thicker and thinner, not as a stain
  cover=mix(cover,smoothstep(.34,.66,cover+(n3-.5)*.34+(n4-.5)*.5*fine+(n5-.5)*.3*fine),vBlow*mid*.8)*(.86+.14*n4); vec3 sandC=vEdge*(.74+.22*n1+.16*n3+.14*rip*fine);
  float isTar=clamp(.5-tar/max(fwidth(tar),.01),0.,1.); vec3 c1=mix(gr,mix(tarC,sandC,cover*.93),isTar);
  if(cross1&&rr<6.) c1=mix(vec3(.055,.085,.022),vec3(.14,.16,.05),n2)*(.6+.8*n4);
  // rock where it falls away
  float bed=hubNoise(vec2(vGround.y*1.3+n1*2.,(rp.x+rp.y)*.05)); c1=mix(c1,mix(vec3(.10,.075,.055),vec3(.30,.235,.175),bed*.7+n3*.3),smoothstep(.62,.45,vGroundN.y));
  if(!cross1&&at1>31.25&&vBlow>.84){ float roll=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))+uDice); if(1.-smoothstep(1.,7.,at1-31.25+(n1-.5)*5.)<=roll) discard; }
  diffuseColor.rgb=c1*uTint;
  float hG=mix((n3*.014+n4*.007*fine+rip*.02*vBlow*own+n1*.10)*1.,(n4*.0035+n5*.0025)*fine-crack*.008-patch1*.004,isTar); hG=mix(hG,n3*.01+rip*.012+cover*.02,isTar*cover*.8);
  float smoothTar=isTar*(1.-cover);`;

export function groundOf(scene, ctx, lands) {
  const o = ctx.options, H = edges(lands, o.ends ?? {}, o.banks, o.calm), P = [], C = [], B = [], I = [], col = (q) => EDGE[q?.zone ?? 'none'], SIDES = { z: ['e', 'w'], x: ['s', 'n'] };
  const put = (x, y, z, e) => { P.push(x, y, z); C.push(...e.c); B.push(e.b); return P.length / 3 - 1; }, look = (q) => { const [c, b] = col(q); return { c: hex(c), b }; };
  const corner = (J, qx, qz, q) => { if (!q) return VOID; const a = H(q, qx < 0 ? 'e' : 'w', qz < 0 ? 247 : -247), b = H(q, qz < 0 ? 's' : 'n', qx < 0 ? 247 : -247); return a <= VOID || b <= VOID ? VOID : (a + b) / 2; };
  const nx = ACROSS.length;
  for (const g of SEGMENTS) {
    const step = Math.min(Math.abs(g.at[0]), Math.abs(g.at[1])) > 800 ? 10 : 1.25, rows = Math.round(SIDE * 2 / step);
    for (const t of [-1, 1]) {
      const q = t < 0 ? g.low : g.high, side = SIDES[g.axis][t < 0 ? 0 : 1], e = look(q), base = P.length / 3, ends = [-1, 1].map((d) => { const J = JUNCTIONS.find((j) => { const p = point(g, d * (SIDE + GAP), 0); return Math.hypot(j.at[0] - p[0], j.at[1] - p[1]) < 1; }), [qx, qz] = g.axis === 'z' ? [t, -d] : [-d, t]; return corner(J, qx, qz, q); });
      for (let j = 0; j <= rows; j++) {
        const s = -SIDE + j * step; let h = H(q, side, s); const k = smooth(SIDE - 40, SIDE, Math.abs(s)), end = ends[s < 0 ? 0 : 1]; if (k > 0) h = h <= VOID || end <= VOID ? (k > 0.5 ? end : h) : lerp(h, end, k);
        const over = Math.abs(s) > SIDE - 1 ? null : within(lands, q, side, s, h, bank(o.banks, q, side, s) !== null);
        for (const u of ACROSS) { const [x, z] = point(g, s, t * u), inside = u > GAP && Math.abs(s) > SIDE - 1; put(x, u > GAP && over ? over(u - GAP) : across(u, h, x, z, smooth(6, 13, Math.abs(s)), o.steep) - (inside ? 3 : 0), z, e); }
      }
      const flip = (t > 0) === (g.axis === 'z'); for (let j = 1; j <= rows; j++) for (let i = 1; i < nx; i++) { const a = base + (j - 1) * nx + i - 1, b = a + 1, c = a + nx, d = c + 1; if (flip) I.push(a, c, b, b, c, d); else I.push(a, b, c, b, d, c); }
    }
  }
  const M = ACROSS.filter((u) => u <= GAP), mm = M.length;
  for (const J of JUNCTIONS) for (const [qx, qz, q] of J.squares) {
    const e = look(q), h = corner(J, qx, qz, q), base = P.length / 3; for (const v of M) for (const u of M) { const x = J.at[0] + qx * u, z = J.at[1] + qz * v; const off = o.steep && Math.max(J.arms[qx > 0 ? 'e' : 'w'] ? 0 : u, J.arms[qz > 0 ? 's' : 'n'] ? 0 : v) > 20; put(x, off ? -60 : across(Math.min(u, v), h, x, z, 1, o.steep), z, e); } // no road goes on there: it ends in the wall too
    const flip = qx * qz > 0; for (let j = 1; j < mm; j++) for (let i = 1; i < mm; i++) { const a = base + (j - 1) * mm + i - 1, b = a + 1, c = a + mm, d = c + 1; if (flip) I.push(a, c, b, b, c, d); else I.push(a, b, c, b, d, c); }
  }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); geo.setAttribute('edge', new THREE.Float32BufferAttribute(C, 3)); geo.setAttribute('blow', new THREE.Float32BufferAttribute(B, 1)); geo.setIndex(I); geo.computeVertexNormals();
  const mat = new THREE.MeshStandardMaterial({ roughness: 0.92, side: THREE.DoubleSide });
  const dice = { value: 0 }, meadow = { value: o.meadow ?? 0 };
  ctx.patch(mat, 'roads-ground', (s) => {
    s.uniforms.uDice = dice; s.uniforms.uMeadow = meadow; s.uniforms.uTint = { value: new THREE.Vector3(...(o.tint ?? [1, 1, 1])) };
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 edge; attribute float blow; varying vec3 vGround,vGroundN,vEdge; varying float vBlow;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvGround=position; vGroundN=normal; vEdge=edge; vBlow=blow;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vGround,vGroundN,vEdge; varying float vBlow; uniform float uDice,uMeadow; uniform vec3 uTint;').replace('#include <map_fragment>', SHADER).replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor=mix(.95,.62+.2*n3,smoothTar);')
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        { vec3 px3=dFdx(vGround),py3=dFdy(vGround),nn=normalize(vGroundN); vec3 r1=cross(py3,nn),r2=cross(nn,px3); float det=dot(px3,r1); vec3 gr3=sign(det)*(dFdx(hG)*r1+dFdy(hG)*r2); vec3 wn=normalize(abs(det)*nn-gr3*smoothstep(70.,12.,far1)); normal=normalize((viewMatrix*vec4(wn,0.)).xyz); }`);
  });
  const m = new THREE.Mesh(geo, mat); m.name = 'roads-ground'; m.receiveShadow = m.castShadow = true; m.frustumCulled = false; scene.add(m);
  /** height of the drawn ground on a strip, for what stands on it */
  return { edge: H, dice: (i) => { dice.value = (i * 0.6180339887) % 1; }, heightOn: (g, s, t) => { const h = H(t < 0 ? g.low : g.high, SIDES[g.axis][t < 0 ? 0 : 1], s); return across(Math.abs(t), h, ...point(g, s, t), smooth(6, 13, Math.abs(s)), o.steep); } };
}
