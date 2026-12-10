import * as T from 'three';
import {drafter,surf} from './rebuilt-block.mjs';
import {chippedCorners,fitStoneToGround} from './market-aprons.mjs';
const u=n=>{const x=Math.sin(n*21.97+63.15)*57874.93;return x-Math.floor(x);};
const C=h=>new T.Color(h);
const from=-131.63,to=-113.08;
export function finishWestGateCarriageway({scene,floorY}){
 const d=drafter(),road=C('#8e8370'),edge=C('#958773'),mortar=C('#69635a'),tone=C('#a69881'),proof=[],cache=new Map();
 let flags=0,slabs=0,bed=0,skipped=0,max=0;
 const source=(x,z)=>{
  const k=x.toFixed(5)+'/'+z.toFixed(5);
  if(!cache.has(k)){
   const y=floorY(x,z);cache.set(k,y!==null&&y>-.087&&y<.23?y:null);
  }
  return cache.get(k);
 };
 // Feather both ends so the previous road continues naturally beneath
 // the outermost chipped stones. Source origin and width never move.
 const motion=(x,z)=>T.MathUtils.smoothstep(x,from,from+1.72)*(1-T.MathUtils.smoothstep(x,to-1.64,to))
   *(1-T.MathUtils.smoothstep(Math.abs(z),3.81,4.31));
 const padded=(x,z)=>{const a=source(x,z);return a===null?null:a+.006+.011*motion(x,z);};
 for(let x=from,i=0;x<to-.093;i++){
  const a=i*293.1,next=Math.min(to,x+.39+.32*u(a)),mid=(x+next)*.5;
  for(let z=-4.31,j=0;z<4.31-.083;j++){
   const k=a+j*87+19,step=(Math.abs(z)>3.61?.43:.31)+.19*u(k);
   const right=Math.min(4.31,z+step),m=(z+right)*.5;
   const b=[[x,z],[next,z],[x,right],[next,right]],ys=b.map(([x,z])=>source(x,z));
   if(ys.some(y=>y===null)||Math.max(...ys)-Math.min(...ys)>.069){z=right;skipped++;continue;}
   const pad=motion(mid,m);
   // Inner carriage track is smoother and warmer than the outer foot
   // flags. Worn rims and coarse joints are finessed by real geometry.
   const track=Math.exp(-Math.pow((Math.abs(m)-1.18)/.41,2)),verge=Math.abs(m)>3.66;
   if(pad>.11||u(k+17)<pad*2.7){
    const fill=mortar.clone().lerp(road,1-pad*.62).multiplyScalar(.94+.13*u(k+102));
    d.add('road',surf(b.flatMap(([x,z],v)=>[x,ys[v]+.004+.0105*motion(x,z),z]),[0,2,1,1,2,3]),fill,null,.012);bed++;
   }
   if(pad>.24||u(k+10)<pad*1.32){
    const lift=(.016+(verge?.007:.005)*u(k+139))*pad+.003;
    const t=(verge?edge:road).clone().lerp(tone,.16+.22*u(k+109)+track*.31).multiplyScalar(.89+.23*u(k+31));
    if(fitStoneToGround(d,chippedCorners(x+.010,next-.012,z+.013,right-.012,k),padded,lift,t,k,verge?'limestone':'road')){
     if(verge)slabs++;else flags++;
     max=Math.max(max,lift+.017);
    }
   }
   if(i%6===0&&j%4===0)proof.push([mid,source(mid,m),m]);
   z=right;
  }
  x=next;
 }
 const root=new T.Group();root.name='West Gate wheel-worn limestone carriageway';
 const triangles=d.attach(root);scene.add(root);
 if(flags<465||slabs<38||proof.length<25||max>.043)throw Error('Short original West gate carriageway support '+JSON.stringify([flags,slabs,proof.length,max]));
 return {flags,slabs,bed,proof,skipped,maxVisualHeight:max,originalGateWidth:12,sourceCollisionChanged:false,sourceGroundChanged:false,triangles};
}
