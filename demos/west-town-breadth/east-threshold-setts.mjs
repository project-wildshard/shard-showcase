import * as T from 'three';
import {drafter,surf} from './rebuilt-block.mjs';
import {fitStoneToGround,chippedCorners} from './market-aprons.mjs';
const R=k=>{const s=Math.sin(k*37.6501+2.71)*42171.313;return s-Math.floor(s);};
const C=x=>new T.Color(x);
const mx=-8.11,mn=-20.91;
export function paveEastThreshold({scene,floorY}){
 const d=drafter(),sections=[];
 const limestone=['#928a78','#a3947a','#9b907c','#908878','#a09a87'].map(C);
 const grout=C('#766d5e'),channel=C('#747365'),gray=C('#939182');
 const inner=x=>3.46+.042*Math.sin((x+12)*1.31);
 const outer=x=>x<=-9.28?7.34:6.045;
 for(const side of [-1,1]){
  const known=new Map(),samples=[];
  const ground=(x,z)=>{
   if(x<mn||x>mx||Math.abs(z)<3.41||Math.abs(z)>outer(x)+.013)return null;
   const k=x.toFixed(4)+'/'+z.toFixed(4);
   if(!known.has(k)){
    const y=floorY(x,z);known.set(k,y!==null&&y>=-.072&&y<=.205?y:null);
   }
   return known.get(k);
  };
  let bedding=0,flags=0,channelStones=0,channels=0,omitted=0;
  const bay=(a,b,k)=>{
   const p=[a,b].flatMap(x=>[0,1,2,3,4].map(j=>[x,side*T.MathUtils.lerp(inner(x),outer(x),j/4)]));
   const h=p.map(([x,z])=>ground(x,z));
   for(let j=0;j<4;j++){
    const ids=[j,j+5,j+1,j+6],y=ids.map(i=>h[i]);
    if(y.some(g=>g===null)||Math.max(...y)-Math.min(...y)>.085)continue;
    const pts=ids.flatMap((i,j)=>[p[i][0],y[j]+.011,p[i][1]]);
    d.add('road',surf(pts,side===1?[0,2,1,1,2,3]:[0,1,2,1,3,2]),grout.clone().lerp(gray,.25+.30*R(k+j)),null,.01);bedding++;
   }
  };
  for(const [lo,hi] of [[mn+.008,-16.015],[-15.99,-9.286],[-9.275,mx-.008]]){
   for(let x=lo,j=0;x<hi-.066;j++){
    const k=719*(side+2)+j*161+lo*631,end=Math.min(hi,x+.425+.275*R(k));
    const m=(x+end)/2, near=inner(m),far=outer(m);
    bay(x,end,k);
    const z1=near+.052,z2=near+.243;
    const form=(a,b,p,q,t)=>chippedCorners(a,b,side>0?p:-q,side>0?q:-p,t);
    const tint=(i)=>limestone[Math.floor(R(k+i*91)*limestone.length)].clone().lerp(gray,.16).multiplyScalar(.90+.15*R(k+i*71));
    if(end-x>.18&&fitStoneToGround(d,form(x+.019,end-.019,z1,z2,k),ground,.024+.007*R(k+11),channel.clone().lerp(gray,.35+.28*R(k)),k,'limestone'))channelStones++;
    const flow=near+.278;
    if(j%8===4&&x< -9.5&&end-x>.4){
     const y=ground(m,side*(flow+.13));
     if(y!==null){
      d.box('iron',end-x-.04,.016,.23,m,y+.022,side*(flow+.13),C('#4a4c44'));
      for(let bar=0;bar<6;bar++)d.box('iron',.037,.015,.21,m+(bar-2.5)*(end-x)*.129,y+.031,side*(flow+.13),C('#717069'));
      channels++;
     }
    }else if(end-x>.2&&fitStoneToGround(d,form(x+.025,end-.025,flow,flow+.246,k+13),ground,.021,tint(13).multiplyScalar(.87),k+13,'road'))channelStones++;
    const start=near+.547, rails=[];
    for(const [lo,hi,n] of [[start,Math.min(5.985,far-.016),4],[6.018,far-.016,3]]) {
     if(hi-lo<.15)continue;
     for(let t=0;t<n;t++)rails.push([T.MathUtils.lerp(lo,hi,t/n),T.MathUtils.lerp(lo,hi,(t+1)/n)]);
    }
    const n=rails.length;
    for(let row=0;row<n;row++){
     const [lo,hi]=rails[row],a=lo+.015,b=hi-.013;
     if(b-a<.105)continue;
     const cols=row%3===0&&end-x>.58?2:1;
     for(let t=0;t<cols;t++){
      const left=x+(end-x)*t/cols+.018,right=x+(end-x)*(t+1)/cols-.016;
      if(right-left<.105)continue;
      if(fitStoneToGround(d,form(left,right,a,b,k+row*117+t*13),ground,.020+.011*R(k+row),tint(row+t),k+row*839))flags++;
      else omitted++;
     }
     if(j%4===0){const z=side*(a+b)/2,y=ground(m,z);if(y!==null)samples.push([m,y,z]);}
    }
    x=end;
   }
  }
  if(flags<80||bedding<50||channelStones<18||channels<2||samples.length<20)throw Error('Unfinished East inner apron: '+[side,flags,bedding,channelStones,channels,samples.length]);
  sections.push({side,flags,bedding,channelStones,channels,omitted,samples,bounds:[mn,mx,3.41,7.34]});
 }
 const root=new T.Group();root.name='East Gate both walk-up shoulders in laid limestone';
 const batches=d.attach(root);scene.add(root);
 return {sections,batches,maxVisibleRaise:.039,nativeCollisionChanged:false,nativeFloorChanged:false,visualOnly:true};
}
