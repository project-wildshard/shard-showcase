import {linenNorthWorkwall} from './lane-workwalls.mjs';
import {buildCurtainServiceEnd,fitCurtainRunnels} from './curtain-service-ends.mjs';
import {buildCooperDryingGallery} from './cooper-drying-gallery.mjs';
import * as T from 'three';
import {drafter,frontWall,prism,roof,tag} from './rebuilt-block.mjs';

const C=s=>new T.Color(s),V=(x,y)=>new T.Vector2(x,y);
const R=k=>{const u=Math.sin(k*86.831+.72)*38192.449;return u-Math.floor(u);};
const forms=[
 {id:16,outer:'north',inner:'south',wall:'#a79477',base:'#807565',oak:'#574b3a',trim:'#ad9b7b',door:'#5c4a37',roof:'#744d3a',
  roofH:2.68,hips:0,sets:[4.41,7.31,9.32],bay:3,fitHipRidge:true,seatChimney:true,type:'coopers loft'},
 {id:31,outer:'south',inner:'north',wall:'#a6a28c',base:'#818575',oak:'#4c4e41',trim:'#b0aa90',door:'#606052',roof:'#566258',
  sets:[4.47,7.15,9.32],bay:4,type:'linen gallery'}
];
const ids=new Set(forms.map(x=>x.id));
const arch=(x,b,w,h)=>{
 const r=w*.5,out=[[x-r,b],[x+r,b],[x+r,h]];
 for(let i=1;i<=22;i++){const a=Math.PI*i/22;out.push([x+r*Math.cos(a),h+r*.81*Math.sin(a)]);}
 return out;
};
function outwardWall(d,s,w,h,t,arcades=false){
 const lime=C(s.wall),oak=C(s.oak),ash=C(s.trim),shade=C(s.base);
 const original=s.id===16?
  [{u:-3.22,b:7.48,w:.95,y:8.47},{u:-1.62,b:7.48,w:1.02,y:8.47},{u:.02,b:7.26,w:1.25,y:8.50},
   {u:2.90,b:6.77,w:1.59,y:8.47},{u:0,b:3.45,w:1.53,y:4.40},{u:-3.51,b:3.67,w:.92,y:4.50},{u:3.63,b:3.67,w:.86,y:4.50}] :
  [-5.22,-2.59,.22,2.87,5.39].map((u,i)=>({u,b:7.38+(i%2)*.03,w:1.30+(i===2?.14:0),y:8.62}))
   .concat([-3.42,0,3.42].map(u=>({u,b:3.58,w:1.19,y:4.72})));
 const upper=s.id===16?[
  {u:-2.63,b:6.49,w:2.85,y:8.02,loft:true},
  {u:.66,b:7.04,w:1.65,y:8.31,loft:true},
  {u:3.25,b:6.7,w:2.08,y:8.11,loft:true}
 ]:[
  {u:-4.38,b:6.47,w:3.12,y:7.89,gallery:true},
  {u:-.15,b:6.47,w:3.70,y:7.87,gallery:true},
  {u:4.12,b:6.47,w:3.10,y:7.77,gallery:true}
 ];
 const lintels=arcades?[...upper,...original.filter(q=>q.b<5)]:original;
 const ring=q=>arch(q.u,q.b,q.w,q.y);
 const shape=new T.Shape([V(-w*.5,0),V(w*.5,0),V(w*.5,h),V(-w*.5,h)]);
 for(const q of lintels)shape.holes.push(new T.Path(ring(q).map(([a,b])=>V(a,b))));
 d.add('plaster',new T.ExtrudeGeometry(shape,{depth:.43,bevelEnabled:false}).translate(0,0,-.44),lime,t,.017);
 let laid=0;
 const a=(m,pts,z0,z1,c)=>d.add(m,prism(pts,z0,z1),c,t,.024);
 const b=(m,x,y,z,p,q,r,c)=>d.box(m,p,q,r,x,y,z,c,t);
 for(const [i,q] of lintels.entries()){
  const {u,b:bottom,w,y}=q,r=w*.5;
  a('glass',ring(q),-.429,-.389,C('#262825').lerp(oak,.22+.19*R(i+56+s.id)));
  const central=s.id===16&&i===3;
  for(const sign of [-1,1]){
   const x=u+sign*(r+.066);
   for(let j=0,ny=central?5:4;j<ny;j++){
    const hi=(y-bottom)/ny,lo=bottom+j*hi;
    a('limestone',[[x-.087,lo+.018],[x+.071,lo+.009],[x+.081,lo+.049],
       [x+.079,lo+hi-.016],[x-.076,lo+hi-.023],[x-.089,lo+hi-.076]],
     -.065,.075+.041*R(i*67+j*91+sign),ash.clone().lerp(shade,.22+.28*R(s.id*95+i+j*83)));
   }
  }
  for(let j=0;j<12;j++){
   const v=j/12*Math.PI+.010,z=(j+1)/12*Math.PI-.010,s=r+.146+(j===5||j===6?.024:0);
   a('limestone',[[u+r*Math.cos(v),y+r*.81*Math.sin(v)],[u+s*Math.cos(v),y+s*.81*Math.sin(v)],
    [u+s*Math.cos(z),y+s*.81*Math.sin(z)],[u+r*Math.cos(z),y+r*.81*Math.sin(z)]],
    -.073,.105+(j===5||j===6?.024:0),ash.clone().multiplyScalar(.81+.25*R(j*17+i*91)));
  }
  b('limestone',u,bottom-.054,.04,w+.36,.14,.226,shade.clone().lerp(ash,.61));
  if(q.gallery){
   // Linen-drying gallery: a deep, open chamber with broad stone seats,
   // narrow iron stanchions and a continuous timber rail behind the arch.
   b('oak',u,bottom+.58,-.235,w-.08,.105,.117,oak.clone().lerp(C('#776551'),.42));
   for(let j=0;j<5;j++){
    const x=u+w*(j-2)*.154;
    b('iron',x,bottom+.315,-.237,.047,.62,.038,C('#4b4b46'));
   }
   b('limestone',u,bottom-.15,-.079,w+.25,.26,.51,shade.clone().lerp(ash,.58));
  }else if(q.loft){
   // Cooper's dust shutters read as timber even in backlight; the three
   // vents are set at different elevations to match the loft's work levels.
   const wood=C('#664d38'),rise=y-bottom;
   for(let j=0;j<(w>2.4?11:7);j++){
    const n=w>2.4?11:7,fw=(w-.12)/n;
    b('oak',u+(j-(n-1)*.5)*fw,bottom+rise*.48,-.294,fw*.89,rise*.95,.089,wood.clone().multiplyScalar(.72+.33*R(j*109+i*91)));
   }
   if(w>2.4)b('oak',u,bottom+rise*.44,-.226,w*.96,.152,.089,oak.clone().lerp(ash,.17));
   else b('oak',u,bottom+rise*.67,-.23,w*.96,.10,.074,oak);
   b('oak',u,y+.105,-.279,w-.07,.135,.093,oak.clone().multiplyScalar(.73));
  }else if(central){
   for(let j=0;j<10;j++)b('oak',u+(j-4.5)*w*.094,bottom+(y-bottom)*.49,-.310,w*.091,(y-bottom)*.98,.075,oak.clone().multiplyScalar(.73+.32*R(j*67)));
   for(const z of [bottom+.20,y-.16])b('iron',u,z,-.263,w*.88,.044,.038,C('#494b43'));
  }else{
   b('oak',u,(bottom+y+r*.81)*.5,-.30,.060,y+r*.81-bottom,.071,oak);
   b('oak',u,(bottom+y)*.5,-.26,w,.064,.07,oak);
  }
 }
 for(let row=0;row<(s.id===31?15:6);row++){
  const at=s.id===31?row*.292:row*.198,step=s.id===31?.292:.198;
  for(let x=-w*.5+.013,p=0;x<w*.5-.06;p++){
   const r=Math.min(w*.5-.008,x+.47+.51*R(s.id*318+row*777+p*79));
   if(r-x<.09)break;
   if(!lintels.some(q=>at+step>q.b-.16&&at<q.y+.72&&x<q.u+q.w*.5+.25&&r>q.u-q.w*.5-.25)){
    const f=.035+.032*R(p*89+row*53);
    a('limestone',[[x+f,at+.028],[r-f,at+.021],[r,at+.074],[r-.016,at+step-.016],[x+f,at+step-.018],[x,at+.111]],
     -.018,.034+.048*R(p*125+row*37),shade.clone().lerp(ash,.11+.52*R(row*463+p*77)));
    laid++;
   }
   x=r+.014;
  }
 }
 const rafter=s.id===16?oak.clone().multiplyScalar(.87):shade;
 for(const v of [5.52,s.id===16?9.77:9.93]){
  b(s.id===16?'oak':'limestone',0,v,.046,w-.19,.150,.183,rafter);
 }
 if(s.id===16){
  for(const v of (arcades?[-4.51,-.94,1.91,4.89]:[-4.66,-2.42,1.20,4.54])){
   b('oak',v,7.38,.057,.185,3.69,.166,oak);
   d.bar('oak',[v,5.67,.085],[v+(v<0?.69:-.67),6.39,.085],.128,.104,oak,t);
  }
  // Projecting hoist beam over the deep shutter; stays inside the wall line.
  const hoist=arcades?-2.63:2.9;
  b('oak',hoist,9.72,.16,.168,.184,.44,oak);
  b('iron',hoist,9.58,.30,.075,.18,.079,C('#71624d'));
 }else{
  for(const x of (arcades?[-6.22,-2.27,1.98,6.12]:[-4.0,-1.19,1.55,4.16])){
   b('limestone',x,7.48,.049,.215,4.31,.222,ash.clone().lerp(shade,.43));
   b('limestone',x,9.64,.093,.325,.15,.288,ash);
  }
 }
 return {deepOpenings:lintels.length,fittedFoundationBlocks:laid,
  ...(arcades?{upperArcades:upper.map(q=>({centre:q.u,sill:q.b,width:q.w,archTop:q.y+.405*q.w,use:q.loft?'cooper shutter':'linen gallery'}))}:{})};
}
function lowTerrace(d,w,k,h){
 const lead=C('#686d61'),ash=C('#9b9785'),dark=C('#817e6c');
 const b=(m,W,H,D,x,y,z,c)=>d.box(m,W,H,D,x,y,z,c);
 const floor=h+.30;
 b('limestone',w+.51,.081,k+.54,0,floor+.029,0,lead);
 for(const s of [-1,1]){
  b('limestone',w+.49,.34,.31,0,floor+.247,s*(k*.5+.02),dark);
  b('limestone',.315,.34,k+.46,s*(w*.5+.012),floor+.247,0,dark);
  for(let i=0;i<17;i++){
   b('limestone',(w+.49)/17-.018,.110,.389,(i/16-.5)*w*.966,floor+.457,s*(k*.5+.02),ash.clone().multiplyScalar(.83+.27*R(i*79+s)));
  }
  for(let i=0;i<13;i++){
   b('limestone',.381,.108,(k+.28)/13-.014,s*(w*.5+.012),floor+.457,(i/12-.5)*k*.932,ash.clone().multiplyScalar(.84+.28*R(i*81+s)));
  }
 }
}
export function rebuildCurtainHouses({scene,base,lots,floorY,cooperGallery=false,tradeArcades=false,serviceEnds=false,laneWorkwalls=false,clothTallyRooms=false}){
 const old=new Map(),keptDeck=[];
 base.traverse(o=>{
  if(!o.isMesh)return;
  const id=tag(o,base);if(!ids.has(id))return;
  if(id===31&&/^W0b roof$/i.test(o.material?.name??'')){keptDeck.push(o.name);return;}
  if(!old.has(id))old.set(id,[]);
  old.get(id).push(o);
 });
 if(old.size!==2||keptDeck.length!==1)throw Error('Curtain house donor lots or flat terrace do not match');
 const root=new T.Group();root.name='Curtain shoulders: cooper loft and linen gallery';
 const samples=[],rebuilt=[];
 for(const s of forms){
  const l=lots[s.id-1],d=drafter(),cx=(l.x0+l.x1)*.5,cz=(l.z0+l.z1)*.5;
  const w=l.x1-l.x0-.88,k=l.z1-l.z0-.88;
  const faces=[];
  for(const [name,r,x,z,span] of [['north',Math.PI,cx,l.z0+.44,w],['south',0,cx,l.z1-.44,w],
   ['west',-Math.PI*.5,l.x0+.44,cz,k],['east',Math.PI*.5,l.x1-.44,cz,k]]){
   const t=new T.Matrix4().makeRotationY(r).setPosition(x,0,z);
   if(name===s.outer)faces.push({name,...(tradeArcades?
    d.preserveShading(ref=>outwardWall(ref,s,span,l.h,t),()=>outwardWall(d,s,span,l.h,t,true)):
    outwardWall(d,s,span,l.h,t))});
   else if(cooperGallery&&s.id===16&&name==='south')faces.push({name,streetDoor:true,...buildCooperDryingGallery({d,s,w:span,h:l.h,t,frontWall,prism})});
   else if(serviceEnds&&((s.id===31&&name==='east')||(s.id===16&&name==='west'))){
    const end=d.preserveShading(q=>frontWall(q,span,l.h,t,s,{doors:false,short:true}),
     ()=>buildCurtainServiceEnd({d,s,w:span,h:l.h,t,prism,floorY}));
    faces.push({name,streetDoor:false,serviceEnd:end});
   }
   else if(laneWorkwalls&&s.id===31&&name==='north')faces.push(d.preserveShading(q=>frontWall(q,span,l.h,t,s,{doors:true}),()=>linenNorthWorkwall({d,s,w:span,h:l.h,t,frontWall,clothTallyRooms})));
   else{frontWall(d,span,l.h,t,s,{doors:name===s.inner,short:name==='west'||name==='east'});faces.push({name,streetDoor:name===s.inner});}
  }
  const frame=new T.Matrix4().makeTranslation(cx,0,cz);
  if(s.id===16)roof(d,s,l.h,w,k,frame);
  const group=new T.Group();group.name=s.type;
  const tri=d.attach(group);
  if(s.id===31){
   const a=drafter(),cap=new T.Group();lowTerrace(a,w,k,l.h);
   const capStats=a.attach(cap);cap.position.set(cx,0,cz);group.add(cap);tri.terrace=capStats.limestone;
  }
  const box=new T.Box3().setFromObject(group,true);
  if(box.min.x<l.x0-.02||box.max.x>l.x1+.02||box.min.z<l.z0-.02||box.max.z>l.z1+.02)
   throw Error('Curtain-house mesh out of lot '+s.id+' '+JSON.stringify([box.min.toArray(),box.max.toArray()]));
  old.get(s.id).forEach(o=>{o.visible=false;});root.add(group);
  for(const q of [-.23,0,.23]){
   const x=cx+w*q,z=s.inner==='north'?l.z0-.64:l.z1+.64,y=floorY(x,z);
   if(y===null)throw Error('Original curtain lane support missing '+s.id);
   samples.push([x,y,z]);
  }
  rebuilt.push({id:s.id,type:s.type,faces,triangles:tri,meshBounds:[box.min.toArray(),box.max.toArray()],masked:old.get(s.id).length});
 }
 scene.add(root);
 return {rebuilt,samples,keptDeck,visualOnly:true,collisionChanged:false};
}
export function buildCurtainWorkLanes({scene,floorY}){
 const d=drafter(),g=new T.Group();g.name='Joined curtain work lanes';
 const info=fitCurtainRunnels({d,floorY});
 const batches=d.attach(g);scene.add(g);
 return {...info,batches};
}
