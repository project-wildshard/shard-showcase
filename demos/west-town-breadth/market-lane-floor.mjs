import * as T from 'three';
import {drafter,surf} from './rebuilt-block.mjs';
import {chippedCorners,fitStoneToGround} from './market-aprons.mjs';

const R=k=>{const u=Math.sin(k*51.39+1.639)*49137.29;return u-Math.floor(u);};
const C=x=>new T.Color(x);
const lanes=[
 {id:'Tinker Rook west work lane',a:-75.17,b:-71.83,z0:-20.52,z1:-5.84,seed:411,limestone:'#9c917d',dark:'#786f5f',drain:-73.47},
 {id:'Arms west work lane',a:-75.15,b:-71.83,z0:5.86,z1:20.53,seed:971,limestone:'#968e79',dark:'#706d5f',drain:-73.17}
];
export function paveMarketWorkLanes({scene,floorY}){
 const root=new T.Group(),d=drafter(),sections=[];
 root.name='Two West Market stone passages tied into the existing walks';
 for(const p of lanes){
  const light=C(p.limestone),grout=C(p.dark),floors=[],known=new Map();
  const get=(x,z)=>{
   if(x<p.a||x>p.b||z<p.z0||z>p.z1)return null;
   const k=x.toFixed(4)+'/'+z.toFixed(4);
   if(!known.has(k)){
    const y=floorY(x,z);known.set(k,y!==null&&y>=-.09&&y<=.186?y:null);
   }
   return known.get(k);
  };
  let stones=0,bed=0,channel=0,skipped=0;
  const limits=(z)=>{
   const offset=(z-p.z0)/(p.z1-p.z0),nudge=.05*Math.sin(z*1.1)+.036*Math.cos(z*.58);
   const taper=.115*(1-T.MathUtils.smoothstep(Math.min(offset,1-offset),0,.13));
   return [p.a+.001+taper+nudge*.20,p.drain+nudge,p.b-.001-taper-nudge*.20];
  };
  for(let z=p.z0+.029,row=0;z<p.z1-.14;row++){
   const k=p.seed+row*619,end=Math.min(p.z1-.017,z+.26+.286*R(k)),cz=(z+end)/2;
   const [l,h,r]=limits(cz);
   const bounds=[l,h-.120,h+.120,r];
   for(let n=0;n<3;n++){
    const a=bounds[n],b=bounds[n+1],cell=[[a,z],[b,z],[a,end],[b,end]],ys=cell.map(p=>get(...p));
    if(ys.some(y=>y===null)||Math.max(...ys)-Math.min(...ys)>.054){skipped++;continue;}
    d.add('road',surf(cell.flatMap(([x,z],i)=>[x,ys[i]+.008,z]),[0,2,1,1,2,3]),
     grout.clone().lerp(light,.16+R(k+n*59)*.31),null,.024);bed++;
   }
   for(const [i,[a,b]] of [[l,h-.128],[h+.128,r]].entries()){
    let left=a+.011;
    for(let j=0;left<b-.075;j++){
     const q=k+i*331+j*277, right=Math.min(b,left+.27+.40*R(q)+(j===0&&row%2?.19:0));
     if(right-left>.073&&end-z>.14){
      const corners=chippedCorners(left,right-.008,z+.010,end-.010,q);
      const tone=light.clone().lerp(grout,.04+.43*R(q+31)).multiplyScalar(.88+.26*R(q+87));
      if(fitStoneToGround(d,corners,get,.021+.009*R(q+71),tone,q,'road'))stones++;
      else skipped++;
     }
     left=right+.009;
    }
   }
   if(end-z>.16){
    const recessed=chippedCorners(h-.107,h+.106,z+.023,end-.016,k+98);
    if(fitStoneToGround(d,recessed,get,.016+.005*R(k+97),grout.clone().lerp(light,.10+.19*R(k+7)),k+103,'limestone'))channel++;
   }
   if(row%4===0)for(const x of [l+.13,h,r-.13]){
    const y=get(x,cz);
    if(y!==null)floors.push([x,y,cz]);
   }
   z=end;
  }
  if(stones<120||bed<70||channel<26||floors.length<21)throw Error('Incomplete West Market work lane floor '+[p.id,stones,bed,channel,floors.length]);
  sections.push({id:p.id,stones,bed,channel,skipped,floors,bounds:[p.a,p.b,p.z0,p.z1]});
 }
 const batches=d.attach(root);scene.add(root);
 return {sections,batches,maximumVisibleRise:.033,nativeFloorChanged:false,nativeCollisionChanged:false,visualOnly:true};
}
