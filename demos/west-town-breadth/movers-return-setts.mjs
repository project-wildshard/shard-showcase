import * as T from 'three';
import {drafter,surf} from './rebuilt-block.mjs';
import {fitStoneToGround,chippedCorners} from './market-aprons.mjs';

const r=k=>{const q=Math.sin(k*51.911+.145)*52815.41;return q-Math.floor(q);};
const C=v=>new T.Color(v);
const strips=[
 {name:'wheelwright north passage',x0:-111.30,x1:-98.72,z0:-47.60,z1:-45.145,s:14},
 {name:'sailmaker south passage',x0:-91.78,x1:-80.30,z0:-35.58,z1:-33.11,s:19},
];

const mouths=[
 {name:'wheelwright passage to rope loft sill',x0:-105.938,x1:-98.722,z0:-48.82,z1:-47.601,s:112,n:4,min:35},
 {name:'sailmaker passage to market wall',x0:-91.776,x1:-80.302,z0:-33.109,z1:-31.662,s:123,n:5,min:78},
 {name:'south cartway to market crossing',x0:-98.18,x1:-91.78,z0:-34.097,z1:-30.745,s:119,n:11,min:80}
];

export function layMoversReturns({scene,floorY,meetMouths=false}){
 const d=drafter(),sections=[];
 for(const q of (meetMouths?[...strips,...mouths]:strips)){
  const known=new Map(),support=[];
  const at=(x,z)=>{
   const id=x.toFixed(4)+'/'+z.toFixed(4);
   if(!known.has(id)){
    const y=floorY(x,z);
    known.set(id,y!==null&&y>=-.08&&y<=.16?y:null);
   }
   return known.get(id);
  };
  for(let i=0;i<=20;i++)for(let j=0;j<3;j++){
   const x=q.x0+(q.x1-q.x0)*i/20,z=q.z0+(q.z1-q.z0)*(.14+j*.35),y=at(x,z);
   if(y!==null)support.push([x,y,z]);
  }
  const soil=C('#737268'),set=C('#938c7b'),band=C('#9c9580');
  let bed=0,stones=0,rejected=0;
  // Each bed quad and individual stone has original ground at all corners.
  for(let j=0;j<10;j++)for(let i=0;i<28;i++){
   const x1=q.x0+(q.x1-q.x0)*i/28,x2=q.x0+(q.x1-q.x0)*(i+1)/28;
   const z1=q.z0+(q.z1-q.z0)*j/10,z2=q.z0+(q.z1-q.z0)*(j+1)/10;
   const corners=[[x1,z1],[x2,z1],[x1,z2],[x2,z2]],h=corners.map(p=>at(...p));
   if(h.some(a=>a===null)||Math.max(...h)-Math.min(...h)>.058)continue;
   d.add('road',surf(corners.flatMap(([x,z],k)=>[x,h[k]+.005,z]),[0,2,1,1,2,3]),soil.clone().multiplyScalar(.92+.19*r(q.s+i*59+j)),null,.02);bed++;
  }
  const n=q.n??8;
  for(let j=0;j<n;j++){
   const a=q.z0+(q.z1-q.z0)*j/n,b=q.z0+(q.z1-q.z0)*(j+1)/n,edge=j===0||j===n-1;
   let x=q.x0+.012;
   for(let i=0;x<q.x1-.12;i++){
    const seed=q.s*310+i*79+j*17;
    const w=(edge?.59:.39)+r(seed)*.24+(i===0&&j%2?.15:0),e=Math.min(q.x1-.009,x+w);
    const v=.012*Math.sin(x*1.7+j);
    const tint=set.clone().lerp(edge?band:soil,edge?.6:.23+.22*r(seed+57)).multiplyScalar(.82+.32*r(seed+557));
    if(fitStoneToGround(d,chippedCorners(x+.009,e-.009,a+.013+v,b-.013+v,seed),at,(j===3?.016:.021)+.008*r(seed+87),tint,seed))stones++;else rejected++;
    x=e+.008;
   }
  }
  if(stones<(q.min??105)||bed<185||support.length<49)throw Error('Missing service-lane support '+[q.name,stones,bed,support.length]);
  sections.push({lot:q.s,name:q.name,bounds:[q.x0,q.z0,q.x1,q.z1],bed,stones,rejected,originalSupports:support,maxRaise:.032});
 }
 const g=new T.Group();g.name='Joined Movers supply passages with fitted small stone setts';
 const batches=d.attach(g);scene.add(g);
 return {sections,batches,visualOnly:true,nativeCollisionChanged:false};
}
