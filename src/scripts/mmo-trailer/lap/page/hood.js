// Pine Hollow's hunter with her hood blown back off her brow. The room has one
// hood, up and drawn forward, and from the side it is a tube with no face in it.
// This moves the points of that same cloth, so that light, cloth, outline, depth
// and shadow all come from one shape: it lies on the crown behind the hairline,
// follows the cheek, gathers at the neck and falls to a soft peak at the back.
// A take asks for it with `"defs": "hood.js"` and `"hood": [[frame, n], ...]`:
// 0 is the room's own hood, 1 is blown back.
(() => {
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), lerp = (a, b, t) => a + (b - a) * t, sm = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
  const at = (rows, y) => { let i = 0; while (i < rows.length - 2 && y > rows[i + 1][0]) i++; const a = rows[i], b = rows[i + 1], t = clamp((y - a[0]) / (b[0] - a[0]), 0, 1); return a.map((v, k) => lerp(v, b[k], t)); };
  const pow = (v, e) => Math.sign(v) * Math.abs(v) ** e;

  // the room's hood, row by row (its person.ts, HR): height, half width, depth before, depth behind, middle
  const OLD = [[1.467, 0.215, 0.114, 0.126, -0.003], [1.492, 0.14, 0.101, 0.109, -0.002], [1.512, 0.098, 0.101, 0.104, 0], [1.528, 0.092, 0.1, 0.11, 0.002], [1.55, 0.094, 0.103, 0.118, 0.002], [1.575, 0.098, 0.107, 0.125, 0.002], [1.605, 0.103, 0.112, 0.131, 0.002], [1.635, 0.106, 0.117, 0.134, 0.002], [1.665, 0.107, 0.122, 0.134, 0.002], [1.695, 0.106, 0.127, 0.13, 0.002], [1.72, 0.102, 0.131, 0.124, 0.002], [1.742, 0.096, 0.133, 0.116, 0.002], [1.762, 0.085, 0.118, 0.104, 0], [1.778, 0.066, 0.092, 0.085, -0.004], [1.789, 0.04, 0.058, 0.055, -0.008], [1.797, 0.004, 0.005, 0.005, -0.012]];
  // where each of those rows lies when it is blown back, and how far round the cheek the opening reaches (radians)
  const NEW = [[1.467, 1.467, 0.215, 0.114, 0.126, -0.003, 0.5], [1.492, 1.488, 0.14, 0.1, 0.114, -0.002, 0.6], [1.512, 1.5, 0.1, 0.094, 0.114, -0.002, 0.8], [1.528, 1.508, 0.09, 0.087, 0.114, -0.004, 1.0], [1.55, 1.524, 0.085, 0.083, 0.12, -0.006, 1.22], [1.575, 1.556, 0.087, 0.083, 0.136, -0.006, 1.42], [1.605, 1.594, 0.091, 0.089, 0.158, -0.006, 1.56], [1.635, 1.632, 0.093, 0.095, 0.178, -0.006, 1.62], [1.665, 1.668, 0.093, 0.099, 0.19, -0.006, 1.56], [1.695, 1.701, 0.0905, 0.099, 0.184, -0.008, 1.36], [1.72, 1.729, 0.086, 0.089, 0.164, -0.012, 1.04], [1.742, 1.749, 0.079, 0.083, 0.144, -0.014, 0.66], [1.762, 1.765, 0.069, 0.073, 0.122, -0.02, 0.5], [1.778, 1.776, 0.052, 0.054, 0.095, -0.026, 0.4], [1.789, 1.783, 0.031, 0.033, 0.052, -0.032, 0.3], [1.797, 1.787, 0.003, 0.003, 0.003, -0.038, 0.3]];
  const psi = (y) => 0.733 * Math.sqrt(clamp(1 - ((y - 1.632) / 0.118) ** 2, 0.13, 1));
  const back = ([x, y, z]) => {
    const [, rx, f, b, cz] = at(OLD, y), [, ny, nx, nf, nb, nz, open] = at(NEW, y), dz = z - cz, u = x / rx, v = dz / (dz > 0 ? f : b), e = 1 / 2.2;
    const out = (Math.abs(u) ** 2.2 + Math.abs(v) ** 2.2) ** e, a = Math.atan2(pow(u, 1 / 0.909), pow(v, 1 / 0.909)), A = Math.abs(a), p = psi(y); // the point's place round the row, and how far off the cloth's face it stands
    const to = Math.sign(a) * (A < p ? open * A / p : open + (Math.PI - open) * (A - p) / (Math.PI - p)), brim = sm(1.69, 1.73, y) * sm(0.05, 0.1, z), lift = (out - 1) * (rx + f) / 2 * (1 - 0.65 * brim);
    const s = Math.sin(to), c = Math.cos(to);
    return [pow(s, 0.909) * (nx + lift), ny + (y > 1.797 ? y - 1.797 : 0) - (y > 1.734 ? 0.011 * brim * sm(1.765, 1.742, y) * sm(0.02, 0.008, Math.abs(x)) : 0) /* the seam's end, down on to the brim */ - 0.01 * Math.exp(-((to / 0.5) ** 2)) * sm(1.5, 1.53, y) * sm(1.6, 1.55, y), nz + pow(c, 0.909) * ((c > 0 ? nf : nb) + lift)];
  };

  // the three locks before each cheek, swept back from the temple to lie along the hood's edge
  const LOCKS = [[0.066, 0.05, 0.15], [0.071, 0.028, 0.19], [0.058, 0.066, 0.1]], LAID = [[0.0775, 0.03, 0.14, 0.05], [0.0785, 0.008, 0.17, 0.034], [0.0735, 0.049, 0.085, 0.052]];
  const swept = ([x, y, z]) => {
    const side = Math.sign(x), far = LOCKS.map(([lx, lz, len]) => { const t = clamp((1.68 - y) / len, 0, 1); return Math.hypot(Math.abs(x) - lx + 0.006 * t * t, z - 0.004 - lz - 0.012 * t) + Math.max(0, (1.68 - y) / len - 1.1); }), n = far.indexOf(Math.min(...far));
    const [lx, lz, len] = LOCKS[n], [nx, nz, nl, go] = LAID[n], t = clamp((1.68 - y) / len, 0, 1), dx = Math.abs(x) - (lx - 0.006 * t * t), dz = z - 0.004 - (lz + 0.012 * t);
    return [side * (nx - 0.014 * t * t + dx * 0.6), 1.694 - nl * t, 0.004 + nz - go * Math.sin(t * 1.5) + dz * 1.5];
  };

  /** Find the hood in a hero, and return what sets it: 0 the room's own, 1 blown back. */
  window.LAP_HOOD = (hero) => {
    const parts = [];
    hero.traverse((o) => {
      const g = o.isSkinnedMesh && o.geometry; if (!g || !g.attributes.aRest || !g.attributes.aMat || !g.attributes.aMsk) return;
      const rest = g.attributes.aRest, mat = g.attributes.aMat, msk = g.attributes.aMsk, pos = g.attributes.position, nor = g.attributes.normal, on = [], skin = [];
      for (let i = 0; i < rest.count; i++) {
        const p = [rest.getX(i), rest.getY(i), rest.getZ(i)], m = Math.round(mat.getX(i)); if (p[1] < 1.47 || Math.abs(p[0]) > 0.16 || Math.abs(p[2]) > 0.2) continue;
        if (m <= 1) on.push([i, p, back(p)]); else if (m === 5) on.push([i, p, swept(p)]); if (m > 1) skin.push([i, msk.getX(i), msk.getY(i)]);
      }
      if (!on.length) return;
      const set = new Set(on.map((v) => v[0])), index = g.index.array, tri = []; for (let k = 0; k < index.length; k += 3) if (set.has(index[k]) || set.has(index[k + 1]) || set.has(index[k + 2])) tri.push(k);
      parts.push({ on, skin, set, tri, index, pos, nor, msk, was: nor.array.slice() });
    });
    if (!parts.length) throw new Error('hood.js: the hero has no hood');
    let now = 0;
    return (k) => {
      if (k === now) return; now = k;
      for (const { on, skin, set, tri, index, pos, nor, msk, was } of parts) {
        for (const [i, a, b] of on) pos.setXYZ(i, lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k));
        for (const [i, ao, deep] of skin) { msk.setX(i, lerp(ao, 1, 0.8 * k)); msk.setY(i, deep * (1 - 0.95 * k)); } // a face in the open gets the sky and the sun
        nor.array.set(was);
        if (k > 0) {
          const P = pos.array, N = nor.array, sum = new Map(); for (const i of set) sum.set(i, [0, 0, 0]);
          for (const t of tri) { const [a, b, c] = [index[t] * 3, index[t + 1] * 3, index[t + 2] * 3], u = [P[c] - P[b], P[c + 1] - P[b + 1], P[c + 2] - P[b + 2]], v = [P[a] - P[b], P[a + 1] - P[b + 1], P[a + 2] - P[b + 2]], n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; for (const q of [a, b, c]) { const s = sum.get(q / 3); if (s) { s[0] += n[0]; s[1] += n[1]; s[2] += n[2]; } } }
          for (const [i, s] of sum) { const l = Math.hypot(...s) || 1; N[i * 3] = s[0] / l; N[i * 3 + 1] = s[1] / l; N[i * 3 + 2] = s[2] / l; }
        }
        pos.needsUpdate = nor.needsUpdate = msk.needsUpdate = true;
      }
    };
  };
})();
