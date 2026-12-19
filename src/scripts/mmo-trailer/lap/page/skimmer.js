// Skimmer, near enough to fill a third of the picture. The room's own manta is
// made to be seen from behind and above: two flat sheets for wings, and horns
// that stand off his head. This is the same animal in the same colours, lit by the
// room's own material: one body whose wings beat from the shoulder and bend to the
// tip, horns that grow out of the head, and a painted back. LAP_SKIMMER( his group,
// the room's meshes ) puts it in their place and gives back what moves it.
(() => {
  const HALF = 4.7, ACROSS = 18, DEEP = 10; // metres from the middle to a wing's tip; how finely he is cut, across one wing and from front to back
  // where his front and back edges are, and how thick he is above the middle, from the spine (0) to the tip (1)
  const FRONT = [[0, 1.78], [0.09, 1.86], [0.15, 1.72], [0.22, 1.40], [0.45, 0.95], [0.70, 0.42], [0.88, -0.10], [1, -0.72]], BACK = [[0, -1.72], [0.12, -1.66], [0.30, -1.28], [0.55, -0.98], [0.80, -0.86], [1, -0.80]], THICK = [[0, 0.34], [0.10, 0.31], [0.20, 0.21], [0.36, 0.11], [0.65, 0.05], [1, 0.008]];
  const VERT = 'attribute vec4 aLoc; varying vec4 vLoc;';
  const PAINT = `
varying vec4 vLoc;
float skHash(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
float skNoise(vec2 p){ vec2 i=floor(p),f=p-i; f=f*f*(3.-2.*f); return mix(mix(skHash(i),skHash(i+vec2(1,0)),f.x),mix(skHash(i+vec2(0,1)),skHash(i+vec2(1,1)),f.x),f.y); }
float skLine(vec2 p,vec2 a,vec2 b){ vec2 d=b-a; float t=clamp(dot(p-a,d)/dot(d,d),0.,1.); return length(p-a-d*t); }
// p: metres from his middle, across and towards the head; kind 1 back, -1 belly, 2 horns, 3 eye; edge: 0 at the rim, 1 in the middle
vec3 skPaint(vec2 p,float kind,float edge){
  vec3 night=vec3(.010,.026,.135), blue=vec3(.030,.100,.440), day=vec3(.070,.220,.700), pale=vec3(.36,.60,.90); float x=abs(p.x), n=skNoise(p*2.3)+.5*skNoise(p*5.1);
  if(kind>2.5) return vec3(.006,.006,.014);
  if(kind>1.5) return mix(night*1.5,blue,smoothstep(1.7,2.5,p.y));
  if(kind<0.){ vec3 c=mix(vec3(.46,.62,.80),vec3(.90,.95,1.),smoothstep(.02,.40,edge+.10*n)); c=mix(c,vec3(.16,.26,.48),smoothstep(.13,.0,edge)*.8); for(int i=0;i<5;i++){ float z=1.02-.22*float(i); c=mix(c,vec3(.10,.16,.34),smoothstep(.035,.015,skLine(vec2(x,p.y),vec2(.34,z+.05),vec2(.72-.03*float(i),z-.04)))*.85); } return mix(c,vec3(.05,.08,.22),smoothstep(.50,.34,x)*smoothstep(1.48,1.62,p.y)); }
  float from=smoothstep(.0,.62,edge+.16*(n-.75)); vec3 c=mix(night,mix(blue,day,smoothstep(.45,1.,edge)*.75),from); // dark round the rim, lighter over the back
  float ray=abs(fract((atan(p.y-2.2,x+.9)+3.2)*9.)-.5); c*=1.-.20*smoothstep(.16,.03,ray)*smoothstep(1.,2.1,x)*smoothstep(.05,.25,edge); // the fingers of the wing under the skin
  c=mix(c,night*1.3,smoothstep(.17,.05,x+.05*n)*smoothstep(1.2,.7,p.y)*.7); // down the spine
  vec2 q=vec2(x-1.18,p.y-.72); q=mat2(.86,.50,-.50,.86)*q; float patch1=length(q*vec2(1.,2.1))+.16*(n-.75), hook=length(vec2(x-.80,p.y-.98)*vec2(1.2,1.5))+.08*n; c=mix(c,pale,max(smoothstep(.70,.58,patch1),smoothstep(.34,.26,hook))*.80); // the light shoulders mantas have
  for(int i=0;i<2;i++){ float s=i==0?.34:.19; vec2 g=vec2(x,p.y)/s+float(i)*5.3, k=floor(g); float h=skHash(k+(p.x<0.?31.:7.)), r=(.13+.20*skHash(k+2.7)); vec2 o=vec2(skHash(k+1.1),skHash(k+8.3))*.5+.25; c=mix(c,pale*1.05,smoothstep(r,r-.07,length(g-k-o))*step(h,i==0?.40:.28)*smoothstep(1.2,1.9,x)*smoothstep(.10,.24,edge)*smoothstep(4.2,3.4,x)*.85); } // stars over the wings
  float scar=min(min(skLine(p,vec2(-1.75,.10),vec2(-2.55,-.28)),skLine(p,vec2(-1.95,.24),vec2(-2.70,-.10))),min(skLine(p,vec2(-.62,-.62),vec2(-1.05,-1.05)),skLine(p,vec2(2.1,.22),vec2(2.8,-.22)))); c=mix(c,vec3(.56,.72,.90),smoothstep(.030,.012,scar)*.9); // old scars
  for(int i=0;i<3;i++){ vec2 o=vec2(.36+.24*float(i),.34-.50*float(i)); float d=length((vec2(x,p.y)-o)*vec2(1.,.8)); c=mix(c,vec3(.10,.42,.75),smoothstep(.30,.10,d)*.55); if(d<.105) c=vec3(1.05,2.1,2.0); } // the lights on his back
  return mix(c,vec3(.75,1.25,1.22),smoothstep(3.86,4.12,x+.12*(n-.75))); } // and at his wings' tips
`;
  globalThis.LAP_SKIMMER = (fx, { scale = 1 } = {}) => {
    const group = fx.manta, was = fx.wingL, Mesh = was.constructor, Geo = was.geometry.constructor, Att = was.geometry.attributes.position.constructor, line = window.LAP_PATH.line, old = group.children.filter((o) => o.isMesh && o !== fx.tail);
    const pos = [], loc = [], idx = [], rest = []; // rest: what is bent: [metres out along the wing, side, up from the skin's middle, towards the head, 0-1 from front to back]
    const add = (r, l) => { rest.push(r); loc.push(...l); pos.push(0, 0, 0); return rest.length - 1; };
    const W = 2 * ACROSS + 1;
    for (const top of [1, -1]) {
      const base = rest.length;
      for (let i = 0; i < W; i++) for (let j = 0; j <= DEEP; j++) {
        const side = i < ACROSS ? -1 : 1, s = Math.abs(i - ACROSS) / ACROSS, u = s ** 1.12, c = j / DEEP, e = c * c * (3 - 2 * c) * 0.5 + c * 0.5, a = line(FRONT, u), b = line(BACK, u), z = a + (b - a) * e, full = Math.sin(Math.PI * Math.min(1, e ** 0.72)) ** 0.75;
        add([u * HALF, side, top * line(THICK, u) * full * (top > 0 ? 1 : 0.62), z, c], [side * u * HALF, z, top, Math.min(1, Math.min(e * (a - b), (1 - e) * (a - b), (1 - u) * HALF * 0.8) / 0.95)]);
      }
      for (let i = 0; i < W - 1; i++) for (let j = 0; j < DEEP; j++) { const a = base + i * (DEEP + 1) + j, b = a + DEEP + 1; if (top > 0) idx.push(a, b, a + 1, b, b + 1, a + 1); else idx.push(a, a + 1, b, b, a + 1, b + 1); }
    }
    // the horns: out of the front of the head, forward and round towards each other
    const LINE = [[0.40, 0.02, 1.30, 0.20, 0.17], [0.47, 0.03, 1.62, 0.19, 0.17], [0.53, 0.04, 1.92, 0.15, 0.15], [0.52, 0.03, 2.20, 0.105, 0.125], [0.44, 0.0, 2.44, 0.07, 0.09], [0.33, -0.03, 2.60, 0.02, 0.03]], R = 8;
    for (const side of [1, -1]) {
      const base = rest.length; for (const [x, y, z, w, h] of LINE) for (let k = 0; k < R; k++) { const a = k / R * 2 * Math.PI; add([x + Math.cos(a) * w, side, y + Math.sin(a) * h, z, -1], [side * x, z, 2, 1]); }
      for (let i = 0; i < LINE.length - 1; i++) for (let k = 0; k < R; k++) { const a = base + i * R + k, b = base + i * R + (k + 1) % R, c = a + R, d = b + R; if (side > 0) idx.push(a, b, c, b, d, c); else idx.push(a, c, b, b, c, d); }
      const ball = rest.length; for (let i = 0; i <= 6; i++) for (let k = 0; k < 10; k++) { const t = i / 6 * Math.PI, p = k / 10 * 2 * Math.PI; add([0.735 + 0.115 * Math.sin(t) * Math.cos(p), side, 0.075 + 0.115 * Math.cos(t), 1.50 + 0.14 * Math.sin(t) * Math.sin(p), -1], [0, 0, 3, 1]); } // an eye on each side
      for (let i = 0; i < 6; i++) for (let k = 0; k < 10; k++) { const a = ball + i * 10 + k, b = ball + i * 10 + (k + 1) % 10, c = a + 10, d = b + 10; if (side > 0) idx.push(a, b, c, b, d, c); else idx.push(a, c, b, b, c, d); }
    }
    const g = new Geo(); g.setAttribute('position', new Att(new Float32Array(pos), 3)); g.setAttribute('color', new Att(new Float32Array(pos.length).fill(1), 3)); g.setAttribute('aLoc', new Att(new Float32Array(loc), 4)); g.setIndex(idx);
    const from = was.material, mat = from.clone(), key = from.customProgramCacheKey; mat.side = 0;
    const graft = (text, find, put) => { if (text.split(find).length !== 2) throw new Error('skimmer: the room has changed: ' + find); return text.replace(find, () => put); };
    mat.customProgramCacheKey = () => key.call(from) + ':skimmer';
    mat.onBeforeCompile = (sh, r) => {
      from.onBeforeCompile(sh, r);
      sh.vertexShader = graft(graft(sh.vertexShader, '#include <common>', '#include <common>\n' + VERT), '#include <begin_vertex>', '#include <begin_vertex>\nvLoc=aLoc;');
      let t = graft(sh.fragmentShader, 'void main() {', PAINT + '\nvoid main() {');
      // under the sea the net of light runs over him; above it he is wet, and the sun and the sky stand in the water on his back
      t = graft(t, 'vec3 tEm = max(diffuseColor', `diffuseColor.rgb=skPaint(vLoc.xy,vLoc.z,vLoc.w); float skSea=smoothstep(-.02,.25,uSeaLevel-vWPos.y), skUp=step(0.,vLoc.z)*step(vLoc.z,1.5);
  float skNet=caustic(vWPos.xz*.62+vWPos.y*.2,uTime*1.25)+.45*caustic(vWPos.zx*1.15+3.7,uTime*1.7); if(max(diffuseColor.r,diffuseColor.g)<1.) diffuseColor.rgb=min(diffuseColor.rgb*(1.+1.5*skNet*skSea*skUp)+vec3(.05,.20,.26)*skNet*skSea*skUp,vec3(.99));
  vec3 tEm = max(diffuseColor`);
      t = graft(t, 'vec3 tGlow = totalEmissiveRadiance', `{ float dry=1.-skSea, run=skNoise(vec2(vLoc.x*5.5+.6*skNoise(vLoc.xy*3.),vLoc.y*.9+uTime*3.)); vec3 nn=normalize(tNw+vec3(run-.5,0.,skNoise(vLoc.xy*4.+uTime*2.)-.5)*.22); float face=clamp(dot(nn,tV),0.,1.), sun1=max(dot(normalize(uSunDir+tV),nn),0.), glint=smoothstep(.982,.994,sun1)*.60+smoothstep(.88,.99,sun1)*.07; float sheen=pow(1.-face,2.5);
    tCol+=dry*step(0.,vLoc.z)*(glint*vec3(1.,.97,.88)+sheen*vec3(.30,.52,.80)*.55+smoothstep(.76,.86,run)*skUp*vec3(.22,.36,.52)*.28); tCol*=mix(.86,1.,smoothstep(.0,.5,face)); }
  vec3 tGlow = totalEmissiveRadiance`);
      sh.fragmentShader = t;
    };
    const body = new Mesh(g, mat); body.castShadow = true; body.frustumCulled = false; body.name = 'skimmer'; group.add(body); for (const o of old) o.visible = false;
    const P = g.attributes.position, N = 24, way = { 1: [], '-1': [] };
    /** lift: how far each wing is raised, radians at the shoulder [left, right]; beat: how hard he beats; t: where in the beat he is */
    const move = ({ lift = [0, 0], beat = 0.5, t = 0 }) => {
      for (const side of [1, -1]) { let x = 0, y = 0; const up = side > 0 ? lift[0] : lift[1], L = way[side]; L.length = 0; for (let k = 0; k <= N; k++) { const s = k / N, out = Math.max(0, s - 0.13) / 0.87, a = up * Math.min(1, s / 0.22) + beat * (0.55 * Math.sin(t) * Math.min(1, out * 3) + 1.15 * out * Math.sin(t - 1.5 * out - 0.35)); L.push([x, y, a, beat * out * Math.cos(t - 1.5 * out)]); x += Math.cos(a) * HALF / N; y += Math.sin(a) * HALF / N; } }
      rest.forEach(([d, side, h, z, c], i) => {
        if (c < 0) { P.setXYZ(i, side * d, h, z); return; } const k = Math.min(N - 1e-4, d / HALF * N), n = Math.floor(k), u = k - n, A = way[side][n], B = way[side][n + 1], x = A[0] + (B[0] - A[0]) * u, y = A[1] + (B[1] - A[1]) * u, a = A[2] + (B[2] - A[2]) * u, w = A[3] + (B[3] - A[3]) * u;
        P.setXYZ(i, side * (x - Math.sin(a) * h), y + Math.cos(a) * h + (c - 0.35) * -0.42 * w, z);
      });
      P.needsUpdate = true; g.computeVertexNormals();
    };
    move({}); return { move, scale, body };
  };
})();
