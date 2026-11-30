import * as T from 'three';
import {mergeGeometries,mergeVertices} from 'three/addons/utils/BufferGeometryUtils.js';
export const seed=n=>{const x=Math.sin(n*127.1+17.3)*43758.5453;return x-Math.floor(x)};
export const mat=(color,roughness=.8,metalness=0)=>new T.MeshStandardMaterial({color,roughness,metalness});
export const mesh=(g,geo,m,x=0,y=0,z=0)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);g.add(o);return o};
export const box=(g,m,x,y,z,w,h,d)=>mesh(g,new T.BoxGeometry(w,h,d),m,x,y,z);
export function rod(g,m,a,b,r,rb=r,n=8){
 const v=new T.Vector3(...b).sub(new T.Vector3(...a));
 const o=mesh(g,new T.CylinderGeometry(rb,r,v.length(),n),m,...a);
 o.position.addScaledVector(v,.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());return o;
}
export function extrude(g,m,p,depth,b=.029){
 return mesh(g,new T.ExtrudeGeometry(new T.Shape(p.map(a=>new T.Vector2(...a))),{depth,bevelEnabled:!!b,bevelSize:b,bevelThickness:b,bevelSegments:2,curveSegments:8}),m);
}
export function batch(g){
 g.updateMatrixWorld(true);const bins=new Map();
 g.traverse(o=>{if(o.isMesh){const a=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();a.applyMatrix4(o.matrixWorld);if(!bins.has(o.material))bins.set(o.material,[]);bins.get(o.material).push(a)}});
 const out=new T.Group();out.name=g.name;
 for(const [m,list] of bins){const o=mesh(out,mergeVertices(mergeGeometries(list),1e-5),m);o.castShadow=o.receiveShadow=true;list.forEach(a=>a.dispose())}
 return out;
}

const stone=mat('#767466',.94),wood=mat('#936748',.82),dark=mat('#484f47',.73,.42),bronze=mat('#947845',.58,.59);
const slate=['#4d605e','#576a64','#495857','#657873','#5d7065'].map(c=>mat(c,.84,.13));
const brass=mat('#b48f58',.56,.52), rope=mat('#9c895e',.93);
export function canopy(){
 const g=new T.Group();g.name='WSC-MODULE-056 Bracken slate shade';
 for(const x of [-1.18,1.18]){
  box(g,stone,x,.103,0,.46,.206,.42);
  box(g,wood,x,1.36,0,.174,2.49,.184);
  box(g,dark,x,2.597,.008,.25,.142,.28);
  for(const y of [.22,1.97])box(g,dark,x,y,0,.192,.145,.202);
  for(const s of [-1,1]){
   rod(g,wood,[x,.0+1.8,.0],[x+.41*s,2.57,.0],.069,.05,8);
   rod(g,bronze,[x,1.967,-.107],[x,1.967,-.145],.033,.026,8);
  }
 }
 box(g,wood,0,2.54,0,2.715,.187,.195);
 for(const z of [-.55,-.26,.05,.36,.68]){
  const h=2.48+(.68-z)*.24;
  box(g,wood,0,h,z,3.21,.122,.105);
  for(let i=0;i<10;i++){
   const x=(i-4.5)*.315+(Math.round(z*30)%2)*.045;
   const a=box(g,slate[(i+Math.round(z*44)+100)%5],x,h+.091,z,.319,.047,.395);
   a.rotation.x=.235+(seed(i*35+Math.round(z))*2-1)*.023;
  }
 }
 for(const x of [-1.32,1.32])rod(g,dark,[x,2.87,-.8],[x,2.44,.907],.057,.055,9);
 for(let j=0;j<5;j++)rod(g,rope,[-.37+j*.133,2.48,.72],[-.37+j*.133,2.55,.79],.018,.018,7);
 return batch(g);
}
const light=mat('#d1b87d',.74,.39),green=mat('#667e6c',.79,.24);
export function medallion(){
 const g=new T.Group();g.name='WSC-PROP-105 Bracken compass plaque';
 rod(g,stone,[0,0,0],[0,.087,0],.409,.388,48);
 rod(g,dark,[0,.077,0],[0,.126,0],.368,.349,48);
 const ring=mesh(g,new T.TorusGeometry(.318,.021,8,48),bronze,0,.135,0);ring.rotation.x=Math.PI/2;
 rod(g,green,[0,.119,0],[0,.135,0],.296,.292,48);
 for(let i=0;i<16;i++){
  const a=i*Math.PI/8,x=Math.sin(a),z=Math.cos(a),len=i%4?.035:.06;
  rod(g,light,[x*(.273-len),.145,z*(.273-len)],[x*.275,.145,z*.275],i%4?.007:.011,undefined,8);
 }
 for(let i=0;i<4;i++){
  const h=extrude(g,i===0?light:brass,[[0,.223],[.056,0],[0,-.069],[-.056,0]],.016,.006);
  h.rotation.set(-Math.PI/2,0,i*Math.PI/2);h.position.y=.14;
 }
 for(const a of [Math.PI/4,3*Math.PI/4,5*Math.PI/4,7*Math.PI/4]){
  const x=Math.sin(a)*.358,z=Math.cos(a)*.358;
  rod(g,bronze,[x,.089,z],[x,.137,z],.017,.014,8);
 }
 return batch(g);
}
