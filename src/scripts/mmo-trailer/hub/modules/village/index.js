// The village: a dozen thatched houses round the crossroads and all that
// stands about them, the windmill on its knoll, kitchen gardens and fences.
import * as THREE from 'three';
import { FIELDS, PLACES, fromField, heightAt } from '../../core/ground.js';
import { Mesher, hex, surface, tint } from '../../core/mesh.js';
import { house } from './house.js';
import { barrel, basket, cart, gardens, hay, hen, hive, rails, sheep, signpost, stook, washing, wattle, well } from './props.js';

/** where each house stands and the point its door looks at */
export const HOUSES = [
  { at: [-17, -15.5], to: [-5, 0], w: 8.4, d: 5.6, door: 0.6, wing: 4.2 },
  { at: [16, -15.5], to: [4, -2], w: 7.6, d: 5.4, door: -0.8 },
  { at: [20, 14], to: [6, 2], w: 8.8, d: 5.8, door: 0.4, wing: 4.6, wingAt: 1.6 },
  { at: [-37, 11], to: [-16, 13], w: 7.8, d: 5.4, door: -0.5, lean: 1 },
  { at: [-9, 37], to: [-13, 22], w: 8.0, d: 5.4, door: 0.7 },
  { at: [-52, 41], to: [-38, 44], w: 7.2, d: 5.2, door: 0, lean: -1 },
  { at: [33, -13.5], to: [33, 0], w: 8.2, d: 5.4, door: -0.6 },
  { at: [37, 13.5], to: [36, 0], w: 7.4, d: 5.2, door: 0.6, lean: 1 },
  { at: [-36, -14], to: [-36, 0], w: 8.0, d: 5.4, door: 0.5 },
  { at: [17, -34], to: [0, -34], w: 7.4, d: 5.2, door: 0.2 },
  { at: [-17, -36], to: [0, -34], w: 7.8, d: 5.4, door: -0.6, wing: 4 },
  { at: [17, 42], to: [2, 40], w: 7.8, d: 5.4, door: 0.5, lean: 1 },
  { at: [-57, -13], to: [-57, 2], w: 7.2, d: 5.2, door: 0.3 },
];

function windmill(m, r, sails) {
  const [x, z] = PLACES.windmill, y = heightAt(x, z) - 0.3, facing = Math.atan2(104, 108); // the sails look at the village
  const stone = hex(0xc9b999);
  m.turn(x, y, z, facing, () => {
    const n = 22, rows = 26; for (let j = 0; j < rows; j++) for (let i = 0; i < n; i++) { const t = j / rows, R = 3.4 - 1.25 * t + 0.25 * Math.max(0, 0.15 - t) * 6, a0 = (i + (j % 2) * 0.5) / n * 6.283, a = a0 + r.range(-0.02, 0.02); m.stone.tilt([0, -a, 0], () => m.stone.box(R, j * 0.34 + 0.17, 0, 0.16, 0.165, R * 3.1416 / n * 0.97, tint(stone, r.range(0.75, 1.12)), { bevel: 0.035, wobble: 0.05, seed: i * 3 + j })); }
    m.wall.tube([[0, 0, 0, 3.35], [0, 8.9, 0, 2.1]], 24, tint(stone, 0.6));
    // straw cap
    m.straw.tube([[0, 8.6, 0, 2.75], [0, 8.9, 0, 2.8], [0, 9.7, 0, 2.35], [0, 10.6, 0, 1.45], [0, 11.3, 0, 0.5], [0, 11.5, 0, 0.1]], 26, hex(0x8a6e44));
    for (let i = 0; i < 9000; i++) { const t = r() ** 0.7, a = r() * 6.283, at = (q) => { const k = 1 - q, rr = 2.82 * Math.sqrt(1 - k * k * 0.998), yy = 8.75 + 2.8 * k; return [Math.cos(a) * rr, yy, Math.sin(a) * rr]; }, p = at(t), q = at(Math.min(1, t + 0.09)), nn = [Math.cos(a), 0.7, Math.sin(a)], c = tint(hex(0xb08f56), r.range(0.65, 1.3)), w = 0.016; const sx = -Math.sin(a) * w, sz = Math.cos(a) * w; m.straws.quad(m.straws.v(p[0] - sx, p[1] + 0.05, p[2] - sz, tint(c, 0.8), nn), m.straws.v(q[0] - sx, q[1] + 0.05, q[2] - sz, c, nn), m.straws.v(q[0] + sx, q[1] + 0.05, q[2] + sz, c, nn), m.straws.v(p[0] + sx, p[1] + 0.05, p[2] + sz, tint(c, 0.8), nn)); }
    m.wood.box(0, 1.05, 3.42, 0.62, 1.1, 0.12, hex(0x7d3b2c), { bevel: 0.02 }); for (const yy of [4.2, 7]) { const R = 3.4 - 1.25 * yy / 8.8; m.wood.box(0, yy, R + 0.08, 0.42, 0.5, 0.12, hex(0x5b4330)); m.glass.box(0, yy, R + 0.16, 0.32, 0.4, 0.07, hex(0x1b2226)); }
    m.wood.tube([[0, 9.35, 1.2, 0.22], [0, 9.6, 3.6, 0.16]], 10, hex(0x5b4330));
  });
  // sails: lattice and canvas, turned in update
  const s = new Mesher(), canvas = hex(0xe9dfc8), oak = hex(0x6b5440);
  for (let k = 0; k < 4; k++) s.tilt([0, 0, k * Math.PI / 2 + 0.3], () => {
    s.beam([0, 0, 0], [0, 7.4, 0], 0.17, 0.15, oak); for (let i = 0; i <= 12; i++) s.beam([-0.15, 1.5 + i * 0.48, 0.02], [1.3, 1.5 + i * 0.48, 0.16], 0.045, 0.04, oak); for (const x of [0.62, 1.28]) s.beam([x, 1.45, x * 0.12], [x, 7.35, x * 0.12], 0.045, 0.04, oak);
    for (let i = 0; i < 12; i++) { const y0 = 1.55 + i * 0.48, b = 0.05 * Math.sin(i * 0.5); for (const f of [1, -1]) { const q = [[0.08, y0, 0.07 + b], [1.22, y0, 0.2 + b], [1.22, y0 + 0.48, 0.2 + b], [0.08, y0 + 0.48, 0.07 + b]]; s.face(f > 0 ? q : q.slice().reverse(), tint(canvas, 0.95 + 0.07 * Math.sin(i * 2.1))); } }
  });
  s.stone(0, 0, 0.1, 0.3, 0.3, 0.22, oak, { detail: 2, sharp: 0.2 });
  const fwd = new THREE.Vector3(Math.sin(facing), 0, Math.cos(facing));
  sails.geometry = s.geometry(); sails.position.set(x, y + 9.6, z).addScaledVector(fwd, 3.65); sails.rotation.set(0, facing, 0);
}

export default {
  build(scene, ctx) {
    const r = ctx.rng('village');
    const mats = {
      wall: surface(ctx, 'plaster', { rough: 0.95 }), stone: surface(ctx, 'stone', { rough: 0.9, moss: 0.22 }), wood: surface(ctx, 'wood', { rough: 0.82 }),
      straw: surface(ctx, 'straw', { rough: 1 }), straws: surface(ctx, 'plain', { rough: 0.75, side: THREE.DoubleSide, defines: { HUB_NOFLIP: '', HUB_TRANS: '0.12' } }),
      glass: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.12, metalness: 0.1 }),
      cloth: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, side: THREE.DoubleSide }),
      leafy: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6, side: THREE.DoubleSide }),
    };
    Object.assign(mats.cloth.defines, { HUB_TRANS: '0.45' }); Object.assign(mats.leafy.defines, { HUB_NOFLIP: '', HUB_TRANS: '0.4' });
    const sway = (amount) => (s) => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float extra;\n#include <hub_wind>').replace('#include <begin_vertex>', `#include <begin_vertex>\n{ vec2 w=hubSway(position,position.x*.7)*${amount}*extra*extra; transformed.xz+=w; transformed.y+=dot(w,w)*.35; }`); };
    ctx.patch(mats.cloth, 'cloth', sway('.62')); ctx.patch(mats.leafy, 'leafy', sway('.3'));
    // one set of meshers for a plot of the village; each plot becomes its own mesh, so one out of sight is free
    const plot = (name, fn) => {
      const m = {}; for (const k of Object.keys(mats)) m[k] = new Mesher();
      m.turn = (x, y, z, ry, f) => { const q = new THREE.Matrix4().makeRotationY(ry).setPosition(x, y, z); for (const k of Object.keys(mats)) m[k].push(q); f(); for (const k of Object.keys(mats)) m[k].pop(); };
      fn(m);
      for (const k of Object.keys(mats)) if (m[k].i.length) { const mesh = new THREE.Mesh(m[k].geometry({ normals: k === 'straw' ? 'smooth' : 'keep' }), mats[k]); mesh.castShadow = true; mesh.name = name; scene.add(mesh); }
    };
    const chimneys = [];
    HOUSES.forEach((o, i) => plot('house', (m) => {
      const [x, z] = o.at, ry = Math.atan2(o.to[0] - x, o.to[1] - z), y = heightAt(x, z), hr = ctx.rng('house' + i);
      m.turn(x, y, z, ry, () => {
        const c = house(m, hr, o); chimneys.push(new THREE.Vector3(...c).applyAxisAngle(new THREE.Vector3(0, 1, 0), ry).add(new THREE.Vector3(x, y, z)));
        // by the door: what people left there
        const dx = (o.door ?? 0) + (hr() < 0.5 ? 1.5 : -1.6), dz = o.d / 2 + 0.55;
        if (hr() < 0.75) barrel(m, hr, dx, dz, hr.range(0.8, 1)); if (hr() < 0.8) basket(m, hr, dx + 0.75, 0, dz + 0.1, 1, [0xb5281a, 0xd9a03a, 0x7a9a3a]); if (hr() < 0.6) basket(m, hr, dx + 1.2, 0, dz - 0.1, 0.8, [0xc9b27a, 0xb08a5a]);
        const bx = -(o.door ?? 0) * 0.6 + (dx > 0 ? -2.2 : 2.2); for (const s of [-0.6, 0.6]) m.wood.box(bx + s, 0.2, dz, 0.06, 0.22, 0.16, tint(hex(0x85705a), 0.8)); m.wood.box(bx, 0.45, dz, 0.85, 0.035, 0.2, hex(0x85705a), { wobble: 0.01 });
      });
    }));
    const stand = (name, x, z, ry, fn) => plot(name, (m) => m.turn(x, heightAt(x, z), z, ry, () => fn(m)));
    stand('well', 9.6, 8.4, 0.5, (m) => well(m, r)); stand('signpost', -6.4, -6.2, 0, (m) => signpost(m, r));
    stand('cart', -27, 33, 2.3, (m) => cart(m, r)); stand('cart', 13, -7.4, -0.25, (m) => cart(m, r));
    for (const [x, z] of [[-45, 30], [-46.2, 31.2], [-47.6, 31.8], [52, -78], [53.4, -78.6]]) stand('hive', x, z, 2.2, (m) => hive(m, r));
    stand('hay', -51, 55, 0.3, (m) => hay(m, r, 0, 0, 0, 2.1, 2.6, 2.1, 4200)); stand('hay', 48, -34, 0.3, (m) => hay(m, r, 0, 0, 0, 2.3, 2.9, 2.3, 4200)); stand('hay', -66, -24, 0.3, (m) => hay(m, r, 0, 0, 0, 2.1, 2.5, 2.1, 4200));
    const hf = FIELDS.find((f) => f.kind === 'hay'); plot('stooks', (m) => { for (let u = -24; u <= 24; u += 8) for (let v = -18; v <= 18; v += 7) { const [x, z] = fromField(hf, u + r.range(-1, 1), v + r.range(-1, 1)); m.turn(x, heightAt(x, z), z, r() * 6, () => stook(m, r)); } });
    plot('washing', (m) => { washing(m, r, [-27.5, 44], [-20.5, 46.5]); washing(m, r, [-45, 4.5], [-49, 11]); washing(m, r, [26, 33], [33, 35]); washing(m, r, [-25.5, -22], [-28.5, -29]); washing(m, r, [26, -22], [26, -28]); });
    const near = FIELDS[1], A = (u, v) => fromField(near, u, v);
    plot('fences', (m) => {
      wattle(m, r, [A(-16.2, 17.5), A(-16.2, -18.2)]); wattle(m, r, [A(-16.2, -18.2), A(16, -18.2)]);
      wattle(m, r, [[-30, 5], [-30.5, 12], [-33, 19]]); wattle(m, r, [[-15, 43], [-3, 43.5], [-1.5, 36]]); wattle(m, r, [[13, 22], [24, 24], [29, 17]]); wattle(m, r, [[10, -22], [10, -28]]); wattle(m, r, [[-44, 35], [-46, 47]]);
      const corner = (f, s) => [[-1, -1], [1, -1], [1, 1], [-1, 1], [-1, -1]].map(([u, v]) => fromField(f, u * (f.half[0] + s), v * (f.half[1] + s)));
      rails(m, r, [[-112, 100], [-104, 88], [-112, 72]]); rails(m, r, corner(FIELDS[4], 1)); rails(m, r, corner(FIELDS[7], 1.2).slice(1, 4)); rails(m, r, [[44, -6.5], [100, -13]]); rails(m, r, [[-62, 5], [-104, 12]]); rails(m, r, [[9, 62], [10, 100]]);
      rails(m, r, [[58, 20], [120, 18], [126, 46], [88, 52]]); rails(m, r, [[-24, -62], [-25, -110], [-48, -112]]);
    });
    plot('gardens', (m) => gardens(m, ctx.rng('gardens')));
    // animals, shaped once and set about; they shift their weight and peck
    const flock = [], plain = surface(ctx, 'plain', { rough: 0.9 }), hens = [0xb8763a, 0xeae0cc, 0x5a3a2a, 0xc98a4a].map((c, i) => hen(ctx.rng('hen' + i), hex(c))), ewes = [sheep(ctx.rng('ewe'), true), sheep(ctx.rng('ewe2'), true), sheep(ctx.rng('ram'), false)];
    const beast = (g, x, z, s, kind) => { const o = new THREE.Mesh(g, plain); o.scale.setScalar(s); o.position.set(x, heightAt(x, z), z); o.rotation.y = r() * 6.28; o.castShadow = true; o.name = kind; scene.add(o); flock.push({ o, kind, phase: r() * 100, y: o.position.y, turn: o.rotation.y }); };
    for (const [cx, cz, n] of [[-31, 29, 6], [10.5, -6, 4], [-23, -8, 4], [24, 6, 5], [-9, 29.5, 4]]) for (let i = 0; i < n; i++) beast(r.pick(hens), cx + r.range(-2.2, 2.2), cz + r.range(-2.2, 2.2), r.range(0.9, 1.15), 'hen');
    for (const [cx, cz, n, w] of [[104, 34, 22, 15], [-118, 84, 9, 8], [-42, -84, 13, 13]]) for (let i = 0; i < n; i++) beast(r.pick(ewes), cx + r.range(-w, w), cz + r.range(-w, w) * 0.8, r.range(0.85, 1.1), 'sheep');
    const sails = new THREE.Mesh(new THREE.BufferGeometry(), mats.wood); sails.castShadow = true; sails.name = 'windmill';
    plot('windmill', (m) => windmill(m, r, sails)); scene.add(sails);
    return { chimneys, flock, sails };
  },
  update(f, ctx) {
    const { flock, sails } = ctx.parts.village, t = (ctx.start + f) / 30;
    sails.rotation.z = -t * 0.55; sails.rotation.order = 'YXZ';
    for (const b of flock) { const p = t + b.phase; if (b.kind === 'hen') { const peck = Math.max(0, Math.sin(p * 1.1)) ** 8; b.o.rotation.set(0, b.turn + Math.sin(p * 0.31) * 0.7, -peck * 0.75 * Math.abs(Math.sin(p * 7))); } else b.o.rotation.set(0, b.turn + Math.sin(p * 0.11) * 0.2, 0.015 * Math.sin(p * 0.9)); }
  },
};
