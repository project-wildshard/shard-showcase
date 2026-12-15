export function coatSkyrimeTrough(m){
 const prior=m.onBeforeCompile.bind(m),key=m.customProgramCacheKey.bind(m);
 m.onBeforeCompile=s=>{
  prior(s);
  const at='#include <normal_fragment_maps>';
  s.fragmentShader=s.fragmentShader.replace(at,at+`
   {
    vec3 p=pFrontier;
    vec2 g=p.xz-vec2(-38350.,-49912.);
    float u=dot(g,vec2(-.345115,-.938561)),v=dot(g,vec2(.938561,-.345115));
    float bound=(1.-smoothstep(525.,900.,abs(u)))*(1.-smoothstep(1190.,1570.,v))*smoothstep(130.,310.,v);
    float frost=(1.-smoothstep(335.,920.,abs(u)))*(1.-smoothstep(1360.,1780.,abs(v)))*.31;
    if(max(bound,frost)>.001){
     vec3 N=normalize(cross(dFdx(frontierDerivativePosition()),dFdy(frontierDerivativePosition()))+vec3(0.,1e-12,0.));
     float wall=1.-smoothstep(.52,.91,abs(N.y));
     float grains=fBm(g*.043);
     float streak=lsN(vec2(u*.096+v*.018,p.y*.168)),plaster=lsN(vec2(u*.034,v*.018)+grains*.34);
     float bank=abs(u-44.*sin(v*.00689-2.18));
     float iceBox=(1.-smoothstep(113.,208.,bank))*smoothstep(255.,458.,v)*(1.-smoothstep(995.,1310.,v));
     float powder=smoothstep(.31,.77,grains+.16*(1.-wall));
     float snowWeight=clamp(bound*powder*(.54-.36*wall)+frost*powder,0.,1.);
     vec3 old=diffuseColor.rgb;
     vec3 quartz=mix(vec3(.180,.229,.259),vec3(.367,.401,.406),streak*.74+plaster*.26);
     vec3 ice=mix(vec3(.155,.338,.402),vec3(.414,.561,.594),plaster);
     vec3 crust=mix(vec3(.480,.566,.592),vec3(.724,.745,.706),grains);
     vec3 stone=mix(old,quartz,bound*wall*.83);
     stone=mix(stone,ice,bound*iceBox*(.61+.26*streak)*(1.-wall*.71));
     diffuseColor.rgb=mix(stone,crust,snowWeight);
     roughnessFactor=mix(roughnessFactor,.79-.40*iceBox,bound*.69);
    }
   }
  `);
 };
 m.customProgramCacheKey=()=>key()+':skyrime-glacial-trough-1';
}
