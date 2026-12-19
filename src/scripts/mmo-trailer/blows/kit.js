// What the five takes share. In the page, before a room's own shots are read
// again with the take spliced into them (record.mjs).
//
// Every take is one fight of 72 frames, played through once, with two or three
// set-ups of the lens cut into it: the wind-up, the hit, what it did. The blow
// lands on shot frame 54, one beat before the end. The hero goes left to right.
window.BLOW = (() => {
  const IN = 6, CONTACT = 54, HIT = IN + CONTACT; // a fight is 72 frames of the shot, recorded from IN before it; the blow lands on its 54th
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
  const sub = (a, b) => a.map((v, i) => v - b[i]), mix = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k), len = (a) => Math.hypot(...a);
  /** a slow wander and a hard rattle, both the same on every play */
  const sway = (n, i) => Math.sin(n * 0.061 + i * 2.1) * 0.6 + Math.sin(n * 0.137 + i * 4.7) * 0.4;
  const rattle = (n, i) => Math.sin(n * 2.9 + i * 1.7) * 0.6 + Math.sin(n * 5.3 + i * 3.1) * 0.4;
  /**
   * The lens of a fight: several set-ups one after the other, cut on shot frames.
   *   [{ to: 27, p, at, fov, roll, hand, shake }, ...]   to: the shot frame it is cut at
   *   p, at: [x, y, z] where the lens stands and looks; fov (vertical) and roll in degrees. Each a value, keys or a function of the shot frame
   *   hand: how much the lens is held by a man (1); shake: how hard the blow rocks it (1)
   *   quake: (f) => 0..1, a tremor of its own, of something heavy coming
   */
  const film = (list) => () => {
    const n = now(), f = n - IN, o = list.find((c) => f < c.to) || list[list.length - 1], q = (k, d) => val(o[k] ?? d, f);
    let p = q('p'), at = q('at'); const far = len(sub(at, p)), s = f - CONTACT, hand = q('hand', 1) * 0.006;
    const jolt = (s >= 0 ? q('shake', 1) * Math.exp(-s / 5) : 0) * 0.035 + (o.quake ? o.quake(f) * 0.012 : 0);
    at = at.map((v, i) => v + far * (hand * sway(n, i) + jolt * rattle(n, i))); p = p.map((v, i) => v + far * 0.3 * jolt * rattle(n + 7, i));
    const F = sub(at, p).map((v) => v / len(sub(at, p))), [x, y, z, w] = window.MMO_REC.looking(F), r = (q('roll', 0) * Math.PI / 180 + jolt * rattle(n, 5) * 0.8) / 2, S = Math.sin(r), C = Math.cos(r);
    return { p, q: [x * C + y * S, y * C - x * S, z * C + w * S, w * C - z * S], fov: q('fov', 50) };
  };
  /** every frame, after what the take does already */
  const every = (fn) => { const A = T(), was = A.pre; A.pre = () => { if (was) was(); fn(now()); }; };
  /** fn once, on recorded frame f */
  const on = (f, fn) => { let done = false; every((n) => { if (!done && n >= f) { done = true; fn(n); } }); };
  // ------------------------------------------------------------------ the body
  // Nobody hangs in the air: a leap is a throw, [from, to, how high], frames counted from the blow.
  /**
   * The way a body goes. at(n): [metres ahead, metres up]; the rest is worked out of it.
   *   hops: the leaps; ahead: keys [[frame from the blow, metres], ...], a smooth line through them
   *   base: (a, h) => [x, y, z], the place a metres ahead and h up
   */
  const path = ({ hops, ahead, base }) => {
    const H2 = hops, K = ahead, N = K.length;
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
    /** the legs of a leap, radians over whatever they do: the first knee comes up and reaches for the ground, the other trails */
    const legs = (n) => { const o = hop(n); if (!o) return { lead: 0, shin: 0, trail: 0, heel: 0 }; const u = (n - HIT - o[0]) / (o[1] - o[0]), up = Math.sin(Math.PI * Math.min(1, u * 1.25)) ** 0.8 || 0, k = u < 0.8 ? up : 0; return { lead: 0.75 * k * (1 - 0.35 * u), shin: 1.0 * k * (1 - 0.75 * u), trail: 0.45 * k, heel: 0.75 * k * (1 - 0.3 * u) }; };
    return { a, h, where, legs, ground: (n) => !hop(n), speed: (n) => (a(n + 0.5) - a(n - 0.5)) * 30, vy: (n) => (h(n + 0.5) - h(n - 0.5)) * 30,
      /** seconds since the feet last left the ground or came down on it */
      since: (n) => { const e = H2.flatMap((o) => [o[0], o[1]]).filter((x) => x <= n - HIT); return e.length ? (n - HIT - Math.max(...e)) / 30 : 1; } };
  };
  return { HIT, IN, now, f: () => now() - IN, val, film, sub, mix, len, ease, clamp, every, on, path };
})();
