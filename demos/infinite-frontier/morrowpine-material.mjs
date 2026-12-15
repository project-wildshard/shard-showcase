import {MORROW} from './morrowpine-basin-field.mjs';
const f=v=>v.toFixed(8),C=f(Math.cos(MORROW.yaw)),S=f(Math.sin(MORROW.yaw));
const world=`vec2 delta=p.xz-vec2(${f(MORROW.x)},${f(MORROW.z)});
 vec2 q=vec2(dot(delta,vec2(${C},-${S})),dot(delta,vec2(${S},${C})));
 float waterline=230.*sin(q.x*.00072+.4)+146.*sin(q.x*.00143-1.3)+48.*sin(q.x*.00306+.79);
 float shore=abs(q.y-waterline);
 float A=sin(q.x*.0011-.1),B=sin(q.x*.00343+.87),P0=q.x-790.,P1=q.x+2060.;
 float width=31.+16.*A*A+14.*B*B+57.*exp(-P0*P0/2700000.)+52.*exp(-P1*P1/340000.);
 float zone=(1.-smoothstep(4150.,5800.,abs(q.x)))*(1.-smoothstep(1990.,3990.,shore));`;
export const morrowWaterColours=`{
 vec3 basinPoint=vec3(p.x,0.,p.y);
 ${world.replace("p.xz","basinPoint.xz")}
 if(zone>.001){
  float depth=1.-smoothstep(.11,1.01,shore/max(1.,width));
  float bank=shore-width;
  vec2 drift=vec2(q.x*.42-clock*.62,q.y*.91);
  float uw=drift.x+drift.y*.32+2.17*sin(q.y*.142+q.x*.037-clock*.21);
  float vw=drift.y-drift.x*.59+1.63*sin(q.x*.073-q.y*.071+clock*.34);
  float wave1=sin(uw),wave2=sin(vw);
  float fine=1.-smoothstep(.25,1.8,max(fwidth(uw),fwidth(vw)));
  float w1=sin(q.x*.024-clock*.36+sin(q.y*.047)*1.41);
  float w2=sin(q.x*.073+q.y*.062-clock*.19);
  float reflection=clamp(.56+.18*w1+.12*w2+fine*(.065*wave1+.043*wave2),0.,1.);
  vec3 channel=mix(vec3(.013,.067,.077),vec3(.036,.164,.136),reflection);
  vec3 edges=mix(vec3(.098,.129,.082),vec3(.196,.228,.146),reflection);
  vec3 shade=mix(edges,channel,depth*.96);
  // Fine ripples glint in strips without adding bright bands to the calm mid-channel.
  float glints=pow(max(0.,.5+.5*(wave1*.61+wave2*.39)),5.)*fine;
  float scum=(1.-smoothstep(.6,4.7,abs(bank)))*smoothstep(.70,.99,sin(q.x*.237+q.y*.37+clock*.29)+.17*wave1);
  shade=mix(shade,vec3(.249,.361,.381),clamp(f*.68+.041*fine*wave1,0.,.76));
  shade+=sun*(vec3(.47,.44,.31)*.25+glints*vec3(.18,.21,.18));
  shade=mix(shade,vec3(.29,.39,.34),scum*.37);
  rgb=mix(rgb,shade,zone);
 }
}`;
export function coatMorrowpine(material){
 const prior=material.onBeforeCompile.bind(material),cache=material.customProgramCacheKey.bind(material);
 material.onBeforeCompile=sh=>{
  prior(sh);const key='#include <normal_fragment_maps>';
  sh.fragmentShader=sh.fragmentShader.replace(key,key+`
   {
    vec3 p=pFrontier;
    ${world}
    if(zone>.001){
     vec3 X=dFdx(frontierDerivativePosition()),Z=dFdy(frontierDerivativePosition());
     vec3 N=normalize(cross(X,Z)+vec3(.0,1e-12,.0));float face=1.-smoothstep(.35,.87,abs(N.y));
     float spread=max(length(X),length(Z)),bank=shore-width,loam=fBm(q*.0273+vec2(65.,-41.));
     float needles=fBm(q*.1141-72.),vegetation=fBm(q*.00965+vec2(-29.,17.));
     float silk=mix(lsN(q*1.2-14.),.48,smoothstep(.13,1.1,spread));
     vec3 moss=mix(vec3(.045,.094,.036),vec3(.226,.276,.089),vegetation*.45+loam*.55);
     vec3 shale=mix(vec3(.112,.149,.137),vec3(.375,.384,.292),.28*needles+.32*loam+.40*vegetation);
     float feldspar=.5+.5*sin(.268*p.y+.084*q.x-.038*q.y+5.1*loam);
     shale*=.76+.32*feldspar+.18*vegetation;
     vec3 mud=mix(vec3(.067,.062,.042),vec3(.188,.158,.083),.59*needles+.41*loam);
     vec3 ground=mix(mix(moss,shale,face*.78),mud,(1.-smoothstep(13.,62.,bank))*.86);
     float tread=abs(q.y-(waterline+width+80.+34.*sin(q.x*.00168+.79)));
     ground=mix(ground,mud*1.42,(1.-smoothstep(2.9,8.1,tread))*.86);
     // Preserve the bank-scale palette, then reveal a stable mix of mineral and litter at foot height.
     vec2 province=q+vec2(lsN(q*.31+5.),lsN(q*.37-12.))*.28;
     vec2 sampleP=province*3.7;
     vec2 cell=floor(sampleP),uv=fract(sampleP);
     vec2 centre=vec2(lsN(cell+4.6),lsN(cell-3.7))*.62+.19;
     vec2 deltaCell=uv-centre;
     float radius=length(deltaCell*vec2(.83,1.09));
     float sampleAA=max(fwidth(sampleP.x),fwidth(sampleP.y));
     float chips=(1.-smoothstep(.19,.23+sampleAA*.35,radius))*(1.-smoothstep(.62,2.7,sampleAA));
     float chipLight=lsN(cell*.61+17.);
     float gravel=smoothstep(.34,.72,needles*.7+.3*loam)*chips;
     float track=(1.-smoothstep(2.6,8.8,tread));
     float wetter=1.-smoothstep(3.,30.,bank);
     float threadFade=1.-smoothstep(.17,.64,spread);
     float fibre=sin(province.x*41.2+province.y*25.6+6.*lsN(province*3.4));
     float fibres=(.5+.5*fibre)*threadFade;
     float dried=smoothstep(.40,.63,needles)*(.46+.54*vegetation);
     vec3 leafLitter=mix(vec3(.067,.056,.029),vec3(.215,.155,.068),.58*loam+.42*silk);
     ground=mix(ground,leafLitter,.42*dried*(1.-face)*(1.-wetter*.85));
     ground=mix(ground,vec3(.25,.265,.235)*(.63+.63*chipLight),gravel*(.51+.27*track));
     ground*=1.-.26*wetter*(1.-.35*silk);
     ground*=.89+.20*silk+.12*fibres*(1.-face);
     diffuseColor.rgb=mix(diffuseColor.rgb,ground,zone*.97);
     roughnessFactor=mix(roughnessFactor,.94-.37*wetter*silk-.085*gravel,zone);
    }
   }
  `);
 };
 material.customProgramCacheKey=()=>cache()+':morrowpine-shale-litter-and-shingle-v2';
}
