import * as T from 'three';
import {groundAtWalk,hash} from './world.mjs';
import {MORROW_RIDGE_REST,ridgeRestSeat,ridgeRestRamp} from './morrowpine-ridge-rest-field.mjs';
const c=x=>new T.Color(x);
const iron=c('#696154'),honey=c('#9d7950'),weathered=c('#5c5644'),stone=c('#636e65'),cedar=c('#98764c');
const mix=(a,b,t)=>a.clone().lerp(b,t);
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),up=V(0,1),R=(i,j)=>hash(i,j,70987);
export function buildRidgeRest(){
 const {x,z,yaw,deck}=MORROW_RIDGE_REST,root=new T.Group();
 root.name='Crown Rest · watershed lookout';root.position.set(x,deck,z);root.rotation.y=yaw;
 const fg=(u,v)=>{const q=ridgeRestSeat(u,v);return groundAtWalk(q.x,q.z)-deck;};
 const box=new T.BoxGeometry(1,1,1),beam=new T.CylinderGeometry(.50,.61,1,9),pebble=new T.DodecahedronGeometry(.65,0);
 const m=new T.MeshStandardMaterial({roughness:.93}),geo=[[],[],[]],o=new T.Object3D();
 const q0=new T.Quaternion(),q=new T.Quaternion();
 const supply=(i,p,s,k,rot=q0)=>geo[i].push({p,s,k,rot:rot.clone()});
 function rod(i,a,b,w,d,k){
  const v=b.clone().sub(a);
  q.setFromUnitVectors(up,v.clone().normalize());supply(i,a.clone().lerp(b,.5),V(w,v.length(),d),k,q);
 }
 for(let j=0;j<31;j++){
  const z=-4+(j+.5)*.297;
  supply(0,V(0,-.081,z),V(9.17,.156,.288),mix(weathered,honey,.27+.50*R(j,2)));
 }
 for(let j=0;j<22;j++){
  const z=-10+(j+.5)*6/22,h=ridgeRestRamp(z)-deck;
  supply(0,V(0,h-.08,z),V(3.57,.155,6/22-.007),mix(cedar,weathered,.23+.45*R(j,53)));
 }
 for(const u of [-3.95,3.95])for(const v of [-2.86,4.02]){
  const y=fg(u,v);
  rod(1,V(u,Math.min(-.12,y),v),V(u,3.89,v),.35,.36,weathered);
  supply(2,V(u,Math.min(-.13,y+.18),v),V(.73,.62,.71),mix(stone,iron,R(Math.trunc(u*9),Math.trunc(v*9))));
  rod(0,V(u,2.12,v),V(u*.59,3.35,v),.117,.14,cedar);
 }
 const roofY=(u,v)=>3.40+1.28*(1-(u/5.19)**2)+.25*Math.abs(u/5.19)**7+.10*Math.cos(v*.66);
 for(const v of [-3.57,-.12,4.62]){
  let a=V(-5.19,roofY(-5.19,v)-.14,v);
  for(let j=1;j<=14;j++){
   const u=-5.19+j*10.38/14,b=V(u,roofY(u,v)-.14,v);
   rod(0,a,b,.18,.22,weathered);a=b;
  }
 }
 const rp=[],rc=[],ri=[];
 for(const hand of [-1,1])for(let i=0;i<12;i++)for(let j=0;j<16;j++){
  const u0=i*5.04/12,u1=(i+1)*5.04/12,v=-4.35+(j+(i%2)*.33)*.58;
  const k=rp.length/3,shade=mix(cedar,weathered,.23+.53*R(i+j*13,hand)),height=.075+.045*R(i,j);
  for(const [u,h] of [[u0,v],[u1,v-.038],[u1,v+.59],[u0,v+.615]]){
   rp.push(u*hand,roofY(u*hand,h)+height,h);rc.push(...shade.toArray());
  }
  ri.push(k,k+1,k+2,k,k+2,k+3);
 }
 const panel=new T.BufferGeometry();panel.setAttribute('position',new T.Float32BufferAttribute(rp,3));panel.setAttribute('color',new T.Float32BufferAttribute(rc,3));panel.setIndex(ri);panel.computeVertexNormals();
 const shingles=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.96});
 const canopy=new T.Mesh(panel,shingles);canopy.castShadow=canopy.receiveShadow=true;root.add(canopy);
 for(const u of [-4.44,4.44])for(const v of [-3.64,-1.0,1.62,4.99]){
  rod(1,V(u,-.16,v),V(u,1.18,v),.134,.136,weathered);
  if(v<4.9){
   rod(0,V(u,1.09,v),V(u,1.09,Math.min(v+2.72,4.99)),.14,.15,honey);
   rod(1,V(u,.49,v),V(u,.49,Math.min(v+2.6,4.99)),.053,.064,iron);
  }
 }
 for(let i=0;i<8;i++){
  const a=-4.44+i*8.88/8,b=-4.44+(i+1)*8.88/8;
  rod(0,V(a,1.09,4.99),V(b,1.09,4.99),.141,.15,honey);
  rod(1,V(a,.46,4.99),V(b,.46,4.99),.05,.055,iron);
  if(i%2===0)rod(1,V(a,-.15,4.99),V(a,1.16,4.99),.14,.14,weathered);
 }
 for(const u of [-3.2,3.2]){
  supply(0,V(u,.54,3.34),V(1.43,.15,.66),honey);
  for(const a of [u-.53,u+.53])rod(1,V(a,-.12,3.34),V(a,.54,3.34),.13,.16,iron);
 }
 const meshes=[box,beam,pebble].map((g,i)=>{
  const a=new T.InstancedMesh(g,m,geo[i].length);
  geo[i].forEach(({p,s,k,rot},j)=>{
   o.position.copy(p);o.scale.copy(s);o.quaternion.copy(rot);o.updateMatrix();a.setMatrixAt(j,o.matrix);a.setColorAt(j,k);
  });
  a.castShadow=a.receiveShadow=true;a.computeBoundingSphere();root.add(a);return a;
 });
 return {root,receipt:{shingles:rp.length/12,woodenPieces:geo[0].length+geo[1].length,stoneFeet:geo[2].length,draws:4,deck},dispose(){for(const a of meshes)a.dispose();for(const g of [box,beam,pebble,panel,m,shingles])g.dispose();}};
}
