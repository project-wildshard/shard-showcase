// Cooled basalt, dark glass and pale shore minerals: one mix on the
// existing world shader, not a decomposed shell or image background.
export function coatGlasscoil(m){
 const base=m.onBeforeCompile.bind(m),key=m.customProgramCacheKey.bind(m);
 m.onBeforeCompile=s=>{
  base(s);const anchor='#include <normal_fragment_maps>';
  s.fragmentShader=s.fragmentShader.replace(anchor,anchor+`
  {
   vec3 p=pFrontier;vec2 w=p.xz-vec2(258280.,-168440.);
   vec2 q=vec2(dot(w,vec2(.94275,.33349)),dot(w,vec2(-.33349,.94275)));
   float blend=1.-smoothstep(3750.,5520.,length(q));
   if(blend>.003){
    float ridge=1.-smoothstep(.34,.82,abs(normalize(cross(dFdx(frontierDerivativePosition()),dFdy(frontierDerivativePosition()))+vec3(0.,1e-12,0.)).y));
    float flow=fBm(q*.051-11.)*.63+lsN(q*.241+71.)*.37;
    float ash=fBm(q*.009+22.)*.63+lsN(q*.071-29.)*.37;
    float band=.5+.5*sin(p.y*.54+(q.x+q.y*.68)*.031+4.2*lsN(q*.062));
    float glints=smoothstep(.62,.93,flow)*smoothstep(.38,.73,band);
    vec3 glass=mix(vec3(.056,.070,.083),vec3(.152,.189,.188),band*.32+glints*.47);
    vec3 pumice=mix(vec3(.157,.136,.101),vec3(.365,.282,.159),ash*.78);
    vec3 green=mix(vec3(.086,.113,.090),vec3(.185,.229,.123),ash);
    float shore=(1.-smoothstep(10.,32.,p.y))*smoothstep(.23,.72,ash);
    float ashline=smoothstep(.56,.71,ash)*(.78-.32*ridge);
    vec3 body=mix(glass,green,(1.-ridge)*smoothstep(.21,.78,flow)*.80);
    body=mix(body,pumice,ashline*.76+shore*.17);
    diffuseColor.rgb=mix(diffuseColor.rgb,body,blend);
    roughnessFactor=mix(roughnessFactor,.93-.41*ridge*glints,blend*.89);
   }
  }
  `);
 };
 m.customProgramCacheKey=()=>key()+':glasscoil-basalt-shelves';
}
