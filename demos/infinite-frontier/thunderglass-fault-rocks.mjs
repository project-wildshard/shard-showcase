import * as T from 'three';
import {hash,TILE} from './world.mjs';
import {thunderglassZone,thunderLocal,thunderBench,blueFaultV} from './thunderglass-basin-field.mjs';
const H=(a,b,c=0)=>hash(a,b,863419+c),tau=Math.PI*2;
const tones=['#53676e','#7c8581','#37494f','#8a9290','#606b6e','#aca68f'].map(x=>new T.Color(x));
export function thunderRockDescriptor({x,z,cx,cz,ground,id,tileZ}){
 const area=thunderglassZone(x,z);if(area<.30)return null;
 const {s,v}=thunderLocal(x,z),track=Math.abs(v-thunderBench(s)),fault=Math.abs(v-blueFaultV(s)),f=H(id,tileZ,13);
 const seam=.50+.50*Math.cos(s*.0066+v*.027+.9*Math.sin(v*.016)),bank=.5+.5*Math.cos(v*.009+s*.0046);
 const size=.47+f**1.72*(2.+9.6*seam**3);
 const mass=.40+.52*seam*bank;
 if(H(id,tileZ,27)>mass||x-cx<size+2||cx+TILE-x<size+2||z-cz<size+2||cz+TILE-z<size+2||
    (s>-1660&&s<1060&&track<size+9)||
    (s>285&&s<2118&&fault<size+10))return {eligible:false};
 const rise=ground(x,z),r1=ground(x+size*.59,z),r2=ground(x-size*.59,z),r3=ground(x,z+size*.59),r4=ground(x,z-size*.59);
 const span=Math.max(rise,r1,r2,r3,r4)-Math.min(rise,r1,r2,r3,r4);
 if(span>1.22+.44*size)return {eligible:false};
 const skew=.12*Math.sin(s*.0049+v*.0053)+.31*H(tileZ,id,47);
 return {eligible:true,x,z,rise,spread:size,depth:size*(.31+H(id,tileZ,63)*.36),height:size*(.12+.66*f*seam),tilt:-.18+H(id,tileZ,19)*.43,heading:.66+skew,stoneSeed:id+tileZ*7,colorBand:Math.floor(H(id,tileZ,80)*tones.length)};
}
export function appendThunderglassFaultRock({P,C,I,cx,cz,ground,root}){
 const bands=5,q=14,p=root,ct=Math.cos(p.heading),st=Math.sin(p.heading),j0=P.length/3;
 for(let row=0;row<=bands;row++)for(let k=0;k<q;k++){
  const t=row/bands,a=k*tau/q,m=.69+.12*Math.cos(3*a+p.tilt)+.117*Math.cos(5*a+.42)+.17*H(p.stoneSeed,k,2);
  const bevel=1-.42*t**1.35+.067*Math.sin(t*12+a*4),jag=m*bevel;
  const u=p.spread*(jag*Math.cos(a)+t*t*p.tilt*.45),v=p.depth*.93*Math.sin(a)*jag;
  const x=p.x+u*ct-v*st,z=p.z+u*st+v*ct,surface=ground(x,z);
  const bias=p.height*(.80+.10*Math.sin(2*a-p.tilt)+.082*Math.cos(5*a+t*5));
  const y=row===0?surface-.32:surface+.13*t+bias*t+.18*Math.sin(t*22+a*2.1)*t;
  P.push(x-cx,y,z-cz);
  const strata=H(p.stoneSeed+(row%3)*87,k,51),quartz=Math.pow(Math.max(0,Math.cos((y-p.rise)*3.3+u*.57)) ,12);
  const color=tones[p.colorBand].clone().lerp(tones[2],.31*(1-t)+.14*strata).lerp(tones[5],.37*quartz);
  color.multiplyScalar(.81+.25*H(p.stoneSeed+k,row,10));C.push(color.r,color.g,color.b);
  if(row>0){const j=j0+row*q+k,w=j0+row*q+(k+1)%q;I.push(j-q,w-q,j,w-q,w,j);}
 }
 const xm=p.x+p.spread*p.tilt*.43*ct,zm=p.z+p.spread*p.tilt*.43*st,m=P.length/3;
 P.push(xm-cx,ground(xm,zm)+p.height*.96+.15,zm-cz);C.push(...tones[p.colorBand].toArray());
 for(let k=0;k<q;k++)I.push(j0+bands*q+(k+1)%q,j0+bands*q+k,m);
}
