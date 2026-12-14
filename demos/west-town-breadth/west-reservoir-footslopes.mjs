import * as T from 'three';
const V=(...p)=>new T.Vector3(...p),C=x=>new T.Color(x);
const S=T.MathUtils.smoothstep,L=T.MathUtils.lerp;
const x0=-252.8,x1=-247.008,z0=-194,z1=-46;
const f=(i,j)=>{const g=Math.sin(i*98.11+j*132.391+41.12)*49283.071;return g-Math.floor(g);};
export function buildWestReservoirFootslopes(scene,base){
 const native=base.getObjectByName('WIP_precinct_ground');
 const ridge=scene.getObjectByName('Beyond the West Gate: two folded watershed ridges');
 const first=ridge?.children.find(x=>x.name==='Far fold terrain');
 if(!native?.isMesh||!first?.isMesh)throw Error('Both native precinct and West ridge are required for the footslopes');
 base.updateMatrixWorld(true);scene.updateMatrixWorld(true);
 const nativeMin=new T.Box3().setFromObject(native,true).min.x;
 if(Math.abs(nativeMin+247)>.004||x1>=nativeMin)throw Error('West footslopes do not cross the native edge');
 const ray=new T.Raycaster(V(0,60,0),V(0,-1,0),0,80);
 const edge=(x,z)=>{ray.ray.origin.set(x,60,z);return ray.intersectObject(first,false)[0]?.point.y??null;};
 const P=[],K=[],I=[];
 const zSub=148,xSub=27,stride=xSub+1;
 const baseC=C('#788751'),topC=C('#64795a'),soil=C('#8c8460'),lichen=C('#586e4a');
 let endSamples=0,maxOuter=0,oldAtJoinMax=0;
 for(let j=0;j<=zSub;j++){
  const z=L(z0,z1,j/zSub);
  const oldAtJoin=edge(x0,z);
  if(oldAtJoin===null)throw Error('Existing ridge side is absent at '+z);
  oldAtJoinMax=Math.max(oldAtJoin,oldAtJoinMax);
  for(let i=0;i<=xSub;i++){
   const w=1-i/xSub,x=L(x0,x1,i/xSub),fade=S(z,z0,z0+11)*(1-S(z,z1-11,z1));
   // The blend starts just below the existing grade, rises into its
   // toe, and joins below the original ground datum. Geometry remains
   // fully beyond the playable bounds.
   const irregular=(.194+.16*Math.sin(z*.53)+.12*Math.sin(z*1.36+w*11.)+.09*Math.sin(z*.17-w*11.2))*Math.sin(Math.PI*w);
   const baseGrade=L(-.049,oldAtJoin-.064,w**1.34);
   const end=-.70*(1-fade)*(1-w);
   const y=baseGrade+irregular*fade+end;
   if(i===xSub){if(y>=0)throw Error('New toe sits above the native edge');endSamples++;}
   P.push(x,y,z);const leaf=f(i+7,j+15),row=.5+.5*Math.cos(z*.132+w*7.7);
   const clr=baseC.clone().lerp(topC,w).lerp(soil,(irregular>0?.34:.12)*row).lerp(lichen,.15+leaf*.14);
   K.push(...clr.multiplyScalar(.92+.145*leaf).toArray());
   maxOuter=Math.max(maxOuter,y);
   if(i&&j){const a=i+j*stride;I.push(a-stride-1,a-1,a-stride,a-stride,a-1,a);}
  }
 }
 const b=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('color',new T.Float32BufferAttribute(K,3)).setIndex(I);
 b.computeVertexNormals();b.computeBoundingBox();
 const m=new T.MeshStandardMaterial({vertexColors:true,roughness:1});
 m.customProgramCacheKey=()=> 'wildshard-west-footslope-r1';
 m.onBeforeCompile=s=>{
  s.vertexShader='varying vec2 jfwWorld;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\njfwWorld=position.xz;');
  s.fragmentShader=`varying vec2 jfwWorld;
float jwHash(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.11369,.13787));q+=dot(q,q.yxz+19.19);return fract((q.x+q.y)*q.z);}
float jwNoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(jwHash(i),jwHash(i+vec2(1,0)),f.x),mix(jwHash(i+vec2(0,1)),jwHash(i+1.),f.x),f.y);}
`+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
{
vec2 p=jfwWorld;float f=max(length(dFdx(p)),length(dFdy(p)));
float beds=jwNoise(p*vec2(1.51,.51)),sc=jwNoise(p*7.6)*(1.-smoothstep(.09,.55,f));
diffuseColor.rgb *= .83+.215*beds+.16*sc+.11*jwNoise(p*.111);
}`);
 };
 const fold=new T.Mesh(b,m);fold.name='continuous dressed toe of the reservoir valley';fold.receiveShadow=true;scene.add(fold);
 return {root:fold,toggle:on=>{fold.visible=!!on;},receipt:{
  sceneryOnly:true,untouchedNativeGround:true,nativeWestBoundary:nativeMin,sourceTerrainSamples:zSub+1,
  undisplacedNativeEdgeSamples:endSamples,fullLength:z1-z0,triangles:I.length/3,footprint:[x0,z0,x1,z1],peak:+maxOuter.toFixed(2),ridgeJoinPeak:+oldAtJoinMax.toFixed(2)
 }};
}
