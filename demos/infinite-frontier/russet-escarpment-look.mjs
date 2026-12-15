export function coatRussetEscarpment(m){
 const old=m.onBeforeCompile.bind(m),key=m.customProgramCacheKey.bind(m);
 m.onBeforeCompile=s=>{
  old(s);
  const hook='#include <normal_fragment_maps>';
  s.fragmentShader=s.fragmentShader.replace(hook,hook+`
   {
    vec3 p=pFrontier;
    vec2 q=p.xz-vec2(73044.,47366.);
    float u=dot(q,vec2(-.716441,-.697648)),v=dot(q,vec2(.697648,-.716441));
    float bound=smoothstep(122.,238.,v)*(1.-smoothstep(1000.,1260.,v))*(1.-smoothstep(490.,700.,abs(u)));
    if(bound>.003){
     vec3 up=normalize(cross(dFdx(frontierDerivativePosition()),dFdy(frontierDerivativePosition()))+vec3(0.,1e-12,0.));
     float slope=1.-smoothstep(.42,.87,abs(up.y)),cloud=fBm(q*.027);
     float seam=p.y*.062+u*.0041-v*.00194+(cloud-.43)*.36-.24*lsN(q*.009);
     float bed=floor(seam),line=fract(seam);
     float exotic=lsH(vec2(bed+7.3,11.17));
     float intermittent=smoothstep(.26,.76,lsN(q*vec2(.012,.018)+bed*1.91));
     float iron=lsN(vec2(u*.083-v*.036,p.y*.015));
     float fines=lsN(vec2(u*.53+v*.18,p.y*.79));
     float cut=smoothstep(.36,.83,exotic)*(1.-smoothstep(.035,.15,abs(line-(.21+.54*exotic))))*intermittent;
     float ridge=smoothstep(.34,.70,lsN(vec2(seam*.59,6.29)))*smoothstep(.37,.60,lsN(q*.0069+8.1));
     float patina=.61*lsN(q*.036)+.39*lsN(vec2(u*.081-v*.029,p.y*.054));
     vec3 fallow=mix(vec3(.354,.222,.107),vec3(.561,.361,.200),patina);
     vec3 face=mix(vec3(.216,.087,.055),vec3(.492,.255,.124),patina*.72+iron*.28);
     face=mix(face,vec3(.613,.384,.226),ridge*.31);
     face=mix(face,vec3(.175,.075,.056),cut*.44);
     vec3 red=mix(fallow,face,slope*.95)*( .84+.22*fines+.16*cloud);
     float coat=bound*(.19+.81*smoothstep(27.,104.,p.y))*(.48+.52*slope);
     diffuseColor.rgb=mix(diffuseColor.rgb,red,coat*.94);
     roughnessFactor=mix(roughnessFactor,.79+.15*cloud,coat*.69);
    }
   }
  `);
 };
 m.customProgramCacheKey=()=>key()+':russet-escarpment-layered-sandstone-2';
}
