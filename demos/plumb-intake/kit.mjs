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
const iron=mat('#252f32',.61,.58), bronze=mat('#926140',.56,.61);
const teal=mat('#328b86',.52,.61), edge=mat('#5aa9a1',.48,.53), bolts=mat('#c69559',.48,.70);
const stone=[mat('#756961',.87),mat('#968170',.86),mat('#595958',.89)];
const amber=mat('#b9693b',.72,.46), pale=mat('#cc9464',.68,.31);
const lamp=new T.MeshStandardMaterial({color:'#e5bb7a',emissive:'#ed8e39',emissiveIntensity:.55});
const V=([x,y,z])=>new T.Vector3(x,y,z);
export function pipe(g,material,points,r=.085,segments=20) {
 return mesh(g,new T.TubeGeometry(new T.CatmullRomCurve3(points.map(V),false,'centripetal'),segments,r,9,false),material);
}
const rot=(r,i)=>{const a=Math.PI*(i+.5)/4;return [r*Math.cos(a),r*Math.sin(a)]};
// Closed radial skin with inset interior; surface is placed separately by the scene.
export function intakeBasin(){
 const g=new T.Group();g.name='WSC-MODULE-045 stepped octagonal stormwater intake';
 const rings=[[2.05,.025],[2.15,.13],[2.10,.22],[1.88,.65],[1.87,.82],[1.93,.88],[1.90,.97],[1.57,.97],[1.51,.88],[1.53,.77],[1.55,.23],[0,.23]];
 const materials=[stone[2],stone[1],stone[0],teal,iron,edge,teal,edge,iron,stone[2],iron];
 for(let j=0;j<rings.length-1;j++){
  const p=[],uv=[];for(let i=0;i<8;i++){
   const [r,y]=rings[j],[R,Y]=rings[j+1];
   const a=[rot(r,i)[0],y,rot(r,i)[1]],b=[rot(r,i+1)[0],y,rot(r,i+1)[1]],c=[rot(R,i)[0],Y,rot(R,i)[1]],d=[rot(R,i+1)[0],Y,rot(R,i+1)[1]];
   p.push(...a,...c,...b);uv.push(0,0,0,1,1,0);
   if(R!==0){p.push(...c,...d,...b);uv.push(0,1,1,1,1,0);}
  }
  const geo=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)).setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  geo.computeVertexNormals();mesh(g,geo,materials[j]);
 }
 const cap=new T.CircleGeometry(2.05,8,Math.PI/8);cap.rotateX(Math.PI/2);
 mesh(g,cap,stone[2],0,.025,0);
 for(let i=0;i<8;i++){
  const [x,z]=rot(1.71,i+.5),angle=Math.atan2(x,z);
  for(const offset of [-.19,.19]){
   const bx=x+Math.cos(angle)*offset,bz=z-Math.sin(angle)*offset;
   rod(g,bolts,[bx,.97,bz],[bx,.998,bz],.040,.031,6);
  }
  const [a,b]=rot(2.04,i+.5);
  const rib=box(g,iron,a,.339,b,.11,.45,.12);rib.rotation.y=angle;rib.rotateX(-.39);
 }
 return batch(g);
}
export function perch(){
 const g=new T.Group();g.name='WSC-PROP-093 cantilevered maintenance perch';
 const plaque=extrude(g,amber,[[-.52,0],[.52,0],[.59,.06],[.59,.25],[.49,.33],[-.49,.33],[-.59,.25],[-.59,.06]],.068,.014);
 for(const x of [-.41,.41]){
  rod(g,bolts,[x,.22,.06],[x,.22,.103],.041,.038,6);
  const side=extrude(g,iron,[[0,0],[.10,0],[.66,.40],[.64,.49],[.14,.21],[0,.16]],.077,.012);
  side.position.set(x,.09,.09);side.rotation.y=-Math.PI/2;
  rod(g,bronze,[x,.556,.075],[x,.556,.84],.036,.049,9);
 }
 const tray=extrude(g,teal,[[-.62,.04],[.62,.04],[.60,.63],[.47,.85],[-.47,.85],[-.60,.63]],.047,.014);
 tray.position.y=.568;tray.rotation.x=Math.PI/2;
 for(let i=-4;i<=4;i++)box(g,iron,i*.11,.586,.454,.043,.025,.60);
 for(const x of [-.55,.55])rod(g,pale,[x,.57,.197],[x*.82,.59,.762],.025,.028,10);
 rod(g,bronze,[-.48,.59,.752],[.48,.59,.752],.045,.045,12);
 const ring=mesh(g,new T.TorusGeometry(.164,.033,10,24),bolts,0,.797,.713);
 ring.rotation.x=-.20;
 rod(g,iron,[0,.60,.727],[0,.656,.726],.044,.038,9);
 box(g,lamp,0,.49,.794,.34,.072,.035);
 return batch(g);
}
