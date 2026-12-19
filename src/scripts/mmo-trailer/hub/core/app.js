// The page: builds a shot's modules once, then renders the frames it was asked
// for and posts each one to render.mjs.
import * as THREE from 'three';
import './chunks.js';
import { cameraTrack } from './camera.js';
import { hub, patch } from './chunks.js';
import { Pipeline } from './pipeline.js';
import { clamp, fbm, lerp, noise2, rng, smooth } from './rng.js';
import { SKIES, SUNS, sunVector } from './sky.js';
import { heightAt } from './ground.js';

const modules = import.meta.glob('../modules/*/index.js');
const shots = import.meta.glob('../shots/*.js');

const post = (path, body, headers) => fetch('/__hub/' + path, { method: 'POST', body, headers });
const log = (...a) => post('log', a.map((x) => (typeof x === 'string' ? x : JSON.stringify(x))).join(' '));
for (const k of ['error', 'warn']) {
  const was = console[k].bind(console);
  console[k] = (...a) => { was(...a); log(k + ': ' + a.map(String).join(' ').slice(0, 3000)); };
}

const preset = (table, v, what) => {
  const name = typeof v === 'string' ? v : v?.base ?? 'day';
  if (!table[name]) throw new Error(`no ${what} called ${name}`);
  return { ...table[name], ...(typeof v === 'object' ? v : {}) };
};

async function load(job) {
  const path = `../shots/${job.shot}.js`;
  if (!shots[path]) throw new Error(`no shot ${job.shot}; there are: ${Object.keys(shots).map((p) => p.slice(9, -3)).join(', ')}`);
  const shot = (await shots[path]()).default;
  const look = preset(SKIES, job.sky ?? shot.sky, 'sky');
  const sun = preset(SUNS, job.sun ?? shot.sun, 'sun');
  sun.dir = sunVector(sun);
  const scene = new THREE.Scene();
  const ctx = {
    THREE, hub, patch, rng, noise2, fbm, clamp, lerp, smooth, heightAt,
    shot, look, sun, frames: shot.frames ?? job.timeline?.frames ?? 180, start: job.timeline?.start ?? 0,
    camera: cameraTrack(job.camera ?? shot.camera),
    parts: {}, // what each module's build returned, by name, in the order of the list
    log,
  };
  const live = [];
  const hidden = job.hide ?? [];
  const list = (shot.modules ?? []).map((m) => (typeof m === 'string' ? { name: m } : m));
  if (!job.sky_off && !list.some((m) => m.name === 'sky')) list.unshift({ name: 'sky' });
  for (const { name, ...options } of list) {
    if (hidden.includes(name) || (job.sky_off && name === 'sky')) continue;
    const find = modules[`../modules/${name}/index.js`];
    if (!find) throw new Error(`no module ${name}`);
    const t = performance.now(), mod = (await find()).default;
    const root = new THREE.Group(); root.name = name; scene.add(root);
    const mine = { ...ctx, options };
    ctx.parts[name] = mine.parts[name] = await mod.build(root, mine);
    if (mod.update) live.push((f) => mod.update(f, mine));
    log(`built ${name} in ${Math.round(performance.now() - t)} ms`);
  }
  return { shot, scene, ctx, live, look, sun };
}

async function main() {
  const job = await (await fetch('/__hub/job')).json();
  const { shot, scene, ctx, live, look, sun } = await load(job);
  const pipe = new Pipeline(job);
  const gl = pipe.renderer.getContext(), info = gl.getExtension('WEBGL_debug_renderer_info');
  log('gpu: ' + (info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : '?'));
  ctx.renderer = pipe.renderer;
  const L = shot.lens;
  const focusAt = (f, cam) => {
    const v = typeof L.focus === 'function' ? L.focus(f) : L.focus;
    if (typeof v === 'number') return v;
    const d = new THREE.Vector3(...v).sub(cam.p);
    return Math.max(0.1, d.dot(new THREE.Vector3(0, 0, -1).applyQuaternion(cam.q)));
  };
  const opts = {
    samples: job.samples, shutter: job.shutter ?? shot.shutter ?? 0.5, pass: job.pass, keep: job.keep, alpha: job.alpha, black: job.black,
    bloom: job.bloom, haze: job.haze, sharp: shot.sharp ?? 0.35, look, sun, start: ctx.start,
    near: shot.near ?? 0.1, far: shot.far ?? 6000,
    lens: L && L.aperture && !job.nolens ? (f, cam) => ({ aperture: L.aperture, focus: focusAt(f, cam) }) : null,
    shadow: { near: 45, far: 400, ground: heightAt, ...shot.shadow },
  };
  const cams = [];
  for (const f of job.list) {
    if (job.pass === 'camera') {
      const c = ctx.camera(f);
      cams.push({ p: c.p.toArray(), q: c.q.toArray(), fov: c.fov });
      continue;
    }
    const t = performance.now();
    const px = await pipe.frame(scene, f, opts, ctx.camera, (ff, i, n) => { ctx.sample = i; ctx.samples = n; for (const u of live) u(ff); });
    let body = px, kind = job.pass === 'depth' ? 'grey16' : 'rgba8';
    if (job.jpeg && job.pass === 'beauty') {
      const cv = new OffscreenCanvas(job.width, job.height);
      cv.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(px.buffer), job.width, job.height), 0, 0);
      body = await cv.convertToBlob({ type: 'image/jpeg', quality: 0.95 }); kind = 'jpeg';
    }
    await post('frame?i=' + f, body, { 'content-type': 'application/octet-stream', 'x-kind': kind });
    const g = pipe.renderer.info.render;
    log(`frame ${f}: ${Math.round(performance.now() - t)} ms, ${(g.triangles / 1e6).toFixed(0)}M triangles, ${g.calls} draws`);
  }
  if (job.pass === 'camera') await post('camera', JSON.stringify({ fps: 30, width: job.width, height: job.height, frames: cams }));
  await post('done', '');
}

main().catch((e) => post('fail', String(e?.stack ?? e)));
