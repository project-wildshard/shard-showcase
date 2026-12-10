import * as T from 'three';
import {drafter,prism,surf} from './rebuilt-block.mjs';
import {chippedCorners,fitStoneToGround} from './market-aprons.mjs';
import {dyeNorthWestCorner} from './park-workroom-corners.mjs';

const bands=[
 {id:'Cloth Court north',x:[-126.57,-112.40],face:20.4,depth:4.07,seed:412,
  tones:['#9e937b','#737063','#91896f']},
 {id:'Dyers north turn',x:[-112.40,-104.73],face:19.4,depth:1.49,min:17.92,seed:731,
  tones:['#a2957b','#786f60','#8e836d']},
];
const C=x=>new T.Color(x);
const rnd=k=>{const s=Math.sin(k*71.9+1.793)*43216.131;return s-Math.floor(s);};
const lerp=T.MathUtils.lerp;
export function clothApronProfile(b,x){
 const f=(x-b.x[0])/(b.x[1]-b.x[0]),fade=T.MathUtils.smoothstep(f,0,.13)*(1-T.MathUtils.smoothstep(f,.81,1));
 const near=b.face-.054-.041*Math.sin(x*1.31);
 const far=Math.max(b.min??-Infinity,b.face-b.depth*(.68+.32*fade+.055*Math.sin(x*.83)));
 const run=near-.70-.08*Math.sin(x*1.15);
 return {near,far,run};
}
function clayAndStone(d,floorY,b){
 const [stone,mortar,grit]=b.tones.map(C);
 const yAt=(x,z)=>{
  const y=floorY(x,z);
  return y!==null&&y>=-.063&&y<=.225?y:null;
 };
 let flags=0,runoff=0,skipped=0,bed=0;
 const supports=[];
 for(let x=b.x[0],i=0;x<b.x[1]-.092;i++){
  const h=b.seed*127+i*193,xx=Math.min(b.x[1],x+.32+.46*rnd(h)),m=(x+xx)/2,{near,far,run}=clothApronProfile(b,m);
  const strips=[[far,run-.13,false],[run-.13,run+.13,true],[run+.13,near,false]];
  for(const [j,[a,z1,gutter]] of strips.entries()){
   for(let z=a,k=0;z<z1-.089;k++){
    const seed=h+j*741+k*171,z2=Math.min(z1,z+(gutter?.26:.29+.43*rnd(seed+19))),lo=x+.014,hi=xx-.011,za=z+.010,zb=z2-.009;
    if(hi-lo<.074||zb-za<.074){z=z2;continue;}
    const poly=[[lo,za],[hi,za],[lo,zb],[hi,zb]],at=poly.map(p=>yAt(...p));
    if(at.some(y=>y===null)||Math.max(...at)-Math.min(...at)>.062){skipped++;z=z2;continue;}
    const tone=stone.clone().lerp(grit,.13+.46*rnd(seed+19)).lerp(mortar,gutter?.31:.08).multiplyScalar(.78+.38*rnd(seed+84));
    // The dark mortar bed sits below the visible flags and tapers with the yard.
    d.add('road',surf(poly.flatMap(([x,z],q)=>[x,at[q]+.028,z]),[0,2,1,1,2,3]),mortar.clone().multiplyScalar(.86+.26*rnd(seed)),null,.016);
    bed++;
    const ht=(gutter?.042:.054)+.013*rnd(seed+43);
    if(fitStoneToGround(d,chippedCorners(lo,hi,za,zb,seed),yAt,ht,tone,seed,gutter?'limestone':'road')){
     if(gutter)runoff++;else flags++;
     if(i%3===0&&k===0)supports.push([m,yAt(m,(za+zb)*.5),(za+zb)*.5]);
    }else skipped++;
    z=z2;
   }
  }
  x=xx;
 }
 if(flags<(b.min?26:38)||runoff<8||supports.some(q=>q[1]===null))throw Error('Insufficient Cloth approach mesh '+[b.id,flags,runoff,skipped]);
 return {id:b.id,flags,runoff,skipped,bed,supports,maxRenderLift:.071};
}
const curbPlans=[
 {id:'Cloth north west footing',x:[-126.56,-120.80],z:20.4,seed:413,height:.72,color:'#8d8067'},
 {id:'Cloth north east footing',x:[-118.17,-112.50],z:20.4,seed:714,height:.72,color:'#8d8067'},
 {id:'Dyers north footing',x:[-111.10,-106.89],z:19.4,seed:876,height:.66,color:'#948671'},
 {id:'Dyers north return footing',x:[-104.06,-102.35],z:19.4,seed:921,height:.59,color:'#948671'},
];
function batteredWall(d,p,floorY){
 const t=new T.Matrix4().makeRotationY(Math.PI).setPosition(0,0,p.z),stone=C(p.color),dark=C('#5f5b4d');
 const bound=[...p.x].map(x=>-x).reverse();
 const foot=(x)=>floorY(-x,p.z-.148),fitting=[];
 let count=0;
 for(let x=bound[0],j=0;x<bound[1]-.07;j++){
  const k=p.seed*289+j*77,right=Math.min(bound[1],x+.51+.30*rnd(k));
  const lo=foot(x+.021),hi=foot(right-.021);
  if(lo===null||hi===null||Math.max(lo,hi)>.23||Math.abs(lo-hi)>.055)throw Error('Cloth foundation lost support');
  const y=Math.min(lo,hi)-.007,v=(lo+hi)/2+ p.height;
  const width=right-x,m=(x+right)/2;
  const front=.079+.046*rnd(k+9);
  // The bottom is wider than the wall, but each sloped top goes back to it.
  const A=[x+.010,y,front], B=[right-.014,y,front*.98], D=[x+.030,v-.12,.061], E=[right-.023,v-.12,.066];
  const U=[x+.027,v,.006],V=[right-.023,v,.006];
  d.add('limestone',surf([...A,...B,...D,...E,...U,...V],[0,1,2,1,3,2,2,3,4,3,5,4]),stone.clone().lerp(dark,.17+.23*rnd(k+47)).multiplyScalar(.82+.26*rnd(k+4)),t,.021);
  d.add('limestone',prism([[x,y],[right,y],[right,v-.13],[x,v-.13]],.019,.055),dark.clone().lerp(stone,.38),t,.021);
  count++;
  fitting.push([-m,lo,p.z-.148]);
  x=right+.014;
 }
 if(count<2)throw Error('No fitted Cloth plinth '+p.id);
 return {id:p.id,pieces:count,ground:fitting,protectedDoor:true,maxProjection:.125};
}
function turnCourtFooting(d,lot){
 const shape=dyeNorthWestCorner(lot),c=C('#887960'),{point}=shape;
 const q=(i,y,z)=>point(i,y,z);
 for(let i=0;i<3;i++){
  const a=i/3,b=(i+1)/3;
  d.add('limestone',surf([...q(a,0,.081),...q(b,0,.081),...q(a,.49,.071),...q(b,.49,.071),
   ...q(a,.64,.00),...q(b,.64,.00)],[0,2,1,1,2,3,2,4,3,3,4,5]),c.clone().multiplyScalar(.88+i*.063),null,.024);
 }
 return {publicGapMinimum:.68,lot:28,courses:3,maxProjection:.081};
}
const earthGLSL=`
varying vec3 ccWorld;
float ccHash(vec2 p){
 vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1071,.0943));q+=dot(q,q.yzx+27.1);
 return fract((q.x+q.y)*q.z);
}
float ccNoise(vec2 p){
 vec2 a=floor(p),b=fract(p);b=b*b*(3.-2.*b);
 return mix(mix(ccHash(a),ccHash(a+vec2(1,0)),b.x),mix(ccHash(a+vec2(0,1)),ccHash(a+1.),b.x),b.y);
}
`;
const earthColor=`
 vec2 ccP=ccWorld.xz;
 float ccClumps=ccNoise(ccP*.89),ccCrumb=ccNoise(ccP*27.31),ccMarks=ccNoise(ccP*5.47+6.1);
 float ccWest=smoothstep(-127.45,-125.92,ccP.x);
 float ccEast=1.-smoothstep(-105.2,-102.91,ccP.x);
 float ccNorth=smoothstep(14.85,17.17,ccP.y+.71*(ccClumps-.5));
 float ccSouth=1.-smoothstep(20.39,21.44,ccP.y);
 float ccBlend=ccWest*ccEast*ccNorth*ccSouth*(1.-smoothstep(.171,.241,ccWorld.y));
 float ccWall=mix(20.4,19.4,smoothstep(-112.55,-111.95,ccP.x));
 float ccShade=1.-smoothstep(.07,.78,abs(ccP.y-ccWall));
 float ccScatter=smoothstep(.65,.82,ccCrumb)*(.37+.58*ccMarks);
 vec3 ccDry=mix(vec3(.181,.164,.129),vec3(.359,.327,.249),ccClumps*.46+ccMarks*.54);
 vec3 ccStone=mix(vec3(.21,.216,.185),vec3(.44,.41,.336),ccMarks);
 vec3 ccGrit=mix(ccDry,ccStone,ccScatter)*(.88+.24*ccCrumb-.19*ccShade);
 diffuseColor.rgb=mix(diffuseColor.rgb,ccGrit,ccBlend*.91);
`;
function blendTowpath(base){
 const o=base?.getObjectByName('source_ground_plane_and_added_circulation'),a=o?.material;
 if(!o?.isMesh||!a?.isMeshStandardMaterial)throw Error('Missing Cloth ground donor');
 const m=a.clone();
 m.name=a.name+' · Cloth Court grit and contact shade';
 m.customProgramCacheKey=()=>a.customProgramCacheKey()+'|cloth-court-ground-join-v1';
 m.onBeforeCompile=(s,r)=>{
  a.onBeforeCompile.call(a,s,r);
  s.vertexShader='varying vec3 ccWorld;\n'+s.vertexShader.replace('#include <worldpos_vertex>',
   '#include <worldpos_vertex>\n ccWorld=(modelMatrix*vec4(transformed,1.)).xyz;');
  s.fragmentShader=earthGLSL+s.fragmentShader.replace('#include <alphamap_fragment>',earthColor+'\n#include <alphamap_fragment>');
 };
 o.material=m;return o.name;
}
export function joinClothCourtGround({scene,base,lots,floorY}){
 if(lots[26].x0!==-127||lots[26].z0!==20||lots[27].x0!==-112||lots[27].z0!==19)throw Error('Original Cloth lots changed');
 const d=drafter(),root=new T.Group();
 root.name='Cloth and Dyers footways set into battered wall bases';
 const aprons=bands.map(b=>clayAndStone(d,floorY,b));
 const plinths=curbPlans.map(p=>batteredWall(d,p,floorY)),corner=turnCourtFooting(d,lots[27]);
 const triangles=d.attach(root);scene.add(root);
 const blendedGround=blendTowpath(base);
 return {aprons,plinths,corner,triangles,blendedGround,geometryAdded:true,nativeGeometryChanged:false,nativeCollisionChanged:false};
}
