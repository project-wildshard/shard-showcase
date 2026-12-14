// A weathered lane integrated into the native floor; no invented height or
// collision. The finer pebble layer is discarded at low pixel density.
export function coatSiltworksFloor(m){
 const before=m.onBeforeCompile.bind(m),cache=m.customProgramCacheKey.bind(m);
 m.onBeforeCompile=s=>{
  before(s);
  const at='#include <normal_fragment_maps>';
  if(!s.fragmentShader.includes(at))throw Error('Siltworks floor needs world-coordinate terrain.');
  s.fragmentShader=s.fragmentShader.replace(at,at+`
   {
    vec2 silt=pFrontier.xz-vec2(-1285.,19244.);
    if(abs(silt.x)<20.&&abs(silt.y)<104.){
     float side=abs(silt.x-.63*sin(silt.y*.024)-.31*sin(silt.y*.086));
     float ends=1.-smoothstep(70.,101.,abs(silt.y));
     float lane=(1.-smoothstep(3.73,6.7,side+.72*(lsN(silt*.29)-.5)))*ends;
     float stripes=1.-smoothstep(.18,.75,abs(side-1.64+.13*sin(silt.y*.138)));
     float packed=fBm(vec2(silt.x*.32,silt.y*.48));
     vec2 cell=vec2(silt.x*4.63,silt.y*5.83)+vec2(.61*lsN(silt*.73),packed*.71);
     vec2 bucket=floor(cell);
     float id=lsH(bucket),curve=lsH(bucket+vec2(21.8,7.41));
     vec2 shift=vec2(lsH(bucket+vec2(18.6,37.2)),lsH(bucket-vec2(57.8,17.3)))-.5;
     vec2 q=fract(cell)-.5-shift*.73;
     vec2 phase=vec2(cos(curve*6.28318),sin(curve*6.28318));
     q=vec2(dot(q,phase),dot(q,vec2(-phase.y,phase.x)));
     float graze=length(q*vec2(.81+id*.48,1.32-id*.59));
     float size=mix(.111,.328,curve*curve);
     float gritFade=1.-smoothstep(.32,1.77,max(fwidth(cell.x),fwidth(cell.y)));
     float small=(1.-smoothstep(size*.51,size,graze))*(.34+.78*id)*gritFade*smoothstep(.18,.49,id);
     vec3 loam=mix(vec3(.256,.162,.111),vec3(.414,.291,.188),packed*.82);
     vec3 stoneClicks=mix(vec3(.294,.214,.132),vec3(.545,.431,.282),id);
     loam=mix(loam,stoneClicks,small*.51*(1.-stripes*.71));
     loam*=.94-.16*stripes+.13*lsN(silt*.91);
     diffuseColor.rgb=mix(diffuseColor.rgb,loam,lane*.94);
    }
   }`);
 };
 m.customProgramCacheKey=()=>cache()+':siltworks-floor-2';
}
