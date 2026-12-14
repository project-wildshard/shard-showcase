import * as T from 'three';
import {TILE,SEED,WATER,hash,noise,land,renderedHeight} from './world.mjs';
import {brasswater,brasswaterRadius,brasswaterWorld} from './brasswater-basin.mjs';
const V=(a,b,c)=>new T.Vector3(a,b,c),C=s=>new T.Color(s),tau=Math.PI*2;
const wood=[C('#73614a'),C('#9a896d'),C('#625744'),C('#ab9471'),C('#78705a')];
const leaf=[C('#3c6542'),C('#507443'),C('#6d8751'),C('#415b40'),C('#9e9c5b'),C('#667d4a')];
const frondMat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.89});
const barkMat=new T.MeshStandardMaterial({vertexColors:true,roughness:.94});
const clock={value:0};
export function oasisBreeze(t){clock.value=t;}
frondMat.onBeforeCompile=s=>{
 s.uniforms.palmClock=clock;
 s.vertexShader='uniform float palmClock;\n'+s.vertexShader.replace('#include <begin_vertex>',`
 #include <begin_vertex>
 #ifdef USE_INSTANCING
  float root=instanceMatrix[3].x*.052+instanceMatrix[3].z*.066;
  float top=smoothstep(3.2,8.5,transformed.y);
  transformed.x+=sin(root+palmClock*1.22)*.23*top;
  transformed.z+=cos(root+palmClock*.87)*.17*top;
 #endif`);
};
frondMat.customProgramCacheKey=()=>'brasswater-palm-sway1';
function mesh(){
 const P=[],C=[],I=[];
 return {
  p(v,t){const k=P.length/3;P.push(...v.toArray());C.push(...t.toArray());return k;},
  t(a,b,c){I.push(a,b,c);},
  q(a,b,c,d){I.push(a,b,c,a,c,d);},
  bake(){
   const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('color',new T.Float32BufferAttribute(C,3)).setIndex(I);
   g.computeVertexNormals();g.computeBoundingSphere();return g;
  }
 };
}
function blade(g,p,down,length,width,c,seed){
 const out=V(down.x,.08,down.z),side=V(-out.z,.1,out.x).normalize(),samples=4;let last=[];
 for(let j=0;j<=samples;j++){
  const t=j/samples,x=p.clone().addScaledVector(out,t*length);
  x.y-=length*(.24*t+.23*t*t);const w=width*Math.pow(Math.sin(Math.PI*.98*t),.79)+.0019,tint=c.clone().multiplyScalar(.77+.36*t+.14*hash(j,seed,SEED+3177));
  const a=g.p(x.clone().addScaledVector(side,-w),tint),m=g.p(x.clone().add(V(0,w*.28,0)),tint.clone().multiplyScalar(1.16)),b=g.p(x.clone().addScaledVector(side,w),tint);
  if(j){g.q(last[0],last[1],m,a);g.q(last[1],last[2],b,m);}
  last=[a,m,b];
 }
}
function palm(kind,detailed){
 const bark=mesh(),leaves=mesh(),seed=9735+kind*731,high=7.62+1.1*kind,N=detailed?32:17,sides=detailed?14:8;
 const x0=(hash(kind,9,SEED+3179)-.49)*2.36,z0=(hash(kind,83,SEED+3181)-.51)*1.82;
 function spine(t){return V(x0*t*t+.15*Math.sin(t*Math.PI),high*t,z0*t*t-.19*Math.sin(t*Math.PI));}
 let last=[];
 for(let j=0;j<=N;j++){
  const t=j/N,base=spine(t),row=[],r=.247-.066*t+.19*Math.exp(-t*15);
  for(let i=0;i<sides;i++){
   const a=i/sides*tau,wr=r*(.90+.21*hash(i,j>>1,SEED+3184))*(1.+.10*Math.sin(j*2.73+Math.sin(a*4.3)*.67));
   const y=base.y+.047*Math.sin(a*4.6+j*.72),tone=wood[i%wood.length].clone().multiplyScalar(.82+.29*hash(i,j,seed+4));
   row.push(bark.p(V(base.x+wr*Math.cos(a),y,base.z+wr*Math.sin(a)),tone));
   if(j&&i)bark.q(last[i-1],last[i],row[i],row[i-1]);
  }
  if(j)bark.q(last[sides-1],last[0],row[0],row[sides-1]);
  last=row;
 }
 const h=spine(1),nFrond=detailed?13:9;
 for(let i=0;i<nFrond;i++){
  const a=i*2.399963+kind*.4+.32*hash(i,seed,SEED+3188),di=V(Math.cos(a),0,Math.sin(a)),rt=V(-di.z,0,di.x);
  const T=hash(i,seed,SEED+3189),long=2.26+2.71*T,lift=.67+2.43*(i%4/4)+.43*hash(i,seed,SEED+3191),bend=.42+1.64*hash(seed,i,SEED+3192);
  const ground=h.clone().add(V(.10*Math.sin(a*.7),-.28+.47*hash(i,seed,SEED+3194),.08*Math.cos(a*.7)));
  function tip(t){
   return ground.clone().addScaledVector(di,long*(t*.88+.12*t*t)).add(V(.18*t*t,lift*Math.sin(t*3.2)-bend*t*t,.15*Math.sin(t*4.3)));
  }
  const stems=detailed?11:7,segments=detailed?17:10;
  let past=[];
  for(let j=0;j<=stems;j++){
   const t=j/stems,p=tip(t),wide=(1.-t)*.047+.007,c=leaf[i%6].clone().multiplyScalar(.83+.32*t);
   const r=[leaves.p(p.clone().addScaledVector(rt,wide),c),leaves.p(p.clone().addScaledVector(rt,-wide),c.clone().multiplyScalar(1.13))];
   if(j)leaves.q(past[0],r[0],r[1],past[1]);past=r;
  }
  for(let j=1;j<=segments;j++){
   const t=j/(segments+1),p=tip(t),k=hash(i*121+j,seed,SEED+3197);
   const spread=(.46+1.32*Math.sin(Math.PI*t))*(1.29-.83*t),w=(.06+.08*k)*(1.13-.49*t);
   for(const side of [-1,1]){
    const out=rt.clone().multiplyScalar(side*.79).addScaledVector(di,.27+.59*t).normalize();
    blade(leaves,p.clone().add(V(0,.034*k,0)),out,spread*(.65+.43*k),w,leaf[(i+j+seed)%leaf.length],i*73+j);
   }
  }
 }
 return [bark.bake(),leaves.bake()];
}
const stock=Array.from({length:4},(_,k)=>[palm(k,false),palm(k,true)]);
export function buildBrasswaterPalms(tx,tz,n,ring,ground=null){
 const root=new T.Group(),counts=[0,0,0,0];
 if(ring>3||brasswaterRadius((tx+.5)*TILE,(tz+.5)*TILE)<.02)return {root,total:0};
 const seat=ground??((x,z)=>renderedHeight(tx,tz,x,z,n)),N=23,groups=[[],[],[],[]];
 for(let i=0;i<N;i++)for(let j=0;j<N;j++){
  const I=tx*N+i,J=tz*N+j,
  x=(tx+(i+.07+.84*hash(I,J,SEED+3201))/N)*TILE,z=(tz+(j+.09+.81*hash(I,J,SEED+3203))/N)*TILE;
  const p=land(x,z),g=seat(x,z),edge=p.oasisShore;
  if(p.oasis<.12||edge<.52||edge>1.17||g<WATER+.52||g>WATER+20.1)continue;
  const grd=Math.max(Math.abs(seat(x+1.8,z)-g),Math.abs(seat(x,z+1.8)-g));if(grd>.87)continue;
  const nc=noise(x*.0137-8.07,z*.0143+15.53,SEED+3207),s=hash(I,J,SEED+3217);
  if(s>(.28+.29*nc)*p.oasis||nc<.32)continue;
  const k=Math.floor(hash(J,I,SEED+3218)*4);
  groups[k].push({x,z,g,s:.56+s*1.67+.39*hash(I,J,SEED+3219),a:hash(I,J,SEED+3221)*tau,select:hash(I,J,SEED+3223)});
 }
 const m=new T.Matrix4(),q=new T.Quaternion(),up=V(0,1,0),ready=ring===0?1:0;
 for(const [j,s] of groups.entries()){
  s.sort((a,b)=>a.select-b.select);s.splice(ring===0?18:11);
  if(!s.length)continue;
  counts[j]=s.length;
  for(const [idx,geometry] of stock[j][ready].entries()){
   const can=new T.InstancedMesh(geometry,idx?frondMat:barkMat,s.length);
   for(const [i,a] of s.entries()){
    q.setFromAxisAngle(up,a.a);
    m.compose(V(a.x-tx*TILE,a.g-.115,a.z-tz*TILE),q,V(a.s*.96,a.s,a.s*.96));
    can.setMatrixAt(i,m);
   }
   can.receiveShadow=true;can.castShadow=ring===0;can.computeBoundingSphere();root.add(can);
  }
 }
 return {root,total:counts.reduce((a,b)=>a+b,0)};
}
