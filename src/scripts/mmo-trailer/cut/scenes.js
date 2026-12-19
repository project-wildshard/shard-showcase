// Grey-box scenes for the beats nothing has been filmed for yet: Earth, the fall, waking, the village, the
// elder, the gods, the grid, the crowd. Plain three.js shapes. Each scene is a function of its frame number
// alone (seeded, no clock), so any frame can be drawn by itself. page.html asks for them by name.
import * as T from '/three/three.module.js';

const W = 1920, H = 1080;
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const ease = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
export const lerp = (a, b, k) => a + (b - a) * k;
const V = (...a) => new T.Vector3(...a);
export function rng(a) { return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

/** the nine squares: [name, column, row (north is -1), land colour, colour of its light] */
export const ZONES = {
  pine: [0, -1, '#2f5a38', '#8fe08a'], crate: [-1, -1, '#7d828c', '#ff9a50'], dunes: [-1, 0, '#e0bd84', '#ffe2a0'], brass: [-1, 1, '#c2592f', '#ff7a4a'],
  sky: [0, 1, '#b9a8dc', '#ffc9ef'], drift: [1, 1, '#1f86c8', '#6fe3ff'], nalati: [1, 0, '#6fa04a', '#cfe6ff'], moss: [1, -1, '#8fd04a', '#fff08a'],
};
export const ORDER = Object.keys(ZONES);

let renderer;
export function start() {
  renderer = new T.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
  renderer.setSize(W, H, false);
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFShadowMap;
}

// --- small parts -------------------------------------------------------------------------------------
const canvasTex = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return t; };
const soft = canvasTex(128, 128, (g) => { const r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.35, 'rgba(255,255,255,.38)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128); });
const puff = canvasTex(512, 512, (g) => {
  const r = rng(5);
  for (let i = 0; i < 70; i++) { const a = r() * 6.28, d = Math.sqrt(r()) * 150, x = 256 + Math.cos(a) * d * 1.15, y = 256 + Math.sin(a) * d * 0.7, s = 46 + r() * 60, k = g.createRadialGradient(x, y, 0, x, y, s); k.addColorStop(0, 'rgba(255,255,255,.28)'); k.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = k; g.fillRect(0, 0, 512, 512); }
});
const glow = (color, size, opacity = 1) => { const s = new T.Sprite(new T.SpriteMaterial({ map: soft, color, transparent: true, opacity, blending: T.AdditiveBlending, depthWrite: false, fog: false })); s.scale.setScalar(size); return s; };
const cloud = (x, y, z, w, color = '#ffffff', opacity = 0.9) => { const s = new T.Sprite(new T.SpriteMaterial({ map: puff, color, transparent: true, opacity, depthWrite: false, fog: false })); s.position.set(x, y, z); s.scale.set(w, w * 0.62, 1); return s; };
const lam = (color, o = {}) => new T.MeshLambertMaterial({ color, flatShading: true, ...o });
const mesh = (geo, mat, x = 0, y = 0, z = 0, shade = true) => { const m = new T.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = shade; return m; };
const box = (w, h, d, mat, x, y, z) => mesh(new T.BoxGeometry(w, h, d), mat, x, y, z);
const cyl = (a, b, h, n, mat, x, y, z) => mesh(new T.CylinderGeometry(a, b, h, n), mat, x, y, z);

/** a scene with a sky (colours from the top down), a sun and a fog that matches the horizon */
function stage(sky, { fog, sun = [60, 90, 40], sunColor = '#fff2d8', sunPower = 2.6, hemi = 1.5, ground = '#667755', shadow = 60 } = {}) {
  const s = new T.Scene();
  const dome = new T.Mesh(new T.SphereGeometry(1800, 32, 24), new T.MeshBasicMaterial({ side: T.BackSide, fog: false, depthWrite: false, map: canvasTex(4, 512, (g, w, h) => { const l = g.createLinearGradient(0, 0, 0, h); sky.forEach(([at, c]) => l.addColorStop(at, c)); g.fillStyle = l; g.fillRect(0, 0, w, h); }) }));
  dome.renderOrder = -10; s.add(dome); s.userData.dome = dome;
  if (fog) s.fog = new T.Fog(...fog);
  s.add(new T.HemisphereLight(sky[0][1], ground, hemi));
  const d = new T.DirectionalLight(sunColor, sunPower); d.position.set(...sun); s.add(d, d.target);
  if (shadow) { d.castShadow = true; d.shadow.mapSize.set(2048, 2048); const c = d.shadow.camera; c.left = c.bottom = -shadow; c.right = c.top = shadow; c.far = 400; d.shadow.bias = -0.0008; d.shadow.normalBias = 0.05; }
  s.userData.sun = d;
  return s;
}
const lightMat = (() => {
  const make = (a) => new T.ShaderMaterial({
    uniforms: { a: { value: a }, warm: { value: 1 } }, transparent: true, depthWrite: true,
    vertexShader: 'varying vec3 n; varying vec3 v; varying float y; void main(){ vec4 p = modelViewMatrix * vec4(position,1.); n = normalize(normalMatrix * normal); v = normalize(-p.xyz); y = position.y; gl_Position = projectionMatrix * p; }',
    fragmentShader: 'uniform float a; uniform float warm; varying vec3 n; varying vec3 v; varying float y; void main(){ float r = pow(1. - clamp(dot(n, v), 0., 1.), 1.4); vec3 core = mix(vec3(.62,.86,1.), vec3(1.,.86,.6), warm); vec3 c = mix(core, vec3(.45,.95,1.), r); gl_FragColor = vec4(c * (1.0 + .35 * r), a * mix(.78, 1., r)); }',
  });
  return make;
})();
/** a person made of capsules, feet at the origin, facing +z. `pose` moves the joints. */
function person({ mat = lightMat(1), spirit = true, scale = 1 } = {}) {
  const g = new T.Group(), P = {};
  const limb = (r, l) => { const j = new T.Group(); j.add(mesh(new T.CapsuleGeometry(r, l, 4, 10), mat, 0, -l / 2, 0, !spirit)); return j; };
  P.body = new T.Group(); P.body.position.y = 0.92; g.add(P.body);
  P.body.add(mesh(new T.CapsuleGeometry(0.15, 0.36, 4, 12), mat, 0, 0.28, 0, !spirit));
  P.head = new T.Group(); P.head.position.y = 0.72; P.body.add(P.head);
  P.head.add(mesh(new T.SphereGeometry(0.165, 20, 14), mat, 0, 0.1, 0, !spirit));
  const eye = new T.MeshBasicMaterial({ color: spirit ? '#17364a' : '#1b1512' });
  for (const x of [-0.06, 0.06]) { const e = new T.Mesh(new T.SphereGeometry(0.024, 8, 8), eye); e.scale.y = 1.6; e.position.set(x, 0.11, 0.15); P.head.add(e); }
  for (const [k, s] of [['L', -1], ['R', 1]]) {
    const arm = limb(0.055, 0.24), fore = limb(0.048, 0.24); arm.position.set(0.2 * s, 0.5, 0); fore.position.y = -0.28; arm.add(fore); P.body.add(arm); P[`arm${k}`] = arm; P[`fore${k}`] = fore;
    const leg = limb(0.08, 0.34), shin = limb(0.065, 0.34); leg.position.set(0.09 * s, 0.02, 0); shin.position.y = -0.42; leg.add(shin); P.body.add(leg); P[`leg${k}`] = leg; P[`shin${k}`] = shin;
  }
  if (spirit) { const h = glow('#ffcf8a', 0.9, 0.6); h.position.y = 0.36; P.body.add(h); const o = glow('#6fd8ff', 2.6, 0.28); o.position.y = 0.2; P.body.add(o); P.glows = [h, o]; }
  g.scale.setScalar(scale); g.userData = { P, mat };
  return g;
}
/** walking or running: `t` in strides, `k` how big (0.45 walk, 1 run) */
function stride(g, t, k) {
  const P = g.userData.P, a = t * Math.PI * 2, s = Math.sin(a);
  P.legL.rotation.x = -s * 0.95 * k; P.legR.rotation.x = s * 0.95 * k;
  P.shinL.rotation.x = k * (0.25 + 0.95 * clamp(Math.sin(a - 1.9) * 0.5 + 0.5)); P.shinR.rotation.x = k * (0.25 + 0.95 * clamp(-Math.sin(a - 1.9) * 0.5 + 0.5));
  P.armL.rotation.x = s * 0.9 * k; P.armR.rotation.x = -s * 0.9 * k; P.foreL.rotation.x = P.foreR.rotation.x = -1.3 * k;
  P.body.rotation.x = 0.2 * k; P.body.position.y = 0.9 + Math.abs(Math.cos(a)) * 0.06 * k;
}
const robe = (color, hood = true) => {
  const g = person({ mat: lam('#b98662'), spirit: false }), P = g.userData.P, m = lam(color);
  P.legL.visible = P.legR.visible = false;
  P.body.add(cyl(0.17, 0.4, 1.3, 10, m, 0, -0.2, 0)); P.body.add(mesh(new T.SphereGeometry(0.21, 10, 8), m, 0, 0.42, 0));
  for (const a of ['armL', 'armR']) P[a].children[0].material = m;
  if (hood) { const h = mesh(new T.SphereGeometry(0.2, 12, 10, 0, 6.3, 0, 1.7), m, 0, 0.12, -0.03); P.head.add(h); }
  return g;
};
function house(x, z, r, s = 1) {
  const g = new T.Group(); g.position.set(x, 0, z); g.rotation.y = r; g.scale.setScalar(s);
  g.add(box(5, 3, 4, lam('#d9c7a2'), 0, 1.5, 0), box(1, 1.9, 0.1, lam('#6d4a2c'), 0.6, 0.95, 2.03), box(0.8, 0.8, 0.1, new T.MeshBasicMaterial({ color: '#ffd890' }), -1.4, 1.7, 2.03));
  const roof = mesh(new T.ConeGeometry(4.3, 2.6, 4), lam('#a7894b'), 0, 4.25, 0); roof.rotation.y = Math.PI / 4; roof.scale.z = 0.85; g.add(roof);
  return g;
}
/** a field of blades; `fn(i)` gives [x, z, height] or null */
function blades(n, colors, fn, wide = 0.05) {
  const geo = new T.ConeGeometry(wide, 1, 3), y = geo.attributes.position, shade = new Float32Array(y.count * 3); // dark at the root, bright at the tip
  for (let i = 0; i < y.count; i++) shade.fill(0.5 + 0.55 * (y.getY(i) + 0.5), i * 3, i * 3 + 3);
  geo.setAttribute('color', new T.BufferAttribute(shade, 3));
  const m = new T.InstancedMesh(geo, new T.MeshBasicMaterial({ vertexColors: true }), n), o = new T.Object3D(), r = rng(n), c = new T.Color();
  for (let i = 0; i < n; i++) { const p = fn(i, r); if (!p) { o.scale.setScalar(0); } else { o.position.set(p[0], p[2] / 2, p[1]); o.scale.set(1, p[2], 1); o.rotation.set((r() - 0.5) * 0.4, r() * 6, (r() - 0.5) * 0.4); } o.updateMatrix(); m.setMatrixAt(i, o.matrix); m.setColorAt(i, c.set(colors[(r() * colors.length) | 0])); }
  return m;
}
const column = (h, w, o = 0.5) => { const g = new T.Group(); for (const [k, a] of [[1, 0.25], [0.45, 0.5], [0.15, 1]]) { const m = new T.Mesh(new T.CylinderGeometry(w * k, w * k, h, 20, 1, true), new T.MeshBasicMaterial({ color: '#ffe9b8', transparent: true, opacity: o * a, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide, fog: false })); m.position.y = h / 2; g.add(m); } return g; };
const shoot = (scene, p, at, fov) => { const c = new T.PerspectiveCamera(fov, W / H, 0.05, 4000); c.position.copy(p); c.lookAt(at); scene.userData.dome?.position.copy(p); renderer.render(scene, c); return c; };
const DAY = [[0, '#3f86d8'], [0.3, '#7db8ee'], [0.5, '#dcefff'], [1, '#dcefff']], DAWN = [[0, '#4a6fb8'], [0.28, '#9db4e2'], [0.44, '#ffd9b8'], [0.5, '#ffe9cf'], [1, '#e8d9c0']];

// --- the village, shared by five scenes -----------------------------------------------------------------
function village(scene, { wheat = 5000, people = 6 } = {}) {
  const land = mesh(new T.CircleGeometry(260, 48), lam('#7fa85a')); land.rotation.x = -Math.PI / 2; scene.add(land);
  const road = lam('#cdb58a');
  for (const a of [0, Math.PI / 2]) { const r = mesh(new T.PlaneGeometry(4.5, 500), road, 0, 0.02, 0); r.rotation.set(-Math.PI / 2, 0, a); r.castShadow = false; scene.add(r); }
  const sq = mesh(new T.CircleGeometry(11, 24), road, 0, 0.03, 0); sq.rotation.x = -Math.PI / 2; scene.add(sq);
  const R = rng(9);
  for (const [x, z, r] of [[-11, -12, 0.6], [12, -12, -0.5], [-13, 11, 2.4], [13, 12, -2.5], [-20, -7, 1.3], [21, -8, -1.4], [-9, -24, 0.3], [10, -25, -0.3], [-21, 10, 1.8], [22, 9, -1.8], [-8, 26, 3], [9, 27, -3.1]]) scene.add(house(x, z, r, 0.95 + R() * 0.25));
  if (wheat) scene.add(blades(wheat, ['#e6c25e', '#d8ae48', '#f0d27c'], (i, r) => { const q = i % 4, x = (3.2 + r() * 22) * (q & 1 ? 1 : -1), z = (30 + r() * 30) * (q & 2 ? 1 : -1); return Math.abs(z) < 33 && Math.abs(x) < 17 ? null : [x, z, 0.8 + r() * 0.35]; }, 0.06));
  for (let i = 0; i < people; i++) { const p = robe(['#8c5a3c', '#4d6b7d', '#7a6a3a'][i % 3]); p.position.set((R() - 0.5) * 18, 0, (R() - 0.5) * 18 - 4); p.rotation.y = R() * 6; scene.add(p); }
  for (let i = 0; i < 26; i++) { const a = R() * 6.28, d = 60 + R() * 120, t = new T.Group(); t.add(cyl(0.3, 0.4, 3, 6, lam('#6b4c30'), 0, 1.5, 0), mesh(new T.IcosahedronGeometry(2.6, 0), lam('#5c8f43'), 0, 4.6, 0)); t.position.set(Math.cos(a) * d, 0, Math.sin(a) * d); t.scale.setScalar(0.9 + R() * 0.8); scene.add(t); }
  const c = column(400, 1.2, 0.3); scene.add(c); scene.userData.column = c;
}

// --- the land as nine blocks --------------------------------------------------------------------------
function tiles(scene) {
  const R = rng(21), out = {};
  const part = (g, m) => { g.add(m); return m; };
  const build = {
    village: (g) => { for (const [x, z] of [[-1.4, -1.5], [1.5, -1.3], [-1.6, 1.4], [1.4, 1.6]]) { const h = house(x, z, x * z, 0.2); part(g, h); } for (const a of [0, 1.5708]) { const r = mesh(new T.PlaneGeometry(0.5, 10), lam('#cdb58a'), 0, 0.02, 0); r.rotation.set(-1.5708, 0, a); g.add(r); } for (const [x, z] of [[-3.5, -3.4], [3.5, 3.4], [3.5, -3.4], [-3.5, 3.4]]) part(g, box(2.4, 0.12, 2.2, lam('#e0bb58'), x, 0.06, z)); },
    pine: (g) => { for (let i = 0; i < 90; i++) { const h = 0.8 + R() * 1.1; part(g, mesh(new T.ConeGeometry(0.3 + R() * 0.12, h, 6), lam(['#24492e', '#2f5f3a', '#1e3d2a'][i % 3]), (R() - 0.5) * 9.2, h / 2, (R() - 0.5) * 9.2)); } part(g, cyl(0.4, 0.6, 3.4, 8, lam('#5a4330'), 1, 1.7, -1)); part(g, mesh(new T.ConeGeometry(1.6, 2.2, 8), lam('#3c7a48'), 1, 4, -1)); },
    crate: (g) => { for (let i = 0; i < 34; i++) { const s = 0.5 + R() * 0.8; part(g, box(s * 1.4, s, s, lam(['#b5472f', '#4b6a86', '#c98b34', '#686f7a'][i % 4]), (R() - 0.5) * 8, s / 2 + (R() > 0.7 ? 0.7 : 0), (R() - 0.5) * 8)); } for (const x of [-3, 2.6]) { part(g, box(0.2, 3.6, 0.2, lam('#d8a23a'), x, 1.8, -3)); part(g, box(3, 0.2, 0.2, lam('#d8a23a'), x + 0.8, 3.6, -3)); } for (let i = 0; i < 6; i++) { const l = glow('#ffb060', 1.1, 0.8); l.position.set((R() - 0.5) * 8, 1.3, (R() - 0.5) * 8); g.add(l); } },
    dunes: (g) => { for (let i = 0; i < 9; i++) { const m = part(g, mesh(new T.SphereGeometry(1.3 + R(), 10, 6), lam(['#e8c98e', '#dcb67a'][i % 2]), (R() - 0.5) * 7, -0.2, (R() - 0.5) * 7)); m.scale.set(1.3, 0.5, 0.8); } part(g, mesh(new T.ConeGeometry(1.2, 2.8, 5), lam('#c79a68'), -2.6, 1.3, -2.2)); },
    brass: (g) => { for (const [x, z, r, h] of [[-2.6, -1, 1.1, 2.4], [1.6, 2, 1.4, 1.8], [2.6, -2.6, 0.8, 3], [-1.4, 3, 0.6, 1.4]]) part(g, cyl(r * 0.8, r, h, 7, lam('#b34a28'), x, h / 2, z)); const r = part(g, box(10, 0.06, 0.25, lam('#4a3226'), 0, 0.05, 0.6)); r.rotation.y = 0.3; for (let i = 0; i < 4; i++) part(g, box(0.7, 0.4, 0.35, lam(i ? '#8a3a24' : '#2d2a2c'), -1.4 + i * 0.8, 0.3, 0.6 + (1.4 - i * 0.8) * 0.3)).rotation.y = 0.3; },
    sky: (g) => { for (let i = 0; i < 13; i++) { const s = 0.5 + R() * 0.9, y = 0.9 + R() * 3.6, x = (R() - 0.5) * 8, z = (R() - 0.5) * 8; part(g, cyl(s, s * 0.9, 0.2, 7, lam('#9cc46a'), x, y, z)); const b = part(g, mesh(new T.ConeGeometry(s * 0.9, s * 1.2, 7), lam('#a8794f'), x, y - 0.1 - s * 0.6, z)); b.rotation.x = Math.PI; } for (let i = 0; i < 5; i++) g.add(cloud((R() - 0.5) * 8, 0.6, (R() - 0.5) * 8, 4, '#ffe6f6', 0.6)); },
    drift: (g) => { for (const [x, z, r] of [[-2.4, 1.8, 0.9], [2.8, 2.6, 0.7], [-1, -2.8, 0.8], [2.2, -1.2, 1.2]]) { part(g, cyl(r, r * 1.2, 0.2, 10, lam('#f0dca0'), x, 0.06, z)); part(g, mesh(new T.IcosahedronGeometry(r * 0.55, 0), lam('#4fae52'), x, 0.35, z)); } part(g, mesh(new T.ConeGeometry(0.9, 4.2, 8), lam('#54463f'), 2.2, 2.1, -1.2)); const l = glow('#ff8a3c', 1.6, 0.9); l.position.set(2.2, 4.2, -1.2); g.add(l); },
    nalati: (g) => { for (let i = 0; i < 6; i++) { const m = part(g, mesh(new T.SphereGeometry(1.6 + R(), 10, 6), lam('#7cae52'), (R() - 0.5) * 7, -0.5, (R() - 0.5) * 7)); m.scale.y = 0.5; } for (const [x, z] of [[3.6, -3.6], [2, -4], [4.1, -1.8]]) part(g, mesh(new T.ConeGeometry(1, 2.4, 5), lam('#dfe7f0'), x, 1.2, z)); for (const [x, z] of [[-1, 1], [-1.9, 1.8], [-0.4, 2.2]]) part(g, cyl(0.1, 0.35, 0.45, 8, lam('#f4ecd8'), x, 0.45, z)); for (let i = 0; i < 12; i++) part(g, box(0.28, 0.16, 0.1, lam('#7a4a2a'), -3 + R() * 2, 0.5, -2 + R() * 2)); },
    moss: (g) => { for (let i = 0; i < 16; i++) { const x = (R() - 0.5) * 8, z = (R() - 0.5) * 8; part(g, cyl(0.07, 0.1, 0.5, 5, lam('#7a5636'), x, 0.25, z)); part(g, mesh(new T.IcosahedronGeometry(0.45, 1), lam(['#a9e05a', '#86c944', '#d9ea62'][i % 3]), x, 0.75, z)); } part(g, cyl(0.28, 0.36, 2, 8, lam('#777283'), 1.8, 1, -1.8)); const f = glow('#ffc04a', 2, 1); f.position.set(1.8, 2.4, -1.8); g.add(f); },
  };
  for (const name of ['village', ...ORDER]) {
    const [cx, cz, land] = name === 'village' ? [0, 0, '#86b25e'] : ZONES[name];
    const g = new T.Group(); g.position.set(cx * 11.25, 0, cz * 11.25);
    const top = lam(land), rock = lam('#8f867b');
    g.add(box(10, 0.5, 10, top, 0, -0.25, 0));
    for (const [w, h, y] of [[9.8, 1.2, -1.1], [8.6, 1.2, -2.2], [6.6, 1.4, -3.4], [4, 1.4, -4.6]]) g.add(box(w, h, w * 0.98, rock, (R() - 0.5) * 0.4, y, (R() - 0.5) * 0.4));
    const props = new T.Group(); build[name](props); g.add(props);
    const edge = new T.Mesh(new T.PlaneGeometry(11.2, 11.2), new T.MeshBasicMaterial({ color: name === 'village' ? '#ffe9b8' : ZONES[name][3], transparent: true, opacity: 0, blending: T.AdditiveBlending, depthWrite: false })); edge.rotation.x = -Math.PI / 2; edge.position.y = -0.45; g.add(edge);
    const halo = glow(name === 'village' ? '#ffe9b8' : ZONES[name][3], 15, 0); halo.position.y = 1; g.add(halo);
    scene.add(g);
    out[name] = { g, top, land: new T.Color(land), props, edge, halo };
  }
  const c = column(160, 0.35, 0.9); scene.add(c); out.column = c;
  return out;
}
const STONE = new T.Color('#a39c92');
function ring(scene, n, r0, r1, y0, y1, w, color, o) { const R = rng(33), g = new T.Group(); for (let i = 0; i < n; i++) { const a = R() * 6.28, d = lerp(r0, r1, R()); g.add(cloud(Math.cos(a) * d, lerp(y0, y1, R()), Math.sin(a) * d, w * (0.7 + R() * 0.8), color, o)); } scene.add(g); return g; }

// --- the scenes -----------------------------------------------------------------------------------------
const make = {
  earth() {
    const s = stage([[0, '#05070f'], [0.4, '#0c1220'], [0.5, '#1c2436'], [1, '#0a0d16']], { fog: ['#101728', 6, 75], sunPower: 0.5, hemi: 2.6, ground: '#39405a', sunColor: '#9db4ff', shadow: 0 });
    const R = rng(3), up = new T.Group();
    const windows = (seed) => canvasTex(256, 512, (g) => { const r = rng(seed); g.fillStyle = '#0d1019'; g.fillRect(0, 0, 256, 512); for (let y = 10; y < 500; y += 26) for (let x = 10; x < 240; x += 22) { const l = r(); g.fillStyle = l > 0.62 ? ['#ffd58a', '#ffe7b8', '#a9c8ff', '#ffb86a'][(r() * 4) | 0] : '#151b29'; g.fillRect(x, y, 13, 16); } });
    const maps = [1, 2, 3, 4].map(windows);
    for (const side of [-1, 1]) for (let i = 0; i < 9; i++) {
      const h = 14 + R() * 22, d = 8 + R() * 4, b = new T.Mesh(new T.BoxGeometry(9, h, d), new T.MeshBasicMaterial({ map: maps[(R() * 4) | 0] })); b.position.set(side * (11.5 + R() * 1.5), h / 2, 6 - i * 10.5); up.add(b);
      const sign = new T.Mesh(new T.PlaneGeometry(1, 2.4 + R() * 2), new T.MeshBasicMaterial({ color: ['#ff4d6a', '#42d6ff', '#ffd04a', '#8aff9a'][(R() * 4) | 0] })); sign.position.set(side * 6.6, 4 + R() * 4, 2 - i * 10.5); up.add(sign); const gl = glow(sign.material.color, 7, 0.35); gl.position.copy(sign.position); up.add(gl);
    }
    const car = (x, z, c) => { const g = new T.Group(); g.add(box(1.8, 0.7, 4.2, new T.MeshLambertMaterial({ color: c }), 0, 0.65, 0), box(1.5, 0.6, 2, new T.MeshLambertMaterial({ color: '#0c0f16' }), 0, 1.25, -0.2)); for (const e of [-0.6, 0.6]) { const l = glow('#fff3d0', 2.2, 1); l.position.set(e, 0.7, 2.2); g.add(l); } g.position.set(x, 0, z); up.add(g); return g; };
    s.userData.cars = [car(-2, -16, '#7a1f24'), car(1.8, -24, '#2a3a5a'), car(-2, -33, '#555')];
    const light = glow('#ff3b30', 2.4, 1); light.position.set(4.8, 4.2, -11); up.add(light, box(0.12, 4.4, 0.12, lam('#222'), 4.8, 2.2, -11.2));
    s.userData.folk = [];
    for (let i = 0; i < 11; i++) {
      const g = new T.Group(), dark = new T.MeshLambertMaterial({ color: ['#3a4358', '#5a4048', '#42505a'][i % 3] });
      g.add(mesh(new T.CapsuleGeometry(0.24, 0.9, 4, 8), dark, 0, 0.95, 0), mesh(new T.SphereGeometry(0.14, 10, 8), lam('#6b5040'), 0, 1.68, 0));
      const um = mesh(new T.ConeGeometry(0.72, 0.34, 8, 1, true), new T.MeshLambertMaterial({ color: ['#2c3448', '#c8323a', '#33415c', '#e3bb44', '#2a3040'][i % 5], side: T.DoubleSide }), 0.1, 2.05, 0); g.add(um, box(0.03, 0.8, 0.03, dark, 0.1, 1.7, 0));
      g.userData = { x: (R() - 0.5) * 13, z: -4.5 - R() * 5.5, v: (R() > 0.5 ? 1 : -1) * (0.9 + R() * 0.5), ph: R() }; up.add(g); s.userData.folk.push(g);
    }
    s.add(up); const down = up.clone(); down.scale.y = -1; s.add(down); s.userData.up = up; s.userData.down = down;
    const road = new T.Mesh(new T.PlaneGeometry(80, 140), new T.MeshBasicMaterial({ color: '#0b0e16', transparent: true, opacity: 0.8, side: T.DoubleSide })); road.rotation.x = -Math.PI / 2; road.position.z = -40; s.add(road);
    for (let i = 0; i < 9; i++) { const z = new T.Mesh(new T.PlaneGeometry(0.75, 4.4), new T.MeshBasicMaterial({ color: '#8d94a3', transparent: true, opacity: 0.75 })); z.rotation.x = -Math.PI / 2; z.position.set(-6.4 + i * 1.6, 0.01, -7.4); s.add(z); }
    const n = 1500, pos = new Float32Array(n * 6), drops = Array.from({ length: n }, () => [(R() - 0.5) * 18, R() * 9, -R() * 20 + 4, 11 + R() * 4]);
    const rain = new T.LineSegments(new T.BufferGeometry().setAttribute('position', new T.BufferAttribute(pos, 3)), new T.LineBasicMaterial({ color: '#b8ccec', transparent: true, opacity: 0.34 })); rain.frustumCulled = false; s.add(rain); Object.assign(s.userData, { rain, drops, pos });
    return (f) => {
      const t = f / 30, z = 2.2 - t * 1.55, bob = Math.sin(t * 2 * Math.PI * 1.7) * 0.035;
      s.userData.folk.forEach((g, i) => { const u = g.userData, x = u.x + u.v * t, y = Math.abs(Math.sin((t * 1.8 + u.ph) * Math.PI)) * 0.05; for (const r of [up, down]) { const m = r.children[up.children.indexOf(g)]; m.position.set(x, y, u.z); } void i; });
      s.userData.cars.forEach((c, i) => { down.children[up.children.indexOf(c)].position.z = c.position.z = [-16, -24, -33][i] + t * [0.5, 1.2, 2.2][i]; });
      s.userData.drops.forEach(([x, y, zz, v], i) => { const yy = ((y - t * v) % 9 + 9) % 9; pos.set([x, yy, zz, x + 0.02, yy + 0.42, zz], i * 6); }); rain.geometry.attributes.position.needsUpdate = true;
      const tilt = ease((f - 44) / 30);
      return shoot(s, V(0.1, 1.66 + bob, z), V(0.1 + Math.sin(t) * 0.1, 1.66 + bob - 0.25 - tilt * 4.2, z - 6), 58);
    };
  },

  fall(tex) {
    const s = stage([[0, '#2c5fb8'], [0.35, '#6fa4ea'], [0.6, '#ffe2c0'], [1, '#fff4e2']], { shadow: 0, hemi: 3 });
    const R = rng(12), panes = [], clouds = [];
    for (let i = 0; i < 9; i++) {
      const g = new T.Group(), m = new T.Mesh(new T.PlaneGeometry(1.9, 1.9), new T.MeshBasicMaterial({ map: tex[i % tex.length], side: T.DoubleSide })), rim = [[0, 1], [0, -1], [1, 0], [-1, 0]].map(([x, y]) => { const e = new T.Mesh(new T.BoxGeometry(x ? 0.05 : 2, y ? 0.05 : 2, 0.05), new T.MeshBasicMaterial({ color: '#d4f8ff' })); e.position.set(x * 0.97, y * 0.97, 0); return e; }); g.add(m, ...rim);
      g.userData = { x: (i % 3) - 1, y: ((i / 3) | 0) - 1, a: V(R() - 0.5, R() - 0.5, R() - 0.5).normalize(), v: 1 + R() * 2.2 }; s.add(g); panes.push(g);
    }
    for (let i = 0; i < 70; i++) { const c = cloud(0, 0, 0, 14 + R() * 16, ['#ffffff', '#ffeedd', '#dfeaff'][i % 3], 0.85); c.userData = { x: (R() - 0.5) * 60, y: (R() - 0.5) * 34, z: R() * 160, r: R() * 6 }; c.material.rotation = c.userData.r; s.add(c); clouds.push(c); }
    return (f) => {
      const t = f / 30;
      for (const g of panes) { const u = g.userData, k = ease(f / 110), d = -5.5 - t * u.v * 1.8; g.position.set(u.x * (2.05 + k * 5.2) , u.y * (2.05 + k * 3), d); g.quaternion.setFromAxisAngle(u.a, t * 0.5 * u.v * ease(f / 30)); }
      for (const c of clouds) { const u = c.userData, z = ((u.z + t * 62) % 160) - 156; c.position.set(u.x, u.y, z); c.material.opacity = 0.85 * clamp((z + 156) / 40) * clamp((-z - 2) / 9); }
      const cam = shoot(s, V(0, 0, 0), V(Math.sin(t * 0.7) * 0.6, Math.cos(t * 0.5) * 0.5, -10), 62 + 10 * ease(f / 144));
      cam.rotateZ(0.12 * Math.sin(t * 0.8) + t * 0.03); renderer.render(s, cam); return cam;
    };
  },

  waking() {
    const s = stage(DAWN, { fog: ['#f6dcc0', 18, 130], sun: [-30, 24, -60], sunColor: '#ffd9a8', sunPower: 2.8, hemi: 1.7, shadow: 16 });
    const land = mesh(new T.CircleGeometry(200, 40), lam('#6f9a4e')); land.rotation.x = -Math.PI / 2; s.add(land);
    s.add(blades(16000, ['#7fb454', '#92c462', '#6a9f46', '#b3d27a'], (i, r) => { const a = r() * 6.28, d = 0.75 + Math.sqrt(r()) * 17; return [Math.cos(a) * d, Math.sin(a) * d, 0.35 + r() * 0.5]; }, 0.02));
    for (const [x, z] of [[-16, -60], [-7, -66], [6, -62], [15, -68], [24, -60]]) s.add(house(x, z, x, 1.3));
    const c = column(400, 1.1, 0.32); c.position.set(2, 0, -72); s.add(c);
    const p = person(), P = p.userData.P; p.position.set(0, 0, 0); s.add(p);
    const R = rng(8), motes = Array.from({ length: 260 }, (_, i) => { const g = glow(i % 3 ? '#8fe4ff' : '#ffd49a', 0.1 + R() * 0.12, 1), a = R() * 6.28, d = 2 + R() * 7; g.userData = { from: V(Math.cos(a) * d, 0.1 + R() * 2.6, Math.sin(a) * d), to: V((R() - 0.5) * 0.4, 0.15 + R() * 1.0, (R() - 0.5) * 0.35), at: R() * 46, w: R() * 6 }; s.add(g); return g; });
    return (f) => {
      const t = f / 30, body = ease((f - 34) / 34), hands = ease((f - 66) / 22) * (1 - ease((f - 112) / 24)), up = ease((f - 98) / 40);
      motes.forEach((g) => { const u = g.userData, k = ease((f - u.at) / 44), w = 1 - k; g.position.lerpVectors(u.from, u.to, k); g.position.x += Math.sin(t * 2 + u.w) * 0.5 * w * k; g.position.y += Math.sin(t * 3 + u.w) * 0.2 * w; g.material.opacity = k < 1 ? clamp(f / 12) : clamp(1 - (f - u.at - 44) / 40); });
      p.visible = body > 0; p.userData.mat.uniforms.a.value = body; P.glows[0].material.opacity = 0.6 * body; P.glows[1].material.opacity = 0.28 * body;
      const sit = 1 - up; P.body.position.y = 0.92 - 0.62 * sit; P.body.rotation.x = 0.25 * sit;
      for (const k of ['L', 'R']) { const sg = k === 'L' ? -1 : 1; P[`leg${k}`].rotation.set(-1.75 * sit, 0, 0.12 * sg * sit); P[`shin${k}`].rotation.x = 2.0 * sit; P[`arm${k}`].rotation.set(-0.25 * sit - 1.05 * hands, 0, 0.14 * sg); P[`fore${k}`].rotation.x = -0.5 * sit - 0.9 * hands; }
      P.head.rotation.x = 0.55 * Math.max(hands, sit * 0.6) * (1 - up) - 0.08 * up; P.head.rotation.y = 0;
      p.rotation.y = lerp(0.7, 0.1, up) + Math.sin(t) * 0.03;
      const k = ease(f / 180); return shoot(s, V(lerp(1.5, 0.5, k), lerp(0.34, 1.05, k), lerp(3.5, 3.05, k)), V(0.28 * (1 - k) + 0.1, lerp(0.62, 1.16, k), 0), 42);
    };
  },

  walkin() {
    const s = stage(DAY, { fog: ['#dcefff', 60, 330], shadow: 46 }); village(s, { wheat: 15000, people: 7 });
    const p = person(); s.add(p); const others = [[-1.6, 22, 0.3], [2, 12, 0.7], [-3, 6, 0.1], [4.5, 3, 0.5]].map(([x, z, o]) => { const q = person({ scale: 0.97 }); s.add(q); q.userData.o = [x, z, o]; return q; });
    for (let i = 0; i < 9; i++) s.add(cloud(-180 + i * 45, 70 + (i * 37) % 40, -260, 90, '#fff', 0.9));
    return (f) => {
      const t = f / 30, z = 46 - t * 3.6; p.position.set(0.5, 0, z); p.rotation.y = Math.PI; stride(p, t * 1.0, 0.5);
      others.forEach((q) => { const [x, zz, o] = q.userData.o; q.position.set(x, 0, zz - t * 1.1); q.rotation.y = Math.PI; stride(q, t * 0.85 + o, 0.42); });
      const k = ease(f / 108); return shoot(s, V(lerp(-2.6, -1.5, k), lerp(1.3, 2.1, k), z + 4.6), V(0.7, 1.7, z - 10), 46);
    };
  },

  elder() {
    const s = stage(DAY, { fog: ['#dcefff', 40, 260], shadow: 22, sun: [30, 50, 34] }); village(s, { wheat: 0, people: 0 });
    for (const [x, z, c] of [[-5.5, -7, '#8c5a3c'], [-4.4, -7.6, '#4d6b7d'], [5.8, -8.5, '#7a6a3a']]) { const q = robe(c); q.position.set(x, 0, z); q.rotation.y = x > 0 ? -0.4 : 0.7; s.add(q); }
    s.userData.column.visible = false;
    s.add(cyl(1.25, 1.05, 0.22, 20, lam('#a9a196'), 0, 0.86, 2.2), cyl(0.5, 0.75, 0.8, 10, lam('#8d857a'), 0, 0.4, 2.2));
    const stones = ['village', ...ORDER].map((n) => { const [x, z, c, l] = n === 'village' ? [0, 0, '#86b25e', '#ffe9b8'] : ZONES[n]; const m = box(0.3, 0.13, 0.3, lam('#b7b0a5'), x * 0.36, 1.035, 2.2 + z * 0.36), g = glow(l, 0.62, 0); g.position.set(x * 0.36, 1.16, 2.2 + z * 0.36); s.add(m, g); return { m, g, c: new T.Color(c) }; });
    const e = robe('#5b4a7c', true), P = e.userData.P; e.position.set(0.12, 0, 0.55); e.scale.setScalar(1.06);
    P.head.add(mesh(new T.ConeGeometry(0.12, 0.42, 8), lam('#f1ece2'), 0, -0.1, 0.11)); P.head.children.at(-1).rotation.x = Math.PI - 0.12;
    P.head.add(box(0.2, 0.025, 0.03, lam('#f1ece2'), 0, 0.175, 0.15));
    const staff = cyl(0.028, 0.035, 2, 6, lam('#7a5636'), 0.46, 1, 0.75); s.add(staff); const knob = glow('#ffd890', 0.5, 0.9); knob.position.set(0.46, 2.03, 0.75); s.add(knob);
    s.add(e); const you = person(); you.position.set(-1.35, 0, 4.1); you.rotation.y = Math.PI - 0.5; s.add(you);
    return (f) => {
      const t = f / 30; stones.forEach(({ m, g, c }, i) => { const k = ease((f - 30 - i * 8) / 12); m.material.color.copy(STONE).lerp(c, k); g.material.opacity = 0.75 * k; });
      P.armL.rotation.set(-0.95 + 0.14 * Math.sin(t * 1.4), 0, -0.1 + 0.35 * Math.sin(t * 0.9)); P.foreL.rotation.x = -0.35; P.armR.rotation.set(-0.5, 0, 0.35); P.foreR.rotation.x = -0.95;
      P.head.rotation.set(0.12 + 0.06 * Math.sin(t * 1.9), -0.18 + 0.12 * Math.sin(t * 0.8), 0.03 * Math.sin(t * 1.1)); P.body.rotation.x = 0.06;
      you.userData.P.head.rotation.x = 0.15; const k = ease(f / 126); return shoot(s, V(lerp(0.75, 0.35, k), lerp(1.95, 1.8, k), lerp(5.6, 4.6, k)), V(0.0, lerp(1.28, 1.34, k), 1.2), 38);
    };
  },

  gods() { return giants(false); },
  eyes() { return giants(true); },

  grid() {
    const s = stage([[0, '#31558f'], [0.35, '#86a9dc'], [0.5, '#ffe0c0'], [0.62, '#f2d9cf'], [1, '#c9cfe6']], { sun: [40, 60, -20], sunPower: 2.9, hemi: 1.5, shadow: 34 }), all = tiles(s);
    const table = cyl(26, 23, 3, 40, lam('#9a9287'), 0, -2.3, 0); s.add(table); table.material.transparent = true;
    const sea = ring(s, 60, 22, 90, -16, -7, 46, '#dfe6f5', 0.9), sea2 = ring(s, 26, 100, 300, -20, 0, 110, '#eecfc2', 0.8);
    return (f) => {
      const land = ease((f - 26) / 60), wide = ease((f - 30) / 170), late = clamp((f - 200) / 140);
      for (const n of ['village', ...ORDER]) { const o = all[n], i = ORDER.indexOf(n), k = ease((f - 24 - (i + 1) * 5) / 34); o.top.color.copy(STONE).lerp(o.land, k); o.props.scale.set(1, Math.max(0.001, k), 1); o.props.visible = k > 0.01; const b = ease((f - 192 - i * 9) / 14); o.edge.material.opacity = i < 0 ? 0.35 * ease((f - 150) / 20) : 0.85 * b; o.halo.material.opacity = i < 0 ? 0 : 0.32 * b * (1 - 0.5 * ease((f - 206 - i * 9) / 30)); }
      all.column.visible = f > 60; all.column.scale.setScalar(1); all.column.children.forEach((m, i) => { m.material.opacity = [0.22, 0.45, 0.9][i] * ease((f - 60) / 40); });
      table.material.opacity = 1 - land; table.visible = land < 0.99; sea.visible = sea2.visible = land > 0.02; for (const g of [sea, sea2]) for (const c of g.children) c.material.opacity = 0.6 * land;
      const a = lerp(0.1, -0.86, wide) - late * 0.2, d = lerp(12, 39, wide) + late * 2, y = lerp(60, 24, wide) - late * 1.5;
      return shoot(s, V(Math.sin(-a) * d * (0.15 + 0.85 * wide) , y, -Math.cos(a) * d * (0.15 + 0.85 * wide) + 0.1), V(0, lerp(0, -1.2, wide), 0), lerp(34, 43, wide));
    };
  },

  road() {
    const s = stage(DAY, { fog: ['#dcefff', 60, 300], shadow: 30, sun: [30, 60, 50] });
    const land = mesh(new T.PlaneGeometry(600, 400), lam('#7fa85a')); land.rotation.x = -Math.PI / 2; s.add(land);
    const road = mesh(new T.PlaneGeometry(600, 4.4), lam('#cdb58a'), 0, 0.02, 0); road.rotation.x = -Math.PI / 2; s.add(road);
    const R = rng(4); for (let i = 0; i < 13; i++) s.add(house(-34 + i * 9 + R() * 3, -13 - R() * 16, (R() - 0.5) * 0.8, 1 + R() * 0.4));
    s.add(blades(14000, ['#e6c25e', '#d8ae48', '#f0d27c'], (i, r) => [-30 + r() * 130, -4.5 - r() * 6, 0.8 + r() * 0.35], 0.05), blades(9000, ['#7fb454', '#92c462', '#6a9f46'], (i, r) => [-20 + r() * 110, 2.6 + r() * 3.2, 0.2 + r() * 0.28], 0.03));
    for (let i = 0; i < 16; i++) { const t = new T.Group(); t.add(cyl(0.3, 0.4, 3, 6, lam('#6b4c30'), 0, 1.5, 0), mesh(new T.IcosahedronGeometry(2.6, 0), lam('#5c8f43'), 0, 4.6, 0)); t.position.set(-40 + i * 11 + R() * 6, 0, -36 - R() * 40); t.scale.setScalar(1 + R()); s.add(t); }
    for (let i = 0; i < 8; i++) s.add(cloud(-150 + i * 46, 60 + (i * 31) % 30, -230, 85, '#fff', 0.9));
    const c = column(400, 1.2, 0.32); c.position.set(26, 0, -60); s.add(c); const p = person(); s.add(p);
    return (f) => { const t = f / 30, x = t * 7.6; p.position.set(x, 0, 0); p.rotation.y = Math.PI / 2; stride(p, t * 1.55, 1); return shoot(s, V(x + 0.25, 1.35, 5.6), V(x + 0.25, 1.28, 0), 36); };
  },

  scatter() {
    const s = stage(DAWN, { fog: ['#f3dcc4', 70, 380], sun: [-40, 34, -50], sunColor: '#ffd2a0', shadow: 60 }); village(s, { wheat: 6000, people: 4 });
    const roads = new T.Group(); for (const a of [Math.PI / 4, -Math.PI / 4]) { const r = mesh(new T.PlaneGeometry(3.2, 400), lam('#cdb58a'), 0, 0.015, 0); r.rotation.set(-Math.PI / 2, 0, a); roads.add(r); } s.add(roads);
    const R = rng(40), crowd = Array.from({ length: 56 }, (_, i) => { const p = person({ scale: 1.15 }), a = (i % 8) * Math.PI / 4; p.userData.o = { a, side: (R() - 0.5) * 2.2, r0: 2.5 + R() * 7, v: 8 + R() * 4, ph: R(), at: R() * 12 }; s.add(p); const tr = new T.Mesh(new T.PlaneGeometry(0.7, 1), new T.MeshBasicMaterial({ color: ZONES[ORDER[i % 8]][3], transparent: true, opacity: 0.28, blending: T.AdditiveBlending, depthWrite: false })); tr.rotation.order = 'YXZ'; s.add(tr); p.userData.tr = tr; return p; });
    return (f) => {
      crowd.forEach((p) => { const o = p.userData.o, go = Math.max(0, f - 22 - o.at) / 30, r = o.r0 + o.v * go * Math.min(1, go * 1.4), dx = Math.sin(o.a), dz = Math.cos(o.a); p.position.set(dx * r + dz * o.side, 0, dz * r - dx * o.side); p.rotation.y = o.a; stride(p, go * 1.5 + o.ph, go > 0 ? 1 : 0.05); const L = Math.max(0.01, r - o.r0), tr = p.userData.tr; tr.visible = go > 0.05; tr.scale.y = L; tr.position.set(p.position.x - dx * L / 2, 0.12, p.position.z - dz * L / 2); tr.rotation.set(-Math.PI / 2, o.a, 0); });
      const k = ease(f / 90); return shoot(s, V(lerp(5, 12, k), lerp(5, 40, k * k), lerp(17, 44, k)), V(0, lerp(1.6, 0, k), 0), 46);
    };
  },

  card() {
    const s = stage([[0, '#16224a'], [0.35, '#3f5596'], [0.48, '#e8a98a'], [0.56, '#c995a6'], [1, '#5a6196']], { sun: [50, 26, 30], sunColor: '#ffc79a', sunPower: 2.4, hemi: 1.25, shadow: 34 }), all = tiles(s);
    ring(s, 60, 24, 90, -20, -10, 46, '#6c6aa4', 0.8); ring(s, 26, 100, 300, -24, -4, 110, '#a87c9e', 0.6);
    const R = rng(50), trails = [];
    for (const n of ORDER) for (let j = 0; j < 5; j++) { const [cx, cz, , l] = ZONES[n], g = glow(l, 1.5, 1), pts = [V(0, 0.5, 0), V(cx * 5.6 + (R() - 0.5), 0.6, cz * 5.6 + (R() - 0.5)), V(cx * 11.25 + (R() - 0.5) * 8, 1.1, cz * 11.25 + (R() - 0.5) * 8)], c = new T.CatmullRomCurve3(pts), tube = new T.Mesh(new T.TubeGeometry(c, 60, 0.09, 5), new T.MeshBasicMaterial({ color: l, transparent: true, opacity: 0.95, blending: T.AdditiveBlending, depthWrite: false })); s.add(g, tube); trails.push({ c, g, tube, at: R() * 26, n }); }
    return (f) => {
      for (const { c, g, tube, at } of trails) { const k = ease((f + 22 - at) / 60); g.position.copy(c.getPoint(k)); tube.geometry.setDrawRange(0, Math.floor(60 * k) * 5 * 6); }
      ORDER.forEach((n, i) => { const k = ease((f - 14 - i * 5) / 22), o = all[n]; o.edge.material.opacity = 0.9 * k; o.halo.material.opacity = 0.3 * k; }); all.village.edge.material.opacity = 0.6;
      const a = 0.98 + f / 180 * 0.1, d = 34 + f / 180 * 5; return shoot(s, V(Math.sin(a) * d, 22 + f / 60, -Math.cos(a) * d), V(0, -0.5, 0), 43);
    };
  },
};

function giants(open) {
  const s = stage(open ? [[0, '#0b1024'], [0.3, '#2a2446'], [0.5, '#a4506a'], [1, '#33203a']] : [[0, '#26365e'], [0.3, '#6a7ba8'], [0.5, '#ffd0a0'], [1, '#8f7f88']], { shadow: 0, hemi: 1.2, fog: [open ? '#7a4460' : '#c9a9a8', 60, open ? 420 : 330] });
  const R = rng(17), dark = () => new T.MeshLambertMaterial({ color: open ? '#171329' : '#394064', flatShading: true }), gods = [], eyes = [];
  const bar = (m, a, b, r) => { const d = b.clone().sub(a), c = cyl(r * 0.6, r, d.length(), 6, m); c.position.copy(a).addScaledVector(d, 0.5); c.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); return c; };
  const crown = {
    pine: (g, m) => { for (const x of [-1, 1]) { g.add(bar(m, V(x * 4, 8, 0), V(x * 13, 20, 0), 1.3), bar(m, V(x * 13, 20, 0), V(x * 11, 31, 0), 1), bar(m, V(x * 9, 15, 0), V(x * 19, 17, 0), 0.9), bar(m, V(x * 13, 20, 0), V(x * 21, 27, 0), 0.9), bar(m, V(x * 8, 13, 0), V(x * 6, 23, 0), 0.8)); } },
    crate: (g, m) => { g.add(mesh(new T.TorusGeometry(10, 1.8, 6, 24), m, 0, 12, -3)); for (let i = 0; i < 12; i++) { const a = i * 0.5236, b = box(3, 3.6, 3, m, Math.cos(a) * 12.6, 12 + Math.sin(a) * 12.6, -3); b.rotation.z = a - 1.57; g.add(b); } },
    dunes: (g, m) => { for (let i = 0; i < 9; i++) { const a = 0.35 + i * 0.306, c = mesh(new T.ConeGeometry(1.7, 13, 4), m, Math.cos(a) * 14, 6 + Math.sin(a) * 14, -2); c.rotation.z = a - 1.57; g.add(c); } },
    brass: (g, m) => { g.add(cyl(17, 17, 1.4, 20, m, 0, 8, 0), cyl(6.5, 8, 9, 14, m, 0, 12.6, 0)); },
    sky: (g, m) => { for (const x of [-1, 1]) for (let i = 0; i < 5; i++) g.add(bar(m, V(x * 9, -8, -4), V(x * (30 - i * 3), 18 - i * 8 + 4, -4), 2)); g.add(mesh(new T.TorusGeometry(8, 0.8, 6, 24, 3.8), m, 0, 14, 0)); },
    drift: (g, m) => { for (const x of [-5, 0, 5]) g.add(bar(m, V(x, 7, 0), V(x * 1.4, x ? 19 : 24, 0), 1.6)); for (const x of [-1, 1]) for (let i = 0; i < 3; i++) g.add(bar(m, V(x * 8, -4 - i * 4, 2), V(x * (22 + i * 4), -2 - i * 9, 4), 1.9)); g.add(bar(m, V(24, -30, 4), V(24, 24, 4), 1.3), bar(m, V(17, 14, 4), V(17, 25, 4), 1), bar(m, V(31, 14, 4), V(31, 25, 4), 1), box(15, 1.8, 1.8, m, 24, 14, 4)); },
    nalati: (g, m) => { g.add(mesh(new T.ConeGeometry(7.6, 24, 12), m, 0, 17, 0), cyl(8.6, 8.6, 2.4, 14, m, 0, 6.5, 0)); },
    moss: (g, m) => { const h = mesh(new T.ConeGeometry(8, 22, 10), m, 2, 16, 0); h.rotation.z = -0.28; g.add(cyl(15, 16, 1.2, 14, m, 0, 6.5, 0), h); for (const x of [-11, 11]) { g.add(cyl(1.4, 1.4, 5, 6, m, x, 9.4, 0)); const f = glow('#ffc04a', 9, 0.7); f.position.set(x, 14, 0); g.add(f); } },
  };
  ORDER.forEach((n, i) => {
    const g = new T.Group(), m = dark(), a = (i - 3.5) * 0.262, back = i % 2 ? 30 : 0, d = 165 + back;
    g.add(mesh(new T.SphereGeometry(8, 14, 10), m, 0, 0, 0, false), cyl(6, 22, 34, 10, m, 0, -24, -2), mesh(new T.SphereGeometry(14, 12, 8), m, 0, -16, -3)); g.children[2].scale.set(1.5, 0.7, 0.8); crown[n](g, m);
    g.position.set(Math.sin(a) * d, 64 + back * 0.55 + (i % 3) * 3, -Math.cos(a) * d); g.rotation.y = -a; g.scale.setScalar(1.12); s.add(g); gods.push(g);
    const pair = new T.Group(); for (const x of [-3.2, 3.2]) { const e = new T.Mesh(new T.SphereGeometry(1.5, 12, 8), new T.MeshBasicMaterial({ color: '#fff6e0', fog: false })); e.position.set(x, 0.6, 7.4); e.scale.set(1.45, 0.62, 0.5); e.rotation.z = x > 0 ? 0.22 : -0.22; const h = glow(ZONES[n][3], 11, 0.95); h.position.set(x, 0.6, 9); pair.add(e, h); } g.add(pair); pair.visible = false; eyes.push(pair);
    const back2 = glow(ZONES[n][3], 120, open ? 0.14 : 0.3); back2.position.copy(g.position).multiplyScalar(1.25); back2.position.y -= 8; s.add(back2);
  });
  const cl = []; for (let i = 0; i < 46; i++) { const a = (R() - 0.5) * 2.5, near = i % 3 === 0, d = near ? 130 : 225, c = cloud(Math.sin(a) * d, near ? 26 + R() * 22 : 40 + R() * 80, -Math.cos(a) * d, 60 + R() * 60, open ? ['#5b3f63', '#8a5068', '#3c3358'][i % 3] : ['#fff0e2', '#e3d3dc', '#f6dcc8'][i % 3], open ? 0.8 : 0.86); c.userData = { x: c.position.x, v: (R() - 0.5) * 8 }; s.add(c); cl.push(c); }
  for (const [x, z, r] of [[-15, -24, 0.4], [-5, -28, 0.1], [6, -27, -0.2], [17, -24, -0.5], [27, -28, -0.6], [-26, -28, 0.6]]) s.add(house(x, z, r, 1.2));
  const land = mesh(new T.CircleGeometry(300, 40), lam(open ? '#2c2d3a' : '#7b9460')); land.rotation.x = -Math.PI / 2; s.add(land);
  const col = column(400, 1, 0.5); col.position.set(1, 0, -40); s.add(col);
  return (f) => {
    const t = f / 30; cl.forEach((c) => { c.position.x = c.userData.x + c.userData.v * t; });
    if (open) eyes.forEach((e, i) => { const k = ease((f - 9 - 9 * i) / 4); e.visible = k > 0; e.scale.set(1, Math.max(0.02, k), 1); const fl = f > 81 ? 1 + 0.9 * ease((f - 81) / 22) : 1 + 0.8 * Math.exp(-Math.max(0, f - 9 - 9 * i) / 5); e.children[1].scale.setScalar(11 * fl); e.children[3].scale.setScalar(11 * fl); });
    gods.forEach((g, i) => { g.position.y = 64 + (i % 2 ? 16.5 : 0) + (i % 3) * 3 + Math.sin(t * 0.5 + i) * 1.4; });
    const k = ease(f / (open ? 108 : 90)); return open ? shoot(s, V(0, lerp(8, 18, k), lerp(20, 2, k)), V(0, lerp(58, 66, k), -165), 64) : shoot(s, V(0, 2, 12), V(0, lerp(16, 58, ease(f / 46)), -150), 66);
  };
}

const built = {};
/** draws frame `f` of scene `name` and returns the WebGL canvas with it */
export function draw(name, f, ...args) { (built[name] ??= make[name](...args))(f); return renderer.domElement; }
export const texture = (img) => { const t = new T.Texture(img); t.colorSpace = T.SRGBColorSpace; t.needsUpdate = true; const a = img.width / img.height; t.repeat.set(1 / a, 1); t.offset.set((1 - 1 / a) / 2, 0); return t; };
export const has = (name) => name in make;
