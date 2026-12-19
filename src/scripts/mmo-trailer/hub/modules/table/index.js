// The elder's stone table on the green, the seats round it and the nine stones
// on it. Option wake: true lets them wake at their frames (the elder's shot),
// 'all' has them lit throughout; without it they sleep.
import * as THREE from 'three';
import { PLACES, heightAt } from '../../core/ground.js';
import { Mesher, hex, surface, tint } from '../../core/mesh.js';
import { SEAT, TOP } from '../people/score.js';
import { LIT } from './glow.js';
import { buildStones } from './stones.js';

export const TABLE = { at: PLACES.table, top: TOP, radius: 0.95 };

export default {
  build(scene, ctx) {
    const r = ctx.rng('table'), grey = hex(0xa39b8c), [x, z] = TABLE.at, y = heightAt(x, z), top = TABLE.top;
    // one great slab, its rim broken, its top worn in hollows by hands: a fine net, since the lens comes close
    const N = 220, R = 90, p = [], c = [], ix = [], rim = (a) => TABLE.radius * (1 + 0.035 * ctx.noise2(Math.cos(a) * 2.3, Math.sin(a) * 2.3) + 0.022 * ctx.noise2(Math.cos(a) * 9, Math.sin(a) * 9) + 0.007 * ctx.noise2(Math.cos(a) * 31, Math.sin(a) * 31));
    const slab = new THREE.BufferGeometry();
    for (let i = 0; i <= R + 14; i++) for (let k = 0; k < N; k++) {
      const a = k / N * 6.2832, u = Math.min(1, i / R), e = rim(a), over = Math.max(0, i - R) / 14; let d = e * (1 - 0.018 * Math.max(0, (u - 0.975) / 0.025) ** 2), h = 0;
      const X = Math.cos(a) * d * u, Z = Math.sin(a) * d * u;
      h = top + 0.0045 * ctx.noise2(X * 2.1 + 3, Z * 2.1) + 0.0016 * ctx.noise2(X * 9, Z * 9) - 0.016 * Math.max(0, (u - 0.955) / 0.045) ** 2.4;
      if (over > 0) { d = e * (1 + 0.012 * Math.sin(over * 3.1) - 0.05 * over + 0.018 * ctx.noise2(Math.cos(a) * 6 + over * 3, Math.sin(a) * 6 + over * 2)); h = top - 0.016 - 0.175 * over; p.push(Math.cos(a) * d, h, Math.sin(a) * d); } else p.push(X, h, Z);
      const q = tint(grey, (over > 0 ? 0.86 - 0.2 * over : 1.04) * (0.94 + 0.1 * ctx.noise2(X * 3, Z * 3))); c.push(...q);
      if (i) { const b = i * N + k, n = i * N + (k + 1) % N; ix.push(b - N, n - N, n, b - N, n, b); }
    }
    slab.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); slab.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); slab.setAttribute('extra', new THREE.Float32BufferAttribute(new Float32Array(p.length / 3), 1)); slab.setIndex(ix); slab.computeVertexNormals();
    const stone = surface(ctx, 'stone', { rough: 0.85, moss: 0.04 }), hub = stone.onBeforeCompile; // the glow of the stones, pooled on the slab between them
    const face = surface(ctx, 'stone', { rough: 0.8 }), was = face.onBeforeCompile;
    ctx.patch(face, 'table-top', (s, rr) => {
      was(s, rr); Object.assign(s.uniforms, LIT);
      s.fragmentShader = s.fragmentShader.replace('#include <clipping_planes_pars_fragment>', '#include <clipping_planes_pars_fragment>\nuniform vec3 uStoneP[9]; uniform vec3 uStoneC[9]; uniform float uStoneEdge;')
        .replace('diffuseColor.rgb=col*tone;', `{ // close to: grain, pits and lichen, as the lens comes within a metre
            float g0=hubNoise3(vAt*57.),g1=hubNoise3(vAt*190.),g2=hubNoise3(vAt*640.),l0=hubFbm3(vAt*13.+2.),pit; { vec3 w=vAt*61.; w=vec3(w.x*.8-w.z*.6,w.y,w.x*.6+w.z*.8)+2.2*vec3(hubNoise3(vAt*37.),0.,hubNoise3(vAt*41.+9.)); pit=smoothstep(.70,.84,hubNoise3(w)*.7+hubNoise3(w*2.3)*.3)*smoothstep(.35,.6,hubFbm3(vAt*5.)); }
            tone=(.66+.34*tone)*(.74+.22*g0+.2*g1+.2*g2)*(1.-.3*pit); bump0=bump0*.10+g0*.0009+g1*.0004+g2*.00013-pit*.0011; diffuseColor.rgb=col*tone;
            float li=smoothstep(.60,.67,l0+.05*g1); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.34,.33,.22)*(.6+.6*g2),li*.55); bump0+=li*.0006*g2; }`)
        .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
          { vec3 w=hubWorldPos(); for(int i=0;i<9;i++){ vec3 d=w-uStoneP[i]; vec2 o=max(abs(d.xz)-uStoneEdge,0.); float q=length(o); diffuseColor.rgb*=1.-.55*exp(-q*q/.00006)*step(-.05,d.y);
            totalEmissiveRadiance+=diffuseColor.rgb*uStoneC[i]*(.05*exp(-q/.012)+.012*exp(-q/.06))*step(-.06,d.y)*smoothstep(-.16,-.02,d.y); } }`);
    });
    const slabMesh = new THREE.Mesh(slab, face); slabMesh.position.set(x, y, z); slabMesh.castShadow = true; scene.add(slabMesh);
    const m = new Mesher();
    m.place(x, y, z, 0.35, () => {
      for (let k = 0; k < 3; k++) { const a = k * 2.094 + 0.4; m.stone(Math.cos(a) * 0.5, 0.24, Math.sin(a) * 0.5, 0.26, 0.42, 0.22, tint(grey, 0.85), { seed: k + 2, detail: 2, sharp: 0.9 }); }
      for (const a of [0.5, 1.35, 2.2, 3.1, 5.95]) m.stone(Math.cos(a) * 1.75, 0.16, Math.sin(a) * 1.75, 0.34, 0.34, 0.3, tint(grey, r.range(0.8, 1.05)), { seed: a * 9, detail: 2, sharp: 0.8 });
    });
    m.stone(SEAT[0], heightAt(...SEAT) + 0.17, SEAT[1] - 0.03, 0.34, 0.31, 0.27, tint(grey, 0.9), { seed: 41, detail: 2, sharp: 0.8 }); // the elder's own
    const mesh = new THREE.Mesh(m.geometry(), stone); mesh.castShadow = true; scene.add(mesh); void hub;
    // flat stones set in the grass, from the path to the table
    const flags = new Mesher(); for (let i = 0; i < 26; i++) { const a = r() * 6.28, d = r.range(1.5, 3.9), fx = x + Math.cos(a) * d, fz = z + Math.sin(a) * d; flags.stone(fx, heightAt(fx, fz) + 0.0, fz, r.range(0.25, 0.45), 0.06, r.range(0.25, 0.42), tint(grey, r.range(0.75, 1)), { seed: i, detail: 2, sharp: 0.8 }); }
    const f = new THREE.Mesh(flags.geometry(), mesh.material); f.castShadow = true; scene.add(f);
    ctx.options.stones = buildStones(scene, ctx, y, ctx.options.wake);
    return { mesh, ...TABLE, y };
  },
  update(f, ctx) { ctx.options.stones.set(f); },
};
