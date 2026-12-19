#!/usr/bin/env node
// The three-view fixture: proves kit/check.mjs and kit/readme.mjs on a small
// made-up library, and can be re-run by any later lane.
//
//   node docs/plans-jake/CLEANROOM-SAGA/support/media/three-view-fixture.mjs \
//     [--out tmp/media-fixture] [--keep]
//
// It builds a room-shaped folder in --out (a git repo of its own): the kit's
// check.mjs and readme.mjs, the floors template as floors.json, a shots.js
// with every still section at its floor, two `single` shots listed under
// "Single-view shots", 15 clips and the trailer's three files. Every still gets its three
// takes as flat colour JPEGs at the real sizes (portrait blue, landscape
// green, desktop orange). Then it runs:
//
//   1. readme.mjs: each shot's takes must sit on one line, p, l, d;
//   2. check.mjs on the whole library: must pass;
//   3. one break at a time, each restored after: check.mjs must fail and name
//      the still (a take deleted, a take at the wrong size, an old one-view
//      file left over, a single shot missing from the README, a README reason
//      that differs, a shot naming fewer views without `single`, a README
//      entry with no shot and no file), or the trailer file (the web copy
//      missing, the loop over its cap, the loop with sound, an old cut left);
//   4. a one-view still from tooling outside shots.js passes once the README
//      lists it as single, and fails once it does not.
//
// Exit 0 when every expectation holds. --keep leaves the fixture for a look
// (the zone README is what the GitHub preview in MV1 rendered).
// Needs Node 22+, ffmpeg, ffprobe and git.
import { mkdirSync, writeFileSync, readFileSync, copyFileSync, rmSync, existsSync, renameSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync, spawnSync } from 'node:child_process';

const HERE = dirname(fileURLToPath(import.meta.url));
const KIT = join(HERE, 'kit');
const args = process.argv.slice(2);
const opt = (n, d) => { const i = args.indexOf('--' + n); return i < 0 ? d : args[i + 1]; };
const OUT = resolve(opt('out', 'tmp/media-fixture'));
const KEEP = args.includes('--keep');
const FF = process.env.FFMPEG || 'ffmpeg';

rmSync(OUT, { recursive: true, force: true });
const TOOLS = join(OUT, 'tools/media'), MEDIA = join(OUT, 'docs/media');
mkdirSync(TOOLS, { recursive: true });
for (const f of ['check.mjs', 'readme.mjs']) copyFileSync(join(KIT, f), join(TOOLS, f));
copyFileSync(join(KIT, 'floors.template.json'), join(TOOLS, 'floors.json'));
writeFileSync(join(TOOLS, 'adapter.js'), 'window.MEDIA_ADAPTER = { views: { p: [402, 874, 2], l: [874, 402, 2], d: [1440, 900, 1] } };\n');

// ------------------------------------------------------------ the shot list
const FLOORS = JSON.parse(readFileSync(join(KIT, 'floors.template.json'), 'utf8'));
const shots = [];
for (const [sec, spec] of Object.entries(FLOORS.sections)) {
  if (spec.kind !== 'stills') continue;
  for (let i = 1; i <= spec.min; i++) {
    shots.push({ id: `${sec}/${sec}-${String(i).padStart(2, '0')}`, title: `${sec[0].toUpperCase() + sec.slice(1)} shot ${i}`,
      what: 'A flat colour block per take.', where: 'Nowhere; a fixture.', why: 'To prove the checker and the README rows.' });
  }
}
const SINGLE_TWO = 'The stick exists only on touch; desktop moves with keys.';
const SINGLE_ONE = 'The gamepad prompt is only drawn in the desktop layout.';
shots.push({ id: 'hud/touch-stick', title: 'The touch stick', views: ['p', 'l'], single: SINGLE_TWO,
  what: 'Two takes only.', where: 'Touch layouts.', why: 'A single-view shot with two views.' });
shots.push({ id: 'hud/pad-prompt', title: 'The pad prompt', views: ['d'], single: SINGLE_ONE,
  what: 'One take only.', where: 'Desktop.', why: 'A single-view shot with one view.' });
const writeShots = (list) => writeFileSync(join(TOOLS, 'shots.js'), '// fixture shot list\nconst MEDIA_SHOTS = ' + JSON.stringify(list, null, 2) + ';\n');
writeShots(shots);
const clips = [];
for (let i = 1; i <= FLOORS.sections.clips.min; i++) clips.push({ id: `clips/clip-${String(i).padStart(2, '0')}`, secs: 1, title: `Clip ${i}`, what: 'One second of colour.', where: 'Nowhere.', why: 'A fixture.' });
writeFileSync(join(TOOLS, 'clips.js'), '// fixture clip list\nconst MEDIA_CLIPS = ' + JSON.stringify(clips, null, 2) + ';\n');

// ------------------------------------------------------------ the files
const ff = (...a) => execFileSync(FF, ['-y', '-loglevel', 'error', ...a]);
const BASE = join(OUT, '.base');
mkdirSync(BASE, { recursive: true });
const COLOUR = { p: '0x2f6fb0', l: '0x3c9a4e', d: '0xd9822b' };
const SIZE = FLOORS.stills.sizes;
const base = (v, size) => {
  const f = join(BASE, `${v}-${size}.jpg`);
  if (!existsSync(f)) ff('-f', 'lavfi', '-i', `color=c=${COLOUR[v] || 'gray'}:s=${size}`, '-frames:v', '1', '-q:v', '5', f);
  return f;
};
const takeFile = (s, v) => {
  const [sec, name] = s.id.split('/');
  const views = s.views || ['p', 'l', 'd'];
  return join(MEDIA, sec, (views.length > 1 ? `${name}-${v}` : name) + '.jpg');
};
for (const s of shots) {
  mkdirSync(join(MEDIA, s.id.split('/')[0]), { recursive: true });
  for (const v of s.views || ['p', 'l', 'd']) copyFileSync(base(v, SIZE[v]), takeFile(s, v));
}
mkdirSync(join(MEDIA, 'clips'), { recursive: true });
const clip0 = join(BASE, 'clip.mp4');
ff('-f', 'lavfi', '-i', 'testsrc2=s=540x1174:r=30:d=1', '-c:v', 'libx264', '-preset', 'ultrafast', '-pix_fmt', 'yuv420p', '-an', '-movflags', '+faststart', clip0);
for (const c of clips) {
  const n = join(MEDIA, c.id);
  copyFileSync(clip0, n + '.mp4');
  copyFileSync(base('p', SIZE.p), n + '.jpg');
}
mkdirSync(join(MEDIA, 'trailer'), { recursive: true });
const TRAILER = Object.keys(FLOORS.trailers.files);
const WEB = TRAILER.find((n) => n.endsWith('-web.mp4')), LOOP = TRAILER.find((n) => n.endsWith('-loop.mp4'));
for (const [name, w] of Object.entries(FLOORS.trailers.files)) {
  const n = join(MEDIA, 'trailer', name);
  ff('-f', 'lavfi', '-i', `color=c=0x444444:s=${w.size}:r=30:d=${w.secs}`, ...(w.audio ? ['-f', 'lavfi', '-i', `sine=frequency=220:duration=${w.secs}`, '-c:a', 'aac', '-b:a', '64k'] : []),
    '-c:v', 'libx264', '-preset', 'veryfast', '-profile:v', 'high', '-pix_fmt', 'yuv420p', '-t', String(w.secs), '-movflags', '+faststart', n);
  if (w.poster) ff('-f', 'lavfi', '-i', `color=c=0x444444:s=${w.size}`, '-frames:v', '1', '-q:v', '5', n.replace(/\.mp4$/, '-poster.jpg'));
}
writeFileSync(join(MEDIA, 'trailer', 'README.md'), '# Trailers\n\nA fixture trailer: the master, its web copy and its loop.\n');
const ROOT_README = [
  '# Fixture media library', '',
  'A made-up library: three takes for every still, two single-view shots.', '',
  '## What is not here yet', '', 'Nothing; it is a fixture.', '',
  '## Below the floor', '', 'None.', '',
  '## Single-view shots', '',
  `- \`hud/touch-stick\`: ${SINGLE_TWO}`,
  `- \`hud/pad-prompt\`: ${SINGLE_ONE}`, '',
  '## Hooks added', '', 'None.', '',
  '## How it was shot', '', 'Made by a script from commit `0000000`.', '',
  '## Re-shooting it', '', 'Run the fixture script again.', '',
].join('\n');
writeFileSync(join(MEDIA, 'README.md'), ROOT_README);
rmSync(BASE, { recursive: true, force: true });

// ------------------------------------------------------------ git, so the commit scan runs
const git = (...a) => execFileSync('git', ['-C', OUT, '-c', 'core.hooksPath=/dev/null', '-c', 'user.name=fixture', '-c', 'user.email=fixture@example.invalid', ...a], { stdio: 'pipe' });
git('init', '-q');

// ------------------------------------------------------------ 1. readme.mjs
let bad = 0;
const expect = (ok, what) => { console.log((ok ? 'ok   ' : 'FAIL ') + what); if (!ok) bad++; };
execFileSync(process.execPath, [join(TOOLS, 'readme.mjs')], { cwd: OUT, stdio: 'pipe' });
git('add', 'docs', 'tools');
git('commit', '-q', '-m', 'Media: a fixture library');
{
  const md = readFileSync(join(MEDIA, 'zone/README.md'), 'utf8');
  const rows = md.split('\n').filter((l) => l.includes('<img'));
  const three = rows.filter((l) => (l.match(/<img /g) || []).length === 3 && /-p\.jpg.*-l\.jpg.*-d\.jpg/.test(l) && /^(<a href="[^"]+"><img [^>]+><\/a> ?){3}$/.test(l));
  expect(rows.length === 30 && three.length === 30, `readme.mjs: zone/README.md has 30 shots, each one line of three linked takes in p, l, d order (${three.length}/${rows.length})`);
  const hud = readFileSync(join(MEDIA, 'hud/README.md'), 'utf8').split('\n');
  const stick = hud.find((l) => l.includes('touch-stick-p.jpg')) || '';
  expect((stick.match(/<img /g) || []).length === 2 && !stick.includes('-d.jpg'), 'readme.mjs: the two-view single shot is one line of two takes');
  expect(hud.some((l) => l.includes('Single view: ' + SINGLE_TWO)), 'readme.mjs: the single shot says why under its row');
  const clip = readFileSync(join(MEDIA, 'clips/README.md'), 'utf8');
  expect(clip.includes('(clip-01.mp4)') && !clip.includes('clip-01-p'), 'readme.mjs: a clip with no views stays one portrait take');
}

// ------------------------------------------------------------ 2. it passes
const check = () => {
  const r = spawnSync(process.execPath, [join(TOOLS, 'check.mjs')], { cwd: OUT, encoding: 'utf8' });
  return { code: r.status, out: r.stdout + r.stderr };
};
{
  const r = check();
  expect(r.code === 0, 'check.mjs passes on the fixture: ' + r.out.trim().split('\n')[0]);
  if (r.code !== 0) console.log(r.out);
}

// ------------------------------------------------------------ 3. each break fails and names the still
const breaks = [
  ['a desktop take deleted', 'zone/zone-07: missing -d', () => {
    const f = join(MEDIA, 'zone/zone-07-d.jpg'); renameSync(f, f + '.off'); return () => renameSync(f + '.off', f);
  }],
  ['a landscape take at the portrait size', 'golden/golden-03-l.jpg: 402x874', () => {
    const f = join(MEDIA, 'golden/golden-03-l.jpg'); const keep = readFileSync(f);
    copyFileSync(takeFile({ id: 'golden/golden-03' }, 'p'), f); return () => writeFileSync(f, keep);
  }],
  ['an old one-view file left beside the takes', 'combat/combat-02: combat-02.jpg', () => {
    const f = join(MEDIA, 'combat/combat-02.jpg'); copyFileSync(takeFile({ id: 'combat/combat-02' }, 'p'), f); return () => rmSync(f);
  }],
  ['a single shot missing from the README', 'hud/pad-prompt: single', () => {
    writeFileSync(join(MEDIA, 'README.md'), ROOT_README.replace(/^- `hud\/pad-prompt`.*\n/m, '')); return () => writeFileSync(join(MEDIA, 'README.md'), ROOT_README);
  }],
  ['a README reason that differs from shots.js', 'hud/touch-stick: its "Single-view shots" reason', () => {
    writeFileSync(join(MEDIA, 'README.md'), ROOT_README.replace(SINGLE_TWO, 'Some other reason entirely.')); return () => writeFileSync(join(MEDIA, 'README.md'), ROOT_README);
  }],
  ['a shot naming fewer views without single', 'features/features-05: shots.js names views p without `single`', () => {
    writeShots(shots.map((s) => (s.id === 'features/features-05' ? { ...s, views: ['p'] } : s))); return () => writeShots(shots);
  }],
  ['a README single entry with no shot and no file', 'lists golden/no-such-frame, which has no shot and no file', () => {
    writeFileSync(join(MEDIA, 'README.md'), ROOT_README.replace('## Hooks added', '- `golden/no-such-frame`: A frame that was never shot.\n\n## Hooks added'));
    return () => writeFileSync(join(MEDIA, 'README.md'), ROOT_README);
  }],
  ['the web copy missing', `${WEB} is missing`, () => {
    const f = join(MEDIA, 'trailer', WEB); renameSync(f, f + '.off'); return () => renameSync(f + '.off', f);
  }],
  ['the loop over its cap', `${LOOP}: 9.0 MB, over 8 MB`, () => {
    const f = join(MEDIA, 'trailer', LOOP); const keep = readFileSync(f);
    writeFileSync(f, Buffer.concat([keep, Buffer.alloc(9e6 - keep.length)])); return () => writeFileSync(f, keep);
  }],
  ['a loop with sound, at the wrong size', `${LOOP}: has an audio track`, () => {
    const f = join(MEDIA, 'trailer', LOOP); const keep = readFileSync(f);
    copyFileSync(join(MEDIA, 'trailer', WEB), f); return () => writeFileSync(f, keep);
  }],
  ['an old cut left in the folder', "fixture-15s.mp4: not one of the trailer's files", () => {
    const f = join(MEDIA, 'trailer/fixture-15s.mp4'); copyFileSync(join(MEDIA, 'trailer', LOOP), f); return () => rmSync(f);
  }],
];
{
  // a still from tooling outside shots.js, in one view and listed with a reason, passes
  const f = join(MEDIA, 'golden/title-card-d.jpg');
  copyFileSync(takeFile({ id: 'zone/zone-01' }, 'd'), f);
  writeFileSync(join(MEDIA, 'README.md'), ROOT_README.replace('## Hooks added', '- `golden/title-card-d`: The title card is drawn for desktop only.\n\n## Hooks added'));
  const r = check();
  expect(r.code === 0, 'check.mjs passes a one-view still not in shots.js that the README lists as single');
  if (r.code !== 0) console.log(r.out);
  writeFileSync(join(MEDIA, 'README.md'), ROOT_README);
  const r2 = check();
  expect(r2.code === 1 && r2.out.includes('golden/title-card: missing -p, -l'), 'check.mjs fails the same still once the README drops it');
  rmSync(f);
}
for (const [what, needle, make] of breaks) {
  const undo = make();
  const r = check();
  undo();
  expect(r.code === 1 && r.out.includes(needle), `check.mjs fails on ${what}, naming "${needle}"`);
  if (!(r.code === 1 && r.out.includes(needle))) console.log(r.out);
}
{
  const r = check();
  expect(r.code === 0, 'check.mjs passes again once every break is undone');
}

if (!KEEP) rmSync(OUT, { recursive: true, force: true });
else console.log('fixture kept at ' + OUT);
console.log(bad ? `${bad} expectation(s) failed` : 'three-view fixture: every expectation holds');
process.exit(bad ? 1 : 0);
