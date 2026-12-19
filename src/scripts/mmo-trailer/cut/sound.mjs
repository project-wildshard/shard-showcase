// Renders the games' own effects, each one alone, through that game's own sound code in one browser: kit.json says
// which. A room is only read: its Vite serves its source from here with the cache in our own folder, and the page
// and the cue list come from memory. world.py puts the sounds on frames, so moving one never needs the browser.
import { execFile } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { promisify } from 'node:util';

const HERE = dirname(fileURLToPath(import.meta.url)), SESSION = `mmo-cut-${process.pid}`, LEAD = 0.25; // LEAD: seconds of quiet before a sound, which are cut off again

// never the sync kind: this process is also the server the page loads from
const run = promisify(execFile);
export const ab = async (...a) => (await run('agent-browser', ['--session', SESSION, ...a], { timeout: 280_000, maxBuffer: 1 << 26 })).stdout;

/** every body POSTed to `.../<name>` lands in `out/<name>` */
export function receive(req, res, out) {
  const parts = [];
  req.on('data', (d) => parts.push(d));
  req.on('end', () => { writeFileSync(join(out, req.url.split('/').pop()), Buffer.concat(parts)); res.end('ok'); });
}

const value = (raw) => { const j = JSON.parse(raw); return j.data?.result ?? j.result ?? null; };
let jobs = 0;
/** runs `call` on the page once `fn` exists there, and returns what it resolves to; polled, as a render outlasts
 * the browser's 30 s limit on one evaluation. `stay` keeps the page that is open. Each call has a number, as the page
 * before can still be there for a moment and answer that its own job is done. */
export async function drive(url, fn, call, stay = false) {
  const job = ++jobs, start = () => ab('eval', `window.job = ${job}; window.done = null; Promise.resolve(${call}).then((r) => { window.done = { r }; }, (e) => { window.done = { e: String(e && e.stack || e) }; }); 1`);
  const ready = async () => { for (let k = 0; ; k++) try { return await ab('wait', '--fn', `typeof window.${fn} === 'function'`); } catch (e) { if (k === 3) throw e; } }; // one wait is 25 s, and a room's first load on a busy Mac can be longer
  if (!stay) { await ab('open', `${url}?job=${job}`); await ab('wait', '--fn', `location.search === '?job=${job}'`); await ready(); }
  await start();
  let missed = 0;
  for (const t0 = Date.now(); Date.now() - t0 < 900_000;) {
    let got; // a poll only looks, so one that gets no answer is asked again
    try { got = value(await ab('eval', 'JSON.stringify({ job: window.job ?? 0, done: window.done })', '--json')); missed = 0; } catch (e) { if (++missed > 10) throw e; }
    const { job: whose, done: d } = got ? JSON.parse(got) : { job };
    if (whose !== job) { await ready(); await start(); continue; }
    if (d?.e) throw new Error(d.e);
    if (d) return typeof d.r === 'string' ? JSON.parse(d.r) : d.r;
    await new Promise((ok) => { setTimeout(ok, 400); });
  }
  throw new Error(`${call} did not finish in fifteen minutes`);
}

async function serveRoom(roomDir, cache, out, files) {
  const at = createRequire(join(roomDir, 'package.json')).resolve('vite');
  const vite = await import(pathToFileURL(at).href);
  const server = await vite.createServer({
    root: roomDir, configFile: false, envFile: false, cacheDir: cache, logLevel: 'error', appType: 'custom',
    define: { __BUILD_COMMIT__: '"mmo"', __BUILD_DIRTY__: 'false' },
    server: { host: '127.0.0.1', port: 0, hmr: false, watch: null, fs: { strict: false } },
    plugins: [{
      name: 'mmo',
      configureServer(s) {
        s.middlewares.use((req, res, next) => {
          const path = req.url.split('?')[0];
          if (req.method === 'POST' && path.startsWith('/mmo/out/')) return receive(req, res, out);
          if (!(path in files)) return next();
          res.setHeader('content-type', path.endsWith('.json') ? 'application/json' : 'text/html');
          return res.end(files[path]);
        });
      },
    }],
  });
  await server.listen();
  return { server, url: `http://127.0.0.1:${server.httpServer.address().port}` };
}
// the games draw their noise and small differences from Math.random: seeded here, so the same files give the same film
const SEEDED = `<!doctype html><meta charset=utf8><title>mmo</title><script>{ let s = 2027; Math.random = () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }</script>`;
const page = (src) => `${SEEDED}<script type=module src="${src}"></script>`;

// Pine Hollow's trailer page always plays the forest under its effects, so it gets a page of its own, with the same
// engine and the forest silent. It answers to the same call.
const PINE = `import { AudioEngine } from '/src/audio/audio.ts';
window.renderEdit = async (id, post) => {
  const e = (await (await fetch('./cuts.json')).json()).edits[id], SR = 48000, ctx = new OfflineAudioContext(2, SR * e.beats, SR), audio = AudioEngine.offline(ctx);
  audio.setVolumes({ master: 1, sfx: 1, music: 0, ambience: 0 });
  audio.setListener({ x: 0, y: 0, z: 0 }, { x: 0, y: 0, z: -1 }, { x: 0, y: 1, z: 0 });
  for (const c of e.cues) audio.play(c.sfx, { volume: c.gain, delay: c.at, pitch: c.pm });
  const buf = await ctx.startRendering(); audio.dispose();
  const out = new Int16Array(22 + buf.length * 2); for (const c of [0, 1]) { const x = buf.getChannelData(c); for (let i = 0; i < x.length; i++) out[22 + i * 2 + c] = Math.max(-1, Math.min(1, x[i])) * 32767; }
  await fetch(post, { method: 'POST', body: new Blob([out.buffer]) });
  return JSON.stringify({});
};`;

/**
 * @param {Record<string, string>} dirs each room's folder name, from edit.json
 * @param {string} rooms the folder of clean rooms
 * @param {string} out where the sounds go: <room>-<effect>-<take>.f32, stereo float at 48 kHz, starting at the sound
 * @param {string[]} only rooms to render; all when empty
 */
export async function renderKit(dirs, rooms, out, only = []) {
  const kit = JSON.parse(readFileSync(join(HERE, 'kit.json'), 'utf8'));
  out = resolve(out); mkdirSync(out, { recursive: true }); // Vite would take a relative cache folder to be inside the room
  try {
    for (const [room, dir] of Object.entries(dirs)) {
      if (only.length && !only.includes(room)) continue;
      const list = Object.entries(kit[room]).flatMap(([sfx, n]) => Array.from({ length: n[0] ?? n }, (_, i) => ({ sfx, i, pm: n[i + 1] ?? 1 })));
      const files = { '/mmo/': room === 'pine' ? `${SEEDED}<script type=module>${PINE}</script>` : page('/tools/media/trailer/audio.ts') };
      const { server, url } = await serveRoom(join(rooms, dir), join(out, `vite-${room}`), out, files);
      try {
        // one render for each sound: some engines forget a cue when they are given a later one
        for (const [k, c] of list.entries()) {
          files['/mmo/cuts.json'] = JSON.stringify({ bpm: 60, edits: { mmo: { bpm: 60, beats: kit.gap, music: [], cues: [{ at: LEAD, sfx: c.sfx, gain: 0.8, pm: c.pm }] } } });
          const r = await drive(`${url}/mmo/`, 'renderEdit', `window.renderEdit('mmo', '/mmo/out/one.wav')`, k > 0);
          if (r.missing?.length) throw new Error(`${room}: the game has no effect called ${c.sfx}`);
          const pcm = readFileSync(join(out, 'one.wav')).subarray(44), all = new Float32Array(pcm.length / 2); let top = 0;
          for (let i = 0; i < all.length; i++) { all[i] = pcm.readInt16LE(i * 2) / 32768; top = Math.max(top, Math.abs(all[i])); }
          if (top < 0.003) throw new Error(`${room}: ${c.sfx} came out silent`);
          writeFileSync(join(out, `${room}-${c.sfx}-${c.i}.f32`), Buffer.from(all.slice(LEAD * 96000).buffer));
        }
      } finally { await server.close(); }
      console.log(`${room}: ${list.length} sounds`);
    }
  } finally { try { await ab('close'); } catch { /* already gone */ } }
}
