import * as T from 'three';
import {drafter,surf} from './rebuilt-block.mjs';
const R=k=>{const u=Math.sin(k*73.137+.620)*51741.282;return u-Math.floor(u);};
const C=x=>new T.Color(x);
const zones=[
 {id:'west standing court',x0:-102.45,x1:-91.57,z0:-30.74,z1:-20.41,seed:71,ward:0,cols:['#948d7a','#a59a83','#898777','#a9a18d','#8b816c']},
 {id:'southwest corner continuation',x0:-102.42,x1:-91.62,z0:-20.39,z1:-14.98,seed:213,ward:1,cols:['#a39579','#b1a489','#9e8f78','#968b73','#877f6f']}
];
const chip=(d,poly,ground,ht,c,k,mode='road')=>{
 const heights=poly.map(([x,z])=>ground(x,z));if(heights.some(y=>y===null)||Math.max(...heights)-Math.min(...heights)>.061)return false;
 const p=[],ix=[],N=poly.length,cx=poly.reduce((a,[x])=>a+x,0)/N,cz=poly.reduce((a,[,z])=>a+z,0)/N;
 for(const [level,dy,scale] of [[0,.003,1],[1,ht-.007,1],[2,ht,.94]])for(const [j,[x,z]] of poly.entries()){
  p.push(cx+(x-cx)*scale,heights[j]+dy+(R(k+j*137)-.5)*.005,cz+(z-cz)*scale);
  if(level){const a=(level-1)*N+j,b=(level-1)*N+(j+1)%N;ix.push(a,a+N,b,b,a+N,b+N);}
 }
 for(let i=1;i<N-1;i++)ix.push(2*N,2*N+i+1,2*N+i);
 if(!p.every(Number.isFinite))throw Error('Invalid forecourt geometry');
 d.add(mode,surf(p,ix),c,null,.032);
 return true;
};
function edge(a,b,u,v,seed){
 const x=Math.min((b-a)*.26,.023+.094*R(seed)),z=Math.min((v-u)*.23,.03+.08*R(seed+161));
 return [[a+x,u],[b-x*.72,u+.008],[b,u+z],[b-.009,v-z*.71],[b-x,v-.011],[a+x*.66,v],[a,v-z],[a+.012,u+z]];
}
export function fitMarketAprons({scene,floorY}){
 const d=drafter(),sample=[],result=[];
 for(const [i,z] of zones.entries()){
  const palette=z.cols.map(C),color=C(i?'#8b7c64':'#797666'),cache=new Map(),mark=[];
  const get=(x,b)=>{
   if(x<z.x0||x>z.x1||b<z.z0||b>z.z1)return null;
   const k=x.toFixed(3)+':'+b.toFixed(3);
   if(!cache.has(k)){const y=floorY(x,b);cache.set(k,y!==null&&y>=-.091&&y<=.164?y:null);}
   return cache.get(k);
  };
  let stones=0,curb=0,skipped=0;
  for(let a=z.z0+.025,n=0;a<z.z1-.12;n++){
   const k=z.seed*9361+n*719,r=Math.min(z.z1-.024,a+.37+.278*R(k)),mid=(a+r)*.5;
   const retract0=.14+.29*Math.sin(mid*.38+i)*Math.sin(mid*.47)+.31*R(k+17);
   const start=z.x0+.28+Math.max(0,retract0),end=z.x1-.22-.12*R(k+23);
   for(let de=start,j=0;de<end-.11;j++){
    const s=k+j*131,d0=Math.min(end,de+.41+.44*R(s+7)+(j===0&&n%2===1?.18:0));
    const xx=(de+d0)*.5,broad=.47+.23*Math.sin(xx*.51+mid*.057)-.15*Math.sin(mid*.77);
    const band=i?Math.min(1,Math.abs((xx+96.6)-.64*Math.sin(mid*.595))*.47):Math.min(1,Math.abs((mid+25.7)+.24*Math.sin(xx*.48))*.48);
    const tint=palette[Math.floor(R(s+29)*5)].clone().lerp(color,.03+.22*(1-band)).multiplyScalar(.84+.21*R(s+8)+.14*broad);
    const startZ=a+.017+.024*Math.sin(xx*.412+n*.67),endZ=r-.011+.024*Math.sin(xx*.412+(n+1)*.67);
    if(chip(d,edge(de,d0-.016,startZ,endZ,s),get,.019+.015*R(s+67),tint,s)){
     stones++;
     if(n%5===0&&j%5===0)mark.push([xx,get(xx,mid),mid]);
    }else skipped++;
    de=d0+.019;
   }
   for(const s of [-1,1]){
    const x=s<0?start-.10:end+.06, w=.109+.054*R(k+91*s);
    if(chip(d,edge(x-w*.5,x+w*.5,a+.022,r-.024,k+17*s),get,.025+.012*R(k+87*s),color.clone().multiplyScalar(.83+.24*R(k+13*s)),k+3*s,'limestone'))curb++;
   }
   a=r;
  }
  for(let j=0;j<=12;j++){
   const x=i?z.x0+(z.x1-z.x0)*j/12:(z.x0+z.x1)*.5;
   const a=i?(z.z0+z.z1)*.5:z.z0+(z.z1-z.z0)*j/12;
   const h=get(x,a);if(h!==null)sample.push([x,h,a]);
  }
  if(stones<110||mark.length<5)throw Error('No securely placed apron '+z.id+': '+stones);
  result.push({id:z.id,corners:[z.x0,z.x1,z.z0,z.z1],stones,curb,skipped,groundContacts:mark,maxVisibleRaise:.037});
 }
 const root=new T.Group();root.name='Two original Market ground approaches with dressed stone aprons';
 const batches=d.attach(root);scene.add(root);
 return {result,originalFloorSamples:sample.length,batches,visualOnly:true,nativeCollisionChanged:false};
}

export {chip as fitStoneToGround,edge as chippedCorners};
