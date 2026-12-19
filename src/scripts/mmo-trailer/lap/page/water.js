// The lens goes under the sea and comes out of it. The game changes from air to
// water between two frames; here the surface takes six to pass the glass, with
// foam on it, bubbles under it and drops afterwards. Also the sea where a wall
// cuts it off (it pours through, instead of standing there like a block), and the
// water that runs off Skimmer when he leaps. Drawn on the finished picture
// (border.js, LAP_AFTER). Runs after border.js. Frames are the lap's own.
(() => {
  const { line } = globalThis.LAP_PATH, G = globalThis.LAP_GLSL;
  // where the surface stands on the glass, from the top (0) to the bottom (1) of the picture
  const DOWN = [[298, 1.22], [299, 1.02], [300, 0.87], [301, 0.72], [302, 0.57], [303, 0.40], [304, 0.14], [305, -0.10], [306, -0.3]];
  const UP = [[341, -0.3], [342, -0.10], [343, 0.10], [344, 0.28], [345, 0.46], [346, 0.74], [347, 0.98], [348, 1.2], [349, 1.35]];
  const SEA = 0.14, UNDER = [303, 345]; // the sea's own height in the room, and the first and last picture the game drew under it
  const POUR = [[268, 0], [276, 1], [300, 1], [303, 0]]; // the sea coming through the wall it is cut off by
  const FRAG = `#version 300 es
precision highp float; in vec2 uv; out vec4 o;
uniform sampler2D tA,tMask,tAir; uniform mat3 uQ; uniform vec3 uEye; uniform vec2 uTan; uniform float uLine,uWet,uTime,uPour,uWall,uSea,uOff,uDrops,uBubbles,uTurn; uniform vec2 uHim;
float hash(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
float noise(vec2 p){ vec2 i=floor(p),f=p-i; f=f*f*(3.-2.*f); return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y); }
float fbm(vec2 p){ float s=0.,a=.5; for(int i=0;i<4;i++){ s+=a*noise(p); p=mat2(1.6,1.2,-1.2,1.6)*p+7.3; a*=.5; } return s; }
vec3 at(vec2 p){ p=clamp(p,.001,.999); return texture(tA,vec2(p.x,1.-p.y)).rgb; }
const float ASPECT=1.7778;
// round things in a grid of cells: how far into one this pixel is (0 outside), and which way its edge lies
vec3 rounds(vec2 p,float size,float share,float grown,vec2 move){ vec2 q=p/size+move, c=floor(q), f=q-c-.5; float r=hash(c+3.1); if(r>share) return vec3(0.); float R=(.10+.28*pow(hash(c+9.7),1.6))*grown; if(R<.01) return vec3(0.); vec2 d=f-(vec2(hash(c+1.3),hash(c+5.9))-.5)*(1.-2.*R); float l=length(d)/R; return l>1.?vec3(0.):vec3(sqrt(1.-l*l),d/R); }
void main(){
  vec2 p=uv, w=vec2(uv.x*ASPECT,uv.y); float shine=0.;
  for(int i=0;i<2;i++){ float s=i==0?.105:.05; vec3 d=rounds(w,s,uDrops>0.&&length((uv-uHim)*vec2(ASPECT,1.))>.36?(i==0?.20:.26*smoothstep(.35,.65,noise(w*2.3+7.))):0.,uDrops,vec2(float(i)*.37,-uTurn*(i==0?.8:.25))); if(d.x>0.){ p-=d.yz*vec2(.6,1.)*s*(.55+.5*d.x); shine+=smoothstep(.55,.95,dot(normalize(vec3(d.yz,d.x)),normalize(vec3(-.5,-.65,.6))))*.8-.22*smoothstep(.5,.05,d.x); } } // drops on the glass, each a small lens
  float wave=.022*sin(w.x*3.1+uTime*7.)+.07*(fbm(vec2(w.x*2.2+uTime*1.6,uTime*1.1))-.5)+.05*(w.x-.89), d=uv.y-uLine-wave; // below the surface where d > 0
  float far=abs(d);
  if(uWet<.5&&d>0.) p+=vec2(noise(w*9.+uTime*5.)-.5,noise(w*8.-uTime*4.+4.)-.5)*.022*smoothstep(0.,.04,d);
  vec3 c=at(p)+shine*.55; float m=texture(tMask,p).r;
  if(uPour>0.){ vec3 D=uQ*vec3((p.x*2.-1.)*uTan.x,(1.-p.y*2.)*uTan.y,-1.); float t=(uWall-uEye.x)/D.x; vec3 X=uEye+D*t; // the sea falls through the wall
    float before=mix(1.,smoothstep(0.,1.4,uOff-t),m); if(t>0.&&t<60.&&before>0.){ float y=X.y-uSea-.10*sin(X.z*.8+uTime*3.)-.12*(noise(vec2(X.z*1.1,uTime*2.))-.5), z=X.z+.25*noise(vec2(X.z,y*.5)); float streak=fbm(vec2(z*2.6,y*.42+uTime*2.6)), thin=noise(vec2(z*9.,y*.8+uTime*5.2)), lip=exp(-pow((y+.06)/.22,2.));
      float a=smoothstep(.10,-.04,y)*(.62+.38*smoothstep(.3,.6,streak)); a*=smoothstep(-9.5,-2.,y+3.*fbm(vec2(z*.7,uTime*1.5))); vec3 k=mix(vec3(.10,.52,.70),vec3(.90,.98,1.),smoothstep(.34,.66,streak*.72+thin*.34+.10*smoothstep(-1.,-6.,y))); a=max(a,lip*.95); k=mix(k,vec3(.97,1.,1.),lip);
      c=mix(c,k,clamp(a,0.,1.)*uPour*before*smoothstep(58.,16.,t)); } }
  if(uWet<.5){ float k=smoothstep(-.004,.012,d); vec3 deep=mix(vec3(.10,.66,.78),vec3(.02,.36,.58),smoothstep(0.,.9,d)); c=mix(c,mix(c*vec3(.34,.80,.95),deep,.66-.30*smoothstep(.2,.8,m)),k); }
  else { float k=smoothstep(.004,-.012,d); vec3 sky=texture(tAir,p).rgb; c=mix(c,mix(sky,vec3(.80,.95,1.),.35*smoothstep(-.10,0.,d)),k); }
  // the skin itself: a bright edge, torn foam along it, and what is dragged down with it
  float torn=fbm(vec2(w.x*7.+uTime*2.,d*16.-uTime*3.)), foam=smoothstep(.20,.62,torn+.62*exp(-far/.035)-.30-far*3.2*(d>0.?.75:1.5)); foam=max(foam,exp(-pow(d/.007,2.)));
  float live=smoothstep(1.28,1.05,uLine)*smoothstep(-.28,-.08,uLine); c=mix(c,mix(vec3(.62,.90,.98),vec3(.98,1.,1.),smoothstep(.3,.8,foam)),clamp(foam,0.,1.)*.94*live);
  for(int i=0;i<3;i++){ float s=i==0?.075:i==1?.036:.018, share=(i==0?.10:i==1?.18:.16)*max(uBubbles,live*smoothstep(.55,.0,d))*smoothstep(.32,.66,fbm(w*2.1+vec2(0.,uTime*1.4))); vec3 b=rounds(w,s,d>0.?share:0.,1.,vec2(.2*sin(uTime*3.+float(i)),uTime*(1.6+float(i)*1.4))); if(b.x>0.){ float rim=smoothstep(.75,.1,b.x), spot=smoothstep(.8,.97,dot(normalize(vec3(b.yz,b.x)),normalize(vec3(-.45,-.6,.66)))); c=mix(c,vec3(.86,.98,1.),rim*.55+spot*.9); } } // air going up
  o=vec4(clamp(c,0.,1.),1.); }`;
  const VERT = '#version 300 es\nout vec2 uv; void main(){ vec2 p=vec2(gl_VertexID&1,gl_VertexID>>1)*2.; uv=vec2(p.x,1.-p.y); gl_Position=vec4(p*2.-1.,0.,1.); }';
  const random = (seed) => { let s = seed | 0; return () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };

  // water in the air, in the room's own metres: thrown up where he goes in and comes out, and running off him as he flies
  const r = random(71), drops = [];
  for (let i = 0; i < 900; i++) { const a = r() * 6.283, v = 1.2 + 3.6 * r(); drops.push({ born: 296 + 5 * r() ** 1.5, on: [(r() - 0.3) * 3, null, (r() - 0.5) * 3.4], v: [Math.cos(a) * v * 0.7 + 3, 2 + 5.5 * r() ** 2, Math.sin(a) * v], life: 10 + 16 * r(), size: 9 + 44 * r() ** 4 }); }
  for (let i = 0; i < 1500; i++) { const a = r() * 6.283, v = 1.2 + 3.4 * r(); drops.push({ born: 344.5 + 7 * r() ** 1.5, on: [(r() - 0.5) * 3, null, (r() - 0.5) * 3.6], v: [Math.cos(a) * v * 0.8 + 5, 2.4 + 6.5 * r() ** 2, Math.sin(a) * v], life: 12 + 18 * r(), size: 9 + 52 * r() ** 4 }); }
  for (let i = 0; i < 2600; i++) { const side = r() < 0.5 ? -1 : 1, out = r(); drops.push({ born: 345 + 15 * r() ** 1.3, on: [-0.2 - 1.3 * r() * (1 - out * 0.4), 0.18, side * (0.3 + 1.9 * out)], wing: true, v: [9.5 + 2.5 * r(), -0.6 + 0.8 * r(), side * 0.7 * r()], life: 8 + 14 * r(), size: 8 + 26 * r() ** 3 }); }
  const roll = (f) => line([[344, 0.6], [348, 0.56], [364, 0.42]], f);

  // what is seen over the surface while the lens is still under it: the nearest picture the game drew in the air, [room's frame, with the rider or without]
  const OVER = { 303: [302, 'bare'], 304: [302, 'bare'], 342: [346, 'bare'], 343: [346, 'bare'], 344: [346, 'bare'], 345: [346, 'played'] };
  const picture = async (gl, path) => { const b = await createImageBitmap(await (await fetch('/' + path)).blob(), { colorSpaceConversion: 'none' }), t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB8, gl.RGB, gl.UNSIGNED_BYTE, b); b.close(); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v); return t; };

  let P = null, L, shot, buf, vao;
  globalThis.LAP_AFTER = async ({ gl, f, S, cam, hero, any, worlds, at, onScreen, H, W }) => {
    const lap = f + (S.startsAt - 1440), take = any.t, i0 = any.i - f, level = line(lap < 320 ? DOWN : UP, lap), pour = lap < 320 ? line(POUR, lap) : 0, wet = lap >= UNDER[0] && lap <= UNDER[1] ? 1 : 0;
    const F = (n) => take.frames[Math.max(0, Math.min(take.frames.length - 1, n))], where = (g) => { const n = g + i0, k = Math.floor(n), a = F(k), b = F(k + 1), t = n - k; return [0, 1, 2].map((c) => (c === 1 ? a.world[1] + (b.world[1] - a.world[1]) * t : a.at[c] + (b.at[c] - a.at[c]) * t)); };
    const ours = S.takes.reef && take === any.t && take.dir.endsWith('/reef'), drip = ours ? lap : -1;
    const busy = (level > -0.29 && level < 1.29) || pour > 0 || (lap > 304 && lap < 318) || (lap > 344 && lap < 362) || (lap >= 296 && lap < 304); if (!busy) return;
    if (!P) {
      const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error('water: ' + gl.getShaderInfoLog(x)); return x; };
      const made = (v, g) => { const p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, v)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, g)); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p)); return p; };
      P = made(VERT, FRAG); L = made(G.STREAKS_V, G.STREAKS_F); buf = gl.createBuffer(); vao = gl.createVertexArray();
      gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, buf); for (const [k, size, off] of [['c', 2, 0], ['ab', 4, 2], ['look', 4, 6], ['wide', 2, 10]]) { const l = gl.getAttribLocation(L, k); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, size, gl.FLOAT, false, 48, off * 4); } gl.bindVertexArray(null);
      shot = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, shot); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    }
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, W, H);
    if (drip > 0 && !wet) { // the drops
      const now = where(f), before = at(f - 0.15), after = at(f + 0.15), list = [], corner = [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]];
      for (const b of drops) {
        const age = lap - b.born; if (age < 0 || age > b.life) continue; const h = where(b.born - (S.startsAt - 1440)), a = b.wing ? roll(b.born) : 0, on = b.wing ? [b.on[0], b.on[1] + Math.sin(-a) * b.on[2] + Math.abs(b.on[2]) * 0.3, Math.cos(a) * b.on[2]] : b.on;
        const pos = (g) => { const s = Math.max(0, g) / 30, e = (1 - Math.exp(-s * 1.1)) / 1.1; return [h[0] + on[0] + b.v[0] * e, (b.wing ? h[1] + on[1] : SEA) + b.v[1] * e - 4.9 * s * s - now[1], h[2] + on[2] + b.v[2] * e]; };
        const p = pos(age - 0.35), q = pos(age + 0.15); if (q[1] + now[1] < SEA) continue; const A = onScreen(before, p), B = onScreen(after, q); if (!A || !B) continue; const px = H / 2 / cam.tan[1] / B[2] / 1000, k = age / b.life;
        list.push([A[0], 1 - A[1], B[0], 1 - B[1], 0.86, 0.96, 1, -Math.min(1, age + 0.4) * (1 - k) ** 0.8 * 0.95, Math.max(1.2, b.size * px), Math.max(1.2, b.size * px)]);
      }
      if (list.length) { const data = new Float32Array(list.length * 72); list.forEach((s, i) => corner.forEach((c, j) => data.set([...c, ...s], (i * 6 + j) * 12))); gl.useProgram(L); gl.uniform2f(gl.getUniformLocation(L, 'uRes'), W, H); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_COLOR); gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW); gl.drawArrays(gl.TRIANGLES, 0, list.length * 6); gl.bindVertexArray(null); gl.disable(gl.BLEND); }
    }
    const over = wet && OVER[lap] ? await picture(gl, `${take.dir}/${OVER[lap][1]}/${String(OVER[lap][0] - lap + any.i).padStart(5, '0')}.jpg`) : null;
    const u = (n) => gl.getUniformLocation(P, n), one = (n, v) => gl.uniform1f(u(n), v), me = where(f), wall = S.takes.leap ? S.walls[S.walls.length - 1].at : 0;
    gl.useProgram(P); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, shot); gl.copyTexImage2D(gl.TEXTURE_2D, 0, gl.RGB, 0, 0, W, H, 0); gl.uniform1i(u('tA'), 0); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, any.mask); gl.uniform1i(u('tMask'), 1); gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, over ?? shot); gl.uniform1i(u('tAir'), 2);
    gl.uniformMatrix3fv(u('uQ'), false, cam.q); gl.uniform3fv(u('uEye'), cam.eye); gl.uniform2fv(u('uTan'), cam.tan);
    one('uLine', level); gl.uniform2fv(u('uHim'), hero.chest); one('uWet', wet); one('uTime', lap / 30); one('uPour', pour); one('uWall', wall); one('uSea', SEA - me[1]); one('uOff', hero.off);
    one('uDrops', line([[344, 0], [347, 1], [350, 0.85], [358, 0]], lap)); one('uTurn', Math.max(0, lap - 344) / 30); one('uBubbles', line([[300, 0], [304, 1], [309, 0.45], [317, 0]], lap));
    gl.drawArrays(gl.TRIANGLES, 0, 3); if (over) gl.deleteTexture(over); const e = gl.getError(); if (e) throw new Error('water: WebGL error ' + e);
  };
})();
