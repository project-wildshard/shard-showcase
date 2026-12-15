import {MORROW,morrowZone,morrowLocal,morrowChannel,morrowWetRadius} from './morrowpine-basin-field.mjs';
const f=v=>v.toFixed(8),C=f(Math.cos(MORROW.yaw)),S=f(Math.sin(MORROW.yaw));
const world=`vec2 delta=p.xz-vec2(${f(MORROW.x)},${f(MORROW.z)});
 vec2 q=vec2(dot(delta,vec2(${C},-${S})),dot(delta,vec2(${S},${C})));
 float waterline=230.*sin(q.x*.00072+.4)+146.*sin(q.x*.00143-1.3)+48.*sin(q.x*.00306+.79);
 float shore=abs(q.y-waterline);
 float A=sin(q.x*.0011-.1),B=sin(q.x*.00343+.87),P0=q.x-790.,P1=q.x+2060.;
 float width=31.+16.*A*A+14.*B*B+57.*exp(-P0*P0/2700000.)+52.*exp(-P1*P1/340000.);
 float zone=(1.-smoothstep(4150.,5800.,abs(q.x)))*(1.-smoothstep(1990.,3990.,shore));`;
export function longwaterMirrorAt(x,z,y,waterLevel,swimming=false){
 if(swimming||y<=waterLevel+.66||y>=waterLevel+26||morrowZone(x,z)<=.64)return false;
 const q=morrowLocal(x,z);
 return Math.abs(q.v-morrowChannel(q.s))-morrowWetRadius(q.s)<117;
}
export const morrowWaterColours=`{
 vec3 basinPoint=vec3(p.x,0.,p.y);
 ${world.replace("p.xz","basinPoint.xz")}
 if(zone>.001){
  float depth=1.-smoothstep(.11,1.01,shore/max(1.,width));
  float bank=shore-width;
  longwaterSurfaceMask=zone*(1.-smoothstep(1.8,12.5,bank));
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
     // A continuous mountain geology pass: one family of tilted compression beds,
     // fractured dark faces, brighter exposed noses and green drifts on the ledges.
     float alpine=smoothstep(127.,278.,p.y)*smoothstep(420.,770.,bank);
     float rise=q.x*.91+q.y*.31,drift=q.y*.87-q.x*.31;
     float body=fBm(vec2(rise*.00255+9.,drift*.0045+17.));
     float fault=fBm(vec2(rise*.0062+11.,drift*.0126+p.y*.0044));
     float shaleDepth=p.y+.144*rise-.077*drift+(body-.5)*46.;
     float stress=shaleDepth*(.169+.038*body)+3.55*fault;
     float fade=1.-smoothstep(.32,2.05,max(fwidth(stress),spread*.055));
     float bed=.5+.5*sin(stress+.76*sin(stress*.46+rise*.009));
     float bedding=mix(.53,bed,fade);
     float scars=1.-abs(2.*fBm(vec2(rise*.017+p.y*.0049,drift*.0094)-33.)-1.);
     float cut=smoothstep(.66,.975,scars)*(.26+.74*face);
     vec3 mineral=mix(vec3(.036,.058,.059),vec3(.226,.257,.244),.45*body+.33*bedding+.22*fault);
     mineral*=1.-.52*cut;
     mineral+=vec3(.054,.066,.058)*smoothstep(.59,.97,bedding)*(1.-cut)*(.46+.54*face);
     float pale=smoothstep(298.,451.,p.y)*smoothstep(.52,.77,body+.11*bedding)*(1.-face*.56);
     vec3 lichen=mix(vec3(.111,.134,.067),vec3(.269,.276,.144),.43+.36*fault+.14*bedding);
     float cover=(1.-smoothstep(.15,.82,face))*smoothstep(.23,.70,vegetation+body*.29)*(.48+.52*bedding);
     vec3 ridge=mix(mineral,lichen,cover*.78);
     ridge=mix(ridge,vec3(.333,.376,.358),pale*.39);
     ground=mix(ground,ridge,alpine*.98);
     // Preserve the bank-scale palette, then reveal a stable mix of mineral and litter at foot height.
     // Glacial chips are small, broken and clustered, not a repeated dot tile.
     vec2 province=q+vec2(lsN(q*.73+5.),lsN(q*.83-12.))*.86;
     vec2 rotation=vec2(.854,.520);
     vec2 sampleP=vec2(dot(province,rotation),dot(province,vec2(-rotation.y,rotation.x)))*4.9;
     vec2 cell=floor(sampleP),uv=fract(sampleP);
     // Independent cell seeds keep centres and fracture faces decorrelated.
     vec4 seed=fract(sin(vec4(dot(cell,vec2(127.1,311.7)),dot(cell,vec2(269.5,183.3)),
      dot(cell,vec2(419.2,371.9)),dot(cell,vec2(167.8,563.2))))*43758.5453123);
     vec2 deltaCell=uv-(seed.xy*.77+.115);
     float r=seed.z*6.28318;
     vec2 g=vec2(dot(deltaCell,vec2(cos(r),sin(r))),dot(deltaCell,vec2(-sin(r),cos(r))));
     float shape=max(abs(g.x)*(.64+seed.w*.65)+.32*abs(g.y),1.58*abs(g.y)+.17*abs(g.x));
     float sampleAA=max(fwidth(sampleP.x),fwidth(sampleP.y));
     float chipSize=.06+.19*seed.z*seed.z;
     float chips=(1.-smoothstep(chipSize,chipSize+.047+sampleAA*.25,shape))*(1.-smoothstep(.55,2.12,sampleAA));
     float chipLight=.36+.55*seed.x+.15*smoothstep(.17,.45,g.x+g.y+.31);
     float deposits=smoothstep(.35,.73,fBm(q*.16+vec2(41.,73.))*.76+needles*.24);
     float gravel=chips*deposits*smoothstep(.27,.78,seed.w);
     float track=(1.-smoothstep(2.6,8.8,tread));
     float wetter=1.-smoothstep(3.,30.,bank);
     float threadFade=1.-smoothstep(.17,.64,spread);
     float fibre=sin(province.x*41.2+province.y*25.6+6.*lsN(province*3.4));
     float fibres=(.5+.5*fibre)*threadFade;
     float dried=smoothstep(.40,.63,needles)*(.46+.54*vegetation);
     vec3 leafLitter=mix(vec3(.067,.056,.029),vec3(.215,.155,.068),.58*loam+.42*silk);
     ground=mix(ground,leafLitter,.42*dried*(1.-face)*(1.-wetter*.85)*(1.-alpine));
     ground=mix(ground,vec3(.189,.195,.172)*(.55+.63*chipLight),gravel*(.51+.28*track));
     ground*=1.-.26*wetter*(1.-.35*silk);
     ground*=.89+.20*silk+.12*fibres*(1.-face);
     diffuseColor.rgb=mix(diffuseColor.rgb,ground,zone*.97);
     roughnessFactor=mix(roughnessFactor,.94-.37*wetter*silk-.085*gravel,zone);
    }
   }
  `);
 };
 material.customProgramCacheKey=()=>cache()+':morrowpine-strata-irregular-screened-shingle-v4';
}
