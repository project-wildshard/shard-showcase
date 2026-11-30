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
const slag=mat('#655448',.87), tan=mat('#a68568',.91), step=[mat('#b69575',.85),mat('#9c7c5f',.87),mat('#aa8870',.84)];
const patina=mat('#587671',.64,.57), dark=mat('#343939',.73,.58), bronze=mat('#8f6244',.55,.68), zinc=mat('#b9a085',.64,.60);
const V=([x,y,z])=>new T.Vector3(x,y,z);
export function pipe(g,m,points,r=.034,steps=21){
 return mesh(g,new T.TubeGeometry(new T.CatmullRomCurve3(points.map(V),false,'centripetal'),steps,r,10,false),m);
}
export const flight=Object.freeze({run:.39,rise:.155,steps:7,half:1.64,landing:1.085});
export function stair(){
 const g=new T.Group();g.name='WSC-MODULE-047 · sandstone stair and iron nosing'; // centered at the upper sill, runs toward +Z.
 const {run,rise,steps,half}=flight;
 for(let j=0;j<steps;j++){
  const d=steps-j, y=d*rise,z=.50+(j+.5)*run;
  for(const side of [-1,1]){
   box(g,step[(j+side+1)%3],side*.823,y*.50,z,1.634,y,run-.004);
   const length=.05+seed(j*131+side+8)*.07;
   box(g,slag,side*(.18+seed(j*3+side+2)*1.1),y-.046,z+run/2-.002,length,.016,.008);
  }
  box(g,dark,0,y-.023,z+run/2-.011,3.298,.041,.061);
  for(const x of [-1.47,-1.11,-.74,-.37,0,.37,.74,1.11,1.47])rod(g,bronze,[x,y-.028,z+run/2+.013],[x,y-.028,z+run/2+.021],.010,.010,6);
 }
 for(const s of [-1,1]){
  const poly=[[0,0],[3.245,0],[3.245,.252],[.52,1.24],[0,1.24]];
  const b=extrude(g,tan,poly,.225,.025);b.position.set(s*half+(s===1?.225:0),0,0);b.rotation.y=-Math.PI/2;
  pipe(g,zinc,[[s*1.75,.312,3.25],[s*1.75,.62,2.56],[s*1.75,.96,1.61],[s*1.75,1.30,.56],[s*1.75,1.30,.04]],.025,21);
 }
 box(g,step[0],0,.541,0,3.283,1.082,1.0);
 box(g,dark,0,1.078,.476,3.298,.014,.043);
 return batch(g);
}
export function flue(){
 const g=new T.Group();g.name='WSC-PROP-095 · ribbed flue head'; // base mounted at y=0.
 const section=[[0,.68],[.16,.68],[.22,.59],[.31,.59],[.37,.47],[1.23,.43],[1.46,.45],[1.59,.59],[1.69,.59],[1.76,.46]];
 for(let i=0;i<section.length-1;i++){
  const [[y,rad],[yy,rr]]=section.slice(i,i+2);
  rod(g,i%3?dark:patina,[0,y,0],[0,yy,0],rad,rr,18);
 }
 for(let i=0;i<12;i++){
  const a=i*Math.PI/6,c=Math.cos(a),s=Math.sin(a);
  rod(g,bronze,[c*.51,.30,s*.51],[c*.46,.44,s*.46],.034,.034,6);
  rod(g,patina,[c*.46,.44,s*.46],[c*.415,1.38,s*.415],.029,.038,8);
  box(g,zinc,c*.554,.13,s*.554,.075,.078,.065).rotation.y=-a;
 }
 const ring=mesh(g,new T.TorusGeometry(.553,.054,9,28),bronze,0,1.63,0);ring.rotation.x=Math.PI/2;
 rod(g,slag,[0,1.753,0],[0,1.761,0],.435,.435,18);
 for(let j=-3;j<=3;j++)box(g,dark,0,1.775,j*.119,.85-Math.abs(j)*.09,.037,.046);
 return batch(g);
}
