// Cloth that was simulated once, played back: every point is a mean place plus
// a few dozen movements. Given a thickness and a rolled hem as it plays.
import * as THREE from 'three';
import { LIT, STONE_GLSL } from '../table/glow.js';

/**
 * Wool or linen. thread: metres between threads; fuzz: pale down at the edges;
 * band: stitched pattern beside the first edge. uv holds metres along and down the sheet.
 */
export function woven(ctx, { color = 0x8a7c68, thread = 0.0016, fuzz = 0.35, trans = 0.06, slub = 0.5, band = false, relief = 1 } = {}) {
  const m = new THREE.MeshStandardMaterial({ color, roughness: 0.92, side: THREE.DoubleSide });
  Object.assign(m.defines, { HUB_TRANS: trans.toFixed(3), HUB_WRAP: '0.18' });
  ctx.patch(m, `woven-${thread}-${fuzz}-${slub}-${band}-${relief}`, (s) => {
    Object.assign(s.uniforms, LIT);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vC;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvC=uv;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vC;')
      .replace('#include <clipping_planes_pars_fragment>', `#include <clipping_planes_pars_fragment>\n${STONE_GLSL}`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        float bump0=0.; { vec2 t=vC/${thread.toFixed(5)}; vec2 fw=fwidth(t); float see=1.-smoothstep(.35,1.1,max(fw.x,fw.y));
          float s1=hubNoise(vec2(t.x*.11,floor(t.y)*7.3)), s2=hubNoise(vec2(t.y*.11,floor(t.x)*5.1)); // each thread thick and thin
          float over=step(1.,mod(floor(t.x)+2.*floor(t.y),4.)-.5); vec2 c=abs(fract(t)-.5)*2.;
          float w=mix(1.-c.x*c.x,1.-c.y*c.y,over)*(.75+.5*mix(s2,s1,over)); bump0=w*see*${thread.toFixed(5)}*.32*${relief.toFixed(2)};
          float big=hubFbm(vC*9.), mid=hubNoise(vC*70.), fine=hubNoise(vC*vec2(260.,900.));
          diffuseColor.rgb*=(.72+.4*big+.18*(mid-.5)+.16*(fine-.5)+${slub.toFixed(2)}*.5*(mix(s2,s1,over)-.5))*mix(1.,.72+.42*w,see);
          diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.06,.98,.86),big);
          ${band ? `{ // eight little squares, over and over, in the colours of eight wools
            float d=vC.y-.030; vec2 q=vec2(vC.x/.019,d/.017); float id=floor(q.x); vec2 f=abs(fract(q)-.5); float in1=step(0.,q.y)*step(q.y,1.); float k=mod(id,9.);
            vec3 y=k<.5?vec3(.16,.26,.10):k<1.5?vec3(.10,.15,.30):k<2.5?vec3(.44,.30,.09):k<3.5?vec3(.36,.07,.05):k<4.5?vec3(.25,.13,.30):k<5.5?vec3(.05,.24,.24):k<6.5?vec3(.50,.47,.40):k<7.5?vec3(.42,.17,.05):vec3(.50,.40,.26);
            float st=.7+.5*hubNoise(vec2(vC.x*1500.+vC.y*1500.,id)); float sq=in1*step(max(f.x,f.y),.33); float line=step(abs(d+.006),.0013)+step(abs(d-.023),.0013); line*=step(.3,fract(vC.x/.0058));
            diffuseColor.rgb=mix(diffuseColor.rgb,y*st,sq*.92); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.40,.30,.16)*st,clamp(line,0.,1.)*.85); bump0+=(sq+clamp(line,0.,1.))*.0007*(.6+.6*fract((vC.x+vC.y)*900.)); }` : ''} }`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        { vec3 at=-vViewPosition, px=dFdx(at),py=dFdy(at); float hx=dFdx(bump0),hy=dFdy(bump0); vec3 r1=cross(py,normal),r2=cross(normal,px); float det=dot(px,r1);
          normal=normalize(abs(det)*normal-sign(det)*(hx*r1+hy*r2)); }`)
      .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
        { vec3 wp=hubWorldPos(), N=inverseTransformDirection(geometryNormal,viewMatrix), V=normalize(uHubEye-wp); float rim=pow(1.-saturate(dot(N,V)),3.);
          float sh=hubShadow(uSunNear,uSunNearM,uSunFar,uSunFarM,wp,N,uSunDir), sk=hubShadow(uSkyNear,uSkyNearM,uSkyFar,uSkyFarM,wp,N,uSkyDir);
          float toward=pow(saturate(dot(-V,uSunDir)*.5+.5),3.);
          reflectedLight.directDiffuse+=(diffuseColor.rgb*.6+.12)*rim*${fuzz.toFixed(2)}*RECIPROCAL_PI*(uSunCol*sh*(.25+1.6*toward)+uSkyCol*sk*.5);
          reflectedLight.directDiffuse+=BRDF_Lambert(diffuseColor.rgb)*stoneLight(wp,N,.3)*.4; }`);
  });
  return m;
}

/** one sheet of the pack: geometry with two skins, and set(frame) */
export function sheet(pack, name, { thick = 0.0024, hem = 1.6 } = {}) {
  const { seg, rows, modes, gain, round } = pack.meta.parts[name], first = pack.meta.first, mean = pack.get(name + '.mean'), V = pack.get(name + '.modes'), T = pack.get(name + '.time'), down = pack.get(name + '.v');
  const n = seg * rows, frames = T.length / modes, side = seg + 1, N = side * rows; // the seam's points are doubled, so its threads run on
  const p = new Float32Array(n * 3), nor = new Float32Array(n * 3), P = new Float32Array(N * 6), M = new Float32Array(N * 6), uv = new Float32Array(N * 4), ix = [];
  for (let r = 0; r < rows; r++) for (let k = 0; k < side; k++) for (const s of [0, 1]) { const i = (s * N + r * side + k) * 2; uv[i] = k / seg * round; uv[i + 1] = down[r * seg + k % seg]; }
  for (let r = 0; r < rows - 1; r++) for (let k = 0; k < seg; k++) { const a = r * side + k, b = a + 1, c = b + side, d = a + side; ix.push(a, b, c, a, c, d, N + a, N + c, N + b, N + a, N + d, N + c); }
  for (const r of [0, rows - 1]) for (let k = 0; k < seg; k++) { const a = r * side + k, b = a + 1; if (r) ix.push(a, b, N + b, a, N + b, N + a); else ix.push(a, N + b, b, a, N + a, N + b); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(M, 3)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.setIndex(ix);
  const roll = (r) => { const d = Math.min(r, rows - 1 - r); return thick * (0.5 + hem * 0.5 * Math.exp(-d * d / 2.2)); };
  const coef = new Float32Array(modes);
  const set = (f) => {
    const x = Math.min(Math.max(f - first, 0), frames - 1.001), i = Math.floor(x), t = x - i, j = Math.max(0, i - 1), e = Math.min(frames - 1, i + 2);
    for (let k = 0; k < modes; k++) { const a = T[j * modes + k], b = T[i * modes + k], c = T[(i + 1) * modes + k], d = T[e * modes + k]; coef[k] = gain[k] * 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t); }
    p.set(mean); for (let k = 0; k < modes; k++) { const q = coef[k], o = k * n * 3; for (let a = 0; a < n * 3; a++) p[a] += q * V[o + a]; }
    nor.fill(0);
    for (let r = 0; r < rows; r++) { const r0 = Math.max(0, r - 1) * seg, r1 = Math.min(rows - 1, r + 1) * seg;
      for (let k = 0; k < seg; k++) { const a = (r * seg + (k + seg - 1) % seg) * 3, b = (r * seg + (k + 1) % seg) * 3, c = (r0 + k) * 3, d = (r1 + k) * 3, ux = p[b] - p[a], uy = p[b + 1] - p[a + 1], uz = p[b + 2] - p[a + 2], wx = p[d] - p[c], wy = p[d + 1] - p[c + 1], wz = p[d + 2] - p[c + 2];
        const X = uy * wz - uz * wy, Y = uz * wx - ux * wz, Z = ux * wy - uy * wx, l = 1 / (Math.hypot(X, Y, Z) + 1e-12), o = (r * seg + k) * 3; nor[o] = X * l; nor[o + 1] = Y * l; nor[o + 2] = Z * l; } }
    for (let r = 0; r < rows; r++) { const h = roll(r);
      for (let k = 0; k < side; k++) { const o = (r * seg + k % seg) * 3, a = (r * side + k) * 3, b = a + N * 3; for (let c = 0; c < 3; c++) { P[a + c] = p[o + c] + nor[o + c] * h; M[a + c] = nor[o + c]; P[b + c] = p[o + c] - nor[o + c] * h; M[b + c] = -nor[o + c]; } } }
    g.attributes.position.needsUpdate = g.attributes.normal.needsUpdate = true;
  };
  set(0); return { geometry: g, set };
}
