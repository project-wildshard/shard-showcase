import * as T from 'three';
const footprint={x0:-151,x1:-99,z0:74,z1:122},samples=13;
const bounds=new T.Box3(),localBox=new T.Box3();
const prefix=`
varying vec3 pgWorld;
uniform vec2 orchardLane[${samples}];
float pgHash(vec2 p){vec3 a=fract(p.xyx*vec3(.10231,.11435,.09157));a+=dot(a,a.yzx+28.13);return fract((a.x+a.y)*a.z);}
float pgNoise(vec2 p){
 vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(pgHash(i),pgHash(i+vec2(1,0)),f.x),mix(pgHash(i+vec2(0,1)),pgHash(i+1.),f.x),f.y);
}
float pgPath(vec2 p){
 float best=150.;
 for(int k=0;k<${samples-1};k++){
  vec2 a=orchardLane[k],b=orchardLane[k+1],d=b-a;
  vec2 q=p-a-d*clamp(dot(p-a,d)/max(dot(d,d),.001),0.,1.);
  best=min(best,dot(q,q));
 }
 return sqrt(best);
}
`;
const ground=`
vec3 w=pgWorld;
vec2 p=w.xz;
vec3 face=normalize(cross(dFdx(w),dFdy(w)));
float region=smoothstep(-151.,-141.,w.x)*(1.-smoothstep(-104.,-99.,w.x))*smoothstep(74.,83.,w.z)*(1.-smoothstep(113.,122.,w.z));
region*=smoothstep(.66,.89,abs(face.y))*(1.-smoothstep(.31,.46,w.y));
if(region>.001){
 float fromPath=pgPath(p);
 float macro=pgNoise(p*vec2(.31,.24))+pgNoise(p*vec2(.48,.53)+9.8)*.25;
 float grasses=pgNoise(p*vec2(2.36,1.97));
 float scatter=pgNoise(p*vec2(6.7,5.2));
 float scale=max(length(dFdx(p)),length(dFdy(p)));
 float nearer=1.-smoothstep(.016,.073,scale);
 float fibre=pgNoise(p*32.33)*nearer;
 float bare=1.-smoothstep(1.15,3.62,fromPath+(grasses-.5)*.62+(macro-.6)*1.3);
 float sod=smoothstep(.40,.88,macro*.81+grasses*.27);
 vec3 stem=mix(vec3(.061,.095,.042),vec3(.184,.239,.106),sod);
 vec3 seed=mix(vec3(.127,.149,.070),vec3(.233,.258,.133),macro*.67+grasses*.22);
 vec3 soil=mix(vec3(.098,.064,.035),vec3(.223,.149,.073),.24+.61*macro);
 vec3 c=mix(stem,seed,smoothstep(.47,.81,grasses*.43+macro*.53)*.76);
 c=mix(c,soil,clamp(bare*.81+(.28-.17*sod)*scatter,0.,1.));
 c*=.79+.23*grasses+.24*scatter+.14*fibre;
 diffuseColor.rgb=mix(diffuseColor.rgb,c,region*.89);
 roughnessFactor=mix(roughnessFactor,clamp(.94-.17*bare+.07*scatter,.71,.97),region*.67);
}
`;

// Keep the original paving and roots. Select render slots by material and
// project the weathered orchard bed under the already signed approach.
export function fitParkOrchardLoam(scene,base,walk){
 const donor=base.getObjectByName('CLIMB_|_southern_ground_extension_y_-60_to_-128');
 if(!donor?.isMesh||typeof walk?.frame!=='function')throw Error('The original courtyard grade and verified orchard camera are required');
 const lane=Array.from({length:samples},(_,i)=>{
  const [x,,z]=walk.frame(.59*i/(samples-1)).eye;return new T.Vector2(x,z);
 });
 scene.updateMatrixWorld(true);
 bounds.min.set(footprint.x0,-.55,footprint.z0);bounds.max.set(footprint.x1,.47,footprint.z1);
 const rows=[],families=new Map();
 function add(o){
  const old=o.material;
  if(!o.isMesh||o.isInstancedMesh||!old?.isMeshStandardMaterial||old.transparent)return;
  if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();
  localBox.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld);
  if(!localBox.intersectsBox(bounds))return;
  if(!families.has(old)){
   const mat=old.clone();
   mat.customProgramCacheKey=()=>old.customProgramCacheKey()+'|park-orchard-loam-and-meadow-v1';
   mat.onBeforeCompile=(s,r)=>{
    old.onBeforeCompile(s,r);
    s.uniforms.orchardLane={value:lane};
    s.vertexShader='varying vec3 pgWorld;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\npgWorld=(modelMatrix*vec4(transformed,1.)).xyz;');
    s.fragmentShader=prefix+s.fragmentShader.replace('#include <metalnessmap_fragment>','{'+ground+'}\n#include <metalnessmap_fragment>');
   };
   families.set(old,mat);
  }
  rows.push({o,old,g:o.geometry,m:families.get(old)});
 }
 add(donor);
 for(const name of ['Park conservatory · orchard walk and planted shoulders','Park orchard · broken terrace folds and low spring meadows']){
  scene.getObjectByName(name)?.traverse(o=>{if(/^Rebuilt block (bed|grass)$/.test(o.name))add(o);});
 }
 if(!rows.some(x=>x.o===donor))throw Error('Original meadow surface could not be retained');
 function toggle(on){for(const a of rows){
  if(a.o.geometry!==a.g)throw Error('Native orchard grade changed');
  a.o.material=on?a.m:a.old;
 }}
 toggle(true);
 return {toggle,receipt:{worldScope:footprint,retainedGroundBatches:rows.length,laneProfilePoints:samples,firstSceneMeters:+(.59*walk.receipt.meters).toFixed(2),
  originalGroundAndPathGeometryUnchanged:true,extraDraws:0,extraCollision:0}};
}
