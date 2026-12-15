// Cool iron shale above mossy jade banks. This stage alters only surface
// appearance in the new Fernreach collar, with no external photo textures.
export function coatFernreachCliffs(m){
 const prior=m.onBeforeCompile.bind(m),cache=m.customProgramCacheKey.bind(m);
 m.onBeforeCompile=s=>{
  prior(s);const k='#include <normal_fragment_maps>';
  s.fragmentShader=s.fragmentShader.replace(k,k+`
  {
   vec3 p=pFrontier;vec2 ll=p.xz-vec2(-188425.,-75870.);
   vec2 q=vec2(dot(ll,vec2(.932327,-.361615)),dot(ll,vec2(.361615,.932327)));
   float region=(1.-smoothstep(2010.,3300.,abs(q.x)))*(1.-smoothstep(2170.,3510.,abs(q.y)));
   if(region>.003){
    float treeN=fBm(q*.031+19.)*.59+lsN(q*.091-22.)*.41;
    vec3 n=normalize(cross(dFdx(p),dFdy(p)));
    float steep=1.-smoothstep(.30,.81,abs(n.y)),soil=smoothstep(.13,.55,treeN)*smoothstep(25.,79.,p.y);
    float drip=lsN(vec2(q.x*.084+q.y*.14,p.y*.014))*fBm(vec2(q.y*.047,p.y*.041));
    float strata=.5+.5*sin(p.y*.29+4.1*lsN(q*.019+3.));
    vec3 moss=mix(vec3(.056,.098,.057),vec3(.188,.263,.121),soil*.79+drip*.13);
    vec3 shale=mix(vec3(.083,.101,.105),vec3(.288,.284,.250),drip*.49+strata*.41);
    vec3 rock=mix(moss,shale,steep*(1.-.27*drip));
    diffuseColor.rgb=mix(diffuseColor.rgb,rock,region*.90);
    roughnessFactor=mix(roughnessFactor,.91-.10*steep*drip,region*.88);
   }
  }
 `);
 };
 m.customProgramCacheKey=()=>cache()+':fernreach-iron-shale-1';
}
