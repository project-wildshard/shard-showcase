import * as T from 'three';
import {drafter,prism,surf} from './rebuilt-block.mjs';
import {cutRenderCorner} from './park-lane-massing.mjs';

const floor=3.11,top=9,width=13.2,x0=-57.4;
const donors={
 1:{name:'Tinker Rook east service wall: recessed shutters and stone base',origin:x0+.047},
 2:{name:'East Arms workshop, half-timbered upper room and recessed closed stock windows',origin:x0+.037},
};
const plans={
 1:{name:'Rook bench loft',p:'#a98f71',s:'#a49780',w:'#5f4a35',g:'#54645e',lip:.24,
  bays:[[-3.59,2.14,3.63,6.25,.39],[.02,3.76,4.34,8.26,.63],[3.91,2.01,3.77,6.75,.40]]},
 2:{name:'Market stockroom',p:'#979a83',s:'#a29e87',w:'#4d5144',g:'#556661',lip:.15,
  bays:[[-4.13,2.32,3.62,7.21,.70],[-.14,3.27,3.72,7.76,.92],[3.95,2.19,3.72,6.77,.64]]},
};
const C=(x,k=0)=>new T.Color(x).multiplyScalar(.98+.10*Math.sin(k*15.971+.29));
const seq=(u,w,b,y,r)=>{
 const n=14,a=w/2;
 return [[u-a,b],[u+a,b],...Array.from({length:n+1},(_,i)=>[u+a*Math.cos(i*Math.PI/n),y-r+r*Math.sin(i*Math.PI/n)])];
};
const rectangle=(a,b,c,d)=>[[a,b],[c,b],[c,d],[a,d]];

// Replace the previous procedural upper walls, not the native source
// underneath them. Preserve the earlier lower service vents and their
// vertex tint/UV data across the cut. No prospective stock collision edit.
export function retainMarketEastBase(scene,id){
 const donor=scene.getObjectByName(donors[id]?.name);
 if(!donor)throw Error('Missing prior market-east render package '+id);
 const edited=[];
 for(const mesh of donor.children){
  if(!mesh.isMesh)continue;
  const src=mesh.geometry;
  src.computeBoundingBox();
  if(src.boundingBox.max.y<=floor+.00001)continue;
  const clipped=cutRenderCorner(src.clone(),(x,y,z)=>floor-y,['color']);
  if(clipped)mesh.geometry=clipped;
  else mesh.visible=false;
  edited.push({surface:mesh.name||mesh.material.name,retainedLower:!!clipped});
 }
 if(edited.length<2||!edited.some(x=>x.retainedLower))throw Error('Unexpected old east face cut '+id);
 return edited;
}

export function buildMarketEastFace(d,t,id){
 const p=plans[id];if(!p)throw Error('No east workroom plan: '+id);
 const solid=(m,q,a,b,c)=>d.add(m,prism(q,a,b),c,t,.019);
 const box=(m,u,y,z,w,h,k,c)=>d.box(m,w,h,k,u,y,z,c,t);
 const beam=(m,a,b,w,k,c)=>d.bar(m,a,b,w,k,c,t);
 const quad=(m,a,b,c,e,col)=>d.add(m,surf([...a,...b,...c,...e,...a,...b,...c,...e],
  [0,1,2,0,2,3,4,6,5,4,7,6]),col,t,.020);
 const shapes=p.bays.map(([...q])=>seq(...q));
 const toPath=q=>q.map(v=>new T.Vector2(...v));
 const backing=new T.Shape(toPath(rectangle(-width/2,floor,width/2,top)));
 backing.holes=shapes.map(q=>new T.Path(toPath(q)));
 d.add('plaster',new T.ExtrudeGeometry(backing,{bevelEnabled:false,depth:.432}).translate(0,0,-.430),C(p.p),t,.020);
 let pieces=0;
 for(const [i,[u,w,b,y,r]] of p.bays.entries()){
  const q=shapes[i],wood=id===1?'oak':'limestone',z=.10+p.lip*(i===1?.65:.24),l=u-w/2,h=u+w/2;
  const lip=(a,b,Z)=>[a,b,Z];
  solid('oak',q,-.547,-.512,C('#3b4037',i));
  for(let j=0;j<q.length;j++){
   const A=q[j],B=q[(j+1)%q.length];
   quad(wood,lip(...A,z),lip(...B,z),lip(...B,-.481),lip(...A,-.481),C(id===1?p.w:p.s,i*57+j));
  }
  const n=id===1?(i===1?5:3):(i===1?4:3);
  for(let j=0;j<n;j++){
   const A=l+.102+(w-.204)*j/n,B=l+.102+(w-.204)*(j+1)/n,mid=(A+B)*.5;
   const Y=x=>y-r+r*Math.sqrt(1-((x-u)/(w*.5))**2)-.10;
   const c=C(p.g,i*12+j),panel=[[A+.037,b+.13],[B-.031,b+.13],[B-.031,Y(B-.031)],[mid,Y(mid)],[A+.037,Y(A+.037)]];
   solid('glass',panel,-.475,-.406,c);
   beam('oak',[A+.015,b+.095,-.367],[A+.015,Y(A),-.367],.094,.098,C(p.w,53+i+j));
   if(id===2)for(const f of [.33,.66]){
    const x=A+(B-A)*f;
    beam('iron',[x,b+.174,-.335],[x,Y(x)-.055,-.335],.035,.042,C('#50554a',j));
   }
   pieces++;
  }
  const cross=b+(y-b)*.41;
  beam('oak',[l+.088,cross,-.341],[h-.088,cross,-.341],.094,.102,C(p.w,i));
  box('limestone',u,b-.071,.035,w+.30,.172,.38,C(p.s,i));
  for(const hand of [-1,1]){
   const x=hand<0?l:h;
   beam(wood,[x,b-.018,z],[x,y-r+.017,z],id===1?.151:.176,.199,C(id===1?p.w:p.s,i+hand));
  }
  for(let j=2;j<q.length-1;j++){
   const a=q[j],b=q[j+1],a2=[u+(a[0]-u)*1.102,a[1]+.17],b2=[u+(b[0]-u)*1.102,b[1]+.17];
   solid(wood,[a,b,b2,a2],-.048,z+.063,C(id===1?p.w:p.s,i*91+j));
  }
 }
 // One continuous timber seat and apron take shadows and weight across
 // the wall, while the original roof and streetside fascia remain intact.
 const post=[-6.33,-2.33,2.35,6.34],base=id===1?3.34:3.26;
 box(id===1?'oak':'limestone',0,base,.057,12.9,.148,.276,C(id===1?p.w:p.s,31));
 for(const [i,x] of post.entries()){
  const a=id===1?6.99:7.55;
  beam(id===1?'oak':'limestone',[x,base,.06],[x,a,.043],id===1?.157:.206,.168,C(id===1?p.w:p.s,i*37));
 }
 return {lot:id,use:p.name,face:'east',pieces,recess:.406,sillToEave:[floor,top],apertures:p.bays,stockLowerAndRoofRetained:true};
}

export function fitMarketEastWorkrooms({scene,lots}){
 const d=drafter(),g=new T.Group(),faces=[];
 for(const id of [1,2]){
  const l=lots[id-1],z=(l.z0+l.z1)/2;
  if(l.x1!==-57||l.z1-l.z0!==14||l.h!==9)throw Error('Market East envelope changed');
  const replaced=retainMarketEastBase(scene,id);
  const t=new T.Matrix4().makeRotationY(Math.PI/2).setPosition(donors[id].origin,0,z);
  faces.push({...buildMarketEastFace(d,t,id),replaced});
 }
 g.name='Market pair, fitted east workrooms';
 const triangles=d.attach(g);scene.add(g);
 return {faces,triangles,nativeCollisionChanged:false};
}
