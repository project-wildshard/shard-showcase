import { defineConfig } from 'vite';
import { viteTmpRoot } from '../../../scripts/vite-tmp.mjs';

// The soundtrack page (tools/media/trailer/audio.html) on a dev server of its
// own: no HMR and its own cache, so it never disturbs other dev servers. The
// root is the repo, so audio.ts can import the game's audio modules.
// viteTmpRoot() keeps Vite's temp files in the repo's tmp/ (see README).
export default defineConfig({
  plugins: [viteTmpRoot()],
  base: './',
  root: new URL('../../..', import.meta.url).pathname,
  cacheDir: 'node_modules/.vite-media-audio',
  server: { host: '127.0.0.1', hmr: false },
});
