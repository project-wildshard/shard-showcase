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
const basalt=mat('#4a5150',.91),ashlar=mat('#6d6557',.88),copper=mat('#936a4f',.61,.64),bronze=mat('#795b42',.55,.62),iron=mat('#364644',.67,.61);
const ring=(g,m,x,y,r,R)=>{
 let pts=[];
 for(let i=0;i<=32;i++){let a=i/32*Math.PI;pts.push([x+R*Math.cos(a),y+R*Math.sin(a)])}
 for(let i=32;i>=0;i--){let a=i/32*Math.PI;pts.push([x+r*Math.cos(a),y+r*Math.sin(a)])}
 return extrude(g,m,pts,.48,.021);
};
export function headwall(){
 const g=new T.Group();g.name='WSC-MODULE-055 Twin-crown outfall headwall';
 box(g,basalt,0,.12,0,6.94,.24,1.65);
 for(const x of [-1.63,1.63]){
  const a=ring(g,ashlar,x,.41,1.05,1.45);a.position.z=-.52;
  const b=ring(g,copper,x,.41,.984,1.055);b.position.z=.015;b.scale.z=.36;
  for(let k=0;k<=9;k++){
   const t=k*Math.PI/9,xx=x+1.209*Math.cos(t),y=.41+1.209*Math.sin(t);
   rod(g,bronze,[xx,y,.018],[xx,y,.088],.036,.032,8);
   const q=box(g,basalt,x+1.33*Math.cos(t+.106),.41+1.33*Math.sin(t+.106),.015,.21,.024,.015);q.rotation.z=t+.106;
  }
  for(let k=-4;k<=4;k++){
   const sx=x+k*.20, top=.42+Math.sqrt(.95**2-(k*.20)**2);
   rod(g,iron,[sx,.245,-.029],[sx,top,-.029],.028,.028,8);
  }
  rod(g,iron,[x-.93,.62,-.029],[x+.93,.62,-.029],.033,.033,8);
  box(g,basalt,x,.263,-.09,2.67,.115,1.25);
 }
 for(const x of [-3.35,0,3.35]) {
  const p=extrude(g,basalt,[[x-.23,.22],[x+.23,.22],[x+.18,2.03],[x-.18,2.03]],.96,.044);
  p.position.z=-.67;
  box(g,ashlar,x,2.074,-.09,.51,.14,1.20);
 }
 box(g,ashlar,0,1.986,-.34,6.94,.23,.82);
 return batch(g);
}
const sedge=['#8c8852','#a7a36b','#5e6a46','#788458','#9d8d53'].map(c=>{const m=mat(c,.89);m.side=T.DoubleSide;return m});
const seedHead=[mat('#9f7645',.88),mat('#65472e',.91),mat('#c5a56c',.91)];
export function reeds(variant=0){
 const g=new T.Group();g.name='WSC-PROP-104 Marsh sedge and bulrush';
 for(let i=0;i<27;i++){
  const k=i+variant*113,a=seed(k*7+111)*Math.PI*2;const dx=Math.cos(a),dz=Math.sin(a);
  const radius=Math.sqrt(seed(k*17+9))*.41,X=dx*radius,Z=dz*radius;
  const h=.31+seed(k*21+10)*.82, span=.16+seed(k*71)*.48,w=.028+seed(k*63+19)*.045;
  const P=[],N=[],U=[];
  for(let j=0;j<=10;j++){
   const t=j/10,d=span*t*t, y=h*(t+.18*Math.sin(t*3.11))-.33*t**5*seed(k*53);
   const side=Math.max(.001,w*Math.sin((.1+t*.9)*Math.PI)**.68);
   for(const sideId of [-1,0,1]){P.push(X+dx*d-dz*side*sideId,y+(sideId===0?.009*Math.sin(t*Math.PI):0),Z+dz*d+dx*side*sideId);U.push((sideId+1)/2,t)}
   if(j<10)for(let b=0;b<2;b++){const l=j*3+b;N.push(l,l+3,l+1,l+1,l+3,l+4)}
  }
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(P,3));geo.setAttribute('uv',new T.Float32BufferAttribute(U,2));geo.setIndex(N);geo.computeVertexNormals();
  mesh(g,geo,sedge[i%5]);
  if(i%5===0){
   const tip=[X+dx*.14,.76+h*.64,Z+dz*.14];
   rod(g,sedge[(i+1)%5],[X,0,Z],tip,.012,.008,6);
   const a=[tip[0],tip[1]-.08,tip[2]],b=[tip[0]+dx*.018,tip[1]+.117,tip[2]+dz*.018];
   rod(g,seedHead[i%3],a,b,.032,.028,8);rod(g,seedHead[i%3],b,[b[0]+dx*.007,b[1]+.048,b[2]+dz*.007],.028,.004,8);
  }
 }
 return batch(g);
}
