import {buildCraftEntrance} from './south-cross-craft-fronts.mjs';
import {fitSawyerDryingReturn} from "./south-cross-working-returns.mjs";
import {kilnLoadingScreen} from "./kiln-south-loading-screen.mjs";
import {sculptKilnEastButtresses} from './kiln-east-buttresses.mjs';
import {kilnNorthWorkbase} from './kiln-north-workbase.mjs';
import {setKilnClerestory} from './south-court-trade-faces.mjs';
import {sawyerNorthWing} from './south-trade-masses.mjs';
import * as T from 'three';
import {drafter,frontWall,roof,prism,tag} from './rebuilt-block.mjs';

const C=x=>new T.Color(x);
const R=k=>{const u=Math.sin(k*43.173+7.67)*45758.54;return u-Math.floor(u);};
const choices=[
 {id:36,wall:'#979781',base:'#757462',oak:'#4b4940',roof:'#6a7265',trim:'#a7a489',door:'#625b48',hips:0,roofH:2.60,sets:[4.65,7.75],bay:3,seatChimney:true,fitHipRidge:true,form:'steep slate gable'},
 {id:37,wall:'#a9967e',base:'#897762',oak:'#5e4c3d',roof:'#825f4b',trim:'#af9a7d',door:'#6c533d',hips:.26,roofH:2.12,sets:[4.41,7.56],bay:4,seatChimney:true,fitHipRidge:true,form:'lower hipped clay roof'},
];
const defs=new Map(choices.map(a=>[a.id,a]));
const face=(l)=>[
 ['north',Math.PI,(l.x0+l.x1)*.5,l.z0+.43,l.x1-l.x0-.86],
 ['south',0,(l.x0+l.x1)*.5,l.z1-.43,l.x1-l.x0-.86],
 ['east',Math.PI*.5,l.x1-.43,(l.z0+l.z1)*.5,l.z1-l.z0-.86],
 ['west',-Math.PI*.5,l.x0+.43,(l.z0+l.z1)*.5,l.z1-l.z0-.86],
];
function finishCorner(d,s,edge,w,t){
 const lime=C(s.trim),dark=C(s.oak),stone=C(s.base);
 const box=(type,x,y,z,a,b,c,tint)=>d.box(type,a,b,c,x,y,z,tint,t);
 if(s.id===36){
  // Visible upstairs timber remains shallower than the original roof/eave
  // envelope and leaves all actual window cutouts open.
  box('oak',0,3.23,.081,w-.22,.179,.152,dark);
  box('oak',0,6.16,.081,w-.22,.131,.144,dark);
  for(const side of [-1,1]){
   const u=side*(w*.5-.124);
   box('oak',u,3.65,.09,.123,5.08,.146,dark);
   if(edge==='north'||edge==='south'){
    const g=[u,3.15,.145],h=[u-.91*side,4.26,.145];
    d.bar('oak',g,h,.116,.074,dark,t);
   }
  }
 }else{
  for(const side of [-1,1])for(let j=0;j<16;j++){
   const x=side*(w*.5-.12),y=.77+j*.439;
   const a=.22+.07*R(j*37+side);
   const outline=[[x-a*.5,y],[x+a*.48,y+.008],[x+a*.52,y+.086],[x+a*.45,y+.386],[x-a*.49,y+.399],[x-a*.57,y+.311]];
   d.add('limestone',prism(outline,-.061,.075+.03*R(j*21+side)),stone.clone().lerp(lime,.20+.29*R(j*14+side)),t,.04);
  }
  for(const y of [3.32,6.08])box('limestone',0,y,.067,w-.29,.124,.13,lime.clone().multiplyScalar(.87));
 }
 if(edge==='north'||edge==='east'){
  const x=w*.5-.53,metal=C(s.id===36?'#605e4f':'#78654a');
  d.bar('iron',[x,.74,.136],[x,3.27,.136],.064,.069,metal,t);
  d.bar('iron',[x,3.3,.136],[x,6.42,.137],.064,.069,metal,t);
  for(let i=0;i<3;i++)box('iron',x,1.10+i*1.58,.143,.141,.051,.111,metal);
 }
}
export function rebuildSouthCrossReturns({scene,base,lots,floorY,sawyerNorth=false,tradeEaveBearings=false,southCourtWorkshops=false,sealTrade=false,kilnEastButtresses=false,kilnSouthLoading=false,southCrossWorkingReturns=false,kilnNorthBase=false,craftFronts=false}){
 const hidden=new Map();
 base.traverse(o=>{
  if(!o.isMesh)return;
  const n=tag(o,base);
  if(defs.has(n)){if(!hidden.has(n))hidden.set(n,[]);hidden.get(n).push(o);}
 });
 if(hidden.size!==choices.length)throw Error('Two exact South Cross donor lots required');
 const out=[],paths=[],root=new T.Group();root.name='Two South Cross homestead shells';
 for(const s of choices){
  const l=lots[s.id-1];
  if(!l||l.kind!=='house')throw Error('Unexpected South Cross placement');
  const d=drafter(),ret=[];
  let entrance=null;
  const northWall=craftFronts?(m,u,h,t0,plan,opt)=>frontWall(m,u,h,t0,plan,{...opt,craftEntrance:typeof m.preserveShading==="function"?q=>{entrance=buildCraftEntrance({...q,lot:s.id});return entrance;}:null}):frontWall;
  for(const [edge,yaw,x,z,w] of face(l)){
   const t=new T.Matrix4().makeRotationY(yaw).setPosition(x,0,z);
   if(sawyerNorth&&s.id===36&&edge==='north'){
    const wing=sawyerNorthWing({d,t,w,h:l.h,s,prism,frontWall:northWall});
    ret.push({edge,originalFront:[x,z],width:w,originalCenterDoor:true,wing,...(entrance?{entrance}:{})});
    continue;
   }
   if(southCourtWorkshops&&s.id===37&&edge==='north'){
    const production=setKilnClerestory({d,t,w,h:l.h,s,frontWall:northWall,prism,sealTrade,lowerWorkbase:kilnNorthBase?kilnNorthWorkbase({d,t,w,s,prism}):null});
    ret.push({edge,originalFront:[x,z],width:w,originalCenterDoor:true,production,...(entrance?{entrance}:{})});
    continue;
   }
   if(kilnEastButtresses&&s.id===37&&edge==='east'){
    ret.push({edge,originalFront:[x,z],width:w,originalCenterDoor:false,buttresses:sculptKilnEastButtresses({d,t,w,h:l.h,prism})});
    continue;
   }
   if(southCrossWorkingReturns&&s.id===36&&edge==="south"){
    const drying=fitSawyerDryingReturn({d,t,w,h:l.h,s,frontWall});
    finishCorner(d,s,edge,w,t);
    ret.push({edge,originalFront:[x,z],width:w,originalCenterDoor:true,drying});
    continue;
   }
   if(kilnSouthLoading&&s.id===37&&edge==='south'){
    ret.push({edge,originalFront:[x,z],width:w,originalCenterDoor:true,loading:kilnLoadingScreen({d,t,w,h:l.h,s,prism,frontWall,working:southCrossWorkingReturns})});
    continue;
   }
   frontWall(d,w,l.h,t,s,{doors:edge==='north'||edge==='south',back:edge==='south',short:edge==='east'||edge==='west'});
   finishCorner(d,s,edge,w,t);
   ret.push({edge,originalFront:[x,z],width:w,originalCenterDoor:edge==='north'||edge==='south'});
  }
  const cx=(l.x0+l.x1)*.5,cz=(l.z0+l.z1)*.5;
  const {bearing}=roof(d,{...s,tradeEaveBearing:tradeEaveBearings&&s.id===36},l.h,l.x1-l.x0-.86,l.z1-l.z0-.86,new T.Matrix4().makeTranslation(cx,0,cz));
  const g=new T.Group();g.name='South Cross lot '+s.id+' '+s.form;
  const triangles=d.attach(g),b=new T.Box3().setFromObject(g,true);
  if(b.min.x<l.x0-.01||b.max.x>l.x1+.01||b.min.z<l.z0-.01||b.max.z>l.z1+.01)
   throw Error('South Cross roof/profile exceeds original lot: '+s.id+' '+JSON.stringify([b.min.toArray(),b.max.toArray()]));
  hidden.get(s.id).forEach(m=>{m.visible=false;});
  root.add(g);
  for(const side of [-.29,0,.29]){
   const x=cx+(l.x1-l.x0)*side,z=l.z0-1.00,y=floorY(x,z);
   if(y===null)throw Error('Missing original front street support for '+s.id);
   paths.push([x,z,y]);
  }
  out.push({...(bearing?{bearing}:{}),lot:s.id,form:s.form,edges:ret,triangleBins:triangles,donorPrimitiveCount:hidden.get(s.id).length,
   originalBounds:[l.x0,l.x1,l.z0,l.z1],newMeshBounds:[b.min.toArray(),b.max.toArray()]});
 }
 scene.add(root);
 return {lots:out,originalFootway:paths,visualOnly:true,collisionChanged:false};
}
