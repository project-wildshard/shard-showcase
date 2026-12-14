// One mineral and humidity profile from the public watercourse into its
// pump room. Reuse the water, lamps, portals and every original material batch.
const code=`
varying vec3 cpmWorld;
float cpmHash(vec2 p){
 vec3 a=fract(p.xyx*vec3(.1257,.11369,.09733));a+=dot(a,a.yzx+19.19);
 return fract((a.x+a.y)*a.z);
}
float cpmNoise(vec2 p){
 vec2 f=fract(p),i=floor(p);f=f*f*(3.-2.*f);
 return mix(mix(cpmHash(i),cpmHash(i+vec2(1,0)),f.x),mix(cpmHash(i+vec2(0,1)),cpmHash(i+1.),f.x),f.y);
}
`;
const tints=`
vec3 w=cpmWorld;
vec3 orientation=normalize(cross(dFdx(w),dFdy(w)));
if(abs(orientation.y)<.77){
 vec2 uv=abs(orientation.z)>abs(orientation.x)?w.xy:w.zy;
 float rock=cpmNoise(uv*2.15);
 float pores=cpmNoise(uv*18.7);
 float edgeStain=cpmNoise(vec2(uv.x*2.7,uv.y*.46));
 float spill=cpmNoise(vec2(uv.x*7.2,uv.y*.62)+23.5);
 float tide=1.-smoothstep(.18,.82,w.y-.24*rock);
 float streak=pow(edgeStain,.85)*spill*(1.-smoothstep(.29,2.37,w.y));
 float showHighPlaster=.9-.37*smoothstep(2.9,4.9,w.y);
 float worldFilter=smoothstep(17.1,22.5,w.z)*(1.-smoothstep(33.3,37.,w.z));
 float close=1.-smoothstep(.017,.079,max(length(dFdx(uv)),length(dFdy(uv))));
 vec3 dry=mix(vec3(.79,.78,.73),vec3(1.12,1.07,.96),rock*.76+.24*edgeStain);
 vec3 aged=mix(dry,vec3(.57,.62,.56),clamp(.62*tide+.64*streak,0.,1.));
 diffuseColor.rgb*=mix(vec3(1.),aged*(1.+close*(pores-.48)*.29),showHighPlaster*worldFilter);
 roughnessFactor=mix(roughnessFactor,mix(.92,.51,tide*.77+streak*.18),worldFilter*.63);
}`;
export function ageCivicPumpMasonry(scene){
 const names=['Watercourt pump house: enterable machinery room','Working Watercourt · raised bridge and cut stone basin'];
 const rows=[],variants=new Map();
 for(const name of names){
  const root=scene.getObjectByName(name);
  if(!root?.isGroup)throw Error('Missing the original canal/pump shoreline: '+name);
  root.traverse(o=>{
   const origin=o.material;
   if(!o.isMesh||!origin?.isMeshStandardMaterial||origin.transparent||!/^Rebuilt block (plaster|limestone)$/.test(o.name))return;
   if(!variants.has(origin)){
    const m=origin.clone();
    m.customProgramCacheKey=()=>origin.customProgramCacheKey()+'|civic-pump-mineral-v1';
    m.onBeforeCompile=(s,r)=>{
     origin.onBeforeCompile(s,r);
     s.vertexShader='varying vec3 cpmWorld;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ncpmWorld=(modelMatrix*vec4(transformed,1.)).xyz;');
     s.fragmentShader=code+s.fragmentShader.replace('#include <metalnessmap_fragment>','{'+tints+'}\n#include <metalnessmap_fragment>');
    };
    variants.set(origin,m);
   }
   rows.push({o,origin,m:variants.get(origin),g:o.geometry,scope:name});
  });
 }
 if(rows.length<2||new Set(rows.map(x=>x.scope)).size!==2)throw Error('Both canal and pump room must share the same native waterline treatment');
 function toggle(on){
  for(const row of rows){
   if(row.g!==row.o.geometry)throw Error('A native watercourse surface changed');
   row.o.material=on?row.m:row.origin;
  }
 }
 toggle(true);
 return {toggle,receipt:{masonryBatches:rows.length,originalFamilies:variants.size,scopes:names,
  marksInWorldSpace:true,nativeMaterialReversible:true,extraDraws:0,colliders:0}};
}
