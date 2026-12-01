// The still shot list for docs/media. Copy to tools/media/shots.js. Data for
// shoot.mjs (shooting) and readme.mjs (the section READMEs). Runs in the page
// after runner.js and adapter.js; node reads it too, so nothing at the top
// level may touch the page.
//
// An item:
//   id       '<section>/<name>': shot in portrait, landscape and desktop as
//            docs/media/<section>/<name>-p.jpg, -l.jpg and -d.jpg
//   lens     per-view lens overrides, laid on any lens the setup uses
//            (M.lens, M.cam): { l: { zoom: 1.6 }, d: { pos: [..], fov: 50 } }.
//            A lens framed for a tall phone can show the map's edge or lose
//            its subject on a wide screen; fix that take here, never pass it
//   single   '<reason>': only with `views`, for a still that cannot be shot
//            in all three (the game has no such layout there, say). The
//            same reason goes under "Single-view shots" in
//            docs/media/README.md, or check.mjs fails
//   views    with `single` only: the views it is shot in, e.g. ['p'].
//            One view is <name>.jpg; more are <name>-<view>.jpg
//   detail   true: keep the device pixels (804 wide in portrait)
//   hour, weather, seed, env: false (skip hour/weather), q (extra query)
//   use      'set:name', a borrowed scene from a set adapter.inject loads
//   shake    true: keep camera shake
//   setup(M, A)  stage it; M is the runner, A the adapter (see runner.js)
//   title    the heading in the section README
//   what     the caption: what is really in the picture. "Weak: ..." when
//            the frame is kept as the best there is, saying what is wrong
//   where    how to reach it in the game: a place, coordinates, a menu path
//   why      the design reason, and the doc or code that holds it
//
// Optional: MEDIA_SECTIONS gives readme.mjs each section's title and intro.

/** staging helpers shared by shots.js and clips.js */
const MS = {
  /**
   * hero at (x, z) looking toward (tx, tz), camera behind, no enemies.
   * `o` is a lens: pitch, zoom, and per-view overrides under p, l and d,
   * which may also move the hero spot (from: [x, z]) or the target
   * (to: [tx, tz]) for that view:
   *   MS.vista(M, A, 0, 0, 0, 40, { zoom: 1.2, d: { zoom: 1.7, from: [0, 8] } })
   */
  async vista(M, A, x, z, tx, tz, o = {}) {
    const L = M.lens(o);
    [x, z] = L.from || [x, z];
    [tx, tz] = L.to || [tx, tz];
    A.clear();
    A.place(x, z, Math.atan2(tx - x, tz - z));
    // the hold object is the room's own (see adapter.camera)
    M.cam({ yaw: Math.atan2(x - tx, z - tz), pitch: L.pitch ?? 0.1, zoom: L.zoom ?? 1.2 });
    await M.secs(L.secs ?? 1.5);
    A.hideClutter();
  },
};

const MEDIA_SECTIONS = {
  zone: ['The zone, part by part', 'Every part of the map, by day unless the title says otherwise.'],
  golden: ['Golden frames', 'Fixed shots every look change is measured against.'],
  hud: ['The HUD', 'The HUD in its contexts and every panel, in portrait, landscape and desktop.'],
  combat: ['Combat', 'Weapons, skills, enemies, elites and bosses, staged with the hero made invulnerable and the camera held.'],
  features: ['Features', 'One showcase per system.'],
  clips: ['Clips', 'Short gameplay videos, each 10 s or less, H.264 at 30 fps with no sound, frame-stepped on a fixed clock.'],
};

const MEDIA_SHOTS = [
  { id: 'zone/example', hour: 10, title: 'An example vista',
    // the desktop take sits further back, so the gate stays in frame
    lens: { d: { zoom: 1.6 } },
    where: 'Where it is, with coordinates.',
    why: 'Why it looks like this, and the doc or code that says so.',
    async setup(M, A) { await MS.vista(M, A, 0, 0, 0, 40); },
    what: 'What is really in the frame.' },
  { id: 'hud/example-touch-only', title: 'A touch-only control',
    views: ['p', 'l'], single: 'The control exists only on touch; desktop has keys for it.',
    where: 'How to reach it.',
    why: 'Why it is there.',
    async setup(M, A) { await MS.vista(M, A, 0, 0, 0, 40); },
    what: 'What is really in the frame.' },
];
