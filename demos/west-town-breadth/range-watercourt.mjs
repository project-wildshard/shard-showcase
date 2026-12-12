import {buildPumpWestWorks} from "./cross-lane-pump-works.mjs";
import {buildTwoOpenWorkwalls} from "./two-open-workwalls.mjs";
import {rebuildRangeWorkfront} from './range-workfronts.mjs';
import {addWaterworkHoods} from './range-waterwork-hoods.mjs';
import {buildFountainNorthWall} from './range-fountain-roof.mjs';
import {buildReservoirGallery} from './reservoir-and-sailworks.mjs';
import {buildRangeGardenLoft} from './range-garden-loft.mjs';
import {groundWaterCourtFace} from './range-drinking-courts.mjs';
import {pumpUpperWorks} from './south-trade-masses.mjs';
import {carveRangeHallNorth} from './range-hall-return.mjs';
import {buildPumpHouseNorthBase} from './pump-north-front.mjs';
import {tradeWall} from './ward-trade-walls.mjs';
import {buildPumpNorthGallery} from './range-landing-structures.mjs';
import * as T from 'three';
import {drafter,frontWall,prism,roof,surf,tag} from './rebuilt-block.mjs';

import {rangeServiceWall,seatedFlanks} from './outer-work-bays.mjs';
const V=(...a)=>new T.Vector3(...a),C=s=>new T.Color(s);
const noise=s=>{const a=Math.sin(s*92.123+.112)*46985.109;return a-Math.floor(a);};
const plans=[
 {id:34,face:'east',use:'pump house',wall:'#ada998',base:'#888473',oak:'#655743',roof:'#637368',trim:'#a6ab96',door:'#6a6550',hips:.18,roofH:1.99,sets:[4.34,6.94],bay:3,board:'#44594f',trim2:'#a6a08c'},
 {id:38,face:'east',use:'wall fountain',wall:'#9d9e8a',base:'#807d70',oak:'#514f3f',roof:'#5e655d',trim:'#a5a58f',door:'#596153',hips:.0,roofH:2.42,sets:[4.34,6.88],bay:3,board:'#5b6454',trim2:'#acac8f'},
 {id:41,face:'east',use:'garden loft',wall:'#ae9e81',base:'#92816c',oak:'#584737',roof:'#705f56',trim:'#a29678',door:'#65533e',hips:.23,roofH:3.05,sets:[4.83,7.45,9.73],bay:3,board:'#785c40',trim2:'#b4a17c'},
 {id:42,face:'west',use:'measuring hall',wall:'#a29682',base:'#8b7c70',oak:'#4b4541',roof:'#65554e',trim:'#a69988',door:'#6b594f',hips:0,roofH:2.9,sets:[4.95,7.68],bay:3,board:'#6a594e',trim2:'#b1a48f'},
 {id:43,face:'west',use:'reservoir rooms',wall:'#b4ad93',base:'#898579',oak:'#504d45',roof:'#546463',trim:'#a8a18d',door:'#565b50',hips:.22,roofH:2.67,sets:[4.88,7.6],bay:3,board:'#546d63',trim2:'#aaa991'},
];

function sunshade(d,t,u,w,h,r,c){
 for(let k=0;k<11;k++){
  const x=u+(k-5)*w/11,y=h-.119-.06*Math.sin(k*2.8),b=.044*noise(r+k*29);
  const p=[x-w/22,h+.212,-.035,x+w/22,h+.205,-.035,x-w/22,y,.375+b,x+w/22,y,.375+b];
  d.add('tile',surf(p,[0,2,1,1,2,3]),c.clone().multiplyScalar(.89+.21*noise(r+k*71)),t,.016);
 }
 d.box('oak',w,.11,.093,u,h-.105,.347,c,t);
}
function courses(d,t,w,yMax,stone,seed,skip){
 const h=.225;
 for(let row=0;row<Math.ceil(yMax/h);row++){
  let u=-w/2+(row%2)*.18,j=0;
  const y=.055+row*h;
  while(u<w/2-.045){
   const v=Math.min(w/2,u+.35+.51*noise(seed+row*41+j*139));
   if(v-u>.12&&!skip(u,v,y,y+h)){
    const sh=.022+.024*noise(seed+j*49+row*71);
    const panel=[[u+sh,y+.02],[v-.019,y+.008],[v-.007,y+.072],[v-.023,y+h-.018],[u+sh,y+h-.023],[u+.008,y+.094]];
    d.add('limestone',prism(panel,-.055,.028+.057*noise(seed+row*59+j*139)),stone.clone().multiplyScalar(.77+.36*noise(seed+row*23+j*67)),t,.018);
   }
   u=v+.01;j++;
  }
 }
}
function waterWall(d,t,u,w,liquid,replaceLip=false){
 const base=C('#777b66'),lip=C('#a5a088'),shade=C('#5d6654');
 // A short monolithic trough and three fitted bowls remain on the lot.
 const a=-w/2,b=w/2,z0=-.13,z1=.37,y0=.095,y1=.77;
 const outline=[[u+a,y0+.09],[u+a+.13,y0],[u+b-.13,y0],[u+b,y0+.09],[u+b-.15,y1],[u+a+.15,y1]];
 d.add('limestone',prism(outline,z0,z1),base,t,.026);
 for(const xi of [-1,1]){
  d.box('limestone',.21,.146,.49,u+xi*(w*.50-.108),y1+.058,.089,lip,t);
 }
 d.box('limestone',w,.147,.135,u,y1+.064,.32,lip,t);
 d.box('limestone',w,.127,.141,u,y1+.051,-.098,base,t);
 liquid.add(new T.PlaneGeometry(w-.465,.328,24,4).rotateX(-Math.PI/2).translate(u,y1+.134,.106).applyMatrix4(t),false);
 for(const [i,a] of [-1,0,1].entries()){
  const x=u+a*w*.298,bh=1.53+(i===1?.24:0);
  d.add('limestone',new T.LatheGeometry([[.035,-.19],[.145,-.16],[.213,-.092],[.257,-.02],[.277,.08],[.271,.137],[.239,.149],[.207,.120]].map(v=>new T.Vector2(...v)),18).translate(x,bh,.21),shade.clone().lerp(lip,.47),t);
  d.add('iron',new T.CylinderGeometry(.057,.068,.24,9).rotateX(Math.PI*.5).translate(x,bh+.34,.073),C('#93876a'),t);
  const from=y1+.134,to=bh+.047;
  liquid.add(new T.CylinderGeometry(.014,.022,to-from,9,5).translate(x,(from+to)*.5,.269).applyMatrix4(t),true);
  liquid.add(new T.RingGeometry(.018,.073,21).rotateX(-Math.PI/2).translate(x,from+.007,.268).applyMatrix4(t),true);
 }
 const nicheW=w+.28,side=c=>u+c*nicheW/2;
 for(const a of [-1,1])d.box('limestone',.203,2.44,.274,side(a),1.66,.048,lip,t);
 const hoodLip=q=>{
  q.add('limestone',prism([[u-nicheW*.62,2.94],[u+nicheW*.62,2.94],[u+nicheW*.53,3.13],[u,3.45],[u-nicheW*.53,3.13]],-.09,.212),lip,t);
  q.box('limestone',w+.16,.208,.16,u,2.85,.074,base,t);
 };
 if(replaceLip)d.preserveShading(hoodLip,()=>{});
 else hoodLip(d);
}

import {hallWestLights,fitHallWest} from './yard-hall-masses.mjs';
function rangeFace(d,w,h,s,t,liquid,rework=false,hallWork=false,reservoirAndSailworks=false,waterworkHoods=false){
 const base=C(s.base),wall=C(s.wall),oak=C(s.oak),trim=C(s.trim2),paint=C(s.board);
 const windows=rework?[]:s.sets.flatMap((cy,i)=>(i===0&&s.id===38?[-w*.32,w*.32]:[-w*.305,0,w*.305]).map((u,j)=>({u,cy,W:j===1&&s.id===41?1.28:.99,H:i===0?1.41:1.18,i})));
 const lights=hallWork?hallWestLights(w):[];
 if(hallWork)windows.splice(0,3);
 const doors=s.id===38?[]:[{u:-w*.23,y:1.277,h:1.92,w:1.95},{u:w*.241,y:1.28,h:1.72,w:1.68}];
 const wallHeight=rework?3.56:h;
 const outline=new T.Shape([[-w/2,0],[w/2,0],[w/2,wallHeight],[-w/2,wallHeight]].map(p=>new T.Vector2(...p)));
 const rect=(x,y,w,h)=>new T.Path([[x-w/2,y-h/2],[x-w/2,y+h/2],[x+w/2,y+h/2],[x+w/2,y-h/2]].map(p=>new T.Vector2(...p)));
 for(const q of windows)outline.holes.push(rect(q.u,q.cy,q.W,q.H));
 for(const q of lights)outline.holes.push(new T.Path(q.outline.map(p=>new T.Vector2(...p))));
 for(const q of doors)outline.holes.push(rect(q.u,q.y,q.w,q.h));
 if(s.id===38)outline.holes.push(rect(0,2.04,3.2,1.67));
 d.add('plaster',new T.ExtrudeGeometry(outline,{depth:.43,bevelEnabled:false,steps:1}).translate(0,0,-.43),wall,t,.014);
 courses(d,t,w,s.id===41?.83:1.12,base,s.id*47,(a,b,y,y1)=>doors.some(q=>a<q.u+q.w/2+.17&&b>q.u-q.w/2-.17&&y1>q.y-q.h*.5));
 if(s.id===38){
  d.box('limestone',3.55,2,.18,0,2.0,-.59,base.clone().multiplyScalar(.61),t);
  for(const sign of [-1,1])d.box('limestone',.127,1.67,.47,sign*1.56,2.04,-.28,base,t);
  waterWall(d,t,0,3.1,liquid,waterworkHoods);
 }
 for(const q of doors){
  d.box('oak',q.w+.08,q.h+.035,.089,q.u,q.y,-.39,oak.clone().multiplyScalar(.73),t);
  for(let j=0;j<10;j++)d.box('oak',q.w*.093,q.h,.041,q.u+(j-4.5)*q.w/10,q.y,-.316,paint.clone().multiplyScalar(.83+.24*noise(j+q.u*s.id)),t);
  for(const side of [-1,1])d.box('limestone',.13,q.h+.04,.23,q.u+side*q.w*.52,q.y,.04,trim,t);
  d.box('limestone',q.w+.43,.14,.26,q.u,q.y+q.h*.52,.048,trim,t);
  d.box('limestone',q.w+.27,.111,.38,q.u,q.y-q.h*.50-.037,.097,base,t);
  for(const yy of [q.y-.29,q.y+.36])d.box('iron',q.w-.24,.059,.04,q.u,yy,-.278,base,t);
  if(s.id===43){
   const tiny=b=>sunshade(b,t,q.u,q.w+.71,q.y+q.h*.62,s.id+q.u,paint);
   if(waterworkHoods)d.preserveShading(tiny,()=>{});else tiny(d);
  }
 }
 for(const q of windows){
  d.box('glass',q.W+.033,q.H+.043,.067,q.u,q.cy,-.391,C('#283933'),t);
  const tcol=trim.clone().lerp(base,.1*q.i);
  for(const k of [-1,1]){
   d.box('limestone',.126,q.H+.21,.247,q.u+k*(q.W*.5+.053),q.cy,-.012,tcol,t);
   if(q.i<2 && (s.id!==38||q.i===1)){
    // Open board shutter beveled off-axis, each reads as a clear pivot.
    const u=q.u+k*(q.W*.5+.29);
    const g=new T.BoxGeometry(.395,q.H*.89,.094).rotateY(k*(.20+.04*noise(q.u*7+s.id))).translate(u,q.cy,.114);
    d.add('oak',g,paint.clone().multiplyScalar(.84+.20*noise(q.u*11+k)),t);
    for(let j=0;j<4;j++)d.box('oak',.031,q.H*.85,.02,u+(j-1.5)*.094,q.cy,.169,oak.clone().lerp(paint,.55),t);
   }
  }
  d.box('oak',.046,q.H,.078,q.u,q.cy,-.292,oak,t);
  d.box('oak',q.W,.05,.078,q.u,q.cy+.021,-.292,oak,t);
  d.box('limestone',q.W+.27,.093,.28,q.u,q.cy-q.H/2-.041,.036,tcol,t);
  if(q.i===1&&s.id===38){
   d.add('limestone',prism([[q.u-q.W*.70,q.cy+.59],[q.u+q.W*.70,q.cy+.59],[q.u,q.cy+.825]],-.074,.163),tcol,t);
  }else d.box('limestone',q.W+.208,.091,.224,q.u,q.cy+q.H*.5+.038,.028,tcol,t);
 }
 if(rework&&reservoirAndSailworks&&s.id===43)return buildReservoirGallery({d,t,w,h});
 if(rework)return s.id===34?pumpUpperWorks({d,t,w,h,prism}):groundWaterCourtFace({d,t,w,h,s,prism});
 for (const y of [Math.min(h-.12,3.65),h-.087])d.box('oak',w+.08,.134,.223,0,y,.017,oak,t);
 for(const k of [-1,1])for(let j=0;j<h/.45-1;j++){
  const side=k*(w/2-.112-(j%2)*.066);
  d.box('limestone',.242+(j%2)*.132,.314,.116,side,j*.45+.28,.043,base.clone().lerp(trim,.26).multiplyScalar(.82+.24*noise(s.id+j*29)),t);
 }
 if(hallWork)return fitHallWest({d,t,w,prism,lights});
}
function terrace(d,floorY){
 const batches=[];
 for(const side of [-1,1]){
  const x=-36+side*4.78,w=.77;
  let z=19.82;
  for(let j=0;z<58.83;j++){
   const len=.47+.39*noise(j*71+side),mid=z+len*.5,y=floorY(x,mid);
   if(y!==null&&y>-.06&&y<.20){
    const q=.045+noise(j*197+side)*.037;
    const pts=[[x-w/2+q,z],[x+w/2-q,z],[x+w/2,z+q],[x+w/2,z+len-q],[x+w/2-q,z+len],[x-w/2+q,z+len],[x-w/2,z+len-q],[x-w/2,z+q]];
    const verts=[],idx=[];
    for(const k of [0,1])for(const [u,v] of pts)verts.push(k?u*.94+x*.06:u,y+(k?.028:.006),k?v*.94+mid*.06:v);
    for(let i=1;i<7;i++)idx.push(8,9+i,8+i);
    for(let i=0;i<8;i++){const b=(i+1)%8;idx.push(i,b,i+8,b,b+8,i+8);}
    d.add('road',surf(verts,idx),C('#a69982').multiplyScalar(.80+.30*noise(j*97+side)),null,.027);
    batches.push([x,y,mid]);
   }
   z+=len+.018;
  }
 }
 return batches;
}
function rangeCartSurface(d,floorY){
 const z0=20.11,z1=59.14,x0=-40.26,x1=-31.74,rows=23;
 let stones=0,footing=0;
 const support=(x,z)=>{const y=floorY(x,z);return y!==null&&y>-.07&&y<.23?y:null;};
 const bed=C('#716858'),tone=C('#938978'),wheel=C('#988a78'),edge=C('#aa9d85');
 for(let j=0;j<78;j++)for(let r=0;r<12;r++){
  const p=[];
  for(const [k,y] of [[r,j],[r,j+1],[r+1,j],[r+1,j+1]]){
   const x=x0+(x1-x0)*k/12,z=z0+(z1-z0)*y/78;
   const h=support(x,z);if(h===null){p.length=0;break;}p.push(x,h+.0095,z);
  }
  if(p.length!==12)continue;
  d.add('bed',surf(p,[0,1,2,1,3,2]),bed.clone().multiplyScalar(.92+.15*noise(j*182+r*97)),null,.011);footing++;
 }
 for(let i=0;i<rows;i++){
  const step=(x1-x0)/rows,edgeRow=i<3||i>=rows-3;
  let z=z0+.18*(i%3),j=0;
  while(z<z1-.21){
   const k=i*83.2+j*19.1;
   const len=(edgeRow?.61:.42)*(.73+.42*noise(k)),b=Math.min(z1,z+len),mid=(z+b)*.5;
   const x=x0+(i+.5)*step+.022*Math.sin(mid*.74+i*.71),w=step*.466, y=support(x,mid);
   if(y!==null&&b-z>.13){
    const r=.025+.03*noise(k+9);
    const p=[[x-w+r,z],[x+w-r,z],[x+w,z+r],[x+w,b-r],[x+w-r,b],[x-w+r,b],[x-w,b-r],[x-w,z+r]];
    const v=[],ix=[];
    for(const n of [0,1])for(const [a,b] of p)v.push(n?a*.89+x*.11:a,y+(n?.016+.014*noise(k+11):.007),n?b*.91+mid*.09:b);
    for(let a=1;a<7;a++)ix.push(8,8+a+1,8+a);
    for(let a=0;a<8;a++){const b=(a+1)%8;ix.push(a,a+8,b,b,a+8,b+8);}
    const c=tone.clone().lerp(edge,edgeRow?.69:noise(k+111)*.19).lerp(wheel,Math.exp(-((Math.abs(x+36)-.92)**2)/.3)*.16);
    d.add('road',surf(v,ix),c.multiplyScalar(.82+.30*noise(k+187)),null,.019);stones++;
   }
   z=b+.008;j++;
  }
 }
 return {stones,footing,bounds:[x0,z0,x1,z1],maxRaise:.030};
}
export function rebuildRangeWatercourt({scene,base,lots,floorY,fittedRoofs=false,fittedEastRoofs=false,tradeBase=false,pumpNorth=false,hallNorth=false,pumpEast=false,waterCourtFacades=false,tradeEaveBearings=false,rangeGardenLoft=false,outerWorkBays=false,hallWestWorks=false,rangeRoofSeats=false,wardCrossRoofs=false,reservoirAndSailworks=false,fountainQuarter=false,waterworkHoods=false,rangeWorkfronts=false,openWorkwalls=false,pumpNorthGallery=false,pumpWestWorks=false}){
 const ids=new Set(plans.map(o=>o.id)),counts=new Map(),donor=[];
 base.traverse(o=>{if(o.isMesh&&ids.has(tag(o,base))){const id=tag(o,base);counts.set(id,(counts.get(id)??0)+1);donor.push(o);}});
 if(counts.size!==5)throw Error('Missing watercourt lots in source');
 const tradeFaces=[],pumpNorthWalls=[],hallNorthWalls=[],pumpEastWalls=[],courtWaterWalls=[],gardenLoft=[];
 const outerLoft=[],hallWest=[],fountainNorth=[],workingHoods=[],workfronts=[];
 const d=drafter(),build=[],clock={value:0};
 const pool=new T.MeshPhysicalMaterial({color:0x515f53,roughness:.247,metalness:.19,clearcoat:.61,clearcoatRoughness:.31});
 pool.customProgramCacheKey=()=> 'range-pool-wind-loop-v1';
 pool.onBeforeCompile=shader=>{
  shader.uniforms.rangeTime=clock;
  shader.vertexShader='varying vec3 rangeWorld;\n'+shader.vertexShader.replace('#include <worldpos_vertex>','#include <worldpos_vertex>\n rangeWorld=(modelMatrix*vec4(transformed,1.0)).xyz;');
  shader.fragmentShader='varying vec3 rangeWorld;uniform float rangeTime;\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   float rW=cos(rangeWorld.z*25.9+rangeTime*3.4+1.35*sin(rangeWorld.x*47.0-rangeTime*1.7));
   float rN=sin(rangeWorld.x*47.0+rangeWorld.z*34.+rangeTime*5.1);
   diffuseColor.rgb += .13 * pow(clamp(rW*.59+rN*.22,0.,1.),3.);
  `);
 };
 const stream=new T.MeshPhysicalMaterial({color:0xa4afa0,roughness:.24,metalness:.17,opacity:.69,transparent:true,depthWrite:false});
 const waterGroup=new T.Group();waterGroup.name='Range fountain water surface and thin spill';
 const liquid={add:(g,fall)=>{const m=new T.Mesh(g,fall?stream:pool);m.receiveShadow=true;waterGroup.add(m);}};

 for(const s of plans){
  const l=lots[s.id-1],cx=(l.x0+l.x1)/2,cz=(l.z0+l.z1)/2,w=l.x1-l.x0-.80,k=l.z1-l.z0-.80;
  for(const [face,yaw,x,z,ww] of [
    ['north',Math.PI,cx,l.z0+.4,w],['south',0,cx,l.z1-.4,w],['east',Math.PI*.5,l.x1-.4,cz,k],['west',-Math.PI*.5,l.x0+.4,cz,k]
  ]){
   const t=new T.Matrix4().makeRotationY(yaw).setPosition(x,0,z);
   if(outerWorkBays&&s.id===41&&(face==='north'||face==='west'))outerLoft.push(rangeServiceWall({d,t,w:ww,h:l.h,s,face,frontWall,deepLoft:wardCrossRoofs}));
   else if(rangeGardenLoft&&s.id===41&&face==='east')gardenLoft.push(buildRangeGardenLoft({d,t,w:ww,h:l.h,prism,surf}));
   else if(face===s.face){
    const pump=pumpEast&&s.id===34,water=waterCourtFacades&&(s.id===38||s.id===43);
    const works=hallWestWorks&&s.id===42;
    let r;
    const current=count=>{
     // The original door shading can itself reserve tint seeds. A dry
     // counter must count that inner reference too, without drawing it.
     const counter=count.preserveShading?count:{...count,preserveShading:reference=>reference(count)};
     return rangeFace(counter,ww,l.h,s,t,liquid,pump||water,works,reservoirAndSailworks,waterworkHoods);
    };
    if(rangeWorkfronts&&[42,43].includes(s.id))
     workfronts.push(d.preserveShading(current,()=>rebuildRangeWorkfront({d,t,w:ww,h:l.h,id:s.id,surf,prism})));
    else r=current(d);
    if(waterworkHoods&&[38,43].includes(s.id))
     workingHoods.push(d.preserveShading(()=>{},()=>addWaterworkHoods({d,t,s,w:ww,h:l.h})));
    if(r){if(works)hallWest.push({lot:42,face,...r});else (pump?pumpEastWalls:courtWaterWalls).push(r);}
   }
   else if(openWorkwalls&&tradeBase&&s.id===34&&face==='south')
    tradeFaces.push(d.preserveShading(count=>tradeWall(count,ww,l.h,t,s,face,prism),()=>
     tradeWall(d,ww,l.h,t,s,face,prism,o=>buildTwoOpenWorkwalls({...o,s,frontWall,surf,splitAt:o.split}))));
   else if(pumpWestWorks&&tradeBase&&s.id===34&&face==='west')
    tradeFaces.push(d.preserveShading(count=>tradeWall(count,ww,l.h,t,s,face,prism),()=>tradeWall(d,ww,l.h,t,s,face,prism,buildPumpWestWorks)));
   else if(tradeBase&&s.id===34&&['west','south'].includes(face))tradeFaces.push(tradeWall(d,ww,l.h,t,s,face,prism));
   else if(pumpNorthGallery&&pumpNorth&&s.id===34&&face==='north')
    pumpNorthWalls.push(d.preserveShading(count=>frontWall(count,ww,l.h,t,s,{doors:true,back:true,foundation:(...p)=>buildPumpHouseNorthBase(...p)}),
      ()=>buildPumpNorthGallery({d,t,w:ww,h:l.h,s,frontWall})));
   else if(pumpNorth&&s.id===34&&face==='north')frontWall(d,ww,l.h,t,s,{doors:true,back:true,foundation:(...args)=>pumpNorthWalls.push({lot:s.id,face,doorAt:[x,z],...buildPumpHouseNorthBase(...args)})});
   else if(fountainQuarter&&s.id===38&&face==='north')fountainNorth.push(d.preserveShading(count=>frontWall(count,ww,l.h,t,s,{doors:true,back:true}),()=>buildFountainNorthWall({d,t,w:ww,h:l.h,s,frontWall,prism})));
   else if(hallNorth&&s.id===42&&face==='north')hallNorthWalls.push(carveRangeHallNorth({d,t,l,s,w:ww,prism}));
   else frontWall(d,ww,l.h,t,s,{doors:face==='north'||face==='south',short:face==='west'||face==='east',back:face==='north'});
  }
  const {fittedHips,bearing,cross,fountainGable}=roof(d,{...s,fountainQuarter:fountainQuarter&&s.id===38&&tradeEaveBearings,wardCrossRoof:wardCrossRoofs&&s.id===41,seatChimney:true,tradeEaveBearing:(tradeEaveBearings&&[38,43].includes(s.id))||(rangeRoofSeats&&[41,42].includes(s.id)),fitHipEdges:(fittedRoofs&&s.id===41)||(fittedEastRoofs&&[34,43].includes(s.id))},l.h,w,k,new T.Matrix4().makeTranslation(cx,0,cz));
  build.push({...(fountainGable?{fountainGable}:{}),...(bearing?{bearing}:{}),...(cross?{cross}:{}),...(fittedHips?{fittedHips}:{}),id:s.id,use:s.use,front:s.face,originalMeshes:counts.get(s.id),doorAxes:[[cx,l.z0+.4],[cx,l.z1-.4]]});
 }
 const bearings=terrace(d,floorY),cartway=rangeCartSurface(d,floorY),route=[];
 for(let z=19.5;z<=59;z+=.5)for(const x of [-38.22,-36,-33.78]){
  const y=floorY(x,z);if(y===null||y<-.071||y>.26)throw Error('Unsupported Range route sample '+[x,z,y]);
  route.push([x,y,z]);
 }
 const g=new T.Group();g.name='Range watercourt, five lots and fitted stone gutters';
 const outerLoftApron=outerWorkBays?seatedFlanks(d,floorY,lots,[41])[0]:null;
 const triangles=d.attach(g);g.add(waterGroup);
 for(const o of donor)o.visible=false;
 scene.add(g);
 return {...(workfronts.length?{workfronts}:{}),...(workingHoods.length?{workingHoods}:{}),...(fountainNorth.length?{fountainNorth}:{}),...(hallWest.length?{hallWest}:{}),...(outerLoft.length?{outerLoft,outerLoftApron}:{}),...(gardenLoft.length?{gardenLoft}:{}),...(courtWaterWalls.length?{courtWaterWalls}:{}),...(pumpEastWalls.length?{pumpEastWalls}:{}),...(hallNorthWalls.length?{hallNorthWalls}:{}),...(pumpNorthWalls.length?{pumpNorthWalls}:{}),...(tradeFaces.length?{tradeFaces}:{}),build,bearings,cartway,route,triangles,waterMeshes:waterGroup.children.length,waterClock:clock,originalMeshes:donor.length,nativeGeometryChanged:false,collidersChanged:false};
}
