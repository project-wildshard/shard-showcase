import * as T from 'three';
import {mergeGeometries,mergeVertices} from 'three/addons/utils/BufferGeometryUtils.js';

export const seed=n=>{const x=Math.sin(n*127.1+17.3)*43758.5453;return x-Math.floor(x)};
export const mat=(color,roughness=.8,metalness=0)=>new T.MeshStandardMaterial({color,roughness,metalness});
export function mesh(group,geometry,material,x=0,y=0,z=0){
 const m=new T.Mesh(geometry,material);m.position.set(x,y,z);group.add(m);return m;
}
export const box=(g,mat,x,y,z,w,h,d)=>mesh(g,new T.BoxGeometry(w,h,d),mat,x,y,z);
export function rod(g,mat,a,b,r,rb=r,n=8){
 const v=new T.Vector3(...b).sub(new T.Vector3(...a));
 const m=mesh(g,new T.CylinderGeometry(rb,r,v.length(),n),mat,...a);
 m.position.addScaledVector(v,.5);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());return m;
}
export function extrude(g,mat,points,depth,bevel=.025){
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


const steel=mat('#344545',.63,.62), oxide=mat('#624238',.75,.62), copper=mat('#ad7850',.5,.6);
const enamel=mat('#b27b39',.64,.55), rope=mat('#9e8b64',.91);
const wood=[mat('#8c644c',.81),mat('#995f44',.84),mat('#79604b',.90)];
const cloth=[mat('#a56e37',.91),mat('#ebcc8e',.95)];
const poly=(g,m,pts,h)=>extrude(g,m,pts,h,.035);
export function windingHead(){
 const g=new T.Group();g.name='WSC-MODULE-054 Gorse split-drum winding head';
 for(const s of [-1,1]){
  const x=s*.96;
  const m=poly(g,steel,[[-.31,0],[.31,0],[.29,.24],[.14,.73],[-.14,.73],[-.29,.24]],.43);
  m.position.set(x,0,-.215);
  box(g,oxide,x,.073,0,.76,.146,.69);
  for(const z of [-.272,.272])rod(g,copper,[x,.143,z],[x,.196,z],.061,.053,8);
 }
 const a=(x,y=.563,z=0)=>[x,y,z];
 rod(g,steel,a(-1.29),a(1.32),.071,.071,14);
 for(const s of [-1,1]){
  const x=s*.52;
  rod(g,oxide,a(x-.324),a(x+.324),.25,.25,32);
  for(const f of [-1,1]){
   const bx=x+f*.314;
   rod(g,steel,a(bx-.031),a(bx+.031),.331,.331,32);
   rod(g,copper,a(bx-.036),a(bx-.030),.302,.302,32);
  }
  for(let k=0;k<9;k++){
   mesh(g,new T.TorusGeometry(.253,.018,7,30),rope,x+(k-4)*.054,.563,0).rotation.y=Math.PI/2;
  }
 }
 for(const x of [-1.175,1.135]){
  rod(g,enamel,a(x-.035),a(x+.035),.346,.346,24);
  rod(g,steel,a(x-.038),a(x+.038),.282,.282,24);
  for(let i=0;i<8;i++){
   const q=i*Math.PI/4;
   const y=.563+.235*Math.cos(q),z=.235*Math.sin(q);
   rod(g,copper,a(x-.043,y,z),a(x+.045,y,z),.028,.028,7);
  }
 }
 return batch(g);
}
export function windVane(){
 const g=new T.Group();g.name='WSC-PROP-103 Ridge wind pennant';
 rod(g,steel,[0,0,0],[0,.22,0],.14,.087,12);
 rod(g,wood[0],[0,.08,0],[0,2.17,0],.053,.038,10);
 rod(g,copper,[0,2.045,0],[0,2.205,0],.064,.039,12);
 const cols=20,rows=7;
 function v(t,u){
  const w=.53*(1-.78*t);
  return [t*1.76+.042,1.89-w*u-.19*Math.sin(t*2.23),Math.sin(t*7.2-u*1.1)*.23*t+Math.sin(t*18.7+u*1.4)*.035*t];
 }
 for(let band of [0,1]){
  const pts=[],indices=[];
  for(let i=0;i<=cols;i++)for(let j=0;j<=rows;j++)pts.push(...v(i/cols,band===0?j/rows*.77:.77+j/rows*.23));
  for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){const a=i*(rows+1)+j;indices.push(a,a+1,a+rows+1,a+1,a+rows+2,a+rows+1)}
  const geo=new T.BufferGeometry();geo.setIndex(indices);geo.setAttribute('position',new T.Float32BufferAttribute(pts,3));geo.computeVertexNormals();
  // Match exporter reimport bounds: the material group helper expects UVs.
  geo.setAttribute('uv',new T.Float32BufferAttribute(pts.flatMap((_,i)=>i%3===0?[0,0]:[]),2));
  cloth[band].side=T.DoubleSide;
  mesh(g,geo,cloth[band]);
 }
 for(const y of [1.425,1.84])rod(g,rope,[0,y,0],[.104,y,-.017],.024,.02,8);
 return batch(g);
}
