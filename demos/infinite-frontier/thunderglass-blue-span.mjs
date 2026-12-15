import * as T from 'three';
import {groundAtWalk,hash} from './world.mjs';
import {BLUE_SPAN,BLUE_SPAN_MARK,THUNDER,blueSpanSeat} from './thunderglass-basin-field.mjs';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),C=s=>new T.Color(s),UP=V(0,1),q0=new T.Quaternion(),D=BLUE_SPAN.deck,R=BLUE_SPAN.half;
const stone=C('#596a6c'),vein=C('#a09e86'),iron=C('#40484a'),metal=C('#829399'),wood=C('#705c50'),woodLit=C('#ad927a');
const h=(x,z)=>{const a=blueSpanSeat(x,z);return groundAtWalk(a.x,a.z);};
const hashy=(a,b)=>hash(a,b,887891);
const wells=[[-30.6,-2.57],[0,-2.57],[30.6,-2.57],[-30.6,2.57],[0,2.57],[30.6,2.57]];
function dressedMasonry(){
 const s=new T.Shape();const xy=[[-.46,-.35],[-.35,-.46],[.35,-.46],[.46,-.35],[.46,.35],[.35,.46],[-.35,.46],[-.46,.35]];
 xy.forEach(([x,y],i)=>i?s.lineTo(x,y):s.moveTo(x,y));s.closePath();
 const g=new T.ExtrudeGeometry(s,{depth:.90,steps:1,bevelEnabled:true,bevelSegments:1,bevelSize:.042,bevelThickness:.048,curveSegments:1});
 g.translate(0,0,-.45);g.computeVertexNormals();return g;
}
export function buildBlueFaultspan(){
 const root=new T.Group();root.name=BLUE_SPAN_MARK.name;root.rotation.y=THUNDER.yaw;root.position.set(BLUE_SPAN_MARK.x,D,BLUE_SPAN_MARK.z);
 const prim=[[],[],[]],O=new T.Object3D(),c0=new T.Color(),q=new T.Quaternion();
 const put=(kind,p,scale,c,r=q0)=>prim[kind].push({p,scale,c,r:r.clone()});
 const beam=(a,b,w,t,c,k=0)=>{const b0=b.clone().sub(a),r=q.clone().setFromUnitVectors(UP,b0.clone().normalize());put(k,a.clone().lerp(b,.5),V(w,b0.length()+(k===2?.24:0),t),c,r);};
 const paint=(s,z)=>stone.clone().lerp(vein,.11+.53*hashy(s,z));
 for(const [i,[a,b]] of wells.entries()){
  const width=i%3===1?2.86:2.27,bottom=Math.min(h(a,b),h(a+width*.43,b),h(a-width*.43,b))-D-.55,end=-2.1;
  for(let j=0;j<5;j++){
   const l=j/5,u=(j+1)/5,lo=bottom+(end-bottom)*l,hi=bottom+(end-bottom)*u;
   put(2,V(a+.075*Math.sin(j*1.8),.5*(lo+hi),b),V(width*(1-.21*l),hi-lo+.06,2.21*(1-.19*l)),paint(i*11,j));
  }
 }
 for(const sign of [-1,1]){
  const v=sign*2.60;
  for(let i=0;i<2;i++){
   const l=-30.4+i*30.4,r=l+30.4;let prev=null;
   for(let j=0;j<=20;j++){
    const t=j/20, x=l+(r-l)*t,y=-10.4+8.55*Math.sin(Math.PI*t)**.77,a=V(x,y,v);
    if(prev)beam(prev,a,.91,.99,paint(i*37+j,sign*19),2);
    if(j%3===0&&y< -2.65)beam(a,V(x,-.46,v),.53,.58,paint(i*19+j,sign*41),2);
    prev=a;
   }
  }
  for(let i=0;i<25;i++){
   const x=-32.25+i*2.61;
   beam(V(x,-.39,v*1.21),V(x,1.18,v*1.23),.104,.131,iron);
   put(1,V(x,1.181,v*1.23),V(.22,.23,.22),metal);
   if(i<24){beam(V(x,1.13,v*1.23),V(x+2.61,1.13,v*1.23),.095,.127,metal);
    beam(V(x,.665,v*1.22),V(x+2.61,.669,v*1.22),.043,.053,iron);}
  }
  beam(V(-R,-.30,v),V(R,-.30,v),.32,.31,iron);
 }
 for(let i=0;i<76;i++){
  const a=-R+.441+i*.882,color=c0.clone().copy(wood).lerp(woodLit,.17+.64*hashy(i,31));
  put(0,V(a,-.124,0),V(.849,.230,6.91-.17*hashy(i,7)),color);
  if(i%4===0)for(let v of [-2.7,2.7])put(1,V(a,.003,v),V(.074,.027,.074),iron);
 }
 const g=[new T.BoxGeometry(),new T.CylinderGeometry(.49,.44,1,8),dressedMasonry()];
 const mats=[new T.MeshStandardMaterial({roughness:.84}),new T.MeshStandardMaterial({roughness:.50,metalness:.45}),new T.MeshStandardMaterial({roughness:.98})];
 const draw=prim.map((items,k)=>{
  const m=new T.InstancedMesh(g[k],mats[k],items.length);items.forEach((j,i)=>{O.position.copy(j.p);O.scale.copy(j.scale);O.quaternion.copy(j.r);O.updateMatrix();m.setMatrixAt(i,O.matrix);m.setColorAt(i,j.c);});
  m.computeBoundingSphere();m.receiveShadow=true;m.castShadow=true;root.add(m);return m;
 });
 return {root,receipt:{span:2*R,arches:2,piers:6,draws:3,deck:D,footClearance:D-h(0,0)},dispose(){draw.forEach((m,i)=>{m.dispose();g[i].dispose();mats[i].dispose();});}};
}
