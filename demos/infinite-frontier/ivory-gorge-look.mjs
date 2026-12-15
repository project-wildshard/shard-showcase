// Wind-polished pale dolomite over thin clay beds, rather than generic
// beige dunes. All pattern coordinates are continuous through LOD edges.
export function coatIvoryGorge(m){
 const previous=m.onBeforeCompile.bind(m),cache=m.customProgramCacheKey.bind(m);
 m.onBeforeCompile=s=>{
  previous(s);const hook='#include <normal_fragment_maps>';
  s.fragmentShader=s.fragmentShader.replace(hook,hook+`
   {
    vec3 ip=pFrontier;vec2 pq=ip.xz-vec2(-151750.,33710.);
    float winding=115.*sin(pq.y/384.)+72.*sin(pq.y/614.+.8);
    float crossVal=abs(pq.x-winding);
    float bank=(1.-smoothstep(1450.,1770.,abs(pq.x)))*(1.-smoothstep(1810.,2730.,abs(pq.y)));
    if(bank>.001&&crossVal<1070.){
     float edge=1.-smoothstep(610.,1050.,crossVal);
     vec3 dn=normalize(cross(dFdx(frontierDerivativePosition()),dFdy(frontierDerivativePosition()))+vec3(0.,1e-12,0.));
     float cliff=max(1.-smoothstep(.52,.87,abs(dn.y)),smoothstep(40.,151.,ip.y)*.64);
     float veins=.45*fBm(vec2(pq.y*.014+ip.y*.13,pq.x*.054));
     float beds=ip.y*.115+.095*sin(pq.y*.019)+veins;
     float clay=1.-smoothstep(.045,.159,abs(fract(beds)-.38));
     float broken=lsN(vec2(pq.y*.081+pq.x*.037,ip.y*.111));
     float slab=fBm(vec2(pq.y*.027+ip.y*.015,pq.x*.016-ip.y*.014));
     float carved=lsN(vec2(pq.y*.12+pq.x*.017,ip.y*.065));
     float faces=smoothstep(.31,.71,slab)*smoothstep(.24,.64,broken);
     float gullies=1.-smoothstep(.11,.32,abs(broken-.23));
     float grains=fBm(pq*.084);
     vec3 ivory=mix(vec3(.35,.264,.177),vec3(.73,.652,.475),carved*.42+grains*.53);
     vec3 ocher=mix(vec3(.282,.111,.046),vec3(.43,.24,.145),carved);
     vec3 shell=mix(ivory,ocher,clay*(.29+.39*faces));
     shell=mix(shell,vec3(.298,.263,.221),gullies*cliff*.29);
     float drift=sin(pq.y*.73+pq.x*.32+fBm(pq*.041)*1.8);
     float range=1.-smoothstep(.034,.128,length(fwidth(pq)));
     vec3 floorShade=mix(vec3(.206,.153,.093),vec3(.414,.326,.196),.50*grains+.50*slab)*(1.+range*drift*.045);
     diffuseColor.rgb=mix(diffuseColor.rgb,mix(floorShade,shell,cliff),bank*edge*.97);
     roughnessFactor=mix(roughnessFactor,.91-.10*clay*cliff,bank*edge*.78);
    }
   }
  `);
 };
 m.customProgramCacheKey=()=>cache()+':ivory-gorge-dolomite-2';
}
