import {northwestUpperPlan,crownNorthwestRoom} from './northwest-projecting-rooms.mjs';
import {weaveNorthWorkwall} from './lane-workwalls.mjs';
import {fitNorthReceivingHood} from './north-receiving-hood.mjs';
import {workyardSplit,buildWorkyardBase} from './northwest-workyard.mjs';
import {rebuildFlintStair} from './northwest-flint-stair.mjs';
import * as T from 'three';
import {drafter,prism,surf,roof,tag} from './rebuilt-block.mjs';
const C=v=>new T.Color(v);
const rand=k=>{const x=Math.sin(k*91.173+.744)*47538.55;return x-Math.floor(x);};
const vec=(x,y)=>new T.Vector2(x,y);
const specs=[
 {id:10,name:'lime render and oak sash',front:'south',wall:'#b1a284',stone:'#8c8574',oak:'#584c40',roof:'#706353',base:'#908575',trim:'#a49a83',form:'stepped',floors:[3.88,6.20],roofH:1.20,hips:.25},
 {id:11,name:'pale flint stair house',front:'south',wall:'#a79d88',stone:'#8d8b7c',oak:'#4d483a',roof:'#56635d',base:'#8f8773',trim:'#b2a78e',form:'slate-hipped',floors:[4.01,6.50,9.00],roofH:2.31,hips:.23},
 {id:13,name:'long ochre weavers row',front:'south',wall:'#ad9578',stone:'#948670',oak:'#68533d',roof:'#735d49',base:'#9c8c72',trim:'#a58d70',form:'shallow-lean',floors:[3.71],roofH:1.42,hips:.09}
];
const rect=(x,b,w,h)=>[[x-w/2,b],[x+w/2,b],[x+w/2,b+h],[x-w/2,b+h]];
function elevation(d,s,face,w,h,t,workyard=false,project=false){
 const front=face===s.front,flank=face==='east'||face==='west',tight=face==='north'||face==='south';
 const plaster=C(s.wall),stone=C(s.stone),oak=C(s.oak),trim=C(s.trim);
 const widths=front?[-w*.29,w*.29]:flank?[w*.19,-w*.225]:s.id===13?[-w*.26,0,w*.26]:[-w*.25,w*.25];
 const windowRows=s.floors.flatMap((y,k)=>widths.map((x,j)=>({x:x+((k%2===1&&s.id!==11)?.13:0),b:y+(j===1&&flank?.37:0),h:s.id===11?1.48:1.40,w:s.id===11?1.15:j===0?1.22:1.04})));
 const gateX=0;
 const service=s.id===13&&face==='north';
 const low=(front||service)?[{x:gateX,b:.045,w:s.id===13?1.82:1.48,h:2.44,door:true},...widths.map((x,i)=>({x,b:1.24+i*.18,w:1.13,h:1.22}))]:flank?[{x:face==='west'?w*.23:-w*.23,b:1.43,w:.94,h:1.16}]:[{x:w*.21,b:1.24,w:1.03,h:1.48}];
 if((front||service)&&s.id===13){
  // Keep the existing south street entrance as well as the north service side visible.
  low.splice(2,1,{x:-1.98,b:1.31,w:1.24,h:1.15});
 }
 const holes=[...low,...windowRows],splitY=workyard?workyardSplit(s.id):0;
 const upper=project?northwestUpperPlan(s.id,w,h):null;
 const projection=pose=>upper&&pose>=upper.low&&pose<upper.high?upper.depth:0;
 const shell=(a,b,front,c,material)=>{
  const outline=new T.Shape(rect(0,a,w,b-a).map(p=>vec(...p)));
  for(const q of holes.filter(x=>x.b>=a&&x.b+x.h<=b))outline.holes.push(new T.Path(rect(q.x,q.b,q.w,q.h).map(p=>vec(...p))));
  d.add(material,new T.ExtrudeGeometry(outline,{depth:.36,bevelEnabled:false}).translate(0,0,front-.361),c,t,.012);
 };
 const lowerSkin=workyard?buildWorkyardBase({d,t,w,h,id:s.id,cuts:holes.map(q=>rect(q.x,q.b,q.w,q.h)),prism}):null;
 let projectedRoom=null;
 if(upper){
  if(holes.some(q=>[upper.low,upper.high].some(y=>q.b<y&&q.b+q.h>y)))throw Error('Projected room intersects an aperture');
  shell(0,upper.low,0,plaster,'plaster');
  shell(upper.low,upper.high,upper.depth,upper.timber?plaster.clone().multiplyScalar(.93):stone.clone().lerp(plaster,.43),upper.timber?'plaster':'limestone');
  shell(upper.high,h,0,plaster,'plaster');
  projectedRoom=crownNorthwestRoom(d,t,upper);
 }else {
  const outline=new T.Shape(rect(0,splitY,w,h-splitY).map(p=>vec(...p)));
  for(const q of holes.filter(x=>x.b>=splitY))outline.holes.push(new T.Path(rect(q.x,q.b,q.w,q.h).map(p=>vec(...p))));
  d.add('plaster',new T.ExtrudeGeometry(outline,{depth:.36,bevelEnabled:false}).translate(0,0,-.361),plaster,t,.012);
 }
 const box=(m,w,h,k,x,y,z,c)=>d.box(m,w,h,k,x,y,upper?z+projection(y):z,c,t);
 let stones=0;
 for(let row=0;!workyard&&row<(s.id===11?11:6);row++){
  const rh=s.id===11?.280:.201,y=.026+row*rh;
  for(let x=-w/2+.006+(row%2)*.13,j=0;x<w/2-.084;j++){
   const end=Math.min(w/2-.005,x+.38+.42*rand(s.id*47+row*29+j*67));
   if(end-x>.092&&!holes.some(q=>x<q.x+q.w/2+.08&&end>q.x-q.w/2-.08&&y<q.b+q.h+.042&&y+rh>q.b-.010)){
    const chip=.017+.012*rand(s.id+row*13+j*97);
    const p=[[x+chip,y+.018],[end-chip,y+.012],[end,y+.072],[end-chip,y+rh-.021],[x+chip,y+rh-.017],[x,y+.097]];
    d.add('limestone',prism(p,-.022,.031+.038*rand(s.id*31+row+j*19)),stone.clone().multiplyScalar(.80+.29*rand(s.id*53+row*91+j)),t,.031);stones++;
   }
   x=end+.010;
  }
 }
 for(const [i,q] of holes.entries()){
  const {x,b,w,h,door}=q,top=b+h;
  box(door?'oak':'glass',w+.038,h+.012,.067,x,b+h*.5,door?-.41:-.331,door?oak.clone().multiplyScalar(.76):C('#313736'));
  for(const sign of [-1,1]){
   box('oak',.086,h+.047,.123,x+sign*(w*.5+.021),b+h*.5,-.021,oak);
   box('plaster',.078,h,.218,x+sign*(w*.5-.030),b+h*.5,-.183,plaster.clone().multiplyScalar(.68));
   if(!door&&s.id!==11&&b>3.2&&i%3!==1){
    const sh=w*.235;
    for(let n=0;n<4;n++)box('oak',sh*.24,h-.12,.055,x+sign*(w*.60+sh*.4)+(n-1.5)*sh*.244,b+h*.5,.026,oak.clone().lerp(trim,.19).multiplyScalar(.77+.23*rand(n*51+i*39+s.id)));
   }
  }
  box('oak',w+.218,.103,.195,x,top+.035,.021,oak);
  box('limestone',w+.172,.102,.244,x,b-.043,.039,trim);
  if(!door){
   box('iron',.047,h,.065,x,b+h*.5,-.177,oak);
   box('iron',w,.043,.068,x,b+h*.55,-.184,oak);
  }else{
   for(let j=0;j<13;j++)box('oak',w/13-.008,h-.014,.037,x+w*(j-6)/13,b+h*.5,-.369,oak.clone().multiplyScalar(.76+.28*rand(j*29+s.id)));
   for(let j=0;j<2;j++)box('iron',w-.1,.063,.062,x,b+.45+j*1.41,-.336,C('#6a6760'));
  }
 }
 const split=s.id===11?3.13:s.id===13?3.07:3.31;
 box('limestone',w+.018,.102,.157,0,split,.021,trim);
 box('limestone',w+.022,.188,.21,0,h-.127,.042,trim.clone().multiplyScalar(.92));
 if(s.id!==11){
  for(const x of [-w*.48,-w*.18,w*.18,w*.48].filter((v,i)=>front||i!==1)){
   if(upper){
    const beamTop=upper.high-.077,beamBottom=upper.low+.052;
    box('oak',.144,beamTop-beamBottom,.157,x,(beamTop+beamBottom)*.5,.011,oak);
   }else box('oak',.144,h-split-.21,.157,x,(h+split)*.5-.13,.011,oak);
   if(Math.abs(x)>w*.4){
    if(upper)d.bar('oak',[x,split+.27,.055+upper.depth],[x-Math.sign(x)*.84,split+1.25,.055+upper.depth],.102,.078,oak,t);
    else d.bar('oak',[x,split+.27,.055],[x-Math.sign(x)*.84,split+1.25,.055],.102,.078,oak,t);
   }
  }
  if(s.id===10)box('oak',w,.112,.165,0,5.89,.024,oak);
 }else{
  for(const y of [5.77,8.34])box('limestone',w+.053,.105,.151,0,y,.030,trim.clone().multiplyScalar(.87));
  // Irregular corner blocks, flush with the side lane.
  for(const sign of [-1,1])for(let y=3.27,j=0;y<h-.7;y+=.51,j++){
   const x=sign*(w/2-(j%2?.23:.155));
   box('limestone',j%2?.43:.276,.337,.115,x,y,.033,stone.clone().multiplyScalar(.81+.24*rand(j*17+sign)));
  }
 }
 return {face,holes:holes.length,stones,...(projectedRoom?{projectedRoom}:{}),...(lowerSkin?{lowerSkin}:{})};
}
function tops(d,s,l,w,k,cx,cz){
 const t=new T.Matrix4().makeTranslation(cx,0,cz),roofTone=C(s.roof),ash=C(s.trim);
 if(s.id===11){roof(d,{...s,seatChimney:true,fitHipRidge:true},l.h,w,k,t);return;}
 const h=l.h;
 if(s.id===10){
  d.box('tile',w+.13,.143,k+.11,0,h+.055,0,roofTone,t);
  for(const sign of [-1,1]){
   d.box('limestone',w+.22,.218,.23,0,h+.147,sign*(k*.5+.042),ash,t);
   d.box('limestone',.20,.272,k,.5*sign*w,h+.152,0,ash.clone().multiplyScalar(.95),t);
  }
 }else{
  const y0=h-.037,y1=h+s.roofH; const x0=-w*.5-.15,x1=w*.5+.15,z0=-k*.5-.13,z1=k*.5+.13;
  d.add('tile',surf([x0,y0,z0,x1,y0,z0,x0,y1,z1,x1,y1,z1],[0,2,1,1,2,3]),roofTone,t,.022);
  d.add('plaster',surf([x0,y0,z0,x0,y1,z1,x0,y0,z1],[0,1,2]),C(s.wall),t);
  d.add('plaster',surf([x1,y0,z0,x1,y1,z1,x1,y0,z1],[0,2,1]),C(s.wall),t);
  d.box('plaster',w+.1,s.roofH,k*.023,0,(y0+y1)/2,z1-.05,C(s.wall),t);
  for(let j=0;j<18;j++){
   const x=(j/18-.5)*(w+.12);d.bar('oak',[x,y0-.017,z0-.024],[x,y1-.013,z1],.048,.058,C(s.oak),t);
  }
  d.box('oak',w+.20,.136,.168,0,y0-.084,z0,C(s.oak),t);
  d.box('oak',w+.20,.136,.168,0,y1-.084,z1,C(s.oak),t);
 }
}
function settleLane(d,floorY){
 const bands=[[-126.38,-118.0,-48.16,-45.56],[-117.99,-108.75,-47.65,-45.58],[-127.5,-125.36,-45.72,-36.2],[-111.78,-108.81,-45.77,-44.87]];
 let laid=0,floor=0,maxHeight=.026;
 for(const [x0,x1,z0,z1] of bands){
  const isX=x1-x0>z1-z0,w=isX?x1-x0:z1-z0,k=isX?z1-z0:x1-x0,r=Math.max(3,Math.ceil(k/.27));
  for(let i=0;i<r;i++)for(let a=.024+(i%3)*.084,j=0;a<w-.085;j++){
   const l=.19+.20*rand(j*71+i*23+x0),b=Math.min(w,a+l),strap=k/r;
   const u=(a+b)/2,cy=strap*(i+.5)+.02*Math.sin(u*.82+i*2.7);
   const left=a+.005,right=b-.009,lo=cy-strap*.44,hi=cy+strap*.44,bevel=.029;
   const p=[[left+bevel,lo],[right-bevel,lo],[right,lo+bevel],[right,hi-bevel],[right-bevel,hi],[left+bevel,hi],[left,hi-bevel],[left,lo+bevel]]
      .map(([x,z])=>isX?[x0+x,z0+z]:[x0+z,z0+x]);
   if(!isX)p.reverse();
   const y=p.map(([x,z])=>floorY(x,z));floor+=8;
   if(p.every((_,i)=>y[i]!==null&&y[i]>-.055&&y[i]<.24)&&Math.max(...y)-Math.min(...y)<.024&&b-a>.11){
    const px=isX?x0+u:x0+cy,pz=isX?z0+cy:z0+u,vertices=[],ix=[];
    for(let t=0;t<2;t++)for(const [i,[x,z]] of p.entries())vertices.push(t?px+.90*(x-px):x,y[i]+(t?.017+.009*rand(j*19+i+x0):.004),t?pz+.94*(z-pz):z);
    for(let n=1;n<7;n++)ix.push(8,8+n+1,8+n);
    for(let n=0;n<8;n++){const o=(n+1)%8;ix.push(n,n+8,o,o,n+8,o+8);}
    const collecting=i===Math.floor(r/2)&&Math.sin(u*1.64+x0)>.15,hue=C(collecting?'#817564':'#948973').multiplyScalar(.76+.38*rand(i*53+j*17+x0));
    d.add('road',surf(vertices,ix),hue,null,.024);laid++;
   }
   a=b+.009;
  }
 }
 return {bands,laid,sourceRays:floor,maxHeight};
}
export function rebuildNorthwestLanes({scene,lots,base,floorY,flintStair=false,workyard=false,receivingHood=false,laneWorkwalls=false,projectingRooms=false}){
 const ids=new Set(specs.map(s=>s.id)),hidden=[],counts=new Map(),out=[];
 base.traverse(o=>{if(!o.isMesh)return;const i=tag(o,base);if(!ids.has(i))return;hidden.push(o);counts.set(i,(counts.get(i)??0)+1);});
 if(counts.size!==3)throw Error('Northwest source lot missing');
 const d=drafter();
 for(const s of specs){
  const l=lots[s.id-1],cx=(l.x0+l.x1)/2,cz=(l.z0+l.z1)/2,w=l.x1-l.x0-.74,k=l.z1-l.z0-.74,faces=[];
  for(const [face,rot,x,z,wide] of [['north',Math.PI,cx,l.z0+.37,w],['south',0,cx,l.z1-.37,w],['east',Math.PI/2,l.x1-.37,cz,k],['west',-Math.PI/2,l.x0+.37,cz,k]]){
   const t=new T.Matrix4().makeRotationY(rot).setPosition(x,0,z);
   if(flintStair&&s.id===11&&face==='south'){
    const build=(q,project)=>rebuildFlintStair({d:q,t,w:wide,h:l.h,prism,surf,floorY,project});
    faces.push(projectingRooms?d.preserveShading(q=>build(q,false),()=>build(d,true)):build(d,false));
   }else if(projectingRooms&&s.id===10&&face==='south')faces.push(
    d.preserveShading(q=>elevation(q,s,face,wide,l.h,t),()=>elevation(d,s,face,wide,l.h,t,false,true)));
   else if(workyard&&s.id===13&&face==='south')faces.push(d.preserveShading(q=>elevation(q,s,face,wide,l.h,t),()=>elevation(d,s,face,wide,l.h,t,true)));
   else {
    const result=laneWorkwalls&&s.id===13&&face==='north'?d.preserveShading(q=>elevation(q,s,face,wide,l.h,t),()=>weaveNorthWorkwall({d,t,w:wide,h:l.h})):elevation(d,s,face,wide,l.h,t);
    if(receivingHood&&s.id===13&&face==='north')result.receivingHood=d.preserveShading(()=>{},()=>fitNorthReceivingHood(d,t));
    faces.push(result);
   }
  }
  tops(d,s,l,w,k,cx,cz);
  out.push({id:s.id,character:s.name,roof:s.form,faces,replaced:counts.get(s.id)});
 }
 const walk=[];
 for(let x=-126.2;x<-109;x+=.25)for(const z of [-47.19,-46.92,-46.65]){
  const y=floorY(x,z);if(y===null||y<-.080||y>.2)throw Error('Lost northwest source ground '+[x,y,z]);
  walk.push(y);
 }
 const pavement=settleLane(d,floorY),root=new T.Group();root.name='Northwest lanes: house 10, 11 and 13, hand-cut setts';
 const triangles=d.attach(root);scene.add(root);hidden.forEach(o=>o.visible=false);
 return {out,pavement,triangles,protectedLaneSupports:walk.length,nativeNavigationTested:false};
}
