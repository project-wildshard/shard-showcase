// What the eight takes share. In the page, before a room's own shots are read
// again with the take spliced into them (record.mjs).
//
// Every take is laid out on the same clock and the same frame: the blow lands on
// recorded frame HIT, the hero stands left of the middle and goes right, the boss
// is on the right. So the cut can put any two of them end to end.
window.BLOW = (() => {
  const HIT = 30;
  const H = window.__media, T = () => window.TRAILER;
  const clamp = (k) => Math.max(0, Math.min(1, k));
  const ease = (k) => { k = clamp(k); return k * k * (3 - 2 * k); };
  /** the recorded frame, in halves (the games run at 60 Hz, the film at 30); below 0 while staging */
  const now = () => { const r = T().rec; return r ? (H.frame - r.f0) / r.every : -1; };
  /** a value now: a number, a function of the frame, or keys [[frame, value], ...] eased from one to the next */
  const val = (v, n) => {
    if (typeof v === 'function') return v(n);
    if (!Array.isArray(v) || !Array.isArray(v[0])) return v;
    if (n <= v[0][0]) return v[0][1];
    for (let i = 1; i < v.length; i++) if (n <= v[i][0]) { const a = v[i - 1], b = v[i], k = ease((n - a[0]) / (b[0] - a[0])); return a[1] + (b[1] - a[1]) * k; }
    return v[v.length - 1][1];
  };
  /**
   * The lens of a blow: on the hero's right, so that they go left to right.
   *   at: () => [x, y, z], the feet; face: [x, z], the way they attack
   *   turn: how far the lens stands round towards their front, radians (0: pure profile)
   *   fill: their height as a part of the frame's; x, y: where the middle of the body stands (0..1)
   *   tall, fov (vertical, degrees), pitch (radians, up), roll (radians)
   *   shake: how hard the blow rocks the lens; hit: on which frame (default HIT)
   * Every one of these may be keyed over the recorded frames (see val).
   */
  const lens = (o) => () => {
    const n = now(), q = (k, d) => val(o[k] ?? d, n);
    const [ax, ay, az] = o.at(), l = Math.hypot(...o.face), fx = o.face[0] / l, fz = o.face[1] / l, rx = -fz, rz = fx;
    const t = q('turn', 0.2), fov = q('fov', 50), tall = q('tall', 1.75), tan = Math.tan(fov * Math.PI / 360), d = tall / q('fill', 0.42) / 2 / tan;
    let Lx = -(rx * Math.cos(t) + fx * Math.sin(t)), Lz = -(rz * Math.cos(t) + fz * Math.sin(t)), p = q('pitch', 0.1), sx = q('x', 0.33), sy = q('y', 0.62);
    const s = n - (o.hit ?? HIT);
    if (s >= 0 && s < 16) { const k = q('shake', 1) * Math.exp(-s / 3.6); sx += 0.011 * k * Math.sin(s * 2.4 + 0.6); sy += 0.02 * k * Math.cos(s * 2.1); }
    const F = [Lx * Math.cos(p), Math.sin(p), Lz * Math.cos(p)], R = [-Lz, 0, Lx], U = [R[1] * F[2] - R[2] * F[1], R[2] * F[0] - R[0] * F[2], R[0] * F[1] - R[1] * F[0]];
    const u = (2 * sx - 1) * tan * 16 / 9, v = (1 - 2 * sy) * tan, mid = [ax, ay + tall / 2, az];
    return { p: mid.map((m, i) => m - (F[i] + R[i] * u + U[i] * v) * d), q: window.MMO_REC.looking(F), fov };
  };
  /** every frame, after what the take does already */
  const every = (fn) => { const A = T(), was = A.pre; A.pre = () => { if (was) was(); fn(now()); }; };
  /** fn once, on recorded frame f */
  const on = (f, fn) => { let done = false; every((n) => { if (!done && n >= f) { done = true; fn(n); } }); };
  return { HIT, now, val, lens, ease, clamp, every, on };
})();
