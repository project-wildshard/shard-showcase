import * as T from 'three';
const coordinates=[[-1,0],[-.55,-.56],[.19,-.86],[.64,-.42],[1,0],[.48,.63],[-.29,.62],[-.67,.40],[0,0]];
const vertexHead=`
 attribute vec3 signedLeaf;
 varying vec3 botanical;
 varying float canopyFamily;
`;
const vertexAfter=`
 botanical=signedLeaf;
 #ifdef USE_INSTANCING
  vec3 origin=instanceMatrix[3].xyz;
  canopyFamily=fract(sin(origin.x*23.15+origin.z*38.12)*16787.31);
 #else
  canopyFamily=0.;
 #endif
`;
const definition=`
 varying vec3 botanical;
 varying float canopyFamily;
 float phyShape(vec2 p,float seed){
  float x=p.x,y=p.y;
  float span=.79*pow(max(.0,1.-pow(abs(x),1.26)),.63)*(1.+.080*sin(x*41.+seed*5.6));
  return span-abs(y+.065*sin(x*2.81+seed*3.5)*(1.-abs(x)));
 }
`;
const clip=`
 vec2 leaf=botanical.xy;
 float seed=botanical.z;
 float end=phyShape(leaf,seed);
 if(end<-.016)discard;
`;
const finish=`
 float scale=max(length(dFdx(leaf)),length(dFdy(leaf)));
 float nearDetail=1.-smoothstep(.070,.33,scale);
 float midrib=1.-smoothstep(.007,.047,abs(leaf.y+.012*sin(leaf.x*4.7)));
 float side=abs(leaf.y);
 float branching=1.-smoothstep(.016,.086,abs(fract(leaf.x*(6.6+seed*2.2)+side*(3.6+seed*1.65))-.50));
 float rim=1.-smoothstep(.028,.22,end);
 float water=.76+.13*sin(leaf.x*6.9+leaf.y*4.8+seed*8.2)+.11*canopyFamily;
 float sunSide=pow(abs(leaf.x),.87)*.54+side*.19;
 vec3 leaves=mix(vec3(.93,1.07,.96),vec3(1.18,1.14,.81),sunSide*(.61+.29*seed));
 diffuseColor.rgb*=leaves*(.76+.24*water+.36*canopyFamily);
 diffuseColor.rgb*=1.+nearDetail*(.11*midrib+.13*branching*side-.11*rim);
 roughnessFactor=mix(.72,.94,rim*.71+seed*.19);
`;
function pipe(shader,pbr){
 shader.vertexShader=vertexHead+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n'+vertexAfter);
 shader.fragmentShader=definition+shader.fragmentShader.replace('#include <clipping_planes_fragment>',
  '#include <clipping_planes_fragment>\n'+clip);
 if(pbr)shader.fragmentShader=shader.fragmentShader.replace('#include <metalnessmap_fragment>',finish+'\n#include <metalnessmap_fragment>')
  .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n'+
   'totalEmissiveRadiance+=mix(vec3(.007,.013,.006),vec3(.019,.023,.007),botanical.z*.62+.38*canopyFamily)*(1.-.24*abs(botanical.y));');
}
// Retain the signed tree sites and crown spans in their original positions; only their
// previously broad folded leaf planes gain canted cutouts and visible veins.
export function refineEastCoppiceLeaves(scene,canopy){
 const tree=canopy?.root;
 if(!tree?.isGroup||tree.name!=='East Road · rooted near-canopy copses shaping the approach'||
  canopy.receipt.rootedNearTrees<11)throw Error('Expected the signed original coppice scheme');
 const rows=[];
 for(const m of tree.children){
  if(!m.isInstancedMesh||!m.name.startsWith('East canopy drifts / '))continue;
  const old=m.geometry,oldMat=m.material,oldDepth=m.customDepthMaterial;
  const P=old.getAttribute('position');
  if(P.count%9!==0||old.index.count!==P.count/9*24)throw Error('Original signed leaf packet changed');
  const refined=old.clone(),uv=new Float32Array(P.count*3);
  for(let i=0;i<P.count;i++){
   const j=Math.floor(i/9);
   uv.set([...coordinates[i%9],.5+.5*Math.sin(j*97.431+1.786)],i*3);
  }
  refined.setAttribute('signedLeaf',new T.BufferAttribute(uv,3));
  const m2=oldMat.clone();
  m2.customProgramCacheKey=()=>oldMat.customProgramCacheKey()+'/signed-coppice-leaf-v1';
  m2.onBeforeCompile=(s,r)=>{oldMat.onBeforeCompile(s,r);pipe(s,true);};
  // Match the exact cutout in the real sun map, not shaded rectangular cards.
  const depth=oldDepth?.clone()??new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,side:T.DoubleSide});
  depth.customProgramCacheKey=()=> 'signed-coppice-leaf-shadow-v1';
  depth.onBeforeCompile=s=>pipe(s,false);
  rows.push({m,old,oldMat,oldDepth,refined,m2,depth,leaves:P.count/9});
 }
 if(rows.length!==3)throw Error('Three original coppice families are required');
 function toggle(on){for(const r of rows){
  r.m.geometry=on?r.refined:r.old;
  r.m.material=on?r.m2:r.oldMat;
  r.m.customDepthMaterial=on?r.depth:r.oldDepth;
 }}
 toggle(true);
 const estimatedLeaves=rows.reduce((s,r)=>s+r.leaves*r.m.count,0);
 return {toggle,receipt:{nativeTreeCount:canopy.receipt.rootedNearTrees,leafFamilies:3,estimatedModelledLeaves:estimatedLeaves,
  shapeChangedByMaterial:true,extraTriangles:0,addedDrawCalls:0,matchedSunDepthMask:true,rootPositionsChanged:false,collidersAdded:0}};
}
