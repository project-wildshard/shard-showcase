// Altitude, wind and exposure define snow, not a white colour wash. The
// local thermal tributaries cut snow back without touching the terrain.
export function coatFrontierGlacialPowder(m,old=false){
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
     vec3 wn=normalize(cross(dFdx(frontierDerivativePosition()),dFdy(frontierDerivativePosition()))+vec3(0.,1e-12,0.));
     if(wn.y<0.)wn=-wn;
     float tier=smoothstep(67.,164.,p.y);
     vec2 wind=vec2(.913,.408),side=vec2(-.408,.913);
     vec2 loc=vec2(dot(p.xz,wind),dot(p.xz,side));
     float leeward=clamp(.65-.91*dot(wn.xz,wind),.12,.97);
     float grass=1.-smoothstep(.37,.77,wn.y);
     float storm=fBm(loc*vec2(.021,.0073)+13.1);
     ${old?`float folded=.5+.5*sin(loc.x*.083+loc.y*.015+6.2*storm);`:`
     float basin=lsN(p.xz*.0045+14.57);
     vec2 warp=vec2(lsN(loc*.0107+8.31),lsN(loc*.0091-3.66))-.5;
     vec2 foldUV=(loc+warp*48.)*vec2(.0164,.034);
     float folded=smoothstep(.25,.80,lsN(foldUV)*.72+lsN(foldUV*2.08+17.4)*.28);
     float scar=1.-smoothstep(.17,.61,length(wn.xz));
     float talus=pow(clamp(lsN(p.xz*.076)*.75+lsN(p.xz*.29)*.25,0.,1.),2.);
     `}

     float drift=clamp(${old?".29+leeward*.48+storm*.26+folded*.15-grass*.72":"-.15+leeward*.37+storm*.25+folded*.30+basin*.33+scar*.13-grass*.81-talus*(1.-scar)*.16"},0.,1.);
     float thermal=exp(-length((p.xz-vec2(124.,-16630.))/vec2(115.,158.))*2.4)*whitefield;
     float raw=dot(loc,vec2(7.39,.103))+18.89*lsN(loc*vec2(.123,.168));
     float micro=(.59*sin(raw)+.23*sin(raw*2.+1.11))*(1.-smoothstep(.65,2.75,fwidth(raw)));
     float powd=bound*(.26+.74*tier)*drift*(1.-.96*thermal);
     float cracks=${old?"pow(max(0.,.5+.5*sin(loc.x*.095+p.y*.21+8.71*storm)),6.)":"pow(1.-lsN(loc*vec2(.025,.046)+warp*2.7),4.)"};
     vec3 bed=mix(vec3(.249,.291,.306),vec3(.434,.504,.486),storm);
     vec3 crust=mix(vec3(.543,.625,.664),vec3(.744,.797,.768),drift*.83);
     crust*=${old?".91+.14*folded+.14*micro-cracks*.07":".91+.14*folded+.08*micro-cracks*.09"};
     diffuseColor.rgb=mix(diffuseColor.rgb,bed, bound*.20*(1.-powd));
     diffuseColor.rgb=mix(diffuseColor.rgb,crust,smoothstep(.11,.74,powd)*.95);
     roughnessFactor=mix(roughnessFactor,.82+.13*storm,powd*.67);
     vec3 r=mat3(viewMatrix)*vec3(wind.x,0.,wind.y);
     normal=normalize(normal+powd*r*micro*.039);
    }
   }`);
 };
 m.customProgramCacheKey=()=>cache()+':frontier-glacial-powder-'+(old?'1':'2');
}
