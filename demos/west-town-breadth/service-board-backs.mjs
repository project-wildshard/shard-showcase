import {buildCivicBoardShelter} from './civic-board-shelters.mjs';
import * as T from 'three';
import {drafter,prism} from './rebuilt-block.mjs';

const plans=[
 {name:'Quest Board',x:-36,z:-17,w:6,rear:-1,tint:'#6b5b46'},
 {name:'Contracts',x:-26,z:17,w:6,rear:1,tint:'#625743'},
 {name:'Trophies',x:-42,z:18,w:10,rear:1,tint:'#574c3a'},
 {name:'Feats',x:-54,z:12,w:4,rear:1,tint:'#6d624c'}
];
const N=s=>{const n=Math.sin(19.44*s+2.38)*41541.379;return n-Math.floor(n);};
const C=s=>new T.Color(s);
export function fitServiceBoardBacks({scene,base,floorY,shelters=false}){
 const origin=new T.Vector3(),ray=new T.Raycaster(),away=new T.Vector3(),d=drafter(),result=[];
 const donors=[];
 base.traverse(o=>{if(o.isMesh&&/plaza.?four.?stands.?three.?stalls/i.test(o.name))donors.push(o);});
 if(!donors.length)throw Error('Original service board donors unavailable');
 for(const [i,p] of plans.entries()){
  let minZ=Infinity,maxZ=-Infinity;
  const contacts=[];
  for(const y of [1.48,2.04,2.61,3.07])for(const u of [-.42,-.22,.22,.42]){
   origin.set(p.x+u*p.w,y,p.z+.64*p.rear);
   ray.set(origin,away.set(0,0,-p.rear));ray.near=.08;ray.far=.78;
   const h=ray.intersectObjects(donors,false)[0];
   if(h){
    const z=h.point.z;minZ=Math.min(minZ,z);maxZ=Math.max(maxZ,z);contacts.push(h.point.toArray());
   }
  }
  if(contacts.length<14||maxZ-minZ>.016||Math.abs((minZ+maxZ)*.5-p.z)>.31)
   throw Error('Service board original face mismatch '+[p.name,contacts.length,minZ,maxZ]);
  const plane=(minZ+maxZ)*.5,t=new T.Matrix4().makeRotationY(p.rear===1?0:Math.PI).setPosition(p.x,0,plane);
  const oak=C(p.tint),brown=C('#4e493c'),iron=C('#575a50'),pewter=C('#8b846d');
  const box=(m,x,y,z,w,h,k,col)=>d.box(m,w,h,k,x,y,z,col,t);
  // Wider boards get another upright, like a joined frame rather than a flat brown slab.
  const width=p.w-.084,cap=p.w-.04,columns=Math.max(8,Math.ceil(width/.36)),joints=(width-.014)/columns;
  for(let j=0;j<columns;j++){
   const x=(j+.5)*joints-(columns*joints)*.5,offset=.008*N(i*37+j*71);
   box('oak',x,2.15+offset,.016+offset,joints-.008,2.072-.012*N(i+j),.038,oak.clone().multiplyScalar(.80+.32*N(i*611+j*7)));
   for(const frac of [1.31,2.30,2.95]){
    d.add('oak',prism([[x-.021,frac],[x+.016,frac-.014],[x+.021,frac+.021],[x-.009,frac+.033]],
     .034+offset,.038+offset),brown.clone().multiplyScalar(.78+.30*N(j*31+frac+i)),t);
   }
  }
  for(const y of [1.141,3.167])box('oak',0,y,.034,cap,.128,.079,brown);
  for(const sign of [-1,1]){
   const x=sign*(width*.5-.058);
   box('oak',x,2.154,.035,.132,1.96,.088,brown.clone().multiplyScalar(.96+.08*N(i+sign)));
  }
  const bays=Math.ceil(width/2.31),bay=width/bays;
  for(let j=0;j<bays;j++){
   const l=-width*.5+j*bay+.084,h=l+bay-.172;
   d.bar('oak',[j%2?h:l,1.27,.063],[j%2?l:h,3.05,.063],.117,.066,oak.clone().multiplyScalar(.81+.06*N(i+j)),t);
   if(j>0)box('oak',l-.075,2.17,.046,.093,1.925,.084,brown);
   for(const [x,y] of [[l,1.425],[h,2.905],[l,2.905],[h,1.425]]){
    box('iron',x,y,.076,.118,.072,.027,iron);
    box('iron',x+.026,y,.096,.022,.024,.013,pewter);
   }
  }
  box('oak',0,3.244,.044,cap,.056,.112,oak.clone().multiplyScalar(.85));
  const check=[];
  for(const u of [-.33,0,.33]){
   const x=p.x+p.w*u,z=plane+p.rear*.78,y=floorY(x,z);
   if(y===null)throw Error('Missing original path behind '+p.name);check.push([x,y,z]);
  }
  const shelter=shelters&&['Trophies','Contracts'].includes(p.name)?buildCivicBoardShelter({d,t,w:p.w,name:p.name}):null;
  result.push({...(shelter?{shelter}:{}),name:p.name,anchor:[p.x,p.z],rear:p.rear,sidePlane:plane,contacts,lanes:check,columns,bays,originalFacePreserved:true});
 }
 const root=new T.Group();root.name='Civic stand timber backs and fitted braces';const batches=d.attach(root);scene.add(root);
 return {result,batches,maxVisualProjection:.105,nativeCollisionChanged:false,originalLabelsPreserved:true};
}
