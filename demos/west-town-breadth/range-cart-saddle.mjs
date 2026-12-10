import * as T from 'three';
import {drafter,surf} from './rebuilt-block.mjs';
import {chippedCorners,fitStoneToGround} from './market-aprons.mjs';

const C=s=>new T.Color(s);
const rnd=k=>{const a=Math.sin(38.099+k*113.712)*17387.161;return a-Math.floor(a);};
const head=-36,start=54.3,last=73.56;
export function fitRangeCartSaddle({scene,floorY}){
 const d=drafter(),stone=C('#9b927f'),warm=C('#aaa18a'),wet=C('#6e7267'),bed=C('#7f7767');
 const keys=new Map(),samples=[];
 let worn=0,courses=0,skipped=0,lift=0;
 function source(x,z){
  const k=x.toFixed(4)+'/'+z.toFixed(4);
  if(!keys.has(k)){const y=floorY(x,z);keys.set(k,y!==null&&y>=-.08&&y<=.22?y:null);}
  return keys.get(k);
 }
 const ease=z=>T.MathUtils.smoothstep(z,start,start+1.67)*(1-T.MathUtils.smoothstep(z,last-2.78,last));
 const width=(z)=>T.MathUtils.lerp(2.87,3.18,T.MathUtils.smoothstep(z,59.2,62.8));
 for(let z=start,row=0;z<last-.10;row++){
  const s=row*281,next=Math.min(last,z+.284+.316*rnd(s)),m=(z+next)/2,a=width(m),fade=ease(m);
  const roll=.057*(rnd(s+91)-.5),left=head-a+roll,right=head+a+roll;
  for(let x=left,i=0;x<right-.075;i++){
   const k=s+i*193,nx=Math.min(right,x+.36+.38*rnd(k+391)+(i===0&&row%2?.13:0)),u=(x+nx)/2-head;
   const xy=[[x,z],[nx,z],[x,next],[nx,next]],yy=xy.map(([a,b])=>source(a,b));
   if(yy.some(v=>v===null)||Math.max(...yy)-Math.min(...yy)>.050){skipped++;x=nx;continue;}
   const side=.16+.22*Math.abs(u)/a,track=Math.exp(-((Math.abs(u)-.94)**2)/.275);
   const tint=stone.clone().lerp(warm,side+.29*track).lerp(wet,.13+.29*rnd(k+8)).multiplyScalar(.89+.22*rnd(k+4));
   if(fade>.20||rnd(k+41)<fade*2.5){
    const y0=.006+.013*fade;
    d.add('road',surf(xy.flatMap(([a,b],n)=>[a,yy[n]+y0,b]),[0,2,1,1,2,3]),bed.clone().multiplyScalar(.94+.10*rnd(k)),null,.014);
    courses++;
   }
   if(fade>.20||rnd(k+13)<fade){
    const support=(a,b)=>{const y=source(a,b);return y===null?null:y+.006+.011*ease(b);};
    const raise=.009+(.008+.007*rnd(k+33))*fade;
    if(fitStoneToGround(d,chippedCorners(x+.011,nx-.012,z+.009,next-.011,k),support,raise,tint,k,'road')){
     worn++;lift=Math.max(lift,.017+raise);
    }
   }
   if(row%5===0&&i%3===0)samples.push([head+u,source(head+u,m),m]);
   x=nx;
  }
  z=next;
 }
 if(worn<300||samples.length<28||lift>.042)throw Error('Range cart saddle does not fit source grade '+JSON.stringify([worn,lift,skipped]));
 const root=new T.Group();root.name='Range Gate weathered cart saddle from court to meadow';const batches=d.attach(root);scene.add(root);
 return {worn,courses,skipped,lift,samples,protectedMouth:12,gradeChanged:false,collisionChanged:false,batches};
}
