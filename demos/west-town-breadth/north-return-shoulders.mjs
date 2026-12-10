import * as T from 'three';
import {drafter,surf} from './rebuilt-block.mjs';
import {chippedCorners,fitStoneToGround} from './market-aprons.mjs';
const C=x=>new T.Color(x);
const r=k=>{const a=Math.sin(k*13.8861+8.16)*49731.2307;return a-Math.floor(a);};
const entries=[
 {id:15,name:'South delivery alley',axis:'x',l:-47.79,h:-45.205,a:-91.49,b:-79.78,on:-1,tone:'#9a907b',bed:'#746b5b'},
];
export function paveNorthReturnShoulders({scene,floorY}){
 const d=drafter(),root=new T.Group(),details=[];
 root.name='North Ward lot 15 south delivery alley and fitted threshing stones';
 for(const p of entries){
  const earth=C(p.bed),setts=C(p.tone), known=new Map(),samples=[];
  const point=(x,z)=>p.axis==='x'?[z,x]:[x,z];
  const ground=(x,z)=>floorY(...point(x,z));
  const patchTurn=p.axis==='x'?new T.Matrix4().set(0,0,1,0, 0,1,0,0, 1,0,0,0, 0,0,0,1):null;
  const bridge={add(mode,g,tint,t,spread){
   if(patchTurn){
    // Reflection reverses the winding. Correct it before batching.
    g.applyMatrix4(patchTurn);
    const i=g.index;
    for(let j=0;j<i.count;j+=3){const a=i.getX(j+1);i.setX(j+1,i.getX(j+2));i.setX(j+2,a);}
    g.computeVertexNormals();
   }
   d.add(mode,g,tint,t,spread);
  }};
  const get=(x,z)=>{
   if(x<p.l||x>p.h||z<p.a||z>p.b)return null;
   const k=x.toFixed(4)+'/'+z.toFixed(4);
   if(!known.has(k)){
    const y=ground(x,z);known.set(k,y!==null&&y>=-.08&&y<=.19?y:null);
   }
   return known.get(k);
  };
  let stones=0,mortar=0,curb=0;
  for(let z=p.a+.019,n=0;z<p.b-.133;n++){
   const k=p.id*347+n*971,to=Math.min(p.b-.019,z+.32+r(k)*.28),m=(z+to)*.5;
   const wav=.074*Math.cos(m*1.32+p.id);
   const taper=.09*(1-T.MathUtils.smoothstep(Math.min(m-p.a,p.b-m),0,.79));
   const L=p.l+.017+(p.on===1?taper:0),H=p.h-.017-(p.on===-1?taper:0);
   const curbAt=p.on===1?L+.18+wav:H-.18+wav;
   const a=p.on===1?curbAt:L,b=p.on===1?H:curbAt;
   const span=Array.from({length:6},(_,i)=>T.MathUtils.lerp(a,b,i/5)+(i>0&&i<5?.118*(r(k*5+i*77)-.5):0));
   const edges=p.on===1?[L,...span]:[...span,H];
   for(let i=0;i<edges.length-1;i++){
    const [a,b]=edges.slice(i,i+2), corners=[[a,z],[b,z],[a,to],[b,to]],ys=corners.map(([x,z])=>get(x,z));
    if(ys.some(y=>y===null)||Math.max(...ys)-Math.min(...ys)>.07)continue;
    bridge.add('road',surf(corners.flatMap(([x,z],j)=>[x,ys[j]+.009,z]),[0,2,1,1,2,3]),earth.clone().lerp(setts,.11+r(k+i*421)*.32),null,.016);mortar++;
    const kerb=p.on===1?i===0:i===edges.length-2;
    if(fitStoneToGround(bridge,chippedCorners(a+.013,b-.010,z+.013,to-.012,k+i*17),get,kerb?.025:.021+r(k+i)*.009,
     setts.clone().lerp(earth,kerb?.47:.08+.36*r(k+i*47)).multiplyScalar(.89+.21*r(k+i*91)),k+i*31,'road')){
     if(kerb)curb++;
     else stones++;
    }
   }
   if(n%3===0)for(const x of [L+.052,(L+H)/2,H-.054]){
    const y=get(x,m);if(y!==null)samples.push([point(x,m)[0],y,point(x,m)[1]]);
   }
   z=to;
  }
  if(stones<(p.axis==='x'?70:38)||mortar<(p.axis==='x'?80:53)||curb<11||samples.length<15)throw Error('North return needs stronger original floor fit '+[p.id,stones,mortar,curb,samples.length]);
  details.push({id:p.id,name:p.name,stones,mortar,curb,samples,axis:p.axis,bounds:[p.l,p.h,p.a,p.b]});
 }
 const batches=d.attach(root);scene.add(root);
 return {details,batches,nativeCollisionChanged:false,nativeFloorChanged:false,maximumVisibleRaise:.034,visualOnly:true};
}
