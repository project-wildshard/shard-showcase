import * as T from 'three';
import {drafter,surf} from './rebuilt-block.mjs';
import {chippedCorners,fitStoneToGround} from './market-aprons.mjs';
const R=k=>{const n=Math.sin(k*71.174+.755)*39811.33;return n-Math.floor(n);};
const C=s=>new T.Color(s);
const sections=[
 {id:'west walk to the Range arch',lo:44.07,hi:59.03,inner:2.79,wall:5.81,side:-1},
 {id:'east walk to the Range arch',lo:45.2,hi:59.03,inner:2.82,wall:5.80,side:1},
 {id:'west roadhead stone skirt',lo:61.31,hi:68.79,inner:3.10,wall:5.93,side:-1},
 {id:'east roadhead stone skirt',lo:61.29,hi:68.79,inner:3.09,wall:5.96,side:1}
];
export function fitRangeFootways({scene,floorY}){
 const d=drafter(),root=new T.Group(),items=[];
 root.name='Range Gate lime flags and the worn gutter at the road shoulder';
 const color=C('#a49782'),joint=C('#746c5f'),dark=C('#847967');
 for(const [i,p] of sections.entries()){
  const outside=i>=2,place=u=>-36+u*p.side,read=(x,z)=>{
   const y=floorY(x,z);
   return y!==null&&y>=-.09&&y<.195?y:null;
  };
  let flags=0,gutter=0,skipped=0;const floor=[];
  for(let z=p.lo,j=0;z<p.hi-.07;j++){
   const key=i*537+j*1231,end=Math.min(p.hi,z+.57+.41*R(key)),m=(z+end)*.5;
   const flare=outside?.75*T.MathUtils.smoothstep(m,p.hi-3.5,p.hi):.83*(1-T.MathUtils.smoothstep(m,p.lo,p.lo+2.1));
   const a0=p.inner+.03*Math.sin(m*.83),a1=p.wall-flare;
   const seams=[[a0,a0+.22,'gutter'],[a0+.22,3.91-flare*.17,'flags'],[3.91-flare*.17,5.00-flare*.45,'flags'],[5.0-flare*.45,a1,'flags']];
   for(const [n,[a,b,kind]] of seams.entries()){
    if(b<=a+.12)continue;
    const x=Math.min(place(a),place(b)),v=Math.max(place(a),place(b)),wide=kind==='flags';
    const p4=[[x,z],[v,z],[x,end],[v,end]],h=p4.map(([x,z])=>read(x,z));
    if(h.some(y=>y===null)||Math.max(...h)-Math.min(...h)>.073){skipped++;continue;}
    d.add('road',surf(p4.flatMap(([x,z],k)=>[x,h[k]+.008,z]),[0,2,1,1,2,3]),joint,null,.018);
    const q=key+n*37,chip=chippedCorners(x+.012,v-.012,z+.014,end-.014,q);
    const c=(wide?color:dark).clone().lerp(joint,.10+.27*R(q+83)).multiplyScalar(.84+.25*R(q+7));
    if(fitStoneToGround(d,chip,read,wide?.028+.007*R(q+92):.016,c,q,wide?'limestone':'road')){
     if(wide)flags++;else gutter++;
    }
   }
   if(j%4===0)for(const u of [a0+.11,(a0+a1)/2,a1-.12]){
    const x=place(u),y=read(x,m);if(y!==null)floor.push([x,y,m]);
   }
   z=end;
  }
  if(flags<18||gutter<6||floor.length<6)throw Error('Range footway has insufficient original support: '+p.id+' '+[flags,gutter,floor.length]);
  items.push({section:p.id,flags,gutter,floor,skipped});
 }
 const batches=d.attach(root);scene.add(root);
 return {visualOnly:true,nativeCollisionChanged:false,sourceGroundChanged:false,originalMouthKept:true,maxRise:.038,items,batches};
}
