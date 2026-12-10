import * as T from 'three';
import {prism} from './rebuilt-block.mjs';

const C=s=>new T.Color(s);
const R=k=>{const s=Math.sin(k*91.7+.731)*47191.48;return s-Math.floor(s);};
const tone=(c,k,v=.30)=>c.clone().multiplyScalar(1+v*(R(k)-.52));
const rect=(a,b,c,e)=>[[a,b],[c,b],[c,e],[a,e]];
const soften=(u,w,b,spring,rise)=>[
 [u-w/2,b],[u+w/2,b],...Array.from({length:21},(_,i)=>{
  const a=i*Math.PI/20;return [u+w/2*Math.cos(a),spring+rise*Math.sin(a)];
 }),
];
export function buildFarrierLaneWall({d,t,w,h}){
 if(Math.abs(w-9.7)>.025||h!==12)throw Error('North Yard farrier envelope changed');
 const mortar=C('#87816e'),blocks=C('#9b927f'),plaster=C('#a89c85'),
  oak=C('#535047'),bronze=C('#666b60'),dark=C('#424745');
 const make=(m,p,a,b,c)=>d.add(m,prism(p,a,b),c,t,.023);
 const box=(m,x,y,z,w,h,k,c)=>d.box(m,w,h,k,x,y,z,c,t);
 const cuts=[
  {u:-2.5,w:2.76,b:1.42,top:3.25,r:.46},
  {u: 1.88,w:3.39,b:1.28,top:3.25,r:.60},
  {u:-2.48,w:2.43,b:5.06,top:6.71,r:.38},
  {u: 1.84,w:3.10,b:5.03,top:6.71,r:.43},
  {u:-.29,w:4.42,b:8.59,top:10.20,r:.50},
 ];
 const loop=q=>soften(q.u,q.w,q.b,q.top,q.r);
 for(const [a,b,group,skin] of [[.0,4.35,cuts.slice(0,2),mortar],[4.35,h,cuts.slice(2),plaster]]){
  const v=p=>p.map(([x,y])=>new T.Vector2(x,y));
  const g=new T.Shape(v(rect(-w/2,a,w/2,b)));
  for(const q of group)g.holes.push(new T.Path(v(loop(q))));
  d.add('plaster',new T.ExtrudeGeometry(g,{depth:.47,bevelEnabled:false}).translate(0,0,-.478),skin,t,.020);
 }
 let counts=0;
 for(let j=0;j<12;j++){
  const y=.026+j*.355,E=y+.331;
  for(let x=-w*.5+.014+(j%2)*.108,k=0;x<w*.5-.08;k++){
   const seed=k*131+j*391,z=Math.min(w*.5-.014,x+.41+.58*R(seed));
   const blocked=cuts.slice(0,2).some(q=>E>q.b-.09&&y<q.top+q.r+.20&&z>q.u-q.w*.5-.20&&x<q.u+q.w*.5+.20);
   if(!blocked&&z-x>.12){
    make('limestone',[[x+.024,y],[z-.038,y+.008],[z,y+.056],[z-.015,E-.019],[x+.042,E],[x,E-.073]],-.029,.042+.025*R(seed+54),tone(blocks,seed));
    counts++;
   }
   x=z+.014;
  }
 }
 for(const [j,q] of cuts.entries()){
  const {u,w,b,top,r}=q,half=w*.5;
  make('oak',loop(q),-.84,-.78,dark);
  const point=(a,k)=>[u+(half+k)*Math.cos(a),top+(r+k)*Math.sin(a)];
  for(let k=0;k<15;k++){
   const a=(k+.026)*Math.PI/15,e=(k+.976)*Math.PI/15,l=k===7?.239:.173;
   make('limestone',[point(a,0),point(a,l),point(e,l),point(e,0)],-.145,.103,tone(blocks,j*91+k*611));
  }
  for(const sign of [-1,1]){
   const x=u+sign*(half+.068);
   box('limestone',x,(top+b)*.5,-.302,.181,top-b,.73,mortar);
   for(let k=0;k<6;k++)
    box('limestone',x,b+(k+.5)*(top-b)/6,.025,.214,(top-b)/6-.013,.21,tone(blocks,j*169+k*577+sign));
  }
  const count=j<2?11:j===4?17:9;
  for(let k=0;k<count;k++){
   const n=(k+.5)/count*2-1,cap=top+r*Math.sqrt(1-n*n);
   box(j<2?'iron':'oak',u+half*n,(cap+b)*.5,-.36,j<2?.057:.087,cap-b-.044,.093,tone(j<2?bronze:oak,j*917+k*89));
  }
  for(const y of [b+.42,top-.23])box('oak',u,y,-.35,w-.047,.089,.125,oak);
  box('limestone',u,b-.068,-.159,w+.36,.146,.642,tone(blocks,j*19));
 }
 for(const [i,x] of [-4.31,-.37,4.15].entries()){
  const q=[[x-.40,.015],[x+.39,.015],[x+.26,4.35],[x+.137,8.12],[x-.16,8.12],[x-.24,4.35]];
  make('limestone',q,-.085,.208,tone(blocks,i*13));
  for(let j=0;j<20;j++){
   const y=.28+j*.394,w=.73-j*.0234;
   box('limestone',x,y,.124,w,.370,.221,tone(blocks,i*241+j*359));
  }
  box('limestone',x,8.18,.109,.409,.182,.261,blocks);
 }
 for(const y of [4.36,8.26,11.77])box('oak',0,y,.012,w-.029,.196,.228,oak);
 return {lot:18,side:'west',recess:.78,closedOpenings:cuts.length,courseStones:counts,retainsRoof:true,nativeCollisionChanged:false};
}

export function refitZipDoorMaterial(door){
 if(!door?.isMesh||Array.isArray(door.material))throw Error('Expected existing Zip House street door');
 const a=new T.Box3().setFromObject(door,true);
 if(Math.abs((a.max.x-a.min.x)-2.65)>.02||Math.abs(a.max.z+6.58)>.025)throw Error('Existing door bounds did not match');
 // Use local mesh coordinates: the grain travels with the original door.
 const next=new T.MeshStandardMaterial({name:'Zip adzed oak and strap iron',color:0x776751,roughness:.87});
 next.customProgramCacheKey=()=> 'wildshard-zip-oak-straps-v1';
 next.onBeforeCompile=sh=>{
  sh.vertexShader='varying vec3 vZipOak;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvZipOak=position;');
  sh.fragmentShader='varying vec3 vZipOak;\n'+sh.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   vec2 zp=vec2(vZipOak.x+116.325,vZipOak.y);
   float zcol=floor(zp.x/.201),zx=fract(zp.x/.201);
   float zj=smoothstep(.006,.038,min(zx,1.-zx));
   float wobble=.015*sin(zp.y*3.7+zcol*.84)+.021*sin(zp.y*1.4+zcol*1.27);
   float zfine=sin((zp.x+wobble)*210.0)*.031+sin((zp.x+wobble*.71)*57.0)*.084;
   float board=.87+.22*fract(sin(zcol*23.47)*16743.3);
   diffuseColor.rgb*=mix(.43,board+zfine,zj);
   float brace=1.-smoothstep(.033,.068,min(abs(zp.y-.60),abs(zp.y-2.37)));
   float strap=brace*smoothstep(.11,.17,zp.x)*(1.-smoothstep(2.43,2.52,zp.x));
   float seam=1.-smoothstep(.009,.023,abs(zp.x-1.325));
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.054,.058,.051),max(strap*.89,seam*.86));
  `);
 };
 door.material=next;
 return {source:door.name,originalBounds:[a.min.toArray(),a.max.toArray()],originalMeshRetained:true,geometryChanged:false};
}

export function addZipEntryJambs({d,t}){
 const oak=C('#514438'),rock=C('#938570'),stone=C('#a19278');
 const box=(m,x,y,z,w,h,k,c)=>d.box(m,w,h,k,x,y,z,c,t);
 for(const s of [-1,1]){
  const x=s*1.58;
  d.add('limestone',prism([[x-.20,.024],[x+.20,.024],[x+.173,1.10],[x+.138,3.077],[x-.142,3.077],[x-.172,1.10]],-.073,.392),rock,t,.023);
  for(let j=0;j<7;j++)
   box('limestone',x,.253+j*.395,.277,.37-j*.010,.343,.255,tone(stone,j*631+s*91));
  box('limestone',x,.123,.255,.475,.249,.44,stone);
 }
 d.add('oak',prism([[-1.838,3.020],[1.819,3.020],[1.761,3.275],[-1.773,3.282]],.043,.503),oak,t,.020);
 return {jambs:2,originalDoorWidth:2.65,openJambSpan:2.76,lowestHeader:3.02,changedWalkway:false};
}
