// The last step of every quick picture of the fall: lands far down, cloud with
// depth, and nine panes of sky that break as you go through them.
import { SKY_WORLD } from './sky.js';

export const AIR_FRAG = /* glsl */ `
#include <common>
#include <hub_pars>
varying vec2 vUv; uniform sampler2D tLand; uniform mat4 uInvP,uCamW,uPlate; uniform vec3 uEye; uniform float uSea; uniform vec4 uDeck2; uniform float uSeed,uN,uWhite,uFog; uniform vec3 uWhiteC;
uniform vec4 uPane[9]; uniform vec4 uPaneX[9]; uniform vec3 uPaneT[9]; // where and how big; turn, how broken, tilt x z; its tint
${SKY_WORLD}
float ign(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }
vec3 cells(vec2 p){ // the nearest shard: its number, and how far its edge is
  vec2 i=floor(p), f=p-i; float a=9., b=9.; vec2 id=vec2(0.); for(int y=-1;y<2;y++) for(int x=-1;x<2;x++){ vec2 q=vec2(x,y); vec2 o=q+vec2(hubHash(i+q),hubHash(i.yx+q.yx+7.3))*.9-f; float d=dot(o,o); if(d<a){ b=a; a=d; id=i+q; } else if(d<b) b=d; }
  return vec3(hubHash(id+1.7),hubHash(id+9.1),sqrt(b)-sqrt(a)); }
void main(){
  if(uHubPass!=0){ gl_FragColor=hubPassOut(1.); return; }
  vec4 c=uInvP*vec4(vUv*2.-1.,1.,1.); vec3 vd=c.xyz/c.w; vec3 rd=normalize(mat3(uCamW)*vd); vec3 ro=uEye; float jit=fract(ign(gl_FragCoord.xy)+floor(uSeed*uN)*.61803399);
  vec3 tint=vec3(1.), add=vec3(0.); float T=1.;
  // ---- through the panes, nearest first: each bends the view a little and colours it
  for(int i=0;i<9;i++){ vec4 P=uPane[i], X=uPaneX[i]; if(P.w<=0.) continue; vec3 n=normalize(vec3(X.z,1.,X.w)); float dn=dot(rd,n); if(dn>-.05) continue; float t=dot(P.xyz-ro,n)/dn; if(t<.2) continue;
    vec3 h=ro+rd*t-P.xyz; vec2 q=vec2(cos(X.x)*h.x+sin(X.x)*h.z,-sin(X.x)*h.x+cos(X.x)*h.z); float m=max(abs(q.x),abs(q.y)), brk=X.y; float px=t*.0009;
    float outside=m-P.w; float fall=smoothstep(1500.,250.,t);
    add+=T*tint*uPaneT[i]*(.9*exp(-max(abs(outside)-.16,0.)/(.10+px))*1.6+.16*exp(-abs(outside)/1.9))*fall;
    if(outside>0.){ continue; }
    vec2 g=abs(fract(q/P.w*1.5+.5)-.5)*P.w/1.5; float line=min(g.x,g.y); if(m<P.w-.6) add+=T*tint*uPaneT[i]*.55*exp(-max(line-.05,0.)/(.05+px))*fall*smoothstep(700.,200.,t); // its own nine
    vec3 cl=cells(q*.22+float(i)*13.7); vec2 lean=(cl.xy-.5); float shard=0.;
    if(brk>0.){ float gap=brk*.34; shard=1.; float e=cl.z-gap; if(e<0.){ continue; } add+=T*tint*uPaneT[i]*1.5*exp(-e/.035)*min(brk*3.,1.); rd=normalize(rd+vec3(lean.x,0.,lean.y)*(.04+.45*brk)); }
    float wob=hubNoise(q*.16+float(i)*3.)-.5, wob2=hubNoise(q*.16+31.+float(i))-.5; rd=normalize(rd+vec3(wob,0.,wob2)*.010+vec3(q.x,0.,q.y)/P.w*-.012);
    float f=.04+.96*pow(1.-clamp(-dn,0.,1.),5.); vec3 up=reflect(rd,n); add+=T*tint*clearSky(up)*f*.28; add+=T*tint*uPaneT[i]*.013*(1.+2.*smoothstep(.1,.9,hubNoise(q*vec2(.05,.6)+float(i)))); tint*=mix(vec3(1.),uPaneT[i],.30); T*=.95;
  }
  // ---- what is down there
  vec3 col=uTop*1.15+uLow*.22+uGold*.05; float far=1e5; // between the clouds: brightness coming up from under the world
  { float a=(-300.-ro.y)/min(rd.y,-.02); vec3 p=ro+rd*a; float n=textureLod(uNoise,vec3(p.xz/1700.,.5),0.).r; col=mix(col,uLow*.95+uGold*.12,smoothstep(.22,.62,n)*.75); }
  if(rd.y<-.05){ // the land, photographed by the lens without its shaking: where does this ray meet it?
    float a=-ro.y/rd.y; vec3 p=ro+rd*a; vec4 w=uPlate*vec4(p,1.); vec2 uv=w.xy/w.w*.5+.5; vec2 in2=min(uv,1.-uv);
    float here=max(uSea,squares(p.xz))*smoothstep(0.,.012,min(in2.x,in2.y)); // from high up only the squares, later the whole sea of cloud round them
    if(here>0.){ DK=uDeck2; vec3 q=p+uSunD*(DK.x/uSunD.y); float t=0.; for(int i=0;i<4;i++) t+=cloudAt(q+uSunD*(float(i)+.5)*(DK.y-DK.x)/uSunD.y*.25,0.); // the shadow of the cloud over it
      col=mix(col,texture2D(tLand,uv).rgb*uSunC/vec3(5.2,4.6,3.7)*mix(1.,.62,smoothstep(0.,1.2,t)),here); far=a; } }
  vec3 airc=clearSky(normalize(vec3(rd.x,.06,rd.z)))*.92; col=mix(airc,col,exp(-min(far,ro.y/max(-rd.y,.05))*uAir*1.9));
  vec4 land=drifting(ro,rd,min(far,4200.)); if(land.w<9e4){ col=land.rgb; far=land.w; }
  vec4 lo=clouds(uDeck2,ro,rd,far,jit,24); col=lo.rgb+lo.a*col; vec4 cl=clouds(uDeck,ro,rd,far,jit,46); col=cl.rgb+cl.a*col;
  if(uFog>0.){ // inside the cloud: grey-white, torn by the wind of your falling
    float a=textureLod(uNoise,(ro+rd*60.)/vec3(95.,420.,95.),0.).r, b=textureLod(uNoise,(ro+rd*9.)/vec3(34.,150.,34.),0.).g; float thick=clamp(uFog*(1.34+.9*(a-.55)+.35*(b-.5)),0.,1.);
    col=mix(col,(uSunC*.158+uLow*.46)*(.62+.66*a+.22*b)*(.86+.20*max(dot(rd,uSunD)+.5,0.)),thick); }
  col=col*tint*T+add; { float r=length((vUv-vec2(.5,.46))*vec2(1.78,1.)); float sunny=length((vUv-vec2(.68,.89))*vec2(1.78,1.)); vec3 soft=mix(vec3(.62,.66,.27),mix(vec3(1.,.93,.82),vec3(.80,.84,.95),smoothstep(.55,1.1,sunny)),smoothstep(.16,.62,vUv.y+.03*sin(vUv.x*7.)))*uWhiteC; soft+=vec3(1.5,1.2,.8)*exp(-sunny*sunny/.03)+vec3(.5,.38,.22)*exp(-sunny*2.4); // the meadow you wake in, before your eyes have found it
    col=mix(col,soft,clamp(uWhite*1.7-r*.75*(1.-uWhite),0.,1.)); }
  gl_FragColor=vec4(col,1.);
}`;
