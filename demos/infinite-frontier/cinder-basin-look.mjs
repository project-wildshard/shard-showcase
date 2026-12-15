export function coatCinderBasin(m){
 const before=m.onBeforeCompile.bind(m),cache=m.customProgramCacheKey.bind(m);
 m.onBeforeCompile=s=>{
  before(s);
  const hook='#include <normal_fragment_maps>';
  s.fragmentShader=s.fragmentShader.replace(hook,hook+`
   {
    vec3 p=pFrontier;vec2 q=p.xz-vec2(33271.,-62348.);
    float u=dot(q,vec2(-.994313,-.106497)),v=dot(q,vec2(.106497,-.994313));
    float mantle=smoothstep(136.,373.,v)*(1.-smoothstep(1015.,1370.,v))*(1.-smoothstep(478.,780.,abs(u)));
    if(mantle>.001){
     vec3 n=normalize(cross(dFdx(frontierDerivativePosition()),dFdy(frontierDerivativePosition()))+vec3(0.,1e-12,0.));
     float exposed=1.-smoothstep(.41,.92,abs(n.y));
     float mineral=fBm(vec2(u*.021+v*.007,p.y*.22-v*.014));
     float column=lsN(vec2(u*.16+v*.064,p.y*.033));
     float crust=pow(max(.03,lsN(q*.065+6.72)),1.28);
     float grit=lsN(q*.59)-.5;
     vec3 cinder=mix(vec3(.081,.082,.091),vec3(.239,.224,.223),column*.51+crust*.49);
     vec3 floorTint=mix(vec3(.152,.137,.117),vec3(.303,.277,.228),mineral*.56+crust*.44);
     vec3 cut=mix(floorTint,cinder,exposed*.88);
     float oxide=smoothstep(.44,.77,lsN(vec2(u*.022-v*.038,p.y*.118)))*(.42+.56*mineral);
     cut=mix(cut,vec3(.309,.173,.113),oxide*.43)*(1.+grit*.15);
     diffuseColor.rgb=mix(diffuseColor.rgb,cut,mantle*.92);
     roughnessFactor=mix(roughnessFactor,.87+.09*crust,mantle*.66);
    }
   }
  `);
 };
 m.customProgramCacheKey=()=>cache()+':cinder-basin-basalt-1';
}
