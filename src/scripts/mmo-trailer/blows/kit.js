// What the eight takes share. In the page, before a room's own shots are read
// again with the take spliced into them (record.mjs).
//
// Every take is laid out on the same clock and the same frame: the blow lands on
// recorded frame HIT, the hero stands left of the middle and goes right, the boss
// is on the right. So the cut can put any two of them end to end.
window.BLOW = (() => {
  const HIT = 44;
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
  // ------------------------------------------------------------------ the body
  // Nobody hangs in the air: everyone comes in on the spring of the one before,
  // lands, runs, leaps, strikes, lands and springs up again into the next. A hop
  // is a throw: [from, to, how high], frames counted from the blow. The lens does
  // not rise with it, so the rise, the top and the fall are seen against the land.
  const SPRING = [10, 26, 0.85]; // the hop every body goes out on; cut 6 frames into it
  const HOPS = {
    long: [[-44, -28, 0.85], [-13, 5, 1.25], SPRING], // in 38 frames before the blow
    short: [[-26, -13, 0.8], [-9, 4, 1], SPRING],    // in 20 frames before it: down, a step, up again
    feet: [[-26, -10, 0.85], SPRING],                 // the same, but down and planted before the blow
  };
  /**
   * The way a body goes. at(n): [metres ahead, metres up]; the rest is worked out of it.
   *   hops: a name above or a list; ahead: keys [[frame from the blow, metres], ...], a smooth line through them
   *   base: (a, h) => [x, y, z], the place a metres ahead and h up
   */
  const path = ({ hops, ahead, base }) => {
    const H2 = Array.isArray(hops) ? hops : HOPS[hops], K = ahead, N = K.length;
    const m = K.map((_, i) => { if (!i || i === N - 1) return 0; const a = (K[i][1] - K[i - 1][1]) / (K[i][0] - K[i - 1][0]), b = (K[i + 1][1] - K[i][1]) / (K[i + 1][0] - K[i][0]); return a * b <= 0 ? 0 : 2 * a * b / (a + b); });
    if (N > 1) m[0] = (K[1][1] - K[0][1]) / (K[1][0] - K[0][0]);
    const a = (n) => {
      const s = n - HIT; if (s <= K[0][0]) return K[0][1] + m[0] * (s - K[0][0]); if (s >= K[N - 1][0]) return K[N - 1][1];
      let i = 1; while (s > K[i][0]) i++; const d = K[i][0] - K[i - 1][0], t = (s - K[i - 1][0]) / d, t2 = t * t, t3 = t2 * t;
      return (2 * t3 - 3 * t2 + 1) * K[i - 1][1] + (t3 - 2 * t2 + t) * d * m[i - 1] + (3 * t2 - 2 * t3) * K[i][1] + (t3 - t2) * d * m[i];
    };
    const hop = (n) => H2.find(([p, q]) => n - HIT > p && n - HIT < q);
    const h = (n) => { const o = hop(n); if (!o) return 0; const u = (n - HIT - o[0]) / (o[1] - o[0]); return 4 * o[2] * u * (1 - u); };
    const where = (n) => base(a(n), h(n));
    /** what the lens goes with: the same way, smoothed, and little of the height */
    const eye = (n, w = 8, rise = 0.25) => { let x = 0, y = 0, k = 0; for (let i = -w; i <= w; i++) { const g = 1 - Math.abs(i) / (w + 1); x += g * a(n + i); y += g * h(n + i); k += g; } return base(x / k, rise * y / k); };
    /** the legs of a leap, radians over whatever they do: the first knee comes up and reaches for the ground, the other trails */
    const legs = (n) => { const o = hop(n); if (!o) return { lead: 0, shin: 0, trail: 0, heel: 0 }; const u = (n - HIT - o[0]) / (o[1] - o[0]), up = Math.sin(Math.PI * Math.min(1, u * 1.25)) ** 0.8 || 0, k = u < 0.8 ? up : 0; return { lead: 0.75 * k * (1 - 0.35 * u), shin: 1.0 * k * (1 - 0.75 * u), trail: 0.45 * k, heel: 0.75 * k * (1 - 0.3 * u) }; };
    return { a, h, where, eye, legs, ground: (n) => !hop(n), speed: (n) => (a(n + 0.5) - a(n - 0.5)) * 30, vy: (n) => (h(n + 0.5) - h(n - 0.5)) * 30,
      /** seconds since the feet last left the ground or came down on it */
      since: (n) => { const e = H2.flatMap((o) => [o[0], o[1]]).filter((x) => x <= n - HIT); return e.length ? (n - HIT - Math.max(...e)) / 30 : 1; } };
  };
  /** the weapon: up 0..1 how far it is wound up, down 0..1 the stroke, past: frames since it struck (0 before), back 0..1 raised again for the next */
  const stroke = (kind, start = 7) => (n) => {
    const s = n - HIT, up = kind === 'long' ? val([[-38, 1], [-34, 1], [-25, 0.15], [-20, 0.15], [-9, 1]], s) : val([[-20, 1], [-17, 1], [-11, 0.4], [-5, 1]], s);
    return { up, down: clamp((s + start) / start) ** 2, past: Math.max(0, s), back: ease((s - 7) / 9) };
  };
  return { HIT, now, val, lens, ease, clamp, every, on, path, stroke };
})();
