import * as T from 'three';
import {drafter,surf} from './rebuilt-block.mjs';
import {chippedCorners,fitStoneToGround} from './market-aprons.mjs';

const R=i=>{const x=Math.sin(i*48.172+31.51)*63851.71;return x-Math.floor(x);};
const C=s=>new T.Color(s);
const bounds=[-89.97,-74.38,-19.21,-17.82];

// Keep a single continuous drainage line between the two trade walls.
export function fitMercersCutthrough({scene,floorY}){
 const d=drafter(),[x0,x1,z0,z1]=bounds;
 const center=x=>-18.53+.15*Math.sin((x+87.6)*.27)+.035*Math.sin((x+83)*.66);
 const settle=(x,z)=>{const y=floorY(x,z);return y!=null&&y>-.077&&y<.175?y:null;};
 const bed=C('#79716a'),weather=C('#918573'),limestone=C('#a0937d'),mortar=C('#626058');
 let flags=0,grates=0,insets=0,unsupported=0,supports=0,maxRise=0;
 // Feather split joints where the access lane opens onto stock paving.
 for(let x=x0,i=0;x<x1-.10;i++){
  const b=Math.min(x1,x+.28+.32*R(i*41)),m=(x+b)/2,mid=center(m),edge=T.MathUtils.smoothstep(m,x0,x0+.95)*(1-T.MathUtils.smoothstep(m,x1-1.07,x1));
  const zA=center(x),zB=center(b),channels=[[z0,zA-.105,z0,zB-.105],[zA-.105,zA+.112,zB-.105,zB+.112],[zA+.112,z1,zB+.112,z1]];
  for(const [j,[L,U,M,V]] of channels.entries()){
   const ends=[[x,L],[b,M],[x,U],[b,V]],ys=ends.map(([a,s])=>settle(a,s));supports+=4;
   if(ys.some(y=>y===null)||Math.max(...ys)-Math.min(...ys)>.10){unsupported++;continue;}
   if(edge<.16||R(j*89+i*51)>.82+edge*.23)continue;
   d.add('road',surf(ends.flatMap(([q,z],k)=>[q,ys[k]+.008+edge*.012+(j===1?0:.004),z]),[0,2,1,1,2,3]),(j===1?mortar:bed).clone().lerp(weather,j===1?.13:.39),null,.011);insets++;
  }
  for(const s of [-1,1]){
   const z=s<0?z0:mid+.122,stop=s<0?mid-.116:z1;
   for(let a=z,j=0;a<stop-.121;j++){
    const k=i*149+j*214+s*79,t=Math.min(stop,a+.153+.184*R(k+29));
    const path=chippedCorners(x+.013,b-.011,a+.008,t-.010,k);
    if(edge>.14&&(edge>.8||R(k+31)<edge*.9)&&path.every(([q,r])=>q>=x0&&q<=x1&&r>=z0&&r<=z1)){
     const lift=.015+.009*edge;
     const c=weather.clone().lerp(limestone,.15+.45*R(k+113)).multiplyScalar(.86+.27*R(k+63));
     if(fitStoneToGround(d,path,(q,r)=>{const n=settle(q,r);return n===null?null:n+.007+.010*edge;},lift,c,k,'road')){
      flags++;maxRise=Math.max(maxRise,lift+.017);
     }
    }
    a=t+.005;
   }
  }
  x=b;
 }
 for(const x of [-87.52,-82.65,-77.42]){
  const z=center(x),y=settle(x,z);
  if(y===null)continue;
  for(let j=0;j<7;j++)d.box('iron',.024,.009,.19,x+(j-3)*.045,y+.030,z,C('#50483d'),null);
  for(const s of [-1,1])d.box('iron',.313,.010,.024,x,y+.032,z+s*.096,C('#595142'),null);
  grates++;
 }
 if(flags<66||grates<2)throw Error('Mercers cut-through lost source coverage '+flags+'/'+grates);
 const root=new T.Group();root.name='Mercers cut-through flags and open drain';
 const triangles=d.attach(root);scene.add(root);
 return {bounds,flags,grates,insets,unsupported,supports,maxRise,originalGroundChanged:false,triangles};
}
