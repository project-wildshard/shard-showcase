import * as T from 'three';
import {prism,surf} from './rebuilt-block.mjs';

const rand=i=>{const n=Math.sin(i*41.279+.17)*38963.11;return n-Math.floor(n);};
const tint=(hex,i,a=.21)=>new T.Color(hex).multiplyScalar(1+(rand(i)-.5)*a);
export const chamberPlans={
 8:[{x:0,w:4.46,b:3.51,shoulder:6.24,bend:1.58,lights:3}],
 9:[{x:-1.20,w:2.62,b:3.48,shoulder:6.22,bend:1.34,lights:2},{x:1.36,w:1.87,b:3.81,shoulder:5.70,bend:1.14,lights:1}],
};
const at=(q,a,k=0)=>[q.x+(q.w/2+k)*Math.cos(a),q.shoulder+(q.bend+k)*Math.sin(a)];
export function chamberProfile(q){
 return [[q.x-q.w/2,q.b],[q.x+q.w/2,q.b],...Array.from({length:25},(_,i)=>at(q,i*Math.PI/24))];
}
export function carveWatchChamber(d,t,q,id,j){
 const ash=id===8?'#a49a7e':'#a79c86',shadow='#776d56',timber='#554a36',iron='#4d554d';
 const brick=(m,p,a,b,c)=>d.add(m,prism(p,a,b),c,t,.018);
 const box=(m,x,y,z,w,h,k,c)=>d.box(m,w,h,k,x,y,z,c,t);
 const strut=(m,a,b,w,k,c)=>d.bar(m,a,b,w,k,c,t);
 const quad=(m,a,b,c,e,col)=>d.add(m,surf([...a,...b,...c,...e,...a,...b,...c,...e],
  [0,1,2,0,2,3,4,6,5,4,7,6]),col,t,.019);
 const f=chamberProfile(q),a=q.w/2,cap=q.shoulder+q.bend,step=(q.shoulder-q.b)/7;
 brick('oak',f,-.875,-.814,tint('#3b3b32',id+j));
 // Deep returned reveals take load from the curved face to the rear chamber.
 for(let i=1;i<f.length;i++){
  const p=f[i],r=f[(i+1)%f.length];
  quad('limestone',[...p,.024],[...r,.024],[...r,-.805],[...p,-.805],
   tint(shadow,id*20+i*51,.25));
 }
 const tiers=q.w>3?17:13;
 for(let i=0;i<tiers;i++){
  const u=(i+.018)*Math.PI/tiers,v=(i+.982)*Math.PI/tiers,b=i===Math.floor(tiers/2)?.347:.215+.033*rand(id+i);
  const f0=at(q,u),f1=at(q,v),h0=at(q,u,b),h1=at(q,v,b);
  brick('limestone',[f0,h0,h1,f1],-.119,.144+.024*rand(i*321),tint(ash,id*317+j*178+i*31,.32));
 }
 for(const s of [-1,1])for(let i=0;i<7;i++){
  const y=q.b+i*step,w=i%2?.21:.28,x=q.x+s*(a+w*.48);
  brick('limestone',[[x-w*.49,y+.014],[x+w*.47,y+.014],[x+w*.49,y+step-.02],[x-w*.46,y+step-.016]],-.077,.15,tint(ash,id*27+i*72+s+j));
 }
 // The gallery is split by stone uprights, not commercial glazing.
 // Recessed iron apertures and wooden interiors mark it as a watch point.
 const posts=[];
 for(let k=1;k<q.lights;k++){
  const x=q.x-a+q.w*k/q.lights,u=(x-q.x)/a;
  const y=q.shoulder+q.bend*Math.sqrt(1-u*u)-.065;
  const p=x<q.x?-.023:.024;
  brick('limestone',[[x-.115,q.b+.066],[x+.126,q.b+.066],[x+.099,y],[x-.091+p,y]],-.45,-.062,tint(ash,k+j+13));
  box('limestone',x,q.b+.165,-.097,.331,.261,.337,tint(ash,id*8+k));
  box('limestone',x,y-.245,-.110,.297,.109,.358,tint(ash,id*27+k));
  posts.push([x,y]);
 }
 for(let k=0;k<q.lights;k++){
  const l=q.x-a+k*q.w/q.lights,r=l+q.w/q.lights,w=(r-l)*.69,m=(l+r)/2;
  const x0=m-w*.5,x1=m+w*.5;
  const t0=cap-.39-(Math.abs(m-q.x)/a)*q.bend*.75,slitBottom=q.b+.57;
  brick('glass',[[x0,slitBottom],[x1,slitBottom],[x1,t0-.14],[x1-.12,t0],[x0+.12,t0],[x0,t0-.14]],-.808,-.756,tint('#5c6760',id+k*19));
  for(let j=0;j<4;j++){
   const x=x0+(j+.5)*w/4;
   strut('iron',[x,slitBottom,-.641],[x,t0-.13,-.641],.056,.058,tint(iron,id+j+k*7));
  }
  for(const y of [slitBottom+.185,t0-.289])
   strut('iron',[x0,y,-.640],[x1,y,-.640],.063,.042,tint(iron,j*7+k));
  box('oak',m,q.b+.427,-.663,w+.182,.109,.211,tint(timber,29+j*5+k));
 }
 box('limestone',q.x,q.b-.075,.027,q.w+.28,.178,.477,tint(ash,id));
 return {opening:q.w,recess:.756,lightCount:q.lights,posts,archStones:tiers,maximumProjection:.267,baseAndCrownRetained:true};
}
