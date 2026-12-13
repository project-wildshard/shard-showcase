import {dyeEastRackRooms} from './stable-dyer-workwalls.mjs';
import {fitDyeSouthLoft} from './service-dye-corners.mjs';
import {buildPotteryFront} from "./park-pottery-fronts.mjs";
import {buildDyeCourtLoomHall} from './merchant-workrooms.mjs';
import {buildParkCornerBinder} from './park-drying-arcades.mjs';
import {buildRearTradeUpper} from './two-trade-rear-walls.mjs';
import {parkWorkingCanopy} from './park-working-canopies.mjs';
import {buildExchangeWeighRoom} from './park-trade-rooms.mjs';
import {buildParkWorkroomCorner,dyeNorthWestCorner} from './park-workroom-corners.mjs';
import {buildFountainGable} from './range-fountain-roof.mjs';
import {buildParkHallVaults} from './park-hall-vaults.mjs';
import {closeCaravanVerge} from './movers-joined-exteriors.mjs';
import {buildParkHallUpper} from './ward-civic-masses.mjs';
import {parkNorthWorkroom} from "./park-north-workrooms.mjs";
import {parkNorthStoneBed} from './loading-saddles.mjs';
import {buildStableParkWorkfloor} from './stable-park-workfloors.mjs';
import {buildExchangeSouthWorkfloor,closeExchangeGableVerges} from "./exchange-workfloor-verges.mjs";
import {seatClothLoadingBay} from './cloth-court-loading-bay.mjs';
import {buildDyeCourtStair} from './dye-court-stair.mjs';
import {parkDryingOriel} from './park-drying-oriel.mjs';
import {warpDyeHouse} from './south-court-trade-faces.mjs';
import {seatTradeEaves} from './trade-eave-bearings.mjs';
import {southExchangeGallery} from './south-exchange-gallery.mjs';
import {civicTradeElevation} from './civic-trade-elevations.mjs';
import {lowerServiceFaces} from './two-service-faces.mjs';
import {parkLaneWall} from './park-lane-houses.mjs';
import {cutRenderCorner,laneChamfer,buildMasonryReturn,fitGalleryFooting} from './park-lane-massing.mjs';
import {buildExchangeEastWorkwall,buildExchangeEastRake} from './exchange-east-workwall.mjs';
import {tradeWall} from './ward-trade-walls.mjs';
import {fitHips} from './fitted-hips.mjs';
import {buildClothCourt,shopOpening} from './cloth-court.mjs';
import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

// A south ward block rebuilt rather than dressed over. The original
// four GLB house lots still exist for proof and native collision; only
// those render nodes are replaced here. No assets are imported.
const block=[
 {id:27,front:1,wall:'#b6a788',base:'#938978',oak:'#514735',roof:'#5f6760',trim:'#9d8980',door:'#704f39',hips:.13,roofH:2.56,sets:[4.28],bay:4},
 {id:28,front:1,wall:'#ae9b80',base:'#8e8272',oak:'#494940',roof:'#806051',trim:'#9b9380',door:'#575848',hips:.27,roofH:2.92,sets:[4.12,6.62],bay:3},
 {id:29,front:-1,wall:'#b9ab8e',base:'#9f8d75',oak:'#554539',roof:'#66695d',trim:'#b0a184',door:'#605543',hips:.0,roofH:1.91,sets:[3.85],bay:3},
 {id:30,front:-1,wall:'#9d9d86',base:'#8a8877',oak:'#45483a',roof:'#675b51',trim:'#a99b87',door:'#6b5442',hips:.21,roofH:2.76,sets:[4.11,6.66,9.12],bay:4}
];
const ids=new Set(block.map(b=>b.id)), C=x=>new T.Color(x), V=(a,b,c)=>new T.Vector3(a,b,c);
const R=k=>{const x=Math.sin(k*127.731+.31)*43758.5453123;return x-Math.floor(x);};
const tag=(o,base)=>{for(let p=o;p&&p!==base;p=p.parent){const m=p.name.match(/LOT[^0-9]*([0-9]+)/i);if(m)return Number(m[1]);}return null;};
const modes={
 linen:{rough:.96,bump:.0018,shade:.095,freq:[3.0,58.]},
 plaster:{rough:.93,bump:.013,shade:.16,freq:[3.1,38.]},
 limestone:{rough:.82,bump:.010,shade:.24,freq:[4.5,33.]},
 oak:{rough:.76,bump:.0048,shade:.22,freq:[5.5,29.]},
 stableSoffit:{rough:.91,bump:.0054,shade:.25,freq:[4.0,27.]},
 tile:{rough:.85,bump:.008,shade:.24,freq:[6.6,42.]},
 iron:{rough:.42,bump:.0026,shade:.16,freq:[5.5,49.]},
 glass:{rough:.29,bump:.0014,shade:.11,freq:[4.0,27.]},
 glazedLoft:{rough:.59,bump:.0014,shade:.08,freq:[4.0,27.]},
 road:{rough:.81,bump:.013,shade:.29,freq:[7.0,52.]},
 bed:{rough:.94,bump:.005,shade:.20,freq:[6.0,42.]},
};
const noise=`
float a48Hash(vec2 p){ p=fract(p*vec2(.1093,.1237));p+=dot(p,p.yx+23.17);return fract((p.x+p.y)*p.x); }
float a48Noise(vec2 p){
 vec2 i=floor(p),f=fract(p),u=f*f*(3.-2.*f);
 return mix(mix(a48Hash(i),a48Hash(i+vec2(1.,0.)),u.x),mix(a48Hash(i+vec2(0.,1.)),a48Hash(i+vec2(1.)),u.x),u.y);
}
`;
function material(mode){
 const cfg=modes[mode];
 const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:cfg.rough,metalness:mode==='iron'?.36:mode==='glass'?.12:0});
 if(mode==='stableSoffit'){mat.emissive.set('#7c593a');mat.emissiveIntensity=.22;}
 mat.customProgramCacheKey=()=> 'rebuilt-block-v1/'+mode;
 mat.onBeforeCompile=s=>{
  s.vertexShader='varying vec3 vRebuiltWorld;\n'+s.vertexShader.replace('#include <worldpos_vertex>','#include <worldpos_vertex>\n vRebuiltWorld=(modelMatrix*vec4(transformed,1.)).xyz;');
  s.fragmentShader='varying vec3 vRebuiltWorld;\n'+noise+s.fragmentShader.replace('#include <roughnessmap_fragment>',`
   vec3 w48=vRebuiltWorld,wx48=dFdx(w48),wy48=dFdy(w48);
   vec3 nn48=abs(normalize(cross(wx48,wy48)));
   vec2 p48=nn48.y>.65?w48.xz:vec2(nn48.x>nn48.z?w48.z:w48.x,w48.y);
   float dx48=max(length(wx48),length(wy48));
   float broad48=a48Noise(p48*.74+vec2(1.8,8.8));
   float mid48=a48Noise(p48*${cfg.freq[0].toFixed(3)}+7.3);
   vec2 str48=p48*${cfg.freq[1].toFixed(3)};
   ${(mode==='oak'||mode==='stableSoffit')?'str48*=vec2(1.8,.097);':''}
   float fine48=(a48Noise(str48)-.5)*(1.-smoothstep(.012,.077,dx48));
   float weather48=a48Noise(p48*vec2(4.29,.52));
   float cap48=(1.-smoothstep(.24,1.32,w48.y+.28*(mid48-.5)))*(1.-smoothstep(.18,.6,nn48.y));
   float a48Bump=${cfg.bump.toFixed(5)}*(.47*mid48+.26*broad48+.46*fine48)*(1.-smoothstep(.10,.30,dx48));
   float a48Tint=1.+${cfg.shade.toFixed(4)}*(.62*(broad48-.5)+.47*(mid48-.5)+.5*fine48)+.10*(weather48-.5);
   diffuseColor.rgb*=a48Tint;
   diffuseColor.rgb*=mix(vec3(1.),vec3(.68,.70,.67),cap48*${mode==='plaster'?'.63':mode==='limestone'?'.36':'.08'});
   #include <roughnessmap_fragment>
   roughnessFactor=clamp(roughnessFactor+.17*(mid48-.5)+.12*fine48,.21,.98);
  `).replace('#include <normal_fragment_maps>',`
   #include <normal_fragment_maps>
   vec3 dxg48=dFdx(-vViewPosition),dyg48=dFdy(-vViewPosition);
   vec3 r148=cross(dyg48,normal),r248=cross(normal,dxg48);
   float a48Det=dot(dxg48,r148);
   vec3 gg48=sign(a48Det)*(dFdx(a48Bump)*r148+dFdy(a48Bump)*r248);
   if(abs(a48Det)>1e-7)normal=normalize(abs(a48Det)*normal-gg48);
  `);
 };
 return mat;
}
function prism(poly,back,front){
 const ps=[],is=[],n=poly.length;
 for(const z of [back,front])for(const p of poly)ps.push(p[0],p[1],z);
 const points=poly.map(([x,y])=>new T.Vector2(x,y));
 for(const f of T.ShapeUtils.triangulateShape(points,[])){
  const [a,b,c]=f;is.push(a,c,b,a+n,b+n,c+n);
 }
 for(let i=0;i<n;i++){const j=(i+1)%n;is.push(i,j,j+n,i,j+n,i+n);}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(ps,3));g.setIndex(is);g.computeVertexNormals();
 return g;
}
function surf(ps,indices,uv){
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(ps,3));g.setIndex(indices);if(uv)g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.computeVertexNormals();return g;
}
function drafter(){
 const bins={};let seq=0,clip=null;
 const setCornerClip=f=>{clip=f;};
 const reserveShadingSeeds=n=>{if(!Number.isSafeInteger(n)||n<0)throw Error("Invalid tint sequence reservation");seq+=n;};
 const add=(mode,g,c,t=null,spread=.06,sampleSeed=null)=>{
  if(t)g.applyMatrix4(t);
  const seed=sampleSeed??seq++*8.81;
  if(clip){g=cutRenderCorner(g,clip);if(!g)return;}
  const h=g.index?g.toNonIndexed():g;if(h!==g)g.dispose();
  const p=h.getAttribute('position').count;
  if(!h.getAttribute('uv'))h.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(p*2),2));
  const vals=new Float32Array(p*3);
  for(let j=0;j<p;j++){
   const f=1+spread*(2*R(seed+Math.floor(j/3)*.123)-1);vals[j*3]=c.r*f;vals[j*3+1]=c.g*f;vals[j*3+2]=c.b*f;
  }
  h.setAttribute('color',new T.Float32BufferAttribute(vals,3));(bins[mode]??=[]).push(h);
 };
 const box=(m,w,h,d,x,y,z,c,t)=>add(m,new T.BoxGeometry(w,h,d).translate(x,y,z),c,t);
 const bar=(m,a,b,h,d,c,t)=>{
  const p=V(...a),q=V(...b),dir=q.clone().sub(p),mid=p.clone().add(q).multiplyScalar(.5);
  const g=new T.BoxGeometry(h,dir.length(),d);g.applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0,1,0),dir.normalize()));g.translate(...mid.toArray());add(m,g,c,t);
 };
 const attach=group=>{
  const stats={};
  for(const [key,list] of Object.entries(bins)){
   const geo=mergeGeometries(list);list.forEach(o=>o.dispose());const m=new T.Mesh(geo,material(key));
   m.name='Rebuilt block '+key;m.receiveShadow=true;m.castShadow=key!=='bed'&&key!=='road'&&key!=='glass';group.add(m);
   stats[key]=geo.getAttribute('position').count/3;
  }
  return stats;
 };
 const preserveShading=(reference,rebuild)=>{
  const start=seq;let calls=0;
  const count=()=>{calls++;};
  reference({box:count,bar:count,add:(_mode,g,_color,_t,_spread,seed)=>{if(seed==null)count();g.dispose();},reserveShadingSeeds:n=>{calls+=n;}});
  try{return rebuild();}finally{seq=start+calls;}
 };
 return {add,box,bar,attach,reserveShadingSeeds,preserveShading,setCornerClip};
}
function archRing(d,center,foot,r,body,t,baseTone,seed){
 const rim=r+.21,nb=15,blocks=8;
 for(const side of [-1,1])for(let j=0;j<blocks;j++){
  const h=foot/blocks,y=(j+.5)*h,w=.205+.018*R(seed+j*5.4);
  const tone=baseTone.clone().multiplyScalar(.81+.30*R(seed+j*18.1+side));
  const x=center+side*(r+w*.5);
  d.add('limestone',prism([[x-w/2,y-h*.48],[x+w/2,y-h*.47],[x+w/2,y+h*.48],[x-w/2,y+h*.46]],-.065,.102+.017*R(seed+j*66)),tone,t);
 }
 for(let i=0;i<nb;i++){
  const a=Math.PI*i/nb+.009,b=Math.PI*(i+1)/nb-.012;
  const outer=rim+(i===7?.053:.023*R(seed+i*31.9));
  const path=[[center+r*Math.cos(a),foot+r*Math.sin(a)],[center+outer*Math.cos(a),foot+outer*Math.sin(a)],[center+outer*Math.cos(b),foot+outer*Math.sin(b)],[center+r*Math.cos(b),foot+r*Math.sin(b)]];
  d.add('limestone',prism(path,-.06,i===7?.146:.108+.017*R(seed+i*11)),baseTone.clone().multiplyScalar(.84+.29*R(seed+i*12)),t);
 }
}
function frontWall(d,w,h,t,s,{doors=true,back=false,short=false,shop=null,foundation=null,serviceFace=null,baseY=0,bandBreak=null,workyardBase=null,craftEntrance=null}={}){
 const plaster=C(s.wall),base=C(s.base),oak=C(s.oak),trim=C(s.trim),door=C(s.door),dim=C('#242a25');
 const windowW=short?1.09:1.15,windowH=1.62,doorR=.90,doorFoot=1.74;
 const windows=[];
 for(const [fi,cy] of s.sets.entries()){
  const num=short?2:s.bay;
  for(let i=0;i<num;i++){
   let u=(i/(num-1)-.5)*(w-(short?2.18:3.74));
   if(back)u+=((i%2)?-.14:.11);
   if(!serviceFace?.skipWindows?.({u,cy,fi,side:i}))windows.push({u,cy,fi,side:i});
  }
 }
 const frameBox=(m,w,h,d0,x,y,z,c)=>d.box(m,w,h,d0,x,y,z,c,t);
 // A true aperture in an extruded polygon, not a dark decal. Exact old
 // central door line, same approach and zero change to native action.
 const shellBase=workyardBase?.splitY??baseY;
 const outline=[[-w*.5,shellBase],[w*.5,shellBase],[w*.5,h],[-w*.5,h]].map(([x,y])=>new T.Vector2(x,y));
 const holes=windows.map(p=>[
  [p.u-windowW*.5,p.cy-windowH*.5],[p.u-windowW*.5,p.cy+windowH*.5],
  [p.u+windowW*.5,p.cy+windowH*.5],[p.u+windowW*.5,p.cy-windowH*.5]
 ].map(([x,y])=>new T.Vector2(x,y)));
 if(shop){
  const left=shop.center-shop.width/2,right=shop.center+shop.width/2;
  holes.push([[left,shop.sill],[left,shop.head],[right,shop.head],[right,shop.sill]].map(([x,y])=>new T.Vector2(x,y)));
 }
 if(serviceFace)for(const q of serviceFace.cuts)holes.push(q.map(([x,y])=>new T.Vector2(x,y)));
 let doorPoly=null;
 if(doors){
  doorPoly=[[-doorR,.048],[-doorR,doorFoot]];
  for(let j=1;j<=32;j++){const q=Math.PI-j/32*Math.PI;doorPoly.push([Math.cos(q)*doorR,doorFoot+Math.sin(q)*doorR]);}
  doorPoly.push([doorR,.048]);
  holes.unshift(doorPoly.map(([x,y])=>new T.Vector2(x,y)));
 }
 // Build the facade around the entrance and window cuts.
 if(workyardBase)workyardBase.build(holes.map(poly=>poly.map(p=>[p.x,p.y])));
 const shape=new T.Shape(outline);for(const hole of (workyardBase?holes.filter(p=>p.every(v=>v.y>=shellBase)):holes))shape.holes.push(new T.Path(hole));
 const shell=new T.ExtrudeGeometry(shape,{depth:.30,bevelEnabled:false,steps:1,curveSegments:5});
 shell.translate(0,0,-.306);d.add('plaster',shell,plaster,t,.011);
 // Irregular dressed foundation stones stop at the real doors.
 if(foundation)foundation(d,t,w,doorR);
 else for(let row=0;!workyardBase&&row<4;row++){
  const stH=.213,baseY=.054+row*stH;
  let x=-w/2+.012+(row%2?.18:0),j=0;
  while(x<w/2-.15){
   const a=.34+.43*R(s.id*29+j*9.61+row*4.9),right=Math.min(x+a,w/2-.013);
   if(!doors||right< -doorR-.25||x>doorR+.24){
    const y=baseY,lo=x,hi=right-.018,chip=.016+.018*R(s.id+j*289+row*97);
    const poly=[[lo+.021,y+.018],[hi-.024,y+.013],[hi,y+.072],[hi-.019,y+stH-.026],[lo+.017,y+stH-.022],[lo,y+stH-.076]];
    d.add('limestone',prism(poly,-.07,.028+.040*R(s.id*44+j*9.86+row*77)),base.clone().multiplyScalar(.76+.32*R(j*53+row*19+s.id)),t);
   }
   x=right;j++;
  }
 }
 if(doors){
  if(craftEntrance){
   d.reserveShadingSeeds(1);
   archRing(d,0,doorFoot,doorR,.30,t,base.clone().lerp(trim,.39),s.id*10);
   d.preserveShading(q=>q.reserveShadingSeeds(16),()=>craftEntrance({d,t,doorPoly,radius:doorR,spring:doorFoot,prism}));
  }else{
   d.add('oak',prism(doorPoly,-.344,-.208),door,t);
   archRing(d,0,doorFoot,doorR,.30,t,base.clone().lerp(trim,.39),s.id*10);
   const n=13,panel=doorR*2/n;
   for(let i=0;i<n;i++){
    const x=(i+.5)*panel-doorR,arc=doorFoot+Math.sqrt(Math.max(.01,doorR*doorR-x*x))-.036;
    frameBox('oak',panel-.014,arc-.081,.056,x,(arc+.081)/2,-.163,door.clone().multiplyScalar(.81+.30*R(s.id*19+i*24)));
   }
   for(const y of [.73,1.26])frameBox('iron',1.75,.058,.033,0,y,-.112,C('#4b483c'));
   frameBox('iron',.063,.11,.071,.31,1.10,-.095,C('#a48a61'));
  }
  frameBox('limestone',2.23,.078,.530,0,.049,-.015,base.clone().lerp(trim,.4));
 }
 for(const p of windows){
  const {u,cy,fi,side}=p, seed=s.id*111+fi*30+side*91;
  frameBox('glass',windowW+.006,windowH+.006,.053,u,cy,-.282,dim.clone().lerp(C('#70624a'),R(seed)*.36));
  frameBox('oak',windowW+.027,.042,.076,u,cy+.123,-.207,oak);
  frameBox('oak',.065,windowH+.024,.085,u,cy,-.204,oak);
  for(const k of [-1,1]){
   frameBox('limestone',.153,windowH+.18,.22,u+k*(windowW*.5+.055),cy,.025,trim.clone().multiplyScalar(.83+.19*R(seed+k)));
   frameBox('oak',.055,windowH,.19,u+k*(windowW*.5-.020),cy,-.082,oak);
  }
  const upper=[[u-windowW*.69,cy+windowH*.50],[u+windowW*.69,cy+windowH*.50],[u+windowW*.54,cy+windowH*.62],[u-windowW*.54,cy+windowH*.62]];
  d.add('limestone',prism(upper,-.05,.132),trim,t);
  frameBox('limestone',windowW+.43,.122,.37,u,cy-windowH*.5-.045,.021,base.clone().lerp(trim,.46));
  const lifted=s.id===27||s.id===29||fi===0;
  if(lifted)for(const k of [-1,1]){
   const sideU=u+k*(windowW*.5+.337),tone=door.clone().lerp(plaster,.19);
   frameBox('oak',.365,windowH*.893,.109,sideU,cy-.029,.067,tone.clone().multiplyScalar(.82+.18*R(seed+k*421)));
   for(let j=0;j<6;j++)frameBox('oak',.036,windowH*.84,.024,sideU+(.065*(j-2.5)),cy-.03,.128,tone.clone().multiplyScalar(.73+.35*R(seed+j*179+k)));
   frameBox('iron',.349,.041,.042,sideU,cy-.445,.134,C('#595a4b'));
  }
 }
 // Visible sill baselines and hand-cut corner stones are real geometry.
 for(const ht of s.sets.slice(0,-1)){
  const y=ht-1.12;
  const old=q=>q('oak',w+.012,.105,.114,0,y,.017,oak.clone().multiplyScalar(.93));
  if(bandBreak&&y>bandBreak.bottom&&y<bandBreak.top){
   const lo=-w*.5-.006,hi=w*.5+.006;
   d.preserveShading(count=>old(count.box),()=>{
    for(const [a,b] of [[lo,bandBreak.left],[bandBreak.right,hi]])
     frameBox('oak',b-a,.105,.114,(b+a)*.5,y,.017,oak.clone().multiplyScalar(.93));
   });
  }else old(frameBox);
 }
 frameBox('oak',w+.033,.21,.18,0,h-.081,.043,oak);
 for(const side of [-1,1])for(let k=0;k<Math.ceil(h/.47);k++){
  if(k>2&&k%4===3)continue;
  const h0=.15+k*.42;if(h0<baseY||h0+.38>=h)continue;
  const w0=.19+.14*R(s.id+k*717.31+side);
  frameBox('limestone',w0,.31,.059,side*(w*.5-w0*.50),h0+.156,.015,base.clone().multiplyScalar(.78+.29*R(k*81+s.id+side)));
 }
}
import {crossRoof,wardCrossProfiles} from './ward-cross-roofs.mjs';

function roof(d,s,y,w,k,t){
 const roof=C(s.roof),oak=C(s.oak),stone=C(s.base),lo=-(k+.32)*.5,hi=(k+.32)*.5,z0=(lo+hi)*.5;
 const radius=(w+.42)/2,hip=s.hips*w,ridgeY=y+s.roofH,ridgeX=-.15+R(s.id*17)*.31;
 // Stepped roof structure is skirted by four separate eaves and formed
 // slate with imperfect spans and edging. No solid rectangular roof cap.
 const shape=[-radius,y,lo,radius,y,lo, radius,y,hi,-radius,y,hi,-radius+hip,ridgeY,z0+ridgeX,radius-hip,ridgeY,z0+ridgeX];
 // A gable already has an infill face below. On the revised trade roofs,
 // omit the deck's identical coplanar gable triangle (the visible stipple).
 // Keep the drafter's original seed progression and every slope vertex.
 const deck=s.tradeEaveBearing&&s.hips===0?[0,4,1,4,5,1,2,5,3,3,5,4]:[0,4,1,4,5,1,1,5,2,2,5,3,3,5,4,3,4,0];
 d.add('tile',surf(shape,deck),roof.clone().multiplyScalar(.72),t);
 const fittedHips=s.fitHipEdges&&hip>0?fitHips({d,t,s,x:radius,y,z0:lo,z1:hi,ridgeZ:z0+ridgeX,ridgeY,
  hip,colour:roof,oak,hull:shape,surf,rnd:R}):null;
 if(!fittedHips){
 const wU=w+.34;
 for(let side of [-1,1]){
  const start=side<0?lo:hi,end=z0+ridgeX;
  const cut=Math.abs(start-end),rise=ridgeY-y,n=Math.ceil(cut/.286);
  for(let j=0;j<n;j++){
   const v0=j/n,v1=(j+1.09)/n,xSpan=(wU*.5-hip*v0*.94),sn=Math.max(4,Math.floor(xSpan*2/.47));
   for(let row=0;row<sn;row++){
    const a=(row/sn-.5)*xSpan*2,b=((row+.965)/sn-.5)*xSpan*2;
    const s1=.012*(R(s.id+j*233+row)-.5),s2=.012*(R(s.id+j*233+row+11)-.5);
    const l0=start+(end-start)*v0,l1=start+(end-start)*Math.min(1,v1);
    const y0=y+rise*v0+.039,y1=y+rise*Math.min(1,v1)+.028;
    const inset=hip*.065/n;
    const v=[a+s1,y0+.013,l0,b+s2,y0+.008,l0,a+inset,y1,l1,b-inset,y1,l1];
    const sel=side<0?[0,2,1,1,2,3]:[0,1,2,1,3,2];
    const tone=roof.clone().multiplyScalar(.76+.36*R(s.id+j*91+row*173+side));
    d.add('tile',surf(v,sel),tone,t,.042);
   }
  }
  d.box('oak',w+.49,.173,.123,0,y-.041,start,oak,t);
 }
 const ridgeSpan=s.fitHipRidge?Math.max(.35,2*(radius-hip)-.05):w-.52;
 const caps=Math.ceil((s.fitHipRidge?ridgeSpan:w)/.44);
 for(let i=0;i<caps;i++){
  const x=(s.fitHipRidge?(i+.5)/caps:i/caps)-.5;
  d.box('tile',s.fitHipRidge?ridgeSpan/caps+.022:.467,.148,.211,x*ridgeSpan,ridgeY+.036,z0+ridgeX,roof.clone().multiplyScalar(.86+.18*R(i*378+s.id)),t);
 }
 }
 let fountainGable=null,exchangeEastRake=null;
 if(s.hips===0)for(const side of [-1,1]){
  if(s.exchangeEastWorkwall&&side===1){
   d.reserveShadingSeeds(1);
   exchangeEastRake=d.preserveShading(()=>{},()=>buildExchangeEastRake({d,t,radius,lo,hi,ridgeY,ridgeZ:z0+ridgeX,y,prism}));
   continue;
  }
  if(s.fountainQuarter&&side===1){
   d.reserveShadingSeeds(1);
   fountainGable=d.preserveShading(()=>{},()=>buildFountainGable({d,t,radius,lo,hi,ridgeY,v:z0+ridgeX,y,prism,surf}));
   continue;
  }
  const g=surf([side*radius,y,lo,side*radius,y,hi,side*radius,ridgeY,z0+ridgeX],side<0?[0,1,2]:[0,2,1]);
  d.add('plaster',g,C(s.wall),t);
 }
 const chx=(s.id%2===0?.21:-.16)*w,chz=z0+(s.id%2===0?.31:-.28)*k;
 const roofAt=(x,z)=>{
  const span=z<=z0+ridgeX?z0+ridgeX-lo:hi-z0-ridgeX;
  return y+s.roofH*Math.min(1-Math.abs(z-z0-ridgeX)/span,hip>0?(radius-Math.abs(x))/hip:1);
 };
 const skirt=[[-.46,-.382],[-.46,.382],[.46,-.382],[.46,.382]];
 const contacts=skirt.map(([x,z])=>roofAt(chx+x,chz+z));
 const chBase=s.seatChimney?roofAt(chx,chz)-.23:Math.min(...contacts)-.142;
 const baseHeight=1.71;
 if(!s.seatChimney){
  // Thin folded lead follows the actual roof slope and makes the join legible.
  const outer=skirt.map(([x,z])=>[chx+x,roofAt(chx+x,chz+z)+.045,chz+z]);
  const inner=skirt.map(([x,z])=>[chx+x*.82,roofAt(chx+x*.82,chz+z*.81)+.087,chz+z*.81]);
  const loop=[0,1,3,2],verts=[],indices=[];
  for(const i of loop)verts.push(...outer[i]);for(const i of loop)verts.push(...inner[i]);
  for(let i=0;i<4;i++){const j=(i+1)%4;indices.push(i,j,i+4,j,j+4,i+4);}
  d.add('iron',surf(verts,indices),C('#62635c'),t,.034);
 }
 d.box('limestone',.79,baseHeight,.64,chx,chBase+.5*baseHeight,chz,stone.clone().multiplyScalar(.79),t);
 for(let i=0;i<8;i++){
  const z=chz+(i%2?-.049:.049);
  d.box('limestone',.82,.163,.664,chx,chBase+.095+i*.201,z,stone.clone().multiplyScalar(.83+.18*R(s.id+i*137)),t);
 }
 d.box('limestone',1.01,.152,.829,chx,chBase+baseHeight+.049,chz,stone.clone().multiplyScalar(.81),t);
 for(const x of [-.23,.23])d.box('iron',.237,.37,.24,chx+x,chBase+baseHeight+.252,chz,C('#65574c'),t);
 const bearing=s.tradeEaveBearing?seatTradeEaves({d,t,s,y,w,k,radius,lo,hi,surf}):null;
 const cross=s.wardCrossRoof?d.preserveShading(()=>{},()=>crossRoof({d,t,s,y,w,k,radius,lo,hi,ridgeY,ridgeZ:z0+ridgeX,hip,surf,prism,style:wardCrossProfiles[s.id]})):null;
 const caravanVerge=s.caravanVerge?closeCaravanVerge({d,t,s,y,radius,lo,hi,ridgeY,ridgeZ:z0+ridgeX,surf}):null;
 const verge=s.exchangeWorkfloor?closeExchangeGableVerges({d,t,s,y,radius,lo,hi,ridgeY,ridgeZ:z0+ridgeX}):null;
 return {...(exchangeEastRake?{exchangeEastRake}:{}),...(fountainGable?{fountainGable}:{}),...(cross?{cross}:{}),...(caravanVerge?{caravanVerge}:{}),...(verge?{verge}:{}),...(bearing?{bearing}:{}),...(fittedHips?{fittedHips}:{}),seat:[chx,chBase,chz],roofCornerHeights:contacts,
  belowLowestCorner:Math.min(...contacts)-chBase,priorUnseatedGap:ridgeY-.58-Math.min(...contacts),legacyFixed:!s.seatChimney};

}

function fittingGround(d,floorY,clothCourt,alleyRunoff=false){
 const from=-126.56,to=-99.32,edge=34,cut=2.32,proof=[];
 const bedding=C('#5d594d'), darker=C('#53544b');
 const ring=[[-126.65,31.67],[-99.23,31.67],[-99.23,36.33],[-126.65,36.33]];
 const n=58,m=12;
 const ps=[],ix=[];
 for(let i=0;i<=n;i++)for(let j=0;j<=m;j++){
  const x=T.MathUtils.lerp(ring[0][0],ring[1][0],i/n),z=T.MathUtils.lerp(ring[0][1],ring[2][1],j/m),h=floorY(x,z);
  if(h===null||h<-.07||h>.23)throw Error('Rebuild street lost original support '+[x,z,h]);
  ps.push(x,h+.008,z);if(i>0&&j>0){const q=i*(m+1)+j;ix.push(q,q-1,q-m-1,q-1,q-m-2,q-m-1);}
 }
 d.add('bed',surf(ps,ix),bedding,null,.033);
 let stones=0,channelStones=0;
 for(let row=0;row<19;row++){
  const f0=(row+.5)/19,z=edge+(f0-.5)*(cut*2-.09),cross=z-edge;
  const unit=Math.abs(cross)>1.58?.43:.282;
  const seed=row*998.414;let x=from+.05+unit*.11*(row%3),step=0;
  while(x<to-.11){
   const r=R(step*945.44+seed),u0=x,l=unit*(.77+.45*r),u1=Math.min(to,x+l);
   const zJ=.014*(R(step*145.05+seed)-.5)+.038*Math.sin(x*.36+row*.8);
   const dy=.112-.008*R(step+seed),g=.009+.006*R(step*741+row);
   const z0=z+zJ-dy,z1=z+zJ+dy,v0=u0+.007,v1=u1-.009;
   const y=floorY((v0+v1)*.5,z+zJ);
   if(y===null||y<-.07||y>.23)throw Error('No original stone footing');
   const cp=.019+.030*R(step*812.2+row);
   const poly=[[v0+cp,z0],[v1-cp*.62,z0+.006],[v1,z0+cp*.68],[v1-.004,z1-cp*.43],[v1-cp,z1],[v0+cp*.49,z1-.009],[v0,z1-cp],[v0+.006,z0+cp]];
   const p=[],index=[];
   const running=alleyRunoff&&row===9;
   const transition=alleyRunoff?T.MathUtils.smoothstep((v0+v1)*.5,from+.05,from+1.95)*(1-T.MathUtils.smoothstep((v0+v1)*.5,to-1.85,to-.015)):0;
   const fall=(running?.013:0)*transition;
   const height=y+.020+g+R(step*33+seed)*.006-fall;
   if(running)channelStones++;
   for(const dz of [0,1])for(const [px,pz] of poly){
    const px0=dz?px*.89+((v0+v1)*.5)*.11:px,pz0=dz?pz*.927+(z+zJ)*.073:pz;
    p.push(px0,dz?height:y+.008,pz0);
   }
   for(let j=1;j<7;j++)index.push(8,8+j+1,8+j);
   for(let j=0;j<8;j++){const q=(j+1)%8;index.push(j,j+8,q,q,j+8,q+8);}
   const palette=Math.abs(cross)>1.86?['#ad9d84','#968b77','#a59882']:['#857e6f','#918671','#827e70','#9a8c72','#756e61','#a19981'];
   const tone=C(palette[Math.floor(r*palette.length)]).multiplyScalar(.83+.26*R(step*853+seed));
   if(clothCourt){
    // Traffic polishes a broad continuous band; adjacent setts share a mineral tone.
    const band=.5+.5*Math.cos(cross*2.6+Math.sin(x*.43)*.30);
    tone.lerp(C('#918977'),.66).multiplyScalar(.91+.14*band);
   }
   tone.lerp(darker,Math.abs(cross)>1.6&&Math.abs(cross)<1.91?.25:0);
   if(alleyRunoff){
    const flanks=1-Math.max(0,1-Math.abs(cross)*.93);
    const patch=.49+.21*Math.sin((v0+v1)*.43+row*.66)+.16*Math.cos(v0*.87-row*1.34);
    // Two roughly worn walking bands around the lower, wetter drainage course.
    tone.lerp(C(running?'#585d51':flanks>.84?'#a9987b':'#93897b'),
      transition*(running?.57:.175+patch*.23));
   }
   d.add('road',surf(p,index),tone,null,.04);stones++;
   if(step%12===0)proof.push([((v0+v1)*.5),y,z+zJ]);
   x=u1+.004;step++;
  }
 }
 return {bounds:[from,to,31.67,36.33],stones,gradeSamples:proof,authoredMaxRaise:.048,sourceBedGrid:[n,m],...(alleyRunoff?{runoffCourse:{channelStones,maxVisualRecess:.013,originalTerrainUnchanged:true}}:{})};
}

import {dyeWorkhouseWest} from './park-workshop-returns.mjs';
import {alleyWorkshop} from './south-alley-workbays.mjs';
import {dyersSide,dyersApron} from './park-dyers-side.mjs';

export function rebuildSouthWard({scene,base,lots,floorY,clothCourt=false,parkLaneHouses=false,twoServiceFaces=false,parkDrying=false,parkSoffit=false,parkCornerAttic=false,clothLoadingBay=false,seatedVatsLoft=false,parkDyersSide=false,loadingSaddles=false,parkNorthWorkrooms=false,parkLaneMassing=false,southAlleyBays=false,parkWorkshopReturns=false,parkWorkroomCorners=false,parkWorkingCanopies=false,twoTradeRearWalls=false,parkDryingArcades=false,streetWorkingFronts=false,parkTradeRooms=false,serviceDyeCorners=false}){
 const residents=new Map(),selected=[];
 base.traverse(o=>{if(!o.isMesh)return;const lot=tag(o,base);if(ids.has(lot)){selected.push(o);residents.set(lot,(residents.get(lot)??0)+1);}});
 if(residents.size!==4)throw Error('Exact original four lots not found');
 const q=drafter(),receipts=[],parkLaneWalls=[],parkServiceFaces=[],parkDryingFaces=[],clothLoading=[],sideWork=[],loadingReceipts=[],workrooms=[],massing=[],alleyBays=[],workshopReturns=[],workroomCorners=[],workingCanopies=[];
 for(const s of block){
  const z=lots[s.id-1],w=z.x1-z.x0-.80,k=z.z1-z.z0-.80,cx=(z.x0+z.x1)/2,cz=(z.z0+z.z1)/2;
  const chamfer=parkLaneMassing&&s.id===30?laneChamfer(z):null;
  const dyeCorner=parkWorkroomCorners&&s.id===28?dyeNorthWestCorner(z):null;
  for(const [side,yaw,x0,z0,width] of [
   ['north',Math.PI,cx,z.z0+.4,w],['south',0,cx,z.z1-.4,w],['east',Math.PI*.5,z.x1-.4,cz,k],['west',-Math.PI*.5,z.x0+.4,cz,k]
  ]){
   const T0=new T.Matrix4().makeRotationY(yaw).setPosition(x0,0,z0);
   q.setCornerClip(chamfer&&['north','east'].includes(side)?chamfer.signed:dyeCorner&&['north','west'].includes(side)?dyeCorner.signed:null);
   if(parkWorkshopReturns&&s.id===28&&side==='west'){
    workshopReturns.push(q.preserveShading(
     count=>frontWall(count,width,z.h,T0,s,{doors:false,back:false,short:true}),
     ()=>dyeWorkhouseWest({d:q,t:T0,w:width,h:z.h,prism,surf,returnCorner:!!dyeCorner,sampleCurtains:streetWorkingFronts})));
   }
   else if(southAlleyBays&&s.id===28&&side==='south'){
    const shop=clothCourt?shopOpening(s.id):null;
    q.preserveShading(
     count=>frontWall(count,width,z.h,T0,s,{doors:true,shop}),
     ()=>{const bay=alleyWorkshop({id:s.id,d:q,t:T0,surf,prism}),split=3.21;
       if(serviceDyeCorners&&shop&&shop.head>=split)throw Error('Dye loft would cross the retained working bay');
       frontWall(q,width,serviceDyeCorners?split:z.h,T0,serviceDyeCorners?{...s,sets:[]}:s,{doors:true,shop,serviceFace:bay});
       const fitted=bay.fit();
       alleyBays.push(serviceDyeCorners?{...fitted,loft:fitDyeSouthLoft({d:q,t:T0,w:width,h:z.h,split,prism,surf})}:fitted);});
   }
   else if(parkLaneHouses&&s.id===30&&side==='east')parkLaneWalls.push(parkLaneWall({d:q,t:T0,l:z,s,side,w:width,prism,surf,cornerAttic:parkCornerAttic}));
   else if(parkNorthWorkrooms&&side==="north"&&(s.id===28||s.id===30)){
    const shop=s.id===30&&clothCourt?shopOpening(s.id):null;
    const bed=(d,t,w,doorR)=>parkNorthStoneBed({d,t,w,doorR,shop,floorY,prism,surf});
    const foundation=s.id===30&&loadingSaddles?(d,t,w,doorR,record=true)=>{const out=bed(d,t,w,doorR);if(record)loadingReceipts.push(out);}:null;
    workrooms.push(q.preserveShading(
     count=>frontWall(count,width,z.h,T0,s,{doors:true,back:s.id===28,shop,foundation:foundation?bed:null}),
     ()=>{
       const lowerBay=southAlleyBays&&s.id===30?alleyWorkshop({id:s.id,d:q,t:T0,surf,prism}):null;
       const result=parkNorthWorkroom({d:q,t:T0,w:width,h:z.h,s,frontWall,prism,surf,shop,foundation,lowerBay,dryingLoft:parkWorkshopReturns&&s.id===30,dyeParcelWindowOn:parkTradeRooms&&s.id===28});
       if(lowerBay)alleyBays.push(lowerBay.fit());
       return result;
     }
    ));
   }
   else if(loadingSaddles&&s.id===30&&side==='north'){
     const shop=clothCourt?shopOpening(s.id):null;
     frontWall(q,width,z.h,T0,s,{doors:true,shop,foundation:(d,t,w,doorR)=>loadingReceipts.push(parkNorthStoneBed({d,t,w,doorR,shop,floorY,prism,surf}))});
   }
   else if(twoServiceFaces&&s.id===30&&side==='south'){
     const serviceFace=lowerServiceFaces(30,width,q,T0,prism);
     const works=parkDrying&&s.id===30;
     frontWall(q,width,works?3.49:z.h,T0,works?{...s,sets:[]}:s,{doors:true,back:true,serviceFace,foundation:()=>parkServiceFaces.push({side,...serviceFace.fit()})});
     if(works)parkDryingFaces.push(parkDryingOriel({d:q,t:T0,w:width,h:z.h,prism,surf,cornerAttic:parkCornerAttic}));
   }
   else if(parkDyersSide&&s.id===28&&side==='east')sideWork.push(dyersSide({d:q,t:T0,w:width,h:z.h,s,frontWall,prism,surf,recessGallery:parkLaneMassing}));
   else if(twoTradeRearWalls&&s.id===27&&side==='north'){
    const split=3.37;
    const rear=q.preserveShading(count=>frontWall(count,width,z.h,T0,s,{doors:true,back:true}),()=>{
     frontWall(q,width,split,T0,{...s,sets:[]},{doors:true,back:true});
     return buildRearTradeUpper({d:q,t:T0,w:width,h:z.h,split,face:side,prism,surf,id:27});
    });
    workrooms.push(rear);
   }
   else if(clothLoadingBay&&clothCourt&&s.id===27&&side==='south')clothLoading.push(seatClothLoadingBay({d:q,t:T0,w:width,h:z.h,s,shop:shopOpening(s.id),frontWall,prism,surf,floorY}));
   else frontWall(q,width,z.h,T0,s,{doors:side==='north'||side==='south',back:(s.front===1?side==='north':side==='south'),short:side==='east'||side==='west',shop:clothCourt&&side===(s.front===1?'south':'north')?shopOpening(s.id):null});
   if(parkWorkingCanopies&&((s.id===28&&side==='west')||(s.id===30&&side==='north'))){
    q.setCornerClip(null);
    workingCanopies.push(q.preserveShading(()=>{},()=>parkWorkingCanopy({d:q,t:T0,surf,lot:s.id})));
   }
  }
  q.setCornerClip(null);
  if(chamfer)massing.push(q.preserveShading(()=>{},()=>buildMasonryReturn({d:q,l:z,surf,floorY,
   rebuildFace:parkWorkroomCorners?()=>buildParkWorkroomCorner({d:q,l:z,shape:chamfer,surf,floorY,id:30}):undefined})));
  if(parkDryingArcades&&chamfer)workroomCorners.push(q.preserveShading(()=>{},()=>buildParkCornerBinder({d:q,shape:chamfer})));
  if(dyeCorner)workroomCorners.push(q.preserveShading(()=>{},()=>buildParkWorkroomCorner({d:q,l:z,shape:dyeCorner,surf,floorY,id:28,paintedSample:streetWorkingFronts})));
  const T0=new T.Matrix4().makeTranslation(cx,0,cz);
  const chimney=roof(q,{...s,tradeEaveBearing:parkSoffit&&s.id===29},z.h,w,k,T0);
  const curtain=s.front===1?z.z1-.4:z.z0+.4,dir=s.front,gutter=curtain+dir*.215;
  for(const hand of [-1,1]){
   const v=cx+hand*(w*.5-.19),rise=z.h-.15;
   if(chamfer&&hand===1)q.setCornerClip(()=>-1); // reseated on the chamfer
   q.bar('iron',[v,.26,gutter-.08*dir],[v,rise-.14,gutter],.080,.083,C('#5d6056'));
   q.bar('iron',[v,rise-.14,gutter],[v,rise,gutter+dir*.11],.084,.09,C('#5d6056'));
   q.setCornerClip(null);
  }
  receipts.push({id:s.id,chimney,lotEnvelope:[z.x0,z.x1,z.z0,z.z1],visibleOriginalMeshes:residents.get(s.id),streetFacingDoor:[cx,0,curtain],rearDoor:[cx,0,s.front===1?z.z0+.4:z.z1-.4]});
 }
 const vatsLoft=clothCourt?buildClothCourt(q,lots,{seatedVatsLoft,serviceDyeCorners:serviceDyeCorners&&southAlleyBays}):null;
 const preFooting=[],footRay=new T.Raycaster(),footFrom=V(0,0,0),down=V(0,-1,0);
 base.traverse(o=>{if(o.isMesh&&!ids.has(tag(o,base)))preFooting.push(o);});
 const originalStreetY=(x,z)=>{
  footRay.set(footFrom.set(x,.63,z),down);footRay.far=1.;
  return footRay.intersectObjects(preFooting,false)[0]?.point.y??null;
 };
 const walk=fittingGround(q,originalStreetY,clothCourt,southAlleyBays);
 const centralSupports=[];
 for(let i=0;i<=36;i++)for(const a of [-.67,0,.67]){
  const x=-126.1+i*(26.34/36),z=34+a,source=floorY(x,z),withoutWall=originalStreetY(x,z);
  if(source===null||withoutWall===null||Math.abs(source-withoutWall)>.014)throw Error('Rebuild floor disagrees on original center strip');
  centralSupports.push([x,source,z]);
 }
 walk.centralSupports=centralSupports;
 const sideApron=parkDyersSide?dyersApron({d:q,floorY,surf}):null;
 if(parkLaneMassing)massing.push(fitGalleryFooting({d:q,l:lots[27],surf,floorY:originalStreetY}));
 const group=new T.Group();group.name='Four re-authored houses and fitted street floor';const built=q.attach(group);
 for(const o of selected)o.visible=false;
 scene.add(group);
 return {...(workingCanopies.length?{workingCanopies}:{}),...(workroomCorners.length?{workroomCorners}:{}),...(workshopReturns.length?{workshopReturns}:{}),...(alleyBays.length?{alleyBays}:{}),...(massing.length?{massing}:{}),...(workrooms.length?{workrooms}:{}),...(loadingReceipts.length?{loadingReceipts}:{}),...(sideApron?{sideWork,sideApron}:{}),...(vatsLoft?{vatsLoft}:{}),...(clothLoading.length?{clothLoading}:{}),...(parkDryingFaces.length?{parkDryingFaces}:{}),...(parkServiceFaces.length?{parkServiceFaces}:{}),...(parkLaneWalls.length?{parkLaneWalls}:{}),lots:receipts,street:walk,triangleCounts:built,newDraws:Object.keys(built).length,originalMeshesHidden:selected.map(o=>o.name),nativeGeometryChanged:false,collidersChanged:false};
}

// Park Gate is a different architectural block: civic stone and deep loggias
// rather than the Clothworkers' timber workshop fronts. Original lot boxes
// and all door/collider data remain intact. The staged view is opt-in.
const parkHouses=[
 {id:32,face:'east',wall:'#a89884',base:'#796f61',oak:'#433a2e',roof:'#64594e',trim:'#b2aa95',door:'#5d4833',hips:.23,roofH:2.46,sets:[4.86],bay:3,loggia:[-2.44,2.44]},
 {id:33,face:'west',wall:'#a8a393',base:'#7e7b69',oak:'#454639',roof:'#505957',trim:'#a09d83',door:'#52594b',hips:0,roofH:2.13,sets:[4.78],bay:2,loggia:[0]},
 {id:35,face:'west',wall:'#ada395',base:'#8e7b65',oak:'#4f3c30',roof:'#685750',trim:'#ad967d',door:'#695048',hips:.11,roofH:2.39,sets:[4.99,7.55],bay:3,loggia:[-3.56,-1.19,1.19,3.56]},
 {id:39,face:'west',wall:'#a6a593',base:'#77796d',oak:'#414339',roof:'#4b5652',trim:'#afa791',door:'#606557',hips:.24,roofH:3.32,sets:[5.47,8.32,10.64],bay:4,loggia:[-2.58,0,2.58]},
];
function arc(u,sill,spring,r,n=24){
 return [[u-r,sill],[u-r,spring],...Array.from({length:n},(_,i)=>{
  const a=Math.PI*(1-(i+1)/n);return [u+r*Math.cos(a),spring+r*Math.sin(a)];
 }),[u+r,sill]];
}
function surround(d,u,start,spring,r,t,c,seed){
 const key=.23;
 for(let i=0;i<13;i++){
  const l=i*Math.PI/13+.011,b=(i+1)*Math.PI/13-.011,k=r+key+(i===6?.042:0);
  d.add('limestone',prism([[u+r*Math.cos(l),spring+r*Math.sin(l)],[u+k*Math.cos(l),spring+k*Math.sin(l)],[u+k*Math.cos(b),spring+k*Math.sin(b)],[u+r*Math.cos(b),spring+r*Math.sin(b)]],-.14,.081),c.clone().multiplyScalar(.77+.21*R(seed+i*19)),t);
 }
 const l=Math.ceil((spring-start)/.288),h=(spring-start)/l;
 for(const j of [-1,1])for(let i=0;i<l;i++)d.box('limestone',key+.035*(i%2),h-.014,.245,u+j*(r+key*.47),start+(i+.5)*h,-.038,c.clone().multiplyScalar(.81+.19*R(seed+i*733+j)),t);
}
function gateFace(d,s,w,h,t,civic=false,upperHall=false,upperDrafter=null){
 const stone=C(s.base),tint=C(s.wall),oak=C(s.oak),window=C('#172424'),inner=C('#635c4b');
 const large=s.id===39,small=s.id===33;
 const openings=s.loggia.map(u=>({u,r:small?1.22:large?.95:s.id===35?.92:1.26,y:small?.49:.30,h:large?2.74:small?2.14:2.44}));
 const upper=civic||upperHall?[]:s.sets.flatMap((y,j)=>(j%2&&large?[-1.25,1.25]:[-w*.305,0,w*.305]).map(u=>({u,r:j===2?.34:.46,y:y-.62,h:y+.33,upper:true})));
 const head=upperHall?4.13:civic?(s.id===32?4.04:3.94):h;
 const border=[[-w/2,0],[w/2,0],[w/2,head],[-w/2,head]].map(p=>new T.Vector2(...p)),shape=new T.Shape(border);
 for (const p of [...openings,...upper])shape.holes.push(new T.Path(arc(p.u,p.y,p.h,p.r).map(q=>new T.Vector2(...q))));
 d.add('plaster',new T.ExtrudeGeometry(shape,{depth:.38,bevelEnabled:false,steps:1}).translate(0,0,-.39),tint,t,.014);
 for (const p of [...openings,...upper]){
  const {u,y,r,h:head}=p;
  surround(d,u,y,head,r,t,stone.clone().lerp(tint,p.upper?.67:.41),u*851+y+s.id);
  if(!p.upper){
   // The measured parcel frontage is not a native door. Real inset rooms
   // are closed at the back; the glass-free upper half reads in motion.
   const back=-1.13;
   d.add('oak',prism(arc(u,y,head,r),back-.071,back),oak.clone().lerp(tint,.22),t);
   for(const a of [-1,1])d.box('limestone',.19,head-y,.79,u+a*(r+.03),(head+y)/2,-.72,stone.clone().multiplyScalar(.70),t);
   d.box('limestone',2*r+.24,.13,1.35,u,y-.05,-.48,stone.clone().lerp(tint,.28),t);
   const top=small?1.10:1.19;
   d.box('oak',2*r-.04,.102,.39,u,top,-.53,oak.clone().lerp(tint,.27),t);
   for(let j=0;j<7;j++){
    const ux=u+r*(j/3-1)*.86;
    d.box('oak',.073,top-y,.094,ux,(y+top)/2,-.43,oak,t);
   }
   // Distinct civic uses: the four-bay produce hall differs from the
   // watch office, the small fountain shop and the cloth district.
   if(s.id===35){
    for(let j=0;j<3;j++){
     const k=u+r*(j*.47-.47),ny=top+.16+(j%2)*.038;
     d.add('oak',new T.LatheGeometry([[.07,-.11],[.22,-.075],[.25,0],[.23,.105],[.257,.114],[.259,.133],[.225,.134]].map(x=>new T.Vector2(...x)),13).translate(k,ny,-.58),C('#9a7850'),t);
     for(let m=0;m<6;m++) {
      const a=m*2.4,v=.138*(.6+.4*R(j*178+m*13+s.id+u));
      d.add('bed',new T.SphereGeometry(.058+R(j*88+m*37+u)*.03,7,5).translate(k+Math.cos(a)*v,ny+.145+(m%3)*.017,-.58+Math.sin(a)*v),C(['#af8046','#81633a','#a8944d'][j]),t);
     }
    }
   }else if(s.id===32||s.id===39){
    const cap=s.id===32?C('#8e7a55'):C('#b0a07a');
    for(let j=0;j<4;j++)d.box('oak',r*.89,.07,.13,u-.11,top+.29+j*.42,-.83,oak.clone().lerp(cap,.27),t);
    for(let j=0;j<3;j++){
     const v=R(s.id+j*97+u),p=new T.LatheGeometry([[.06,0],[.104,.03],[.126,.22],[.095,.32],[.066,.36],[.059,.43],[.078,.45],[.064,.47]].map(x=>new T.Vector2(...x)),12);
     p.scale(.8+v*.33,.65+v*.5,.8+v*.3).translate(u+(j-1)*.24,top+.336+v*.42,-.815);
     d.add('tile',p,C(['#87745a','#685751','#898c78'][j]),t);
    }
   }
   // A concave plaster cove above each counter provides lit arch returns.
   for(let j=0;j<18;j++){
    const a=j*Math.PI/18,b=(j+1)*Math.PI/18;
    const x=u+Math.cos(a)*r,x1=u+Math.cos(b)*r,ay=head+Math.sin(a)*r,by=head+Math.sin(b)*r;
    d.add('limestone',surf([x,ay,-.37,x1,by,-.37,x,ay,-1.10,x1,by,-1.10],[0,2,1,1,2,3]),inner,t,.08);
   }
  }else{
   d.add('glass',prism(arc(u,y,head,r),-.434,-.348),window,t);
   d.box('oak',.047,head-y+r,.077,u,(head+y+r)*.5,-.22,oak,t);
   d.box('oak',r*1.95,.045,.064,u,head-.06,-.22,oak,t);
   d.box('limestone',r*2+.42,.123,.36,u,y-.044,.02,stone.clone().lerp(tint,.56),t);
  }
 }
 // Park sightlines need clear cut levels, not a facade full of trim.
 const rail=openings.reduce((m,p)=>Math.max(m,p.h+p.r),0)+.29;
 for(const y of [rail,s.id===39&&!upperHall?9.62:null,upperHall?null:h-.14].filter(Boolean)){
  d.box('limestone',w+.008,.145,.37,0,y,.042,stone.clone().lerp(tint,.22),t);
  d.box('limestone',w+.008,.081,.21,0,y-.085,.012,stone,t);
 }
 for (const side of [-1,1])for(let j=0;j<Math.ceil((upperHall?head:h)/.42);j++){
  if(j*.42+.42>(upperHall?head:h))continue;
  const b=.21+(j%2?.19:0),u=side*(w/2-b/2-.004),y=j*.42;
  d.add('limestone',prism([[u-b/2,y+.014],[u+b/2-.018,y+.006],[u+b/2,y+.365],[u-b/2+.012,y+.397]],-.056,.063),stone.clone().lerp(tint,.49).multiplyScalar(.77+.22*R(s.id+j*43+side)),t);
 }
 if(upperHall)return buildParkHallUpper({d:upperDrafter?.()??d,t,w,h});
 if(civic)return civicTradeElevation({d,t,s,w,h,prism,arc,surround});
}
function parkSetts(d,floorY,threshold=false){
 const x0=threshold?-97.27:-98.22,x1=threshold?-92.73:-91.77,z0=threshold?59.15:26.15,z1=threshold?78.25:59.10;
 const width=x1-x0,rows=threshold?15:35,road=C('#7d7665'),stone=C('#b2a590'),damp=C('#545751');
 let count=0;
 // Larger shoulder slabs and a narrower worn cartway; all follow the
 // exact original pavement and sit at most 3.4cm above the source.
 for(let row=0;row<rows;row++){
  const edge=row<3||row>rows-4;
  const widthRow=width/rows;
  let z=z0+(row%3)*.149,i=0;
  while(z<z1-.14){
   const seed=row*919.17+i*37.97,v=R(seed),len=(.76+.45*v)*(threshold?(edge?.73:.57):edge?.66:.365);
   const start=z,end=Math.min(z1,z+len),mid=(start+end)*.5;
   const x=x0+(row+.5)*widthRow+.021*Math.sin(mid*.71+row*.71),r=widthRow*.46;
   const crop=.016+.023*R(seed+21),y=floorY(x,mid);
   if(y!==null&&y>-.07&&y<.25&&end-start>crop*3){
    const q=[[x-r+crop,start],[x+r-crop,start],[x+r,start+crop],[x+r,end-crop],[x+r-crop,end],[x-r+crop,end],[x-r,end-crop],[x-r,start+crop]];
    const vtx=[],ix=[];
    for(let a=0;a<2;a++)for(const [px,pz] of q){
     vtx.push(a?(px*.89+x*.11):px,a?y+.018+.015*R(seed+271):y+.004,a?pz*.92+mid*.08:pz);
    }
    for(let j=1;j<7;j++)ix.push(8,8+j+1,8+j);
    for(let j=0;j<8;j++){const k=(j+1)%8;ix.push(j,j+8,k,k,j+8,k+8);}
    const t=road.clone().lerp(stone,edge?.62:.13+.19*R(seed+350)).multiplyScalar(.81+.32*R(seed+4));
    const wheel=Math.exp(-Math.pow((Math.abs(x+95)-.81)/.33,2));
    t.lerp(damp,.24*wheel).multiplyScalar(.938+.10*Math.sin(mid*.47+row*.18));
    d.add('road',surf(vtx,ix),t,null,.032);count++;
   }
   z=end+.011;i++;
  }
 }
 return {bounds:[x0,z0,x1,z1],count,maxRaise:.033};
}
export function rebuildParkGate({scene,base,lots,floorY,fittedRoofs=false,tradeBase=false,parkLaneHouses=false,civicTrading=false,exchangeGallery=false,exchangeGalleryBacking=false,tradeEaveBearings=false,southCourtWorkshops=false,dyeCourtStair=false,exchangeWorkfloor=false,stableParkWorkfloors=false,wardCrossRoofs=false,wardCivicMasses=false,parkHallVaults=false,exchangeEastWorkwall=false,merchantWorkrooms=false,rangeParkWorkends=false,parkTradeRooms=false,parkPotteryFronts=false,exchangeRecords=false,stableDyerWorkwalls=false}){
 const occupied=new Set(parkHouses.map(x=>x.id)),hidden=[],counts=new Map(),d=drafter(),receipts=[],tradeFaces=[],parkLaneWalls=[],civicTradeFaces=[],exchangeFaces=[],stairFaces=[],workfloorReceipts=[],hallVaultReceipts=[],potteryFronts=[];
 base.traverse(o=>{if(o.isMesh&&occupied.has(tag(o,base))){const i=tag(o,base);counts.set(i,(counts.get(i)??0)+1);hidden.push(o);}});
 if(counts.size!==4)throw new Error('Expected four original Park Gate lots');
 for(const s of parkHouses){
  const l=lots[s.id-1],w=l.x1-l.x0-.80,k=l.z1-l.z0-.80,cx=(l.x0+l.x1)/2,cz=(l.z0+l.z1)/2;
  for(const [face,yaw,x,z,width] of [
    ['north',Math.PI,cx,l.z0+.4,w],['south',0,cx,l.z1-.4,w],['east',Math.PI/2,l.x1-.4,cz,k],['west',-Math.PI/2,l.x0+.4,cz,k]
  ]){
   const t=new T.Matrix4().makeRotationY(yaw).setPosition(x,0,z);
   if(parkLaneHouses&&s.id===32&&face==='north'){
    const prev=q=>parkLaneWall({d:q,t,l,s,side:face,w:width,prism,surf});
    if(parkPotteryFronts){
     parkLaneWalls.push(d.preserveShading(prev,()=>buildPotteryFront({d,t,w:width,h:l.h,face,prism})));
    }else parkLaneWalls.push(prev(d));
   }
   else if(exchangeGallery&&s.id===33&&face==='north')exchangeFaces.push(southExchangeGallery({d,t,s,w:width,h:l.h,prism,arc,surround,frontWall,shadedInterior:exchangeGalleryBacking}));
   else if(stableParkWorkfloors&&s.id===39&&face==='north')workfloorReceipts.push(buildStableParkWorkfloor({d,t,w:width,h:l.h,s,frontWall,prism,rangeParkWorkends}));
   else if(dyeCourtStair&&merchantWorkrooms&&s.id===35&&face==='south'){
    const prev=count=>buildDyeCourtStair({d:count,t,w:width,h:l.h,s,frontWall,prism,surf});
    stairFaces.push(d.preserveShading(prev,()=>{
     frontWall(d,width,3.28,t,{...s,sets:[]},{doors:true});
     return buildDyeCourtLoomHall({d,t,w:width,h:l.h,face,prism,split:3.28,southReturn:stableDyerWorkwalls});
    }));
   }
   else if(dyeCourtStair&&s.id===35&&face==='south')stairFaces.push(buildDyeCourtStair({d,t,w:width,h:l.h,s,frontWall,prism,surf}));
   else if(parkTradeRooms&&s.id===33&&face==='west')exchangeFaces.push(d.preserveShading(count=>gateFace(count,s,width,l.h,t),()=>buildExchangeWeighRoom({d,t,w:width,h:l.h,s,prism,surf,exchangeRecords})));
   else if(face===s.face){
    const hall=wardCivicMasses&&s.id===39;
    if(hall&&parkHallVaults){
     const lower=d.preserveShading(()=>{},()=>buildParkHallVaults({d,t,w:width,prism,surf}));
     hallVaultReceipts.push(lower);
    }
    const proof=parkPotteryFronts&&civicTrading&&s.id===32?d.preserveShading(q=>gateFace(q,s,width,l.h,t,true),()=>{
     potteryFronts.push(buildPotteryFront({d,t,w:width,h:l.h,face,prism}));
     return civicTradeElevation({d,t,s,w:width,h:l.h,prism,arc,surround});
    }):hall&&parkHallVaults?d.preserveShading(count=>gateFace(count,s,width,l.h,t),()=>{ const reserve=()=>d.reserveShadingSeeds(1); return gateFace({box:reserve,add:(_m,g)=>{reserve();g.dispose();}},s,width,l.h,t,false,true,()=>d); }):hall?d.preserveShading(count=>gateFace(count,s,width,l.h,t),()=>gateFace(d,s,width,l.h,t,false,true)):gateFace(d,s,width,l.h,t,civicTrading&&[32,35].includes(s.id));
    if(hall)workfloorReceipts.push(proof);else if(proof)civicTradeFaces.push(proof);
   }
   else if(tradeBase&&exchangeEastWorkwall&&s.id===33&&face==='east'){
    tradeFaces.push(d.preserveShading(count=>tradeWall(count,width,l.h,t,s,face,prism),
     ()=>tradeWall(d,width,l.h,t,s,face,prism,buildExchangeEastWorkwall)));
   }
   else if(tradeBase&&southCourtWorkshops&&stableDyerWorkwalls&&s.id===35&&face==='east'){
    tradeFaces.push(d.preserveShading(count=>tradeWall(count,width,l.h,t,s,face,prism,warpDyeHouse),
     ()=>tradeWall(d,width,l.h,t,s,face,prism,dyeEastRackRooms)));
   }
   else if(tradeBase&&((s.id===33&&['east','south'].includes(face))||(s.id===35&&['north','east'].includes(face))))tradeFaces.push(tradeWall(d,width,l.h,t,s,face,prism,southCourtWorkshops&&s.id===35?warpDyeHouse:exchangeWorkfloor&&s.id===33&&face==='south'?buildExchangeSouthWorkfloor:null));
   else frontWall(d,width,l.h,t,s,{doors:face==='north'||face==='south',short:face==='east'||face==='west',back:face==='north'});
  }
  const chimney=roof(d,{...s,wardCrossRoof:wardCrossRoofs&&s.id===35,fitHipEdges:fittedRoofs&&s.hips>0,tradeEaveBearing:tradeEaveBearings&&s.id===33,exchangeWorkfloor:exchangeWorkfloor&&s.id===33,exchangeEastWorkwall:tradeBase&&exchangeEastWorkwall&&s.id===33},l.h,w,k,new T.Matrix4().makeTranslation(cx,0,cz));
  receipts.push({id:s.id,chimney,face:s.face,loggiaBays:s.loggia.length,doorAxes:[[cx,l.z0+.4],[cx,l.z1-.4]],originalMeshes:counts.get(s.id)});
 }
 const road=[];
 for(let z=27;z<=57;z+=.5)for(const x of [-96.6,-95,-93.4]){
  const y=floorY(x,z);if(y===null||y<-.07||y>.25)throw new Error('Missing original Park Gate pavement '+[x,z,y]);
  road.push([x,y,z]);
 }
 const paving=parkSetts(d,floorY);
 const g=new T.Group();g.name='Park Gate: four civic loggias';const triangles=d.attach(g);
 hidden.forEach(o=>o.visible=false);scene.add(g);
 return {...(potteryFronts.length?{potteryFronts}:{}),...(hallVaultReceipts.length?{hallVaultReceipts}:{}),...(workfloorReceipts.length?{workfloorReceipts}:{}),...(stairFaces.length?{stairFaces}:{}),...(exchangeFaces.length?{exchangeFaces}:{}),...(civicTradeFaces.length?{civicTradeFaces}:{}),...(parkLaneWalls.length?{parkLaneWalls}:{}),...(tradeFaces.length?{tradeFaces}:{}),lots:receipts,road,paving,triangles,nativeGeometryChanged:false,collidersChanged:false};
}

// Park threshold: the long brown lintel stays, but becomes the fitted
// underside of an actual roofed crossing. No authored part may enter the
// protected original opening, and the original Town wall stays visible.
export function crownParkThreshold({scene,base,floorY}){
 const x=-95,z=60, mouthHalf=6.1, headerTop=6.99,d=drafter(),bounds=[];
 const curtain=base.getObjectByName('TOWNeast_south_walls_and_three_gates')||
   (()=>{let found=null;base.traverse(o=>{if(o.isMesh&&/east.*south.*walls.*three.*gates/i.test(o.name))found=o;});return found;})();
 if(!curtain)throw new Error('Park Gate source curtain not found');
 const yRay=new T.Raycaster();
 for(const u of [-5.6,-4,-2,0,2,4,5.6]){
  yRay.set(V(x+u,8.1,z),V(0,-1,0));yRay.far=1.55;
  const p=yRay.intersectObject(curtain,false)[0];
  if(!p||Math.abs(p.point.y-headerTop)>.15)throw new Error('Park Gate has no matching overhead header');
  bounds.push([u,p.point.y]);
 }
 function add(kind,geo,col,safe){
  geo.computeBoundingBox();const box=geo.boundingBox;
  if(safe?box.min.y<headerTop-.004:
    box.min.x<x+mouthHalf-.001&&box.max.x>x-mouthHalf+.001)throw new Error('Park Gate work overlaps the original mouth');
  d.add(kind,geo,C(col),null,.035);
 }
 const box=(kind,w,h,k,u,y,a,c,safe)=>add(kind,new T.BoxGeometry(w,h,k).translate(x+u,y,z+a),c,safe);
 const stoneA=['#807c6e','#939080','#989081','#857e6e','#9b9383'];
 const cap='#a39882',edge='#5c6459',eaveY=7.31,ridgeY=8.51;
 // Complete capped wall above the source header, capped by a slate walk.
 for(let j=0;j<2;j++)for(let i=0;i<17;i++){
  const u=(i-8)*.696,dx=.020+(i%2)*.012,ex=(i===0||i===16)?.034:0;
  const ge=prism([[u-.337+dx,j*.19+headerTop+.014],[u+.341-dx,j*.19+headerTop+.009],[u+.342-ex,j*.19+headerTop+.181],[u-.34,j*.19+headerTop+.176]],-.96,.96).translate(x,0,z);
  add('limestone',ge,stoneA[(i*3+j*2)%stoneA.length],true);
 }
 for(const end of [-1,1])box('oak',12.52,.16,.143,0,eaveY+.02,1.27*end,'#44483d',true);
 for(const a of [-1,1]){
  for(let j=0;j<7;j++){
   const lo=j/7,hi=(j+1.10)/7,k0=a*(1.29*(1-lo)),k1=a*(1.29*(1-Math.min(1,hi)));
   const y0=eaveY+(ridgeY-eaveY)*lo,y1=eaveY+(ridgeY-eaveY)*Math.min(1,hi);
   for(let i=0;i<30;i++){
    const left=x-6.18+i*.413+.020*(j%2),right=left+.423;
    const ge=surf([left,y0,z+k0,right,y0,z+k0,left,y1,z+k1,right,y1,z+k1],a>0?[0,1,2,1,3,2]:[0,2,1,1,2,3]);
    add('tile',ge,new T.Color(edge).multiplyScalar(.82+.30*R(i*19+j*53)),true);
   }
  }
 }
 for(let i=0;i<26;i++)box('tile',.47,.117,.293,(i-12.5)*.474,ridgeY+.041,0,'#636f62',true);
 // A cross gable gives the route an address at player height; the entire
 // shape remains above the original gate header and keeps the sign below.
 const gable=[[-2.03,7.17],[-2.03,7.56],[0,9.59],[2.03,7.56],[2.03,7.17]];
 const vent=new T.Path(arc(0,8.02,8.55,.47).map(q=>new T.Vector2(...q)));
 const panel=new T.Shape(gable.map(q=>new T.Vector2(...q)));panel.holes.push(vent);
 for(const end of [-1,1]){
  const zz=z+(end>0?1.18:-1.42);
  add('plaster',new T.ExtrudeGeometry(panel,{depth:.24,bevelEnabled:false,steps:1}).translate(x,0,zz),'#a99b82',true);
  const t=new T.Matrix4().makeRotationY(end>0?0:Math.PI).setPosition(x,0,z+end*1.43);
  surround(d,0,8.02,8.55,.47,t,C('#8d816b'),95+end);
  add('oak',prism(arc(0,8.02,8.55,.47),-.035,.035).translate(x,0,z+end*1.18),'#474a3f',true);
  for(let j=0;j<5;j++)box('iron',.045,.60,.058,(j-2)*.14,8.33,end*1.43,'#696457',true);
 }
 for(const side of [-1,1]){
  const a=x+side*2.09,b=x+side*.04,u0=z-1.58,u1=z+1.58;
  add('tile',surf([a,7.56,u0,b,9.64,u0,a,7.56,u1,b,9.64,u1],side>0?[0,2,1,1,2,3]:[0,1,2,1,3,2]),'#595e52',true);
  for(const end of [-1,1]){
   const g=new T.BoxGeometry(2.99,.183,.142).rotateZ(-side*Math.PI/4).translate(x+side*1.055,8.62,z+end*1.49);
   add('oak',g,'#505045',true);
  }
 }
 // Gate heraldry and rain sheds live wholly outside x ± 6.1 m.
 for(const sign of [-1,1]){
  const u=sign*6.88;
  for(const end of [-1,1]){
   for(let j=0;j<11;j++){
    const h=.5,w=(j<2?1.32:1.18)-(j%2?.09:0),q=j*.51+.27;
    box('limestone',w,h,.213,u,q,end*1.015,stoneA[(j*2+2*sign+2)%stoneA.length],false);
   }
   box('limestone',1.33,.144,.43,u,5.91,end*1.016,cap,false);
  }
  box('limestone',1.42,.27,2.51,u,6.19,0,cap,false);
  box('limestone',1.26,1.02,2.05,u,6.82,0,stoneA[sign===1?2:4],false);
  box('limestone',1.39,.128,2.28,u,7.45,0,cap,false);
  for(const end of [-1,1]){
   const tx=x+u,az=z+end*1.12;
   // Broad hanging shield, not laser-cut text or a floating banner.
   add('oak',prism([[-.41,3.86],[-.41,5.39],[.41,5.39],[.41,3.86],[.31,3.69],[0,3.51],[-.31,3.69]],-.052,.052).translate(tx,0,az),'#565846',false);
   const c=V(tx,4.49,az+end*.060);
   add('iron',new T.TorusGeometry(.242,.019,6,22).translate(...c.toArray()),'#a08a58',false);
   box('iron',.053,.32,.044,u,4.49,end*1.20,'#ad965d',false);
   box('iron',.28,.054,.044,u,4.49,end*1.20,'#ad965d',false);
  }
 }
 const points=[];
 for(let k=0;k<=24;k++)for(const u of [-2.2,0,2.2]){
  const a=54+.55*k,y=floorY(x+u,a);
  if(y===null||y<-.07||y>.27)throw new Error('Protected Park Gate floor probe missing');
  points.push([x+u,y,a]);
 }
 const thresholdPaving=parkSetts(d,floorY,true);
 const g=new T.Group();g.name='Park Gate covered crossing above original clearance';const triangles=d.attach(g);
 scene.add(g);return {originalHeader:bounds,protectedHalfMouth:mouthHalf,toppedAbove:headerTop,groundProbes:points,thresholdPaving,triangles,nativeGeometryChanged:false,collidersChanged:false};
}

// Shared procedural geometry / batched materials for neighboring blocks.
export {drafter,frontWall,prism,roof,surf,tag};
