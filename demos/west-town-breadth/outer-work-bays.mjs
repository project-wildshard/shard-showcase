import * as T from 'three';
import {prism,surf} from './rebuilt-block.mjs';
import {stackBay,shapeStackBay} from './ward-cross-roofs.mjs';

// Lower work bays are cut into the render-only walls. They are shuttered
// service spaces, not new entrances; the native footprint stays authoritative.
const C=v=>new T.Color(v);
const F=n=>{let v=Math.sin(n*76.251+1.491)*48271.56;return v-Math.floor(v);};
const toned=(tone,seed,scale=.18)=>tone.clone().multiplyScalar(1-scale*.55+scale*F(seed));
function cut(x,base,r,spring,bend){
 const points=[[x-r,base],[x+r,base],[x+r,spring]];
 for(let k=1;k<=24;k++){
  const a=Math.PI*k/24;
  points.push([x+r*Math.cos(a),spring+bend*Math.sin(a)]);
 }
 return points;
}
export function towerWorkOpenings(w,id,face){
 if(face!=='west')return [];
 return (id===8?[[-w*.175,1.68,1.76,.45],[w*.21,1.03,1.51,.29]]:[[-w*.23,1.03,1.56,.28],[w*.12,1.89,1.91,.44]])
  .map(([x,w,shoulder,bend])=>({x,b:.24,w,shoulder,bend,workBay:true}));
}
export const workCut=q=>cut(q.x,q.b,q.w/2,q.shoulder,q.bend);
function recess(d,t,q,seed,stone,wood,isScreen){
 const r=q.w/2,lip=isScreen?.176:.238,depth=isScreen?.37:.44,cutout=workCut(q);
 const box=(m,w,h,k,x,y,z,c)=>d.box(m,w,h,k,x,y,z,c,t);
 const wedge=(p,a,z,c)=>d.add('limestone',prism(p,a,z),c,t,.014);
 // Retaining wall uses the aperture itself as a full-depth reveal. The
 // limewashed interior is lit from the street rather than painted black.
 d.add('oak',prism(cutout,-depth-.12,-depth),wood.clone().multiplyScalar(.63),t,.023);
 const barT=C('#696b5c');
 for(const side of [-1,1])for(let i=0;i<5;i++){
  const h=(q.shoulder-q.b)/5;
  box('limestone',lip,h-.014,.21,q.x+side*(r+lip/2-.016),q.b+(i+.5)*h,.039,toned(stone,seed+side*19+i*41));
 }
 for(let i=0;i<15;i++){
  const a=Math.PI*i/15+.009,b=Math.PI*(i+1)/15-.009;
  const l=lip+(i===7?.038:0);
  const at=(u,k)=>[q.x+(r+k)*Math.cos(u),q.shoulder+(q.bend+k)*Math.sin(u)];
  wedge([at(a,0),at(a,l),at(b,l),at(b,0)],-.053,.132+(i===7?.024:0),toned(stone,seed+i*9));
 }
 const n=Math.ceil(q.w/.123);
 for(let i=0;i<n;i++){
  const uu=((i+.5)/n-.5)*2,high=q.shoulder+q.bend*Math.sqrt(1-uu*uu);
  const z=isScreen?-.241:-.290;
  box('oak',q.w/n-(isScreen?.044:.013),high-q.b-.030,.064,q.x+uu*r,(high+q.b)/2,z+.036*F(seed+i),toned(wood,seed+i*53,.29));
 }
 for(const y of [q.b+.23,q.shoulder-.18]){
  box(isScreen?'oak':'iron',q.w-.05,.055,.084,q.x,y,-.202,isScreen?wood:barT);
 }
 if(!isScreen){
  box('oak',.054,q.shoulder-q.b-.077,.078,q.x,(q.shoulder+q.b)/2,-.200,wood);
  for(const side of [-1,1])box('iron',.065,.154,.038,q.x+side*.113,q.b+.76,-.146,barT);
 }
 box('limestone',q.w+lip*2+.03,.125,.318,q.x,q.b-.060,.063,toned(stone,seed*2));
}
export function buildTowerWorkBay(d,t,q,id,index){
 recess(d,t,q,id*89+index*71,C(id===8?'#aa9f85':'#ab9e86'),C(id===8?'#6f5f45':'#655944'),q.w<1.2);
}
export function rangeServiceWall({d,t,w,h,s,face,frontWall,deepLoft=false}){
 const north=face==='north',stone=C('#a39378'),wood=C(north?'#675840':'#766048');
 const bays=north?[[-w*.296,1.68,1.78,.33],[w*.30,1.46,1.62,.32]]:[[-w*.24,1.48,1.67,.33],[w*.21,2.62,1.71,.43]];
 const qs=bays.map(([x,w,shoulder,bend])=>({x,w,shoulder,bend,b:.68}));
 const skip=(a,b)=>qs.some(q=>a<q.x+q.w/2+.23&&b>q.x-q.w/2-.23)||(north&&a<1.14&&b>-1.14);
 // Seat a heavier base inside the front wall. No duplicate upper shell.
 const foundation=(d,t)=>{for(let row=0;row<3;row++){
  const y=.016+row*.219;
  for(let x=-w/2+.012,j=0;x<w/2-.086;j++){
   const b=Math.min(w/2-.012,x+.44+.39*F(j*29+row*49+face.charCodeAt(0)));
   if(row<2||!skip(x,b)){
    if(!north||x>1.11||b<-1.11)
     d.add('limestone',prism([[x+.011,y+.026],[b-.021,y+.012],[b,y+.064],[b-.02,y+.202],[x+.022,y+.204],[x,y+.153]],-.068,.043+F(j*52+row)*.04),toned(stone,j*29+row*183,.31),t,.023);
   }
   x=b+.012;
  }
 }};
 const slot=deepLoft&&!north?stackBay(w):null;
 const serviceCuts=qs.map(workCut);
 if(slot)serviceCuts.push(workCut(slot));
 frontWall(d,w,h,t,s,{doors:north,back:north,short:!north,foundation,serviceFace:{cuts:serviceCuts},
  bandBreak:slot?{bottom:slot.b,top:slot.shoulder+slot.bend,left:slot.x-slot.w/2-.13,right:slot.x+slot.w/2+.13}:null});
 for(const [j,q] of qs.entries())recess(d,t,q,421+j*315+(north?211:0),stone,wood,!north&&j===0);
 return {lot:41,face,lowerBays:qs.map(q=>[q.x,q.w,q.b,q.shoulder+q.bend]),existingCentralDoor:north,upperRetained:!slot,...(slot?{loft:shapeStackBay({d,t,q:slot,s,prism,workCut})}:{}),addedEntrances:0};
}
export function seatedFlanks(d,floorY,lots,ids){
 const reports=[];
 for(const id of ids){
  const l=lots[id-1],t=id!==41,west=l.x0+(t?.385:.40),near=l.z0+(t?.375:.40),far=l.z1-(t?.375:.40);
  const edge=id===9?far:near;
  const dir=id===9?1:-1;
  // Only the street-colored outer edge strips. Leave the cobbled main town
  // network and the two active tower approaches untouched.
  const strips=t?[[west-1.02,west-.06,near+.12,far-.10],[west-.81,l.x1-.45,Math.min(edge,edge+dir*1.16),Math.max(edge,edge+dir*1.16)]]
    :[[west-1.17,west-.064,near+.06,far-.14],[west-1.17,l.x1-.47,near-1.23,near+.045]];
  let tiles=0,corners=0,highest=0;
  for(const [i,[x0,x1,z0,z1]] of strips.entries()){
   const alongX=x1-x0>z1-z0,span=alongX?[x0,x1,z0,z1]:[z0,z1,x0,x1];
   const crossRange=(span[3]-span[2])/3;
   for(let row=0;row<3;row++){
    const c0=span[2]+row*crossRange,c1=c0+crossRange-.014;
    for(let v=span[0]+.012,j=0;v<span[1]-.155;j++){
     const seed=id*297+i*461+row*2881+j*131,end=Math.min(span[1]-.012,v+.34+.44*F(seed));
     const u=(v+end)/2,c=(c0+c1)/2,a=.025+F(seed+13)*.024;
     const pts=[[v+a,c0],[end-a,c0],[end,c0+a],[end,c1-a],[end-a,c1],[v+a,c1],[v,c1-a],[v,c0+a]].map(([x,z])=>alongX?[x,z]:[z,x]);
     const support=pts.map(p=>floorY(...p));
     if(support.every(y=>y!=null&&y>-.075&&y<.11)&&Math.max(...support)-Math.min(...support)<.038){
      const raise=.018+.011*F(seed+51),verts=[],idx=[],cx=alongX?u:c,cz=alongX?c:u;
      for(let pass=0;pass<2;pass++)for(const [k,[x,z]] of pts.entries())verts.push(pass?.94*x+.06*cx:x,support[k]+(pass?raise:-.006),pass?.94*z+.06*cz:z);
      for(let j=1;j<7;j++)idx.push(8,8+j+(alongX?1:0),8+j+(alongX?0:1));
      for(let j=0;j<8;j++){const k=(j+1)%8;idx.push(...(alongX?[j,j+8,k,k,j+8,k+8]:[j,k,j+8,k,k+8,j+8]));}
      d.add('road',surf(verts,idx),toned(C(t?'#8a816c':'#9b8b73'),seed*17,.31),null,.031);
      tiles++;corners+=pts.length;highest=Math.max(highest,raise);
     }
     v=end+.014;
    }
   }
  }
  reports.push({lot:id,tiles,supportedCorners:corners,maxVisualRaise:highest});
 }
 return reports;
}
