// The room's adapter: the one file that knows this game. Copy it to
// tools/media/adapter.js and fill in every function marked FILL IN.
//
// Two readers:
//   - node (shoot.mjs, trailer/shoot.mjs) loads it with a fake `window` to
//     read the plain fields: query, views, inject, init, trailer. So nothing
//     at the top level may touch the page.
//   - the page gets it injected after runner.js; the runner and the shot
//     lists call the functions below.
//
// Conventions to write down here for the shot lists: the axes (which way x
// and z run), what yaw 0 faces, what the camera hold object means.
//
// Prefer patching from the page over changing game source. Where a hook is
// truly missing, add a small one behind a dev-only flag and list it under
// "Hooks added" in docs/media/README.md.
window.MEDIA_ADAPTER = {
  // ======================================================== node side (data)

  /**
   * Extra URL query for an item in a view, after `media` (which turns on the
   * fixed clock). Put the quality tier here (the phone tier, so frames look
   * as a phone shows them) and any dev flag the game needs for its handles.
   * Never a flag that changes play. `item` may be a trailer shot.
   */
  query(item, view) { return 'q=medium'; }, // FILL IN

  /**
   * viewport per view: [css width, css height, device pixel ratio]. Every
   * still is shot in all three (shoot.mjs); keep these sizes, which
   * floors.json and check.mjs expect.
   */
  views: { p: [402, 874, 2], l: [874, 402, 2], d: [1440, 900, 1] },

  /** options for init.js (touch, seed, fresh, virtualNow) */
  init: { touch: true },

  /**
   * Extra page files to inject before shots.js, for borrowing staging from
   * scene sets the room already has: { file: path from the repo root,
   * after: code run in the same scope, e.g. "MEDIA.sets.scenes = SCENES;" }.
   */
  inject: [],

  // ====================================================== page side (verbs)
  // `this` is the adapter. Helpers may use window.MEDIA (the runner) for time.

  /** the game's handle, for the shot lists: e.g. `return window.game;` */
  get g() { return null; }, // FILL IN

  /** defaults an item can override: { hour, weather } */
  defaults: { hour: 11, weather: 'clear' },

  /**
   * True once the game is booted and its handles exist. Polled every frame
   * until true, for up to a minute. `item` may ask for a different moment
   * (e.g. a title-screen shot is ready before play starts).
   */
  ready(item) { throw new Error('adapter.ready: FILL IN'); },

  /**
   * The common start of every shot, after ready() and layout(): skip the title
   * or intro unless the item wants it, mark tutorials and coach cards seen,
   * hide the dev drawer and perf readouts, stop the camera's auto-follow,
   * shake and recoil (unless item.shake), and wait until play has started.
   * `M` is the runner, for M.frames() and M.until().
   */
  async freshStart(item, view, M) { throw new Error('adapter.freshStart: FILL IN'); },

  /**
   * Swap the layout live: 'p' portrait touch, 'l' landscape touch, 'd' desktop
   * mouse. Usually: set the safe-area insets, the game's touch flag, resize
   * the renderer, rebuild the HUD.
   */
  layout(view) { /* FILL IN */ },

  /** pin the clock at `hour` (0..24), or the room's mood/sky state */
  hour(h) { /* FILL IN, or delete when the game has no clock */ },

  /** force the weather ('clear', the storm, ...) */
  weather(kind) { /* FILL IN, or delete when the game has no weather */ },

  /** run the environment forward so sky, fog and weather blends settle */
  settle() { /* FILL IN */ },

  /**
   * Hold the camera. `hold` is the room's own shape (for an orbit camera
   * { yaw, pitch, zoom }; for a fixed lens { pos, at, fov }). Called once
   * with snap = true when a shot calls M.cam(hold), then before every frame
   * with snap = false.
   * Every still is shot in three views, so a shot may give a hold per-view
   * overrides ({ zoom: 1.2, d: { zoom: 1.7 }, l: { fov: 55 } }) and the item
   * its own `lens: { d: {...} }`. The runner resolves both for the view
   * being shot (M.lens) before this is called: `hold` never has p, l or d
   * keys here. Honour every key a lens may carry (camera place, aim, fov),
   * so an override can fix a take that frames badly on a wide screen.
   */
  camera(hold, snap) { /* FILL IN */ },
  /** optional: let the camera go again after M.camFree() */
  cameraFree() {},

  /** optional per-frame hooks, run before / after the game's own frame */
  pre(frame) {},
  post(frame, hold) {},

  /** the hero cannot be hurt (patch from the page where the game has no flag) */
  god(on = true) { /* FILL IN */ },

  /** put the hero at (x, z) facing yaw, on the ground unless y is given */
  place(x, z, yaw = 0, y = null) { /* FILL IN */ },

  /** spawn an enemy (or anything) of `kind` at (x, z); return its handle */
  spawn(kind, x, z, opts = {}) { /* FILL IN */ },

  /** remove every enemy and stop camps or spawners from refilling the scene */
  clear() { /* FILL IN */ },

  /** open a HUD panel (bag, map, quests...) by the room's own name */
  openPanel(name) { /* FILL IN */ },
  closePanels() { /* FILL IN */ },

  /**
   * Quiet the frame: drop toasts, banners, chat bursts and combat log lines
   * so a still shows the thing in its caption, not the last notice.
   */
  hideClutter() { /* FILL IN */ },

  /** optional: run after an item's setup, before the frame is frozen */
  async afterSetup(item, view, M) {},

  // ============================================================== trailer
  trailer: {
    /** the WebGL canvas the trailer copies (only the canvas: no DOM HUD) */
    canvas() { return document.querySelector('canvas'); },
    /** optional: turn the HUD on or off for a trailer shot */
    hud(on) {},
    /** optional: stop any scripted camera left over from the last shot */
    reset() {},
    /** the title card's words and the scene behind it */
    card: { title: 'THE GAME', sub: 'A subtitle', end: 'One line under the logo' },
    async cardScene(M, A) { /* FILL IN: stage a slow camera move */ },
  },
};
