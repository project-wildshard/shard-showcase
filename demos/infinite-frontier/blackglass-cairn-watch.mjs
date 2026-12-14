import * as T from 'three';
import {WATER,groundAtWalk,hash,SEED} from './world.mjs';
import {tidalTimber} from './frontier-surface-craft.mjs';
import {cairnWorld,cairnLocal,cairnVector,cairnPort,cairnWatchOrigin,cairnWatchMark,cairnRampY,rampCentre,rampWidth} from './blackglass-cairn-route.mjs';
const V=(a,b,c)=>new T.Vector3(a,b,c),C=s=>new T.Color(s);
const woods=['#614c38','#7b603d','#98764f','#ac8661','#826041','#6e5740'].map(C);
const earth=['#6a6255','#9a8d76','#7c7568','#817964','#a39c88'].map(C);
const timber=tidalTimber(new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.86}),{submergedY:WATER,abrasion:1.03});
const stone=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.93});
const oldBeams=new T.MeshStandardMaterial({color:'#4e493f',roughness:.95}),light=new T.MeshBasicMaterial({color:'#ffbf6d'});
const copper=new T.MeshStandardMaterial({color:'#568373',roughness:.76,metalness:.39}),rust=new T.MeshStandardMaterial({color:'#7e5433',roughness:.73,metalness:.26});
const cord=new T.MeshStandardMaterial({color:'#8d7a55',roughness:.91});
const tint=(n,k,p=woods)=>p[Math.floor(hash(n,k,SEED+2705)*p.length)].clone().multiplyScalar(.88+.20*hash(k,n,SEED+2707));
const guide=cairnLocal(cairnPort.x,cairnPort.z),origin=cairnWorld(0,guide.s);
const localZ=s=>s-guide.s;
function solid(root,mat,label){
 const P=[],N=[],I=[];
 const add=(p,t)=>{const i=P.length/3;P.push(...p.toArray());N.push(...t.toArray());return i;};
 const face=(a,b,c,d,t)=>{const i=add(a,t),j=add(b,t),k=add(c,t),n=add(d,t);I.push(i,j,k,i,k,n);};
 const box=(a,b,t)=>{
  const p=[[a.x,a.y,a.z],[b.x,a.y,a.z],[b.x,a.y,b.z],[a.x,a.y,b.z]].map(q=>V(...q));
  const h=p.map(q=>V(q.x,b.y,q.z));face(...h,t);
  for(let i=0;i<4;i++){const j=(i+1)%4;face(p[i],p[j],h[j],h[i],t.clone().multiplyScalar(.80+.065*i));}
 };
 const bake=cast=>{
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('color',new T.Float32BufferAttribute(N,3)).setIndex(I);
  g.computeVertexNormals();g.computeBoundingSphere();const m=new T.Mesh(g,mat);m.name=label;m.receiveShadow=true;m.castShadow=cast;root.add(m);return m;
 };
 return {face,box,bake};
}
function stem(root,a,b,width,mat,sides=9){
 const d=b.clone().sub(a),o=a.clone().addScaledVector(d,.5);
 const m=new T.Mesh(new T.CylinderGeometry(width*.94,width,d.length(),sides),mat);
 m.position.copy(o);m.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());m.receiveShadow=true;root.add(m);
 return m;
}
const seat=(r,s)=>{const p=cairnWorld(r,s);return groundAtWalk(p.x,p.z);};
function railing(root,a,b){
 const o=a.clone().lerp(b,.5).add(V(0,-.19,0)),g=new T.TubeGeometry(new T.CatmullRomCurve3([a,o,b]),9,.032,6,false);
 const line=new T.Mesh(g,cord);root.add(line);
}
function gangway(root){
 const p=solid(root,timber,'Seated landing deck and split-timber cliff ramp');
 let planks=0,piles=0;
 for(let s=694;s<752;s+=.31){
  const e=Math.min(751.99,s+.294),r0=rampCentre(s),r1=rampCentre(e),w0=rampWidth(s),w1=rampWidth(e),y0=cairnRampY(s),y1=cairnRampY(e);
  const q=[V(r0-w0,y0,localZ(s)),V(r0+w0,y0,localZ(s)),V(r1+w1,y1,localZ(e)),V(r1-w1,y1,localZ(e))],down=q.map(a=>a.clone().add(V(0,-.105,0)));
  const t=tint(planks,725);p.face(q[3],q[2],q[1],q[0],t);
  for(let k=0;k<4;k++){
   const j=(k+1)%4;p.face(q[k],q[j],down[j],down[k],t.clone().multiplyScalar(.75));
  }
  planks++;
 }
 for(let s=695.8;s<=750.4;s+=3.22){
  const v=Math.min(s+3.12,751.45),base=cairnRampY(s),top=cairnRampY(v);
  for(const k of [-1,1]){
   const r=rampCentre(s)+k*(rampWidth(s)-.115),to=rampCentre(v)+k*(rampWidth(v)-.115),bottom=Math.min(base-.25,seat(r,s)-.48);
   const cap=(s<705.5&&k<0)?.30:.89;
   stem(root,V(r,bottom,localZ(s)),V(r,base+cap,localZ(s)),.146,oldBeams);
   if(base-bottom>2.8){
    stem(root,V(r,base-.20,localZ(s)),V(to,top-2.42,localZ(v)),.095,oldBeams);
    stem(root,V(r,base-2.82,localZ(s)),V(to,top-.32,localZ(v)),.092,oldBeams);
   }
   stem(root,V(r,base-.28,localZ(s)),V(to,top-.28,localZ(v)),.092,oldBeams);
   if(!(s<705.6&&k<0))railing(root,V(r,base+.68,localZ(s)),V(to,top+.68,localZ(v)));
   piles++;
  }
 }
 p.bake(true);
 return {planks,piles};
}
function cabin(root){
 const f=cairnLocal(cairnWatchOrigin.x,cairnWatchOrigin.z),z=localZ(f.s),x=f.r,base=seat(f.r,f.s)+.16;
 const p=solid(root,stone,'Basalt courses with sealed shutters'),arch=solid(root,timber,'Riven shutters, eaves and winch rail');
 const w=8.9,l=12.0,h=5.32;
 for(let course=0;course<9;course++){
  const y=base+course*.62,bottom=course===0?base-.40:y+.008,top=y+.596;
  for(const [dx,dz,span] of [[-w/2,-l/2,l],[w/2,-l/2,l],[-w/2,-l/2,w],[-w/2,l/2,w]]){
   const mode=span===l,n=Math.round(span/1.43);
   for(let j=0;j<n;j++){
    const a=j/n*span,b=(j+1)/n*span-.026,t=tint(j+(course%2)*11,course,earth);
    if(mode){
     if(dx<0&&j>=3&&j<=4&&course>=1&&course<=4)continue;
     p.box(V(x+dx-.145,bottom,z+dz+a),V(x+dx+.147,top,z+dz+b),t);
    }else{
     if(dz<0&&j>=2&&j<=3&&course>=3&&course<=5)continue;
     p.box(V(x+dx+a,bottom,z+dz-.145),V(x+dx+b,top,z+dz+.147),t);
    }
   }
  }
 }
 for(const Y of [base+.13,base+4.91,base+5.4]){
  for(const v of [-l*.51,l*.51])arch.box(V(x-w*.53,Y,z+v-.13),V(x+w*.53,Y+.19,z+v+.09),tint(v,Y));
  for(const u of [-w*.51,w*.51])arch.box(V(x+u-.13,Y,z-l*.52),V(x+u+.11,Y+.19,z+l*.52),tint(u,Y));
 }
 for(const [r,s] of [[x-w*.48,z-6.39],[x+w*.48,z-6.39],[x-w*.48,z+6.39],[x+w*.48,z+6.39]]){
  arch.box(V(r-.13,base-.11,s-.15),V(r+.13,base+h+.30,s+.14),tint(r,s));
 }
 const roof=solid(root,stone,'Cairn watch copper and oxidised limestone roof');
 const [half,span]=[5.34,7.11];
 function cut(u,v){
  const verge=Math.pow(Math.abs(v),3)*.44,high=2.79*(1.-Math.pow(Math.abs(u),.91));
  return V(x+u*half,base+h+high+verge+.35*Math.abs(u*v),z+v*span);
 }
 for(let i=0;i<28;i++)for(let j=0;j<28;j++){
  const a=-1+i*2/28,b=-1+(i+1)*2/28,k=-1+j*2/28,l=-1+(j+1)*2/28,t=tint(i,j,[C('#687a6f'),C('#71867b'),C('#47685e'),C('#93a397')]);
  roof.face(cut(a,k),cut(b,k),cut(b,l),cut(a,l),t);
 }
 for(const U of [-1,0,1]){
  const c=new T.CatmullRomCurve3(Array.from({length:44},(_,i)=>cut(U,-1+i*2/43)));
  const g=new T.Mesh(new T.TubeGeometry(c,55,U?.075:.134,9,false),copper);root.add(g);
 }
 arch.bake(true);roof.bake(true);p.bake(true);
 const sash=new T.Mesh(new T.BoxGeometry(.82,1.61,.164),oldBeams);
 sash.position.set(x,base+3.34,z-l*.51);root.add(sash);
 const lower=base+h+.06,fl=new T.Mesh(new T.CylinderGeometry(.19,.208,.54,9),light);
 fl.position.set(x-w*.54,base+2.29,z+.35);root.add(fl);
 const sh=new T.Mesh(new T.ConeGeometry(.31,.22,8),rust);
 sh.position.copy(fl.position).add(V(0,.39,0));root.add(sh);
 return {cabinBase:base,cabinWidth:w,cabinDepth:l};
}
function cairnMark(root){
 const q=cairnLocal(cairnWatchMark.x,cairnWatchMark.z),base=cairnRampY(q.s);
 const pos=V(q.r+1.02,base,localZ(q.s)+.03);
 const below=pos.clone().add(V(0,-.71,0)),above=pos.clone().add(V(0,1.60,0));
 stem(root,below,above,.15,rust);
 const cap=new T.Mesh(new T.TorusGeometry(.39,.058,9,37),copper);cap.position.copy(above);root.add(cap);
 const core=new T.Mesh(new T.SphereGeometry(.13,16,8),light);core.position.copy(above);root.add(core);
 const low=new T.Mesh(new T.ConeGeometry(.12,.19,8),rust);low.position.copy(above).add(V(0,.53,0));root.add(low);
 return {tick(t,on){core.visible=on;core.scale.setScalar(1.+.13*Math.sin(t*3.1));cap.rotation.y=on?t*.29:.24;}};
}
export function makeCairnWatch(){
 const root=new T.Group();root.name='Cairn Watch landing';root.position.set(origin.x,0,origin.z);root.rotation.y=cairnVector;
 const ascent=gangway(root),house=cabin(root),marker=cairnMark(root);
 marker.tick(0,false);
 return {root,marker,receipt:{...ascent,...house,shoreClimbMetres:58}};
}
