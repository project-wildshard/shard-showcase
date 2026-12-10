import * as T from 'three';
import {drafter,surf} from './rebuilt-block.mjs';
import {chippedCorners,fitStoneToGround} from './market-aprons.mjs';
const R=k=>{const n=Math.sin(k*67.181+.755)*43271.71;return n-Math.floor(n);};
const C=s=>new T.Color(s);
const courts=[
 {lot:3,name:'Mercers’ service court',x0:-92.19,x1:-88.77,z0:-17.57,z1:-6.37,stone:'#a4967d',joint:'#7e7465',seam:-90.89,s:.25},
 {lot:5,name:'Weigh house delivery court',x0:-104.28,x1:-100.87,z0:5.96,z1:18.59,stone:'#a39377',joint:'#80705f',seam:-102.85,s:.52}
];

export function groundLeaseWorkCourts({scene,floorY}){
 const d=drafter(),root=new T.Group(),results=[];
 root.name='Setts and shallow water lines in two vacant shop delivery courts';
 for(const p of courts){
  const color=C(p.stone),bed=C(p.joint),cache=new Map(),samples=[];
  const read=(x,z)=>{
   if(x<p.x0||x>p.x1||z<p.z0||z>p.z1)return null;
   const k=x.toFixed(4)+'/'+z.toFixed(4);
   if(!cache.has(k)){
    const y=floorY(x,z);cache.set(k,y!==null&&y>=-.07&&y<=.177?y:null);
   }
   return cache.get(k);
  };
  const offset=z=>.11*Math.sin(z*.72+p.lot)+.057*Math.cos(z*1.61);
  let tiles=0,bedding=0,seam=0,skipped=0;
  for(let z=p.z0+.016,j=0;z<p.z1-.085;j++){
   const key=p.lot*561+j*327,end=Math.min(p.z1-.015,z+.27+p.s*R(key)),m=(z+end)/2,n=p.seam+offset(m);
   const taper=.22*(1-T.MathUtils.smoothstep(Math.min(m-p.z0,p.z1-m),0,.68));
   const start=p.x0+.016+taper,stop=p.x1-.028-taper;
   const courses=[[start,n-.122],[n-.122,n+.113],[n+.113,stop]];
   for(const [i,[l,h]] of courses.entries()){
    for(let a=l,k=0;a<h-.055;k++){
     const tag=key+i*883+k*310,x=Math.min(h,i===1?h:a+.28+.55*R(tag)+(j%2&&k===0?.15:0));
     const v=[[a,z],[x,z],[a,end],[x,end]],y=v.map(([u,t])=>read(u,t));
     if(y.some(y=>y===null)||Math.max(...y)-Math.min(...y)>.058){skipped++;a=x;continue;}
     d.add('road',surf(v.flatMap(([x,z],i)=>[x,y[i]+.008,z]),[0,2,1,1,2,3]),bed.clone().lerp(color,.05+.26*R(tag+40)),null,.016);bedding++;
     const c=color.clone().lerp(bed,i===1?.55:.14+.29*R(tag+49)).multiplyScalar(.85+.28*R(tag+11));
     const corners=chippedCorners(a+.012,x-.011,z+.013,end-.012,tag);
     const good=fitStoneToGround(d,corners,read,i===1?.016:.023+.008*R(tag+87),c,tag,i===1?'limestone':'road');
     if(good){if(i===1)seam++;else tiles++;}
     a=x;
    }
   }
   if(j%3===0)for(const x of [start+.11,n,stop-.11]){
    const h=read(x,m);if(h!==null)samples.push([x,h,m]);
   }
   z=end;
  }
  if(tiles<70||seam<10||samples.length<15)throw Error('Lease footway fails visible original support: '+[p.lot,tiles,seam,samples.length]);
  results.push({lot:p.lot,name:p.name,tiles,bedding,seam,skipped,samples,bounds:[p.x0,p.x1,p.z0,p.z1]});
 }
 const batches=d.attach(root);scene.add(root);
 return {results,batches,maxRise:.034,visualOnly:true,nativeFoundationChanged:false,nativeCollisionChanged:false};
}
