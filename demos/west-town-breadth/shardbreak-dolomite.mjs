import * as T from 'three';
const title='Stratified rock and vegetated cap';
const ledges="Shardbreak Cistern · galleries and waterkeepers’ ledges";
const common=`
varying vec3 sbxP;
varying vec3 sbxBaseN;
uniform float sbxReveal;
float sbxHash(vec3 p){
 p=fract(p*.1031);
 p+=dot(p,p.yxz+33.33);
 return fract((p.x+p.y)*p.z);
}
float sbxSmooth(vec3 x){
 vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
 return mix(mix(mix(sbxHash(i),sbxHash(i+vec3(1,0,0)),f.x),mix(sbxHash(i+vec3(0,1,0)),sbxHash(i+vec3(1,1,0)),f.x),f.y),
 mix(mix(sbxHash(i+vec3(0,0,1)),sbxHash(i+vec3(1,0,1)),f.x),mix(sbxHash(i+vec3(0,1,1)),sbxHash(i+1.),f.x),f.y),f.z);
}
vec4 sbxFacing(vec3 p){
 float f=sbxSmooth(p*vec3(.19,.22,.16));
 float sc=sbxSmooth(p*vec3(.71,.31,.58));
 float bed=p.y*.692+p.z*.073+p.x*.17+.72*sin(p.z*.091)+.98*(f-.5);
 float lift=fract(bed);
 float layer=floor(bed);
 float band=sbxHash(vec3(layer*.67,2.1,4.2));
 float join=abs(lift-.25-.16*(sc-.52));
 float split=(1.-smoothstep(.018,.104,join))*(.31+.69*band);
 float crumb=sbxSmooth(p*vec3(4.41,2.7,3.9)+vec3(11.2,3.3,13.));
 return vec4(lift,split,crumb,band);
}
`;
const color=`
if(sbxReveal>.0){
 vec3 p=sbxP;
 vec3 n=normalize(sbxBaseN);
 float face=smoothstep(.12,.64,1.-max(n.y,0.0));
 vec4 f=sbxFacing(p);
 float wash=sbxSmooth(p*vec3(.25,.072,.18));
 float speck=sbxSmooth(p*2.28);
 float broad=sbxSmooth(p*vec3(.096,.137,.082));
 float foot=(1.-smoothstep(1.,12.,p.y))*(.34+.66*wash);
 float cold=(1.-smoothstep(.12,6.9,abs(p.z+38.1-.22*sin(p.y*.57))))*(1.-smoothstep(34.,41.,p.y));
 cold=max(cold,(1.-smoothstep(.091,6.8,abs(p.z-20.9-.24*sin(p.y*.62))))*(1.-smoothstep(37.,45.,p.y)));
 float moss=smoothstep(.30,.88,wash*.46+broad*.32+.20*max(n.y,0.)+.14*foot+.19*cold);
 float bc=.29+.51*broad+.25*f.w;
 vec3 stone=mix(vec3(.243,.238,.226),vec3(.45,.413,.345),bc);
 vec3 marl=vec3(.403,.381,.319);
 stone=mix(stone,marl,.20+.27*smoothstep(.27,.65,f.x));
 stone*=.79+.21*speck+.074*f.z;
 float shelfP=p.y+.108*p.z+.060*p.x+1.20*wash;
 float mudstone=smoothstep(10.8,15.1,shelfP)*(1.-smoothstep(20.4,23.9,shelfP));
 float dolostone=smoothstep(26.1,30.4,shelfP)*(1.-smoothstep(37.4,39.2,shelfP));
 stone=mix(stone,stone*vec3(.58,.65,.58),mudstone*(.51+.27*wash));
 stone=mix(stone,stone*vec3(.88,.99,1.17),dolostone*(.44+.43*wash));
 stone*=1.-f.y*(.15+.20*face);
 vec3 damp=mix(vec3(.133,.194,.157),vec3(.259,.295,.203),broad);
 stone=mix(stone,damp,moss*(.49+.21*foot));
 stone=mix(stone,stone*vec3(.64,.79,.76),cold*(.45+.31*wash));
 float cap=smoothstep(22.,44.,p.y)*smoothstep(.35,.82,n.y);
 diffuseColor.rgb=mix(diffuseColor.rgb,stone,smoothstep(.03,.52,p.y)*(.84-.60*cap));
 roughnessFactor=mix(roughnessFactor,.85-.25*cold,.87);
}
`;
const normal=`
if(sbxReveal>.0){
 float footprint=max(length(dFdx(sbxP)),length(dFdy(sbxP)));
 float rangeFade=1.-smoothstep(.25,1.38,footprint);
 if(rangeFade>.0){
  vec4 sbxDetail=sbxFacing(sbxP);
  float h=(sbxDetail.z*.020-sbxDetail.y*.059+.079*sbxSmooth(sbxP*1.38))*rangeFade;
  vec3 q=-vViewPosition;
  vec3 ddx=dFdx(q),ddy=dFdy(q);
  vec3 r1=cross(ddy,normal),r2=cross(normal,ddx);
  float det=dot(ddx,r1),sg=sign(det);
  vec3 v=sg*(dFdx(h)*r1+dFdy(h)*r2);
  if(abs(det)>1e-9)normal=normalize(abs(det)*normal-v);
 }
}
`;
export function buildShardbreakDolomite(scene){
 const cliff=scene.getObjectByName(title),r=scene.getObjectByName(ledges);
 if(!cliff?.isMesh||!r?.isGroup||!cliff.material?.isMeshStandardMaterial||cliff.geometry.attributes.position.count!==26264)
  throw Error('Original rock carrier, ledges and native geometry required');
 const source=cliff.material,m=source.clone(),reveal={value:1},gate=r.children.slice();
 m.customProgramCacheKey=()=>source.customProgramCacheKey()+'|shardbreak-dolomite-v1';
 m.onBeforeCompile=(s,renderer)=>{
  source.onBeforeCompile(s,renderer);s.uniforms.sbxReveal=reveal;
  s.vertexShader='varying vec3 sbxP; varying vec3 sbxBaseN;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nsbxP=(modelMatrix*vec4(position,1.)).xyz;sbxBaseN=normalize(mat3(modelMatrix)*objectNormal);');
  s.fragmentShader=common+s.fragmentShader.replace('#include <metalnessmap_fragment>',color+'\n#include <metalnessmap_fragment>').replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n'+normal);
 };
 const toggle=on=>{
  if(scene.getObjectByName(title)!==cliff||!gate.every((v,i)=>r.children[i]===v))throw Error('Rock or gallery carrier was swapped');
  reveal.value=on?1:0;
  cliff.material=on?m:source;
 };
 toggle(true);
 return {toggle,receipt:{materialOnly:true,unchangedTerrainVertices:26264,originalLedgeObjects:gate.length,watercoursesTinted:2,newDrawCalls:0,addedColliders:0,subMeterBumpDistanceGated:true}};
}
