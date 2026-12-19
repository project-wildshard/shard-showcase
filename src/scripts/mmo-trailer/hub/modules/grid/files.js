// The recorded layers, read while the frames are drawn. A frame is drawn
// without a pause, so the next few are fetched ahead of it.
import * as THREE from 'three';
import timeline from '../../../timeline.json?url';

const ROOT = timeline.replace(/\/src\/scripts\/.*$/, '');
export const LAYERS = ROOT + '/tmp/mmo-trailer/mt3/layers';
export const json = async (path) => { const r = await fetch(`${LAYERS}/${path}`); if (!r.ok || !/json/.test(r.headers.get('content-type') ?? '')) throw new Error('not recorded: ' + path); return r.json(); };
export const picture = async (path) => {
  const r = await fetch(`${LAYERS}/${path}`); if (!r.ok || !/image/.test(r.headers.get('content-type') ?? '')) throw new Error('not recorded: ' + path);
  return createImageBitmap(await r.blob(), { colorSpaceConversion: 'none', premultiplyAlpha: 'none', imageOrientation: 'flipY' });
};
export const texture = (image, smooth) => {
  const t = new THREE.Texture(image); t.flipY = false; t.generateMipmaps = false; t.minFilter = t.magFilter = smooth ? THREE.LinearFilter : THREE.NearestFilter; t.needsUpdate = true; return t;
};

const AHEAD = 5;
/** pictures of numbered frames: get(n) is there at once for the frames render.mjs was asked for, in their order */
export async function reel(paths, skip = () => false, ahead = AHEAD) {
  const { list } = await (await fetch('/__hub/job')).json(), have = new Map(); let failed = null;
  const want = (f) => { if (have.has(f) || skip(f)) return undefined; const slot = {}; have.set(f, slot); return slot.coming = Promise.all(paths.map((p) => picture(p(f)))).then((v) => { slot.pictures = v; }).catch((e) => { failed = e; }); };
  const frame = (f) => list.includes(f) ? f : list.reduce((a, b) => (Math.abs(b - f) < Math.abs(a - f) ? b : a));
  await Promise.all(list.slice(0, ahead).map(want)); if (failed) throw failed;
  const get = (f) => {
    const n = frame(Math.round(f)), k = list.indexOf(n);
    for (let i = 1; i < ahead; i++) if (list[k + i] !== undefined) want(list[k + i]);
    for (const [old, slot] of have) if (list.indexOf(old) < k) { slot.pictures?.forEach((p) => p.close()); have.delete(old); }
    if (failed) throw failed;
    const got = have.get(n); if (got && !got.pictures) throw new Error(`frame ${n} was not read in time`);
    return got?.pictures ?? null;
  };
  /** waits for a frame's pictures (ctx.before in core/app.js) */
  get.ready = async (f) => { const n = frame(Math.round(f)); want(n); await have.get(n)?.coming; };
  return get;
}

/** the recorded top view of a zone as heights on a 1 m grid: at(x, z) from its middle; NaN where there is no land */
export async function ground(zone) {
  const [image, cam] = await Promise.all([picture(`top/${zone}/depth/00000.png`), json(`top/${zone}/camera.json`)]), w = image.width, h = image.height, N = 500;
  const cx = new OffscreenCanvas(w, h).getContext('2d', { willReadFrequently: true, colorSpace: 'srgb' }); cx.drawImage(image, 0, 0); const a = cx.getImageData(0, 0, w, h).data;
  const c = cam.frames[0], t = Math.tan(c.fov * Math.PI / 360), grid = new Float32Array(N * N).fill(Infinity);
  for (let v = 0; v < h; v++) for (let u = 0; u < w; u++) {
    const o = (v * w + u) * 4, d = (a[o] * 256 + a[o + 1]) / 12; if (!d || a[o + 2] < 128) continue;
    const x = ((u + 0.5) / w * 2 - 1) * t * w / h * d + N / 2, z = -((v + 0.5) / h * 2 - 1) * t * d + N / 2; if (x < 0 || z < 0 || x >= N || z >= N) continue; // bottom row first
    const k = Math.floor(z) * N + Math.floor(x); grid[k] = Math.min(grid[k], c.p[1] - d);
  }
  const at = (x, z) => { const i = Math.min(N - 1, Math.max(0, Math.floor(x + N / 2))), j = Math.min(N - 1, Math.max(0, Math.floor(z + N / 2))), y = grid[j * N + i]; return y === Infinity ? NaN : y; };
  /** the ground under whatever grows there: the lowest within r metres */
  const low = (x, z, r = 3) => { let y = Infinity; for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { const q = at(x + i, z + j); if (q < y) y = q; } return y === Infinity ? NaN : y; };
  return { at, low, camera: c };
}
