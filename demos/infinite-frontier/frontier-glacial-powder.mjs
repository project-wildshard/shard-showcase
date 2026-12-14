// Altitude, wind and exposure define snow, not a white colour wash. The
// local thermal tributaries cut snow back without touching the terrain.
export function coatFrontierGlacialPowder(m){
 const before=m.onBeforeCompile.bind(m),cache=m.customProgramCacheKey.bind(m);
 m.onBeforeCompile=s=>{
  before(s);
  const at='#include <normal_fragment_maps>';
  if(!s.fragmentShader.includes(at))throw Error('Glacial powder must run after terrain geology.');
  s.fragmentShader=s.fragmentShader.replace(at,at+`
   {
    vec3 p=pFrontier;
    vec2 high=(p.xz-vec2(-17065.,15810.))/vec2(2190.,1820.);
    vec2 white=(p.xz-vec2(-110.,-16590.))/vec2(2630.,1930.);
    float highfield=1.-smoothstep(.63,1.,length(high)),whitefield=1.-smoothstep(.67,1.,length(white));
    float bound=max(highfield,whitefield);
    if(bound>.003){
     vec3 wn=normalize(cross(dFdx(p),dFdy(p)));
     if(wn.y<0.)wn=-wn;
     float tier=smoothstep(67.,164.,p.y);
     vec2 wind=vec2(.913,.408),side=vec2(-.408,.913);
     vec2 loc=vec2(dot(p.xz,wind),dot(p.xz,side));
     float leeward=clamp(.65-.91*dot(wn.xz,wind),.12,.97);
     float grass=1.-smoothstep(.37,.77,wn.y);
     float storm=fBm(loc*vec2(.021,.0073)+13.1);
     float folded=.5+.5*sin(loc.x*.083+loc.y*.015+6.2*storm);
     float drift=clamp(.29+leeward*.48+storm*.26+folded*.15-grass*.72,0.,1.);
     float thermal=exp(-length((p.xz-vec2(124.,-16630.))/vec2(115.,158.))*2.4)*whitefield;
     float raw=dot(loc,vec2(7.39,.103))+18.89*lsN(loc*vec2(.123,.168));
     float micro=(.59*sin(raw)+.23*sin(raw*2.+1.11))*(1.-smoothstep(.65,2.75,fwidth(raw)));
     float powd=bound*(.26+.74*tier)*drift*(1.-.96*thermal);
     float cracks=pow(max(0.,.5+.5*sin(loc.x*.095+p.y*.21+8.71*storm)),6.);
     vec3 bed=mix(vec3(.249,.291,.306),vec3(.434,.504,.486),storm);
     vec3 crust=mix(vec3(.543,.625,.664),vec3(.744,.797,.768),drift*.83);
     crust*=.91+.14*folded+.14*micro-cracks*.07;
     diffuseColor.rgb=mix(diffuseColor.rgb,bed, bound*.20*(1.-powd));
     diffuseColor.rgb=mix(diffuseColor.rgb,crust,smoothstep(.11,.74,powd)*.95);
     roughnessFactor=mix(roughnessFactor,.82+.13*storm,powd*.67);
     vec3 r=mat3(viewMatrix)*vec3(wind.x,0.,wind.y);
     normal=normalize(normal+powd*r*micro*.039);
    }
   }`);
 };
 m.customProgramCacheKey=()=>cache()+':frontier-glacial-powder-1';
}
