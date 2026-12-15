import * as T from 'three';
import {coldwaterStep} from './frostglass-inlet-field.mjs';
import {groundAtWalk} from './world.mjs';
import {coatColdwaterAshlar} from './frostglass-harbor-stone.mjs';
const base=coldwaterStep(250),S=222,E=286;
const r=(a,b)=>{const x=Math.sin(a*47.343+b*101.831)*54107.8;return x-Math.floor(x);};
const stone=['#88867a','#9e9687','#8c9087','#8d8774','#a59d88','#787e73','#7c807c','#999387'].map(c=>new T.Color(c));
const grit=new T.Color('#646458'),wet=new T.Color('#666b66');
export const sailmakersStreetNear=(x,z)=>Math.hypot(base.x-x,base.z-z)<670;
function point(d,w,dy=0){
 const p=coldwaterStep(d),a=coldwaterStep(d-.40),b=coldwaterStep(d+.40),dx=b.x-a.x,dz=b.z-a.z,n=1/Math.hypot(dx,dz),x=p.x+w*dz*n,z=p.z-w*dx*n;
 return new T.Vector3(x-base.x,groundAtWalk(x,z)+dy,z-base.z);
}
const limits=d=>[-4.75+.65*Math.sin((d-S)*.069),7.95+.95*Math.sin((d-S)*.046)];
function transverse(d,t){const [a,b]=limits(d);return a+(b-a)*t;}
export function buildSailmakersStreet(){
 const root=new T.Group(),p=[],c=[];root.position.set(base.x,0,base.z);
 let cobbles=0,drains=0;
 function tri(a,b,k,t){for(const v of [a,b,k]){p.push(...v.toArray());c.push(...t.toArray());}}
 function quad(a,b,k,d,t){tri(a,b,k,t);tri(a,k,d,t);}
 // The subgrade follows the exact same rendered highway slope while runoff
 // keeps the verge slightly darker. Every main slab uses ground at its own
 // four sides, never one flat mesh intersecting the incline.
 const rows=16;
 for(let i=0;i<=Math.ceil((E-S)/.67);i++){
  const a=Math.min(E,S+i*.67),b=Math.min(E,a+.67);
  if(a>=b)break;
  for(let j=0;j<rows;j++){
   const lo=j/rows,hi=(j+1)/rows;
   const color=grit.clone().lerp(wet,.45*(j===0||j===rows-1?1:0)+.27*r(i,j));
   quad(point(a,transverse(a,lo),.028),point(b,transverse(b,lo),.028),point(b,transverse(b,hi),.028),point(a,transverse(a,hi),.028),color);
  }
 }
 for(let row=0;row<rows;row++){
  const border=row===0||row===rows-1,track=row>=5&&row<=9;
  let d=S+(row%3)*.12;
  for(let i=0;d<E-.10;i++){
   const len=(border?.36:.46)+(.27+.38*(border?0:1))*r(i,row),end=Math.min(E,d+len),length=end-d;
   if(length<.13)break;
   const mid=(d+end)*.5,s=(row+.5)/rows,lo=(row+.050+.092*r(i,row+20))/rows,hi=(row+.955-.10*r(i+6,row))/rows;
   const edge=(d,t)=>point(d,transverse(d,t),.050+.007*r(2*i,row)+.012*Math.sin(d*1.07+row));
   const ring=[
    edge(d+.061*length,lo),edge(end-.133*length,lo),
    edge(end-.021,lo+(hi-lo)*.15),edge(end-.023,hi-(hi-lo)*.12),
    edge(end-.163*length,hi),edge(d+.085*length,hi),
    edge(d+.026,hi-(hi-lo)*.219),edge(d+.018,lo+(hi-lo)*.121)
   ];
   const center=point(mid,transverse(mid,s),.059+.012*r(i,row+1));
   const tint=stone[Math.floor(r(i+9,row+1)*stone.length)].clone().lerp(wet,(track?.28:.16)+.16*r(i+row,3)).multiplyScalar(.93+.14*r(i,row));
   for(let j=0;j<8;j++){
    const a=ring[j],b=ring[(j+1)%8];
    tri(a,b,center,tint.clone().multiplyScalar(.978+.047*r(j+i,row)));
    const c=a.clone().add(new T.Vector3(0,-.021,0)),d=b.clone().add(new T.Vector3(0,-.021,0));
    quad(d,c,a,b,tint.clone().multiplyScalar(.81));
   }
   cobbles++;
   if(border&&i%13===8&&row===rows-1){
    const a=Math.min(end-.05,mid),w=transverse(a,s),dark=new T.Color('#343c37');
    for(let k=0;k<6;k++){
     const z=a+(k-2.5)*.035;
     quad(point(z,w-.213,.082),point(z+.016,w-.213,.082),point(z+.016,w+.213,.082),point(z,w+.213,.082),dark);
    }
    drains++;
   }
   d=end+.006;
  }
 }
 const geo=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)).setAttribute('color',new T.Float32BufferAttribute(c,3));geo.computeVertexNormals();geo.computeBoundingSphere();
 const m=coatColdwaterAshlar(new T.MeshStandardMaterial({vertexColors:true,roughness:.88,side:T.DoubleSide}),{weight:.61});
 const street=new T.Mesh(geo,m);street.receiveShadow=true;root.add(street);
 return {root,receipt:{metres:E-S,cobbles,drains,draws:1,terrainFollowing:true},dispose(){geo.dispose();m.dispose();}};
}
