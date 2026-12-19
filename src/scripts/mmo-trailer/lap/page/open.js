// Draws the cold open (open.mjs drives it), in a blank page after path.js and
// zones-open.js. One rider, two worlds, and the line between them.
//
// The lens always stands in the wall's own plane, so the wall is one line and
// nothing else: left of it the dunes with the rider's light, right of it
// Brasscap as it was played. No cut-out of the real rider is ever made, so he
// has no edge but the game's own.
(() => {
  const { lens } = globalThis.LAP_OPEN, { line } = globalThis.LAP_PATH, W = 1920, H = 1080;
  const cv = document.createElement('canvas'), gl = cv.getContext('webgl2', { preserveDrawingBuffer: true, antialias: false, alpha: false }); cv.width = W; cv.height = H;
  gl.getExtension('EXT_color_buffer_float'); gl.getExtension('OES_texture_float_linear'); gl.getExtension('EXT_float_blend'); gl.disable(gl.DITHER);
  const compile = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x) + s.split('\n').map((l, i) => `${i + 1} ${l}`).join('\n').slice(0, 9000)); return x; };
  const program = (v, f) => { const p = gl.createProgram(); gl.attachShader(p, compile(gl.VERTEX_SHADER, v)); gl.attachShader(p, compile(gl.FRAGMENT_SHADER, f)); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p)); p.at = {}; return p; };
  const use = (p, u, tex = {}) => {
    gl.useProgram(p); const at = (n) => p.at[n] ?? (p.at[n] = gl.getUniformLocation(p, n));
    for (const [n, v] of Object.entries(u)) if (typeof v === 'number') gl.uniform1f(at(n), v); else gl[`uniform${v.length}fv`](at(n), v);
    Object.entries(tex).forEach(([n, t], i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); gl.uniform1i(at(n), i); });
  };
  const target = (w, h, mips) => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texStorage2D(gl.TEXTURE_2D, mips ? Math.floor(Math.log2(Math.max(w, h))) + 1 : 1, gl.RGBA16F, w, h); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mips ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE); const f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); return { t, f, w, h }; };
  const onto = (o) => { gl.bindFramebuffer(gl.FRAMEBUFFER, o ? o.f : null); gl.viewport(0, 0, o ? o.w : W, o ? o.h : H); };
  const picture = async (url, exact) => {
    const r = await fetch(url); if (!r.ok) throw new Error(`${url}: ${r.status}`);
    const b = await createImageBitmap(await r.blob(), { premultiplyAlpha: 'none', colorSpaceConversion: 'none' }), t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, b);
    for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, exact ? gl.NEAREST : gl.LINEAR); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE);
    t.bits = b; return t;
  };
  const bits = (t) => t.bits;
  const copy = (canvas) => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, canvas); for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.LINEAR); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE); return t; };

  // uv runs from the picture's top left, as the pictures' own rows do
  const VERT = '#version 300 es\nout vec2 uv; void main(){ vec2 p=vec2(gl_VertexID&1,gl_VertexID>>1)*2.; uv=p; gl_Position=vec4(p*2.-1.,0.,1.); }';
  const SHOW = VERT.replace('uv=p;', 'uv=vec2(p.x,1.-p.y);');
  const COMMON = `#version 300 es
precision highp float; in vec2 uv; out vec4 o;
uniform vec3 uC,uF,uR,uU,uN; uniform vec2 uLens; // the lens: place, ahead, right and up; the wall's own side; tangents of half the view
uniform float uT; // seconds of the game's clock
vec3 ray(vec2 p){ return uF+uR*((p.x*2.-1.)*uLens.x)+uU*((1.-p.y*2.)*uLens.y); }
float hash(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
float noise(vec2 p){ vec2 i=floor(p),f=p-i; f=f*f*(3.-2.*f); return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y); }
vec3 lin(vec3 c){ return mix(c/12.92,pow((c+.055)/1.055,vec3(2.4)),step(.04045,c)); }
/* pixels of a 1080-line picture to the right of the wall's line */
float off(vec2 p){ vec3 D=ray(p); return dot(D,uN)/(length(D)*uLens.y*2.)*1080.; }
`;
  // the light of him that is still in the dunes, alone: what glows round him is made from it
  const LIT = COMMON + `uniform sampler2D tLight; void main(){ vec4 l=texture(tLight,uv); o=vec4(lin(l.rgb)*l.a,l.a)*smoothstep(1.,-1.,off(uv)); }`;
  // the recorded normals have a weave in them (they are worked out from one pixel to the next, a long way from the room's own zero): mended here, facet by facet, before the light is drawn from them
  const MEND = `#version 300 es
precision highp float; in vec2 uv; out vec4 o; uniform sampler2D tNorm; uniform vec2 uPx;
void main(){ vec4 c=texture(tNorm,uv); if(c.r+c.g+c.b<.02){ o=vec4(0.,0.,0.,1.); return; } vec3 n=normalize(c.rgb*2.-1.), s=vec3(0.); float w=0.;
  for(int y=-5;y<=5;y++) for(int x=-5;x<=5;x++){ vec4 q=texture(tNorm,uv+vec2(x,y)*uPx*1.3); vec3 b=q.rgb*2.-1.; float k=step(.02,q.r+q.g+q.b)*smoothstep(.93,.985,dot(normalize(b+1e-5),n)); s+=q.rgb*k; w+=k; }
  o=vec4(w>0.?s/w:c.rgb,1.); }`;
  const ROUND = `#version 300 es
precision highp float; in vec2 uv; out vec4 o; uniform sampler2D tNorm,tMask; void main(){ float m=texture(tMask,uv).r; o=vec4((texture(tNorm,uv).rgb*2.-1.)*m,m); }`;
  const JOIN = COMMON + `uniform sampler2D tDunes,tPlayed,tLight,tMask,tNear,tNorm,tGlow; uniform float uRim,uForm,uSat,uOff,uBody,uBloom,uGround,uLine,uFill,uDim,uSoft; uniform vec3 uCool,uWarm; uniform vec2 uFeet;
vec3 glow(float l){ vec3 s=vec3(0.); for(int i=0;i<12;i++){ float a=float(i)*2.4+.7, r=sqrt(float(i)+.5)*.42; s+=textureLod(tGlow,uv+vec2(cos(a)*9./16.,sin(a))*r*exp2(l)/1080.*1.1,l).rgb; } return s/12.; }
void main(){
  float s=off(uv), m=texture(tMask,uv).r; vec3 D=ray(uv), dunes=lin(texture(tDunes,uv).rgb)*uDim, real=lin(texture(tPlayed,uv).rgb); vec4 l=texture(tLight,uv); vec3 body=lin(l.rgb); body=max(mix(vec3(dot(body,vec3(.21,.72,.07))),body,uSat),0.); // this near, his pale coat would take the gold out of the heart
  // his light on the sand under him
  if(D.y<-.01){ vec3 G=uC+D*(-uC.y/D.y); vec2 q=(G.xz-uFeet)/vec2(1.5,.85); dunes+=dunes*uCool*uGround*exp(-dot(q,q))+uCool*uGround*.012*exp(-dot(q,q)*1.6); }
  vec3 left=mix(dunes,body*uBody,l.a);
  left+=(glow(4.)*.5+glow(6.)*.5)*uBloom*(1.-l.a*.75);
  // the rooms' flat facets, modelled: the sky from above, the low sun along his far edges, and the wall's white on every side that is turned to it
  vec4 nr=texture(tNear,uv); float far=uOff+(nr.r*65280.+nr.g*255.-1.)/65534.*6.-3., deep=max(dot(D*far,uN),0.); vec3 Ns=normalize(textureLod(tNorm,uv,1.).xyz+1e-4), N=normalize(textureLod(tNorm,uv,3.6).xyz*.6+textureLod(tNorm,uv,4.8).xyz*.4+Ns*.25+1e-4);
  real*=mix(1.,mix(.62,1.12,smoothstep(-.9,.75,N.y+N.z*.25)),m*uForm);
  real+=m*uForm*(real*1.3+.02)*uWarm*pow(clamp(1.-N.z,0.,1.),3.)*smoothstep(.1,.8,N.x*.7+N.y*.6)*.9;
  real+=m*uRim*(real*1.7+.05)*mix(uCool,vec3(1.),.62)*(pow(max(-N.x,0.),1.5)+.8*pow(clamp(1.-N.z,0.,1.),3.)*smoothstep(.2,-.5,N.x))*(exp(-deep/.22)*1.1+exp(-deep/.9)*.55);
  // light turning to matter: what has just come through still burns a little
  float new=m*exp(-max(s,0.)/uSoft), grain=noise(uv*vec2(960.,540.)/3.+vec2(0.,uT*3.)); vec3 right=mix(real,body*uBody*1.25,l.a*smoothstep(.15,.95,new*(.55+.9*grain)));
  right+=m*real*mix(uWarm,vec3(1.),.5)*1.1*exp(-max(s,0.)/30.);
  vec3 c=mix(left,right,smoothstep(-.7,.7,s));
  // the wall, seen along its own plane
  float run=noise(vec2(uv.y*7.-uT*5.,uT*1.7))*.6+noise(vec2(uv.y*31.+uT*9.,uT*3.))*.4, d=abs(s), hot=mix(.75+.5*run,1.5,m*.8);
  vec3 tint=mix(uCool,uWarm,smoothstep(-6.,6.,s)), g=vec3(1.,.985,.96)*exp(-pow(d/(1.7*uLine),2.))*7.*hot + mix(tint,vec3(1.),.35)*exp(-d/(5.*uLine))*.9*hot + tint*exp(-d/(30.*uLine))*.10*(.6+.8*run);
  // and when it opens: the light comes out of the line until there is nothing else
  if(uFill>0.){ float w=uFill*uFill*1500.+1., ray=noise(vec2(uv.y*26.+sign(s)*40.,d*.0035-uT*6.))*.6+noise(vec2(uv.y*90.+sign(s)*9.,d*.006-uT*11.))*.4; vec3 side=mix(tint,uCool,smoothstep(.45,1.,uFill)*.75);
    // he rides out in front of it, and is the last thing it takes
    g+=(mix(side,vec3(1.),.75)*exp(-pow(d/(w*.42),2.))*5.*uFill+side*exp(-d/w)*uFill*(.35+2.6*ray*ray)+mix(side,vec3(1.),.45)*pow(uFill,4.)*(1.1+2.2*ray))*mix(1.,.22+.78*smoothstep(.72,.97,uFill),m); }
  o=vec4(1.-(1.-clamp(c,0.,1.))*exp(-g),1.);
}`;
  const SPOT = `#version 300 es
layout(location=0) in vec4 a; layout(location=1) in vec4 c; out vec4 k; uniform vec3 uC,uF,uR,uU; uniform vec2 uLens,uRes; out float z,big,side; uniform vec3 uN;
void main(){ vec3 d=a.xyz-uC; z=dot(d,uF); side=dot(d,uN)/max(a.w,1e-4); k=c; vec2 p=vec2(dot(d,uR)/uLens.x,-dot(d,uU)/uLens.y)/max(z,.01); gl_Position=z<.3?vec4(2.,2.,0.,1.):vec4(p,0.,1.); gl_PointSize=clamp(a.w/max(z,.3)/uLens.y*uRes.y,2.,500.); big=a.w>.08?1.+fract(a.w*977.)*50.:0.; }`;
  const DOT = `#version 300 es
precision highp float; in vec4 k; in float z,big,side; out vec4 o; uniform sampler2D tNear; uniform vec2 uRes; uniform float uOff;
float hash(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
float noise(vec2 p){ vec2 i=floor(p),f=p-i; f=f*f*(3.-2.*f); return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y); }
void main(){ vec2 q=gl_PointCoord*2.-1.; float r=dot(q,q); if(r>1.) discard; vec4 n=texture(tNear,gl_FragCoord.xy/uRes); float d=(n.r*65280.+n.g*255.); float gap=d>.5?uOff+(d-1.)/65534.*6.-3.-z:9.; if(big>0.){ vec2 p=q*2.2+big; float n=noise(p)*.55+noise(p*2.3)*.3+noise(p*5.1)*.15, a=pow(1.-r,1.6)*smoothstep(.28,.8,n)*smoothstep(-.02,.3,gap)*smoothstep(.6,1.6,z); o=vec4((k.r>1.?k.rgb-1.:mix(vec3(.27,.42,.72),vec3(.95,.5,.27),smoothstep(-.03,.03,side+q.x)))*k.a*a,0.); return; } if(gap<-.02) discard; o=vec4(k.rgb*k.a*(exp(-r*5.)-.0067),0.); }`;
  const FINISH = `#version 300 es
precision highp float; in vec2 uv; out vec4 o; uniform sampler2D tSum; uniform float uN; uniform vec2 uStep; uniform float uSeed;
float hash(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
vec3 srgb(vec3 c){ c=clamp(c,0.,1.); return mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c)); }
vec3 at(vec2 p){ return clamp(texture(tSum,p).rgb/uN,0.,1.); }
void main(){ vec3 s=vec3(0.); float w=0.; for(int y=-3;y<=3;y++) for(int x=-3;x<=3;x++){ vec2 d=vec2(x,y)*.5; float k=exp(-dot(d,d)*1.9); s+=k*at(uv+d*uStep); w+=k; } // the larger picture, brought down
  vec3 c=srgb(s/w); o=vec4(c+(hash(gl_FragCoord.xy+uSeed)-.5)/255.,1.); }`;

  let S, P, size, T, spirit;
  const random = (seed) => { let s = seed | 0; return () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  const vao = gl.createVertexArray(), buf = gl.createBuffer();
  const full = () => { gl.bindVertexArray(null); gl.drawArrays(gl.TRIANGLES, 0, 3); };

  const setup = async (sheet, { rider, dunes }) => {
    S = sheet; S.F = await (await fetch(rider + '/take.json')).json(); S.rider = rider; S.dunes = dunes;
    P = { lit: program(VERT, LIT), join: program(VERT, JOIN), spot: program(SPOT, DOT), finish: program(SHOW, FINISH), mend: program(SHOW, MEND), round: program(VERT, ROUND) };
    size = S.size; T = { glow: target(size[0] >> 1, size[1] >> 1, true), one: target(...size), sum: target(...size), norm: target(size[0] >> 1, size[1] >> 1, true) }; spirit = window.MMO_LIGHT(...size, S.look);
  };
  const norm = (v) => { const l = Math.hypot(...v); return v.map((x) => x / l); }, cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  /** a place in Brasscap in the wall's own space */
  const home = (p, at) => { const w = norm(S.way), d = [p[0] - at[0], p[2] - at[2]]; return [d[0] * w[0] + d[1] * w[1], p[1] - at[1], -d[0] * w[1] + d[1] * w[0]]; };

  /** what hangs in the air, at the game's second t: light off his back, sand by the line, red dust where he comes out */
  const motes = (t, me, jaw) => {
    const out = [], r = random(90210), put = (p, size, c, a) => out.push(...p, size, ...c, a), A = S.air ?? {};
    for (let i = 0; i < (A.light ?? 260); i++) { // leaves the light body and is left behind
      const life = 0.35 + r() * 0.75, born = -1.2 + r() * 2.2, x0 = -0.1 - r() * 1.5, y0 = 0.75 + r() * 1.65, z0 = (r() - 0.5) * 0.7, v = [-0.5 - r() * 1.3, (r() - 0.35) * 0.7, (r() - 0.5) * 0.7], s = 0.006 + r() ** 3 * 0.02, warm = r() < 0.28, b = 0.5 + r(), q = (t - born) / life; if (q < 0 || q > 1) continue;
      const a = t - born, x = me[0] + x0 + v[0] * a * 2 + 0.05 * Math.sin(i + a * 9); if (x > -0.03) continue;
      put([x, y0 + v[1] * a, me[2] + z0 + v[2] * a], s * (1 - q * 0.5), warm ? [1, 0.72, 0.4] : [0.42, 0.72, 1], b * Math.min(1, q * 5) * (1 - q) * 1.8);
    }
    for (let i = 0; i < (A.sand ?? 200); i++) { // the dunes' sand, flung up by her hooves
      const x0 = -2.6 + r() * 2.5, z0 = -0.8 + r() * 2.2, y0 = 0.05 + r() ** 2 * 1.2, s = 0.004 + r() ** 3 * 0.012, v = [1.2 + r() * 2, (r() - 0.2) * 1.1, (r() - 0.5) * 0.5], b = 0.25 + r() * 0.6, x = x0 + v[0] * t; if (x > -0.02) continue;
      put([x, y0 + v[1] * t, z0], s, A.sandTint ?? [0.8, 0.85, 1], b);
    }
    for (let i = 0; i < (A.ember ?? 160); i++) {
      const x0 = 0.02 + r() * 3, z0 = -0.8 + r() * 2.2, y0 = 0.05 + r() ** 1.5 * 2.2, s = 0.004 + r() ** 3 * 0.012, v = [0.5 + r() * 1.6, (r() - 0.3) * 0.9, (r() - 0.5) * 0.5], b = 0.35 + r() * 0.7, x = x0 + v[0] * t; if (x < 0.02) continue;
      put([x, y0 + v[1] * t, z0], s, r() < 0.5 ? [1, 0.5, 0.2] : [1, 0.72, 0.36], b);
    }
    for (let i = 0; i < (A.dust ?? 70); i++) { // what her hooves throw up hangs and rolls, and is each world's own colour on its own side of the line (the shader's)
      const x = -3.0 + r() * 3.6, y = 0.05 + r() ** 1.6 * 0.95, z = me[2] + (r() - 0.45) * 1.5, s = 0.16 + r() * 0.3, v = [0.5 + r(), 0.2 + r() * 0.5, (r() - 0.5) * 0.4], a = t * 0.8, b = 0.1 + r() * 0.16, px = x + v[0] * a;
      put([px, y + v[1] * a, z + v[2] * a], s * (1 + t), [0, 0, 0], b * (px < 0 ? 0.6 : 1));
    }
    if (jaw) for (let i = 0; i < (A.breath ?? 14); i++) { const q = r(), w = r() - 0.5; put([jaw[0] + 0.2 + q * 0.3, jaw[1] - 0.1 - q * 0.12 + w * 0.06, jaw[2] + 0.02 + (r() - 0.5) * 0.14], 0.085 + q * 0.1, [2, 1.9, 1.82], 0.14 * (1 - q)); }
    for (let i = 0; i < (A.spark ?? 90); i++) { // where the line touches him
      const life = 0.05 + r() * 0.16, born = -0.1 + r() * 1.6, q = (t - born) / life, y0 = 0.5 + r() * 2, z0 = (r() - 0.5) * 0.5, v = [(r() - 0.6) * 2.4, (r() - 0.3) * 2, (r() - 0.2) * 1.6]; if (q < 0 || q > 1) continue; const a = t - born;
      put([v[0] * a, y0 + v[1] * a - 3 * a * a, me[2] + 0.25 + z0 + v[2] * a], 0.011 * (1 - q * 0.6), v[0] < 0 ? [0.7, 0.88, 1] : [1, 0.8, 0.5], 2 * (1 - q));
    }
    return new Float32Array(out);
  };

  /** film frame f: the mean of the pictures recorded for it */
  const frame = async (f, name) => {
    const shots = S.film.map((v, i) => [v, i]).filter(([v]) => Math.floor(v + 1e-6) === f).map(([, i]) => i); if (!shots.length) throw new Error('no picture for film frame ' + f);
    onto(T.sum); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    for (const i of shots) {
      const id = String(i).padStart(5, '0'), F = S.F.frames[i], [dunes, played, lit, mask, near, normal] = await Promise.all([picture(`${S.dunes}/bare/${id}.jpg`), picture(`${S.rider}/played/${id}.jpg`), picture(`${S.rider}/lit/${id}.png`), picture(`${S.rider}/mask/${id}.png`), picture(`${S.rider}/near/${id}.png`, true), picture(`${S.rider}/normal/${id}.png`)]);
      const l = lens(S.cam, S.film[i]), th = Math.tan(l.fov * Math.PI / 360), R = norm(cross(l.see, [0, 1, 0])), U = cross(R, l.see), n = norm(cross([l.p[0], 0, l.p[2]], [0, 1, 0])), N = n[0] > 0 ? n : n.map((v) => -v), t = S.clock[i], me = home(F.world, F.line);
      const cam = { uC: l.p, uF: l.see, uR: R, uU: U, uN: N, uLens: [th * 16 / 9, th], uT: t }, key = (k, d) => line(S[k] ?? d, S.film[i]);
      // his light, drawn here and not by the recorder: from mended normals
      gl.disable(gl.BLEND); [cv.width, cv.height] = size; gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, ...size); use(P.mend, { uPx: [1 / size[0], 1 / size[1]] }, { tNorm: normal }); full();
      const mended = copy(cv); onto(T.norm); use(P.round, {}, { tNorm: mended, tMask: mask }); full(); gl.bindTexture(gl.TEXTURE_2D, T.norm.t); gl.generateMipmap(gl.TEXTURE_2D);
      const light = copy(spirit([bits(lit), cv, bits(mask)], { chest: F.chest, tall: Math.abs(F.feet[1] - F.head[1]) * size[1], image: true })); [cv.width, cv.height] = [W, H];
      onto(T.glow); use(P.lit, cam, { tLight: light }); full(); gl.bindTexture(gl.TEXTURE_2D, T.glow.t); gl.generateMipmap(gl.TEXTURE_2D);
      onto(T.one); use(P.join, { ...cam, uOff: F.off, uRim: key('rim', 1), uForm: key('form', 1), uSat: key('sat', 1.5), uBody: key('body', 1.15), uBloom: key('bloom', 0.5), uGround: key('ground', 1.5), uLine: key('line', 1), uFill: key('fill', 0), uDim: key('dim', 1), uSoft: key('soft', 9), uCool: S.cool ?? [0.3, 0.62, 1], uWarm: S.warm ?? [1, 0.5, 0.22], uFeet: [me[0], me[2]] }, { tDunes: dunes, tPlayed: played, tLight: light, tMask: mask, tNear: near, tNorm: T.norm.t, tGlow: T.glow.t }); full();
      const m = motes(t, me, F.bones.jaw && home(F.bones.jaw, F.line)); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE_MINUS_DST_COLOR, gl.ONE); // light on light, never past white
      gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, m, gl.DYNAMIC_DRAW); for (const k of [0, 1]) { gl.enableVertexAttribArray(k); gl.vertexAttribPointer(k, 4, gl.FLOAT, false, 32, k * 16); }
      use(P.spot, { uC: l.p, uF: l.see, uR: R, uU: U, uN: N, uLens: cam.uLens, uRes: size, uOff: F.off }, { tNear: near }); gl.drawArrays(gl.POINTS, 0, m.length / 8);
      gl.blendFunc(gl.ONE, gl.ONE); onto(T.sum); use(ADD ?? (ADD = program(VERT, '#version 300 es\nprecision highp float; in vec2 uv; out vec4 o; uniform sampler2D t; void main(){ o=vec4(texture(t,uv).rgb,1.); }')), {}, { t: T.one.t }); full(); gl.disable(gl.BLEND);
      for (const x of [dunes, played, lit, light, mended, mask, near, normal]) { x.bits?.close(); gl.deleteTexture(x); }
    }
    onto(null); use(P.finish, { uN: shots.length, uStep: [1 / W, 1 / H], uSeed: f * 7.3 }, { tSum: T.sum.t }); full();
    const e = gl.getError(); if (e) throw new Error('gl ' + e);
    const b = await new Promise((ok) => cv.toBlob(ok, 'image/jpeg', 0.96)), r = await fetch('/__mmo/put?path=' + encodeURIComponent(name), { method: 'POST', body: b }); if (!r.ok) throw new Error(`${name}: ${r.status}`);
  };
  let ADD = null;
  globalThis.OPEN = { setup, frame };
})();
