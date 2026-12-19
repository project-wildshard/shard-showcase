// Trees: a great oak on the green, orchard, poplars in a row, hedges, groves.
import * as THREE from 'three';
import { shade } from '../../core/fields.js';
import { FIELDS, fromField, heightAt, pathDistance, rimDistance, roadDistance, fieldDepth } from '../../core/ground.js';
import { surface } from '../../core/mesh.js';
import { tree } from './shapes.js';

export const plan = (ctx) => {
  const r = ctx.rng('trees'), list = [], crop = (x, z) => Math.max(...FIELDS.map((f) => fieldDepth(f, x, z)));
  const add = (kind, x, z, size = 1) => list.push({ kind, x, z, size: size * r.range(0.88, 1.12), turn: r() * 6.28, seed: r.int(0, kind === 'bush' || kind === 'oak' ? 2 : 1) });
  add('oak', -25.5, 21.5, 1.15); // over the stone table
  // orchard east of the north road, clear of its level strip
  for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) add('apple', 52 + i * 6.4 + r.range(-0.6, 0.6), -84 - j * 6.6 + r.range(-0.6, 0.6));
  for (let i = 0; i < 15; i++) add('poplar', -112 - i * 6.2, 17 + r.range(-0.5, 0.5) + i * 0.2, r.range(0.85, 1.1)); // along the west road
  for (let i = 0; i < 9; i++) add('poplar', 92 + i * 7, 10 + r.range(-0.5, 0.5), r.range(0.8, 1.05));
  // round the houses
  for (const [k, x, z, s] of [['linden', 13, 27, 0.9], ['linden', -34, -29, 0.95], ['oak', 49, 23, 1], ['apple', 28, 12, 1], ['apple', -46, 15, 1], ['apple', -42, 24, 1], ['linden', 47, -17, 0.85], ['apple', 42, -27, 1], ['linden', -52, -20, 0.9], ['oak', -7, 53, 1.05], ['apple', 26, 41, 1], ['linden', 33, 52, 0.9], ['oak', -63, 23, 1.15], ['linden', -30, -47, 0.8], ['oak', 60, -8, 0.85]]) add(k, x, z, s);
  // groves on the hills, thick in the middle
  for (const [cx, cz, rad, n] of [[160, -186, 56, 150], [178, 176, 56, 150], [-158, 154, 30, 30], [-200, -150, 44, 90], [-214, 108, 26, 28], [210, 34, 30, 34], [-40, 200, 40, 60], [-130, -206, 34, 46], [96, 200, 32, 40], [110, 30, 10, 5], [92, -128, 22, 24], [-130, 98, 14, 8], [-158, -72, 22, 18], [212, -78, 22, 24]]) for (let i = 0; i < n; i++) {
    const a = r() * 6.28, d = rad * Math.sqrt(r()) * r.range(0.6, 1.05), x = cx + Math.cos(a) * d, z = cz + Math.sin(a) * d;
    if (rimDistance(x, z) < 7 || roadDistance(x, z) < 5 || pathDistance(x, z) < 2.5 || crop(x, z) > -2 || Math.hypot(x + 98, z - 114) < 22) continue;
    if (list.some((t) => Math.hypot(t.x - x, t.z - z) < 4.2)) continue;
    add(r() < 0.6 ? 'oak' : 'linden', x, z, r.range(0.65, 1.05));
  }
  // single trees and bushes about the meadow
  for (let i = 0; i < 420; i++) {
    const x = r.range(-238, 238), z = r.range(-238, 238), big = i < 70;
    if (rimDistance(x, z) < 5 || roadDistance(x, z) < 4 || pathDistance(x, z) < 1.8 || crop(x, z) > -1 || Math.hypot(x, z) < 72 || Math.hypot(x + 51, z - 46) < 13 || Math.hypot(x + 98, z - 114) < 16) continue;
    if (x > -24 && x < 44 && z < -30) continue; // the north road's level strip
    if (z < -60 && z > -312 && x < -18 && x > -50) continue; // and a clear view west of it
    if (x > -100 && x < -30 && z > 30 && z < 116 && big) continue; // the way in
    if (list.some((t) => Math.hypot(t.x - x, t.z - z) < 5)) continue;
    add(big ? (r() < 0.5 ? 'oak' : 'linden') : 'bush', x, z, big ? r.range(0.6, 1) : r.range(0.6, 1.3));
  }
  // hedges down one or two sides of some fields
  for (const [f, sides] of [[0, [1]], [2, [0, 3]], [5, [1, 2]], [7, [0, 1]], [8, [3]], [10, [0, 2]], [12, [1, 3]], [4, [3]]]) for (const s of sides) {
    const F = FIELDS[f], long = s % 2 ? F.half[1] : F.half[0];
    for (let t = -long; t <= long; t += 1.25) {
      const o = (s % 2 ? F.half[0] : F.half[1]) + 1.7, sign = s < 2 ? -1 : 1, [x, z] = s % 2 ? fromField(F, sign * o, t) : fromField(F, t, sign * o);
      if (r() < 0.08 || roadDistance(x, z) < 1.5 || pathDistance(x, z) < 1.4 || rimDistance(x, z) < 3 || Math.hypot(x + 51, z - 46) < 10) continue;
      add('bush', x + r.range(-0.3, 0.3), z + r.range(-0.3, 0.3), r.range(0.75, 1.1));
    }
  }
  return list;
};

let planned;
/** made before the ground's maps, which need to know where there is shade */
export function plant(ctx) {
  if (planned) return planned;
  planned = plan(ctx);
  for (const t of planned) if (t.kind !== 'bush') shade.push([t.x, t.z, (t.kind === 'oak' ? 5.5 : t.kind === 'poplar' ? 2 : 3.6) * t.size]);
  return planned;
}

export default {
  build(scene, ctx) {
    const bark = surface(ctx, 'wood', { moss: 0.3 }), leaf = new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.6 });
    Object.assign(leaf.defines, { HUB_NOFLIP: '', HUB_TRANS: '0.55' });
    ctx.patch(leaf, 'leaf', (s) => {
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float extra;\n#include <hub_wind>')
        .replace('#include <begin_vertex>', `#include <begin_vertex>
          { vec3 w=(modelMatrix*vec4(transformed,1.)).xyz; float amt=clamp(transformed.y*.045,0.,.45); vec2 sw=hubSway(w,extra*7.1)*amt;
            float fl=sin(uHubTime*9.+position.x*9.+position.z*7.+position.y*5.)*.018*(.4+hubGust(w.xz)); transformed+=transpose(mat3(modelMatrix))*vec3(sw.x,fl,sw.y); }`);
    });
    const shapes = {}, list = plant(ctx).map((t) => {
      const id = t.kind + t.seed; shapes[id] ??= [0, 1, 2].map((l) => tree(t.kind, 'tree-' + id, l));
      const g = new THREE.Group(), y = heightAt(t.x, t.z); g.position.set(t.x, y, t.z); g.rotation.y = t.turn; g.scale.setScalar(t.size); g.userData.tree = t.kind;
      const wood = new THREE.Mesh(shapes[id][0].wood, bark), leaves = new THREE.Mesh(shapes[id][0].leaf, leaf); wood.castShadow = leaves.castShadow = true; g.add(wood, leaves); scene.add(g);
      return { g, wood, leaves, shape: shapes[id], small: t.kind === 'bush' || t.kind === 'apple', at: g.position };
    });
    ctx.log(`trees: ${list.length}`);
    return { list };
  },
  update(f, ctx) {
    const p = ctx.camera(f).p, tall = Math.tan(ctx.camera(f).fov * Math.PI / 360) / 0.4, j = 0.8 + 0.4 * ((ctx.sample * 0.618 + 0.37) % 1);
    for (const t of ctx.parts.trees.list) {
      const d = t.at.distanceTo(p) * tall * j * (t.small ? 1.7 : 1), l = d < 60 ? 0 : d < 190 ? 1 : 2;
      t.wood.geometry = t.shape[l].wood; t.leaves.geometry = t.shape[l].leaf;
    }
  },
};
