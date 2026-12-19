// A recorded picture is already finished: tone curve, sRGB. To stand in the
// hub's light it has to go back through the hub's own finish, so that what
// comes out at the end is the picture as it was, with the zone's small grade.
import * as THREE from 'three';
import { FINISH } from '../../core/post.js';

const from = FINISH.indexOf('vec3 curve'), to = FINISH.indexOf('vec3 srgb');
if (from < 0 || to < 0) throw new Error('core/post.js has changed: the tone curve is not where it was');

export const finisher = (look) => ({
  uniforms: (Z) => ({ uExposure: { value: look.exposure }, uContrast: { value: look.contrast ?? 1.06 }, uSat: { value: 1.06 }, uGrade: { value: new THREE.Vector4(Z.gain ?? 1, Z.gamma ?? 1, Z.sat ?? 1, 0) }, uTint: { value: new THREE.Vector3(...(Z.tint ?? [1, 1, 1])) } }),
  glsl: /* glsl */ `
uniform float uExposure,uContrast,uSat; uniform vec4 uGrade; uniform vec3 uTint;
${FINISH.slice(from, to)}
vec3 grade(vec3 s){ vec3 c=mix(s/12.92,pow((s+.055)/1.055,vec3(2.4)),step(.04045,s));
  float l=dot(c,vec3(.2126,.7152,.0722)); float k=pow(max(l,1e-4),uGrade.y)*uGrade.x/max(l,1e-4); k=min(k,6.); c*=k; l*=k; c=max(mix(vec3(l),c,uGrade.z),0.)*uTint; float p=max(c.r,max(c.g,c.b)); return c/(1.+max(p-.8,0.)*.7); }
// radiance that the finish turns back into this colour
vec3 unfinish(vec3 s){ vec3 t=clamp(grade(s),vec3(.0004),vec3(.94)), c=t/uExposure*.5; for(int i=0;i<9;i++) c*=clamp(t/max(tone(c),vec3(1e-5)),.2,5.); return c; }
` });
