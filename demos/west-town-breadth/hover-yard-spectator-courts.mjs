import * as T from 'three';
import {drafter} from './rebuilt-block.mjs';
const V=(x,y,z)=>new T.Vector3(x,y,z),C=x=>new T.Color(x);
const R=(a,b)=>{const k=Math.sin(a*46.488+b*178.15+4.13)*48817.31;return k-Math.floor(k);};
const plan=[
 {id:'north registration court',l:8.9,w:3.7,h:3.15,rot:.12,camber:.63,pitch:.76,opts:[[-128.5,117.5],[-136.2,116.3],[-119.4,116.6]]},
 {id:'south viewing gallery',l:9.8,w:4.3,h:3.22,rot:-.09,camber:.41,pitch:.97,opts:[[-135.8,163.5],[-123.1,164.4],[-147.8,164.7]]},
 {id:'west repair shelter',l:7.0,w:3.6,h:2.92,rot:.31,camber:.35,pitch:.57,opts:[[-170.7,119.2],[-180.95,116.8],[-173.5,122.1]]}
];
const patina=['#627971','#596460','#758478'].map(C),timber=['#65503c','#78674b','#514b3c'].map(C);
const rests=['#a79c86','#8a8676','#a39884'].map(C);
const yaxis=V(0,1,0);
function mesh(p,i){
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)).setIndex(i);
 g.computeVertexNormals();return g;
}
function rangeRound(x){return +x.toFixed(3);}
export function buildHoverYardSpectatorCourts(scene,base,floorY){
 const source=base.getObjectByName('zone_paving_precise_footprint_and_Park_Gate_route');
 if(!source?.isMesh)throw Error('Native HOVER yard source is required');
 const geometry=source.geometry,blocks=[],running=[];
 scene.updateMatrixWorld(true);
 base.traverse(o=>{
  if(!o.isMesh||!/^HOVER[\W_]/i.test(o.name))return;
  const b=new T.Box3().setFromObject(o,true),w=b.getSize(V(0,0,0));
  if(/run-up|ramp|lane_marker|lane_height|launch_channel|wall|source_trick|ride|olympic/i.test(o.name))running.push(b);
  if(w.y>.15&&b.min.y<3.1)blocks.push([o,b]);
 });
 if(running.length<18)throw Error('Missing original launch lanes and riding forms');
 const d=drafter(),root=new T.Group();
 root.name='Park activity yard · three seated working courts';
 const ray=new T.Raycaster(),down=V(0,-1,0),q=[];
 function clear(x,z){
  const y=floorY(x,z);
  if(!Number.isFinite(y)||Math.abs(y)>.12||x>-103.1||x<-230||z<=112.42||z>=231.5)return null;
  if(running.some(b=>x>b.min.x-.76&&x<b.max.x+.76&&z>b.min.z-.76&&z<b.max.z+.76))return null;
  const ob=blocks.filter(([,b])=>x>b.min.x-.08&&x<b.max.x+.08&&z>b.min.z-.08&&z<b.max.z+.08).map(([o])=>o);
  ray.set(V(x,4.8,z),down);ray.far=5;
  if(ray.intersectObjects(ob,false).some(a=>a.point.y>y+.10))return null;
  return y;
 }
 let roofPanels=0,seatSteps=0;
 for(const [i,s] of plan.entries()){
  const c=Math.cos(s.rot),t=Math.sin(s.rot);
  const world=(x,z,u,w)=>[x+u*c-w*t,z+u*t+w*c];
  let a=null;
  for(const [x,z] of s.opts){
   const seats=[];
   for(const u of [-.55,-.28,0,.28,.55])for(const w of [-.64,-.32,0,.32,.64]){
    const [a,b]=world(x,z,u*s.l,w*s.w),h=clear(a,b);
    if(h!==null)seats.push(h);
   }
   if(seats.length===25&&Math.max(...seats)-Math.min(...seats)<.084){
    a=[x,z,seats.reduce((a,b)=>a+b,0)/25];break;
   }
  }
  if(!a)throw Error('No grounded place for '+s.id+' outside the three signed lanes');
  const [x,z,y]=a,L=(u,h,w)=>{const [px,pz]=world(x,z,u,w);return V(px,y+h,pz);};
  const h=(u,v)=>s.h+.17*(1-v*v)+s.pitch*Math.pow(Math.max(0,1-Math.abs(v)),.82)
      +s.camber*(Math.cos(u*Math.PI*.82)*.31+.13*u)-.079*v*v;
  const mat=(u,w,seed)=>patina[i].clone().lerp(C('#84908a'),.09+.25*Math.sin(w*3.6+u*.17)).multiplyScalar(.84+.26*R(u*16+w,seed));
  for(let j=0;j<29;j++)for(let w=0;w<15;w++){
   const a=j/29*2-1,b=(j+1)/29*2-1,c=w/15*2-1,d0=(w+1)/15*2-1;
   const P=(u,w)=>L(s.l*.53*u,h(u,w)+.014,s.w*.64*w).toArray();
   d.add('tile',mesh([...P(a,c),...P(b,c),...P(a,d0),...P(b,d0)],[0,2,1,1,2,3]),mat(a,c,j+w*9),null,.045);roofPanels++;
  }
  for(const side of [-1,1])for(const u of [-.45,-.15,.15,.45]){
   const w=side*s.w*.45,a=L(s.l*u,0,w),p=L(s.l*u,.18,w),b=L(s.l*u,h(2*u,side*.71)-.06,w);
   d.bar('limestone',a.toArray(),p.toArray(),.396,.39,rests[i]);
   d.bar('oak',p.toArray(),b.toArray(),.175,.18,timber[i]);
   d.bar('oak',L(s.l*u,2.48,w).toArray(),L(s.l*u+s.l*.097,h(2*u,side*.71)-.08,w*.75).toArray(),.13,.16,timber[i]);
  }
  for(const u of [-.52,-.35,-.175,0,.17,.35,.52]){
   for(let j=1;j<=19;j++){
    const a=j/19*2-1,b=(j-1)/19*2-1;
    d.bar('iron',L(u*s.l,h(u*2,a)-.05,s.w*.63*a).toArray(),L(u*s.l,h(u*2,b)-.05,s.w*.63*b).toArray(),.075,.119,C('#56645d'));
   }
  }
  for(const side of [-1,1])for(let j=0;j<25;j++){
   const a=j/25*2-1,b=(j+1)/25*2-1;
   d.bar('iron',L(a*s.l*.53,h(a,side)+.017,s.w*.635*side).toArray(),L(b*s.l*.53,h(b,side)+.017,s.w*.635*side).toArray(),.079,.11,C('#586762'));
  }
  const width=i===1?2.56:1.10;
  for(let u=0;u<12;u++)for(let v=0;v<5;v++){
   const a=L(s.l*(u/12-.5),.044,width*(v/5-.54)),b=L(s.l*((u+1)/12-.5)-.017,.047,width*(v/5-.54)),c=L(s.l*(u/12-.5),.046,width*((v+1)/5-.54)-.025),e=L(s.l*((u+1)/12-.5)-.017,.045,width*((v+1)/5-.54)-.025);
   d.add('limestone',mesh([...a.toArray(),...b.toArray(),...c.toArray(),...e.toArray()],[0,2,1,1,2,3]),rests[i].clone().multiplyScalar(.80+.24*R(u,v+i)),null,.047);seatSteps++;
  }
  for(const j of [-1,1]){
   const rail=L(-s.l*.37,.52,s.w*.263*j),rail2=L(s.l*.37,.52,s.w*.263*j);
   d.bar('oak',rail.toArray(),rail2.toArray(),.361,.118,timber[i].clone().lerp(C('#a0855b'),.31));
   for(const u of [-.35,-.12,.15,.35]){
    const a=L(s.l*u,.50,s.w*.263*j),b=L(s.l*u,.04,s.w*.263*j);
    d.bar('limestone',a.toArray(),b.toArray(),.18,.27,rests[i]);
   }
  }
  q.push({id:s.id,center:[rangeRound(x),rangeRound(y),rangeRound(z)],seatedNativeFootprintPoints:25,spanMeters:s.l,openingClear:true});
 }
 if(source.geometry!==geometry||q.length!==3)throw Error('The native practice yard must not change');
 const groups=d.attach(root),roof=root.getObjectByName('Rebuilt block tile');
 if(!roof?.isMesh)throw Error('Expected a continuous seated canopy surface');
 roof.material.side=T.DoubleSide;
 scene.add(root);
 const toggle=on=>{root.visible=!!on;};
 toggle(true);
 return {toggle,receipt:{sceneryOnly:true,unchangedNativeRidingFloor:true,allThreeRunupsRetained:true,governedTrialMeshes:running.length,
  courts:q,roofPanels,sealedViewFromAboveAndBelow:true,seatSteps,drawBatches:Object.keys(groups).length,addedColliders:0}};
}
