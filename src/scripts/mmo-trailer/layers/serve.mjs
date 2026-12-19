// Serves a built room to the recorder's browser and writes what the page posts.
//   POST /__mmo/put?path=<a/b.png>  body: the file, under `out`
//   GET  /__mmo/time                the wall clock (the page's own is the fixed one)
//   GET  /__mmo/out/<a/b.png>       a file already written
import { createServer } from 'node:http';
import { createReadStream, existsSync, mkdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, extname, join, normalize, resolve, sep } from 'node:path';

const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'application/javascript; charset=utf-8', '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.wasm': 'application/wasm',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.ico': 'image/x-icon',
  '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.wav': 'audio/wav', '.txt': 'text/plain; charset=utf-8',
};
const inside = (root, p) => { const f = resolve(root, '.' + normalize('/' + p)); return f === root || f.startsWith(root + sep) ? f : null; };

/** @returns {Promise<{url: string, close: () => void}>} on a free port of 127.0.0.1 */
export function serve(dir, out) {
  const s = createServer((req, res) => {
    const url = new URL(req.url, 'http://x');
    if (url.pathname === '/__mmo/time') { res.writeHead(200, { 'Cache-Control': 'no-store' }); return res.end(String(Date.now())); }
    if (url.pathname === '/__mmo/blank') { res.writeHead(200, { 'Content-Type': 'text/html' }); return res.end('<!doctype html><title>layers</title>'); }
    if (url.pathname === '/__mmo/put' && req.method === 'POST') {
      const f = inside(out, url.searchParams.get('path') ?? ''), c = [];
      req.on('data', (d) => c.push(d));
      req.on('end', () => {
        try { if (!f) throw new Error('outside the output folder'); mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, Buffer.concat(c)); res.writeHead(204); res.end(); } catch (e) { res.writeHead(500); res.end(String(e)); }
      });
      return undefined;
    }
    const saved = url.pathname.startsWith('/__mmo/out/');
    let f = inside(saved ? out : dir, decodeURIComponent(saved ? url.pathname.slice(11) : url.pathname));
    if (f && existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html');
    if (!f || !existsSync(f)) { res.writeHead(404); return res.end('not found'); }
    res.writeHead(200, { 'Content-Type': TYPES[extname(f).toLowerCase()] ?? 'application/octet-stream', 'Content-Length': statSync(f).size, 'Cache-Control': /-[\w-]{8,}\.\w+$/.test(f) && !saved ? 'public, max-age=31536000, immutable' : 'no-store' });
    return createReadStream(f).pipe(res);
  });
  return new Promise((ok) => { s.listen(0, '127.0.0.1', () => ok({ url: `http://127.0.0.1:${s.address().port}`, close: () => { s.closeAllConnections(); s.close(); } })); });
}
