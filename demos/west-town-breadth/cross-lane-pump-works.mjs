import * as T from 'three';
import {drafter,surf} from './rebuilt-block.mjs';
import {chippedCorners,fitStoneToGround} from './market-aprons.mjs';

const C=n=>new T.Color(n),V=p=>new T.Vector2(...p);
const R=n=>{const k=Math.sin(n*66.171+1.142)*38762.81;return k-Math.floor(k);};
const S=T.MathUtils.smoothstep;
const rect=(a,b,c,e)=>[[a,b],[c,b],[c,e],[a,e]];
const arch=(q,r=0)=>[[q.x-q.w-r,q.y],[q.x+q.w+r,q.y],...Array.from({length:29},(_,i)=>{
 const a=i*Math.PI/28;return [q.x+(q.w+r)*Math.cos(a),q.s+(q.h+r)*Math.sin(a)];
})];

export function buildPumpWestWorks({d,t,w,h,split,prism}){
 if(Math.abs(w-11.2)>1e-8||h!==9||split!==3.39)throw Error('Unexpected Pump House west survey');
 const stone=C('#9b9883'),trim=C('#b0a68a'),oak=C('#514c3e'),bronze=C('#887357'),plaster=C('#a9a490');
 const bays=[{x:-2.71,w:1.36,y:4.13,s:5.47,h:.62},{x:2.46,w:1.18,y:4.42,s:5.69,h:.55}];
 const wall=new T.Shape(rect(-w/2,split,w/2,h).map(V));
 for(const q of bays)wall.holes.push(new T.Path(arch(q).map(V)));
 d.add('plaster',new T.ExtrudeGeometry(wall,{depth:.36,bevelEnabled:false}).translate(0,0,-.38),plaster,t,.018);
 const p=(m,v,z0,z1,c,i)=>d.add(m,prism(v,z0,z1),c,t,.021,i);
 const box=(m,x,y,z,a,b,c,col)=>d.box(m,a,b,c,x,y,z,col,t);
 for(const [i,q] of bays.entries()){
  const at=(a,r)=>[q.x+(q.w+r)*Math.cos(a),q.s+(q.h+r)*Math.sin(a)];
  p('oak',arch(q),-.812,-.774,oak,i);
  for(let j=0;j<17;j++){
   const a=(j+.03)*Math.PI/17,b=(j+.97)*Math.PI/17,
    r=j===8?.248:.177+.018*R(i*17+j);
   p('limestone',[at(a,0),at(a,r),at(b,r),at(b,0)],-.76,.119+.014*R(j+i*31),trim.clone().multiplyScalar(.88+.24*R(i*751+j*19)),i*81+j);
  }
  for(const side of [-1,1])for(let j=0;j<5;j++){
   const dy=(q.s-q.y)/5,y=q.y+j*dy,x=q.x+side*q.w;
   p('limestone',rect(side===1?x:x-.183,y+.005,side===1?x+.183:x,y+dy-.006),-.768,.113,stone.clone().lerp(trim,.35),i*717+side*31+j);
  }
  box('limestone',q.x,q.y-.057,-.245,q.w*2+.45,.14,1.11,trim);
  for(let j=0;j<9;j++){
   const u=(j-4)*q.w*.207,v=1-(u/q.w)**2,y=q.s+q.h*Math.sqrt(v)-.075;
   box('iron',q.x+u,(y+q.y+.12)*.5,-.481,.059,y-q.y-.12,.091,bronze.clone().multiplyScalar(.89+.21*R(i*791+j)));
  }
  for(const cy of [q.y+.31,q.s-.21])box('iron',q.x,cy,-.444,q.w*1.9,.076,.073,oak);
  // A round copper valve and an angled inspection board read through the
  // grille but do not suggest a passable opening in either chamber.
  if(i===0){
   d.add('iron',new T.TorusGeometry(.402,.045,8,24).translate(q.x-.11,q.y+.69,-.62),bronze,t,.021,707);
   box('iron',q.x-.11,q.y+.69,-.642,.738,.062,.072,bronze);
  }else{
   const g=new T.BoxGeometry(.95,.59,.064).rotateZ(.12).translate(q.x+.14,q.y+.64,-.656);
   d.add('oak',g,C('#6e6550'),t,.027,375);
  }
 }
 // The brick drip course is shared by both stone arches; the piers bond
 // back into the plain corner instead of floating in front of the wall.
 for(let i=0;i<23;i++){
  const x=(i-11)*.479,dy=.02*R(i*71);
  box('limestone',x,6.42+dy,.046,.465,.114,.246,trim.clone().multiplyScalar(.88+.19*R(i*57)));
 }
 for(const x of [-5.38,.02,5.38])for(let j=0;j<11;j++){
  const y=split+.20+j*.276,w=.24+(j%2)*.15;
  p('limestone',rect(x-w/2,y-.115,x+w/2,y+.117),-.024,.075+.013*R(j*73+x),stone.clone().multiplyScalar(.87+.20*R(x*31+j*63)),j*17+x);
 }
 box('oak',0,h-.11,.04,w,.16,.20,oak);
 return {lot:34,face:'west',grilleRecesses:2,backingDepth:.774,projection:.31,originalLowerStorey:true};
}

// Worn cart-setts continue the existing spine after its hard cut at z=19.
// Course lengths, widths and color change on approach to both lane mouths.
const center=z=>-94.66+.28*Math.sin((z-18.4)*.29)-.30*S(z,25,31);
const pieces=[
 {id:'continuation of south Cross Lane',z:[18.67,32.1],width:2.38,start:.37,finish:.87,seed:185},
 {id:'west fan at Main Street junction',z:[-3.7,6.75],width:.83,start:.16,finish:.18,seed:289,side:-1},
 {id:'east fan at Main Street junction',z:[-3.6,7.21],width:.89,start:.15,finish:.17,seed:529,side:1}
];
export function fitCrossLanePumpWorks({scene,floorY}){
 const d=drafter(),g=new T.Group();g.name='Cross Lane graded continuation and two worn junction fans';
 const stats=[];
 const floor=(x,z)=>{const y=floorY(x,z);return y!==null&&y>=-.07&&y<=.16?y:null;};
 for(const q of pieces){
  let count=0,miss=0;
  const [a,b]=q.z;
  for(let z=a,j=0;z<b-.11;j++){
   const seed=q.seed+j*629,end=Math.min(b,z+.36+.33*R(seed)),mid=(z+end)/2;
   const t=S(mid,a,a+2.9)*(1-S(mid,b-3.0,b)),W=q.width*(q.start+(1-q.start)*t)+q.width*q.finish*S(mid,b-1.9,b);
   const cx=q.side?(-95.85+q.side*(3.07+.39*Math.sin((mid+3)*.3))):center(mid);
   for(let x=cx-W,i=0;x<cx+W-.10;i++){
    const k=seed+i*131,e=Math.min(cx+W,x+.34+.54*R(k)),hx=(x+e)/2;
    const worn=1-S(Math.abs(hx-cx),.48,1.95);
    const z0=z+.008+.016*R(k+12),z1=end-.009-.018*R(k+9);
    const color=C(q.side?'#9d9179':'#918771').lerp(C('#b4a588'),.11+.27*R(k+31)+.17*worn).multiplyScalar(.82+.29*R(k+81));
    const p=chippedCorners(x+.013,e-.010,z0,z1,k);
    if(e-x>.092&&fitStoneToGround(d,p,floor,.022+.015*R(k+39),color,k,'road'))count++;
    else miss++;
    x=e+.006;
   }
   z=end;
  }
  if(count<(q.side?16:115))throw Error(q.id+' lacks supported paving '+count);
  stats.push({id:q.id,count,miss});
 }
 const batches=d.attach(g);scene.add(g);
 return {stats,batches,maximumRaise:.037,collidersChanged:false};
}
