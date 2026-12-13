import * as T from 'three';
import {drafter,frontWall,roof,surf,prism,tag} from './rebuilt-block.mjs';
import {buildRangeEastWorkend,buildRangeLoadingRoof} from './range-park-workends.mjs';

const C=s=>new T.Color(s),V=(x,y)=>new T.Vector2(x,y);
const r=s=>{const u=Math.sin(s*47.115+1.2)*48127.718;return u-Math.floor(u);};
const house={id:44,wall:'#a5967e',oak:'#443c31',base:'#8d806b',door:'#625749',
 trim:'#baab90',roof:'#635850',sets:[4.72,7.48,9.47],bay:4,hips:.18,roofH:2.36,fitHipEdges:true};
const rect=(x,w,y,h)=>[[x-w*.5,y],[x+w*.5,y],[x+w*.5,y+h],[x-w*.5,y+h]];
function roundOpening(x,w,y,h,arch){
 const rad=w*.5,spring=y+h-arch;
 return [[x-rad,y],[x+rad,y],[x+rad,spring],...Array.from({length:21},(_,j)=>{
  const a=(j+1)*Math.PI/21;return [x+Math.cos(a)*rad,spring+Math.sin(a)*arch];
 })];
}
function yardFace(d,w,h,t,rangeParkWorkends,workyardRoof){
 const doors=[{x:0,w:2.17,y:.64,h:2.12,arch:.54},
   {x:-w*.327,w:1.67,y:1.09,h:1.55,arch:.37},{x:w*.327,w:1.55,y:1.16,h:1.45,arch:.345}];
 const high=[{x:-w*.244,w:1.14,y:4.97,h:1.52,arch:.24},{x:w*.25,w:1.20,y:4.87,h:1.63,arch:.28},
   {x:0,w:1.68,y:4.36,h:2.21,arch:.36},
   ...[-.31,.018,.294].map((x,j)=>({x:x*w,w:1.09,y:7.89+.14*(j%2),h:1.53,arch:.31}))];
 const holes=[...doors,...high],plaster=C('#ad9d84'),stone=C('#ac9c81'),iron=C('#515449'),oak=C('#51483a');
 const s=new T.Shape(rect(0,w,0,h).map(([x,y])=>V(x,y)));
 for(const q of holes)s.holes.push(new T.Path(roundOpening(q.x,q.w,q.y,q.h,q.arch).map(([x,y])=>V(x,y))));
 d.add('plaster',new T.ExtrudeGeometry(s,{depth:.35,bevelEnabled:false}).translate(0,0,-.361),plaster,t,.023);
 const box=(m,x,y,z,w,h,k,c)=>d.box(m,w,h,k,x,y,z,c,t);
 let facing=0, voussoirs=0;
 for(let j=0;j<8;j++){
  const y=.012+j*.256,z=y+.249;
  for(let x=-w*.5+.01,i=0;x<w*.5-.065;i++){
   const n=j*619+i*43;
   const b=Math.min(w*.5-.012,x+.35+.50*r(n)+(i===0&&j%2?.13:0));
   if(b-x<.056)break;
   if(!holes.some(q=>q.y<z+.07&&q.y+q.h>y-.09&&x<q.x+q.w*.5+.184&&b>q.x-q.w*.5-.184)){
    const lc=.022+.032*r(n+11),rc=.025+.040*r(n+21);
    const poly=[[x+lc,y+.016],[b-rc,y+.013],[b,y+.069],[b-.026,z-.018],[x+.031,z-.026],[x,y+.071]];
    d.add('limestone',prism(poly,-.047,.016+.067*r(n+13)),stone.clone().lerp(plaster,.15+.25*r(n+71)).multiplyScalar(.79+.33*r(n+3)),t,.026);
    facing++;
   }
   x=b+.012;
  }
 }
 for(const [j,q] of holes.entries()){
  const {x,w,y,h,arch,door}=q,rad=w*.5,sy=y+h-arch,seed=j*1313;
  d.add(door||j<3?'oak':'glass',prism(roundOpening(x,w,y,h,arch),-.387,-.331),
   C(door?'#655748':j<3?'#555d4e':'#363e39'),t,.022);
  for(const s of [-1,1]){
   const div=door?6:4;
   for(let i=0;i<div;i++){
    const ht=(h-arch)/div;
    box('limestone',x+s*(rad+.089),y+(i+.5)*ht,.037,.184,ht-.014,.245,
     stone.clone().multiplyScalar(.84+.23*r(seed+i*61+s)));
   }
  }
  for(let i=0;i<15;i++){
   const a=i*Math.PI/15+.013,b=(i+1)*Math.PI/15-.012,dr=.18+(i===7?.051:0);
   const poly=[[x+Math.cos(a)*rad,sy+Math.sin(a)*arch],
    [x+Math.cos(a)*(rad+dr),sy+Math.sin(a)*(arch+dr)],
    [x+Math.cos(b)*(rad+dr),sy+Math.sin(b)*(arch+dr)],
    [x+Math.cos(b)*rad,sy+Math.sin(b)*arch]];
   d.add('limestone',prism(poly,-.056,.116+.018*r(seed+i*17)),stone.clone().multiplyScalar(.83+.27*r(seed+i*997)),t);
   voussoirs++;
  }
  if(door||j<3){
   const n=door?17:11;
   for(let i=0;i<n;i++){
    const u=(i+.5)/n*2-1,a=sy-y+arch*Math.sqrt(Math.max(0,1-u*u))-.063;
    box('oak',x+rad*u,y+a*.50,-.292,w/n-.013,a,.045,
     C(door?'#594b3d':'#5a6752').multiplyScalar(.78+.31*r(seed+i*29)));
   }
   for(const ratio of [.26,.65])box('iron',x,y+h*ratio,-.245,w-.062,.049,.048,iron);
  }else{
   box('oak',x,y+(h-.05)*.50,-.221,.056,h-.05,.067,oak);
   box('oak',x,y+h*.47,-.223,w,.062,.067,oak);
  }
  box('limestone',x,y-.039,.039,w+.28,.078,.221,stone);
 }
 // Stone string courses, edge quoins and a formed rain hood seated on the wall.
 for(const y of [3.80,7.27,10.17])box('limestone',0,y,.058,w-.015,.111,.20,stone.clone().multiplyScalar(.91));
 for(const sign of [-1,1]) for(let j=0;j<19;j++){
  const y=2.61+j*.392,wi=.203+.154*r(j*139+8*sign);
  box('limestone',sign*(w*.5-wi*.5-.006),y,.036,wi,.286,.147,stone.clone().multiplyScalar(.78+.29*r(j*611+sign)));
 }
 const hood=(q)=>{
 const span=3.53;
 q.add('tile',surf([-span*.5,3.39,.012,span*.5,3.39,.012,-span*.5,3.29,.331,span*.5,3.29,.331],[0,2,1,1,2,3]),C('#656254'),t,.027);
 q.box('oak',span,.095,.102,0,3.254,.31,oak,t);
 for(const u of [-1.39,1.39])q.bar('oak',[u,3.02,.032],[u,3.263,.305],.107,.088,oak,t);
 };
 const loadingRoof=rangeParkWorkends&&!workyardRoof?d.preserveShading(hood,()=>buildRangeLoadingRoof({d,t,surf})):null;
 if(workyardRoof)d.preserveShading(hood,()=>{});
 else if(!loadingRoof)hood(d);
 return {deepOpenings:holes.length,facing,archCuts:voussoirs,...(loadingRoof?{loadingRoof}:{}),...(workyardRoof?{workyardRoof:true}:{})};
}
export function rebuildRangeYardHouse({scene,base,lots,floorY,rangeParkWorkends=false,workyardRoof=false}){
 const old=[],l=lots[43],inset=.48,cx=(l.x0+l.x1)/2,cz=(l.z0+l.z1)/2,w=l.x1-l.x0-inset*2,k=l.z1-l.z0-inset*2,d=drafter(),faces=[];
 base.traverse(o=>{if(o.isMesh&&tag(o,base)===44)old.push(o);});
 if(l.kind!=='house'||!old.length)throw Error('Room 44 originally missing');
 for(const [face,yaw,x,z,width] of [
  ['west',-Math.PI/2,l.x0+inset,cz,k],['east',Math.PI/2,l.x1-inset,cz,k],
  ['north',Math.PI,cx,l.z0+inset,w],['south',0,cx,l.z1-inset,w]
 ]){
  const t=new T.Matrix4().makeRotationY(yaw).setPosition(x,0,z);
  if(face==='west')faces.push({face,...yardFace(d,width,l.h,t,rangeParkWorkends,workyardRoof)});
  else if(rangeParkWorkends&&face==='east')faces.push(d.preserveShading(count=>frontWall(count,width,l.h,t,house,{short:true,doors:false}),()=>buildRangeEastWorkend({d,t,w:width,h:l.h,s:house,frontWall,prism})));
  else{frontWall(d,width,l.h,t,house,{short:face==='east',doors:face==='north'||face==='south',back:face==='south'});faces.push({face});}
 }
 const hips=roof(d,house,l.h,w,k,new T.Matrix4().makeTranslation(cx,0,cz));
 const g=new T.Group();g.name='Range Yard: cooperage stone-and-lime house';const batches=d.attach(g);
 const ext=new T.Box3().setFromObject(g,true);
 if(ext.min.x<l.x0||ext.max.x>l.x1||ext.min.z<l.z0||ext.max.z>l.z1)throw Error('Cooperage extends outside parcel');
 const apron=[];
 for(const [x,z] of [[-31.1,52.7],[-31.1,54],[-31.1,55.3],[-32.2,53.25],[-32.2,55.95],[-35.1,54]]){
  const y=floorY(x,z);if(y===null)throw Error('Missing original Range Yard threshold ground');apron.push([x,y,z]);
 }
 old.forEach(o=>{o.visible=false;});scene.add(g);
 return {lot:44,faces,hips,apron,originalMeshes:old.length,batches,nativeCollisionChanged:false};
}
