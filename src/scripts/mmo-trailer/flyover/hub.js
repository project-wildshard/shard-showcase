// What the flight adds to the hub's grid (../hub/modules/grid): the light of a
// day that passes, over our own scene and over the recorded squares; lamps and
// windows that come on; a tint for each square as it grows late.
// A module of the hub, last in a shot's list, after `grid`.
import * as THREE from 'three';
import { hub } from '../hub/core/chunks.js';
import { JUNCTIONS, LAMPS } from '../hub/modules/roads/layout.js';
import { ZONES } from '../hub/modules/grid/zones.js';
import { between, day } from './day.js';
import { MOODS } from './moods.js';

const ADD = { transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor };
const once = (text, from, to, where) => { if (text.split(from).length !== 2) throw new Error(`${where} has changed, not found once: ${from}`); return text.replace(from, () => to); };

/** every lamp as a point of light that can be seen from anywhere, and what it throws on the road */
function lamps(root) {
  const heads = LAMPS.map((l) => [l.at[0] + l.reach[0] * 1.75, l.at[1] + l.reach[1] * 1.75]); for (const J of JUNCTIONS) if (J.round) for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2 + Math.PI / 4; heads.push([J.at[0] + Math.cos(a) * 1.75, J.at[1] - Math.sin(a) * 1.75]); }
  const u = { uOn: { value: 0 } }, at = new THREE.InstancedBufferAttribute(new Float32Array(heads.flatMap(([x, z]) => [x, 8.1, z])), 3);
  const quad = (plane, vertexShader, fragmentShader, name, order) => { const g = new THREE.InstancedBufferGeometry().copy(plane); g.setAttribute('aAt', at); g.instanceCount = heads.length; const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ ...ADD, uniforms: u, vertexShader, fragmentShader })); m.frustumCulled = false; m.renderOrder = order; m.name = name; root.add(m); };
  quad(new THREE.PlaneGeometry(2, 2), `attribute vec3 aAt; varying vec2 vUv; varying float vK; uniform float uOn; void main(){ vUv=position.xy; vec4 q=viewMatrix*vec4(aAt,1.); float d=length(q.xyz), w=max(1.3,d*.0036); vK=uOn*pow(min(1.,1.3/w),.55); q.xy+=position.xy*w; gl_Position=projectionMatrix*q; }`,
    'varying vec2 vUv; varying float vK; void main(){ float d=dot(vUv,vUv); gl_FragColor=vec4(vec3(1.,.66,.32)*(exp(-d*16.)*2.6+exp(-d*4.)*.4)*smoothstep(1.,.5,d)*vK,1.); }', 'flyover-lamps', 7);
  quad(new THREE.PlaneGeometry(2, 2).rotateX(-Math.PI / 2), 'attribute vec3 aAt; varying vec2 vUv; void main(){ vUv=position.xz; gl_Position=projectionMatrix*viewMatrix*vec4(aAt.x+position.x*13.,.3,aAt.z+position.z*13.,1.); }',
    'varying vec2 vUv; uniform float uOn; void main(){ float d=length(vUv); gl_FragColor=vec4(vec3(1.,.58,.25)*smoothstep(1.,0.,d)*smoothstep(1.,0.,d)*.17*uOn,1.); }', 'flyover-pools', 6);
  return (on) => { u.uOn.value = on; };
}

/** a wisp of cloud right before the lens on the first frames, that opens on the world */
function wisp(root) {
  const u = { uGone: { value: 0 }, uLight: { value: new THREE.Vector3() } };
  const m = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, uniforms: u, vertexShader: 'varying vec2 vUv; void main(){ vUv=position.xy; gl_Position=vec4(position.xy,0.,1.); }',
    fragmentShader: `varying vec2 vUv; uniform float uGone; uniform vec3 uLight;
      #include <common>
      #include <hub_pars>
      void main(){ if(uHubPass!=0) discard; vec2 p=vUv*vec2(1.78,1.)/(1.+uGone*2.6); float n=hubFbm(p*1.5+vec2(3.1,uGone*.5))+.35*hubFbm(p*4.2+9.); float edge=length(vUv*vec2(.8,1.)-vec2(.05,-.12));
        float a=smoothstep(.42,.95,n*.62+edge*.62-uGone*1.15)*.94; gl_FragColor=vec4(uLight*(.72+.4*n),a); }` }));
  m.frustumCulled = false; m.renderOrder = 60; m.name = 'flyover-wisp'; root.add(m);
  return (f, light) => { u.uGone.value = Math.max(0, f + 3) / 30; m.visible = f < 40; u.uLight.value.copy(light); };
}

export default {
  build(root, ctx) {
    const top = root.parent, live = [], C = THREE.ShaderChunk, find = (name) => { const m = top.getObjectByName(name); if (!m) throw new Error('the flight finds no ' + name); return m; };
    // the mist that land goes down into has the colour of the sea of cloud, which grid/sea.js wrote in as numbers: here they move
    hub.uSeaLit = { value: new THREE.Vector3() }; hub.uSeaShade = { value: new THREE.Vector3() };
    C.hub_pars = C.hub_pars.replace(/return uSunCol\*vec3\([^)]*\)\+vec3\([^)]*\)/, () => 'return uSunCol*uSeaLit*.2+uSeaShade*.62').replace('uniform vec4 uHaze,uFloor,uCloudShade;', 'uniform vec4 uHaze,uFloor,uCloudShade; uniform vec3 uSeaLit,uSeaShade;');
    if (!C.hub_pars.includes('uSeaLit*.2')) throw new Error('grid/sea.js has changed: the mist has another colour');
    // what stands deep in the cloud is already in its colour: the haze toward a low sun must not bleach it
    C.hub_pars = once(C.hub_pars, 'float f=min(1.-exp(-od),uHaze.w);', 'float f=min(1.-exp(-od),uHaze.w)*(1.-.9*smoothstep(4.,-34.,wp.y)); if(uVeil.x>0.){ float m=uVeil.x*smoothstep(uVeil.y+48.,uVeil.y-6.,wp.x)*smoothstep(uVeil.w+22.*hubNoise(wp.xz*.021),uVeil.z,wp.y); col=mix(col,mix(hubFloorCol(wp),hubAir(normalize(wp-uHubEye)),.62),m*(.8+.2*hubNoise(wp.yz*.05))); }', 'core/chunks.js');
    // past Brasscap's west edge the ground ends in a straight wall, seen down the canyon toward the low sun: cloud there
    hub.uVeil = { value: new THREE.Vector4(0, -818, 6, 26) }; C.hub_pars = once(C.hub_pars, 'uniform vec3 uSeaLit,uSeaShade;', 'uniform vec3 uSeaLit,uSeaShade; uniform vec4 uVeil;', 'flyover/hub.js');
    // the rock faces that look north are near the lens here, in the shade
    find('edge-rock').material.color.setRGB(1.9, 1.85, 1.75);
    const sea = find('grid-sea').material.uniforms, cloud = { value: new THREE.Vector3(1, 1, 1) };
    top.traverse((o) => { if (o.renderOrder === -800) { o.material.uniforms.uTone = cloud; o.material.fragmentShader = once(o.material.fragmentShader, 'gl_FragColor=v.z<0.?texture2D(tCloud,uv):vec4(0.,0.,0.,1.);', 'gl_FragColor=v.z<0.?texture2D(tCloud,uv)*vec4(uTone,1.):vec4(0.,0.,0.,1.);', 'sky/clouds.js').replace('uniform vec2 uHalf;', 'uniform vec2 uHalf; uniform vec3 uTone;'); } });
    // each square's own change of light
    for (const Z of ZONES) {
      const m = top.getObjectByName(Z.zone), keys = MOODS[Z.zone]; if (!m?.material.uniforms.uDawn) continue;
      const u = m.material.uniforms; u.uTone = { value: new THREE.Vector3(1, 1, 1) }; u.uLift = { value: 0 }; u.uShine = { value: 0 };
      m.material.fragmentShader = once(once(m.material.fragmentShader, 'vec3 col=c.rgb;', 'vec3 col=c.rgb*uTone; col*=1.+uLift*exp(-dot(col,vec3(.3,.59,.11))*16.); col+=uShine*vec3(1.,.8,.55)*pow(max(max(c.r,max(c.g,c.b))-.3,0.)*1.43,1.6)*3.;', 'grid/panes.js'), 'uniform vec4 uDawn,uLeaf;', 'uniform vec4 uDawn,uLeaf; uniform vec3 uTone; uniform float uLift,uShine;', 'grid/panes.js');
      live.push((f) => { const k = between(keys, f); u.uTone.value.fromArray(k.tone); u.uLift.value = k.lift; u.uShine.value = k.glow; u.uDawn.value.set(k.relight, k.sun, 0, 0); });
    }
    const open = wisp(root), white = new THREE.Vector3(0.78, 0.84, 0.95), on = lamps(root), glass = []; top.traverse((o) => { if (o.isMesh && o.material.isMeshStandardMaterial && o.material.roughness === 0.12) { o.material.emissive = new THREE.Color(1, 0.55, 0.2); glass.push(o.material); } });
    live.push((f) => {
      const d = day(f), { look, sun } = ctx, v = (n, a) => hub[n].value.fromArray(a);
      for (const k of ['zenith', 'horizon', 'horizonSun', 'glow', 'below', 'bounce']) { look[k] = d[k]; v('u' + k[0].toUpperCase() + k.slice(1), d[k]); }
      look.light = d.light; sun.color = d.colour; sun.power = d.power; sun.dir.copy(d.dir); look.haze[0] = d.haze; hub.uHaze.value.x = d.haze;
      hub.uSeaLit.value.fromArray(d.seaLit); hub.uSeaShade.value.fromArray(d.seaShade); sea.uLit.value.fromArray(d.seaLit); sea.uShade.value.fromArray(d.seaShade); cloud.value.fromArray(d.cloud);
      on(d.lamps); hub.uVeil.value.x = Math.min(1, Math.max(0, (f - 440) / 20, 0) * Math.max(0, Math.min(1, (560 - f) / 20))); open(f, white); for (const m of glass) m.emissiveIntensity = d.glass;
    });
    ctx.options.live = live;
  },
  update(f, ctx) { for (const u of ctx.options.live) u(f); },
};
