import {buildTwoOpenWorkwalls} from "./two-open-workwalls.mjs";
import {buildMarketRoofHall} from './market-roof-halls.mjs';
import {buildMarketWeaversCorner} from './market-weavers-corner.mjs';
import {carveNorthServiceGallery} from './north-service-gallery.mjs';
import {frameEastWeaversJetty} from './east-weavers-jetty.mjs';
import * as T from 'three';
import {drafter,frontWall,prism,roof,surf,tag} from './rebuilt-block.mjs';

const C=x=>new T.Color(x),V=(x,y)=>new T.Vector2(x,y);
const R=k=>{const u=Math.sin(k*76.983+.81)*38114.367;return u-Math.floor(u);};
const lotsData=[
 {id:23,form:'dark timber upper storey and slate gable',wall:'#b4a489',base:'#807966',oak:'#4a4836',
  trim:'#a3987e',door:'#655b43',roof:'#626960',roofH:2.40,hips:0,sets:[4.23,7.31],bay:3,seatChimney:true,fitHipRidge:true,focus:'west'},
 {id:25,form:'warm stone-and-lime house with clay hip roof',wall:'#c0ad91',base:'#9c8b72',oak:'#66503c',
  trim:'#baa381',door:'#685341',roof:'#8a624d',roofH:2.09,hips:.28,sets:[4.64,7.31],bay:4,seatChimney:true,fitHipRidge:true,focus:'south'}
];
const ids=new Set(lotsData.map(s=>s.id));
const O=(x,w,b,s,arc=.39)=>{
 const r=w*.5,p=[[x-r,b],[x+r,b],[x+r,s]];
 for(let j=1;j<=20;j++){const a=Math.PI*j/20;p.push([x+r*Math.cos(a),s+w*arc*Math.sin(a)]);}
 return p;
};
const rect=(x,w,b,h)=>[[x-w/2,b],[x+w/2,b],[x+w/2,b+h],[x-w/2,b+h]];
function keyFace(d,e,side,w,h,t,corner=false){
 const wood=e.id===23,main=side==='south',wantsDoor=main;
 const lime=C(e.wall),oak=C(e.oak),base=C(e.base),trim=C(e.trim),dim=C('#343834');
 const box=(m,x,y,z,a,b,c,tone)=>d.box(m,a,b,c,x,y,z,tone,t);
 const prismAt=(m,polygon,l,r,tone)=>d.add(m,prism(polygon,l,r),tone,t,.020);
 const slots=wood?
  [{x:-w*.233,y:1.25,w:2.10,h:1.46,closed:true},{x:w*.195,y:1.43,w:1.81,h:1.40,closed:true},
   ...[-.285,0,.278].map((u,i)=>({x:w*u,y:4.23+i*.067,w:1.43,h:1.49})),
   ...[-.288,.014,.29].map((u,i)=>({x:w*u,y:6.98+i*.049,w:1.26,h:1.37}))]:
  [{x:0,y:.072,w:1.66,h:2.08,door:wantsDoor},...[-.265,.265].map((u,i)=>({x:u*w,y:1.18+i*.102,w:1.94,h:1.53,closed:true})),
   ...[-.273,0,.274].map((u,i)=>({x:u*w,y:4.43+(i%2)*.11,w:1.50,h:1.41})),
   ...[-.284,-.015,.279].map((u,i)=>({x:u*w,y:7.07+i*.035,w:1.27,h:1.12}))];
 if(e.id===25&&!main)slots.splice(0,1);
 const shape=new T.Shape(rect(0,w,0,h).map(([x,y])=>V(x,y)));
 const polygon=q=>wood?rect(q.x,q.w,q.y,q.h):O(q.x,q.w,q.y,q.y+q.h,.34);
 for(const q of slots)shape.holes.push(new T.Path(polygon(q).map(([x,y])=>V(x,y))));
 const geom=new T.ExtrudeGeometry(shape,{depth:.46,bevelEnabled:false}).translate(0,0,-.469);
 d.add('plaster',geom,lime,t,.011);
 let fitted=0;
 for(let row=0;row<(corner?0:wood?4:9);row++){
  const y=.032+row*(wood?.209:.33),v=y+(wood?.209:.33);
  for(let x=-w/2+.013,j=0;x<w/2-.06;j++){
   const s=e.id*551+row*613+j*117,r=Math.min(w/2-.015,x+.41+.49*R(s)+(j===0&&row%2?.19:0));
   if(r-x<.080)break;
   if(!slots.some(q=>v>=q.y-.082&&y<q.y+q.h+.51&&x<q.x+q.w/2+.197&&r>q.x-q.w/2-.197)){
    const ch=.021+.031*R(s+12);
    prismAt('limestone',[[x+ch,y+.024],[r-ch,y+.009],[r,y+.075],[r-.015,v-.021],[x+ch,v-.013],[x,y+.085]],
     -.021,.045+.054*R(s+77),base.clone().lerp(trim,.17+.37*R(s+31)).multiplyScalar(.81+.26*R(s+90)));
    fitted++;
   }
   x=r+.016;
  }
 }
 for(const [i,b] of slots.entries()){
  const {x,y,w,h,closed,door}=b,s=e.id*901+i*137;
  prismAt(closed||door?'oak':'glass',polygon(b),-.493,-.431,closed||door?oak.clone().multiplyScalar(.63):dim);
  if(wood){
   box('oak',x,y+h+.033,.067,w+.37,.164,.239,oak.clone().multiplyScalar(.94));
   for(const side of [-1,1])box('oak',x+side*(w*.5+.054),y+h*.5,.027,.142,h+.029,.182,oak);
  }else{
   for(const side of [-1,1])for(let j=0;j<6;j++)
    box('limestone',x+side*(w*.5+.075),y+(j+.5)*h/6,.022,.17,h/6-.019,.235,trim.clone().multiplyScalar(.81+.26*R(s+j*91+side)));
   for(let j=0;j<15;j++){
    const a=j/15*Math.PI+.010,b=(j+1)/15*Math.PI-.010,r=w*.5,rr=r+.182+(j===7?.035:0),sy=y+h;
    prismAt('limestone',[[x+r*Math.cos(a),sy+r*.68*Math.sin(a)],[x+rr*Math.cos(a),sy+rr*.68*Math.sin(a)],
      [x+rr*Math.cos(b),sy+rr*.68*Math.sin(b)],[x+r*Math.cos(b),sy+r*.68*Math.sin(b)]],-.046,.118,trim.clone().multiplyScalar(.83+.24*R(s+j*87)));
   }
  }
  if(closed||door){
   for(let j=0;j<13;j++){
    const u=x+(j-6)*w/13;
    box('oak',u,y+h*.51,-.365,w/13-.017,h-.044,.046,oak.clone().multiplyScalar(.78+.29*R(s+j*71)));
   }
   for(const g of [.244,.737])box('iron',x,y+h*g,-.335,w-.118,.044,.041,C('#5c594a'));
  }else{
   box('oak',x,y+(h+(wood?0:w*.34))*.50,-.284,.064,h+(wood?0:w*.34),.075,oak);
   box('oak',x,y+h*.50,-.281,w,.060,.082,oak);
  }
  box('limestone',x,y-.051,.022,w+.36,.091,.271,trim);
 }
 if(wood&&!corner){
  for(const y of [3.54,6.12,8.63])box('oak',0,y,.05,w-.055,.185,.207,oak);
  for(const f of [-.417,-.145,.147,.421]){
   const x=f*w;
   box('oak',x,6.145,.064,.157,4.67,.172,oak);
   d.bar('oak',[x,3.59,.124],[x+(f<0?.72:-.71),4.26,.124],.125,.087,oak,t);
  }
  for(let i=0;i<11;i++){
   const x=w*(i/10-.5)*.935;
   box('oak',x,3.45,.119,.117,.151,.19,oak.clone().multiplyScalar(.76+.27*R(i+27)));
  }
 }else if(!wood){
  for(const y of [3.67,6.57,8.74])box('limestone',0,y,.054,w-.035,.124,.179,trim);
  for(const side of [-1,1])for(let i=0;i<18;i++){
   const x=side*(w*.5-.152),y=.537+.417*i;
   box('limestone',x,y,.025,.262+.16*R(i*313+side),.297,.107,base.clone().lerp(trim,.22+.36*R(i*67+side)));
  }
 }
 const cornerBuild=corner?buildMarketWeaversCorner({d,t,w,side,holes:slots.map(polygon),prism,surf}):null;
 return {...(cornerBuild?{cornerBuild}:{}),closedDeepOpenings:slots.length,cutFoundationBlocks:fitted,centreDoor:wantsDoor};
}
export function rebuildMarketHouseReturns({scene,base,lots,floorY,eastGrounding=false,eastWeaversJetty=false,northServiceGallery=false,marketWeaversCorner=false,marketRoofHalls=false,openWorkwalls=false}){
 const groups=new Map(),root=new T.Group(),result=[],access=[];
 root.name='Market-side pair of repaired house returns';
 base.traverse(o=>{
  if(!o.isMesh)return;
  const id=tag(o,base);
  if(!ids.has(id))return;
  if(!groups.has(id))groups.set(id,[]);groups.get(id).push(o);
 });
 if(groups.size!==2)throw Error('Expected two original Market houses');
 for(const e of lotsData){
  const l=lots[e.id-1],cx=(l.x0+l.x1)*.5,cz=(l.z0+l.z1)*.5,w=l.x1-l.x0-.88,k=l.z1-l.z0-.88,d=drafter();
  const faces=[];
  for(const [side,y,x,z,width] of [['north',Math.PI,cx,l.z0+.44,w],['south',0,cx,l.z1-.44,w],
   ['east',Math.PI/2,l.x1-.44,cz,k],['west',-Math.PI/2,l.x0+.44,cz,k]]){
   const t=new T.Matrix4().makeRotationY(y).setPosition(x,0,z);
   const doors=side==='south'||side==='north';
   if(eastWeaversJetty&&e.id===23&&side==='east')faces.push({side,...frameEastWeaversJetty({d,t,lot:l,width,prism,surf})});
   else if(northServiceGallery&&e.id===25&&side==='north')faces.push({side,...carveNorthServiceGallery({d,t,w:width,h:l.h,s:e,prism,surf,frontWall})});
   else if(marketWeaversCorner&&e.id===23&&side==='west'){
    faces.push({side,...d.preserveShading(count=>keyFace(count,e,side,width,l.h,t),()=>keyFace(d,e,side,width,l.h,t,true))});
   }else if(openWorkwalls&&e.id===23&&side==="north"){
    faces.push({side,...d.preserveShading(count=>frontWall(count,width,l.h,t,e,{doors:true,back:true}),()=>buildTwoOpenWorkwalls({d,t,w:width,h:l.h,s:e,face:side,frontWall,prism,surf}))});
   }else if(marketWeaversCorner&&e.id===23&&side==='north'){
    let cornerBuild;
    d.preserveShading(count=>frontWall(count,width,l.h,t,e,{doors:true,back:true}),()=>frontWall(d,width,l.h,t,e,{doors:true,back:true,
     workyardBase:{splitY:0,build:holes=>{cornerBuild=buildMarketWeaversCorner({d,t,w:width,side,holes,prism,surf});}}
    }));
    faces.push({side,centreDoor:true,cornerBuild});
   }else if(side===e.focus||(eastGrounding&&e.id===25&&side==='east'))faces.push({side,...keyFace(d,e,side,width,l.h,t)});
   else{
    frontWall(d,width,l.h,t,e,{doors,back:side==='north',short:!doors});
    faces.push({side,centreDoor:doors});
   }
  }
  const tr=new T.Matrix4().makeTranslation(cx,0,cz);
  const hall=marketRoofHalls&&e.id===25?buildMarketRoofHall(d,tr,25,w,k,l.h):null;
  if(!hall)roof(d,e,l.h,w,k,tr);
  if(e.id===23)d.box("oak",w+.36,.135,k+.31,0,l.h-.037,0,C(e.oak),tr);
  const local=new T.Group();local.name=e.form;const batches=d.attach(local),box=new T.Box3().setFromObject(local,true);
  if(box.min.x<l.x0-.021||box.max.x>l.x1+.021||box.min.z<l.z0-.021||box.max.z>l.z1+.021)
   throw Error('Market return leaves source parcel '+e.id);
  const side=e.id===25?1:-1;
  for(const offset of [-.314,0,.314]){
   const x=e.id===25?cx+offset*w:l.x0-.67,z=e.id===25?l.z1+.78:cz+offset*k,y=floorY(x,z);
   if(y===null)throw Error('No original Market access floor');
   access.push([x,y,z,side]);
  }
  groups.get(e.id).forEach(o=>{o.visible=false;});root.add(local);
  result.push({id:e.id,form:e.form,faces,batches,...(hall?{hall}:{}),originalMasked:groups.get(e.id).length});
 }
 scene.add(root);return {result,access,visualOnly:true,colliderChange:false};
}
