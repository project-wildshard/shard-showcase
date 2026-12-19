// A recorded square, put back where it stood. Each frame's picture is cleaned
// once (edges, hairlines, grade), then every sub-sample looks up, from its own
// slightly different lens, where in the recorded picture its point of land is.
// So the square has motion blur, haze, cloud shadow and depth like the rest.
import * as THREE from 'three';
import { hub } from '../../core/chunks.js';
import { json, reel, texture } from './files.js';
import { GLINT, waves } from './wake.js';
import { bite, HALF, ZONES } from './zones.js';

const W = 1920, H = 1080;
const quad = 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }';

const CLEAN = (finish) => /* glsl */ `
precision highp float; layout(location=0) out vec4 oCol; layout(location=1) out vec4 oDep; in vec2 vUv; uniform sampler2D tPic,tDep; uniform float uFill,uGhost;
${finish.glsl}
ivec2 at(ivec2 p){ return clamp(p,ivec2(0),ivec2(${W - 1},${H - 1})); }
float cov(ivec2 p){ return texelFetch(tDep,at(p),0).b; }
float far(ivec2 p){ vec4 d=texelFetch(tDep,at(p),0); return floor(d.r*255.+.5)*256.+floor(d.g*255.+.5); }
void main(){ ivec2 p=ivec2(gl_FragCoord.xy); float a=cov(p), raw=a;
  // a hairline: less here than on both sides of it, one or two pixels off
  if(a<.99) for(int r=1;r<=2;r++) for(int k=0;k<4;k++){ ivec2 o=(k==0?ivec2(1,0):k==1?ivec2(0,1):k==2?ivec2(1,1):ivec2(1,-1))*r; a=max(a,min(cov(p+o),cov(p-o))); }
  // something there that the room does not draw: covered, and nothing but the empty background
  if(uGhost>0.&&a>0.){ vec3 o=texelFetch(tPic,p,0).rgb; int n=0; if(max(o.r,max(o.g,o.b))<.07) for(int j=-2;j<=2;j++) for(int i=-2;i<=2;i++){ vec3 q=texelFetch(tPic,at(p+ivec2(i,j)),0).rgb; if(max(q.r,max(q.g,q.b))<.045) n++; } if(n>9) a=0.; }
  a=min(a/uFill,1.); // a sea is a little clear: not here
  vec3 c=texelFetch(tPic,p,0).rgb; float d=far(p);
  // at an edge the picture is already mixed with black: take the colour from just inside
  if(raw<.98&&a>.004){ vec3 s=vec3(0.); float w=0.; for(int j=-2;j<=2;j++) for(int i=-2;i<=2;i++){ ivec2 q=at(p+ivec2(i,j)); float k=cov(q); if(k<.98) continue; float g=exp(-float(i*i+j*j)*.7); s+=g*texelFetch(tPic,q,0).rgb; w+=g; }
    if(w>0.) c=mix(s/w,c,raw*raw*step(.5,raw)*.5); else c=min(c/max(raw,.3),vec3(1.)); }
  if(d<1.){ float n=1e9; for(int j=-2;j<=2;j++) for(int i=-2;i<=2;i++){ float q=far(p+ivec2(i,j)); if(q>0.&&q<n) n=q; } d=n<1e8?n:0.; }
  oCol=vec4(unfinish(c),a); oDep=vec4(d/12.,0.,0.,1.); }`;

const PANE = /* glsl */ `
#include <common>
#include <hub_pars>
uniform sampler2D tCol,tFar,tEdge; uniform mat4 uFlownVP; uniform mat4 uFlownWorld; uniform vec2 uFlownTan; uniform vec3 uCentre; uniform vec4 uWear; uniform float uDice,uGhost; uniform vec4 uDawn,uLeaf; ${GLINT}
float far(vec2 uv){ return texelFetch(tFar,clamp(ivec2(uv*vec2(${W}.,${H}.)),ivec2(0),ivec2(${W - 1},${H - 1})),0).r; }
vec3 flown(vec2 uv,float d){ return (uFlownWorld*vec4((uv*2.-1.)*uFlownTan*d,-d,1.)).xyz; }
void main(){
  vec4 e=uHubInvProj*vec4(gl_FragCoord.xy/uHubRes*2.-1.,.5,1.); vec3 ray=e.xyz/e.w; ray=(uHubCamWorld*vec4(ray/-ray.z,0.)).xyz; vec3 fwd=-uHubCamWorld[2].xyz;
  // start on the level of the road, then walk along the ray until the recorded land there is as far as the ray says
  float d=ray.y<-.01?(8.-uHubEye.y)/ray.y:3000.; vec2 uv=gl_FragCoord.xy/uHubRes; float f=far(uv); if(f>0.) d=dot(flown(uv,f)-uHubEye,fwd);
  for(int i=0;i<4;i++){ vec4 c=uFlownVP*vec4(uHubEye+ray*d,1.); uv=c.xy/c.w*.5+.5; f=far(uv); if(f>0.) d=dot(flown(uv,f)-uHubEye,fwd); }
  // a first guess on a tall tree can end off the land: once more, from road level
  if(f<=0.&&ray.y<-.01){ d=-uHubEye.y/ray.y; for(int i=0;i<4;i++){ vec4 c=uFlownVP*vec4(uHubEye+ray*d,1.); uv=c.xy/c.w*.5+.5; f=far(uv); if(f>0.) d=dot(flown(uv,f)-uHubEye,fwd); } }
  if(any(lessThan(uv,vec2(0.)))||any(greaterThan(uv,vec2(1.)))) uv=clamp(uv,0.,1.);
  vec4 c=texture2D(tCol,uv); if(f<=0.) discard;
  vec3 wp=uHubEye+ray*d; vec2 q=wp.xz-uCentre.xz;
  // the edge, bitten: the cliff under it stands on the same line
  if(uWear.x>0.&&wp.y<uWear.y){ vec4 b=vec4(texture2D(tEdge,vec2(q.x/500.+.5,.125)).r,texture2D(tEdge,vec2(q.y/500.+.5,.375)).r,texture2D(tEdge,vec2(q.x/500.+.5,.625)).r,texture2D(tEdge,vec2(q.y/500.+.5,.875)).r);
    if(min(min(q.y+250.-b.x,250.-q.x-b.y),min(250.-q.y-b.z,q.x+250.-b.w))<0.) discard; }
  if(wp.y>uWear.z&&max(c.r,max(c.g,c.b))<.006) discard; // covered, yet nothing was drawn there
  if(uGhost>0.&&wp.y>48.&&q.x>170.&&max(c.r,max(c.g,c.b))<.06) discard; // what is left of it round the cranes
  if(uGhost>0.&&wp.y>38.&&abs(q.x-50.)<42.&&abs(q.y+172.)<34.&&(wp.y>60.||max(c.r,max(c.g,c.b))<.07)) discard; // and another on the north ridge, that stands higher than the ground
  // the rest of it, seen from low down against the sky: empty background goes, and a lamp's glow on it is only as solid as it is bright
  float low=uGhost*smoothstep(300.,220.,uHubEye.y); if(low>0.&&wp.y>42.){ float hi=max(c.r,max(c.g,c.b)), lo=min(c.r,min(c.g,c.b)), none=max(smoothstep(.4,.62,lo/max(hi,1e-4)),smoothstep(.05,.02,hi));
    c.a*=mix(1.,mix(1.,smoothstep(.03,.2,hi),none)*mix(smoothstep(.1,.3,hi),1.,smoothstep(40.,55.,length(q-vec2(200.,165.)))),low); }
  c.a*=smoothstep(-72.,-40.,wp.y); // deep land goes down into the cloud, and leaves no line at the square's edge
  float roll=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))+uDice); if(c.a<=roll) discard;
  vec4 clip=projectionMatrixP*(viewMatrixP*vec4(wp,1.)); gl_FragDepth=clamp(clip.z/clip.w*.5+.5,0.,1.);
  if(uHubPass==2){ gl_FragColor=vec4(dot(wp-uHubEye,fwd),0.,0.,1.); return; } if(uHubPass!=0){ gl_FragColor=hubPassOut(1.); return; }
  vec3 col=c.rgb;
  // needles the room draws bone-pale from outside, made for a lens under the trees: back to their green
  if(uLeaf.w>0.){ float hi=max(col.r,max(col.g,col.b)), l=dot(col,vec3(.3,.59,.11)), grey=1.-(hi-min(col.r,min(col.g,col.b)))/max(hi,1e-4); col=mix(col,l*uLeaf.rgb,smoothstep(.22,.5,grey)*smoothstep(.08,.22,l)*smoothstep(uLeaf.w,uLeaf.w+14.,wp.y)); }
  if(uDawn.x>0.){ vec3 n=normalize(cross(dFdx(wp),dFdy(wp))); if(dot(n,uHubEye-wp)<0.) n=-n; float s=max(dot(n,uSunDir),0.); col=mix(col,col*(vec3(.30,.36,.55)+uSunCol*uDawn.y*s),uDawn.x); }
  gl_FragColor=vec4(hubHaze(glint(col*mix(1.,hubCloudShade(wp.xz),.8),q),wp),1.); }`;

/** the bites of all four sides as a strip for the shader: rows n, e, s, w along x or z */
function edges(i, land) {
  const n = 1024, a = new Float32Array(n * 4); for (let s = 0; s < 4; s++) for (let k = 0; k < n; k++) {
    const t = (k + 0.5) / n * 500 - HALF, [x, z] = [[t, -HALF + 3], [HALF - 3, t], [t, HALF - 3], [-HALF + 3, t]][s], tall = ZONES[i].cap !== undefined && land.low(x, z, 1) > ZONES[i].cap; // a rock that stands on the edge keeps its foot
    a[s * n + k] = tall ? 0 : bite(i, s, t);
  }
  const t = new THREE.DataTexture(a, n, 4, THREE.RedFormat, THREE.FloatType); t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; return t;
}

export async function pane(root, ctx, Z, finish, take, land) {
  const i = ZONES.indexOf(Z), dir = `${take}/${Z.zone}`, { every } = await json(dir + '/step.json'), pad = (f) => String(Math.round(f / every)).padStart(5, '0'); // every: a quick recording of one frame in so many
  const [flown, get] = await Promise.all([json(dir + '/camera.json'), reel([(f) => `${dir}/played/${pad(f)}.jpg`, (f) => `${dir}/depth/${pad(f)}.png`], ctx.options.skip)]);
  const target = new THREE.WebGLRenderTarget(W, H, { count: 2, depthBuffer: false, generateMipmaps: false, type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter });
  const far = target.textures[1]; far.type = THREE.FloatType; far.format = THREE.RedFormat; far.minFilter = far.magFilter = THREE.NearestFilter;
  const u = { tPic: { value: null }, tDep: { value: null }, uFill: { value: Z.water ? 0.9 : 0.99 }, uGhost: { value: Z.ghost ? 1 : 0 }, ...finish.uniforms(Z) };
  const studio = new THREE.Scene(), flat = new THREE.Camera(), m = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, uniforms: u, vertexShader: 'out vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }', fragmentShader: CLEAN(finish), depthTest: false, depthWrite: false, blending: THREE.NoBlending })); m.frustumCulled = false; studio.add(m);
  const v = {
    tCol: { value: target.textures[0] }, tFar: { value: far }, tEdge: { value: edges(i, land) }, uFlownVP: { value: new THREE.Matrix4() }, uFlownWorld: { value: new THREE.Matrix4() }, uFlownTan: { value: new THREE.Vector2() },
    uCentre: { value: new THREE.Vector3(Z.centre[0], 0, Z.centre[1]) }, uWear: { value: new THREE.Vector4(ctx.options.roads ? 0 : Z.worn, Z.stand ?? 1e4, Z.black ?? 1e4, 0) }, uDice: { value: 0 }, uGhost: { value: Z.ghost ? 1 : 0 }, uLeaf: { value: new THREE.Vector4(...(Z.leaf ?? [0, 0, 0, 0])) }, uDawn: { value: new THREE.Vector4(...(ctx.options.dawn ?? [0, 0]), 0, 0) },
    uWaveCol: { value: waves[Z.zone].colour }, uWave: { value: waves[Z.zone].at },
    projectionMatrixP: { value: new THREE.Matrix4() }, viewMatrixP: { value: new THREE.Matrix4() },
  };
  const mat = new THREE.ShaderMaterial({ uniforms: v, vertexShader: quad, fragmentShader: PANE.replace('uniform float uDice,uGhost;', 'uniform float uDice,uGhost; uniform mat4 projectionMatrixP,viewMatrixP;') });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat); mesh.frustumCulled = false; mesh.name = Z.zone; mesh.renderOrder = 2; root.add(mesh);
  mesh.onBeforeRender = (r, s, cam) => { v.projectionMatrixP.value.copy(cam.projectionMatrix); v.viewMatrixP.value.copy(cam.matrixWorldInverse); mat.uniformsNeedUpdate = true; };
  let pics = [];
  return (f) => {
    v.uDice.value = (ctx.sample * 0.6180339887) % 1;
    if (ctx.sample) return;
    const n = Math.round(f), got = get(n); mesh.visible = Boolean(got); if (!got) return;
    for (const t of pics) t.dispose(); pics = [texture(got[0]), texture(got[1])]; u.tPic.value = pics[0]; u.tDep.value = pics[1];
    const c = flown.frames[Math.min(Math.round(n / every), flown.frames.length - 1)], cam = new THREE.PerspectiveCamera(c.fov, W / H, 1, 9000); cam.position.set(...c.p); cam.quaternion.set(...c.q); cam.updateMatrixWorld(true);
    v.uFlownVP.value.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); v.uFlownWorld.value.copy(cam.matrixWorld); const t = Math.tan(c.fov * Math.PI / 360); v.uFlownTan.value.set(t * W / H, t);
    const r = ctx.renderer, was = r.getRenderTarget(); r.setRenderTarget(target); r.render(studio, flat); r.setRenderTarget(was);
  };
}
void hub;
