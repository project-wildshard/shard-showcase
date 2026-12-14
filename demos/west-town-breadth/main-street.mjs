import {draftOpenTrade} from "./main-street-open-trades.mjs";
import {buildMercerWestWorkwall} from './mercer-zip-workwalls.mjs';
import {buildWeighEastWorkfront,buildLoadingHood} from './market-loading-fronts.mjs';
import {workingBayProfile,fitWorkingBay} from './working-corner-bays.mjs';
import {mainStreetCorner,closeMainStreetCorner} from './main-street-corner-cuts.mjs';
import {fitMarketWorkshopPocket,tintMarketPocketBounce} from './market-workshop-pockets.mjs';
import {mercerEastLower,mercerSouthRainHood} from './mercers-rainfronts.mjs';
import {leaseWestElevation} from './lease-west-elevations.mjs';
import {guildUpperCuts,fitGuildUpperHall} from './market-upper-fronts.mjs';
import {buildWeighHouseRear} from "./weigh-house-rear.mjs";
import {joineryYardElevation} from "./joinery-yard-elevation.mjs";
import {leaseSideWall} from './lease-side-walls.mjs';
import * as T from 'three';
import {weighOpening,buildWeighCounter,fitWeighEave,fitJoinerySpan} from './street-working-fronts.mjs';
import {drafter,frontWall,prism,roof,surf,tag} from './rebuilt-block.mjs';
const C=h=>new T.Color(h);
const unit=n=>{const v=Math.sin(n*81.337+19.17)*43758.54;return v-Math.floor(v);};
const trades=[
 {id:3,front:'south',use:'vacant mercers’ guild',wall:'#b9a489',base:'#8d8876',oak:'#554a37',door:'#675144',roof:'#625348',trim:'#b7a68c',roofH:3.14,hips:.09,bay:3,sets:[4.82],layout:'arcade'},
 {id:4,front:'north',use:'vacant joinery',wall:'#a49b82',base:'#7b7865',oak:'#464237',door:'#585c49',roof:'#576660',trim:'#998d70',roofH:2.04,hips:.40,bay:3,sets:[4.98],layout:'jetty'},
 {id:5,front:'north',use:'vacant weigh house',wall:'#b2a58e',base:'#8e7e69',oak:'#594736',door:'#615041',roof:'#775d4e',trim:'#aa957d',roofH:2.65,hips:.21,bay:3,sets:[4.54],layout:'loggia'},
];
const rect=(x,y,w,h)=>[[x-w/2,y],[x+w/2,y],[x+w/2,y+h],[x-w/2,y+h]];
function opening(x,w,foot,spring){
 const p=[[x-w/2,foot],[x+w/2,foot],[x+w/2,spring]];
 for(let i=1;i<=22;i++){const a=Math.PI*i/22;p.push([x+w/2*Math.cos(a),spring+w*.35*Math.sin(a)]);}
 return p;
}
function shop(d,s,w,h,t,upperHall=false,workshop=null,workingFront=null,joinerySpan=null,openTrades=null){
 const arcade=s.layout==='arcade',jetty=s.layout==='jetty',loggia=s.layout==='loggia';
 const wall=C(s.wall),stone=C(s.base),oak=C(s.oak),trim=C(s.trim),dark=C('#37342a');
 const b=(m,a,y,z,x,cy,cz,c)=>d.box(m,a,y,z,x,cy,cz,c,t);
 const p=(m,path,a,z,c)=>d.add(m,prism(path,a,z),c,t,.018);
 const bays=arcade?[-w*.29,0,w*.29]:jetty?[-w*.25,0,w*.275]:[-w*.275,0,w*.276];
 const profiles=bays.map((x,i)=>{
  const door=Math.abs(x)<.05;
  const width=arcade?(door?2.20:2.76):jetty?(door?1.39:i===0?2.75:3.32):(door?1.97:2.65);
  const foot=door?.085:jetty?(i===0?.30:.86):.42;
  const top=arcade?2.17:jetty?2.88:2.82;
  const path=arcade?opening(x,width,foot,top):rect(x,foot,width,top-foot);
  return {x,width,foot,top,path,door};
 });
 const windows=(jetty?[-w*.31,-w*.11,w*.11,w*.31]:[-w*.29,0,w*.29]).map((x,i)=>({x,y:arcade?4.59:jetty?4.52:4.18,w:jetty?1.23:1.48,h:i%2===0?1.37:1.50}));
 const outer=new T.Shape(rect(0,0,w,h).map(p=>new T.Vector2(...p)));
 for(const path of [...profiles.map(q=>(workingFront?weighOpening(q):q).path),...(upperHall?guildUpperCuts:windows.map(q=>rect(q.x,q.y,q.w,q.h)))])outer.holes.push(new T.Path(path.map(p=>new T.Vector2(...p))));
 d.add('plaster',new T.ExtrudeGeometry(outer,{depth:.48,bevelEnabled:false}).translate(0,0,-.484),wall,t,.012);
 // Closed signed lease slots stay closed; geometry uses real holes and side returns.
 for(const [i,q] of profiles.entries()){
  const stock=(draft)=>{
   const b=(m,a,y,z,x,cy,cz,c)=>draft.box(m,a,y,z,x,cy,cz,c,t);
   const p=(m,path,a,z,c)=>draft.add(m,prism(path,a,z),c,t,.018);
   const {x,width,foot,top,path,door}=q;
   p('oak',path,-1.31,-1.24,dark);
   for(const j of [-1,1]){
    b('limestone',.085,top-foot,.73,x+j*(width*.5-.042),(top+foot)/2,-.85,stone.clone().multiplyScalar(.75));
    b(loggia?'limestone':'oak',.17,top-foot+.13,.19,x+j*(width*.5+.067),(top+foot)/2,.028,loggia?trim:oak);
   }
   b('limestone',width+.10,.096,1.23,x,foot-.048,-.57,stone);
   b('oak',width,.08,.77,x,top-.025,-.83,oak);
   for(let j=0;j<12;j++){
    const xx=x+(j-5.5)*width/12;
    b('oak',width/12-.013,top-foot-.03,.093,xx,(top+foot)/2,-1.17,
      oak.clone().lerp(dark,.25).multiplyScalar(.77+.29*unit(s.id*13+i*67+j*51)));
   }
   if(arcade) for(let k=0;k<17;k++){
    const a=k*Math.PI/17+.012,e=(k+1)*Math.PI/17-.012,rx=width/2,ry=width*.35;
    p('limestone',[[x+rx*Math.cos(a),top+ry*Math.sin(a)],[x+(rx+.19)*Math.cos(a),top+(ry+.21)*Math.sin(a)],[x+(rx+.19)*Math.cos(e),top+(ry+.21)*Math.sin(e)],[x+rx*Math.cos(e),top+ry*Math.sin(e)]],-.08,.124+(k===8?.047:0),trim.clone().multiplyScalar(.81+.22*unit(k+52*i)));
   }else b('oak',width+.35,.19,.24,x,top+.065,.026,oak);
   if(!door){
    b('oak',width*.87,.096,.38,x,foot+.22,-.45,oak);
    if(jetty&&i===1){for(let k=0;k<3;k++) b('oak',.10+k*.026,.54-k*.077,.12,x-.42+k*.36,foot+.49,-.60,trim);}
   }
  };
  if(openTrades&&!q.door&&!workingFront){
   d.preserveShading(stock,()=>stock(openTrades.stock));
   openTrades.bays.push(draftOpenTrade({d:openTrades.draft,t,q,id:s.id,i,prism}));
  }else if(workingFront&&!q.door){
   const ref=workshop?draft=>fitMarketWorkshopPocket({d:draft,t,q,id:s.id,i,prism,surf}):stock;
   workingFront.counters.push(d.preserveShading(ref,()=>buildWeighCounter({d,t,q:weighOpening(q),i,prism,surf})));
  }else if(workshop)workshop.push(d.preserveShading(stock,()=>fitMarketWorkshopPocket({d,t,q,id:s.id,i,prism,surf})));
  else stock(d);
 }
 const stockUpper=put=>{for(const q of windows){
  put('glass',q.w,q.h,.09,q.x,q.y+q.h*.5,-.44,C('#383c36'));
  for(const j of [-1,1]){
   put('oak',.096,q.h+.20,.15,q.x+j*q.w*.53,q.y+.5*q.h,-.029,oak);
   put('oak',q.w+.16,.104,.19,q.x,q.y+q.h*(j+1)*.5,-.005,oak);
  }
  put('limestone',q.w+.26,.106,.29,q.x,q.y-.07,.04,trim);
  put('oak',.052,q.h,.062,q.x,q.y+.5*q.h,-.19,oak);
  put('oak',q.w,.056,.066,q.x,q.y+.61*q.h,-.19,oak);
 }};
 const upper=upperHall?d.preserveShading(q=>stockUpper((m,a,y,z,x,cy,cz,c)=>q.box(m,a,y,z,x,cy,cz,c,t)),()=>fitGuildUpperHall({d,t,w})):null;
 if(!upper)stockUpper(b);
 for(let row=0;row<4;row++){
  for(let a=-w/2+.013+(row%2)*.22,j=0;a<w/2-.13;j++){
   const e=Math.min(w/2-.01,a+.38+.54*unit(j*71+row*7+s.id)),y=.04+.202*row;
   if(e-a>.13&&!profiles.some(q=>y+.17>q.foot-.015&&a<q.x+q.width/2+.14&&e>q.x-q.width/2-.14))
     p('limestone',[[a+.013,y+.013],[e-.019,y],[e-.002,y+.084],[e-.02,y+.184],[a+.023,y+.177],[a,y+.095]],-.04,.052,stone.clone().multiplyScalar(.80+.26*unit(s.id*72+j*9+row)));
   a=e+.015;
  }
 }
 if(jetty){
  b('oak',w+.20,.22,.56,0,3.71,.10,oak);
  b('plaster',w+.04,.39,.26,0,3.97,.159,wall);
  for(let k=0;k<14;k++){
   const x=(k/13-.5)*(w-.35);
   b('oak',.138,.19,.46,x,3.58,.075,oak);
  }
  for(const sign of [-1,1])d.bar('oak',[sign*(w/2-.32),3.75,.18],[sign*(w/2-1.37),4.38,.17],.173,.156,oak,t);
 }else{
  b('limestone',w+.025,.108,.20,0,arcade?3.26:3.45,.06,trim);
  b('limestone',w+.08,.148,.24,0,h-.24,.05,trim);
 }
 // Retain the plan's vacancy designation without carrying over its billboard.
 const notice=document.createElement('canvas');
 notice.width=256;notice.height=96;
 const ink=notice.getContext('2d');
 ink.fillStyle='#6a5a45';ink.fillRect(0,0,256,96);
 ink.fillStyle='#c5b796';ink.fillRect(8,8,240,80);
 ink.fillStyle='#554735';ink.font='bold 46px Georgia';ink.textAlign='center';ink.textBaseline='middle';
 ink.fillText('TO LET',128,49);
 const map=new T.CanvasTexture(notice);map.colorSpace=T.SRGBColorSpace;
 const text=new T.Mesh(new T.PlaneGeometry(.66,.247),new T.MeshStandardMaterial({map,roughness:.91}));
 text.position.set(jetty?1.20:arcade?1.50:1.38,1.69,.13);text.applyMatrix4(t);text.receiveShadow=true;d.notices.push(text);
 if(joinerySpan)joinerySpan.push(d.preserveShading(()=>{},()=>fitJoinerySpan({d,t,w,surf})));
 if(workingFront)workingFront.eave=d.preserveShading(q=>{q.reserveShadingSeeds(27);},()=>fitWeighEave({d,t,w,surf}));
 else if(loggia){ // A narrow slate hood over the edge stones, no posts in the street.
  for(let k=0;k<26;k++){
   const x=(k/26-.5)*w,x1=x+w/26+.007;
   d.add('tile',surf([x,3.51,-.009,x,3.18,.70,x1,3.51,-.009,x1,3.18,.70],[0,1,2,2,1,3]),
     C(s.roof).multiplyScalar(.79+.30*unit(s.id*7+k)),t,.022);
  }
  b('oak',w,.14,.13,0,3.18,.67,oak);
 }
 return upper;
}
function layEdges(d,floorY){
 const bounds=[[-119.4,-73.8,4.89,5.90],[-90.6,-74.4,-5.87,-4.88]],samples=[];
 let stones=0;
 for(const [x0,x1,z0,z1] of bounds)for(let row=0;row<2;row++){
  const z=z0+(z1-z0)*(row+.5)/2,half=(z1-z0)*.233;
  for(let x=x0+.08*row,k=0;x<x1-.15;k++){
   const e=Math.min(x1,x+.35+.33*unit(k*25+row*8+x0)),cx=(x+e)/2;
   const v=[[x+.023,z-half],[e-.035,z-half],[e-.009,z-half+.058],[e-.012,z+half-.036],[e-.072,z+half],[x+.025,z+half-.012],[x,z+half-.061],[x,z-half+.040]];
   const ys=v.map(([u,w])=>floorY(u,w));
   if(ys.every(y=>y!==null&&y>=-.055&&y<.15)&&Math.max(...ys)-Math.min(...ys)<.024){
    const ps=[],ix=[],target=.017+unit(k*39+row)*.008;
    for(let j=0;j<2;j++)for(const [i,[u,vv]] of v.entries())ps.push(j===1?cx+(u-cx)*.941:u,ys[i]+(j===1?target:.006),j===1?z+(vv-z)*.931:vv);
    for(let j=1;j<7;j++)ix.push(8,8+j+1,8+j);
    for(let j=0;j<8;j++){const o=(j+1)%8;ix.push(j,j+8,o,o,j+8,o+8);}
    d.add('road',surf(ps,ix),C(row?'#a89c84':'#938972').multiplyScalar(.83+.27*unit(k*29+row)),null,.023);stones++;
    if(k%8===0)samples.push([cx,ys[0],z]);
   }
   x=e+.013;
  }
 }
 return {bounds,stones,samples,maxOffset:.025};
}
export function renovateMainStreet({scene,base,lots,floorY,leaseSides=false,joineryYard=false,weighHouseRear=false,civicRoofSeats=false,marketUpperFronts=false,leaseWest=false,workshopPockets=false,cornerCuts=false,workingCornerBays=false,streetWorkingFronts=false,mercersRainfronts=false,marketLoadingFronts=false,clothTallyRooms=false,mercerZipWorkwalls=false,openGuildTrades=false}){
 const ids=new Set(trades.map(h=>h.id)),counts=new Map(),hidden=[];
 const signs=[];
 base.traverse(o=>{
  if(!o.isMesh)return;
  const fascia=o.name.toLowerCase().replace(/[^a-z0-9]/g,'').match(/^towntoletfascia([345])$/)?.[1];
  const n=tag(o,base)??Number(fascia);
  if(!ids.has(n))return;
  if(fascia)signs.push(n);
  hidden.push(o);counts.set(n,(counts.get(n)??0)+1);
 });
 if(counts.size!==trades.length)throw Error('Missing an original Main Street lot');
 const joinerySpan=[];
 const openTrades=openGuildTrades?{stock:drafter(),draft:drafter(),bays:[]}:null;
 const workingFront=streetWorkingFronts?{lot:5,face:"north",counters:[],eave:null}:null;
 const d=drafter(),work=[],sides=[],yard=[],weigh=[],roofSeats=[],upperHalls=[],westWalls=[],pockets=[],corners=[],cornerBays=[],rainfronts=[],loadingFronts=[]; d.notices=[];
 for(const s of trades){
  const l=lots[s.id-1],w=l.x1-l.x0-.72,k=l.z1-l.z0-.72,cx=(l.x0+l.x1)/2,cz=(l.z0+l.z1)/2;
  const corner=cornerCuts&&s.id===4?mainStreetCorner(4,l):null;
  for(const [face,r,x,z,width] of [['north',Math.PI,cx,l.z0+.36,w],['south',0,cx,l.z1-.36,w],['east',Math.PI*.5,l.x1-.36,cz,k],['west',-Math.PI*.5,l.x0+.36,cz,k]]){
   const t=new T.Matrix4().makeRotationY(r).setPosition(x,0,z);
   d.setCornerClip(corner&&['north','west'].includes(face)?corner.signed:null);
   if(face===s.front){
    const work=workshopPockets&&[4,5].includes(s.id)?[]:null;
    const upper=shop(d,s,width,l.h,t,marketUpperFronts&&s.id===3,work,s.id===5?workingFront:null,streetWorkingFronts&&s.id===4?joinerySpan:null,openTrades);
    if(upper)upperHalls.push(upper);
    if(mercersRainfronts&&s.id===3)rainfronts.push(d.preserveShading(()=>{},()=>mercerSouthRainHood({d,t,w:width,floorY,prism,surf})));
    if(work)pockets.push({lot:s.id,face,work});
   }
   else if(joineryYard&&s.id===4&&face==="south")yard.push({lot:s.id,face,...joineryYardElevation({d,t,w:width,h:l.h,s,prism,frontWall})});
   else if(weighHouseRear&&s.id===5&&face==="south"){
    const prev=q=>buildWeighHouseRear({d:q,t,w:width,h:l.h,s,prism,frontWall});
    weigh.push({lot:s.id,face,...(clothTallyRooms?d.preserveShading(prev,()=>buildWeighHouseRear({d,t,w:width,h:l.h,s,prism,frontWall,clothTallyRooms})):prev(d))});
    if(marketLoadingFronts)loadingFronts.push(d.preserveShading(()=>{},()=>buildLoadingHood({d,t,prism,surf,site:"weigh"})));
   }
   else {
    if(mercerZipWorkwalls&&s.id===3&&face==='west'){
     westWalls.push(d.preserveShading(q=>leaseSideWall(q,s,face,width,l.h,t,prism),()=>buildMercerWestWorkwall({d,t,w:width,h:l.h,prism})));continue;
    }
    if(leaseSides){const side=leaseSideWall(d,s,face,width,l.h,t,prism);if(side){sides.push(side);continue;}}
    const stock=(q,variant=null,recastLower=false)=>{
     const cross=face==='east'||face==='west';
     frontWall(q,width,l.h,t,s,{doors:!cross,short:cross,back:true,serviceFace:variant});
     // Corner returns are building elevations, not the blank sides of shop boxes.
     if(cross){
      const frame=C(s.oak),ash=C(s.base),trim=C(s.trim),port=face==='west'?-.75:.94;
      const box=(m,w,h,k,x,y,z,c)=>q.box(m,w,h,k,x,y,z,c,t);
      if(recastLower)return;
      box('limestone',width,.11,.21,0,3.36,.053,ash);
      box('oak',1.44,2.02,.075,port,1.34,.026,frame.clone().multiplyScalar(.64));
      for(let i=0;i<10;i++)box('oak',.126,1.85,.088,port+(i-4.5)*.139,1.34,.064,frame.clone().multiplyScalar(.80+.26*unit(s.id*17+i)));
      for(const side of [-1,1]){
       box('limestone',.14,2.12,.19,port+side*.753,1.36,.073,trim);
       box('limestone',1.66,.100,.235,port,1.36+side*1.06,.073,trim);
       box('oak',.18,.42,.17,side*(width/2-.34),3.16,.058,frame);
      }
     }
    };
    if(marketLoadingFronts&&s.id===5&&face==='east'){
     loadingFronts.push(d.preserveShading(stock,()=>buildWeighEastWorkfront({d,t,w:width,h:l.h,prism,surf})));
    }else if(leaseWest&&face==='west'&&(s.id===4||s.id===5)){
     westWalls.push(d.preserveShading(stock,()=>leaseWestElevation({d,t,w:width,h:l.h,id:s.id,prism})));
    }else if(mercersRainfronts&&s.id===3&&face==='east'){
     const id='mercer-east',loft=workingCornerBays?workingBayProfile(id):null;
     d.preserveShading(stock,()=>{rainfronts.push(mercerEastLower({d,t,w:width,h:l.h,s,loft,stock,prism,surf}));
      if(loft)cornerBays.push(fitWorkingBay(d,t,id));});
    }else if(workingCornerBays&&s.id===3&&['north','east'].includes(face)){
     const id='mercer-'+face,profile=workingBayProfile(id);
     const skipWindows=({u})=>Math.abs(profile.u-u)<1.42;
     d.preserveShading(stock,()=>{
      stock(d,{cuts:[profile.p],skipWindows});cornerBays.push(fitWorkingBay(d,t,id));
     });
    }else stock(d);
   }
  }
  d.setCornerClip(null);
  if(corner)corners.push(d.preserveShading(()=>{},()=>closeMainStreetCorner({d,shape:corner,surf,floorY})));
  const {bearing,fittedHips,seat}=roof(d,{...s,seatChimney:true,fitHipRidge:true,tradeEaveBearing:civicRoofSeats,fitHipEdges:civicRoofSeats},l.h,w,k,new T.Matrix4().makeTranslation(cx,0,cz));
  if(civicRoofSeats)roofSeats.push({lot:s.id,bearing,tiles:fittedHips.tiles,caps:fittedHips.caps,hipDepth:fittedHips.hipDepth,originalRoofPoints:fittedHips.roofPoints,chimneySeat:seat,originalGroundAndAccessKept:true});
  work.push({id:s.id,front:s.front,layout:s.layout,use:s.use,masked:counts.get(s.id)});
 }
 const supports=[];
 for(let x=-125;x<=-64;x+=.42)for(const z of [-3,0,3]){
  const y=floorY(x,z);
  if(y===null||y<-.08||y>.25)throw Error('Missing original Main Street floor '+[x,z,y]);
  supports.push([x,y,z]);
 }
 const edges=layEdges(d,floorY),group=new T.Group();
 group.name='Main Street lease lots: dressed approaches, different roof frames';
 const triangles=d.attach(group);
 if(pockets.length)for(const m of group.children)tintMarketPocketBounce(m);
 group.add(...d.notices);scene.add(group);
 if(openTrades){
  const old=new T.Group(),display=new T.Group();
  old.name="Main Street original recessed closures";
  display.name="Main Street guild sample interiors";
  const oldTriangles=openTrades.stock.attach(old),showTriangles=openTrades.draft.attach(display);
  group.add(old,display);old.visible=false;
  group.userData.openTrades={
   receipt:{bays:openTrades.bays,oldTriangles,showTriangles,originalSupports:supports.length,originalLeaseLabelsRetained:true,changedColliders:0},
   toggle(on){display.visible=on;old.visible=!on;}
  };
 }
 for(const o of hidden)o.visible=false;
 return {...(loadingFronts.length?{loadingFronts}:{}),...(rainfronts.length?{rainfronts}:{}),...(joinerySpan.length?{joinerySpan}:{}),...(workingFront?{workingFront}:{}),...(cornerBays.length?{cornerBays}:{}),...(corners.length?{corners}:{}),...(upperHalls.length?{upperHalls}:{}),work,...(civicRoofSeats?{roofSeats}:{}),preservedLots:[1,2,6],supportCount:supports.length,retiredSigns:signs,edges,triangles,...(leaseSides?{leaseSides:sides}:{}),...(joineryYard?{joineryYard:yard}:{}),...(weighHouseRear?{weighHouseRear:weigh}:{}),...(westWalls.length?{westWalls}:{}),...(pockets.length?{pockets}:{}),nativeGeometryChanged:false};
}
