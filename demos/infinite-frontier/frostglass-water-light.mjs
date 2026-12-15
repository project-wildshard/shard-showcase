import {FROSTGLASS,frostglassZone} from './frostglass-inlet-field.mjs';
const f=n=>n.toFixed(7);
export function frostglassMirrorAt(x,z,y,water,swimming){
 return y>water+.66&&y<water+44&&!swimming&&frostglassZone(x,z)>.57;
}
export const frostglassWaterLight=`
 {
  vec2 originF=vec2(${f(FROSTGLASS.x)},${f(FROSTGLASS.z)});
  vec2 dv=p-originF;
  if(abs(dv.x)<6500.&&abs(dv.y)<6200.){
   vec2 loc=vec2(dot(dv,vec2(${f(Math.cos(FROSTGLASS.yaw))},-${f(Math.sin(FROSTGLASS.yaw))})),
     dot(dv,vec2(${f(Math.sin(FROSTGLASS.yaw))},${f(Math.cos(FROSTGLASS.yaw))})));
   frostWaterMask=(1.-smoothstep(2660.,4260.,abs(loc.x)))*(1.-smoothstep(1350.,2670.,abs(loc.y)));
   if(frostWaterMask>.001){
    // World-space, differently aligned bands. These keep moving under the
    // player, and their glints disappear below a pixel before they alias.
    float q=sin(loc.x*.19-loc.y*.31-clock*1.29);
    float w=sin(loc.x*.35+loc.y*.16-clock*.777+q*.29);
    float r=sin(loc.x*.86+loc.y*.98-clock*2.03+w*.61);
    float g=sin(loc.x*1.71-loc.y*.49-clock*2.71+q*.72);
    float footprint=max(length(dFdx(loc)),length(dFdy(loc)));
    float micro=1.-smoothstep(.16,.78,footprint);
    vec3 nf=normalize(vec3(.043*q+.034*w+.024*r*micro,1.,.036*w+.046*q+.025*g*micro));
    float ff=pow(1.-clamp(dot(nf,V),0.,1.),3.7);
    float coarse=sin(loc.x*.033+loc.y*.095+clock*.475+w*.28);
    float streak=pow(max(0.,dot(reflect(-normalize(waterSun),nf),V)),78.);
    float glints=pow(max(0.,(.42*w+.34*q+.24*r)),7.)*.72;
    float axis=159.*sin(loc.x*.00145)+112.*sin(loc.x*.00381+.41);
    float clear=1.-smoothstep(705.,1035.,abs(loc.y-axis));
    vec3 deep=vec3(.018,.090,.101)+vec3(.010,.034,.033)*(.51+.49*coarse);
    vec3 shelf=vec3(.034,.177,.153)+vec3(.023,.050,.038)*(.52+.48*q);
    vec3 water=mix(shelf,deep,clear);
    water=mix(water,vec3(.21,.345,.40),ff*.53);
    water+=vec3(.78,.606,.405)*streak*.75+vec3(.34,.42,.401)*glints*.31*micro;
    rgb=mix(rgb,water,frostWaterMask);
   }
  }
 }
`;
