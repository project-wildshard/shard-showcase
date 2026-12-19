// Renders the reel's sound sources from the rooms' own audio code, offline and
// in one browser: the score (score.js on Pine Hollow's instruments) and, per
// room, a stem of its effects at the beats edit.json gives them.
//
// A room is only read: its Vite serves its source from here with the cache in
// our own folder, and the page and the cue list come from memory.
import { execFile } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { promisify } from 'node:util';

const HERE = dirname(fileURLToPath(import.meta.url));
const SESSION = 'showcase-reel';

// never the sync kind: this process is also the server the page loads from
const run = promisify(execFile);
export const ab = async (...a) => (await run('agent-browser', ['--session', SESSION, ...a], { timeout: 280_000, maxBuffer: 1 << 26 })).stdout;

/** every body POSTed to `/reel/out/<name>` lands in `out/<name>` */
export function receive(req, res, out) {
  const parts = [];
  req.on('data', (d) => parts.push(d));
  req.on('end', () => { writeFileSync(join(out, req.url.split('/').pop()), Buffer.concat(parts)); res.end('ok'); });
}

async function serveRoom(roomDir, cache, out, files) {
  const at = createRequire(join(roomDir, 'package.json')).resolve('vite');
  const vite = await import(pathToFileURL(at).href);
  const server = await vite.createServer({
    root: roomDir, configFile: false, envFile: false, cacheDir: cache, logLevel: 'error', appType: 'custom',
    define: { __BUILD_COMMIT__: '"reel"', __BUILD_DIRTY__: 'false' },
    server: { host: '127.0.0.1', port: 0, hmr: false, watch: null, fs: { strict: false } },
    plugins: [{
      name: 'reel',
      configureServer(s) {
        s.middlewares.use((req, res, next) => {
          const path = req.url.split('?')[0];
          if (req.method === 'POST' && path.startsWith('/reel/out/')) return receive(req, res, out);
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

const page = (src) => `<!doctype html><meta charset=utf8><title>reel</title><script type=module src="${src}"></script>`;

const value = (raw) => { const j = JSON.parse(raw); return j.data?.result ?? j.result ?? null; };

/** runs `call` on the page once `fn` exists there, and returns what it resolves to; polled, as a
 * render outlasts the browser's 30 s limit on one evaluation */
export async function drive(url, fn, call) {
  await ab('open', url);
  await ab('wait', '--fn', `typeof window.${fn} === 'function'`);
  await ab('eval', `window.done = null; Promise.resolve(${call}).then((r) => { window.done = { r }; }, (e) => { window.done = { e: String(e && e.stack || e) }; }); 1`);
  for (const t0 = Date.now(); Date.now() - t0 < 600_000;) {
    const got = value(await ab('eval', 'JSON.stringify(window.done)', '--json'));
    const d = got && JSON.parse(got);
    if (d?.e) throw new Error(d.e);
    if (d) return typeof d.r === 'string' ? JSON.parse(d.r) : d.r;
    await new Promise((ok) => { setTimeout(ok, 500); });
  }
  throw new Error(`${call} did not finish in ten minutes`);
}

/**
 * @param {object} edit edit.json
 * @param {string} rooms the folder of clean rooms
 * @param {string} out where the stems go: score.f32 (stereo float) and <zone>.wav
 * @param {string[]} only names to render ('score' or a zone); all when empty
 */
export async function renderSound(edit, rooms, out, only = []) {
  const want = (n) => !only.length || only.includes(n);
  try {
    if (want('score')) {
      const { server, url } = await serveRoom(join(rooms, edit.rooms.pine), join(out, 'vite-score'), out, { '/reel/': page(`/@fs${HERE}/score.js`) });
      try { console.log('score', JSON.stringify(await drive(`${url}/reel/`, 'renderScore', `window.renderScore('/reel/out/score.f32')`))); } finally { await server.close(); }
    }
    for (const [zone, dir] of Object.entries(edit.rooms)) {
      if (!want(zone)) continue;
      const cues = [];
      let b = 0;
      for (const s of edit.shots) {
        if (s.zone === zone) for (const [at, sfx, gain = 1, pm = 1] of s.sfx ?? []) cues.push({ at: b + at, sfx, gain, pm });
        b += s.beats;
      }
      const cuts = JSON.stringify({ bpm: edit.bpm, edits: { reel: { bpm: edit.bpm, beats: edit.beats, music: [], cues } } });
      const { server, url } = await serveRoom(join(rooms, dir), join(out, `vite-${zone}`), out, { '/reel/': page('/tools/media/trailer/audio.ts'), '/reel/cuts.json': cuts });
      try {
        const r = await drive(`${url}/reel/`, 'renderEdit', `window.renderEdit('reel', '/reel/out/${zone}.wav')`);
        console.log(zone, JSON.stringify(r));
        if (r.missing?.length) throw new Error(`${zone}: the game has no effect called ${r.missing.join(', ')}`);
      } finally { await server.close(); }
    }
  } finally { try { await ab('close'); } catch { /* already gone */ } }
}
