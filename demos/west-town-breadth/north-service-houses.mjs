import {cutServiceVaults} from './working-corner-vaults.mjs';
import * as T from 'three';
import {drafter,frontWall,prism,roof,surf,tag} from './rebuilt-block.mjs';

import {northYardLights,installNorthYardLights} from './north-yard-lights.mjs';

const C=x=>new T.Color(x),V=(x,y)=>new T.Vector2(x,y);
const R=k=>{const a=Math.sin(k*83.27+.722)*71322.917;return a-Math.floor(a);};
const house=[
 {id:17,name:'crosswise slate gable over a timber house',wall:'#b6a58b',base:'#8e8570',oak:'#564a38',roof:'#595d52',
  trim:'#a69a80',door:'#68705c',roofH:2.39,hips:0,sets:[4.13,7.04,9.29],bay:3,seatChimney:true,fitHipRidge:true,rotate:true},
 {id:21,name:'lime ashlar service house with a low flat parapet',wall:'#b8ab91',base:'#8d8875',oak:'#524637',roof:'#845e4a',
  trim:'#b7a687',door:'#615345',roofH:0,hips:0,sets:[4.19,7.39,10.28],bay:3,seatChimney:true,fitHipRidge:true,rotate:false}
];
const ids=new Set(house.map(s=>s.id));
const rect=(u,l,r,h)=>[[u-r/2,l],[u+r/2,l],[u+r/2,l+h],[u-r/2,l+h]];
function upperBays(d,s,w,h,t,lifts=false){
 const timber=s.id===17,bg=C(s.wall),oak=C(s.oak),base=C(s.base),trim=C(s.trim);
 const stone=(n,y)=>base.clone().lerp(trim,.22+.48*R(n+s.id)).multiplyScalar(.84+.24*R(y+s.id*3));
 const box=(mode,x,y,z,w,h,k,tone)=>d.box(mode,w,h,k,x,y,z,tone,t);
 const draw=(mode,poly,z0,z1,col)=>d.add(mode,prism(poly,z0,z1),col,t,.030);
 let bays=timber?
  [{u:-w*.217,y:1.22,w:2.66,h:1.54,shutter:true},{u:w*.224,y:1.48,w:1.72,h:1.31,shutter:true},
   {u:-w*.254,y:4.47,w:1.47,h:1.29},{u:.09,y:4.40,w:1.44,h:1.35},{u:w*.248,y:4.33,w:1.46,h:1.43},
   {u:-w*.24,y:7.80,w:.91,h:1.54},{u: .13,y:7.94,w:.92,h:1.54},{u:w*.238,y:7.80,w:.91,h:1.54}] :
  [-.29,0,.29].flatMap((x,i)=>[
   {u:x*w,y:1.47+(i%2)*.04,w:i===1?1.57:1.38,h:1.67},
   {u:x*w,y:5.12,w:1.51,h:1.62},
   {u:x*w*.87,y:8.58,w:1.32,h:1.59}]);
 if(!timber){bays.splice(3,1,{u:0,y:.065,w:1.48,h:2.01,door:true});}
 const study=lifts?northYardLights(s,w):null;
 if(study)bays=bays.filter(b=>timber?(b.y<3||b.y>=7):b.y!==5.12);
 function opening(q){
  if(timber)return rect(q.u,q.y,q.w,q.h);
  const r=q.w/2,v=q.y+q.h,out=[[q.u-r,q.y],[q.u+r,q.y],[q.u+r,v]];
  for(let i=1;i<=24;i++){const a=i/24*Math.PI;out.push([q.u+r*Math.cos(a),v+r*.72*Math.sin(a)]);}
  return out;
 }
 const shape=new T.Shape(rect(0,0,w,h).map(([x,y])=>V(x,y)));
 for(const q of bays)shape.holes.push(new T.Path(opening(q).map(([x,y])=>V(x,y))));
 if(study)for(const q of study.cuts)shape.holes.push(new T.Path(q.map(([x,y])=>V(x,y))));
 d.add('plaster',new T.ExtrudeGeometry(shape,{depth:.49,bevelEnabled:false}).translate(0,0,-.499),bg,t,.014);
 let fitted=0;
 for(let j=0,row=timber?3:10;j<row;j++){
  const y=.07+j*.31;
  for(let x=-w*.5+.024+.13*(j%2),i=0;x<w*.5-.079;i++){
   const b=Math.min(w*.5-.02,x+.42+.52*R(s.id*997+j*99+i*119));
   if(b-x>.10&&!bays.some(q=>q.y-.13<y+.32&&q.y+q.h+.72>y&&q.u-q.w*.5-.18<b&&q.u+q.w*.5+.18>x)){
    draw('limestone',[[x+.029,y+.02],[b-.032,y+.014],[b,y+.081],[b-.012,y+.282],[x+.037,y+.293],[x,y+.081]],-.021,.031+.049*R(i*71+j*9),stone(i*77+j*39,j*71+i));fitted++;
   }
   x=b+.013;
  }
 }
 for(const [i,q] of bays.entries()){
  const {u,y,w,h,shutter,door}=q,r=w*.5;
  draw(shutter||door?'oak':'glass',opening(q),-.488,-.422,shutter||door?oak.clone().multiplyScalar(.77):C('#353c38'));
  if(timber){
   box('oak',u,y+h+.025,.066,w+.39,.16,.285,oak);
   for(const side of [-1,1])box('oak',u+side*(w*.5+.052),y+h*.5,.012,.131,h+.029,.17,oak);
   box('limestone',u,y-.047,.053,w+.26,.112,.270,trim);
   if(shutter){
    for(let j=0;j<11;j++)box('oak',u+(j-5)*w/11,y+h*.5,-.353,w/11-.013,h-.054,.071,oak.clone().multiplyScalar(.72+.37*R(i*93+j*71)));
    for(const v of [.19,.68])box('iron',u,y+v*h,-.304,w-.054,.050,.056,C('#53564a'));
   }else{
    for(const v of [-.167,.167])box('oak',u+w*v,y+h*.5,-.318,.055,h,.068,oak);
    box('oak',u,y+h*.49,-.296,w,.057,.087,oak);
   }
  }else{
   for(const side of [-1,1])for(let j=0;j<6;j++)box('limestone',u+side*(r+.086),y+(j+.5)*h/6,.037,.171,h/6-.019,.236,stone(i*83+j*41+side,j+17));
   for(let j=0;j<14;j++){
    const a=Math.PI*j/14+.009,b=Math.PI*(j+1)/14-.009,cap=r+.149+(j===6||j===7?.033:0),v=y+h;
    draw('limestone',[[u+r*Math.cos(a),v+r*.72*Math.sin(a)],[u+cap*Math.cos(a),v+cap*.72*Math.sin(a)],
     [u+cap*Math.cos(b),v+cap*.72*Math.sin(b)],[u+r*Math.cos(b),v+r*.72*Math.sin(b)]],-.027,.105,stone(i*131+j*37,i*31+j));
   }
   box('limestone',u,y-.058,.044,w+.355,.124,.248,trim);
   if(door){
    for(let j=0;j<9;j++)box('oak',(j-4)*w/9,y+h*.52,-.345,w/9-.014,h-.051,.063,oak.clone().multiplyScalar(.82+.25*R(j*61)));
    box('iron',0,y+.69,-.294,w-.11,.064,.043,C('#59594e'));
   }else{
    box('iron',u,y+(h+r*.72)*.5,-.312,.060,h+r*.72,.078,oak);
    box('oak',u,y+h*.67,-.288,w,.064,.083,oak);
   }
  }
 }
 if(timber){
  for(const v of [3.28,6.76,9.83])box('oak',0,v,.077,w-.018,.187,.172,oak);
  for(const x of [-w*.401,-w*.111,w*.118,w*.408]){
   for(const [a,b] of [[3.39,6.65],[6.87,9.73]])box('oak',x,(a+b)*.5,.075,.154,b-a,.157,oak);
   d.bar('oak',[x,3.42,.112],[x+(x>0?-.56:.55),4.18,.112],.14,.091,oak,t);
  }
 }else{
  for(const v of [3.63,7.66,11.53])box('limestone',0,v,.062,w-.042,.149,.184,trim.clone().multiplyScalar(.94));
  for(const side of [-1,1])for(let j=0;j<18;j++){
   const off=.18+.038*R(j*131+side),z=.37*j+.48;
   box('limestone',side*(w*.5-.15),z,.039,.24+off,.31,.115,stone(j*171+side,j));
  }
 }
 const work=study?installNorthYardLights({d,t,s,prism,surf,form:study}):null;
 return {cutOpenings:bays.length+(work?.apertures??0),fittedFootBlocks:fitted,...(work?{work}: {})};
}
export function rebuildNorthServiceHouses({scene,base,lots,floorY,northYardWorkLights=false,workingCornerVaults=false}){
 const source=new Map(),result=[],local=[],retained=[];
 base.traverse(o=>{
  if(!o.isMesh)return;
  const n=tag(o,base);if(!ids.has(n))return;
  if(n===21&&/^W0b roof$/i.test(o.material?.name??'')){retained.push(o.name);return;}
  if(!source.has(n))source.set(n,[]);source.get(n).push(o);
 });
 if(source.size!==2||retained.length!==1)throw Error('Both original North Yard parcels required');
 const root=new T.Group();root.name='Two re-authored North Yard service houses';
 for(const s of house){
  const l=lots[s.id-1],cx=(l.x0+l.x1)/2,cz=(l.z0+l.z1)/2,w=l.x1-l.x0-.88,k=l.z1-l.z0-.88,d=drafter(),faces=[];
  for(const [name,y,x,z,span] of [['north',Math.PI,cx,l.z0+.44,w],['south',0,cx,l.z1-.44,w],
   ['west',-Math.PI*.5,l.x0+.44,cz,k],['east',Math.PI*.5,l.x1-.44,cz,k]]){
   const f=new T.Matrix4().makeRotationY(y).setPosition(x,0,z);
   if((s.id===17&&name==='east')||(s.id===21&&name==='south'))faces.push({name,...(northYardWorkLights?d.preserveShading(count=>upperBays(count,s,span,l.h,f),()=>upperBays(d,s,span,l.h,f,true)):upperBays(d,s,span,l.h,f)),zone:'deep closed service windows'});
   else if(workingCornerVaults&&s.id===21&&name==='west')faces.push({name,...d.preserveShading(count=>frontWall(count,span,l.h,f,s,{doors:name==='north'||name==='south',back:name==='north',short:name==='west'}),()=>cutServiceVaults({d,t:f,w:span,h:l.h,s,frontWall}))});
   else{
    frontWall(d,span,l.h,f,s,{doors:name==='north'||name==='south',back:name==='north',short:name==='west'});
    faces.push({name,streetDoor:name==='south',rearDoor:name==='north'});
   }
  }
  const t=new T.Matrix4().makeRotationY(s.rotate?Math.PI*.5:0).setPosition(cx,0,cz);
  if(s.rotate)roof(d,s,l.h,k,w,t);
  else{
   const ash=C(s.trim),draw=(w0,h0,d0,x,y,z,c)=>d.box('limestone',w0,h0,d0,x,y,z,c,t);
   for(const side of [-1,1]){
    draw(w+.28,.313,.25,0,l.h+.441,side*(k*.5+.075),ash.clone().multiplyScalar(.83));
    draw(.25,.313,k+.35,side*(w*.5+.08),l.h+.441,0,ash.clone().multiplyScalar(.86));
    for(let j=0;j<15;j++)draw(w/14-.017,.096,.338,(j/14-.5)*w,l.h+.627,side*(k*.5+.073),ash.clone().multiplyScalar(.87+.20*R(j*79+side)));
    for(let j=0;j<14;j++)draw(.332,.097,k/13-.015,side*(w*.5+.086),l.h+.626,(j/13-.5)*k,ash.clone().multiplyScalar(.89+.15*R(j*61+side)));
   }
  }
  const g=new T.Group();g.name=s.name;const draws=d.attach(g),bbox=new T.Box3().setFromObject(g,true);
  if(bbox.min.x<l.x0-.015||bbox.max.x>l.x1+.015||bbox.min.z<l.z0-.015||bbox.max.z>l.z1+.015)
   throw Error('North Yard model exceeds original parcel: '+s.id);
  source.get(s.id).forEach(x=>{x.visible=false;});root.add(g);
  for(const z of [l.z0+.60,cz,l.z1-.63]){
   const x=s.id===17?l.x1+.46:cx+(z-cz)*.55, zz=s.id===17?z:l.z1+.66,y=floorY(x,zz);if(y===null)throw Error('Original service foot access missing '+s.id);
   local.push([x,y,zz]);
  }
  result.push({id:s.id,style:s.name,faces,draws,height:bbox.max.y,originalRenderMeshes:source.get(s.id).length});
 }
 scene.add(root);return {houses:result,local,retained,visualOnly:true,nativeCollisionChanged:false};
}
