// One recorded layer, put back where it stood (after ../grid/panes.js, for a
// lens that is in the land and not over it). Each frame's picture is cleaned
// once, then every sub-sample looks up, from its own slightly different lens,
// where its point of land is in the recorded picture: so the land has the
// lens's motion blur, the hub's air, and a place in depth among the others. A
// hero goes with the lens, so he is read straight and stays sharp.
import * as THREE from 'three';
import { line } from '../spirit/motion.js';
import { lines } from './wipe.js';
import { json, reel, texture } from '../grid/files.js';
import { bite, HALF, ZONES } from '../grid/zones.js';

const W = 1920, H = 1080, FILM = [1920, 1080];
const quad = 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }';

const CLEAN = (finish) => /* glsl */ `
precision highp float; layout(location=0) out vec4 oCol; layout(location=1) out vec4 oDep; in vec2 vUv; uniform sampler2D tPic,tDep; uniform float uFill,uGhost;
${finish.glsl}
ivec2 at(ivec2 p){ return clamp(p,ivec2(0),ivec2(${W - 1},${H - 1})); }
float cov(ivec2 p){ return texelFetch(tDep,at(p),0).b; }
float far(ivec2 p){ vec4 d=texelFetch(tDep,at(p),0); float v=floor(d.r*255.+.5)*256.+floor(d.g*255.+.5); return v<1.?0.:exp2(v/65535.*12.)-1.; }
void main(){ ivec2 p=ivec2(gl_FragCoord.xy); float a=cov(p), raw=a;
  if(uGhost>0.&&a>0.){ vec3 o=texelFetch(tPic,p,0).rgb; int n=0; if(max(o.r,max(o.g,o.b))<.07) for(int j=-2;j<=2;j++) for(int i=-2;i<=2;i++){ vec3 q=texelFetch(tPic,at(p+ivec2(i,j)),0).rgb; if(max(q.r,max(q.g,q.b))<.045) n++; } if(n>9) a=0.; }
  // a hairline: less here than on both sides of it, one or two pixels off
  if(a<.99) for(int r=1;r<=2;r++) for(int k=0;k<4;k++){ ivec2 o=(k==0?ivec2(1,0):k==1?ivec2(0,1):k==2?ivec2(1,1):ivec2(1,-1))*r; a=max(a,min(cov(p+o),cov(p-o))); }
  a=min(a/uFill,1.);
  vec3 c=texelFetch(tPic,p,0).rgb; float d=far(p);
  // at an edge the picture is mixed with what was behind it there: take the colour from just inside
  if(raw<.98&&a>.004){ vec3 s=vec3(0.); float w=0.; for(int j=-2;j<=2;j++) for(int i=-2;i<=2;i++){ ivec2 q=at(p+ivec2(i,j)); float k=cov(q); if(k<.98) continue; float g=exp(-float(i*i+j*j)*.7); s+=g*texelFetch(tPic,q,0).rgb; w+=g; }
    if(w>0.) c=mix(s/w,c,raw*raw*step(.5,raw)*.5); }
  if(d<=0.){ float n=1e9; for(int j=-2;j<=2;j++) for(int i=-2;i<=2;i++){ float q=far(p+ivec2(i,j)); if(q>0.&&q<n) n=q; } d=n<1e8?n:0.; }
  oCol=vec4(unfinish(c),a); oDep=vec4(d,0.,0.,1.); }`;

const PANE = /* glsl */ `
#include <common>
#include <hub_pars>
uniform sampler2D tCol,tFar,tEdge; uniform mat4 uFlownVP,uFlownWorld,projectionMatrixP,viewMatrixP; uniform vec2 uFlownTan; uniform vec3 uCentre,uLightCol,uHeart; uniform float uRim; uniform vec4 uWear; uniform vec2 uSpan; uniform float uSalt; uniform float uFill; uniform vec3 uWarm,uLow; uniform float uDice,uHero,uLight,uThin,uFeet,uRise,uGhost; uniform vec4 uLeaf; uniform float uDeck;
float far(vec2 uv){ return texelFetch(tFar,clamp(ivec2(uv*vec2(${W}.,${H}.)),ivec2(0),ivec2(${W - 1},${H - 1})),0).r; }
vec3 flown(vec2 uv,float d){ return (uFlownWorld*vec4((uv*2.-1.)*uFlownTan*d,-d,1.)).xyz; }
vec3 ray,fwd;
// from a first guess of how far off it is, to where the recorded land there is as far as the ray says
vec2 walk(float d,out float f,out float dd){ vec2 uv=vec2(0.); f=0.; for(int i=0;i<8;i++){ vec4 c=uFlownVP*vec4(uHubEye+ray*d,1.); uv=c.xy/c.w*.5+.5; f=far(uv); if(f>0.){ float n=max(dot(flown(uv,f)-uHubEye,fwd),.05); d=i<3?n:mix(d,n,.6); } } dd=d; return uv; }
void main(){
  vec4 e=uHubInvProj*vec4(gl_FragCoord.xy/uHubRes*2.-1.,.5,1.); ray=e.xyz/e.w; ray=(uHubCamWorld*vec4(ray/-ray.z,0.)).xyz; fwd=-uHubCamWorld[2].xyz;
  vec2 here=gl_FragCoord.xy/uHubRes, uv=here; float f=far(here), d=f;
  if(uHero<.5){ vec4 w0=uFlownVP*vec4(uHubEye+ray*3e3,1.); d=far(clamp(w0.xy/w0.w*.5+.5,.001,.999)); uv=walk(d>0.?d:60.,f,d); if(f<=0.) uv=walk(5.,f,d); if(f<=0.) uv=walk(400.,f,d); if(any(lessThan(uv,vec2(0.)))||any(greaterThan(uv,vec2(1.)))) discard; }
  vec4 c=texture2D(tCol,uv); if(f<=0.||c.a<.004) discard;
  vec3 wp=uHero>.5?uHubEye+ray*d:uHubEye+ray*d; vec2 q=wp.xz-uCentre.xz;
  // the edge, bitten: the cliff under it stands on the same line
  if(uWear.x>0.&&uHero<.5&&wp.y<uWear.y){ vec4 b=vec4(texture2D(tEdge,vec2(q.x/500.+.5,.125)).r,texture2D(tEdge,vec2(q.y/500.+.5,.375)).r,texture2D(tEdge,vec2(q.x/500.+.5,.625)).r,texture2D(tEdge,vec2(q.y/500.+.5,.875)).r);
    b*=uWear.z; if(min(min(q.y+250.-b.x,250.-q.x-b.y),min(250.-q.y-b.z,q.x+250.-b.w))<0.) discard; }
  if(wp.y>uWear.w&&max(c.r,max(c.g,c.b))<.006) discard; // covered, yet nothing was drawn there
  if(uGhost>0.&&wp.y>48.&&q.x>170.&&max(c.r,max(c.g,c.b))<.06) discard; // what is left of it round the cranes
  if(uGhost>0.&&wp.y>38.&&abs(q.x-50.)<42.&&abs(q.y+172.)<34.&&(wp.y>60.||max(c.r,max(c.g,c.b))<.07)) discard; // and another on the north ridge, that stands higher than the ground
  float low=uGhost*smoothstep(300.,220.,uHubEye.y); if(low>0.&&wp.y>42.){ float hi=max(c.r,max(c.g,c.b)), lo=min(c.r,min(c.g,c.b)), none=max(smoothstep(.4,.62,lo/max(hi,1e-4)),smoothstep(.05,.02,hi));
    c.a*=mix(1.,mix(1.,smoothstep(.03,.2,hi),none)*mix(smoothstep(.1,.3,hi),1.,smoothstep(40.,55.,length(q-vec2(200.,165.)))),low); }
  if(uHero<.5) c.a*=smoothstep(-110.,-60.,wp.y); // deep land goes down into the cloud
  float roll=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))+uDice); if(c.a*(1.-uThin)<=roll) discard;
  float tall=wp.y-uFeet+(roll-.5)*.16; if(uHero>.5&&(tall<uSpan.x||tall>uSpan.y)) discard; // what the next body has taken over
  if(uDeck<1.&&tall-(roll-.5)*.16-1.2*max(0.,length(wp.xz-uHeart.xz)-.3)<.07&&roll>=uDeck) discard; // what he stands on, if he flies
  vec4 clip=projectionMatrixP*(viewMatrixP*vec4(wp,1.)); gl_FragDepth=clamp(clip.z/clip.w*.5+.5,0.,1.);
  if(uHubPass==2){ gl_FragColor=vec4(d,0.,0.,1.); return; } if(uHubPass!=0){ gl_FragColor=hubPassOut(1.); return; }
  vec3 col=c.rgb;
  if(uLeaf.w>0.){ float hi=max(col.r,max(col.g,col.b)), l=dot(col,vec3(.3,.59,.11)), grey=1.-(hi-min(col.r,min(col.g,col.b)))/max(hi,1e-4); col=mix(col,l*uLeaf.rgb,smoothstep(.22,.5,grey)*smoothstep(.08,.22,l)*smoothstep(uLeaf.w,uLeaf.w+14.,wp.y)); }
  if(uSalt>0.){ float hi=max(col.r,max(col.g,col.b)), lo=min(col.r,min(col.g,col.b)), k=uSalt*smoothstep(.62,.85,lo/max(hi,1e-4))*smoothstep(.22,.5,hi); vec2 s=wp.xz*.11+1.3*vec2(hubNoise(wp.xz*.05),hubNoise(wp.zx*.05+7.)); float crack=max(smoothstep(.05,.0,abs(hubNoise(s)-.5)),.6*smoothstep(.04,.0,abs(hubNoise(s*2.7+11.)-.5))); col*=mix(vec3(1.),vec3(1.,.80,.57)*(1.-.45*crack)*(.90+.2*hubNoise(wp.xz*.02)),k); } // a salt flat, not snow
  if(uHero>.5){ vec4 s=viewMatrixP*vec4(uSunDir,0.); vec2 to=normalize(s.xy)*vec2(1.,1.78); float r=0.; for(int k=1;k<=3;k++) r+=texture2D(tCol,uv+to*.0011*float(k)).a; col+=uSunCol*max(0.,c.a-r/3.)*uRim*(.25+2.*col)*smoothstep(.9,1.,c.a); } // the sun along his edge
  float light1=uLight*smoothstep(uRise-.12,uRise+.12,(wp.y-uFeet)/2.8); // his own colours come up from the ground
  if(light1>0.){ // the body as light, the spirit's: blue at its ends, a warm heart, clear toward its edges
    float l=dot(col,vec3(.3,.59,.11)), in1=0.; for(int k=0;k<8;k++){ float a=float(k)*.785; in1+=texture2D(tCol,uv+vec2(cos(a),sin(a)*1.78)*.0045).a; } float edge=1.-in1/8.;
    float heart=length((wp-uHeart)*vec3(1.,.9,1.)); vec3 blue=mix(vec3(.10,.30,.80),vec3(.34,.44,.95),smoothstep(0.,1.6,wp.y-uFeet)), own=blue*(.30+1.2*pow(l,.6))+uLightCol*1.1*exp(-heart*heart*5.)+uLightCol*.35*exp(-heart*heart*1.1)+vec3(.45,.65,1.)*edge*.9;
    col=mix(col,own,light1); if(roll>mix(1.,.62+.5*exp(-heart*heart*2.)+.25*edge,light1)) discard; }
  if(uHero>.5){ float h=wp.y-uFeet, a=(h-uSpan.x)/.07, b=(h-uSpan.y)/.07; col+=vec3(.45,.65,1.)*.8*(exp(-a*a)+exp(-b*b)); col*=1.+uFill*(.3+.9*smoothstep(1.7,2.2,h)); }
  else col*=uWarm*mix(uLow,vec3(1.),smoothstep(26.,40.,wp.y))*mix(1.,hubCloudShade(wp.xz),.7);
  gl_FragColor=vec4(hubHaze(col,wp),1.); }`;

/** the bites of all four sides as a strip for the shader: rows n, e, s, w along x or z */
function edges(i, land) {
  const n = 1024, a = new Float32Array(n * 4); for (let s = 0; s < 4; s++) for (let k = 0; k < n; k++) {
    const t = (k + 0.5) / n * 500 - HALF, [x, z] = [[t, -HALF + 3], [HALF - 3, t], [t, HALF - 3], [-HALF + 3, t]][s], tall = ZONES[i].cap !== undefined && land.low(x, z, 1) > ZONES[i].cap;
    a[s * n + k] = tall ? 0 : bite(i, s, t);
  }
  const t = new THREE.DataTexture(a, n, 4, THREE.RedFormat, THREE.FloatType); t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; return t;
}

/** o: { name, range: [first, last], hero, land } */
export async function layer(root, ctx, finish, o) {
  const zone = o.name.replace(/-hero$/, ''), i = ZONES.findIndex((z) => z.zone === zone), Z = ZONES[i], dir = `${ctx.options.layers}/${o.name}`, pad = (f) => String(f).padStart(5, '0'), C = ctx.options.sheet.change, G = { gain: Z.gain, gamma: Z.gamma, sat: Z.sat, tint: Z.tint, ...ctx.options.grades?.[o.name] ?? ctx.options.grades?.[zone] };
  const spans = Array.isArray(o.range[0]) ? o.range : [o.range], out = (f) => !spans.some(([a, b]) => f >= a && f <= b), [cam0, get] = await Promise.all([json(`${ctx.options.layers}/camera.json`), reel([(f) => `${dir}/played/${pad(f)}.jpg`, (f) => `${dir}/depth/${pad(f)}.png`], out)]); ctx.before.push(get.ready);
  const target = new THREE.WebGLRenderTarget(W, H, { count: 2, depthBuffer: false, generateMipmaps: false, type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter });
  const far = target.textures[1]; far.type = THREE.FloatType; far.format = THREE.RedFormat; far.minFilter = far.magFilter = THREE.NearestFilter;
  const u = { tPic: { value: null }, tDep: { value: null }, uFill: { value: Z.water ? 0.9 : 0.99 }, uGhost: { value: Z.ghost ? 1 : 0 }, ...finish.uniforms(G) };
  const studio = new THREE.Scene(), flat = new THREE.Camera(), m = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, uniforms: u, vertexShader: 'out vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }', fragmentShader: CLEAN(finish), depthTest: false, depthWrite: false, blending: THREE.NoBlending })); m.frustumCulled = false; studio.add(m);
  const bites = !o.hero && ctx.options.bites !== false;
  const v = {
    tCol: { value: target.textures[0] }, tFar: { value: far }, tEdge: { value: bites ? edges(i, o.land) : null }, uFlownVP: { value: new THREE.Matrix4() }, uFlownWorld: { value: new THREE.Matrix4() }, uFlownTan: { value: new THREE.Vector2() },
    uCentre: { value: new THREE.Vector3(Z.centre[0], 0, Z.centre[1]) }, uWear: { value: new THREE.Vector4(bites ? Z.worn : 0, Z.stand ?? 1e4, ctx.options.bitten?.[zone] ?? 1, Z.black && !o.hero ? Z.black : 1e4) }, uDice: { value: 0 }, uHero: { value: o.hero ? 1 : 0 }, uLight: { value: 0 }, uThin: { value: 0 }, uGhost: { value: Z.ghost ? 1 : 0 }, uLeaf: { value: new THREE.Vector4(...(Z.leaf ?? [0, 0, 0, 0])) }, uHeart: { value: new THREE.Vector3() }, uSpan: { value: new THREE.Vector2(-1e4, 1e4) }, uDeck: { value: 1 }, uFill: { value: 0 }, uWarm: { value: new THREE.Vector3(1, 1, 1) }, uLow: { value: new THREE.Vector3(1, 1, 1) }, uSalt: { value: o.hero ? 0 : ctx.options.salt?.[zone] ?? 0 }, uFeet: { value: 0 }, uRise: { value: -1 }, uRim: { value: typeof ctx.options.rim === 'number' ? ctx.options.rim : 0.07 }, uLightCol: { value: new THREE.Vector3(...(C.tint ?? [1.15, 0.82, 0.5])) },
    projectionMatrixP: { value: new THREE.Matrix4() }, viewMatrixP: { value: new THREE.Matrix4() },
  };
  const mat = new THREE.ShaderMaterial({ uniforms: v, vertexShader: quad, fragmentShader: PANE });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat); mesh.frustumCulled = false; mesh.name = o.name; mesh.renderOrder = o.hero ? 1 : 2; root.add(mesh);
  mesh.onBeforeRender = (r, s, cam) => { v.projectionMatrixP.value.copy(cam.projectionMatrix); v.viewMatrixP.value.copy(cam.matrixWorldInverse); mat.uniformsNeedUpdate = true; };
  let pics = []; const feet = o.hero && cam0.walk[ctx.options.sheet.heroes.findIndex((h) => h.zone === zone)], cam = new THREE.PerspectiveCamera(50, FILM[0] / FILM[1], 0.1, 9000);
  const draw = (f) => {
    v.uDice.value = (ctx.sample * 0.6180339887) % 1;
    if (ctx.sample) return;
    if (Array.isArray(ctx.options.rim)) v.uRim.value = line(ctx.options.rim, f);
    const tint = (keys, to) => keys && to.fromArray([0, 1, 2].map((c) => line(keys.map(([k, rgb]) => [k, rgb[c]]), f))); tint(ctx.options.warm, v.uWarm.value); tint(ctx.options.low?.[zone], v.uLow.value);
    const n = Math.round(f), got = out(n) ? null : get(n); mesh.visible = Boolean(got); if (!got) return;
    for (const t of pics) t.dispose(); pics = [texture(got[0]), texture(got[1])]; u.tPic.value = pics[0]; u.tDep.value = pics[1];
    const c = cam0.frames[n], wide = o.hero ? 1 : cam0.over ?? 1, angle = Math.atan(Math.tan(c.fov * Math.PI / 360) * wide) * 360 / Math.PI; cam.fov = angle; cam.updateProjectionMatrix(); cam.position.set(...c.p); cam.quaternion.set(...c.q); cam.updateMatrixWorld(true);
    v.uFlownVP.value.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); v.uFlownWorld.value.copy(cam.matrixWorld); const t = Math.tan(angle * Math.PI / 360); v.uFlownTan.value.set(t * FILM[0] / FILM[1], t);
    if (o.hero) { // he goes over into light before the change; after it the next one comes out of it, his own colours from the ground up
      const k = n - C.frame, first = o.range[1] <= C.frame + 20;
      const at = feet[n] ?? [0, 0, 0]; v.uFeet.value = at[1]; v.uHeart.value.set(at[0], at[1] + (first ? 1.25 : 1.75), at[2] + (first ? 0.1 : 0)); const now = (ctx.options.lines ?? lines)(k); v.uFill.value = line(ctx.options.fill?.[zone] ?? [[0, 0]], n); if (first) { v.uDeck.value = now.deck ?? 1; v.uLight.value = now.lit; v.uRise.value = -1; v.uSpan.value.set(now.one > 0 ? now.one : -1e4, 1e4); } else { v.uLight.value = now.own < 1 ? 1 : 0; v.uRise.value = -0.2 + 1.4 * now.own; v.uSpan.value.set(-1e4, now.two < 4 ? now.two : 1e4); }
      if (v.uSpan.value.x > 2.6 || v.uSpan.value.y < 0) mesh.visible = false;
    }
    const r = ctx.renderer, was = r.getRenderTarget(); r.setRenderTarget(target); r.render(studio, flat); r.setRenderTarget(was);
  };
  draw.parts = { colour: target.textures[0], far, view: v.uFlownVP.value, over: o.hero ? 1 : cam0.over ?? 1 }; // for own.js
  return draw;
}
