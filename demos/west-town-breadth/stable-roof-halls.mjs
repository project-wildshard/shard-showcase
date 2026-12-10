import * as T from 'three';
import {prism,surf} from './rebuilt-block.mjs';

const C=v=>new T.Color(v);
const grain=n=>.5+.5*Math.sin(n*17.371+.264);
const x0=-19,span=8.95,z0=-56,z1=-38;
const roofY=x=>8.35-Math.abs(x-x0)*2.65/span;
const modes=/^(?:Solid_teal_roof_slope|Roof_standing_seam|Roof_ridge_cap|Cream_gable_tympanum|Gable_bargeboard|Gable_king_post|Gable_fan_brace|Arcade_cream_fascia)(?:\d{3})?$/;

export function stableRoofDonors(base){
 const masks=[];
 base.traverse(o=>{
  if(!o.isMesh||!modes.test(o.name))return;
  const b=new T.Box3().setFromObject(o);
  if(b.min.x<-28.02||b.max.x>-9.99||b.min.z<-56.09||b.max.z>-37.9||b.min.y<5.46||b.max.y>8.59)return;
  masks.push(o);
 });
 const slopes=masks.filter(m=>m.name.startsWith('Solid_teal_roof_slope')).length;
 const gables=masks.filter(m=>m.name.startsWith('Cream_gable_tympanum')).length;
 if(slopes!==2||gables!==2||masks.length!==52)throw Error('Stable roof donor mismatch '+[slopes,gables,masks.length]);
 return masks;
}
export function rebuildStableRoof(d,base){
 const donors=stableRoofDonors(base);
 const tile=C('#5c6d62'),flash=C('#6b7467'),oak=C('#514335'),end=C('#352e27');
 const quad=(m,A,B,C0,D,c,reverse=false)=>d.add(m,surf([...A,...B,...C0,...D],reverse?[0,2,1,0,3,2]:[0,1,2,0,2,3]),c,null,.017);
 let panels=0,seams=0,soffitBoards=0,arcadeRafters=0;
 for(const h of [-1,1]){
  const xa=x0+h*span,xb=x0;
  // Close the entire envelope; profile panels sit directly on this deck.
  quad('tile',[xa,roofY(xa),z0],[xb,roofY(xb),z0],[xb,roofY(xb),z1],[xa,roofY(xa),z1],tile.clone().multiplyScalar(.83),h===-1);
  quad('oak',[xa,roofY(xa)-.212,z0],[xa,roofY(xa)-.212,z1],[xb,roofY(xb)-.212,z1],[xb,roofY(xb)-.212,z0],end,h===-1);
  const n=29;
  for(let i=0;i<n;i++){
   const a=z0+(z1-z0)*i/n,b=z0+(z1-z0)*(i+1)/n;
   const cut=xa+(xb-xa)*(.43+.112*grain(i+h*231));
   for(const [j,[u,v]] of [[xa,cut],[cut,xb]].entries()){
    const tint=tile.clone().lerp(flash,.08+.21*grain(i*79+j*173+h*31)).multiplyScalar(.86+.19*grain(i*31+h*97)+.027*j);
    const y=.016+j*.008;
    quad('tile',[u,roofY(u)+y,a+.006],[v,roofY(v)+y,a+.006],[v,roofY(v)+y,b-.006],[u,roofY(u)+y,b-.006],tint,h===-1);
    panels++;
   }
   d.bar('tile',[xa,roofY(xa)+.033,a],[xb,roofY(xb)+.043,a],.037,.036,flash.clone().multiplyScalar(.93+.16*grain(i*11+h)),null);
   seams++;
  }
  // The boarded underside continues behind the arcade, so the ceiling
  // does not end as a black wedge behind the stall wall.
  for(let j=0;j<34;j++){
   const a=xa+(xb-xa)*j/34,b=xa+(xb-xa)*(j+1)/34+.012*h;
   const ys=x=>roofY(x)-.240-.006*grain(j*11+h);
   const cuts=[-55.992,-50.02+.44*(j%2),-44.03-.36*(j%2),-38.008];
   for(let k=0;k<cuts.length-1;k++){
    const p=cuts[k]+.003,q=cuts[k+1]-.003;
    quad('stableSoffit',[a,ys(a),p],[a,ys(a),q],[b,ys(b),q],[b,ys(b),p],
     C('#a38561').lerp(oak,.18+.31*grain(j*37+h*19)+.045*grain(j*23+k*19)),h===-1);
    soffitBoards++;
   }
  }
  for(let j=0;j<28;j++){
   const z=-55.87+j*.648;
   d.bar('stableSoffit',[xa,roofY(xa)-.297,z],[xb,roofY(xb)-.297,z],.149,.15,
    C('#765a40').multiplyScalar(.89+.19*grain(j*31+h)),null);arcadeRafters++;
  }
  d.bar('oak',[xa,5.574,z0],[xa,5.574,z1],.14,.176,oak,null);
  d.box('oak',.22,.172,17.50,xa-h*.52,5.268,-47,oak.clone().lerp(end,.26),null);
  for(let j=0;j<23;j++){
   const z=z0+.22+j*17.55/22;
   d.bar('oak',[xa-h*.61,5.238,z],[xa+h*.035,5.483,z],.113,.135,oak.clone().multiplyScalar(.87+.22*grain(j+h)),null);
  }
 }
 for(let i=0;i<24;i++){
  const z=z0+.375+i*.75;
  d.add('tile',prism([[x0-.16,8.346],[x0-.102,8.437],[x0,8.497],[x0+.114,8.428],[x0+.16,8.346]],z-.374,z+.374),flash.clone().multiplyScalar(.91+.18*grain(i)),null,.016);
 }
 const gables=[];
 for(const hand of [-1,1]){
  const north=hand===-1,z=north?-55.73:-38.16;
  const t=new T.Matrix4().makeRotationY(north?Math.PI:0).setPosition(x0,0,z);
  const hull=[[-8.69,5.26],[8.69,5.26],[8.69,5.689],[0,8.226],[-8.69,5.689]];
  d.add('oak',prism(hull,-.24,-.070),end,t,.018);
  const top=u=>8.208-Math.abs(u)*2.555/8.69;
  let boards=0;
  for(let j=0,u=-8.67;u<8.62;j++){
   const v=Math.min(8.67,u+.176+.128*grain(j*79+hand*131));
   const b=north?5.508:5.317,bl=b+.015*grain(j+hand),br=bl+.014*grain(j+781);
   const outline=[[u+.010,bl],[v-.009,br],[v-.009,top(v)-.047],[u+.010,top(u)-.037]];
   if(u<0&&v>0)outline.splice(3,0,[0,top(0)-.043]);
   const tone=C(north?'#756b54':'#8a7658').lerp(oak,.14+.37*grain(j*141+hand*601)).multiplyScalar(.91+.17*grain(j*13));
   d.add('oak',prism(outline,-.097,.012+.022*grain(j*7)),tone,t,.028);
   boards++;u=v;
  }
  const bar=(a,b,w,deep,col)=>d.bar('oak',a,b,w,deep,col,t);
  // One continuous truss returns into each wall plate. The south gable
  // is a closed hay loft; the north gets a high ventilating shutter.
  d.box('oak',17.73,.244,north?.19:.338,0,north?5.509:5.347,north?.034:.093,oak,t);
  const king=8.105,heel=5.555;
  bar([0,heel,north?.024:.16],[0,king,north?.024:.16],north?.214:.254,north?.142:.263,oak);
  for(const k of [-1,1]){
   bar([k*8.79,5.683,.18],[0,8.293,.18],.194,.230,oak);
   bar([k*6.26,heel,north?.036:.106],[k*.13,north?7.882:7.67,north?.036:.106],.183,north?.156:.221,oak);
   bar([k*3.65,heel,.108],[k*3.65,top(k*3.65)-.144,.108],.149,.191,oak.clone().multiplyScalar(.91));
   const e=north?2.47:2.27;
   if(north)for(let j=0;j<5;j++){
    const y=6.63+j*.131;
    d.box('oak',1.05,.078,.157,k*e,y,.090,end,t);
   }
  }
  gables.push({face:north?'north':'south',boards,depth:.34,signRetained:north});
 }
 for(const o of donors)o.visible=false;
 return {gables,panels,seams,soffitBoards,arcadeRafters,masked:donors.map(o=>o.name),designEnvelope:[[-28.09,5.16,-56.03],[-9.91,8.51,-37.86]],nativeStructureRetained:true};
}
