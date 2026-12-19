// The elder's stone table on the green. Its own module, so the lane that
// makes the elder can leave it out and bring another.
import * as THREE from 'three';
import { PLACES, heightAt } from '../../core/ground.js';
import { Mesher, hex, surface, tint } from '../../core/mesh.js';

export const TABLE = { at: PLACES.table, top: 0.78, radius: 1.25 };

export default {
  build(scene, ctx) {
    const r = ctx.rng('table'), m = new Mesher(), grey = hex(0xa39b8c), [x, z] = TABLE.at, y = heightAt(x, z);
    m.place(x, y, z, 0.35, () => {
      // one great slab, its rim broken, on three stones
      const n = 44, top = TABLE.top, edge = (i, k) => { const a = i / n * 6.2832; const R = TABLE.radius * (1 + 0.05 * ctx.noise2(Math.cos(a) * 2.3 + k, Math.sin(a) * 2.3) + 0.025 * ctx.noise2(Math.cos(a) * 9, Math.sin(a) * 9 + k)); return [Math.cos(a) * R, Math.sin(a) * R]; };
      const ring = (yy, s, k, c) => Array.from({ length: n }, (_, i) => { const [a, b] = edge(i, k); return m.v(a * s, yy, b * s, c, [0, 1, 0]); });
      const mid = m.v(0, top, 0, tint(grey, 1.08), [0, 1, 0]), inner = ring(top, 0.5, 0, tint(grey, 1.06)), lip = ring(top - 0.004, 0.965, 0, tint(grey, 1.1));
      for (let i = 0; i < n; i++) { const j = (i + 1) % n; m.tri(mid, inner[j], inner[i]); m.quad(inner[i], inner[j], lip[j], lip[i]);
        const P = (k, s, yy, q) => { const [a, b] = edge(k, q); return [a * s, yy, b * s]; };
        m.face([P(i, 0.965, top - 0.004, 0), P(j, 0.965, top - 0.004, 0), P(j, 1, top - 0.04, 0), P(i, 1, top - 0.04, 0)], tint(grey, 1.15)); m.face([P(i, 1, top - 0.04, 0), P(j, 1, top - 0.04, 0), P(j, 0.98, top - 0.19, 3), P(i, 0.98, top - 0.19, 3)], tint(grey, r.range(0.82, 0.95))); m.face([P(i, 0.98, top - 0.19, 3), P(j, 0.98, top - 0.19, 3), [0, top - 0.24, 0]], tint(grey, 0.6)); }
      for (let k = 0; k < 3; k++) { const a = k * 2.094 + 0.4; m.stone(Math.cos(a) * 0.68, 0.24, Math.sin(a) * 0.68, 0.3, 0.4, 0.24, tint(grey, 0.85), { seed: k + 2, detail: 2, sharp: 0.9 }); }
      // seats round it, with room for the elder on the north side
      for (const a of [0.5, 1.35, 2.2, 3.1, 3.95, 5.6]) m.stone(Math.cos(a) * 2.15, 0.16, Math.sin(a) * 2.15, 0.34, 0.34, 0.3, tint(grey, r.range(0.8, 1.05)), { seed: a * 9, detail: 2, sharp: 0.8 });
    });
    const mesh = new THREE.Mesh(m.geometry(), surface(ctx, 'stone', { rough: 0.85, moss: 0.07 })); mesh.castShadow = true; scene.add(mesh);
    // flat stones set in the grass, from the path to the table
    const flags = new Mesher(); for (let i = 0; i < 26; i++) { const a = r() * 6.28, d = r.range(1.5, 3.9), fx = x + Math.cos(a) * d, fz = z + Math.sin(a) * d; flags.stone(fx, heightAt(fx, fz) + 0.0, fz, r.range(0.25, 0.45), 0.06, r.range(0.25, 0.42), tint(grey, r.range(0.75, 1)), { seed: i, detail: 2, sharp: 0.8 }); }
    const f = new THREE.Mesh(flags.geometry(), mesh.material); f.castShadow = true; scene.add(f);
    return { mesh, ...TABLE, y };
  },
};
