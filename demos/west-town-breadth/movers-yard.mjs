import {loftSplit,buildSailLoft} from "./sail-loft-projections.mjs";
import {rebuildSailmakerFront} from './sailmaker-working-front.mjs';
import {workyardSplit,buildWorkyardBase} from './northwest-workyard.mjs';
import {seatRopeWorkshopRoof} from './north-service-bearings.mjs';
import {sailmakerLoadingCanopy} from './loading-saddles.mjs';
import {ropeLoftSouth} from "./rope-loft-south-works.mjs";
import {fitDeliveryAlleyWalls} from './delivery-alley-walls.mjs';
import {buildNorthTradeLoft} from './north-trade-lofts.mjs';
import {buildTradePlinth} from './trade-plinths.mjs';
import {supplyFront} from './movers-supply-fronts.mjs';
import {buildCaravanCountingRoom} from './merchant-workrooms.mjs';
import * as T from 'three';
import {drafter,frontWall,prism,roof,surf,tag} from './rebuilt-block.mjs';

const C=s=>new T.Color(s),V=(...p)=>new T.Vector3(...p);
const rand=k=>{const a=Math.sin(k*71.193+.481)*43758.54531;return a-Math.floor(a);};
const yards=[
 {id:12,face:'east',trade:'rope loft',wall:'#b7a890',base:'#858375',oak:'#493c2e',roof:'#56655d',trim:'#ad9f83',door:'#514436',hips:.3,roofH:2.34,sets:[5.3,8.45],bay:2,widths:[[-1.7,1.57],[1.25,2.12]],canopy:'#776446'},
 {id:14,face:'east',trade:'wheelwright',wall:'#9b9c86',base:'#838271',oak:'#4b4436',roof:'#4e5b55',trim:'#a49c80',door:'#554a3d',hips:.07,roofH:3.1,sets:[5.33,8.28,10.7],bay:3,widths:[[-2.58,2.71],[1.25,2.7]],canopy:'#5e6d63'},
 {id:15,face:'west',trade:'caravan office',wall:'#b7a78e',base:'#8b7962',oak:'#5e4935',roof:'#6a6253',trim:'#a7987f',door:'#67563c',hips:0,roofH:2.81,sets:[5.1,7.57],bay:3,widths:[[-2.24,2.7],[1.56,2.38]],canopy:'#ad7545'},
 {id:19,face:'west',trade:'sailmaker',wall:'#a5a18c',base:'#807766',oak:'#464839',roof:'#556056',trim:'#9d937e',door:'#564a3a',hips:.27,roofH:1.86,sets:[5.03],bay:3,widths:[[-1.34,2.46],[1.76,2.3]],canopy:'#938363'},
];
function sling(d,t,u,w,z,h,c,id){
 const p=[],nx=19,nz=12;
 for(let i=0;i<=nx;i++)for(let j=0;j<=nz;j++){
  const s=i/nx,v=j/nz,r=Math.sin(s*3.14159),edge=Math.sin(v*3.14159);
  p.push(u+(s-.5)*w,h-.52*v-.22*r*edge-.072*v*Math.cos(s*7*3.14159),z+v*.80);
 }
 // The two faces need opposite winding, not a thick solid awning board.
 for(let i=0;i<nx;i++){
  const a=i*(nz+1),b=a+nz+1,indices=[];
  for(let j=0;j<nz;j++)indices.push(a+j,a+j+1,b+j,b+j,a+j+1,b+j+1);
  const band=(i>1&&i<4)||(i>14&&i<17)||i===9;
  const dye=c.clone().lerp(C(id===15?'#c5a06c':'#b7ab86'),band?.57:.06);
  d.add('linen',surf(p,indices),dye,t,.017);
  d.add('linen',surf(p,indices.slice().reverse()),dye,t,.017);
 }
 for(let k=0;k<7;k++){
  const a=u-w/2+(k+.5)*w/7,drop=.138+.054*rand(id+k*71);
  d.add('linen',prism([[a-w/15,h-.49],[a+w/15,h-.48],[a+w/16,h-.53-drop],[a,h-.59-drop],[a-w/16,h-.54-drop]],z+.777,z+.794),c.clone().multiplyScalar(.89+.118*rand(id+k*23)),t,.03);
 }
}
function timberHall(d,s,w,h,t,continuousPlinth=false,lofts=null,loadingSaddles=null,ropeRoof=null,ropePlinth=false,sailWorking=null,countingRoom=null,sailLoftProjections=null){
 const frame=C(s.oak),plaster=C(s.wall),ash=C(s.base),light=C('#998269'),closed=C('#322e23');
 const bays=s.widths.map(([u,span],i)=>({u,span,y0:i===0?.22:.37,y1:i===0?3.0:2.61,load:i===0}));
 const upper=s.sets.flatMap((y,i)=> (i===0&&s.id!==15?[-w*.245,w*.245]:[-w*.31,0,w*.31]).map((u,j)=>({u,y0:y-.52,y1:y+.60,span:j===1&&s.id===12?.94:1.21})));
 const wallTop=sailLoftProjections?loftSplit:countingRoom?4.13:lofts?4.36:h;
 const outline=new T.Shape([[-w/2,0],[w/2,0],[w/2,wallTop],[-w/2,wallTop]].map(p=>new T.Vector2(...p)));
 for(const {u,y0,y1,span} of [...bays,...(lofts||countingRoom||sailLoftProjections?[]:upper)]){
  outline.holes.push(new T.Path([[u-span/2,y0],[u-span/2,y1],[u+span/2,y1],[u+span/2,y0]].map(p=>new T.Vector2(...p))));
 }
 d.add('plaster',new T.ExtrudeGeometry(outline,{depth:.35,bevelEnabled:false,steps:1}).translate(0,0,-.35),plaster,t,.013);
 const regularPlinth=q=>{for(let i=0;i<4;i++) {
  const y=i*.206+.08;
  for(let u=-w*.5+(i%2)*.24;u<w*.5-.055;){
   const v=Math.min(w*.5,u+.37+rand(s.id*27+u*81+i*9)*.62);
   if(!bays.some(q=>u<=q.u+q.span/2+.18&&v>=q.u-q.span/2-.18)&&v-u>.1){
    q.add('limestone',prism([[u+.016,y+.004],[v-.022,y],[v-.009,y+.158],[v-.04,y+.19],[u+.007,y+.18]],-.03,.044+rand(u*190+s.id+i)*.021),ash.clone().multiplyScalar(.77+.27*rand(u*47+s.id+i*6)),t,.044);
   }
   u=v+.012;
  }
 }
 };
 const cuts=bays.map(q=>[q.u-q.span*.50-.165,q.u+q.span*.50+.165]);
 const plinth=ropePlinth?d.preserveShading(regularPlinth,()=>buildTradePlinth(d,t,w,cuts,ash,s.id*336,1.294)):
  continuousPlinth?buildTradePlinth(d,t,w,cuts,ash,s.id*336,1.048):null;
 if(!plinth){if(sailWorking)d.preserveShading(regularPlinth,()=>{});else regularPlinth(d);}

 if(lofts)lofts.push(buildNorthTradeLoft(d,t,prism,s,w,h));
 else if(countingRoom||sailLoftProjections){
   d.reserveShadingSeeds(9*upper.length);
 }else for(const q of upper){
  const cy=(q.y0+q.y1)/2,hh=q.y1-q.y0;
  d.box('glass',q.span+.08,hh+.09,.055,q.u,cy,-.30,C('#28322d'),t);
  for(const j of [-1,1]){
   d.box('oak',.101,hh+.16,.21,q.u+j*q.span*.50,cy,-.005,frame,t);
   d.box('oak',q.span+.36,.102,.21,q.u,cy+j*(hh/2+.023),-.011,frame,t);
   d.box('oak',q.span*.25,hh-.12,.09,q.u+j*q.span*.655,cy,.021,frame.clone().lerp(light,.22),t);
  }
  d.box('oak',.051,hh,.069,q.u,cy,-.173,frame,t);
  d.box('iron',q.span,.045,.071,q.u,cy,-.173,frame,t);
 }
 for(const [i,q] of bays.entries()){
  const {u,span,y0,y1,load}=q,cy=(y0+y1)/2,hh=y1-y0,recess=load?1.15:.88;
  for(const j of [-1,1]){
   d.box('oak',.178,hh+.11,.29,u+j*(span*.5+.045),cy-.042,-.05,frame,t);
   d.box('plaster',.104,hh,.83,u+j*(span*.5-.024),cy,-.60,plaster.clone().multiplyScalar(.57),t);
  }
  d.box('oak',span+.31,.185,.317,u,y1+.067,-.004,frame,t);
  d.box('limestone',span+.10,.094,recess+.02,u,y0-.043,-.54,ash,t);
  for(let j=0;j<10;j++){
   const v=u-span/2+(j+.5)*span/10;
   d.box('oak',span/10-.015,hh-.009,.10,v,cy,-recess,frame.clone().lerp(closed,.39).multiplyScalar(.79+.23*rand(s.id*49+j*9+i)),t);
  }
  d.box('oak',span-.03,.10,.94,u,1.02,-.53,frame.clone().lerp(light,.21),t);
  if(sailWorking){d.reserveShadingSeeds(load?5:3);}
  else if(s.id===14&&load){
   const center=u+.51;
   d.add('oak',new T.TorusGeometry(.56,.069,7,32).translate(center,1.61,-.72),frame.clone().lerp(light,.44),t);
   d.add('iron',new T.TorusGeometry(.626,.033,6,32).translate(center,1.61,-.70),C('#615843'),t);
   for(let j=0;j<8;j++){
    const a=j*2*Math.PI/8;
    d.bar('oak',[center,1.61,-.70],[center+.54*Math.cos(a),1.61+.54*Math.sin(a),-.70],.066,.049,light,t);
   }
   d.box('iron',.14,.17,.08,center,1.61,-.653,C('#655864'),t);
  }else if(s.id===12&&load){
   for(let k=0;k<3;k++){
    const p=V(u+(k-1)*.36,y1-.61-(k%2)*.19,-.57);
    const torus=new T.TorusGeometry(.17,.032,7,21).scale(.86,1.32,1).translate(...p.toArray());
    d.add('linen',torus,light.clone().multiplyScalar(.76+.22*rand(k+93)),t);
    d.bar('linen',[p.x,p.y+.17,p.z],[p.x+.01,y1-.06,p.z],.045,.04,light,t);
   }
  }else if(s.id===19&&load){
   for(let k=0;k<5;k++){
    const v=u-.74+k*.23;
    d.add('linen',new T.CylinderGeometry(.14,.16,1.40,10).rotateZ(-.22-k*.04).translate(v,1.74,-.77),C(['#a89a78','#797b6e','#8a7662'][k%3]),t);
   }
  }else{
   for(let k=0;k<3;k++)d.box('oak',.29+.06*k,.18,.34,u+(k-1)*.38,1.17,-.49,light.clone().multiplyScalar(.75+.14*k),t);
  }
 }
 const canY=s.id===19?3.39:3.67;
 const canS=s.id===12?.73:s.id===15?1.11:1;
 const canU=s.id===15?-.61:s.id===19?.20:-.37;
 const canW=w*.67*canS;
 if(ropeRoof){
  // Old sail: 19 double-sided bands, seven hems and three rails. Keep
  // the subsequent original meshes' tint seeds unchanged.
  d.reserveShadingSeeds(19*2+7+3);
  ropeRoof.receipt.push(seatRopeWorkshopRoof({d:ropeRoof.d,t,y:canY,u:canU,w:canW,prism,surf}));
 }
 else if(loadingSaddles)loadingSaddles.push(sailmakerLoadingCanopy({d,t,w:canW,y:canY,u:canU,surf,prism}));
 else {
 sling(d,t,canU,canW,.018,canY,C(s.canopy),s.id);
 const depth=.74;
 d.bar('oak',[canU-canW/2,canY-.51,depth],[canU+canW/2,canY-.51,depth],.071,.068,frame,t);
 for(const a of [-1,1]) {
  const u=canU+a*(canW*.46);
  d.bar('oak',[u,canY-.57,depth],[u,canY-1.09,.055],.106,.09,frame,t);
 }
 }
 if(sailLoftProjections)d.reserveShadingSeeds(15);
 else if(s.id===12||s.id===19){
  const uy=s.id===12?5.11:4.67,uc=s.id===12?-1.27:-1.04,W=s.id===12?2.38:2.15;
  const front=.43,back=.02,upper=uy+1.18;
  d.box('oak',W+.20,.162,.66,uc,uy,front*.47,frame,t);
  d.box('plaster',W,.42,.11,uc,uy+.255,front,plaster.clone().multiplyScalar(.91),t);
  for(const j of [-1,-.33,.33,1])d.box('oak',.101,1.2,.125,uc+j*W/2,uy+.59,front,frame,t);
  for(const j of [-.67,0,.67])d.box('glass',W*.313,.68,.065,uc+j*W/2,uy+.78,front-.041,C('#30372b'),t);
  for(const j of [-1,1]){
   d.box('oak',.099,1.12,.44,uc+j*W/2,uy+.59,.235,frame,t);
   d.bar('oak',[uc+j*(W*.435),uy-.41,back],[uc+j*(W*.435),uy-.047,front],.13,.14,frame,t);
  }
  const cap=surf([uc-W*.58,upper+.39,0,uc+W*.58,upper+.39,0,uc-W*.58,upper+.027,.61,uc+W*.58,upper+.027,.61],[0,2,1,1,2,3]);
  d.add('tile',cap,C(s.roof),t,.055);
  d.box('oak',W*1.16,.093,.095,uc,upper,.62,frame,t);
 }
 // Thick lifting loft opens above the inside workshop without a street pier.
 const p=s.id===12||s.id===19?Math.min(6.16,h-.62):4.39;
 if(sailLoftProjections)d.reserveShadingSeeds(4);
 else if (s.id===12||s.id===19) {
  d.bar('oak',[0,p,.05],[0,p,.71],.145,.151,frame,t);
  d.bar('oak',[0,p-.49,.04],[0,p,.67],.117,.109,frame,t);
  d.bar('linen',[0,p-.061,.65],[0,p-.94,.65],.024,.023,light,t);
  d.add('iron',new T.TorusGeometry(.068,.018,6,15).translate(0,p-.98,.65),ash,t);
 }
 // Angled rafters and continuous next-floor beams give the sheltered edge scale.
 for(const y of (lofts?[canY+.09]:[canY+.09,h-.16]))
  d.box('oak',w,.113,.19,0,y,-.006,frame,t);
 if(continuousPlinth){
  // Connect the first-floor tie to the projecting eaves; avoid decorative
  // orphan braces across bare plaster or through an existing window.
  const y=4.19;
  d.box('oak',w,.157,.184,0,y,.045,frame,t);
  for(const side of [-1,1]){
   const post=side*(w*.5-.154);
   d.box('oak',.139,y-canY+.13,.16,post,(y+canY)*.5,.035,frame,t);
   d.bar('oak',[post,y-.46,.060],[post-side*.421,y-.063,.063],.104,.103,frame,t);
  }
 }else if(countingRoom){
   d.reserveShadingSeeds(4);
   countingRoom.push(d.preserveShading(()=>{},()=>buildCaravanCountingRoom({d,t,w,h,prism})));
 }else if(sailLoftProjections)d.reserveShadingSeeds(2*s.sets.length);
 else if(!lofts){
 for(const [i,y] of s.sets.entries()){
  if(y+.77>h||i>1)continue;
  const c=frame.clone().multiplyScalar(.93);
  for(const k of [-1,1]) {
   const u=k*w*.36;
   d.bar('oak',[u,y-.94,.004],[u+k*.65,y-1.48,.004],.151,.118,c,t);
  }
 }
 }
 if(sailLoftProjections)sailLoftProjections.push(d.preserveShading(()=>{},()=>buildSailLoft({d,t,w,h,face:"west",prism,surf})));
 if(sailWorking)sailWorking.push(rebuildSailmakerFront({d,t,w,bays,prism,surf}));
 return plinth;
}
function cartway(d,floorY) {
 const n=24,x0=-98.20,x1=-91.78,z0=-68.5,z1=-34.1;
 let bedPanels=0;
 const supported=(x,z)=>{const y=floorY(x,z);return y!==null&&y>-.082&&y<.22?y:null;};
 // Bare mortar substrate stops the donor's blue paved pattern showing
 // through the actual stone joints; nothing spans a missed ray.
 const nx=15,nz=80;
 for(let j=0;j<nz;j++)for(let k=0;k<nx;k++){
  const a=x0+(x1-x0)*k/nx,b=x0+(x1-x0)*(k+1)/nx,c=z0+(z1-z0)*j/nz,e=z0+(z1-z0)*(j+1)/nz;
  const q=[[a,c],[a,e],[b,c],[b,e]].map(([x,z])=>[x,supported(x,z),z]);
  if(q.some(v=>v[1]===null))continue;
  const p=q.flatMap(([x,y,z])=>[x,y+.010,z]);
  d.add('bed',surf(p,[0,1,2,1,3,2]),C('#645d50').multiplyScalar(.91+.14*rand(j*19+k*71)),null,.032);bedPanels++;
 }
 let count=0;const samples=[];
 const tint=C('#847969'),light=C('#a49b84');
 for(let i=0;i<n;i++){
  const dx=(x1-x0)/n,u=x0+(i+.5)*dx,outer=i<3||i>n-4;
  let z=z0+(i%4)*.108,j=0;
  while(z<z1-.18){
   const a=i*715.13+j*73.16,sz=(outer?.72:.40)*(.74+.42*rand(a));
   const end=Math.min(z+sz,z1),mid=(z+end)/2,xx=u+.022*Math.sin(mid*.69+i),y=floorY(xx,mid);
   if(y!==null&&y>-.082&&y<.22&&(end-z)>.13){
    const w=dx*.935/2,q=.028+.025*rand(a+73),p=[[xx-w+q,z],[xx+w-q*.66,z],[xx+w,z+q],[xx+w,end-q],[xx+w-q,end],[xx-w+q,end],[xx-w,end-q*.77],[xx-w,z+q]];
    const points=[],ix=[];
    for(let k=0;k<2;k++)for(const [x,z] of p)points.push(k?(x*.88+xx*.12):x,k?y+.015+.014*rand(a+28):y+.006,k?(z*.94+mid*.06):z);
    for(let h=1;h<7;h++)ix.push(8,8+h+1,8+h);
    for(let h=0;h<8;h++){const o=(h+1)%8;ix.push(h,h+8,o,o,h+8,o+8);}
    const col=tint.clone().lerp(light,outer?.78:rand(a+83)*.35).multiplyScalar(.78+.38*rand(a+93)-.08*Math.exp(-((Math.abs(xx+95)-.86)**2)/.19));
    d.add('road',surf(points,ix),col,null,.024);count++;
    if(i%6===0&&j%10===0)samples.push([xx,y,mid]);
   }
   j++;z=end+.009;
  }
 }
 return {count,bedPanels,samples,maxRaise:.029,bounds:[x0,z0,x1,z1]};
}

export function rebuildMoversYard({scene,base,lots,floorY,supplyReturns=false,fittedSupplyRoofs=false,frontagePlinths=false,tradeLofts=false,sailWing=false,sealTrade=false,deliveryAlleyWalls=false,ropeLoftSouthWorks=false,loadingSaddles=false,workshopJambs=false,ropeWheelwrightBeds=false,reservoirAndSailworks=false,joinedExteriors=false,workyard=false,sailmakerFront=false,merchantWorkrooms=false,sailLoftProjection=false,wheelwrightWorks=false}){
 const ids=new Set(yards.map(t=>t.id)),counts=new Map(),meshes=[],receipts=[],supplyFaces=[],hipFits=[],plinths=[],deliveryAlley=[],ropeWorks=[],loadingReceipts=[],ropeRoof=[],caravanVerge=[],workyardReceipts=[],sailWorking=[],countingRooms=[],sailLoftProjections=[];
 base.traverse(o=>{if(!o.isMesh)return;const id=tag(o,base);if(ids.has(id)){counts.set(id,(counts.get(id)??0)+1);meshes.push(o);}});
 if(counts.size!==4)throw Error('Missing source Movers lots');
 const loftReceipts=[],ropeRoofDraft=workshopJambs?drafter():null;
 const d=drafter();
 for(const house of yards) {
  const l=lots[house.id-1],w=l.x1-l.x0-.80,k=l.z1-l.z0-.80,cx=(l.x0+l.x1)/2,cz=(l.z0+l.z1)/2;
  for(const [face,r,x,z,width] of [
   ['north',Math.PI,cx,l.z0+.40,w],['south',0,cx,l.z1-.40,w],['east',Math.PI*.5,l.x1-.40,cz,k],['west',-Math.PI*.5,l.x0+.40,cz,k]
  ]) {
   const t=new T.Matrix4().makeRotationY(r).setPosition(x,0,z);
   if(supplyReturns&&((house.id===14&&face==='north')||(house.id===19&&face==='south'))) supplyFaces.push(wheelwrightWorks&&house.id===14?d.preserveShading(count=>supplyFront(count,t,house,width,l.h,sailWing,sealTrade),()=>supplyFront(d,t,house,width,l.h,sailWing,sealTrade,false,true)):reservoirAndSailworks&&house.id===19?d.preserveShading(count=>supplyFront(count,t,house,width,l.h,sailWing,sealTrade),()=>supplyFront(d,t,house,width,l.h,sailWing,sealTrade,true)):supplyFront(d,t,house,width,l.h,sailWing,sealTrade));
   else if(deliveryAlleyWalls&&((house.id===15&&face==='south')||(house.id===19&&face==='north'))){
    const original=q=>fitDeliveryAlleyWalls({d:q,t,w:width,h:l.h,house,face,frontWall,prism});
    if(sailLoftProjection&&house.id===19){
     deliveryAlley.push(d.preserveShading(original,()=>{
      const rec=fitDeliveryAlleyWalls({d,t,w:width,h:loftSplit,house:{...house,sets:[]},face,frontWall,prism});
      sailLoftProjections.push(buildSailLoft({d,t,w:width,h:l.h,face,prism,surf}));
      return {...rec,upperCutsKept:false};
     }));
    }else deliveryAlley.push(original(d));
   }
   else if(ropeLoftSouthWorks&&house.id===12&&face==="south")ropeWorks.push({lot:12,face,...ropeLoftSouth({d,t,w:width,h:l.h,s:house,prism,frontWall})});
   else if(face===house.face){const p=timberHall(d,house,width,l.h,t,frontagePlinths&&house.id===14,tradeLofts&&[12,14].includes(house.id)?loftReceipts:null,loadingSaddles&&house.id===19?loadingReceipts:null,workshopJambs&&house.id===12?{d:ropeRoofDraft,receipt:ropeRoof}:null,ropeWheelwrightBeds&&house.id===12,sailmakerFront&&house.id===19?sailWorking:null,merchantWorkrooms&&house.id===15?countingRooms:null,sailLoftProjection&&house.id===19?sailLoftProjections:null);if(p)plinths.push({lot:house.id,face,...p});}
   else if(workyard&&house.id===14&&face==='south'){
    d.preserveShading(q=>frontWall(q,width,l.h,t,house,{doors:true}),()=>frontWall(d,width,l.h,t,house,{doors:true,
      workyardBase:{splitY:workyardSplit(14),build:cuts=>workyardReceipts.push(buildWorkyardBase({d,t,w:width,h:l.h,id:14,cuts,prism,surf,wheelwrightWorks}))}}));
   }
   else frontWall(d,width,l.h,t,house,{doors:face==='north'||face==='south',short:face==='east'||face==='west',back:face==='north'});
  }
  const r=roof(d,{...house,seatChimney:true,caravanVerge:joinedExteriors&&house.id===15,fitHipEdges:fittedSupplyRoofs&&[14,19].includes(house.id)},l.h,w,k,new T.Matrix4().makeTranslation(cx,0,cz));
  if(r.caravanVerge)caravanVerge.push(r.caravanVerge);
  if(r.fittedHips)hipFits.push({lot:house.id,...r.fittedHips});
  receipts.push({id:house.id,trade:house.trade,face:house.face,source:counts.get(house.id),doorAxes:[[cx,l.z0+.40],[cx,l.z1-.40]]});
 }
 const shoulders=[];
 for (const hand of [-1,1]){
  const width=.54,xc=-95+hand*3.47;
  for(let z=-59.1,j=0;z<-35.4;j++){
   const dz=.47+.36*rand(j*50+hand),a=z,b=Math.min(-35.37,z+dz),y=floorY(xc,(a+b)/2);
   if(y!==null&&y>-.03&&y<.18){
    const g=new T.BoxGeometry(width,.027,b-a-.024).rotateY((rand(j*194+hand)-.5)*.018).translate(xc,y+.013,(a+b)/2);
    d.add('road',g,C('#a89a81').multiplyScalar(.83+.29*rand(j*88+hand)),null,.024);shoulders.push([xc,y,(a+b)/2]);
   }
   z=b;
  }
 }
 const protectedGround=[];
 for(let z=-65;z<=-32;z+=.5)for(const x of [-97.35,-95,-92.65]){
  const y=floorY(x,z);
  if(y===null||y<-.08||y>.23)throw Error('Unsupported original Movers route '+[x,z,y]);
  protectedGround.push([x,y,z]);
 }
 // Draw side objects within lots and the approved floor finish. No new
 // banner, roof, post or gate piece ever crosses the centre.
 const pavement=cartway(d,floorY);
 const g=new T.Group();g.name='Movers Gate trades and open cartway';
 const triangles=d.attach(g);
 if(ropeRoofDraft){const shelter=new T.Group();shelter.name="Rope loft seated street shelter";ropeRoofDraft.attach(shelter);g.add(shelter);}
 meshes.forEach(o=>o.visible=false);scene.add(g);
 return {...(sailLoftProjections.length?{sailLoftProjections}:{}),...(countingRooms.length?{countingRooms}:{}),...(sailWorking.length?{sailWorking}:{}),...(workyardReceipts.length?{workyardReceipts}:{}),...(caravanVerge.length?{caravanVerge}:{}),...(ropeRoof.length?{ropeRoof}:{}),...(loadingReceipts.length?{loadingReceipts}:{}),...(ropeLoftSouthWorks?{ropeWorks}:{}),...(deliveryAlleyWalls?{deliveryAlley}:{}),...(loftReceipts.length?{tradeLofts:loftReceipts}:{}),...(plinths.length?{plinths}:{}),...(hipFits.length?{hipFits}:{}),...(supplyReturns?{supplyFaces}:{}),lots:receipts,pavement,protectedGround,shoulders,triangles,originalMeshes:meshes.length,nativeGeometryChanged:false,collidersChanged:false,overheadCrossingAdded:false};
}
