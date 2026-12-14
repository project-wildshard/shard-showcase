export function coatStillreedFloodplain(m){
 const old=m.onBeforeCompile.bind(m),key=m.customProgramCacheKey.bind(m);
 m.onBeforeCompile=s=>{
  old(s);
  const at='#include <normal_fragment_maps>';
  s.fragmentShader=s.fragmentShader.replace(at,at+`
  {
   vec3 p=pFrontier;
   vec2 Q=p.xz-vec2(74511.,109000.);
   float u=dot(Q,vec2(-.219102,.975702)),v=dot(Q,vec2(-.975702,-.219102));
   float seat=smoothstep(57.,240.,v)*(1.-smoothstep(903.,1280.,v))*(1.-smoothstep(435.,676.,abs(u)));
   if(seat>.001){
    float wet=1.-smoothstep(7.2,16.7,p.y),varShade=fBm(Q*vec2(.047,.034));
    float sediment=lsN(vec2(u*.57+v*.172,p.y*.421)),peat=lsN(Q*.49);
    float pebble=smoothstep(.57,.85,lsN(Q*1.95));
    vec3 marshMudTint=mix(vec3(.080,.113,.089),vec3(.236,.249,.145),peat*.58+varShade*.42);
    vec3 lime=mix(vec3(.102,.117,.102),vec3(.376,.353,.226),sediment*.43+varShade*.57);
    vec3 bed=mix(lime,marshMudTint,wet*.84+.16)*( .84+.26*pebble );
    diffuseColor.rgb=mix(diffuseColor.rgb,bed,seat*.95);
    roughnessFactor=mix(roughnessFactor,.94-.35*wet,seat*.68);
   }
  }`);
 };
 m.customProgramCacheKey=()=>key()+':stillreed-floodplain-2';
}
