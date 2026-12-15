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
  float clearWater=1.-smoothstep(.1,1.,shore/max(1.,width));
  float reflected=.49+.29*sin(q.x*.027-clock*.94+sin(q.y*.049)*.89)+.22*cos(q.y*.091+clock*1.12);
  vec3 mystery=mix(vec3(.012,.115,.118),vec3(.044,.219,.175),clamp(reflected,.0,1.));
  vec3 edges=mix(vec3(.146,.242,.148),vec3(.239,.361,.226),.5+.5*cos(q.x*.17-q.y*.104+clock));
  vec3 shade=mix(edges,mystery,clearWater*.86);
  shade=mix(shade,vec3(.258,.415,.421),f*.65);
  shade+=vec3(.51,.48,.27)*sun*.39;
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
     diffuseColor.rgb=mix(diffuseColor.rgb,ground*(.85+.29*silk),zone*.97);
     roughnessFactor=mix(roughnessFactor,.91-.31*(1.-smoothstep(2.,26.,bank))*silk,zone);
    }
   }
  `);
 };
 material.customProgramCacheKey=()=>cache()+':morrowpine-shale-and-wet-loam';
}
