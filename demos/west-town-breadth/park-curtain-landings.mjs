import * as T from 'three';
import {drafter,prism,surf} from './rebuilt-block.mjs';
import {chippedCorners,fitStoneToGround} from './market-aprons.mjs';
import {fitThresholdSeams} from './threshold-seams.mjs';
const C=x=>new T.Color(x), V=(...v)=>new T.Vector3(...v);
const R=k=>{const y=Math.sin(k*61.131+.32)*42314.51;return y-Math.floor(y);};
const sides=[
 {name:'West curtain lime landing',side:-1,length:10.65,seed:83,depth:.84,maxBerm:.24,colors:['#9a9079','#746a54','#6c6c47']},
 {name:'East curtain planted terrace',side:1,length:9.85,seed:119,depth:.68,maxBerm:.33,colors:['#91866f','#74694a','#676c47']},
];
const aprons=[
 {id:'Park west outer fan',axis:'z',length:[61.20,67.40],first:[-104.52,-101.27],last:[-102.13,-101.26],seed:316,step:.47,line:0,base:'#918773',grout:'#736653',edge:'#7b7058',low:.047,high:.060,min:19,permittedLift:.069,edgeWiggle:0},
 {id:'Park east outer fan',axis:'z',length:[61.22,69.10],first:[-88.75,-84.84],last:[-88.74,-87.90],seed:875,step:.49,line:1,base:'#9e937c',grout:'#756852',edge:'#897963',low:.043,high:.060,min:25,permittedLift:.068,edgeWiggle:0},
];
const gateX=-95,keep=6.24,start=60.64;
const safely=(x,z)=>Math.abs(x-gateX)>=keep&&z>=start;
const y0=(f,x,z)=>{const y=f(x,z);return y===null||y<-.09||y>.219?null:y;};
function plan(p,u){
 const x=gateX+p.side*(keep+.056+u*p.length);
 return {x,near:start+.024,far:start+p.depth+.50*(.5+.5*Math.sin(u*8.1+p.seed))+.23*Math.sin(u*16.3+p.seed),limit:start+3.30+.89*Math.sin(u*7.2+p.seed)};
}
function land(d,{p,floorY}){
 const stone=C(p.colors[0]),bed=C(p.colors[1]),grass=C(p.colors[2]);
 const f=(x,z)=>safely(x,z)?y0(floorY,x,z):null;
 const rect=(a,b,c,e)=>[[a,c],[b,c],[b,e],[a,e]];
 let plinthBlocks=0,flags=0,tussocks=0,rejected=0,toeCells=0;
 const supports=[],floor=[];
 const N=49,M=10;
 const sample=(i,j)=>{
  const u=i/N,v=j/M,s=plan(p,u);
  const z=T.MathUtils.lerp(Math.max(s.near+.27,s.far-.29),s.limit,v),x=s.x,y=f(x,z),fade=Math.sin(Math.PI*u)**.56;
  const rise=p.maxBerm*fade*Math.sin(Math.PI*v)**1.17*(.72+.27*Math.sin(u*19.1+p.seed)*Math.cos(v*5.4));
  const tint=bed.clone().lerp(grass,Math.min(.84,.27+.45*v+.14*Math.sin(u*19.1+p.seed))).multiplyScalar(.87+.21*R(i*313+j*39));
  return {x,y,z,w:y===null?null:y+.026+rise,tint,u,v};
 };
 const pos=[],colors=[];
 const ground=(...q)=>{for(const s of q){pos.push(s.x,s.w,s.z);colors.push(...s.tint.toArray());}};
 for(let i=0;i<N;i++)for(let j=0;j<M;j++){
  const a=sample(i,j),b=sample(i+1,j),c=sample(i+1,j+1),e=sample(i,j+1),q=[a,b,c,e];
  if(q.some(t=>t.y===null)||Math.max(...q.map(t=>t.y))-Math.min(...q.map(t=>t.y))>.079){rejected++;continue;}
  if(p.side>0){ground(a,c,b);ground(a,e,c);}else{ground(a,b,c);ground(a,c,e);}toeCells++;
  if(i%6===2&&j%4===1)floor.push([a.x,a.y,a.z]);
 }
 // Alternating flush pavers and lime blocks make the foot look continuous
 // across rock, rather than a stencil over the original platform.
 for(let i=0;i<37;i++){
  const a=plan(p,i/37),b=plan(p,(i+1)/37),lo=Math.min(a.x,b.x),hi=Math.max(a.x,b.x),cx=(lo+hi)*.5;
  const s=i*157+p.seed,root=f(cx,start+.15);
  if(root!==null){
   const H=.125+.225*(.5+.5*Math.sin(i*.193+p.seed));
   const c=stone.clone().multiplyScalar(.84+.22*R(s));
   d.add('limestone',prism(rect(lo+.012,hi-.012,root-.015,root+H),start-.023,start+.26+.052*R(s+3)),c,null,.024);
   supports.push([cx,root,start+.15]);plinthBlocks++;
  }
  for(let j=0;j<3;j++){
   const q=s+j*871,z0=(a.near+b.near)*.5+.151+j*.322,z1=z0+.299;
   if(z1>Math.min(a.far,b.far)||z0<start)continue;
   const c=stone.clone().lerp(bed,.19+.31*R(q+4)).multiplyScalar(.82+.34*R(q+11));
   if(fitStoneToGround(d,chippedCorners(lo+.011,hi-.012,z0+.006,z1-.006,q),f,.035+.007*R(q+3),c,q,'limestone'))flags++;
  }
 }
 const leaves=[],colors2=[];
 for(let i=0;i<185;i++){
  const k=i*557+p.seed,u=.06+.88*R(k+5),v=.19+.74*R(k+24);
  if(.45+.33*Math.sin(k*.284)<R(k+4))continue;
  const q=sample(Math.min(N,Math.round(u*N)),Math.min(M,Math.round(v*M)));
  if(q.w===null||!safely(q.x,q.z))continue;
  for(let j=0;j<6;j++){
   const n=k+j*53,phi=j*2.399963+R(n),dx=Math.cos(phi),dz=Math.sin(phi),w=.015+.019*R(n+7),h=.09+.28*R(n+2),lean=.07+.17*R(n+11);
   const c=grass.clone().lerp(C('#a49763'),.61*R(n+12)).multiplyScalar(.85+.28*R(n+19));
   const A=V(q.x-dz*w,q.w,q.z+dx*w),B=V(q.x+dz*w,q.w,q.z-dx*w),tip=V(q.x+dx*lean,q.w+h,q.z+dz*lean),W=V(q.x+dx*lean*.46,q.w+h*.54,q.z+dz*lean*.46);
   const l=W.clone().add(V(-dz*w*.77,0,dx*w*.77)),r=W.clone().add(V(dz*w*.77,0,-dx*w*.77));
   for(const v of [A,B,l,B,r,l,l,r,tip]){leaves.push(...v.toArray());colors2.push(...c.toArray());}
  }
  tussocks++;
 }
 if(toeCells<350||flags<44||plinthBlocks<26||supports.length<26||floor.length<12)throw Error('Park landing does not follow the source support '+[p.name,toeCells,flags,plinthBlocks]);
 const geometry=(a,b)=>new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(a,3)).setAttribute('color',new T.Float32BufferAttribute(b,3));
 const mesh=(geo,doubleSide)=>{geo.computeVertexNormals();const o=new T.Mesh(geo,new T.MeshStandardMaterial({side:doubleSide?T.DoubleSide:T.FrontSide,vertexColors:true,roughness:.97}));o.receiveShadow=true;return o;};
 return {meshes:[mesh(geometry(pos,colors),true),mesh(geometry(leaves,colors2),true)],proof:{name:p.name,side:p.side,flags,plinthBlocks,toeCells,tussocks,rejected,supports,floor,protectedHalfWidth:keep}};
}
export function joinParkCurtainLandings({scene,floorY}){
 const d=drafter(),root=new T.Group(),sections=[];
 root.name='Park Gate curtain footing and shaped exterior landings';
 for(const p of sides){const q=land(d,{p,floorY});root.add(...q.meshes);sections.push(q.proof);}
 const batches=d.attach(root);scene.add(root);
 const fan=fitThresholdSeams({scene,floorY},aprons);
 return {sections,batches,fan,sourceGeometryUnchanged:true,nativeCollisionUnchanged:true,protectedHalfWidth:keep};
}
