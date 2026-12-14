import * as T from 'three';
// Follow drainage, not building IDs: the same rain line crosses Main Street,
// the civic south apron and the Watercourt approach without modifying the floor.
export const civicRainlineLimits=Object.freeze({west:-94,east:-29,north:-13,south:35});
const prefix=`
varying vec3 crWorld;
uniform vec2 crWestFade;
float crHash(vec2 p) { vec3 a=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)); a+=dot(a,a.yzx+33.33); return fract((a.x+a.y)*a.z); }
float crNoise(vec2 p) {
 vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(crHash(i),crHash(i+vec2(1,0)),f.x),mix(crHash(i+vec2(0,1)),crHash(i+1.),f.x),f.y);
}
`;
const surface=`
vec3 crN=normalize(cross(dFdx(crWorld),dFdy(crWorld)));
vec2 crXZ=crWorld.xz;
float crMask=smoothstep(crWestFade.x,crWestFade.y,crWorld.x)*(1.-smoothstep(-35.,-29.,crWorld.x))
 *smoothstep(-13.,-7.,crWorld.z)*(1.-smoothstep(31.,35.,crWorld.z))
 *smoothstep(.69,.94,abs(crN.y))*(1.-smoothstep(.37,.68,crWorld.y));
float crCivic=smoothstep(-55.,-45.,crWorld.x);
float crWater=smoothstep(8.,17.,crWorld.z);
vec2 crLong=vec2(crXZ.x*.17,crXZ.y*.5);
float crCatch=crNoise(crLong)+.29*crNoise(crXZ*.77);
float crBasin=smoothstep(.52,.98,crCatch+.12*crCivic+.09*crWater);
float crWheel=exp(-pow((abs(crWorld.z-.21)-1.37)/.73,2.))*(1.-smoothstep(-60.,-47.,crWorld.x));
float crDamp=clamp(crBasin*.78+crWheel*.28,0.,1.);
vec2 crSet=vec2(crXZ.x/.6,crXZ.y/.42);
crSet.x+=mod(floor(crSet.y),2.)*.5;
float crPerStone=crHash(floor(crSet));
float crPerFoot=crNoise(crXZ*3.77);
float crScreen=max(length(dFdx(crXZ)),length(dFdy(crXZ)));
float crClose=1.-smoothstep(.013,.085,crScreen);
float crGrain=crNoise(crXZ*28.4)*crClose;
vec3 crDry=mix(vec3(.82,.875,.90),vec3(1.11,1.055,.95),crPerStone*.75+crPerFoot*.25);
vec3 crWet=mix(vec3(.455,.52,.575),vec3(.63,.67,.69),crPerFoot*.75);
vec3 crMod=mix(crDry,crWet,crDamp)*(.94+.115*crPerFoot+.08*crGrain);
diffuseColor.rgb*=mix(vec3(1.),crMod,crMask*.87);
roughnessFactor=mix(roughnessFactor,mix(.89,.40,crDamp),crMask*.76);
`;
export function fitCivicStoneRainline(scene,{includeWestGate=false}={}) {
 const limit=includeWestGate?{...civicRainlineLimits,west:-137}:civicRainlineLimits;
 const westTransition=new T.Vector2(limit.west,includeWestGate?-122.5:-79);
 const layers=[];
 scene.updateMatrixWorld(true);
 scene.traverse(o=>{
  const original=o.material;
  if(!o.isMesh||!original?.isMeshStandardMaterial||original.transparent||!o.geometry?.attributes.normal)return;
  const identity=o.name+' '+o.parent?.name;
  if(!/flagstone|footway|paving|setts|paved|apron|carriageway/i.test(identity)||/roof|fountain|pool|water surface/i.test(o.name))return;
  o.geometry.computeBoundingBox();
  const box=o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld),l=limit;
  if(box.min.x>=l.east||box.max.x<=l.west||box.min.z>=l.south||box.max.z<=l.north||box.min.y>=.55)return;
  layers.push({o,original,geometry:o.geometry,name:o.name});
 });
 if(layers.length<3)throw Error('Expected at least three fitted stone routes, found '+layers.length);
 // One shared material per original surface family, no new geometry or passes.
 const variants=new Map();
 for(const layer of layers){
  const {original}=layer;
  if(!variants.has(original)){
   const material=original.clone();
   material.customProgramCacheKey=()=>original.customProgramCacheKey()+'|civic-stone-rainline-v1';
   material.onBeforeCompile=(s,r)=>{
    original.onBeforeCompile(s,r);
    s.uniforms??={};s.uniforms.crWestFade={value:westTransition};
    s.vertexShader='varying vec3 crWorld;\n'+s.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\ncrWorld=(modelMatrix*vec4(transformed,1.)).xyz;');
    // Insert after previous surface dressing (with roughness already available).
    s.fragmentShader=prefix+s.fragmentShader.replace('#include <metalnessmap_fragment>',
      '{'+surface+'}\n#include <metalnessmap_fragment>');
   };
   variants.set(original,material);
  }
  layer.finished=variants.get(original);
 }
 const toggle=on=>{for(const layer of layers){
  if(layer.o.geometry!==layer.geometry)throw Error('Civic native ground mesh changed');
  layer.o.material=on?layer.finished:layer.original;
 }};
 toggle(true);
 return {toggle,receipt:{
  bounds:limit,wetFromDrainageNotPerMesh:true,materials:variants.size,stoneDrawBatches:layers.length,
  namedBatches:[...new Set(layers.map(r=>r.name))],addedGeometry:0,addedDrawCalls:0,addedColliders:0,relativeRoughness:true
 }};
}
