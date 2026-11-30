import * as T from 'three';
import {mergeGeometries,mergeVertices} from 'three/addons/utils/BufferGeometryUtils.js';

export const seed=n=>{const x=Math.sin(n*127.1+17.3)*43758.5453;return x-Math.floor(x)};
export const mat=(color,roughness=.8,metalness=0)=>new T.MeshStandardMaterial({color,roughness,metalness});
function mesh(group,geometry,material,x=0,y=0,z=0){
 const m=new T.Mesh(geometry,material);m.position.set(x,y,z);group.add(m);return m;
}
export const box=(g,mat,x,y,z,w,h,d)=>mesh(g,new T.BoxGeometry(w,h,d),mat,x,y,z);
export function rod(g,mat,a,b,r,rb=r,n=8){
 const v=new T.Vector3(...b).sub(new T.Vector3(...a));
 const m=mesh(g,new T.CylinderGeometry(rb,r,v.length(),n),mat,...a);
 m.position.addScaledVector(v,.5);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());return m;
}
function extrude(g,mat,points,depth,bevel=.025){
 const s=new T.Shape(points.map(p=>new T.Vector2(...p)));
 return mesh(g,new T.ExtrudeGeometry(s,{depth,bevelEnabled:bevel>0,bevelSize:bevel,bevelThickness:bevel,bevelSegments:2,steps:1,curveSegments:8}),mat);
}
export function batch(g){
 const l=new Map();g.updateMatrixWorld(true);g.traverse(o=>{
  if(!o.isMesh)return;
  const a=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();
  a.applyMatrix4(o.matrixWorld);if(!l.has(o.material))l.set(o.material,[]);l.get(o.material).push(a);
 });
 const out=new T.Group();out.name=g.name;for(const [m,a] of l){
  const o=mesh(out,mergeVertices(mergeGeometries(a),1e-5),m);o.castShadow=o.receiveShadow=true;a.forEach(g=>g.dispose());
 }return out;
}
const teal=mat('#465a54',.66,.52), cast=mat('#232b2b',.72,.56), brass=mat('#b18045',.53,.52);
const copper=mat('#8a532f',.48,.59), copperLight=mat('#ad7745',.48,.56), patina=mat('#456c5e',.64,.35);
const black=mat('#252e2b',.84,.44), bright=mat('#e3b463',.61,.40);
export function anchor(){
 const g=new T.Group();g.name='WSC-MODULE-043 twin bridge tension shoe';
 for(const x of [-1.03,1.03]){
  box(g,cast,x,.065,-.05,.43,.13,.84);
  const cheek=[[-.14,0],[.14,0],[.14,.77],[.081,1.20],[-.077,1.20],[-.14,1.02]];
  for(const z of [-.15,.16]){
   const o=extrude(g,teal,cheek,.071,.022);o.position.set(x,.09,z);
  }
  box(g,cast,x,.59,.02,.21,.99,.35);
  rod(g,brass,[x,1.22,-.245],[x,1.22,.255],.075,.075,16);
  const ring=mesh(g,new T.TorusGeometry(.087,.022,8,21),brass,x,1.22,.274);
  const roller=mesh(g,new T.TorusGeometry(.073,.026,8,20),cast,x,1.22,.300);
  roller.rotation.y=Math.PI/4;
  for(const z of [-.34,.26])for(const u of [-.123,.123])
   rod(g,brass,[x+u,.132,z],[x+u,.162,z],.029,.025,6);
  for(const y of [.93,1.007,.084])box(g,bright,x,y,.22,.113,.027,.006);
 }
 const grip=extrude(g,teal,[[-.80,-.028],[.80,-.028],[.80,-.085],[-.80,-.085]],.40,.009);grip.position.z=-.20;
 for(let i=0;i<22;i++)box(g,brass,(i-10.5)*.069,-.021,0,.016,.012,.33);
 return batch(g);
}
export function vent(){
 const g=new T.Group();g.name='WSC-PROP-089 riveted copper ridge vent';
 box(g,cast,0,.064,0,1.43,.128,.80);
 box(g,teal,0,.189,0,1.29,.26,.666);
 box(g,black,0,.413,0,1.19,.25,.57);
 for(const side of [-1,1]){
  for(let i=0;i<6;i++){
   const o=box(g,i%3===0?patina:copper,0,.270+i*.050,side*.313,1.18,.033,.103);o.rotation.x=side*.32;
  }
  for(const x of [-.576,.576])box(g,copperLight,x,.397,side*.354,.078,.37,.081);
 }
 // Sheet-metal hood with swept cross-section and raised longitudinal lock seams.
 const shape=[[-.452,.527],[-.443,.67],[-.306,.797],[-.14,.888],[.14,.888],[.306,.797],[.443,.67],[.452,.527],
  [.400,.542],[.396,.65],[.275,.753],[.129,.837],[-.129,.837],[-.275,.753],[-.396,.65],[-.400,.542]];
 const cap=extrude(g,copper,shape,1.50,.015);cap.rotation.y=Math.PI/2;cap.position.x=-.75;
 for(const x of [-.67,-.20,.20,.67]){
  for(let j=0;j<7;j++){
   const [a,ya]=shape[j],[b,yb]=shape[j+1];rod(g,j%3===0?patina:copperLight,[x,ya+.011,-a],[x,yb+.011,-b],.014,.014,7);
  }
 }
 for(const z of [-.372,.372])for(const x of [-.61,-.30,0,.3,.61])rod(g,brass,[x,.128,z],[x,.155,z],.026,.023,6);
 return batch(g);
}
