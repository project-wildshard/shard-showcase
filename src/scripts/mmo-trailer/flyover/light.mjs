// What time it is in each game on each frame of the film, and how near it keeps
// its detail. `page` runs in the game's own page, after the recorder's tables
// are there (../grid/record.mjs, zones.json: page).

/** a straight line between keys */
const at = (keys, f) => { let i = 0; while (i < keys.length - 2 && f > keys[i + 1][0]) i++; const [a, b] = [keys[i], keys[i + 1]], t = Math.max(0, Math.min(1, (f - a[0]) / (b[0] - a[0]))); return a.slice(1).map((v, k) => v + (b[k + 1] - v) * t); };

/** the hour on the clock of the four games that have one: sunrise in the east, sunset in the west at six */
const HOURS = {
  driftwood: [[0, 8], [150, 9.5], [300, 11.5], [420, 14], [520, 16.6], [600, 17.6], [690, 18], [749, 18.1]],
  nalati: [[0, 8], [150, 9.5], [300, 12], [420, 15], [520, 16.6], [600, 17.3], [690, 17.6], [749, 17.7]],
  mossgate: [[0, 8], [150, 9.5], [300, 12], [420, 15], [520, 16.6], [600, 17.2], [690, 17.5], [749, 17.6]],
  cratefall: [[0, 8.4], [280, 8.4], [281, 19.3], [749, 19.3]], // this one works its whole light out again for every new hour, and is seen twice only
};
/** the Dunes have moods, not hours: how the sun stands (degrees from north, degrees up), and how much of `dawn`, `golden`, `dusk` */
const DUNES = [[0, 95, 22, 0.6, 0.4, 0], [150, 120, 34, 0.2, 0.8, 0], [300, 170, 40, 0, 1, 0], [420, 215, 28, 0, 1, 0], [520, 238, 17, 0, 1, 0], [600, 243, 14, 0, 0.9, 0.1], [690, 246, 12, 0, 0.75, 0.25], [749, 247, 11.5, 0, 0.72, 0.28]];

// runs before each of the game's own frames; FILM holds one value for every recorded frame
const HOUR = (film) => `const A = window.MEDIA_ADAPTER, T = window.TRAILER, H = window.__media, film = ${JSON.stringify(film)};
  const now = () => { const q = T.rec; return q ? Math.max(0, Math.min(film.length - 1, (H.frame - q.f0) / q.every)) : 0; };
  const value = (i) => { const a = Math.floor(i), b = Math.min(film.length - 1, a + 1); return film[a].map((v, k) => v + (film[b][k] - v) * (i - a)); };`;

/**
 * Where the game thinks its camera is, which is what its trees, rocks and shadows go by: straight above while the lens
 * is far, going over to the lens itself as that comes near. In the room's own metres.
 */
function held(zone, frames, [ox, oy, oz], [cx, , cz]) {
  return frames.map(({ p, q }) => {
    const gap = Math.hypot(Math.max(0, Math.abs(p[0] - cx) - 250), Math.max(0, Math.abs(p[2] - cz) - 250), Math.max(0, p[1] - 200)), k = Math.max(0, Math.min(1, (420 - gap) / 300)), w = k * k * (3 - 2 * k), [x, y, z, s] = q, way = [-2 * (x * z + s * y), -2 * (y * z - s * x), -(1 - 2 * (x * x + y * y))];
    const up = [cx, 420, cz + 1], mid = [cx, 0, cz], at = p.map((v, i) => up[i] + (v - up[i]) * w), to = p.map((v, i) => mid[i] + (v + way[i] * 120 - mid[i]) * w), o = [ox, oy, oz];
    return [...at.map((v, i) => +(v + o[i]).toFixed(2)), ...to.map((v, i) => +(v + o[i]).toFixed(2))];
  });
}

// the sea's glints are drawn for a lens on deck: from the air they lie on the water as a grid of white flecks
const SWAPS = { driftwood: [['col \\+= sunC \\* glint \\*', 'col += sunC * glint * 0.1 *']] };

export function room(zone, film, frames, what, offset, centre) {
  const lines = [], near = what === 'fly' ? held(zone, frames, offset, centre) : null;
  if (near) lines.push(`(() => { ${HOUR(near)} take.hold = () => ({ pos: () => value(now()).slice(0, 3), at: () => value(now()).slice(3), fov: 75 }); })();`);
  if (HOURS[zone]) lines.push(`(() => { ${HOUR(film.map((f) => at(HOURS[zone], f)))} every(() => { A.hour(value(now())[0]); }); })();`);
  if (zone === 'signal-dunes') lines.push(`(() => { ${HOUR(film.map((f) => at(DUNES, f)))} let was = null;
    every(() => { const M = A.g.MOODS; if (!M) return; was = was || JSON.parse(JSON.stringify({ a: M.dawn, b: M.golden, c: M.dusk })); const [az, el, a, b, c] = value(now());
      for (const k of Object.keys(was.b)) { const x = [was.a[k], was.b[k], was.c[k]]; M.golden[k] = Array.isArray(x[1]) ? x[1].map((_, i) => x[0][i] * a + x[1][i] * b + x[2][i] * c) : typeof x[1] === 'number' ? x[0] * a + x[1] * b + x[2] * c : x[1]; }
      M.golden.sunAz = -az * Math.PI / 180; M.golden.sunEl = el * Math.PI / 180; A.g.weather.apply(0); }); })();`);
  // the glow of the searchlights has no place of its own in the distance picture: it lies on what is behind it
  if (zone === 'cratefall') lines.push(`{ const no = window.MMO.noBlend, glow = []; every(() => { if (!glow.length) window.MEDIA_ADAPTER.g.scene.traverse((o) => { if (o.visible && [].concat(o.material ?? []).some((m) => m.blending === 2)) glow.push(o); }); });
    window.MMO.noBlend = (gl, on) => { for (const o of glow) { if (on) { o.__was = o.visible; o.visible = false; } else if (o.__was !== undefined) o.visible = o.__was; } no(gl, on); }; }`);
  const page = `() => { const take = window.MMO_ZONES[${JSON.stringify(zone)}].takes.fly, set = take.setup; const fns = [], every = (fn) => fns.push(fn);
    ${lines.join('\n')}
    take.setup = async (M, A, T, c) => { if (set) await set(M, A, T, c); const pre = T.pre; T.pre = () => { if (pre) pre(); for (const f of fns) f(); }; }; }`;
  return { page, swaps: SWAPS[zone] ?? [] };
}
