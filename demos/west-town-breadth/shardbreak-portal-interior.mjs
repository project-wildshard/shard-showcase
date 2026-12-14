// Shared wet limestone, fumed oak and patinated bronze down the original
// Shardbreak road vault. The open-air stones are deliberately not regraded.
const syntax=`
varying vec3 shPortalPoint;
uniform vec2 shPortalEnds;
float shPortalHash(vec2 f){
 vec3 p=fract(f.xyx*vec3(.14731,.1293,.13743));p+=dot(p,p.yzx+23.43);
 return fract((p.x+p.y)*p.z);
}
float shPortalNoise(vec2 p){
 vec2 j=floor(p),q=fract(p);q=q*q*(3.-2.*q);
 return mix(mix(shPortalHash(j),shPortalHash(j+vec2(1,0)),q.x),
  mix(shPortalHash(j+vec2(0,1)),shPortalHash(j+vec2(1,1)),q.x),q.y);
}
`;
const preparation=`
 vec3 p=shPortalPoint;
 float rel=p.x-shPortalEnds.x,len=shPortalEnds.y-shPortalEnds.x;
 float start=smoothstep(.20,5.4,rel);
 float fade=1.-smoothstep(len-.10,len+.62,rel);
 float interior=start*fade;
 vec3 nn=abs(normalize(cross(dFdx(p),dFdy(p))));
 vec2 ab=nn.y>.58?p.xz:nn.z>.58?p.xy:p.zy;
 float grains=shPortalNoise(ab*vec2(11.8,7.9));
 float big=shPortalNoise(ab*vec2(.47,.59)+14.4);
 float chipped=shPortalNoise(ab*vec2(27.7,24.8));
 float detail=1.-smoothstep(.017,.11,max(length(dFdx(ab)),length(dFdy(ab))));
 float seep=shPortalNoise(p.xz*vec2(.27,.34)+vec2(27.,.162));
 float down=1.-smoothstep(.18,1.73,p.y);
 float strata=shPortalNoise(ab*vec2(2.1,6.7)+9.33);
 float pocket=exp(-length(vec3((p.x-shPortalEnds.y+2.35)*.46,(p.y-2.23)*.46,(abs(p.z-.43)-6.16)*.45))*.89);
 float entryLamp=exp(-length(vec3((rel-3.8)*.46,(p.y-2.23)*.46,(abs(p.z-.43)-6.16)*.45))*1.04);
`;
const modes={
 limestone:`
  float rain=smoothstep(.48,.80,big*.60+seep*.40)*(.21+.79*down);
  float soot=smoothstep(.50,.85,big*.68+strata*.32)*(1.-down);
  vec3 oxidized=mix(vec3(.90,.98,.96),vec3(.55,.63,.66),.51*rain+.39*soot);
  vec3 shade=mix(vec3(.76,.82,.88),vec3(1.08,.96,.78),clamp(pocket*1.33+entryLamp*.88,0.,1.));
  diffuseColor.rgb*=mix(vec3(1.),oxidized*shade*(.75+.25*big+.125*strata+.11*grains*detail),interior);
  roughnessFactor=mix(roughnessFactor,clamp(.91-.24*rain+.05*grains,.62,1.),interior);
  shPortalHeight=interior*detail*(.011*strata+.0047*grains+.0021*chipped);
 `,
 oak:`
  float growth=shPortalNoise(vec2(p.z*28.+.41*shPortalNoise(ab*1.4),p.y*1.45));
  float stain=shPortalNoise(vec2(p.z*5.8,p.y*.73));
  float streak=.5+.5*sin(p.z*158.3+stain*3.1+growth*.78);
  float bottom=(1.-smoothstep(.19,2.3,p.y))*.55;
  vec3 wood=mix(vec3(.55,.48,.40),vec3(.95,.79,.62),.5*growth+.5*stain);
  diffuseColor.rgb*=mix(vec3(1.),wood*(.77+.23*grains+.12*streak*detail)*(1.-bottom*.48),interior);
  roughnessFactor=mix(roughnessFactor,.72+.17*stain,interior);
  shPortalHeight=interior*detail*(.008*growth+.0029*streak);
 `,
 iron:`
  float relic=smoothstep(.45,.77,grains*.53+big*.47);
  vec3 patina=mix(vec3(.94,.68,.42),vec3(.39,.69,.60),relic);
  diffuseColor.rgb*=mix(vec3(1.),patina*(.85+.17*grains),interior);
  roughnessFactor=mix(roughnessFactor,.56+.23*relic,interior);
  shPortalHeight=interior*detail*.0029*chipped;
 `,
 road:`
  float damp=smoothstep(.35,.76,seep*.47+big*.31+strata*.22)*(1.-smoothstep(1.,5.2,abs(p.z-.43)));
  diffuseColor.rgb*=mix(vec3(1.),vec3(.70,.77,.84)*(.70+.30*big+.17*grains)*mix(1.,.78,damp),interior);
  roughnessFactor=mix(roughnessFactor,.92-.28*damp,interior);
  shPortalHeight=interior*detail*(.009*strata+.0021*grains);
 `
};
const normal=`#include <normal_fragment_maps>
{
 vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);
 vec3 t=cross(dy,normal),s=cross(normal,dx);
 float shPortalDet=dot(dx,t);
 if(abs(shPortalDet)>1e-7)normal=normalize(abs(shPortalDet)*normal-sign(shPortalDet)*(t*dFdx(shPortalHeight)+s*dFdy(shPortalHeight)));
}
`;
export function shadeShardbreakPortalInterior(scene,passage){
 const root=scene.getObjectByName('Shardbreak Pass · East road rock portal');
 const inf=passage?.receipt;
 if(!root?.isGroup||!inf?.renderOnly||inf.depth<18.6||!Number.isFinite(inf.mouthX))
  throw Error('Signed Shardbreak road portal required');
 const rows=[],ends={value:{x:inf.mouthX,y:inf.mouthX+inf.depth}};
 for(const o of root.children){
  const kind=o.name.replace(/^Rebuilt block /,'');
  if(!o.isMesh||!modes[kind])continue;
  const old=o.material,src=o.geometry,finished=old.clone();
  finished.customProgramCacheKey=()=>old.customProgramCacheKey()+'|shardbreak-passage-damp-v1/'+kind;
  finished.onBeforeCompile=(s,r)=>{
   old.onBeforeCompile(s,r);
   s.uniforms.shPortalEnds=ends;
   s.vertexShader='varying vec3 shPortalPoint;\n'+s.vertexShader.replace('#include <begin_vertex>',
    '#include <begin_vertex>\nshPortalPoint=(modelMatrix*vec4(transformed,1.)).xyz;');
   s.fragmentShader=syntax+s.fragmentShader.replace('#include <metalnessmap_fragment>',
    'float shPortalHeight=0.;\n{'+preparation+modes[kind]+'}\n#include <metalnessmap_fragment>').replace('#include <normal_fragment_maps>',normal);
  };
  rows.push({o,src,old,finished,kind});
 }
 if(!['limestone','oak','iron'].every(k=>rows.some(r=>r.kind===k)))throw Error('Original Shardbreak finish batches changed');
 function toggle(on){for(const i of rows){
  if(i.o.geometry!==i.src)throw Error('Shading contract needs original Shardbreak geometry');
  i.o.material=on?i.finished:i.old;
 }}
 toggle(true);
 return {toggle,receipt:{originalMouth:ends.value.x,originalBack:+ends.value.y.toFixed(3),surfaceKinds:rows.map(r=>r.kind),
  roughnessAndNormals:true,originalMaterialHooks:true,definedOutsidePortal:false,changedMeshes:0,extraDrawCalls:0,collisionChanges:0}};
}
