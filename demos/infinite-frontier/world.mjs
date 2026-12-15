import {FROST_RIDGE_TILES} from './frostglass-seaward-ridge.mjs';
import {frostglassHeight,frostglassZone,frostglassSeat,FROST_STACKS,frostAxis} from './frostglass-inlet-field.mjs';
import {thunderHeight,thunderglassZone} from './thunderglass-basin-field.mjs';
import {emberBraidHeight,emberBraidZone} from './emberbraid-fan-field.mjs';
import {gradeHeadwaterTrail} from './morrowpine-headwater-trail-field.mjs';
import {shapeMorrowHeadwater} from './morrowpine-headwater-field.mjs';
import {cutFallbank} from './morrowpine-fallbank-field.mjs';
import {cutMorrowCascade} from './morrowpine-cascade-field.mjs';
import {morrowField,morrowZone} from './morrowpine-basin-field.mjs';
import {veilClimbGround} from './veilbreak-climb-field.mjs';
import {nacreHeight,nacreZone} from './nacre-sound-field.mjs';
import {shapeVeil,veilZone} from './veilbreak-field.mjs';
import {opalField,opalWaterAt} from './opal-terraces.mjs';
import {kestrelField} from './kestrel-gates.mjs';
import {glassArcHeight} from './glasscoil-volcanic-arc.mjs';
import {glassCoilHeight} from './glasscoil-caldera.mjs';
import {fernreachHeight} from './fernreach-fall-line.mjs';
import {saltglassIslandsHeight} from './saltglass-archipelago-field.mjs';
import {shapeSkyrime} from './skyrime-glacial-trough.mjs';
import {ivoryGorgeProfile} from './ivory-gorge-field.mjs';
import {cinderBasinHeight} from './cinder-basin-field.mjs';
import {floodedStillreed} from './stillreed-floodplain.mjs';
import {russetRelief} from './russet-escarpment-field.mjs';
import {ochreFoldWeight} from './ochre-fold-field.mjs';
import {rainwoodTrailDistance} from './rainwood-trail-math.mjs';
import {brasswaterField} from './brasswater-basin.mjs';
import {continent} from './continental-field.mjs';
import {regionalRelief} from "./regional-relief.mjs";
// All inputs are absolute metre coordinates, independent of scene origin,
// drawing tessellation and load order. No old town geometry is used.
export const TILE=256, WATER=7, SEED=9275173, NEAR=64, MID=32, FAR=16, RADIUS=5;
export const SPAWN={x:-285,z:-425,yaw:1.02,pitch:-.17};
export const mix=(a,b,t)=>a+(b-a)*t,clip=(t,a=0,b=1)=>Math.max(a,Math.min(b,t));
const smooth=(a,b,t)=>{const u=clip((t-a)/(b-a));return u*u*(3-2*u);};
export function hash(x,z,s=SEED){
 let h=(Math.imul(x|0,374761393)+Math.imul(z|0,668265263)+Math.imul(s|0,700001))|0;
 h=Math.imul(h^(h>>>13),1274126177);return ((h^(h>>>16))>>>0)/4294967296;
}
export function noise(x,z,seed=SEED){
 const i=Math.floor(x),k=Math.floor(z),a=smooth(0,1,x-i),b=smooth(0,1,z-k);
 return mix(mix(hash(i,k,seed),hash(i+1,k,seed),a),mix(hash(i,k+1,seed),hash(i+1,k+1,seed),a),b);
}
const fb=(x,z)=>noise(x,z)*.57+noise(x*2.11+31,z*2.11-36,SEED+11)*.27+noise(x*4.65-13,z*4.65+83,SEED+21)*.11+noise(x*9.7,z*9.7,SEED+37)*.05;
export function riverX(z){return 42+169*Math.sin((z+286)*.0021)+66*Math.sin(z*.0061)+116*(noise(7,z*.00071,SEED+2)-.5);}
export function land(x,z){
 const spine=riverX(z),d=Math.abs(x-spine),width=23+15*noise(10,z*.004,SEED+7);
 const moisture=fb(x*.00081+53,z*.00081-144);
 const escarp=fb(x*.00157+7,z*.00157+12),hills=fb(x*.0043-34,z*.0043+19);
 const east=spine+730+371*Math.sin(z*.00128),west=spine-640+201*Math.sin((z+78)*.00142);
 const belt=Math.max(Math.exp(-((x-east)**2)/245000),Math.exp(-((x-west)**2)/162000));
 const crag=1-Math.abs(1-2*fb(x*.0031+7,z*.0031+21));
 const crest=Math.pow(clip(.44*escarp+.56*crag),2.22);
 const above=8+210*crest*belt+31*hills+11*(noise(x*.013,z*.013)-.5);
 const levee=smooth(width*.79,width+26,d),low=-3.1+5.1*smooth(4,width,d)+1.2*(noise(x*.012,z*.012)-.5);
 const bank=5.0*Math.exp(-((d-width-7)**2)/870)*(1-.55*moisture);
 const primary=mix(low,above,levee)+bank;
 const local=regionalRelief(x,z,primary,noise),macro=continent(x,z,local,moisture,hash,noise);
 const desert=brasswaterField(x,z,macro?.y??local,noise),arcHeight=glassArcHeight(x,z,glassCoilHeight(x,z,fernreachHeight(x,z,saltglassIslandsHeight(x,z,ivoryGorgeProfile(x,z,shapeSkyrime(x,z,cinderBasinHeight(x,z,floodedStillreed(x,z,(desert?.y??macro?.y??local)+russetRelief(x,z,noise),noise),noise),noise),noise),noise),noise),noise),noise),otherY=gradeHeadwaterTrail(x,z,shapeMorrowHeadwater(x,z,cutFallbank(x,z,cutMorrowCascade(x,z,morrowField(x,z,nacreHeight(x,z,veilClimbGround(x,z,shapeVeil(x,z,opalField(x,z,kestrelField(x,z,arcHeight,noise),noise),noise)),noise),noise))))),y=frostglassHeight(x,z,thunderHeight(x,z,emberBraidHeight(x,z,otherY,noise),noise),noise);
 const saturation=desert?mix(macro?.moisture??moisture,.734,desert.w):macro?.moisture??moisture;
 const forest=d>width+15&&d<2100&&y<121&&moisture*.58+fb(x*.007,z*.007)*.42>.424;
 const canopy=macro&&macro.weight>.60?(y<154&&y>WATER+4&&saturation*.68+fb(x*.007,z*.007)*.32>.46+.23*macro.blend[1]):forest;
 return {y,d,forest:canopy&&frostglassZone(x,z)<.61&&thunderglassZone(x,z)<.68&&emberBraidZone(x,z)<.52&&morrowZone(x,z)<.55&&nacreZone(x,z)<.43&&veilZone(x,z)<.27&&!(desert?.w>.35)&&ochreFoldWeight(x,z)<.63,bank:width,moisture:saturation,ridge:belt,crag,macro,oasis:desert?.w??0,oasisShore:desert?.edge??3};
}
// Rendered tile edges, ground contact and normal samples reuse the same
// even-metre lattice. Cache its exact scalar heights, never a quantized
// estimate, and leave arbitrary positions on the original sampler.
const LATTICE_HEIGHT_LIMIT=114688,latticeHeight=new Map();
let latticeHeightHits=0,latticeHeightMisses=0;
export function height(x,z){
 if(!Number.isSafeInteger(x)||!Number.isSafeInteger(z)||x%2!==0||z%2!==0)return land(x,z).y;
 const key=x+':'+z,known=latticeHeight.get(key);
 if(known!==undefined){latticeHeightHits++;return known;}
 const y=land(x,z).y;latticeHeightMisses++;
 if(latticeHeight.size>=LATTICE_HEIGHT_LIMIT)
  latticeHeight.delete(latticeHeight.keys().next().value);
 latticeHeight.set(key,y);return y;
}
export const latticeHeightStats=()=>({samples:latticeHeight.size,limit:LATTICE_HEIGHT_LIMIT,hits:latticeHeightHits,misses:latticeHeightMisses});

// Odd samples on a fine chunk edge are interpolated between its even
// samples. At a coarse/fine interface both surfaces thus share the same line.
export function tileHeight(cx,cz,i,j,n){
 const x=(cx+i/n)*TILE,z=(cz+j/n)*TILE;
 if(n>FAR){
  const ratio=n/FAR;
  if((i===0||i===n)&&j%ratio!==0){
   const lo=Math.floor(j/ratio)*ratio;
   return mix(height(x,(cz+lo/n)*TILE),height(x,(cz+(lo+ratio)/n)*TILE),(j-lo)/ratio);
  }
  if((j===0||j===n)&&i%ratio!==0){
   const lo=Math.floor(i/ratio)*ratio;
   return mix(height((cx+lo/n)*TILE,z),height((cx+(lo+ratio)/n)*TILE,z),(i-lo)/ratio);
  }
 }
 return height(x,z);
}
// Match the triangles we actually draw, including shared-edge interpolation.
// Plant/stone roots must sit on this surface, not the continuous function
// under it: the two can differ across a steep river bank.
export function renderedHeight(cx,cz,x,z,n){
 const dx=clip((x/TILE-cx)*n,0,n),dz=clip((z/TILE-cz)*n,0,n);
 const i=Math.min(n-1,Math.floor(dx)),j=Math.min(n-1,Math.floor(dz)),u=dx-i,v=dz-j;
 const a=tileHeight(cx,cz,i,j,n),b=tileHeight(cx,cz,i+1,j,n),c=tileHeight(cx,cz,i,j+1,n),d=tileHeight(cx,cz,i+1,j+1,n);
 return u+v<=1?a+(b-a)*u+(c-a)*v:d+(c-d)*(1-u)+(b-d)*(1-v);
}
export function groundAtWalk(x,z){
 const cx=Math.floor(x/TILE),cz=Math.floor(z/TILE);
 return renderedHeight(cx,cz,x,z,NEAR);
}
const frostglassLodAnchors=[
 ...FROST_STACKS.map(s=>{const a=frostglassSeat(s.s,s.v+frostAxis(s.s));return {...a,range:Math.max(s.a,s.b)*.81};}),
 ...FROST_RIDGE_TILES.map(q=>({...frostglassSeat(q.s,q.v),range:q.range}))
];
export function windowPlan(x,z,aerial=false,authoredDetail=false){
 const cx=Math.floor(x/TILE),cz=Math.floor(z/TILE),out=[];
 for(let j=-RADIUS;j<=RADIUS;j++)for(let i=-RADIUS;i<=RADIUS;i++){
  const ring=Math.max(Math.abs(i),Math.abs(j)),X=cx+i,Z=cz+j;
  out.push({x:X,z:Z,n:aerial?(ring<=1?MID:FAR):(ring<=1?NEAR:ring<=2?MID:FAR),key:X+':'+Z,ring,d:i*i+j*j});
 }
 if(authoredDetail&&!aerial&&frostglassZone(x,z)>.54){
  const choices=[];
  for(const a of out){
   if(a.n>=NEAR)continue;
   const px=(a.x+.5)*TILE,pz=(a.z+.5)*TILE;
   const clear=Math.min(...frostglassLodAnchors.map(t=>Math.hypot(px-t.x,pz-t.z)-t.range));
   if(clear>125)continue;
   const dist=Math.hypot(px-x,pz-z);if(dist>1860)continue;
   choices.push({a,score:clear+dist*.074});
  }
  choices.sort((a,b)=>a.score-b.score||a.a.d-b.a.d);
  choices.slice(0,12).forEach(({a},i)=>{const n=i<7?48:32;if(n>a.n){a.n=n;a.hero=true;}});
 }
 return {cx,cz,tiles:out.sort((a,b)=>a.d-b.d)};
}
export function treeSeeds(cx,cz){
 const output=[];
 for(let j=0;j<6;j++)for(let i=0;i<6;i++){
  const X=cx*6+i,Z=cz*6+j;
  const x=(cx+(i+.08+.84*hash(X,Z,SEED+71))/6)*TILE,z=(cz+(j+.08+.84*hash(X,Z,SEED+72))/6)*TILE;
  if(opalWaterAt(x,z))continue;
  const p=land(x,z),s=3.1+6.2*hash(X,Z,SEED+73);
  const grade=Math.hypot(height(x+3,z)-p.y,height(x,z+3)-p.y);
  if(!p.forest||p.y<WATER+3||grade>2.65||hash(X,Z,SEED+74)<.20)continue;
  if(rainwoodTrailDistance(x,z)<5.2)continue;
  output.push({x,z,y:p.y,scale:s,kind:hash(X,Z,SEED+75)>.78?1:0,rot:hash(X,Z,SEED+76)*Math.PI*2});
 }
 return output;
}

export function move(state,input,seconds,surface=height,allow=()=>true){
 const dt=clip(seconds,0,.065),yaw=state.yaw,pitch=state.pitch;
 let x=state.x,z=state.z,y=state.y,vy=state.vy??0;
 const top=(a,b)=>Math.max(WATER-.8,surface(a,b)),under=top(x,z),grounded=y<=under+.04;
 const [a,b]=[+input.forward- +input.back,+input.right- +input.left];
 const n=Math.hypot(a,b)||1,speed=(input.fast?31:9.6)*(surface(x,z)<WATER?.44:1);
 const dx=(Math.sin(yaw)*a+Math.cos(yaw)*b)/n*speed*dt,dz=(Math.cos(yaw)*a-Math.sin(yaw)*b)/n*speed*dt;
 let g=under;
 if(top(x+dx,z)-g<=1.12&&allow(state,x+dx,z)){x+=dx;g=top(x,z);}
 if(top(x,z+dz)-g<=1.12&&allow(state,x,z+dz)){z+=dz;g=top(x,z);}
 if(input.jump&&grounded&&surface(x,z)>WATER)vy=5.6;
 vy-=16.8*dt;y+=vy*dt;
 if(y<=g){y=g;vy=0;}
 return {x,z,y,vy,yaw,pitch};
}
