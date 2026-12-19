// One sky and one air over several worlds. Each world brought its own sky with
// it (../../../world/sky.py); which of them stands in a direction depends on
// what lies there: over the land ahead hangs that land's sky already, and it
// comes up overhead as the lens travels. Haze takes the colour of the sky low
// down in the same direction, so a far world fades into its own light.
// options of `world`: air: { skies: [zone, zone], from: [x, z], way: [x, z], (the
//   line between them, and the way over it) reach, wide (metres: how far off a
//   direction is judged, and how softly), gain: [1, 1], storms: [{ at: [x, z], tint, deep, wide }] }
import * as THREE from 'three';
import { picture, texture } from '../grid/files.js';

const FROM_LOW = 6; // degrees under the horizon at the bottom of sky.png

/** sky.png turned back into light, so that the finish gives the picture again */
async function bake(ctx, finish, path, gain) {
  const t = texture(await picture(path), true), w = 2048, h = 512, r = ctx.renderer; t.wrapS = THREE.RepeatWrapping;
  const out = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, wrapS: THREE.RepeatWrapping });
  const strip = new THREE.WebGLRenderTarget(256, 1, { type: THREE.HalfFloatType, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, wrapS: THREE.RepeatWrapping });
  const draw = (to, uniforms, fragmentShader) => { const s = new THREE.Scene(), m = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms, depthTest: false, depthWrite: false, vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }', fragmentShader })); m.frustumCulled = false; s.add(m); const was = r.getRenderTarget(); r.setRenderTarget(to); r.render(s, new THREE.Camera()); r.setRenderTarget(was); };
  draw(out, { tA: { value: t }, ...finish.uniforms({ gain }) }, `varying vec2 vUv; uniform sampler2D tA; ${finish.glsl} void main(){ gl_FragColor=vec4(unfinish(texture2D(tA,vUv).rgb),1.); }`);
  draw(strip, { tA: { value: out.texture } }, `varying vec2 vUv; uniform sampler2D tA; void main(){ vec3 s=vec3(0.); float w=0.; for(int i=-16;i<=16;i++) for(int j=0;j<6;j++){ float k=exp(-float(i*i)*.012); s+=k*texture2D(tA,vec2(vUv.x+float(i)/256.,(${FROM_LOW.toFixed(1)}+1.+float(j)*1.6)/${(90 + FROM_LOW).toFixed(1)})).rgb; w+=k; } gl_FragColor=vec4(s/w,1.); }`);
  return [out.texture, strip.texture];
}

export async function air(root, ctx, finish) {
  const o = ctx.options.air, pics = []; for (const [i, zone] of o.skies.entries()) pics.push(await bake(ctx, finish, `${ctx.options.layers}/sky-${zone}/sky.png`, o.gain?.[i] ?? 1));
  const u = { tSkyA: { value: pics[0][0] }, tSkyB: { value: pics[1][0] }, tAirA: { value: pics[0][1] }, tAirB: { value: pics[1][1] } }, C = THREE.ShaderChunk, { hub } = ctx;
  Object.assign(hub, u); // shared by every material of the hub, as the sun is
  const was = C.hub_pars.match(/vec3 hubAir\(vec3 d\)\{[^\n]*\}/)?.[0]; if (!was) throw new Error('core/sky.js has changed: no hubAir');
  const v2 = (a) => `vec2(${a.map((x) => x.toFixed(3)).join()})`, storms = (o.storms ?? []).map((s) => `{ vec2 to=${v2(s.at)}-uHubEye.xz; float k=dot(normalize(d.xz+1e-5),normalize(to)); float a=smoothstep(${Math.cos(s.wide * Math.PI / 180).toFixed(4)},1.,k)*smoothstep(${(s.high ?? 0.6).toFixed(2)},.05,d.y)*${s.deep.toFixed(2)}; c=mix(c,c*vec3(${s.tint.join()}),a); }`).join('\n');
  C.hub_pars = C.hub_pars.replace('uniform vec4 uHaze,uFloor,uCloudShade;', 'uniform vec4 uHaze,uFloor,uCloudShade; uniform sampler2D tSkyA,tSkyB,tAirA,tAirB;').replace(was, `
float worldSide(vec3 d){ vec2 p=uHubEye.xz+d.xz*${o.reach.toFixed(1)}*exp(-max(d.y,0.)*2.2); return smoothstep(-${o.wide.toFixed(1)},${o.wide.toFixed(1)},dot(p-${v2(o.from)},${v2(o.way)})); }
vec3 worldStorms(vec3 c,vec3 d){ ${storms} return c; }
vec3 worldSky(vec3 d){ vec2 at=vec2(atan(d.x,-d.z)/6.2831853,(asin(clamp(d.y,-1.,1.))*57.29578+${FROM_LOW.toFixed(1)})/${(90 + FROM_LOW).toFixed(1)}); at.y=clamp(at.y,.004,.996); return worldStorms(mix(textureLod(tSkyA,at,0.).rgb,textureLod(tSkyB,at,0.).rgb,worldSide(d)),d); }
vec3 hubAir(vec3 d){ vec2 at=vec2(atan(d.x,-d.z)/6.2831853,.5); return worldStorms(mix(textureLod(tAirA,at,0.).rgb,textureLod(tAirB,at,0.).rgb,worldSide(vec3(normalize(d.xz+1e-5),0.).xzy)),vec3(d.x,max(d.y,0.),d.z)); }`);
  const dome = new THREE.Mesh(new THREE.SphereGeometry(4000, 48, 24), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, depthTest: false,
    vertexShader: 'varying vec3 vDir; void main(){ vDir=position; vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.); gl_Position=p.xyww; }',
    fragmentShader: `varying vec3 vDir;
      #include <common>
      #include <hub_pars>
      void main(){ gl_FragColor=vec4(worldSky(normalize(vDir)),1.); }` }));
  dome.frustumCulled = false; dome.renderOrder = -950; dome.userData.sky = true; dome.name = 'world-sky'; root.add(dome);
}
