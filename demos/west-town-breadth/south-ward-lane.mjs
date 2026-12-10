import * as T from 'three';
import {drafter,surf} from './rebuilt-block.mjs';
import {fitStoneToGround,chippedCorners} from './market-aprons.mjs';

const C=s=>new T.Color(s);
const R=i=>{const n=Math.sin(i*.3483+13.77)*39621.671;return n-Math.floor(n);};
const limits={west:-63.95,east:-60.055,north:47.63,south:58.98};
const sod=['#777563','#777766','#837964','#92846c','#6e6c5e','#857d69'].map(C);
export function fitSouthWardLane({scene,floorY}){
 const d=drafter(),originalFloor=[],cache=new Map();
 const yAt=(x,z)=>{
  if(x<limits.west||x>limits.east||z<limits.north||z>limits.south)return null;
  const k=x.toFixed(4)+'/'+z.toFixed(4);
  if(!cache.has(k)){
   const a=floorY(x,z);cache.set(k,a!==null&&a>-.08&&a<.20?a:null);
  }
  return cache.get(k);
 };
 for(let i=0;i<=36;i++){
  const z=limits.north+(limits.south-limits.north)*i/36;
  for(const x of [-63.13,-62.08,-61.01]){
   const y=yAt(x,z);if(y===null)throw Error('No original South Ward lane floor '+[x,z]);originalFloor.push([x,y,z]);
  }
 }
 // A continuous grit/mortar bed ties the stones, gutter and shoulders to
 // the underlying surface; the original tan texture no longer reads as
 // wide, disconnected stripes between individual stone meshes.
 let bedPatches=0;
 const zones=18,strips=10;
 for(let j=0;j<zones;j++){
  const z0=limits.north+.009+(limits.south-limits.north-.018)*j/zones;
  const z1=limits.north+.009+(limits.south-limits.north-.018)*(j+1)/zones;
  for(let i=0;i<strips;i++){
   const x0=limits.west+.006+(limits.east-limits.west-.012)*i/strips;
   const x1=limits.west+.006+(limits.east-limits.west-.012)*(i+1)/strips;
   const poly=[[x0,z0],[x1,z0],[x0,z1],[x1,z1]];
   const ys=poly.map(([x,z])=>yAt(x,z));
   if(ys.some(y=>y===null)||Math.max(...ys)-Math.min(...ys)>.030)continue;
   const verts=poly.flatMap(([x,z],k)=>[x,ys[k]+.0055,z]);
   const off=Math.min(i,strips-1-i),c=C('#7e7765').lerp(C('#716e61'),Math.min(1,off*.36));
   c.multiplyScalar(.914+.098*R(j*139+i));
   d.add('road',surf(verts,[0,2,1,1,2,3]),c,null,.020);
   bedPatches++;
  }
 }
 if(bedPatches<165)throw Error('Too little continuous underlying South Ward bed '+bedPatches);
 let setts=0,edging=0,drains=0,rejected=0;
 const chip=(x0,x1,z0,z1,k,h,c,mode)=>fitStoneToGround(d,chippedCorners(x0,x1,z0,z1,k),yAt,h,c,k,mode);
 for(let z=limits.north+.047,i=0;z<limits.south-.149;i++){
  const a=i*317,k=Math.min(limits.south-.037,z+.195+.208*R(a+19)),mid=(z+k)/2;
  const west=limits.west+.23+.12*Math.sin(mid*1.33),east=limits.east-.34+.046*Math.sin(mid+1.42);
  const divide=east-.289-.036*Math.sin(mid*1.28);
  for(let x=west,j=0;x<divide-.08;j++){
   const seed=a+j*107,e=Math.min(divide,x+.227+.31*R(seed+4));
   const moss=.10+.24*Math.max(0,Math.sin(mid*.875+x*.624))*Math.max(0,1-Math.abs(x+62.214)*.52);
   const tone=sod[Math.floor(R(seed+28)*sod.length)].clone().lerp(C('#686d51'),moss).multiplyScalar(.80+.24*R(seed+111));
   const slot=z+.009+.017*Math.sin(j*.82+i*.56),end=k-.018+.012*Math.sin(j*.82+(i+1)*.56);
   if(chip(x,e-.015,slot,end,seed,.020+.009*R(seed+41),tone,'road'))setts++;else rejected++;
   x=e+.009;
  }
  for(const [x,ud] of [[Math.max(limits.west+.108,west-.158),-1],[Math.min(limits.east-.105,east+.138),1]]){
   const seed=a+ud*7;
   if(chip(x-.10,x+.097,z+.011,k-.012,seed,.023+.012*R(a+ud),C('#81796a').multiplyScalar(.82+.29*R(a+ud*17)),'limestone'))edging++;
   else rejected++;
  }
  const cap=(i%8===3||i%8===4);
  // Dark inset slits read as drains without changing the underlying collider or tread.
  if(!cap){
   for(let j=0;j<3;j++){
    const x=divide+.033+.074*j;
    if(chip(x,x+.061,z+.012,k-.014,a+j*43,.012,C('#656459').multiplyScalar(.79+.20*R(a+j)),'road'))drains++;else rejected++;
   }
  }else{
   const mid=(z+k)*.5,centre=east-.14,ground=yAt(centre,mid);
   if(ground===null)throw Error('Unsupported South Ward drain');
   for(let j=0;j<7;j++)
    d.box('iron',.219,.016,.021,centre,ground+.018,z+(j+.56)*(k-z)/7,C('#4c5049').multiplyScalar(.90+.15*R(a+j)));
   drains++;
  }
  z=k;
 }
 if(setts<190||edging<58||rejected>6)throw Error('Incomplete South Ward lane setts: '+[setts,edging,rejected]);
 const root=new T.Group();root.name='South Ward lane worn paving and slotted gutter';const batches=d.attach(root);scene.add(root);
 return {limits,originalFloor,setts,edging,drains,bedPatches,rejected,batches,addedAtMostMetres:.036,nativeCollisionChanged:false};
}
