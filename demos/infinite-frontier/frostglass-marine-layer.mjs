// Absolute coordinates and finite ray integration keep the visible layer
// fixed over the bay when the player moves or the floating origin rebases.
import {FROSTGLASS} from './frostglass-inlet-field.mjs';
const clip=t=>Math.min(1,Math.max(0,t));
const sm=(a,b,x)=>{const t=clip((x-a)/(b-a));return t*t*(3-2*t);};
const {x:X,z:Z,yaw}=FROSTGLASS,C=Math.cos(yaw),S=Math.sin(yaw);
const A=.00067;
export function frostMarineDensity(x,y,z){
 x-=X;z-=Z;
 const u=C*x-S*z,v=S*x+C*z;
 const shelf=1-sm(.48,1.04,Math.hypot((u-395)/1900,(v-76)/850));
 const top=43+13*Math.sin(u*.0023+v*.001)+10*Math.cos(v*.0031-u*.0014);
 const h=Math.max(0,y-5);
 return shelf*Math.exp(-h/62)*(1-.75*sm(top-6,top+31,h));
}
export function frostMarineDepth(camera,target){
 const d=Math.hypot(target.x-camera.x,target.y-camera.y,target.z-camera.z);if(d<=0)return 0;
 if(Math.hypot(camera.x-X,camera.z-Z)>4150||Math.hypot(target.x-X,target.z-Z)>4850)return 0;
 const u=t=>frostMarineDensity(camera.x+(target.x-camera.x)*t,
 Math.max(0,camera.y)+(target.y-Math.max(0,camera.y))*t,camera.z+(target.z-camera.z)*t);
 const exposure=(u(.16)+2*u(.5)+u(.84))*.25;
 return 1-Math.exp(-d*exposure*A);
}
const n=x=>x.toFixed(7);
export const FROST_MARINE_LAYER_GLSL=`
float frostLayerSample(vec3 p){
 vec2 delta=p.xz-vec2(${n(X)},${n(Z)});
 float u=dot(delta,vec2(${n(C)},${n(-S)}));
 float v=dot(delta,vec2(${n(S)},${n(C)}));
 float shelf=1.-smoothstep(.48,1.04,length(vec2((u-395.)/1900.,(v-76.)/850.)));
 float top=43.+13.*sin(u*.0023+v*.001)+10.*cos(v*.0031-u*.0014);
 float h=max(0.,p.y-5.);
 return shelf*exp(-h/62.)*(1.-.75*smoothstep(top-6.,top+31.,h));
}
float frostMarineOpticalDepth(vec3 eye,vec3 fragment){
 vec2 centre=vec2(${n(X)},${n(Z)});
 if(length(eye.xz-centre)>4150.||length(fragment.xz-centre)>4850.)return 0.;
 float d=length(fragment-eye);eye.y=max(0.,eye.y);
 float exposure=.25*(frostLayerSample(mix(eye,fragment,.16))+2.*frostLayerSample(mix(eye,fragment,.5))+frostLayerSample(mix(eye,fragment,.84)));
 return 1.-exp(-d*exposure*.00067);
}
`;
