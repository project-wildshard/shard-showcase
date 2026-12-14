// Film-grain detail is not a world: use world-space dune colour bands plus
// two band-limited ripple fields tied to the lee direction in each basin.
export function coatDesertWind(m){
 const before=m.onBeforeCompile.bind(m), key=m.customProgramCacheKey.bind(m);
 m.onBeforeCompile=s=>{
  before(s);
  const end='diffuseColor.rgb=mix(terrain,duff,wood*.93);';
  if(!s.fragmentShader.includes(end))throw Error('Wind sand needs the Frontier lithology layer.');
  s.fragmentShader=s.fragmentShader.replace(end,end+`
   {
    vec2 field=xz-vec2(-19295.,-9780.);
    float cover=1.-smoothstep(.64,1.,length(field/vec2(6250.,4480.)));
    if(cover>.0001){
     vec2 wind=vec2(.894,.448), crosswind=vec2(-.448,.894);
     float u=dot(field,wind), v=dot(field,crosswind);
     float shadowSide=clamp(.5+dot(n.xz,wind)*1.37,0.,1.);
     float dry=smoothstep(7.7,16.7,p.y);
     float mask=cover*dry*(1.-.69*slope);
     float drift=lsN(vec2(u*.017,v*.009))*.8+fBm(vec2(u*.0019,v*.0032))*.8;
     float strip=.5+.5*sin(u*.043+3.9*drift+lsN(vec2(u*.0036,v*.013))*2.48);
     float crust=smoothstep(.42,.80,fBm(vec2(u*.028,v*.014))+.14*shadowSide);
     vec3 apron=mix(vec3(.395,.233,.112),vec3(.65,.439,.212),shadowSide*.73+.17*strip);
     apron=mix(apron,vec3(.334,.207,.115),crust*.36);
     float phase=u*8.2+24.9*lsN(vec2(u*.11,v*.093))+4.0*sin(v*.103+u*.007);
     float phase2=(u+.22*v)*22.5+8.3*lsN(vec2(u*.39,v*.31));
     float ff=1.-smoothstep(.52,2.9,fwidth(phase));
     float ff2=1.-smoothstep(.51,2.8,fwidth(phase2));
     float streak=clamp(.95*crust-.35*strip,0.,.67);
     float crest=.57*sin(phase)+.24*sin(2.*phase+.7);
     float relief=(.18*crest*ff+.09*sin(phase2)*ff2)*(1.-streak);
     vec2 grains=vec2(u*6.6,v*8.2);
     float grainFade=1.-smoothstep(.65,2.9,max(fwidth(grains.x),fwidth(grains.y)));
     float grainsValue=(lsN(grains)-.5)*.076*grainFade;
     vec3 sand=apron*(.88+strip*.16+relief+grainsValue);
     diffuseColor.rgb=mix(diffuseColor.rgb,sand,mask*.78);
     roughnessFactor=mix(roughnessFactor,.87+.075*crust,mask*.7);
     vec3 rippleNormal=mat3(viewMatrix)*vec3(wind.x,0.,wind.y);
     normal=normalize(normal+mask*rippleNormal*(.055*cos(phase)*ff+.016*cos(phase2)*ff2)*(1.-streak));
    }
   }
  `);
 };
 m.customProgramCacheKey=()=>key()+':desert-wind-1';return m;
}
