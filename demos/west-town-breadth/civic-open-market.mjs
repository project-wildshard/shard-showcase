import * as T from 'three';
import {drafter,prism,surf} from './rebuilt-block.mjs';

const C=x=>new T.Color(x),V=(...p)=>new T.Vector3(...p);
const R=n=>{const r=Math.sin(n*91.73+.834)*32873.13;return r-Math.floor(r);};
const exhibits=[
 {id:'Trophies',x:-42,z:18,half:5.19,depth:.64,scale:.70},
 {id:'Contracts',x:-26,z:17,half:3.20,depth:.64,scale:.74},
];
const pitches=[
 {id:'west pottery display',x:-48,z:7,canopy:false},
 {id:'east textile stall',x:-24,z:7,canopy:true},
];
const donor=/^plaza_four_stands_three_stalls_and_lamps(?:_\d+)?$/;
const layers=/^(?:West Town civic and vendor footprint renovation|Civic stand timber backs and fitted braces|Original notice boards: fitted oak)/;
const within=(p,q,w,d)=>Math.abs(p.x-q.x)<=w&&Math.abs(p.z-q.z)<=d;
const start=.09;

// Transform only the render groups belonging to these exact footprints.
// In a merged mesh, preserve every triangle and original index outside
// the two boards and two vendor plots. Keep titles and card geometry with
// their boards, including the canvas title when that overlay is active.
function editSource(scene,base){
 const M=new T.Matrix4(),p=Array.from({length:3},()=>V()),reports=new Map(),objects=[];
 scene.updateMatrixWorld(true);
 const native=new Set();base.traverse(o=>{if(o.isMesh)native.add(o);});
 scene.traverse(o=>{
  if(o.isMesh&&(donor.test(o.name)||o.name==='TOWN_|_TROPHIES'||o.name==='TOWN_|_CONTRACTS'||layers.test(o.parent?.name??'')))objects.push(o);
 });
 for(const o of objects){
  const g=o.geometry,source=g.attributes.position,ix=g.index,count=(ix?.count??source.count);
  if(g.groups.length>1)throw Error('Unexpected civic draw material groups');
  const mask=[],oriented=new Map(),unchanged=new Set(),isNative=native.has(o);
  for(let k=0;k<count;k+=3){
   const ids=[0,1,2].map(i=>ix?ix.getX(k+i):k+i);
   ids.forEach((n,i)=>p[i].fromBufferAttribute(source,n).applyMatrix4(o.matrixWorld));
   const booth=pitches.find(q=>p.every(v=>within(v,q,1.873,1.304)));
   const board=exhibits.find(q=>p.every(v=>within(v,q,q.half,q.depth)));
   if(booth){
    const n=reports.get(booth.id)??{removedTriangles:0,original:0};
    n.removedTriangles++;n.original+=isNative?1:0;reports.set(booth.id,n);
    continue;
   }
   if(board){
    for(const k of ids)oriented.set(k,board);
    const n=reports.get(board.id)??{retainedTriangles:0,original:0,labels:0,maxPriorY:0};
    n.retainedTriangles++;n.original+=isNative?1:0;
    n.labels+=/^TOWN_/.test(o.name)?1:0;
    n.maxPriorY=Math.max(n.maxPriorY,...p.map(v=>v.y));reports.set(board.id,n);
   }else for(const i of ids)unchanged.add(i);
   mask.push(...ids);
  }
  if(mask.length===count&&!oriented.size)continue;
  if(!mask.length){o.visible=false;continue;}
  // No shared vertex may straddle a board and adjacent original artwork.
  M.copy(o.matrixWorld).invert();
  const next=g.clone(),a=next.attributes.position,n=next.attributes.normal;
  const normalToWorld=new T.Matrix3().getNormalMatrix(o.matrixWorld),normalFromWorld=new T.Matrix3().getNormalMatrix(M);
  for(const [i,q] of oriented){
   if(unchanged.has(i))throw Error('Civic triangle spans a protected plot edge');
   const xyz=V().fromBufferAttribute(source,i).applyMatrix4(o.matrixWorld);
   xyz.y=xyz.y<start?xyz.y:start+(xyz.y-start)*q.scale;
   xyz.applyMatrix4(M);a.setXYZ(i,...xyz.toArray());
   if(n){const v=V().fromBufferAttribute(n,i).applyMatrix3(normalToWorld);v.y/=q.scale;v.applyMatrix3(normalFromWorld).normalize();n.setXYZ(i,...v.toArray());}
  }
  a.needsUpdate=true;next.setIndex(mask);
  if(next.groups.length)next.clearGroups();
  if(n)n.needsUpdate=true;
  next.computeBoundingBox();next.computeBoundingSphere();
  o.geometry=next;
 }
 return {
  booths:pitches.map(q=>{const n=reports.get(q.id);if(!n||n.original<100||n.removedTriangles<1000)throw Error('Civic plot source lost: '+q.id);return {id:q.id,...n};}),
  boards:exhibits.map(q=>{const n=reports.get(q.id);if(!n||n.labels<100||n.original<100)throw Error('Original board or title lost: '+q.id);
    return {id:q.id,...n,oldFootprint:[q.x,q.z],maxRenderY:start+(n.maxPriorY-start)*q.scale};})
 };
}

function furnishPlots({scene,floorY}){
 const d=drafter(),root=new T.Group();root.name='Open pottery counter and fitted sailcloth stall';const results=[];
 const oak=C('#715b42'),black=C('#3f3e34'),bronze=C('#877759'),lime=C('#aaa18e'),olive=C('#5e684e');
 const palette=['#8d6446','#a38053','#526a63','#737b64','#6f4a35','#497471'].map(C);
 for(const [i,q] of pitches.entries()){
  const f=floorY(q.x,q.z);
  if(f===null||f<-.019||f>.20)throw Error('Unsupported civic market plot '+q.id);
  const t=new T.Matrix4().makeTranslation(q.x,f,q.z),bounds=new T.Box3();
  const add=(m,g,c,k)=>{
   g.computeBoundingBox();bounds.union(g.boundingBox);
   if(bounds.min.x< -1.865||bounds.max.x>1.865||bounds.min.z< -1.29||bounds.max.z>1.29)throw Error('New civic stall exceeds old lot '+q.id);
   d.add(m,g,c,t,.018,k);
  };
  const box=(m,w,h,k,x,y,z,c,s)=>add(m,new T.BoxGeometry(w,h,k).translate(x,y,z),c,s);
  const pole=(m,a,b,w,k,c,s)=>{
   const A=V(...a),B=V(...b),dir=B.clone().sub(A);
   const g=new T.BoxGeometry(w,dir.length(),k).applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0,1,0),dir.normalize())).translate(...A.lerp(B,.5).toArray());
   add(m,g,c,s);
  };
  const footings=[];
  for(const x of [-1.43,1.43])for(const z of [-.718,.718]){
   const y=floorY(q.x+x,q.z+z);
   if(y===null||Math.abs(y-f)>.05)throw Error('Market timber footing no longer seated');
   footings.push([q.x+x,y,q.z+z]);
   box('limestone',.307,.171,.315,x,.068+(y-f),z,lime);
   const top=q.canopy?2.83:.91;
   pole('oak',[x,.145,z],[x*.99,top,z*.99],.146,.156,oak,39+x+z);
   pole('oak',[x,.27,z],[x*.76,.775,z*.99],.084,.099,black,65+x+z);
   if(q.canopy){
    pole('oak',[x,2.30,z],[x*.60,2.74,z],.084,.073,black,71+x+z);
    pole('oak',[x,2.32,z],[x,2.752,z*.38],.078,.085,black,72+x+z);
   }
  }
  for(const z of [-.68,.68])box('oak',3.34,.111,.091,0,.79,z,black,z*39);
  for(let j=0;j<7;j++){
   const z=(j-3)*.223,k=j*211+i;
   const P=[[-1.66,.865],[1.65,.857],[1.702,.911],[1.625,.941],[-1.652,.942],[-1.704,.910]];
   add('oak',prism(P,z-.108,z+.108),oak.clone().multiplyScalar(.86+.28*R(k)),k);
  }
  // Two low pottery trays and a folded textile display keep the eye-level
  // view through the western plot open. Vessel profiles have visible lips.
  for(let j=0;j<(q.canopy?6:10);j++){
   const k=j*73+i*719,u=(j%5-2)*.56+.14*(R(k+61)-.5),z=(j<5?-.34:.30)+.11*(R(k+1)-.5),
    ht=.13+.32*R(k+3),r=.11+.105*R(k+7),scale=j%3===0?.56:1;
   const profile=[[0,0],[.65,0],[.75,.069],[.84,.17],[1,.43],[.92,.62],[.72,.77],[.52,.87],[.50,.92],[.64,.948],[.65,1],[.50,1.009],[.45,.954],[.464,.897],[.38,.60],[.05,.118]];
   add('plaster',new T.LatheGeometry(profile.map(([a,b])=>new T.Vector2(r*a,b*ht*scale)),22).translate(u,.944,z),palette[(j+i)%palette.length],k);
  }
  if(q.canopy){
   const crest=x=>3.53-.152*(x/1.84)**2+.045*Math.sin(x*2.72);
   const y=(x,z)=>2.88+(crest(x)-2.88)*(1-(Math.abs(z)/1.267)**1.32)+.027*Math.sin(x*9+z*3)*(Math.abs(z)/1.267);
   for(const z of [-.75,.75])pole('oak',[-1.55,2.77,z],[1.55,2.77,z],.11,.10,oak,221+z);
   pole('oak',[-1.55,3.40,.014],[1.55,3.40,.014],.109,.102,black,405);
   for(const x of [-1.37,-.48,.48,1.37])for(const side of [-1,1]) pole('oak',[x,crest(x)-.103,0],[x,2.846,side*1.19],.048,.064,oak,14+x+side);
   for(let a=0;a<9;a++){
    const N=9,J=26,P=[],cells=[[],[]],s0=(a/9-.5)*3.68+.004,s1=((a+1)/9-.5)*3.68-.004;
    for(let j=0;j<=J;j++)for(let k=0;k<=N;k++){
     const u=k/N,v=j/J,x=T.MathUtils.lerp(s0,s1,u),z=(v-.5)*2.534;
     P.push(x,y(x,z)-.018*Math.sin(Math.PI*u),z);
     if(j&&k){const m=j*(N+1)+k,n=m-N-1,stripe=[1,2,J-1,J].includes(j)?1:0;cells[stripe].push(n-1,m-1,n,n,m-1,m);}
    }
    const cnt=P.length/3;
    for(const [j,I] of cells.entries()){
     const reverse=[];for(let z=0;z<I.length;z+=3)reverse.push(I[z]+cnt,I[z+2]+cnt,I[z+1]+cnt);
     add('linen',surf([...P,...P],[...I,...reverse]),C(j?'#a08551':a%3===0?'#366b64':'#456f63'),a*17+j);
    }
   }
   for(let k=0;k<7;k++)box('linen',.72,.045,.42,.67+.04*Math.sin(k),.967+k*.039,.38,C(k%2?'#8a5945':'#706e57'),311+k);
  }
  for(const z of [-1.11,1.11])for(const x of [-1.74,0,1.74]){
   const y=floorY(q.x+x,q.z+z);
   if(y===null||Math.abs(y-f)>.06)throw Error('Market plot leaked into path');
  }
  results.push({id:q.id,footings,footprint:[q.x-1.865,q.x+1.865,q.z-1.29,q.z+1.29],canopy:q.canopy,localBounds:[bounds.min.toArray(),bounds.max.toArray()]});
 }
 const batches=d.attach(root);scene.add(root);return {plots:results,batches};
}

export function openCivicMarket({scene,base,floorY}){
 return {source:editSource(scene,base),...furnishPlots({scene,floorY}),labelsAndNoticeTrianglesRetained:true,originalPlansAndCollidersUnchanged:true};
}
