// A world takes the picture over. Between the worlds, all lands stand under one
// clear sky; but a forest without its mist is only half itself. A hero's own
// recording is his whole game under the same lens, with its air, light and sky.
// Here that picture comes in by distance, from far off to the ground before the
// lens. How far off each point is, the land's own recording knows.
// option own: { zone: { near: [[frame, metres], ...] (all that is farther is
// the game's own), soft: metres, sky: [[frame, 0..1], ...] } }
import * as THREE from 'three';
import { line } from '../spirit/motion.js';

const BEHIND = 420; // its sky hides the squares beyond its own

/** hero, land: the two layers (layers.js, `parts`) */
export function own(root, ctx, hero, land, o) {
  const u = {
    tOwn: { value: hero.colour }, tFar: { value: land.far }, uOver: { value: land.over }, uNear: { value: 1e4 }, uSoft: { value: o.soft ?? 0.4 }, uSky: { value: 0 }, uDice: { value: 0 },
    uFlownVP: { value: hero.view }, projectionMatrixP: { value: new THREE.Matrix4() }, viewMatrixP: { value: new THREE.Matrix4() },
  };
  const mat = new THREE.ShaderMaterial({ uniforms: u, vertexShader: 'void main(){ gl_Position=vec4(position.xy,0.,1.); }', fragmentShader: /* glsl */ `
#include <common>
#include <hub_pars>
uniform sampler2D tOwn,tFar; uniform float uOver,uNear,uSoft,uSky,uDice; uniform mat4 uFlownVP,projectionMatrixP,viewMatrixP;
vec2 seen(vec3 w){ vec4 c=uFlownVP*vec4(w,1.); return c.xy/c.w*.5+.5; }
float far(vec2 uv){ ivec2 s=textureSize(tFar,0); return texelFetch(tFar,clamp(ivec2(((uv-.5)/uOver+.5)*vec2(s)),ivec2(0),s-1),0).r; }
void main(){
  vec4 e=uHubInvProj*vec4(gl_FragCoord.xy/uHubRes*2.-1.,.5,1.); vec3 ray=e.xyz/e.w; ray=(uHubCamWorld*vec4(ray/-ray.z,0.)).xyz;
  vec2 uv=seen(uHubEye+ray*${BEHIND}.); float d=far(uv); for(int i=0;i<4;i++) if(d>0.){ uv=seen(uHubEye+ray*d); d=far(uv); }
  bool sky=d<=0.; float w=sky?uSky:smoothstep(uNear*(1.-uSoft),uNear*(1.+uSoft)+.01,d);
  float roll=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))+uDice); if(w<=roll) discard;
  if(sky){ d=${BEHIND}.; uv=seen(uHubEye+ray*d); }
  vec4 clip=projectionMatrixP*(viewMatrixP*vec4(uHubEye+ray*d*.997,1.)); gl_FragDepth=clamp(clip.z/clip.w*.5+.5,0.,1.);
  if(uHubPass==2){ gl_FragColor=vec4(d,0.,0.,1.); return; } if(uHubPass!=0){ gl_FragColor=hubPassOut(1.); return; }
  gl_FragColor=vec4(texture2D(tOwn,clamp(uv,.0005,.9995)).rgb,1.); }` });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat); m.frustumCulled = false; m.renderOrder = 3; m.name = 'world-own'; root.add(m);
  m.onBeforeRender = (r, s, cam) => { u.projectionMatrixP.value.copy(cam.projectionMatrix); u.viewMatrixP.value.copy(cam.matrixWorldInverse); mat.uniformsNeedUpdate = true; };
  const first = Math.min(o.near[0][0], o.sky[0][0]);
  return (f) => { m.visible = f >= first; u.uDice.value = (ctx.sample * 0.7548776662 + 0.31) % 1; u.uNear.value = Math.max(0, line(o.near, f)); u.uSky.value = line(o.sky, f); };
}
