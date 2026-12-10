import * as T from 'three';
import {drafter,surf} from './rebuilt-block.mjs';
import {chippedCorners,fitStoneToGround} from './market-aprons.mjs';

const mix=T.MathUtils.lerp, C=x=>new T.Color(x);
const rng=k=>{const u=Math.sin(k*91.173+.413)*57381.091;return u-Math.floor(u);};
// A fitted strip is parameterized along the direction of travel. Exposed
// ends widen or pinch naturally rather than reading as a rectangular patch.
export function fitThresholdSeams({scene,floorY},sections){
 const d=drafter(),root=new T.Group(),results=[];
 root.name='Repair threshold seams and bare verge junctions on existing streets';
 for(const p of sections){
  const base=C(p.base),grout=C(p.grout),edge=C(p.edge),measured=[],cache=new Map();
  const [start,end]=p.length,span=end-start;
  let maxVisibleLift=0;
  const original=(x,z)=>{
   const k=x.toFixed(4)+'/'+z.toFixed(4);
   if(!cache.has(k)){const y=floorY(x,z);cache.set(k,y!==null&&y>=-.085&&y<=.223?y:null);}
   return cache.get(k);
  };
  const world=(u,v)=>p.axis==='x'?[v,u]:[u,v];
  const at=(x,z)=>{
   const y=original(x,z);if(y===null)return null;
   if(!p.grade)return y;
   const v=p.axis==='x'?x:z,f=T.MathUtils.clamp((v-start)/span,0,1);
   const level=mix(p.grade[0],p.grade[1],f)+.004*Math.cos((x+95)*.68);
   if(Math.abs(y-level)>.085)return null;
   return level;
  };
  let flags=0,drain=0,missing=0,sheets=0;
  for(let v=start,i=0;v<end-.087;i++){
   const k=p.seed+i*1373,next=Math.min(end,v+p.step*(.74+.57*rng(k))),m=(v+next)*.5,f=(m-start)/span;
   const wiggle=(p.edgeWiggle??1)*(.040*Math.sin(m*.85+p.seed)+.022*Math.sin(m*3.30));
   const a=mix(p.first[0],p.last[0],f)+wiggle,b=mix(p.first[1],p.last[1],f)+wiggle*.43;
   const line=p.line;
   const outlet=line===0?a+.18:b-.18;
   const courses=line===null?[[a,b,false]]:line===0?[[a,outlet,true],[outlet,b,false]]:[[a,outlet,false],[outlet,b,true]];
   for(const [j,[lo,hi,gutter]] of courses.entries()){
    for(let u=lo,n=0;u<hi-.065;n++){
     const h=k+j*773+n*101,stop=Math.min(hi,gutter?hi:u+.30+.41*rng(h)+(i%2&&n===0?.14:0));
     const c=world(u,v),e=world(stop,next),x0=Math.min(c[0],e[0]),x1=Math.max(c[0],e[0]),z0=Math.min(c[1],e[1]),z1=Math.max(c[1],e[1]);
     const cell=[[x0,z0],[x1,z0],[x0,z1],[x1,z1]],ys=cell.map(y=>at(...y));
     if(ys.some(y=>y===null)||Math.max(...ys)-Math.min(...ys)>.065){missing++;u=stop;continue;}
     d.add('road',surf(cell.flatMap(([x,z],n)=>[x,ys[n]+.007,z]),[0,2,1,1,2,3]),grout.clone().multiplyScalar(.91+.14*rng(h+18)),null,.015);
     sheets++;
     const l=mix(p.low,p.high,.44+.21*Math.sin(f*7.4)+.34*rng(h+97))*(gutter?.85:1),height=gutter?.016:l;
     const tone=(gutter?edge:base).clone().lerp(grout,.08+.26*rng(h+62)+(gutter?.33:0)).multiplyScalar(.84+.28*rng(h+10));
     maxVisibleLift=Math.max(maxVisibleLift,...cell.map(([x,z],i)=>ys[i]+height+.003-original(x,z)));
     if(fitStoneToGround(d,chippedCorners(x0+.011,x1-.012,z0+.013,z1-.011,h),at,height,tone,h,gutter?'limestone':'road')){
      if(gutter)drain++;else flags++;
      if(i%(p.proofStride??4)===1&&n%2===0){const [x,z]=world((u+stop)*.5,m);measured.push([x,original(x,z),z]);}
     }else missing++;
     u=stop;
    }
   }
   v=next;
  }
  if(flags<p.min||sheets<p.min||measured.length<5||maxVisibleLift>(p.permittedLift??.060))throw Error('Insufficient original support for '+p.id+': '+[flags,sheets,measured.length]);
  results.push({id:p.id,flags,drain,missing,measured,sheets,section:p,maxVisibleLift});
 }
 const batches=d.attach(root);scene.add(root);
 return {results,batches,visualOnly:true,nativeFloorChanged:false,nativeCollisionChanged:false,overheadAdded:false};
}
