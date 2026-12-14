import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

const N=`
float jdH(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.11369,.13787));q+=dot(q,q.yzx+19.19);return fract((q.x+q.y)*q.z);}
float jdN(vec2 p){vec2 i=floor(p),a=fract(p);a=a*a*(3.-2.*a);return mix(mix(jdH(i),jdH(i+vec2(1.,0.)),a.x),mix(jdH(i+vec2(0.,1.)),jdH(i+1.),a.x),a.y);}
`;
const decking=`
 vec3 e=-vViewPosition;
 vec3 w=cameraPosition+vec3(dot(viewMatrix[0].xyz,e),dot(viewMatrix[1].xyz,e),dot(viewMatrix[2].xyz,e));
 vec2 xy=w.xz-vec2(-164.,-103.);
 float diff=max(length(dFdx(xy)),length(dFdy(xy)));
 float lane=xy.y/.395+.01*sin(xy.x*11.);
 vec2 tile=vec2(xy.x/2.13+.41*mod(floor(lane),2.),lane);
 vec2 fp=fract(tile),edge=min(fp,1.-fp);
 float seam=1.-smoothstep(.018,.054+diff*.36,min(edge.x*2.13,edge.y*.395));
 float grain=jdN(vec2(xy.x*.87,xy.y*87.1)),wash=jdN(vec2(xy.x*1.28,xy.y*12.));
 float random=jdH(floor(tile));float fine=1.-smoothstep(.018,.112,diff);
 vec3 dark=vec3(.188,.146,.097),weathered=vec3(.373,.296,.196);
 vec3 timber=mix(dark,weathered,.17+.42*random+.31*wash)*(.81+.12*grain*fine+.19*wash);
 timber=mix(timber,vec3(.079,.074,.053),seam*.62);
 float plate=(1.-smoothstep(.16,.25,abs(abs(xy.y)-4.59)))+.34*(1.-smoothstep(.12,.27,abs(abs(xy.x)-3.66)));
 float abrasion=smoothstep(.43,.72,jdN(xy*vec2(3.6,1.1)));
 vec3 leather=mix(vec3(.181,.199,.158),vec3(.324,.327,.260),abrasion);
 float onTop=step(17.987,w.y);
 diffuseColor.rgb=mix(diffuseColor.rgb,mix(timber,leather,min(1.,plate)*.89),onTop);
 roughnessFactor=mix(roughnessFactor,.94-.19*abrasion,onTop);
`;
const V=(...p)=>new T.Vector3(...p);
function batchStaticParts(root){
 const groups=new Map();
 for(const o of [...root.children]){
  if(!o.isMesh||o.isInstancedMesh)continue;
  const key=o.material.uuid; o.updateMatrix();
  if(!groups.has(key))groups.set(key,{material:o.material,geometry:[]});
  groups.get(key).geometry.push(o.geometry.clone().applyMatrix4(o.matrix));root.remove(o);
 }
 for(const {material,geometry} of groups.values()){
  const joined=mergeGeometries(geometry,false);
  if(!joined)throw Error('Cannot batch static Junction parts');
  for(const g of geometry)g.dispose();
  joined.computeBoundingSphere();
  const m=new T.Mesh(joined,material);m.receiveShadow=true;root.add(m);
 }
 return root.children.length;
}
export function buildJunctionDeckBearings(scene,base){
 base.updateMatrixWorld(true);
 const deck=base.getObjectByName('MOVERS_|_Station6_top_deck');
 if(!deck?.isMesh)throw Error('Native station-six deck absent');
 const g=deck.geometry,m=deck.material,d=g.index?.count??0;
 const B=new T.Box3().setFromObject(deck,true);
 if(Math.abs(B.max.y-18)>.001||Math.abs(B.min.x+168)>.002||Math.abs(B.max.x+160)>.002||d===0)throw Error('Station deck geometry or envelope changed');
 const w=m.clone();w.name=m.name+' · Raised maintenance deck';
 w.customProgramCacheKey=()=>m.customProgramCacheKey()+'/junction-top-deck-oak-r2';
 w.onBeforeCompile=(s,r)=>{
  m.onBeforeCompile(s,r);const c='#include <normal_fragment_begin>';
  if(!s.fragmentShader.includes(c))throw Error('Missing oak at the deck PBR stage');
  s.fragmentShader=N+s.fragmentShader.replace(c,'{'+decking+'}\n'+c);
 };
 const root=new T.Group();root.name='Junction deck bearings and visible truss seats beneath the original play surface';
 const wood=new T.MeshStandardMaterial({color:'#66523a',roughness:.87});
 const iron=new T.MeshStandardMaterial({color:'#4c5a4c',roughness:.84,metalness:.32});
 const bronze=new T.MeshStandardMaterial({color:'#8d7049',roughness:.66,metalness:.36});
 const lamp=new T.MeshStandardMaterial({color:'#b78d4d',emissive:'#bc7829',emissiveIntensity:.29,roughness:.5});
 const block=new T.BoxGeometry(1,1,1),pins=new T.CylinderGeometry(.041,.042,.026,8);
 const bolts=new T.InstancedMesh(pins,bronze,76),O=new T.Object3D(),Y=V(0,1,0);
 let beams=0,bracket=0,pinsN=0,lamps=0;
 function bar(a,b,wide,depth,mat){
  const o=new T.Mesh(block,mat),p=b.clone().sub(a);
  o.position.copy(a).lerp(b,.5);o.scale.set(wide,p.length(),depth);o.quaternion.setFromUnitVectors(Y,p.normalize());o.receiveShadow=true;root.add(o);beams++;
 }
 function box(x,y,z,a,b,c,mat){bar(V(x,y-b/2,z),V(x,y+b/2,z),a,c,mat);}
 for(const x of [-167.5,-160.5])for(const z of [-107.6,-98.4]){
  const sx=x===-167.5?1:-1,sz=z===-107.6?1:-1;
  box(x,17.25,z,1.06,.30,1.06,iron);
  box(x+.09*sx,17.05,z+.09*sz,.79,.20,.81,bronze);bracket++;
  bar(V(x,16.10,z),V(x+1.31*sx,17.14,z),.16,.26,iron);
  bar(V(x,16.10,z),V(x,17.14,z+1.26*sz),.21,.24,iron);
  O.quaternion.setFromUnitVectors(Y,V(0,0,-sz));
  for(let k=0;k<3;k++)for(let j=0;j<4;j++){
   O.position.set(x-.36+j*.24,17.13+k*.11,z-.545*sz);O.updateMatrix();bolts.setMatrixAt(pinsN++,O.matrix);
  }
  const lx=x+.47*sx,lz=z+.55*sz;
  rodLantern(lx,lz);
 }
 for(const z of [-107.45,-98.55]){
  bar(V(-167.56,17.13,z),V(-160.44,17.13,z),.205,.30,wood);
  for(let k=1;k<8;k++){
   const x=-168+k;O.quaternion.setFromUnitVectors(Y,V(0,0,z< -103?-1:1));
   for(const dy of [-.073,.073]){
    O.position.set(x,17.15+dy,z+(z< -103?-.17:.17));O.updateMatrix();bolts.setMatrixAt(pinsN++,O.matrix);
   }
  }
 }
 for(let i=0;i<8;i++){
  const x=-167.51+i;
  bar(V(x,17.30,-107.28),V(x,17.30,-98.72),.21,.25,wood);
 }
 function rodLantern(x,z){
  bar(V(x,17.34,z),V(x,16.91,z),.033,.032,iron);
  box(x,16.83,z,.213,.24,.213,lamp);
  box(x,16.679,z,.25,.059,.25,iron);lamps++;
 }
 if(pinsN!==76)throw Error('Wrong deck brace pin count');bolts.computeBoundingSphere();root.add(bolts);
 const drawBatches=batchStaticParts(root);
 scene.add(root);
 function toggle(on){if(deck.geometry!==g||deck.geometry.index.count!==d)throw Error('Original playable deck changed');root.visible=!!on;deck.material=on?w:m;}
 toggle(true);
 return {root,toggle,receipt:{sceneryOnly:true,deckMeshUnchanged:true,height:+B.max.y.toFixed(2),deckWidth:+(B.max.x-B.min.x).toFixed(2),deckDepth:+(B.max.z-B.min.z).toFixed(2),bearingSaddles:bracket,pins:pinsN,oilLanterns:lamps,structuralMembers:beams,drawBatches}};
}
