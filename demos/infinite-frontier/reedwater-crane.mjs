import * as T from 'three';
import {hash,SEED} from './world.mjs';
import {reedFlockHomes,reedFlightPose,activeFlock} from './reedwater-flight.mjs';
const V=(x,y,z)=>new T.Vector3(x,y,z),C=x=>new T.Color(x);
const plumage=[
 [C('#b8b6a5'),C('#dbddd1'),C('#787e79'),C('#2f3435')],
 [C('#b6b6a6'),C('#e4dfc6'),C('#74837a'),C('#444840')],
 [C('#aab4ae'),C('#d1dcd7'),C('#748785'),C('#303b3c')]
];
const feathers=new T.MeshStandardMaterial({vertexColors:true,roughness:.85,side:T.DoubleSide});
const legMat=new T.MeshStandardMaterial({color:'#795844',roughness:.93}),legTint=C('#795844'),beakTint=C('#b08a56'),eyeTint=C('#1c201e'),crownTint=C('#ae5941');
function maker(){
 const P=[],C=[],I=[];
 return {
  add(a,c){const k=P.length/3;P.push(...a.toArray());C.push(...c.toArray());return k;},
  tri(a,b,c){I.push(a,b,c);},
  make(root){
   const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('color',new T.Float32BufferAttribute(C,3)).setIndex(I);
   g.computeVertexNormals();g.computeBoundingSphere();const m=new T.Mesh(g,feathers);m.castShadow=false;m.receiveShadow=true;root.add(m);return m;
  }
 };
}
function piece(root,g,m,p){
 const o=new T.Mesh(g,m);if(p)o.position.copy(p);root.add(o);return o;
}
function stem(root,a,b,r,R,mat){
 const d=b.clone().sub(a),o=a.clone().addScaledVector(d,.5),g=new T.CylinderGeometry(R,r,d.length(),9);
 const m=piece(root,g,mat,o);m.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());return m;
}
function swept(g,path,radii,tone,sides=10){
 let last=null;
 for(let k=0;k<path.length;k++){
  const T=path[Math.min(k+1,path.length-1)].clone().sub(path[Math.max(k-1,0)]).normalize();
  const x=V(1,.13,.03).cross(T).normalize(),z=T.clone().cross(x),row=[];
  for(let j=0;j<sides;j++){
   const th=j/sides*Math.PI*2,p=path[k].clone().addScaledVector(x,radii[k]*Math.cos(th)).addScaledVector(z,radii[k]*Math.sin(th));
   row.push(g.add(p,tone.clone().multiplyScalar(.88+.13*Math.sin(th))));
   if(last&&j){g.tri(last[j-1],last[j],row[j-1]);g.tri(last[j],row[j],row[j-1]);}
  }
  if(last){g.tri(last[sides-1],last[0],row[sides-1]);g.tri(last[0],row[0],row[sides-1]);}
  last=row;
 }
}
function bead(g,where,r,stretch,tone){
 const rows=7,sides=12;let last=null;
 for(let j=0;j<=rows;j++){
  const a=j/rows*Math.PI,s=Math.sin(a)*r,row=[];
  for(let i=0;i<sides;i++){
   const t=i/sides*Math.PI*2,p=V(where.x+s*Math.sin(t)*stretch.x,where.y+r*Math.cos(a)*stretch.y,where.z+s*Math.cos(t)*stretch.z);
   row.push(g.add(p,tone.clone().multiplyScalar(.87+.19*Math.cos(a))));
   if(last&&i){g.tri(last[i-1],last[i],row[i]);g.tri(last[i-1],row[i],row[i-1]);}
  }
  if(last){g.tri(last[sides-1],last[0],row[0]);g.tri(last[sides-1],row[0],row[sides-1]);}
  last=row;
 }
}
function plumTuft(w,x,z,width,len,bend,t,seed){
 const kink=(i,v)=>V(x+.064*Math.sin(i*3.1),bend*Math.sin(i*Math.PI)*(.61+v*.39),z+len*i);
 let last=null;
 for(let i=0;i<=5;i++){
  const a=i/5,span=width*.67*Math.sin(a*Math.PI*.98)**.64+.004;
  const p=kink(a,0),q=kink(a,1).add(V(span,0,0)),r=kink(a,1).add(V(-span,0,0));
  const tone=t.clone().multiplyScalar(.87+.19*a+.077*hash(seed,i,SEED+2770)),b=w.add(p,tone.clone().multiplyScalar(1.07)),lt=w.add(r,tone),rt=w.add(q,tone);
  if(last){w.tri(last[0],last[1],lt);w.tri(last[1],b,lt);w.tri(last[1],last[2],b);w.tri(last[2],rt,b);}
  last=[lt,b,rt];
 }
}
function buildWing(group,type,side){
 const p=plumage[type],wing=maker(),outer=maker();
 const primary=Array.from({length:17},(_,k)=>[k/16,.47-.21*(k/16),.56-.33*(k/16)]);
 let last=null;
 for(const [r,w,t] of primary){
  const a=r*1.29*side,h=.052*Math.sin(r*2.7),z=.12-.28*r;
  const q=[wing.add(V(a,h,z+w),p[1]),wing.add(V(a,h+.072*Math.sin(Math.PI*r),z+w*.28),p[0]),
   wing.add(V(a,h+.033,z-w*.28),p[0]),wing.add(V(a,h,z-w-t),p[2])];
  if(last)for(let j=0;j<3;j++){wing.tri(last[j],q[j],last[j+1]);wing.tri(q[j],q[j+1],last[j+1]);}
  last=q;
 }
 wing.make(group);
 const tip=new T.Group();tip.position.set(side*1.22,.041,-.055);group.add(tip);
 for(let j=0;j<13;j++){
  const x=(.03+j*.064)*side,z=mix(-.10,.03,j/12)-.08*Math.sin(j*.16),
   wide=.051+.045*Math.sin(j/13*Math.PI),len=-(.25+.56*Math.sin((j+1)/14*Math.PI*.82));
  plumTuft(outer,x,z,wide,len,.026,p[j<2?1:j<5?2:3],j+side*73);
 }
 outer.make(tip);return tip;
}
const mix=T.MathUtils.lerp;
function newCrane(type,size){
 const p=plumage[type],root=new T.Group(),body=new T.Group();
 body.position.y=1.19;root.add(body);root.scale.setScalar(size);
 const hull=maker(),strips=23,sides=16;let last=null;
 for(let i=0;i<=strips;i++){
  const t=i/strips,z=mix(-.73,.41,t),r=.08+.273*Math.pow(Math.sin(t*Math.PI),.86),row=[];
  for(let s=0;s<sides;s++){
   const a=s/sides*Math.PI*2,x=Math.cos(a)*r*.93,y=Math.sin(a)*r*.83;
   const col=p[0].clone().lerp(p[1],.17+.41*Math.max(0,y));
   row.push(hull.add(V(x,y,z),col));
   if(last&&s){hull.tri(last[s-1],last[s],row[s-1]);hull.tri(last[s],row[s],row[s-1]);}
  }
  if(last){hull.tri(last[sides-1],last[0],row[sides-1]);hull.tri(last[0],row[0],row[sides-1]);}
  last=row;
 }
 const tail=hull;
 for(let i=0;i<9;i++)plumTuft(tail,(i-4)*.072,-.53,.075,-.27-i*.016,-.061,p[2].clone().lerp(p[0],.18),i*73);
 hull.make(body);
 const neck=new T.Group();neck.position.set(0,.09,.36);body.add(neck);
 const path=Array.from({length:22},(_,i)=>{
  const t=i/21;return V(.032*Math.sin(t*Math.PI),.96*t,.004+.41*t+.13*Math.sin(t*5.73));
 });
 const head=maker();
 swept(head,path,path.map((_,i)=>.091-.031*i/path.length),p[1],10);
 bead(head,V(.007,.971,.405),.133,V(.81,.94,1.43),p[1]);
 bead(head,V(0,1.069,.424),.064,V(1,1,1),crownTint);
 for(const k of [-1,1])bead(head,V(k*.103,.992,.464),.021,V(1,1,1),eyeTint);
 swept(head,[V(0,.952,.55),V(.002,.921,.91)],[.053,.010],beakTint,7);
 head.make(neck);
 const wings=[],tips=[],legs=[];
 for(const k of [-1,1]){
  const wing=new T.Group();wing.position.set(k*.153,.116,-.077);body.add(wing);wings.push(wing);tips.push(buildWing(wing,type,k));
  const a=new T.Group();a.position.set(k*.11,-.134,-.09);body.add(a);
  stem(a,V(0,0,0),V(k*.05,-.546,-.067),.029,.020,legMat);
  const lower=new T.Group();lower.position.set(k*.05,-.546,-.067);a.add(lower);
  const foot=maker();
  swept(foot,[V(0,0,0),V(k*.043,-.501,.087)],[.020,.014],legTint,6);
  for(let j=0;j<3;j++)swept(foot,[V(k*.043,-.50,.086),V(k*.036+(j-1)*.060,-.512,.226)],[.013,.004],legTint,6);
  foot.make(lower);
  legs.push([a,lower]);
 }
 function pose(q,t){
  root.position.set(q.x,q.y,q.z);root.rotation.y=q.angle;body.rotation.z=q.roll;
  body.rotation.x=q.airborne?.08+.09*q.wing:.025*Math.sin(t*.64+type);
  neck.rotation.x=q.neck;neck.rotation.z=q.airborne?.022:.027*Math.sin(t*.91+size);
  for(let i=0;i<2;i++){
   const side=i===0?-1:1;
   wings[i].rotation.z=side*q.wing;wings[i].rotation.y=side*(.47*(1-q.flightFraction)+.13*q.secondary);
   wings[i].scale.x=.40+.6*q.flightFraction;
   tips[i].rotation.z=side*q.secondary;
   const [a,b]=legs[i];a.rotation.x=q.flightFraction*1.48+q.wade*side;b.rotation.x=q.flightFraction*.31+.14*side*q.wade;
  }
 }
 return {root,pose};
}
export function buildReedwaterFlock(){
 const group=new T.Group();group.name='Wading cranes of Reedwater';
 const birds=reedFlockHomes.map(home=>{
  const a=newCrane(home.colour,home.size);group.add(a.root);return {home,...a};
 });
 let liftedAt=-1;
 let latest=[];
 function tick(t,pos){
  if(liftedAt<0&&activeFlock(pos.x,pos.z)&&pos.y<49)liftedAt=t;
  const age=liftedAt<0?-1:t-liftedAt;
  if(age>106&&!activeFlock(pos.x,pos.z))liftedAt=-1;
  latest=birds.map(a=>{
   const q=reedFlightPose(a.home,age,t);a.pose(q,t);return q;
  });
 }
 tick(0,{x:0,z:0,y:0});
 return {root:group,tick,state:()=>({count:latest.length,flying:latest.filter(a=>a.airborne).length,first:{...latest[0]},triggered:liftedAt>=0})};
}
