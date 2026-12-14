import * as T from 'three';
import {WATER,hash,groundAtWalk} from './world.mjs';
import {tidalTimber,sailWeave} from './frontier-surface-craft.mjs';
import {onRookery} from './reedwater-crossing.mjs';
import {canopyRoute,canopyCentre,canopyWidth,canopyDeck} from './reedwater-canopy-route.mjs';
const V=(x,y,z)=>new T.Vector3(x,y,z),C=x=>new T.Color(x);
const wood=tidalTimber(new T.MeshStandardMaterial({vertexColors:true,roughness:.93,side:T.DoubleSide}));
const beam=tidalTimber(new T.MeshStandardMaterial({color:'#5b4736',roughness:.89}));
const reed=sailWeave(new T.MeshStandardMaterial({vertexColors:true,roughness:.96,side:T.DoubleSide}));
const metal=new T.MeshStandardMaterial({color:'#917855',roughness:.58,metalness:.48});
const colors=['#806e52','#988263','#7c6d55','#867256','#ad9270','#726047'].map(C);
const shade=(i,k)=>colors[Math.floor(hash(i,k,314189)*colors.length)].clone().multiplyScalar(.84+.28*hash(k,i,314203));
function ribbon(root,m,name){
 const p=[],c=[],uv=[],ix=[];
 const put=(point,color,a=0,b=0)=>{const k=p.length/3;p.push(...point.toArray());c.push(...color.toArray());uv.push(a,b);return k;};
 const q=(a,b,c,d)=>ix.push(a,b,c,a,c,d);
 const bake=()=>{
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)).setAttribute('color',new T.Float32BufferAttribute(c,3)).setAttribute('uv',new T.Float32BufferAttribute(uv,2)).setIndex(ix);
  g.computeVertexNormals();const mesh=new T.Mesh(g,m);mesh.name=name;mesh.castShadow=true;mesh.receiveShadow=true;root.add(mesh);return mesh;
 };return {put,q,bake};
}
const wp=(v,side,y)=>{const p=onRookery(canopyCentre(v)+side,v);return V(p.x,y,p.z);};
function rod(root,a,b,r,m=beam,taper=.97){
 const dv=b.clone().sub(a),p=new T.Mesh(new T.CylinderGeometry(r*taper,r,dv.length(),8),m);
 p.position.copy(a).addScaledVector(dv,.5);p.quaternion.setFromUnitVectors(V(0,1,0),dv.normalize());p.castShadow=true;p.receiveShadow=true;root.add(p);return p;
}
function plankbed(root){
 const g=ribbon(root,wood,'Canopy spur planks and knuckles'),{lo,hi}=canopyRoute;
 let boards=0;
 for(let v=lo,i=0;v<hi;v+=.45,i++){
  const end=Math.min(hi,v+.419),d=canopyWidth(v),e=canopyWidth(end),aY=canopyDeck(v),bY=canopyDeck(end);
  const a=wp(v,-d,aY),b=wp(v,d,aY),c=wp(end,e,bY),e0=wp(end,-e,bY),t=shade(i,12);
  g.q(g.put(a,t,0,0),g.put(e0,t,0,1),g.put(c,t,1,1),g.put(b,t,1,0));
  const low=t.clone().multiplyScalar(.53);
  for(const [p,q] of [[a,e0],[b,c]])g.q(g.put(p,t),g.put(p.clone().add(V(0,-.235,0)),low),g.put(q.clone().add(V(0,-.235,0)),low),g.put(q,t));
  boards++;
 }
 g.bake();
 let f=0;
 for(const side of [-1,1]){
  let last=null;
  for(let v=lo+1;v<hi-4;v+=5.05){
   const d=canopyWidth(v)*side,y=canopyDeck(v),at=wp(v,d,y+.96),bottom=wp(v,d,y-.27);
   const below=groundAtWalk(bottom.x,bottom.z);
   rod(root,bottom,at.clone().add(V(0,.16,0)),.117,beam,.87);
   if(v<325&&below<y-.81){rod(root,V(bottom.x,below-.42,bottom.z),wp(v,d*.79,y-.37),.208,beam,.82);f++;}
   if(last){rod(root,last,at,.044,beam);rod(root,last.clone().add(V(0,-.48,0)),at.clone().add(V(0,-.48,0)),.036,beam);}
   last=at;
  }
 }
 return {boards,footings:f};
}
function vistaBlind(root){
 const {blind:v}=canopyRoute,y=canopyDeck(v),shell=ribbon(root,reed,'Observation blind woven reed roof');
 const corners=[[-3.83,-7.28,3.51],[4.1,-6.9,2.77],[-4.52,7.16,3.84],[4.74,7.44,2.92]];
 const points=corners.map(([u,k,h])=>wp(v+k,u*.97,y+h));
 for(const [i,p] of points.entries()){
  const z=v+corners[i][1],u=corners[i][0]*.97;
  rod(root,wp(z,u,y-.163),p,.154,beam,.76);
 }
 let last=[];
 for(let i=0;i<=34;i++){
  const t=i/34,row=[];
  for(let j=0;j<=14;j++){
   const q=j/14,left=points[0].clone().lerp(points[2],t),right=points[1].clone().lerp(points[3],t),p=left.lerp(right,q);
   p.y+=.76*Math.sin(q*Math.PI)-.21*Math.sin(t*Math.PI)*Math.sin(q*Math.PI);
   const color=C([ '#866849','#a08d68','#837452','#8d785b'][Math.floor(t*16+q*3)%4]).multiplyScalar(.87+.22*hash(i,j,32981));
   row.push(shell.put(p,color,q,t));
   if(i&&j)shell.q(last[j-1],last[j],row[j],row[j-1]);
  }last=row;
 }
 shell.bake();
 const shield=new T.Group();shield.position.copy(wp(v,-5.35,y+1.73));root.add(shield);
 const p=wp(v,-5.35,y),next=wp(v+5.0,-5.35,y),angle=Math.atan2(next.x-p.x,next.z-p.z);
 shield.rotation.y=angle;
 for(let j=0;j<27;j++){
  const a=new T.Mesh(new T.CylinderGeometry(.044,.056,4.55,5),beam);
  a.rotation.x=Math.PI/2;a.position.set(0,.05*j-.78,0);a.castShadow=true;shield.add(a);
 }
 const ref=wp(v,.93,y+1.08),lever=new T.Mesh(new T.TorusGeometry(.33,.048,7,24),metal);
 lever.position.copy(ref);root.add(lever);
 let open=0;
 return {tick(dt,on){open+=(Number(on)-open)*Math.min(1,dt*1.55);shield.position.y=y+1.73+1.38*open;lever.rotation.z=-1.09*open;},value:()=>open};
}
export function buildCanopyWalk(){
 const root=new T.Group();root.name='Cypress Backwater Observation Walk';
 const props=plankbed(root),blind=vistaBlind(root);
 return {root,receipt:{...props,metres:canopyRoute.hi-canopyRoute.lo,shadeShelters:1},blind:blind.value,update:blind.tick};
}
