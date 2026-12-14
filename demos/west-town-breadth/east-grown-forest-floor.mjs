// Continuous procedural moor and forest floor. Palette and bump vary by
// drainage and slope, not by mesh UVs. Keep the signed road and seams intact.
const names=[
 'Clipped existing East road terrain',
 'South valley foothills and long blue ridges',
 'North valley foothills and long blue ridges',
 'Far moor behind the original Shardbreak ridge'
];
const helper=`
varying vec3 grownFloorP;
float gfh(vec2 p){vec3 q=fract(p.xyx*vec3(.1013,.0923,.1375));q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float gfn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(gfh(i),gfh(i+vec2(1,0)),f.x),mix(gfh(i+vec2(0,1)),gfh(i+vec2(1)),f.x),f.y);}
`;
const detail=`
vec3 gp=grownFloorP;
vec2 q=gp.xz;
vec3 gn=normalize(cross(dFdy(gp),dFdx(gp)));
float gs=clamp(1.-abs(gn.y),0.,1.);
float gscale=max(length(dFdx(q)),length(dFdy(q)));
float gclose=1.-smoothstep(.047,.24,gscale);
float gd=gfn(vec2(q.x*.036+q.y*.023,q.y*.054))+gfn(q*.15+4.1)*.32-.16;
float tuft=gfn(q*1.93+vec2(3.2,8.5)),lichen=gfn(q*vec2(4.3,3.7)),silt=gfn(q*.54+27.2);
float needle=gfn(q*32.1)*gclose;
float wet=smoothstep(.36,.68,gd)-.32*smoothstep(.9,8.8,gp.y);
float tendril=1.-smoothstep(.012,.15,abs(.53-tuft));
float oakLeaf=smoothstep(.48,.776,silt*.49+lichen*.51);
float road=1.-smoothstep(4.0,9.3,abs(q.y-1.5*sin(q.x*.084)-.53*cos(q.x*.25)));
road*=1.-smoothstep(85.,122.,q.x);
vec3 grassy=mix(vec3(.037,.071,.027),vec3(.174,.199,.087),smoothstep(.27,.87,gd));
vec3 earth=mix(vec3(.066,.054,.033),vec3(.153,.145,.089),silt*.61+.25*lichen);
float exposure=clamp(.05+.76*gs+.36*(1.-wet)+.18*smoothstep(.52,.77,tuft),0.,.93);
vec3 grown=mix(grassy,earth,exposure);
grown=mix(grown,vec3(.203,.169,.094),oakLeaf*.30*(.52+.44*exposure));
grown*=.78+.19*silt+.18*lichen+.14*tuft+.13*needle-.12*tendril;
vec3 track=mix(diffuseColor.rgb*vec3(.73,.71,.63),diffuseColor.rgb*vec3(1.07,1.02,.94),.29+.53*silt+.13*lichen);
float distanceE=smoothstep(45.,151.,distance(cameraPosition,gp));
 grown=mix(grown,mix(diffuseColor.rgb,vec3(.085,.132,.077),.22),distanceE*.53);
 diffuseColor.rgb=mix(grown,track,road*.95);
roughnessFactor=mix(.885,.98,lichen)*(1.-.21*wet*(1.-road));
float grain=(.31*tuft+.08*tendril+.21*silt+.08*needle);
vec3 grad=dFdx(grain)*cross(dFdy(gp),gn)+dFdy(grain)*cross(gn,dFdx(gp));
float area=max(abs(dot(dFdx(gp),cross(dFdy(gp),gn))),.000015);
vec3 b=normalize(gn-grad/area*(.024*gclose+.009));
normal=normalize(normal+(mat3(viewMatrix)*(b-gn))*(1.-.7*road));
`;
function finish(old){
 const m=old.clone();
 m.customProgramCacheKey=()=>old.customProgramCacheKey()+'|east-grown-moor-1';
 m.onBeforeCompile=(s,r)=>{
  old.onBeforeCompile(s,r);
  const a='#include <begin_vertex>',b='#include <normal_fragment_maps>';
  if(!s.vertexShader.includes(a)||!s.fragmentShader.includes(b))throw Error('Original East terrain PBR shader replaced unexpectedly');
  s.vertexShader='varying vec3 grownFloorP;\n'+s.vertexShader.replace(a,a+'\ngrownFloorP=(modelMatrix*vec4(transformed,1.)).xyz;');
  s.fragmentShader=helper+s.fragmentShader.replace(b,b+'\n{'+detail+'}');
 };
 return m;
}
export function growEastForestFloor(scene){
 const items=names.map(n=>scene.getObjectByName(n));
 if(items.some(m=>!m?.isMesh||!m.material?.isMeshStandardMaterial))throw Error('Original road and three continuous watershed terrain meshes are required');
 const finishes=new Map();
 const rows=items.map(o=>{
  if(!finishes.has(o.material))finishes.set(o.material,finish(o.material));
  return [o,o.geometry,o.material,finishes.get(o.material)];
 });
 const toggle=on=>{for(const [o,g,old,next] of rows){
  if(o.geometry!==g)throw Error('Signed East ground was modified');
  o.material=on?next:old;
 }};
 toggle(true);
 return {toggle,receipt:{terrainSurfaces:rows.length,sourceMaterials:finishes.size,geometryUnchanged:true,materialsOnly:true,
  anchoredToWorldSpace:true,roadPaletteRetained:true,addedDraws:0,addedColliders:0}};
}
