// The lens and the clock of a take, as keys against the recorded frame. Plain
// script: the recorder runs it inside a room's page, node and the compositor
// run it too, so all three agree.
(() => {
  /** a smooth line through [[frame, value], ...] that never overshoots a key (monotone cubic) */
  const line = (keys, f) => {
    if (typeof keys === 'number') return keys;
    const n = keys.length;
    if (f <= keys[0][0]) return keys[0][1];
    if (f >= keys[n - 1][0]) return keys[n - 1][1];
    let i = 0;
    while (f > keys[i + 1][0]) i++;
    const d = (j) => (j < 0 || j >= n - 1 ? 0 : (keys[j + 1][1] - keys[j][1]) / (keys[j + 1][0] - keys[j][0]));
    const m = (j) => { const a = d(j - 1), b = d(j); return j === 0 || j === n - 1 || a * b <= 0 ? 0 : 2 * a * b / (a + b); };
    const h = keys[i + 1][0] - keys[i][0], t = (f - keys[i][0]) / h, t2 = t * t, t3 = t2 * t;
    return (2 * t3 - 3 * t2 + 1) * keys[i][1] + (t3 - 2 * t2 + t) * h * m(i) + (3 * t2 - 2 * t3) * keys[i + 1][1] + (t3 - t2) * h * m(i + 1);
  };
  /**
   * The lens, from the traveller: on their right, `ahead` degrees in front of square-on (minus: behind them), level,
   * looking at their middle. fill: their height as a part of the frame's; at, up: where their middle is in the frame.
   * hero: { x, y, z } feet; way: [x, z] of travel, unit length.
   */
  const lens = (s, f, hero, way, tall, aspect = 16 / 9) => {
    const a = line(s.ahead, f) * Math.PI / 180, fov = line(s.fov ?? 32, f), high = tall / line(s.fill ?? 0.5, f), dist = high / 2 / Math.tan(fov * Math.PI / 360);
    const [fx, fz] = way, rx = -fz, rz = fx, ox = Math.cos(a) * rx + Math.sin(a) * fx, oz = Math.cos(a) * rz + Math.sin(a) * fz; // from the hero to the lens
    const sx = -oz, sz = ox, off = (line(s.at ?? 0.5, f) - 0.5) * high * aspect; // the frame's own right hand is (-sx, -sz)
    const yaw = Math.atan2(ox, oz) / 2;
    return { p: [hero.x + ox * dist + sx * off, hero.y + tall / 2 + (line(s.up ?? 0.5, f) - 0.5) * high + line(s.rise ?? 0, f), hero.z + oz * dist + sz * off], q: [0, Math.sin(yaw), 0, Math.cos(yaw)], fov };
  };
  globalThis.LAP_PATH = { line, lens };
})();
