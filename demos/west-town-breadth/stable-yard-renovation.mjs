import {stableWestHayGallery} from './stable-hay-receiving.mjs';
import {buildStableFootwall} from './service-frontage-joins.mjs';
import {buildRearTradeUpper} from './two-trade-rear-walls.mjs';
import {buildStableBearings} from './stable-bearing-walls.mjs';
import {rebuildStableRoof} from './stable-roof-halls.mjs';
import {buildStableWestVentilation} from './stable-west-ventilation.mjs';
import {buildFarrierLaneWall} from './farrier-and-zip.mjs';
import {stableWorkBay} from './arrival-workshop-masses.mjs';
import {buildStableParkWorkfloor} from './stable-park-workfloors.mjs';
import {frameHayLoft} from './stable-hay-loft.mjs';
import {lowerServiceFaces} from './two-service-faces.mjs';
import {buildTradePlinth} from './trade-plinths.mjs';
import {tradeWall} from './ward-trade-walls.mjs';
import * as T from 'three';
import {drafter,frontWall,prism,roof,surf,tag} from './rebuilt-block.mjs';

const C=x=>new T.Color(x),R=s=>{const n=Math.sin(s*82.119+.461)*46893.115;return n-Math.floor(n);};
const oak=C('#544639'),stone=C('#8f8270'),plaster=C('#aa9c83'),iron=C('#5c594d'),pine=C('#9e825d');
const yards=[
 {id:18,face:'east',label:'farrier',wall:'#a9977d',base:'#897a6c',oak:'#51453a',roof:'#6c685d',trim:'#b0a289',door:'#6d583e',hips:.16,roofH:2.49,sets:[4.82,7.18,9.82],bay:3,u:-1.25},
 {id:22,face:'east',label:'coach shed',wall:'#9fa393',base:'#8d8978',oak:'#514a3e',roof:'#656051',trim:'#a8a48e',door:'#535447',hips:.25,roofH:3.1,sets:[4.95,7.88,10.41],bay:3,u:.22},
 {id:26,face:'north',label:'hay weighing room',wall:'#ad9e86',base:'#857a68',oak:'#504333',roof:'#655044',trim:'#a69a7e',door:'#6c563c',hips:.13,roofH:2.58,sets:[4.55],bay:4,u:0},
];
function frameCut(u,y0,w,y1,shoulder){
 return [[u-w/2,y0],[u-w/2,y1-shoulder],[u-w*.39,y1],[u+w*.39,y1],[u+w/2,y1-shoulder],[u+w/2,y0]];
}
function shell(d,t,w,a,b,holes,skin,depth=.39){
 const shape=new T.Shape([[-w/2,a],[w/2,a],[w/2,b],[-w/2,b]].map(p=>new T.Vector2(...p)));
 for (const q of holes)shape.holes.push(new T.Path(q.map(p=>new T.Vector2(...p))));
 d.add('plaster',new T.ExtrudeGeometry(shape,{depth,bevelEnabled:false,steps:1}).translate(0,0,-depth),skin,t,.016);
}
function corners(d,t,w,low,high,tone,seed){
 for(const side of [-1,1])for(let j=0,h=low;h+.23<high;j++,h+=.38){
  const r=.19+.19*(j%2),u=side*(w/2-r/2+.009);
  d.add('limestone',prism([[u-r/2,h+.031],[u+r*.49,h+.014],[u+r/2,h+.326],[u-r*.44,h+.35]],-.055,.048+.04*R(seed+j*37)),tone.clone().multiplyScalar(.83+.23*R(seed+j*173)),t);
 }
}
function timber(d,t,w,bottom,top,cut,seed,paint){
 const count=Math.ceil(w/.225),span=w/count;
 for(let j=0;j<count;j++){
  const u=span*(j+.5-count*.5),use=R(seed+71*j);
  if(cut.some(a=>u+span/2>a[0]&&u-span/2<a[1]))continue;
  const x0=u-span*.46,x1=u+span*.47,h=top+.023*use;
  d.add('oak',prism([[x0,bottom+.01],[x1,bottom],[x1,h-.012],[x0+.007,h]],-.053,.034+use*.041),paint.clone().multiplyScalar(.78+.33*use),t,.026);
 }
}
function plankDoor(d,t,u,w,y0,y1,paint,seed,z=-.255){
 const k=11,span=w/k;
 for(let i=0;i<k;i++){
  const x=u+span*(i+.5-k/2);
  d.box('oak',span*.928,y1-y0,.094,x,(y0+y1)*.5,z,paint.clone().multiplyScalar(.74+.35*R(i*87+seed)),t);
 }
 for(const y of [y0+.25,y1-.36])d.box('iron',w-.21,.071,.046,u,y,z+.066,iron,t);
}
function lintel(d,t,u,w,y,paint){
 d.add('oak',prism([[u-w*.60,y-.04],[u+w*.60,y-.026],[u+w*.55,y+.157],[u-w*.53,y+.169]],-.18,.153),paint,t);
 for(const k of [-1,1])d.box('oak',.17,1.71,.194,u+k*w*.49,y-.847,-.006,paint,t);
}
function knownStable(d,t,type,width,height){
 const back=type==='rear',holes=[],bay=back?[[-5.6,2.52,1.33,2.88],[.32,3.34,1.33,3.42],[5.50,2.06,1.37,2.87]]:[[0,Math.min(width-.92,2.67),1.44,3.13]];
 for(const [x,w,y,h] of bay)holes.push(frameCut(x,y,w,h,.09));
 shell(d,t,width,.95,height,holes,plaster,.502);corners(d,t,width,1.03,height,stone,31);
 for(const [i,[u,w,y,h]] of bay.entries()){
  const col=oak.clone().lerp(pine,.17+R(i+91)*.13);
  d.add('oak',prism(frameCut(u,y,w,h,.09),-.61,-.46),col.clone().multiplyScalar(.54),t);
  lintel(d,t,u,w,h,col);
  d.box('limestone',w+.33,.139,.49,u,y-.051,.095,stone.clone().lerp(plaster,.18),t);
  for(const s of [-1,1])d.box('oak',.084,h-y,.33,u+s*(w/2-.025),(h+y)*.50,-.204,col.clone().multiplyScalar(.78),t);
  if(back&&i===1){
   for(let n=0;n<10;n++){
    const x=u+(n-4.5)*.325;
    d.box('oak',.093,h-y-.12,.093,x,(h+y)/2,-.087,col,t);
   }
   d.box('oak',w+.09,.132,.15,u,y+.51,-.052,col,t);
   // Actual round hitch rings, rather than painted discs in the stall.
   for(const s of [-1,1])d.add('iron',new T.TorusGeometry(.091,.020,7,15).translate(u+(w/2+.31)*s,y-.27,.110),iron,t);
  }else{
   for(let j=0;j<7;j++)d.box('oak',w*.93,.079,.128,u,y+.164+j*.171,-.202,col.clone().multiplyScalar(.78+.32*R(i*73+j*79)),t);
  }
 }
 // Structural timber remains within the original wall's small trim allowance.
 d.box('oak',width+.02,.176,.171,0,height-.136,.073,oak,t);
 for(const person of [-1,1])for(const [u,w,y,h] of bay){
  const a=u+person*w*.52,b=a+person*.47;
  if(Math.abs(b)<width/2-.07)d.bar('oak',[a,h+.04,.055],[b,h+.47,.045],.136,.125,oak,t);
 }
 if(back){
  // Thin smoke-silver hay hood keeps the rear silhouette distinct without
  // changing the original roof or putting a post on the public rear path.
  for(let j=0;j<24;j++){
   const u=-6.99+j*.580,va=.03+R(j*87)*.021;
   const p=[u,4.46,-.061,u+.584,4.45,-.061,u,4.19,.33+va,u+.584,4.191,.33+va];
   d.add('tile',surf(p,[0,2,1,1,2,3]),C('#625c4d').multiplyScalar(.81+.30*R(j*49)),t);
  }
  d.box('oak',14.1,.116,.12,0,4.16,.34,oak,t);
 }
}
import {coachYardCheeks} from './yard-hall-masses.mjs';
function coachFace(d,t,s,w,h,opt){
 const Cw=C(s.wall),S=C(s.base),O=C(s.oak),P=C(s.door),D=C(s.trim);
 const u=s.u,Y=s.id===26?3.04:3.29,W=s.id===26?3.55:3.28;
 const arc=frameCut(u,.155,W,Y,.318);
 const service=opt.serviceNorth?lowerServiceFaces(26,w,d,t,prism):null;
 const loft=opt.coachLoft&&s.id===22;
 const levels=s.sets.flatMap((y,j)=> (j===0&&s.id===18?[-w*.275,w*.23]:[-w*.265,0,w*.265]).filter(v=>!loft||j!==0||v!==0).map(v=>[v,y,.99,1.27]));
 const hay=opt.hayLoft?frameHayLoft(d,t,prism,w,'north'):null;
 const holes=[arc,...(hay?hay.cuts:levels.map(([x,y,w,h])=>frameCut(x,y-h*.5,w,y+h*.5,.049)))];
 const loftCut=loft?frameCut(0,4.19,2.22,6.18,.34):null;
 if(loftCut)holes.push(loftCut);
 if(service)holes.push(...service.cuts);
 shell(d,t,w,0,h,holes,Cw,.47);
 if(loft){
  // Upper loading loft inset into the east masonry. No balcony on the street.
  const y0=4.155,y1=6.42;
  timber(d,t,w,y0,y1,[[-1.20,1.20],[-w*.265-.61,-w*.265+.61],[w*.265-.61,w*.265+.61]],s.id*19,O.clone().lerp(C('#6b6652'),.55));
  d.box('oak',w-.03,.17,.217,0,y1,.029,O,t);
  d.add('oak',prism(loftCut,-.673,-.578),O.clone().multiplyScalar(.49),t);
  plankDoor(d,t,0,1.85,4.231,5.84,P,s.id+51,-.49);
  d.add('oak',prism([[-1.25,5.83],[-.92,6.29],[.92,6.29],[1.25,5.83],[1.05,5.78],[.825,6.08],[-.825,6.08],[-1.05,5.78]],-.27,.093),O,t);
  for(const e of [-1,1])d.box('oak',.166,1.61,.346,e*1.09,5.021,-.073,O,t);
  d.box('limestone',2.43,.128,.45,0,4.19,-.037,S,t);
  for(const e of [-1,1]){
   const x=e*(w*.385);
   d.bar('oak',[x,y0,.067],[x-e*.51,y1,.067],.135,.12,O,t);
  }
 }
 const plinth=opt.frontagePlinth?buildTradePlinth(d,t,w,[[u-W*.57,u+W*.57]],S,s.id*901,1.045):null;
 if(service)opt.serviceReceipt(service.fit());
 if(!opt.frontagePlinth&&!service&&!opt.coachCheeks)for(let i=0;i<3;i++){
  const y=.041+i*.221;
  for(let x=-w/2+.007,j=0;x<w/2-.091;j++){
   const r=Math.min(w/2,x+.33+.53*R(j*67+i*149+s.id));
   if((x>u+W*.57||r<u-W*.57)&&r-x>.12)
    d.add('limestone',prism([[x+.018,y+.01],[r-.014,y+.009],[r-.001,y+.191],[x+.023,y+.21]],-.08,.074),S.clone().multiplyScalar(.81+.27*R(j*157+i*71+s.id)),t,.02);
   x=r+.012;
  }
 }
 if(opt.coachCheeks)opt.cheekProof(coachYardCheeks({d,t,w,archU:u,archW:W,prism}));
 const back=s.id===18?-.91:-.73;
 d.add('oak',prism(arc,back-.075,back),O.clone().multiplyScalar(.58),t);
 lintel(d,t,u,W,Y,O);
 for(const k of [-1,1])d.box('limestone',.17,Y-.20,.61,u+k*(W*.52),(Y+.16)*.5,-.35,S,t);
 d.box('limestone',W+.46,.146,1.07,u,.101,-.425,S.clone().lerp(D,.22),t);
 if(opt.isDoor){
  // The lot 26 doorway stays centered on its native north entrance.
  plankDoor(d,t,u,W*.86,.19,Y-.15,P,s.id,back+.11);
 }else if(s.id===18){
  d.box('oak',W-.2,.159,.72,u,1.09,-.57,O.clone().lerp(pine,.36),t);
  d.add('iron',new T.TorusGeometry(.244,.055,7,23).scale(.79,1,1).rotateX(Math.PI*.5).translate(u-1.03,1.22,-.59),iron,t);
  for(let j=0;j<3;j++)d.box('iron',.083,.083,.40,u+.34+j*.26,1.22,-.48,iron.clone().multiplyScalar(.82+.12*j),t);
 }else{
  // Half-closed coach doors, tucked into the deep reveal.
  for(const side of [-1,1]){
   const v=u+side*W*.335;
   plankDoor(d,t,v,W*.289,.18,Y-.16,P,s.id+side,-.456);
  }
  const z=-.36;
  d.add('oak',new T.TorusGeometry(.51,.068,7,27).translate(u,1.15,z),O.clone().lerp(pine,.31),t);
  for(let j=0;j<8;j++){
   const v=j*Math.PI/4;
   d.bar('oak',[u,1.15,z],[u+.469*Math.cos(v),1.15+.469*Math.sin(v),z],.059,.056,pine,t);
  }
 }
 // The loft band has its own surface and cut slots. It reads as a timber
 // upper floor rather than rows of stock doors stuck to a plaster plane.
 if(hay)opt.hayReceipt(hay.fit());
 else {
 timber(d,t,w,3.6,4.11,[],s.id*49,O.clone().lerp(pine,.39));
 d.box('oak',w+.03,.104,.168,0,4.12,.054,O,t);
 for(const [x,y,w0,h0] of levels){
  d.box('glass',w0+.13,h0+.077,.074,x,y,-.406,C('#303731'),t);
  d.box('oak',w0+.18,.103,.224,x,y-h0*.50-.035,.014,O,t);
  for(let j=0;j<3;j++)d.box('oak',.073,h0-.06,.091,x+(j-1)*w0*.25,y,-.271,O,t);
  for(const a of [-1,1])d.box('limestone',.124,h0+.112,.197,x+a*w0*.50,y,.018,D,t);
 }
 }
 corners(d,t,w,1.13,h,S.clone().lerp(D,.24),s.id*188);
 if(plinth){
  d.box('oak',W+.60,.123,.316,u,Y+.149,.068,O,t);
  for(const x of [-1,1])d.bar('oak',[u+x*W*.53,Y-.493,.094],[u+x*W*.42,Y+.104,.154],.137,.139,O,t);
 }
 d.box('oak',w+.052,.195,.216,0,h-.104,.039,O,t);
 return plinth;
}
function workyardGround(d,floorY,replaceRearSetts){
 const strips=[
  {x0:-41.64,x1:-30.65,z0:-59.31,z1:-35.47,dir:0},
  {x0:-30.59,x1:-9.94,z0:-37.43,z1:-32.25,dir:1},
 ];
 const loam=C('#817464'),grit=C('#8c7c66'),flags=C('#a49983'),sections=[];
 const safe=(x,z)=>{const y=floorY(x,z);return y===null||y<-.07||y>.21?null:y;};
 for(const s of strips){
  if(replaceRearSetts&&s.dir===1)continue;
  let grounded=0,stoneCount=0;
  const width=s.dir?s.z1-s.z0:s.x1-s.x0,start=s.dir?s.x0:s.z0,end=s.dir?s.x1:s.z1,edge=s.dir?s.z0:s.x0,n=21;
  const project=(x,z)=>s.dir?[z,x]:[x,z];
  for(let j=0;j<66;j++)for(let k=0;k<14;k++){
   const p=[];let c;
   for(const [a,b] of [[k,j],[k,j+1],[k+1,j],[k+1,j+1]]){
    const [x,z]=project(edge+width*a/14,start+(end-start)*b/66),y=safe(x,z);
    if(y===null){p.length=0;break;}p.push(x,y+.009,z);
   }
   if(p.length!==12)continue;
   c=loam.clone().lerp(grit,.25+.53*R(j*51+k*73+s.dir));
   d.add('bed',surf(p,s.dir?[0,2,1,1,2,3]:[0,1,2,1,3,2]),c,null,.018);grounded++;
  }
  for(let row=0;row<n;row++){
   const center=edge+width*(row+.5)/n,wt=width/n*.451;
   const border=row<2||row>=n-2,dirt=s.dir?row>3&&row<16:row>4&&row<16;
   for(let k=0,z=start+.14*(row%3);z<end-.13;k++){
    const seed=k*47+row*79+s.dir*51,w=(border?.653:.479)*(.76+.39*R(seed)),tip=Math.min(end,z+w),mid=(z+tip)/2;
    const [x,q]=project(center,mid),g=safe(x,q);
    if(g!==null&&!((dirt&&R(seed+13)<(s.dir?.81:.39))||tip-z<.14)){
     const r=.035+.046*R(seed+16),u0=center-wt,u1=center+wt;
     const pts=[[u0+r,z],[u1-r,z],[u1,z+r],[u1,tip-r],[u1-r,tip],[u0+r,tip],[u0,tip-r],[u0,z+r]];
     const v=[],ix=[];
     for(const p of [0,1])for(const [u,z] of pts){
      const [ax,az]=project(p?u*.89+center*.11:u,p?z*.91+mid*.09:z);
      v.push(ax,g+(p?.018+.016*R(seed+37):.006),az);
     }
     for(let j=1;j<7;j++)ix.push(8,8+j+1,8+j);
     for(let j=0;j<8;j++){const a=(j+1)%8;ix.push(j,j+8,a,a,j+8,a+8);}
     if(s.dir)ix.reverse();
     d.add('road',surf(v,ix),grit.clone().lerp(flags,border?.62:.14+.31*R(seed+172)).multiplyScalar(.83+.28*R(seed+59)),null,.014);stoneCount++;
    }
    z=tip+.008;
   }
  }
  sections.push({bounds:s,grounded,stoneCount});
 }
 return sections;
}
export function renovateStableYard({scene,base,lots,floorY,replaceRearSetts=false,fittedEastRoofs=false,coachLoft=false,tradeBase=false,frontagePlinths=false,twoServiceFaces=false,hayLoft=false,coachCheeks=false,stableParkWorkfloors=false,arrivalWorkshopMasses=false,farrierAndZip=false,westVentilation=false,roofHallsEnabled=false,bearingWalls=false,twoTradeRearWalls=false,serviceFrontageJoins=false,hayReceiving=false,coachAxleStores=false}){
 const bearingFaces=[];
 const plinths=[],serviceFaces=[],hayFaces=[],cheekReceipts=[],workfloorReceipts=[];
 const picked=new Set(yards.map(s=>s.id)),lookup=new Map(),hidden=[],proof=[],back=[],roofFits=[],tradeFaces=[];
 const native=/^Stable_(rear_plaster|lime_plaster_wall(?:_1)?)(?:\d{3})?$/i;
 const fallback=/^Stable.*(rear.plaster|lime.plaster.wall)(?:[_.]00[1])?$/i;
 base.traverse(o=>{
  if(!o.isMesh)return;const id=tag(o,base);
  if(picked.has(id)){
   lookup.set(id,(lookup.get(id)??0)+1);hidden.push(o);
  }else if(native.test(o.name)||fallback.test(o.name)){
   const b=new T.Box3().setFromObject(o),g=b.getCenter(new T.Vector3());
   if((Math.abs(g.x+19)<.04&&Math.abs(g.z+38.30)<.04)||(Math.abs(g.x+27.60)<.04&&(Math.abs(g.z+42.1)<.04||Math.abs(g.z+52.30)<.04)))back.push({o,b,g});
  }
 });
 if(lookup.size!==3||back.length!==3)throw Error('Stable rear/side donor mismatch: '+back.map(p=>p.o.name));
 const d=drafter();
 for(const {o,b,g} of back){
  const rear=Math.abs(g.x+19)<.04,ww=rear?b.max.x-b.min.x:b.max.z-b.min.z;
  const t=new T.Matrix4().makeRotationY(rear?0:-Math.PI/2).setPosition(rear?g.x:b.min.x,0,rear?b.max.z:g.z);
  const workBay=rear&&arrivalWorkshopMasses?d.preserveShading(count=>knownStable(count,t,'rear',ww,b.max.y),
   ()=>stableWorkBay({d,t,w:ww,h:b.max.y,prism,surf,hayReceiving})):null;
  const westWall=!rear&&westVentilation?d.preserveShading(count=>knownStable(count,t,'west',ww,b.max.y),
   ()=>buildStableWestVentilation({d,t,w:ww,h:b.max.y,prism,surf})):null;
  if(!workBay&&!westWall)knownStable(d,t,rear?'rear':'west',ww,b.max.y);
  if(rear&&workBay&&bearingWalls)bearingFaces.push(d.preserveShading(()=>{},()=>buildStableBearings({d,t,w:ww,side:'rear',prism,surf})));
  const footwall=serviceFrontageJoins?d.preserveShading(()=>{},()=>buildStableFootwall({d,t,w:ww,prism,surf,side:rear?'rear':'west'})):null;
  proof.push({...(footwall?{footwall}:{}),source:o.name,bounds:[b.min.toArray(),b.max.toArray()],opening:rear?'rear work windows':'west barn vent',...(workBay?{workBay}:{}),...(westWall?{westWall}:{})});
 }
 for(const s of yards){
  const l=lots[s.id-1],cx=(l.x0+l.x1)/2,cz=(l.z0+l.z1)/2,w=l.x1-l.x0-.8,k=l.z1-l.z0-.8;
  for(const [face,yaw,x,z,ww] of [
   ['north',Math.PI,cx,l.z0+.40,w],['south',0,cx,l.z1-.40,w],['east',Math.PI*.5,l.x1-.40,cz,k],['west',-Math.PI*.5,l.x0+.40,cz,k]
  ]){
   const t=new T.Matrix4().makeRotationY(yaw).setPosition(x,0,z);
   if(face===s.face){const p=coachFace(d,t,s,ww,l.h,{isDoor:face==='north',coachLoft,frontagePlinth:frontagePlinths&&s.id===18,serviceNorth:twoServiceFaces&&s.id===26,serviceReceipt:proof=>serviceFaces.push({face,...proof}),hayLoft:hayLoft&&s.id===26,hayReceipt:proof=>hayFaces.push(proof),coachCheeks:coachCheeks&&s.id===22,cheekProof:proof=>cheekReceipts.push(proof)});if(p)plinths.push({lot:s.id,face,...p});
    if(bearingWalls&&hayLoft&&s.id===26&&face==='north')bearingFaces.push(d.preserveShading(()=>{},()=>buildStableBearings({d,t,w:ww,side:'weigh',prism,surf})));}
   else if(farrierAndZip&&s.id===18&&face==='west')workfloorReceipts.push(d.preserveShading(count=>frontWall(count,ww,l.h,t,s,{doors:false,short:true,back:false}),()=>buildFarrierLaneWall({d,t,w:ww,h:l.h})));
   else if(stableParkWorkfloors&&s.id===22&&face==='south')workfloorReceipts.push(buildStableParkWorkfloor({d,t,w:ww,h:l.h,s,frontWall,prism,coachAxleStores}));
   else if(tradeBase&&s.id===26&&['south','west'].includes(face))tradeFaces.push(twoTradeRearWalls?
    d.preserveShading(count=>tradeWall(count,ww,l.h,t,s,face,prism),()=>tradeWall(d,ww,l.h,t,s,face,prism,
      args=>{
       const old=q=>buildRearTradeUpper({...args,d:q,surf,id:26});
       return hayReceiving&&face==='west'?d.preserveShading(old,()=>stableWestHayGallery({...args,surf})):old(d);
     })) : tradeWall(d,ww,l.h,t,s,face,prism));
   else frontWall(d,ww,l.h,t,s,{doors:face==='north'||face==='south',short:face==='east'||face==='west',back:face==='north'});
  }
  const {fittedHips}=roof(d,{...s,seatChimney:true,fitHipEdges:(fittedEastRoofs&&s.id===26)||(coachLoft&&s.id===22)},l.h,w,k,new T.Matrix4().makeTranslation(cx,0,cz));
  if(fittedHips)roofFits.push({lot:s.id,...fittedHips});
 }
 const route=[];
 for(let z=-58.8;z<=-34.8;z+=.4)for(const x of [-38,-36,-34]){
  const y=floorY(x,z);if(y===null||y<-.065||y>.255)throw Error('Missing original stable cartway support '+[x,z,y]);
  route.push([x,y,z]);
 }
 for(let x=-29.8;x<=-11;x+=.4)for(const z of [-36.5,-34.9,-33.5]){
  const y=floorY(x,z);if(y===null||y<-.07||y>.255)throw Error('Missing original stable rear path support '+[x,z,y]);
  route.push([x,y,z]);
 }
 const terrain=workyardGround(d,floorY,replaceRearSetts),roofHalls=roofHallsEnabled?rebuildStableRoof(d,base):null,g=new T.Group();g.name='Procedural Stable rear wall and neighboring coach yard';const triangles=d.attach(g);
 for(const o of [...hidden,...back.map(p=>p.o)])o.visible=false;
 scene.add(g);
 return {...(bearingFaces.length?{bearingFaces}:{}),...(roofHalls?{roofHalls}:{}),...(workfloorReceipts.length?{workfloorReceipts}:{}),...(cheekReceipts.length?{cheekReceipts}:{}),...(hayFaces.length?{hayFaces}:{}),...(serviceFaces.length?{serviceFaces}:{}),...(plinths.length?{plinths}:{}),...(tradeFaces.length?{tradeFaces}:{}),...(coachLoft?{coachLoft:{lot:22,side:'east',openingWidth:2.22,recess:.578,unchangedGroundBay:true}}:{}),...(roofFits.length?{roofFits}:{}),houses:yards.map(x=>({id:x.id,label:x.label})),outerWalls:proof,route,terrain,triangles,sourceRenderMeshesReplaced:hidden.length+back.length,stableInteriorEdited:false,nativeGeometryChanged:false,collidersChanged:false};
}
