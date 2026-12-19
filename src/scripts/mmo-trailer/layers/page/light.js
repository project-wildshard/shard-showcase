// The hero as light: one look for all eight rooms, and the spirit's own. It
// reads three pictures of the hero alone, which every room gives in the same
// form, and light.json:
//   lit     the hero in the game's own materials, each channel sqrt(c / (1 + c))
//   normal  the surface normal seen from the lens, n * 0.5 + 0.5
//   mask    white where the hero is
// and draws a person made of light you can see through: PNG with straight
// alpha, clear outside the mask, to lay over a picture WITHOUT the hero in it.
// The outline stays the hero's own: a halo is the cut's job.
//
// The look itself (`recipe`, `glsl` in light.json) is copied from the hub's
// spirit by hub/modules/spirit/make/layers.mjs, so both are one person.
//
// The recorder uses it while it records; `record.mjs --restyle` runs it again
// over saved layers, so a new look never needs a new recording.
(() => {
  const num = (v) => (Array.isArray(v) ? `vec3(${v.map((x) => x.toFixed(5)).join(',')})` : v.toFixed(5));
  const FRAG = (look) => `#version 300 es
precision highp float;
uniform sampler2D lit, nrm, mask; uniform vec2 px, chest, face; uniform float tall; // tall: the hero's height in pixels
uniform float detailR, hugR, thinR, exposure, flip;
in vec2 uv; out vec4 o;
${Object.entries(look.recipe).map(([k, v]) => `#define S_${k} ${num(v)}`).join('\n')}
${look.glsl.join('\n')}
float m( vec2 p ) { return texture( mask, p ).r; }
float lum( vec2 p ) { vec4 t = texture( lit, p ); float a = max( m( p ), 1e-3 ); vec3 s = min( t.rgb / a, 0.995 ); s *= s; return dot( s, vec3( 0.2126, 0.7152, 0.0722 ) ); } // c / (1 + c): tamed, never blown
vec3 curve( vec3 x ) { return ( x * ( 2.43 * x + .06 ) ) / ( x * ( 2.36 * x + .62 ) + .12 ); } // the hub's film curve (core/post.js)
vec3 srgb( vec3 c ) { return mix( c * 12.92, 1.055 * pow( max( c, 1e-5 ), vec3( 1. / 2.4 ) ) - .055, step( .0031308, c ) ); }
void main() {
  float a = m( uv ); if ( a <= 0.002 ) { o = vec4( 0.0 ); return; }
  vec3 n = texture( nrm, uv ).xyz / a * 2.0 - 1.0; float ln = length( n ); n = ln > 0.2 ? n / ln : vec3( 0.0, 0.0, 1.0 );
  // the hero's own light and dark, against the brightness around it: eyes, folds and straps stay readable in any room's light
  float here = lum( uv ), sum = 0.0, w = 0.0, inside = 0.0, deep = 0.0;
  for ( int i = 0; i < 24; i++ ) {
    float k = float( i ), r = sqrt( ( k + 0.5 ) / 24.0 ), t = k * 2.399963; vec2 d = vec2( cos( t ), sin( t ) ) * r * tall * px;
    vec2 p = uv + d * detailR; float q = m( p ); sum += lum( p ) * q; w += q;
    inside += m( uv + d * hugR ); deep += m( uv + d * thinR );
  }
  float mark = clamp( log2( ( here + 0.02 ) / ( sum / max( w, 1e-3 ) + 0.02 ) ), -2.0, 2.0 ) * .5;
  float form = 0.5 + 0.5 * dot( n, normalize( vec3( 0.42, 0.66, 0.62 ) ) ); form *= form * .35 + .65;
  float near = 1.0 - smoothstep( 0.5, 0.92, inside / 24.0 );          // close to the outline, whatever the normals say
  float thin = 1.0 - smoothstep( 0.55, 0.95, deep / 24.0 );
  float heart = length( ( uv - chest ) / px ) / tall, eyes = face.x < -1.0 ? 9.0 : length( ( uv - face ) / px ) / tall;
  vec4 c = spiritLight( clamp( n.z, 0.0, 1.0 ), form, mark, heart, eyes, thin, 0.0, near );
  vec3 e = c.rgb / max( c.a, 1e-4 ) * exposure; float p = max( e.r, max( e.g, e.b ) );
  o = vec4( srgb( clamp( mix( e / max( p, 1e-5 ) * curve( vec3( p ) ).r, curve( e ), .5 ), 0., 1. ) ), c.a * a );
}`;
  const VERT = `#version 300 es
uniform float flip; out vec2 uv; void main() { vec2 p = vec2( gl_VertexID & 1, gl_VertexID >> 1 ) * 2.0; uv = p; gl_Position = vec4( p * 2.0 - 1.0, 0.0, 1.0 ); gl_Position.y *= flip; }`;

  /** a light maker for pictures of w x h */
  window.MMO_LIGHT = (w, h, look) => {
    const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
    const gl = cv.getContext('webgl2', { preserveDrawingBuffer: true, antialias: false, alpha: true, premultipliedAlpha: false });
    const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x)); return x; };
    const p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, VERT)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, FRAG(look))); gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
    gl.useProgram(p); gl.bindVertexArray(gl.createVertexArray()); gl.viewport(0, 0, w, h); gl.disable(gl.DITHER);
    const L = (n) => gl.getUniformLocation(p, n);
    const tex = ['lit', 'nrm', 'mask'].map((n, i) => {
      const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t);
      for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
      gl.uniform1i(L(n), i); return t;
    });
    gl.uniform2f(L('px'), 1 / w, 1 / h);
    for (const [k, v] of Object.entries(look)) { if (typeof v === 'number') gl.uniform1f(L(k), v); }
    /**
     * lit, normal, mask: Uint8Arrays as GL reads them (bottom row first) or images (top row first: `image` true);
     * chest, face: [x, y] in 0..1 from the top left (face may be left out); tall: the hero's height in pixels
     */
    return (pics, { chest, face = null, tall, image = false }) => {
      pics.forEach((q, i) => {
        gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, tex[i]);
        if (image) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, q); else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, q);
      });
      gl.uniform1f(L('flip'), image ? -1 : 1);
      gl.uniform2f(L('chest'), chest[0], image ? chest[1] : 1 - chest[1]); gl.uniform1f(L('tall'), tall);
      gl.uniform2f(L('face'), face ? face[0] : -9, face ? (image ? face[1] : 1 - face[1]) : 0);
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      return cv;
    };
  };
})();
