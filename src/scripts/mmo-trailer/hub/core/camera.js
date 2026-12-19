// A shot's camera at any frame, whole or between two: from keys in the shot,
// or from a camera file (docs: mmo-lane-brief.md, "Camera file").
import { Matrix4, Quaternion, Vector3 } from 'three';

const up = new Vector3(0, 1, 0);

/** Hermite through keys with uneven spacing; ends are at rest only if the shot says ease */
function track(keys, get, f) {
  const n = keys.length;
  if (n === 1) return get(keys[0]);
  // half a shutter before the first key and after the last, the move carries on
  for (const [end, dir] of [[0, 1], [n - 1, -1]]) {
    if ((keys[end].f - f) * dir <= 0) continue;
    const p = get(keys[end]);
    if (keys[end].rest || Math.abs(keys[end].f - f) > 1) return p;
    const q = track(keys, get, keys[end].f + dir * 0.5);
    return p.map((x, c) => x + (q[c] - x) * 2 * dir * (f - keys[end].f));
  }
  let i = 0;
  while (f > keys[i + 1].f) i++;
  const a = keys[i], b = keys[i + 1], h = b.f - a.f, t = (f - a.f) / h;
  const va = get(a), vb = get(b);
  const slope = (j) => {
    const k0 = keys[Math.max(0, j - 1)], k1 = keys[Math.min(n - 1, j + 1)];
    if (keys[j].rest) return va.map(() => 0);
    const p = get(k0), q = get(k1);
    return q.map((x, c) => (x - p[c]) / (k1.f - k0.f));
  };
  const ma = slope(i), mb = slope(i + 1), t2 = t * t, t3 = t2 * t;
  return va.map((x, c) => (2 * t3 - 3 * t2 + 1) * x + (t3 - 2 * t2 + t) * h * ma[c]
    + (3 * t2 - 2 * t3) * vb[c] + (t3 - t2) * h * mb[c]);
}

const sway = (f, s) => Math.sin(f * 0.041 + s) * 0.6 + Math.sin(f * 0.093 + s * 2.7) * 0.3 + Math.sin(f * 0.17 + s * 5.1) * 0.1;

/** returns at(f) -> { p: Vector3, q: Quaternion, fov } */
export function cameraTrack(spec) {
  if (spec.frames) {
    const list = spec.frames;
    return (f) => {
      const x = Math.min(Math.max(f, -1), list.length), i = Math.min(Math.max(Math.floor(x), 0), list.length - 2), t = x - i;
      const a = list[Math.max(i, 0)], b = list[Math.max(i, 0) + 1] ?? a;
      return {
        p: new Vector3(...a.p).lerp(new Vector3(...b.p), t),
        q: new Quaternion(...a.q).slerp(new Quaternion(...b.q), t),
        fov: a.fov + (b.fov - a.fov) * t,
      };
    };
  }
  // keys: [{ f, p: [x,y,z], look: [x,y,z], fov, rest? }], hand: metres of sway
  const { keys, hand = 0 } = spec;
  return (f) => {
    const p = new Vector3(...track(keys, (k) => k.p, f));
    const look = new Vector3(...track(keys, (k) => k.look, f));
    const fov = track(keys, (k) => [k.fov ?? 40], f)[0];
    if (hand) {
      p.x += sway(f, 1) * hand; p.y += sway(f, 2) * hand * 0.7; p.z += sway(f, 3) * hand;
      const d = p.distanceTo(look) * 0.12 * hand;
      look.x += sway(f, 4) * d; look.y += sway(f, 5) * d; look.z += sway(f, 6) * d;
    }
    return { p, q: new Quaternion().setFromRotationMatrix(new Matrix4().lookAt(p, look, up)), fov };
  };
}
