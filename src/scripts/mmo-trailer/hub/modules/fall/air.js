// The last step of every quick picture of the fall: lands far down, cloud with
// depth, seen through whatever glass is in front of you (glass.js).
import { SKY_WORLD } from './sky.js';

export const AIR_FRAG = /* glsl */ `
#include <common>
#include <hub_pars>
varying vec2 vUv; uniform sampler2D tLand; uniform mat4 uInvP,uCamW,uPlate; uniform vec3 uEye; uniform float uSea; uniform vec4 uDeck2; uniform float uSeed,uN,uWhite,uFog; uniform vec3 uWhiteC;
uniform float uRoads; // 1 once there are roads between the squares
uniform float uJoin; uniform sampler2D tBend; // 1 where the puddle leaves off; how the glass bends each ray
${SKY_WORLD}
float ign(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }
// with roads it is one land: 1 as far as its broken edge
float whole(vec2 p){ float n=textureLod(uNoise,vec3(p/420.,.23),0.).r-.45; return 1.-smoothstep(868.,896.,max(abs(p.x),abs(p.y))+50.*n); }
void main(){
  if(uHubPass!=0){ gl_FragColor=hubPassOut(1.); return; }
  vec4 c=uInvP*vec4(vUv*2.-1.,1.,1.); vec3 vd=c.xyz/c.w; vec3 rd=normalize(mat3(uCamW)*vd); vec3 ro=uEye; float jit=fract(ign(gl_FragCoord.xy)+floor(uSeed*uN)*.61803399);
  { vec4 g=texture2D(tBend,vUv); rd=normalize(rd+mat3(uCamW)*vec3(g.xy,0.)); }
  // ---- what is down there
  vec3 col=uTop*1.15+uLow*.22+uGold*.05; float far=1e5; // between the clouds: brightness coming up from under the world
  { float a=(-300.-ro.y)/min(rd.y,-.02); vec3 p=ro+rd*a; float n=textureLod(uNoise,vec3(p.xz/1700.,.5),0.).r; col=mix(col,uLow*.95+uGold*.12,smoothstep(.22,.62,n)*.75); col=mix(col,DEEP,uJoin); }
  if(rd.y<-.05){ // the land, photographed by the lens without its shaking: where does this ray meet it?
    float a=-ro.y/rd.y; vec3 p=ro+rd*a; vec4 w=uPlate*vec4(p,1.); vec2 uv=w.xy/w.w*.5+.5; vec2 in2=min(uv,1.-uv);
    float here=max(uSea,mix(squares(p.xz),whole(p.xz),uRoads))*smoothstep(0.,.012,min(in2.x,in2.y)); // from high up only the squares, later the whole sea of cloud round them
    if(here>0.){ DK=uDeck2; vec3 q=p+uSunD*(DK.x/uSunD.y); float t=0.; for(int i=0;i<4;i++) t+=cloudAt(q+uSunD*(float(i)+.5)*(DK.y-DK.x)/uSunD.y*.25,0.); // the shadow of the cloud over it
      col=mix(col,texture2D(tLand,uv).rgb*mix(uSunC/vec3(5.2,4.6,3.7)*mix(1.,.62,smoothstep(0.,1.2,t)),DEEPLAND,uJoin),here*mix(1.,DEEPSEE,uJoin)); far=a; } }
  vec3 airc=clearSky(normalize(vec3(rd.x,.06,rd.z)))*.92; col=mix(airc,col,exp(-min(far,ro.y/max(-rd.y,.05))*uAir*1.35*(1.-uJoin)));
  vec4 land=drifting(ro,rd,min(far,4200.)); if(land.w<9e4){ col=mix(col,land.rgb,smoothstep(.75,.1,uJoin)); if(uJoin<.1) far=land.w; } // they come out of the haze
  vec4 lo=clouds(uDeck2,ro,rd,far,jit,24); col=mix(col,lo.rgb+lo.a*col,pow(1.-uJoin,3.)); vec4 cl=clouds(uDeck,ro,rd,far,jit,46); col=cl.rgb+cl.a*col;
  if(uFog>0.){ // inside the cloud: grey-white, torn by the wind of your falling
    float a=textureLod(uNoise,(ro+rd*60.)/vec3(95.,420.,95.),0.).r, b=textureLod(uNoise,(ro+rd*9.)/vec3(34.,150.,34.),0.).g; float thick=clamp(uFog*(1.06+2.2*(a-.50)+.9*(b-.5)),0.,.93);
    col=mix(col,(uSunC*.158+uLow*.46)*(.30+1.12*a+.42*b)*(.86+.20*max(dot(rd,uSunD)+.5,0.)),thick); }
  { float r=length((vUv-vec2(.5,.46))*vec2(1.78,1.)); float sunny=length((vUv-vec2(.68,.89))*vec2(1.78,1.)); vec3 soft=mix(vec3(.62,.66,.27),mix(vec3(1.,.93,.82),vec3(.80,.84,.95),smoothstep(.55,1.1,sunny)),smoothstep(.16,.62,vUv.y+.03*sin(vUv.x*7.)))*uWhiteC; soft+=vec3(1.5,1.2,.8)*exp(-sunny*sunny/.03)+vec3(.5,.38,.22)*exp(-sunny*2.4); // the meadow you wake in, before your eyes have found it
    col=mix(col,soft,clamp(uWhite*1.7-r*.75*(1.-uWhite),0.,1.)); }
  gl_FragColor=vec4(col*mix(1.,DEEPDIM,uJoin),1.);
}`;
