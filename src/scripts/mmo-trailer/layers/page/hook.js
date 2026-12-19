// Runs before the game, right after the room kit's init.js. It gives every room
// the same handles without touching its source:
//
//   - three.js announces each renderer and scene to window.__THREE_DEVTOOLS__,
//     so window.MMO.renderers holds them;
//   - every fragment shader gets a small tail, switched by the uniform mmoMode.
//     At 0 (always, while the game draws) it does nothing. In a layer pass the
//     same program, with the game's own vertex motion, cut-outs and cloth, puts
//     out white, black, its surface normal or its colour tamed to 8 bits. That
//     is why a layer's outline is the game's outline: it is the same triangles;
//   - modes 8 and 9 keep only the 500 m square (a world-space cut);
//   - renderer.render is wrapped, so the lens can be set on the very call that
//     draws the world (MMO.lens), after the game has moved everything.
(() => {
  const H = window.__media;
  if (!H || window.MMO) return;
  // the fixed clock starts at one number, not at the page's own age, so two takes round alike
  H.t0 = 65536;

  const MODE = { game: 0, lit: 1, mask: 2, black: 3, normal: 4, cut: 8, land: 9 };
  const S = (window.MMO = {
    MODE, renderers: [], scenes: [], skipped: [],
    /** set by the recorder: is this render call the world seen by the player's lens? */
    isMain: null,
    /** set by the recorder: called with the camera just before that call */
    lens: null,
    /** the mode the world itself is drawn in (cut, for the fly-over) */
    worldMode: 0,
    /** text changes to a room's shaders: [[regexp, replacement], ...], set before the game loads */
    swaps: window.__MMO_SWAPS || [],
    swapped: 0,
    mainTarget: undefined,
    mode: 0, stamp: 0, inv: new Float32Array(16), box: new Float32Array(4), low: new Float32Array(4), res: new Float32Array(2),
  });

  // ---------------------------------------------------------------- shaders
  const HEAD = `
uniform highp int mmoMode; uniform highp mat4 mmoInv; uniform highp vec4 mmoBox; uniform highp vec4 mmoLow; uniform highp vec2 mmoRes;
`;
  const tail = (out, n) => `
highp vec3 mmoWorld() { highp vec4 q = mmoInv * vec4( gl_FragCoord.xy / mmoRes * 2.0 - 1.0, gl_FragCoord.z * 2.0 - 1.0, 1.0 ); return q.xyz / q.w; }${TURN}
void main() {
  mmoGameMain();
  if ( mmoMode == 0 ) return;
  #ifdef OPAQUE
  float mmoA = 1.0;
  #else
  float mmoA = clamp( ${out}.a, 0.0, 1.0 );
  #endif
  if ( mmoMode >= 8 ) {
    // metres inside the square's edge (and above its floor, which may be higher near the rim); a few metres of margin stay in the picture, the mask is exact
    highp vec3 w = mmoWorld(); vec2 d2 = mmoBox.zz - abs( w.xz - mmoBox.xy ); highp float d = min( d2.x, d2.y );
    if ( !( d > -mmoBox.w ) || w.y < ( mmoLow.w > 0.0 ? max( mmoLow.x, mmoLow.z - mmoLow.w * max( d, 0.0 ) ) : mmoLow.x ) || w.y > mmoLow.y ) discard;
    if ( mmoMode == 9 ) { float k = clamp( d / clamp( fwidth( d ), 1e-4, 1.0 ) + 0.5, 0.0, 1.0 ); if ( k < 0.1 ) discard; ${out} = vec4( vec3( k ), mmoA ); }
    return;
  }
  if ( mmoMode == 2 ) ${out} = vec4( 1.0, 1.0, 1.0, mmoA );
  else if ( mmoMode == 3 ) ${out} = vec4( 0.0, 0.0, 0.0, mmoA );
  else if ( mmoMode == 1 ) { vec3 c = max( ${out}.rgb, 0.0 ); ${out} = vec4( sqrt( c / ( 1.0 + c ) ), mmoA ); }
  else if ( mmoMode == 4 ) { ${n} ${out} = vec4( n * 0.5 + 0.5, mmoA ); }
}
`;
  // the surface normal as the lens sees it: the varying the room's shaders hand over (in the lens's own axes, or the
  // world's), else the slope between neighbouring pixels, which shows every facet
  const N = Object.assign({ name: 'vNormal', world: false }, window.__MMO_NORMAL);
  const TURN = `
vec3 mmoTurn( vec3 g ) {
  highp vec4 a = mmoInv * vec4( 0.0, 0.0, -1.0, 1.0 ), b = mmoInv * vec4( 0.0, 0.0, 1.0, 1.0 ), c = mmoInv * vec4( 0.0, 1.0, -1.0, 1.0 );
  vec3 f = normalize( b.xyz / b.w - a.xyz / a.w ), u = normalize( c.xyz / c.w - a.xyz / a.w ), r = cross( f, u );
  return vec3( dot( g, r ), dot( g, u ), -dot( g, f ) );
}`;
  const VARYING = N.world ? `vec3 n = mmoTurn( normalize( ${N.name} ) ); if ( n.z < 0.0 ) n.z *= -0.3;` : `vec3 n = normalize( ${N.name} ) * ( gl_FrontFacing ? 1.0 : -1.0 );`;
  const SLOPE = 'highp vec3 wp = mmoWorld(); highp vec3 cr = cross( dFdx( wp ), dFdy( wp ) ); vec3 n = mmoTurn( length( cr ) > 0.0 ? normalize( cr ) : vec3( 0.0, 1.0, 0.0 ) ); if ( n.z < 0.0 ) n = -n;';
  const IN = new RegExp(`(?:varying|in)\\s+(?:highp\\s+|mediump\\s+)?vec3\\s+${N.name}\\s*;`), SET = new RegExp(`\\b${N.name}\\s*=`);

  const MAIN = /void\s+main\s*\(\s*(?:void)?\s*\)/g;
  let vertex = '';
  const patch = (src) => {
    for (const [re, to] of S.swaps) { const t = src.replace(re, to); if (t !== src) { S.swapped++; src = t; } }
    if (/SHADER_TYPE Mesh(Depth|Distance)Material/.test(src)) return null;
    const declared = /(?:layout\s*\(\s*location\s*=\s*0\s*\)\s*)out\s+(?:highp\s+|mediump\s+|lowp\s+)?vec4\s+(\w+)/.exec(src);
    const out = /\bpc_fragColor\b/.test(src) ? 'pc_fragColor' : declared ? declared[1] : null;
    if (!out) return null;
    const at = [...src.matchAll(MAIN)].pop();
    if (!at) return null;
    // three compiles a program's vertex shader just before its fragment shader: is the normal really handed over?
    const smooth = IN.test(src) && SET.test(vertex) && !/#define FLAT_SHADED/.test(src);
    return src.slice(0, at.index) + HEAD + 'void mmoGameMain()' + src.slice(at.index + at[0].length) + tail(out, smooth ? VARYING : SLOPE);
  };

  const P = WebGL2RenderingContext.prototype;
  const { shaderSource, attachShader, useProgram, getUniformLocation, uniform1i, uniform2fv, uniform4fv, uniformMatrix4fv } = P;
  P.shaderSource = function (sh, src) {
    if (this.getShaderParameter(sh, this.SHADER_TYPE) === this.FRAGMENT_SHADER) {
      const t = patch(src);
      if (t) { sh.__mmo = true; src = t; }
    } else vertex = src;
    return shaderSource.call(this, sh, src);
  };
  P.attachShader = function (p, sh) { if (sh.__mmo) p.__mmo = true; return attachShader.call(this, p, sh); };
  const apply = (gl, p) => {
    if (!p.__mmo || p.__stamp === S.stamp) return;
    const L = p.__loc || (p.__loc = Object.fromEntries(['mmoMode', 'mmoInv', 'mmoBox', 'mmoLow', 'mmoRes'].map((k) => [k, getUniformLocation.call(gl, p, k)])));
    uniform1i.call(gl, L.mmoMode, S.mode);
    if (S.mode) {
      if (L.mmoInv) uniformMatrix4fv.call(gl, L.mmoInv, false, S.inv);
      if (L.mmoBox) uniform4fv.call(gl, L.mmoBox, S.box);
      if (L.mmoLow) uniform4fv.call(gl, L.mmoLow, S.low);
      if (L.mmoRes) uniform2fv.call(gl, L.mmoRes, S.res);
    }
    p.__stamp = S.stamp;
  };
  P.useProgram = function (p) { useProgram.call(this, p); this.__mmoP = p; if (p) apply(this, p); };

  const inverse = (cam) => {
    const a = cam.matrixWorld.clone().multiply(cam.projectionMatrixInverse);
    S.inv.set(a.elements);
  };
  /** switch what every shader puts out; `cam` and `size` are needed for any mode but 0 */
  S.set = (gl, mode, cam, size) => {
    S.mode = mode; S.stamp++;
    if (mode) { inverse(cam); S.res.set(size); }
    if (gl.__mmoP) apply(gl, gl.__mmoP);
  };

  // --------------------------------------------------------------- three.js
  const watch = (r) => {
    S.renderers.push(r);
    const render = r.render;
    r.__mmoRender = (...a) => render.apply(r, a);
    r.render = function (scene, camera, ...rest) {
      if (S.inner || !S.isMain || !S.isMain(scene, camera)) return render.call(this, scene, camera, ...rest);
      const t = r.getRenderTarget();
      S.mainTarget = t;
      if (S.lens) S.lens(camera);
      if (!S.worldMode) return render.call(this, scene, camera, ...rest);
      const gl = r.getContext();
      // the square alone: nothing behind it
      const bg = scene.background, bn = scene.backgroundNode, c = { isColor: true, r: 0, g: 0, b: 0, a: 1, copy(q) { this.r = q.r; this.g = q.g; this.b = q.b; return this; } }, al = r.getClearAlpha();
      r.getClearColor(c); r.setClearColor(0x000000, 1); r.clear(true, false, false); scene.background = null; if (bn) scene.backgroundNode = null;
      S.set(gl, S.worldMode, camera, t ? [t.width, t.height] : [gl.drawingBufferWidth, gl.drawingBufferHeight]);
      try { return render.call(this, scene, camera, ...rest); } finally { S.set(gl, 0); r.setClearColor(c, al); scene.background = bg; if (bn) scene.backgroundNode = bn; }
    };
  };
  const dev = new EventTarget();
  dev.addEventListener('observe', (e) => {
    const o = e.detail;
    if (o && o.isScene) S.scenes.push(o); else if (o && typeof o.render === 'function') watch(o);
  });
  window.__THREE_DEVTOOLS__ = dev;
})();
