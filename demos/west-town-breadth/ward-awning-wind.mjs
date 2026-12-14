import * as T from 'three';
const marketName='Main Street and Cross Lane tensioned market sails';
const civicName='Civic square guild courts · three colored reinforced fabric roofs';

function attachWind(shader,seconds,scale){
 const key='#include <begin_vertex>';
 if(!shader.vertexShader.includes(key))throw Error('Wind sheet needs its original physical vertex shader');
 shader.uniforms.wardGustSeconds=seconds;
 shader.uniforms.wardClothSpan={value:scale};
 shader.vertexShader=`attribute vec3 wardWindUV;
 uniform float wardGustSeconds,wardClothSpan;
 varying float wardClothShade;
 `+shader.vertexShader.replace(key,key+`
 vec3 wv=wardWindUV;
 float duration=wardGustSeconds;
 float frame=sin(position.x*.132+position.z*.081-duration*.55);
 float curve=sin((wv.x+wv.y)*6.2+position.z*.04+duration*.89);
 float traveling=sin(wv.x*13.64+wv.y*5.10+frame*.81-duration*1.94);
 float second=sin(wv.x*24.3-wv.y*11.7+position.z*.064+duration*2.72);
 float lull=.58+.42*sin(.467*duration-position.x*.031);
 float push=(.16*curve+.57*traveling*lull+.21*second+.088*frame) * wardClothSpan * wv.z;
 transformed.y+=push;
 transformed.x+=.20*push;
 wardClothShade=push * (.35+.65*lull);
 `);
 if(shader.fragmentShader.includes('#include <color_fragment>')){
  const c='#include <color_fragment>';
  shader.fragmentShader='varying float wardClothShade;\n'+shader.fragmentShader.replace(c,c+'\n diffuseColor.rgb*=clamp(1.+wardClothShade*.96,.82,1.17);');
 }
}
export function animateWardAwnings(scene){
 const civic=scene.getObjectByName(civicName),market=scene.getObjectByName(marketName);
 if(!market?.isGroup&&!civic?.isGroup)throw Error('Need existing pinned Civic or Main Street fabric');
 const seconds={value:0},solids=[];
 function add(o,wide,dense,count,max){
  const g=o.geometry,a=g.attributes.position,row=dense+1,n=(wide+1)*row;
  if(a.count!==n*count)throw Error('Original awning seam does not match the pinned topology');
  const stage=g.clone(),points=[];
  for(let i=0;i<a.count;i++){
   const j=i%n,x=Math.floor(j/row)/wide,y=(j%row)/dense;
   const w=(Math.sin(x*Math.PI)*Math.sin(y*Math.PI))**1.21;
   points.push(x,y,Math.abs(w)<1e-9?0:w);
  }
  stage.setAttribute('wardWindUV',new T.Float32BufferAttribute(points,3));
  stage.computeBoundingSphere();stage.boundingSphere.radius+=max;
  const original=o.material,copy=original.clone(),oldDepth=o.customDepthMaterial;
  copy.customProgramCacheKey=()=>original.customProgramCacheKey()+'|ward-moving-linen-v1';
  copy.onBeforeCompile=(s,r)=>{original.onBeforeCompile(s,r);attachWind(s,seconds,max);};
  const depth=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,side:T.DoubleSide});
  depth.customProgramCacheKey=()=> 'ward-moving-linen-depth-v1';
  depth.onBeforeCompile=s=>attachWind(s,seconds,max);
  solids.push({mesh:o,geometry:g,stage,original,copy,oldDepth,depth,count,max});
 }
 if(civic){
  const mesh=civic.children.find(o=>o.isMesh&&o.material?.customProgramCacheKey() === 'wildshard-civic-courts-sailcloth-v1');
  if(!mesh)throw Error('Original Civic canvas sheet missing');
  add(mesh,52,34,3,.084);
 }
 if(market){
  const cloth=market.children.filter(o=>o.isMesh&&o.geometry.attributes.position.count===777&&o.material?.vertexColors&&o.material?.side===T.DoubleSide);
  if(cloth.length<2)throw Error('Original pinned market sails missing');
  for(const o of cloth)add(o,36,20,1,.184);
 }
 const toggle=on=>{
  for(const o of solids){
   if(o.mesh.geometry!==o.geometry&&o.mesh.geometry!==o.stage)throw Error('Original canopy surface changed');
   o.mesh.geometry=on?o.stage:o.geometry;o.mesh.material=on?o.copy:o.original;
   o.mesh.customDepthMaterial=on?o.depth:o.oldDepth;
  }
 };
 const time=t=>{if(!Number.isFinite(t))throw Error('Wind replay requires a finite timestamp');seconds.value=((t%3600)+3600)%3600;};
 toggle(true);
 return {toggle,time,receipt:{pinPreservingSheets:solids.reduce((a,b)=>a+b.count,0),originalPinnedBoundaryRemainsStill:true,
  customMovingDepthShadows:true,unchangedOriginalMeshPositions:true,heightsMeters:solids.map(o=>o.max),addedDraws:0,addedColliders:0}};
}
