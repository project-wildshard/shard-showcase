import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

const V=(...p)=>new T.Vector3(...p),Y=V(0,1,0),L=T.MathUtils.lerp;
const boxGeom=new T.BoxGeometry(1,1,1);
const rng=(i,k)=>{const q=Math.sin(i*75.194+k*129.6+.34)*44181.1;return q-Math.floor(q);};
function M(color,roughness,metalness=0){return new T.MeshStandardMaterial({color,roughness,metalness});}
const sites=[{x:46,z:-24,name:'West furnace service court',side:-1},{x:53,z:24,name:'East furnace service court',side:1}];
const texture=`
float fscH(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.11369,.13787));q+=dot(q,q.yzx+19.19);return fract((q.x+q.y)*q.z);}
float fscN(vec2 p){vec2 i=floor(p),a=fract(p);a=a*a*(3.-2.*a);return mix(mix(fscH(i),fscH(i+vec2(1.,0.)),a.x),mix(fscH(i+vec2(0.,1.)),fscH(i+1.),a.x),a.y);}
`;
function shade(m,key,d){
 m.customProgramCacheKey=()=> 'wildshard-east-service-courts-v1/'+key;
 m.onBeforeCompile=s=>{
  const here='#include <normal_fragment_begin>';
  s.fragmentShader=texture+s.fragmentShader.replace(here,`{
   vec3 v=-vViewPosition;
   vec3 w=cameraPosition+vec3(dot(viewMatrix[0].xyz,v),dot(viewMatrix[1].xyz,v),dot(viewMatrix[2].xyz,v));
   vec2 p=${d};float f=max(length(dFdx(p)),length(dFdy(p)));
   float grain=fscN(p*vec2(10.,21.))*(1.-smoothstep(.024,.155,f)),h=fscN(p*vec2(.94,1.72)),r=fscN(p*vec2(3.5,.97));
   diffuseColor.rgb*=.75+.24*h+.096*grain+.18*r;
  }\n`+here);
 };
 return m;
}
export function buildEastFurnaceServiceCourts(scene){
 const region=scene.getObjectByName('W0a East outdoor art continuation east of x=3');
 const floor=region?.getObjectByName('Clipped existing East road terrain');
 if(!floor?.isMesh)throw Error('East road outside scenery not built');
 scene.updateMatrixWorld(true);
 const actual=[];
 region.traverse(o=>{
  if(o.isMesh||!o.children.some(q=>q.name==='Coked_firebox'))return;
  const bounds=new T.Box3().setFromObject(o,true);actual.push({o,bounds,world:o.getWorldPosition(V(0,0,0))});
 });
 if(actual.length!==2)throw Error('Expected two original furnace donors '+actual.length);
 const matches=sites.map(s=>{
  const o=actual.find(a=>Math.hypot(a.world.x-s.x,a.world.z-s.z)<.22);
  if(!o||o.bounds.max.y-o.bounds.min.y<3.48||Math.sign(o.world.z)!==s.side)throw Error('Unexpected original furnace envelope');
  return [s,o];
 });
 const mats=[shade(M('#796c53',.95),'slabs','w.xz'),shade(M('#675642',.91),'posts','vec2(w.z,w.y)'),shade(M('#8a744e',.93),'rack','vec2(w.x,w.y)'),shade(M('#62716b',.82,.24),'roof','w.xz'),shade(M('#556660',.82,.29),'roof-dark','w.xz'),M('#655b46',.83,.25)];
 const out=new T.Group();out.name='Linked service courts at both existing East furnaces';
 const ray=new T.Raycaster(V(0,10,0),V(0,-1,0),0,16);
 let footProbes=0,paving=0,roofPanels=0,unit=0;
 const untouchedGeometry=floor.geometry;
 const terrain=(x,z)=>{
  ray.ray.origin.set(x,10,z);
  const hit=ray.intersectObject(floor,false)[0];
  if(!hit)throw Error('Service court not seated on original terrain');
  footProbes++;return hit.point.y;
 };
 for(const [k,[s,old]] of matches.entries()){
  const {x,z,side}=s,D=3.30,W=4.05,crest=old.bounds.max.y+1.53;
  const groups=[],parts=new T.Group();parts.name=s.name;
  const add=(i,geo)=>{groups[i]??=[];groups[i].push(geo);};
  const box=(i,a,b)=>add(i,boxGeom.clone().scale(...b).translate(...a));
  const bar=(i,a,b,w,d)=>{
   const A=V(...a),B=V(...b),delta=B.clone().sub(A),center=A.clone().lerp(B,.5),q=new T.Quaternion().setFromUnitVectors(Y,delta.clone().normalize());
   add(i,boxGeom.clone().applyMatrix4(new T.Matrix4().compose(center,q,V(w,delta.length(),d))));unit++;
  };
  const doorSide=z-side*D,closedSide=z+side*D;
  const inside=sx=>!old.bounds.containsPoint(V(sx,old.bounds.min.y+.22,z));
  for(let row=0;row<10;row++)for(let col=0;col<9;col++){
   const tx=x-W+.52+col*(2*W-.29)/9+(row%2)*.126,tz=z-D+.39+row*.67;
   if(old.bounds.min.x-.16<tx&&tx<old.bounds.max.x+.16&&old.bounds.min.z-.16<tz&&tz<old.bounds.max.z+.16)continue;
   const h=terrain(tx,tz);
   box(0,[tx,h+.011,tz],[.744,.22,.528]);paving++;
  }
  for(const dx of [-W+.22,W-.23])for(const dz of [-D+.33,D-.33]){
   const X=x+dx,Z=z+dz,h=terrain(X,Z),peak=crest-(.53+Math.abs(dz)*.18);
   if(!inside(X))throw Error('A post would interfere with the original furnace');
   box(0,[X,h+.20,Z],[.69,.45,.70]);box(1,[X,(peak+h+.40)/2,Z],[.25,peak-h-.40,.26]);
   bar(1,[X,peak-.76,Z],[X+.86*Math.sign(-dx),peak-.08,Z+.42*Math.sign(-dz)],.142,.182);
  }
  for(const dz of [-D+.26,D-.26])bar(1,[x-W-.13,crest-1.08,z+dz],[x+W+.13,crest-1.08,z+dz],.26,.23);
  for(let j=0;j<21;j++)for(const q of [-1,1]){
   const X=x-W-.13+(j+.5)*((2*W+.26)/21),Z=z+q*1.779;
   const o=boxGeom.clone().scale((2*W+.26)/21+.022,.071,3.68).rotateX(q*.220).translate(X,crest-.438,Z);
   add(j%6===0?4:3,o);roofPanels++;
   const seam=boxGeom.clone().scale(.031,.044,3.68).rotateX(q*.220).translate(X+.172,crest-.399,Z);add(4,seam);
  }
  bar(5,[x-W-.25,crest+.025,z],[x+W+.25,crest+.025,z],.167,.139);
  // Slatted sides shelter maintenance goods, but the visible donor and
  // its firebox remain open to the perpendicular view from the road.
  for(let j=0;j<19;j++){
   const X=x-W+.28+j*.418;
   const h=terrain(X,closedSide-.28*side),peak=crest-1.28;
   if(peak-h<2)continue;
   box(j%6===0?2:1,[X,(peak+h+.29)/2,closedSide-.27*side],[.29,peak-h-.29,.084]);
  }
  for(const t of [.7,1.45,2.05]){
   const kx=x+2.97;
   const h=terrain(kx,z+side*.87);
   bar(2,[kx,h+t,z+side*.78],[kx,h+t,z+side*2.21],.081,.133);
   for(let j=0;j<4;j++)box(2,[(kx+.12),h+t+.11,z+side*(.93+j*.34)],[.51,.14+.057*rng(j,k),.26]);
  }
  for(const dx of [-3.86,3.86])box(5,[x+dx,crest-.93,doorSide+.33*side],[.25,.33,.25]);
  groups.forEach((items,i)=>{const g=mergeGeometries(items,false);if(!g)throw Error('Service court batch not built');for(const o of items)o.dispose();g.computeBoundingSphere();const node=new T.Mesh(g,mats[i]);node.receiveShadow=true;node.castShadow=i!==0;parts.add(node);});
  parts.updateMatrixWorld(true);
  const b=new T.Box3().setFromObject(parts,true);
  if(b.min.z<=6.25&&b.max.z>=-6.25||crest<old.bounds.max.y+1.15)throw Error('Service court intrudes on original lane or furnace');
  out.add(parts);
 }
 scene.add(out);
 return {root:out,toggle:on=>{if(floor.geometry!==untouchedGeometry)throw Error('Original East terrain changed');out.visible=!!on;},receipt:{
  sceneryOnly:true,originalFurnaces:actual.length,protectedEastRoad:true,clearRouteWidth:12.5,scenicCourts:2,footProbes,pavingPieces:paving,roofPanels,supportMembers:unit,drawBatches:out.children.reduce((a,b)=>a+b.children.length,0)
 }};
}
