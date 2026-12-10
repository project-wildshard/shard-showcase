import * as T from 'three';
import {drafter,surf} from './rebuilt-block.mjs';
import {chippedCorners,fitStoneToGround} from './market-aprons.mjs';
const rnd=k=>{const a=Math.sin(k*81.013+.213)*40754.736;return a-Math.floor(a);};
const C=s=>new T.Color(s);
const west=[1.64,2.997],east=[3.004,6.08];
const pale=C('#9e9278'),earth=C('#827864'),grit=C('#766f5f');
const width=x=>3.50+1.37*T.MathUtils.smoothstep(x,2.2,6.08);

export function fitEastRoadSeam({scene,floorY,floorEast}){
 const d=drafter(),root=new T.Group(),proof=[],cache=new Map();
 root.name='Fitted road flint at the exact East terrain join';
 const read=(x,z)=>{
  if(x<west[0]-.37||x>east[1]+.38||Math.abs(z)>5)return null;
  const k=x.toFixed(4)+'/'+z.toFixed(4);
  if(!cache.has(k)){
   const h=(x<3?floorY:floorEast)(x,z);
   cache.set(k,h!==null&&h>=-.08&&h<=.16?h:null);
  }
  return cache.get(k);
 };
 for(const z of [-3.22,-2.17,-1.12,0,1.12,2.17,3.22]){
  const w=read(2.996,z),e=read(3.005,z);
  if(w===null||e===null||Math.abs(w-e)>.081)throw Error('Source East road join changed at '+z);
  proof.push({z,westHeight:w,eastHeight:e,gap:Math.abs(w-e)});
 }
 const warp=(x,z)=>{
  const k=(x<3?1-T.MathUtils.smoothstep(x,west[0],2.48):T.MathUtils.smoothstep(x,4.93,east[1]));
  return [x+k*(.22*Math.sin(z*1.33)+.109*Math.cos(z*2.14)),z];
 };
 const beds=(bounds,flip)=>{
  const [x0,x1]=bounds;let placed=0,cells=0,edge=0,skipped=0;
  for(let x=x0,j=0;x<x1-.013;j++){
   const k=flip*853+j*477,len=.24+.19*rnd(k),end=Math.min(x1,x+len),mid=(x+end)/2;
   const wa=width(x),wb=width(end),W=Math.min(wa,wb),from=-W+.060,to=W-.058;
   let z=from;
   for(let n=0;z<to-.018;n++){
    const q=k+n*715,ln=.26+.27*rnd(q)+(n===0&&j%2?.17:0),b=Math.min(to,z+ln);
    const [za,zb]=[z,b],shape=[[x,za],[end,za],[x,zb],[end,zb]].map(([u,v])=>warp(u,v)),support=shape.map(([s,t])=>read(s,t));
    if(support.some(y=>y===null)||Math.max(...support)-Math.min(...support)>.060){skipped++;z=b;continue;}
    const mortar=earth.clone().lerp(grit,.15+.21*rnd(q+57));
    d.add('road',surf(shape.flatMap(([a,b],i)=>[a,support[i]+.010,b]),[0,2,1,1,2,3]),mortar,null,.015);cells++;
    const fringe=1-T.MathUtils.smoothstep(Math.abs((za+zb)/2),W-.65,W);
    const tone=pale.clone().lerp(earth,.20+(1-fringe)*.19+.29*rnd(q+31)).multiplyScalar(.92+.14*rnd(q+79));
    if(end-x>.105&&b-z>.088&&fitStoneToGround(d,chippedCorners(x+.011,end-.012,za+.011,zb-.011,q).map(([u,v])=>warp(u,v)),read,.020+.009*rnd(q+23),tone,q,'road'))placed++;
    z=b;
   }
   // Short ashlar verge ends make the verge flare legible, without a border
   // rail or new floor shape. The stones follow the existing surface.
   for(const s of [-1,1]){
    const b0=W-.035,b1=W+.065;
    if(b1<=5&&end-x>.117&&fitStoneToGround(d,chippedCorners(x+.012,end-.011,s>0?b0:-b1,s>0?b1:-b0,k+s).map(([u,v])=>warp(u,v)),
     read,.021+.011*rnd(k+s),earth.clone().lerp(pale,.25+.22*rnd(k+s*7)),k+s,'limestone'))edge++;
   }
   x=end;
  }
  return {placed,cells,edge,skipped,span:x1-x0};
 };
 const westTiles=beds(west,0),eastTiles=beds(east,1);
 // Join the visible painted cutoff itself, picking the real datum on each
 // side. These tiny surface triangles have no connection to the navmesh.
 for(let j=0;j<=60;j++){
  const a=(j/61-.5)*width(3)*2,b=((j+1)/61-.5)*width(3)*2;
  const coords=[[2.992,a],[3.009,a],[2.992,b],[3.009,b]];
  const support=coords.map(([x,z])=>read(x,z));
  if(support.some(y=>y===null)||Math.max(...support)-Math.min(...support)>.081)throw Error('Green East seam no longer on supported floor');
  d.add('road',surf(coords.flatMap(([x,z],j)=>[x,support[j]+.013,z]),[0,2,1,1,2,3]),earth.clone().lerp(pale,.09+.15*rnd(j)),null,.014);
 }
 if(westTiles.placed<60||eastTiles.placed<125||westTiles.skipped>28||eastTiles.skipped>35)throw Error('Incomplete original East footway join '+JSON.stringify([westTiles,eastTiles]));
 const batches=d.attach(root);scene.add(root);
 return {westTiles,eastTiles,proof,seamSpans:61,batches,maxVisibleRaise:.034,visualOnly:true,nativeRoadChanged:false,nativeCollisionChanged:false};
}
