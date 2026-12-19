#!/usr/bin/env node
// The hub's frame renderer. See README.md.
//   node src/scripts/mmo-trailer/hub/render.mjs <shot> [--frames 0-179] [options]
import { execFile } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs, promisify } from 'node:util';
import { createServer } from 'vite';
import { png } from './core/png.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const repo = resolve(here, '../../../..');
const run = promisify(execFile);

const { values: o, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    frames: { type: 'string' }, every: { type: 'string', default: '1' }, out: { type: 'string' },
    camera: { type: 'string' }, 'write-camera': { type: 'string' },
    size: { type: 'string', default: '1920x1080' }, samples: { type: 'string' }, draft: { type: 'boolean' },
    pass: { type: 'string', default: 'beauty' }, mask: { type: 'string' }, only: { type: 'string' }, hide: { type: 'string' },
    alpha: { type: 'boolean' }, black: { type: 'boolean' }, png: { type: 'boolean' },
    'no-sky': { type: 'boolean' }, 'no-haze': { type: 'boolean' }, 'no-bloom': { type: 'boolean' }, 'no-lens': { type: 'boolean' },
    shutter: { type: 'string' }, sun: { type: 'string' }, sky: { type: 'string' },
    session: { type: 'string' }, quiet: { type: 'boolean' }, help: { type: 'boolean' },
  },
});
const shot = positionals[0];
if (!shot || o.help) {
  console.log(readFileSync(join(here, 'README.md'), 'utf8').split('## Render')[1].split('\n## ')[0].trim());
  process.exit(shot ? 0 : 1);
}

const names = (s) => (s ? s.split(',').map((x) => x.trim()).filter(Boolean) : null);
const timeline = JSON.parse(readFileSync(join(here, '../timeline.json'), 'utf8')).shots.find((s) => s.name === shot);
const camera = o.camera ? JSON.parse(readFileSync(resolve(o.camera), 'utf8')) : null;
const last = (camera?.frames.length ?? (timeline ? timeline.end - timeline.start : 180)) - 1;
const [a, b = a] = (o.frames ?? `0-${last}`).split('-').map(Number);
const list = [];
for (let f = a; f <= b; f += Number(o.every)) list.push(f);
const [width, height] = (o.draft ? '960x540' : o.size).split('x').map(Number);
const pass = o['write-camera'] ? 'camera' : o.mask ? 'mask' : o.pass;
if (!['beauty', 'mask', 'depth', 'camera'].includes(pass)) throw new Error('--pass is beauty, mask or depth');
if (pass === 'mask' && !o.mask) throw new Error('--pass mask needs --mask <module>');
const alpha = Boolean(o.alpha || o['no-sky'] || (o.only && !o.black));
const job = {
  shot, list, width, height, pass, camera,
  samples: o.draft ? 8 : o.samples ? Number(o.samples) : undefined, alpha, black: Boolean(o.black), jpeg: !alpha && !o.black && !o.png,
  keep: names(o.mask ?? o.only), hide: names(o.hide), sky_off: Boolean(o['no-sky'] || o.alpha || o.only || o.black),
  haze: !o['no-haze'], bloom: !o['no-bloom'], nolens: Boolean(o['no-lens']),
  shutter: o.shutter === undefined ? undefined : Number(o.shutter), sun: o.sun, sky: o.sky,
  timeline: timeline && { start: timeline.clock ?? timeline.start, frames: timeline.end - timeline.start },
};
const out = resolve(o.out ?? join(repo, 'tmp/mmo-trailer/hub', shot + (pass === 'beauty' ? '' : '-' + pass)));
if (pass !== 'camera') mkdirSync(out, { recursive: true });

let finish;
const finished = new Promise((ok, bad) => { finish = { ok, bad }; });
const read = (req) => new Promise((ok) => { const c = []; req.on('data', (d) => c.push(d)); req.on('end', () => ok(Buffer.concat(c))); });
finished.catch(() => {}); // it may fail before anyone waits on it
let done = 0;
const t0 = performance.now();

const plugin = {
  name: 'hub',
  configureServer(server) {
    server.middlewares.use('/__hub', async (req, res) => {
      const url = new URL(req.url, 'http://x'), body = await read(req);
      if (url.pathname === '/job') { res.setHeader('content-type', 'application/json'); res.end(JSON.stringify(job)); return; }
      if (url.pathname === '/frame') {
        const kind = req.headers['x-kind'], name = url.searchParams.get('i').padStart(5, '0');
        writeFileSync(join(out, name + (kind === 'jpeg' ? '.jpg' : '.png')), kind === 'jpeg' ? body : png(width, height, kind, body));
        done++;
      } else if (url.pathname === '/camera') {
        mkdirSync(dirname(resolve(o['write-camera'])), { recursive: true });
        writeFileSync(resolve(o['write-camera']), body);
      } else if (url.pathname === '/log') { if (!o.quiet || /^(error|warn)/.test(String(body))) console.log(String(body)); }
      else if (url.pathname === '/done') finish.ok();
      else if (url.pathname === '/fail') finish.bad(new Error(String(body)));
      res.end('ok');
    });
  },
};

// rooms are read-only copies (lane brief): a module may import '@room/sky-reach/...'
const rooms = join(repo, 'tmp/mmo-trailer/rooms');
const three = join(repo, 'node_modules/three');
const server = await createServer({
  root: here, configFile: false, logLevel: 'error', appType: 'spa', plugins: [plugin],
  cacheDir: join(repo, 'tmp/mmo-trailer/hub/.vite'),
  resolve: {
    dedupe: ['three'],
    alias: [
      { find: /^@room\/([a-z-]+)\//, replacement: rooms + '/$1/src/' },
      { find: /^three$/, replacement: join(three, 'build/three.module.js') },
      { find: /^three\/addons\//, replacement: join(three, 'examples/jsm') + '/' },
    ],
  },
  optimizeDeps: { noDiscovery: true, include: [] },
  server: { port: 0, host: '127.0.0.1', hmr: false, watch: null, fs: { allow: [repo] } },
});
await server.listen();
const url = `http://127.0.0.1:${server.httpServer.address().port}/`;
const session = o.session ?? process.env.HUB_SESSION ?? 'mmo-hub-' + process.pid;
const env = { ...process.env, AGENT_BROWSER_SESSION: session };
delete env.AGENT_BROWSER_INIT_SCRIPTS;
const ab = (...args) => run('agent-browser', args, { env, timeout: 60000 });

// the browser closes itself after two quiet minutes: keep asking it something
const ping = setInterval(() => ab('get', 'url').catch(() => {}), 25000);
let code = 0;
try {
  if (!existsSync(join(here, 'index.html'))) throw new Error('index.html is missing');
  await ab('open', url);
  await finished;
  const s = (performance.now() - t0) / 1000;
  console.log(pass === 'camera' ? `camera: ${resolve(o['write-camera'])}` : `${done} frames in ${s.toFixed(0)} s: ${out}`);
} catch (e) { console.error(String(e?.stack ?? e)); code = 1; }
clearInterval(ping);
await ab('close').catch(() => {});
await server.close();
process.exit(code);
