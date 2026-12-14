// One geography-selected field site per 8 km cell. Site IDs belong to the
// seed/cell, not load order, viewport or browser storage.
import {groundAtWalk,land,hash,SEED,WATER} from './world.mjs';
export const SURVEY_CELL=8192;
const cache=new Map();
const motifs=['Glacial Cairn','Wind Lance','Fen Compass','Rift Needle'];
const colourNames=['Ash','Fallow','Tarn','Silt','Cinder','Gale','Clove','Glass','Dawn','Hearth','Copper','Fern','Shale','Wick','Sable','Halo'];
export const surveyDistance=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
const protectedSites=[[-17562,16165],[-19124,-10205],[-18960,-9450],[24865,-16645],
 [22851,6996],[31314,12082],[-1005,17770],[-400,-16680],[9912,8100]];
function permitted(x,z){
 return Math.hypot(x,z)>9700&&protectedSites.every(([a,b])=>Math.hypot(x-a,z-b)>2350);
}
export function surveySite(ix,iz){
 const label=ix+':'+iz;
 if(cache.has(label))return cache.get(label);
 let best=null;
 for(let i=0;i<36;i++){
  const r=1+(i%6),c=1+(i/6|0),h=(slot)=>hash(ix*37+i,iz*41,SEED+95900+slot);
  const x=Math.round((ix+(r-0.45+h(2)*.67)/7)*SURVEY_CELL),z=Math.round((iz+(c-.45+h(3)*.67)/7)*SURVEY_CELL);
  if(!permitted(x,z))continue;
  const q=land(x,z);
  if(q.macro?.weight<.81||!q.macro||q.y<WATER+9||q.y>390)continue;
  const y=groundAtWalk(x,z),edges=[];
  for(let j=0;j<8;j++){const a=j*Math.PI/4;edges.push(groundAtWalk(x+12.0*Math.cos(a),z+12.0*Math.sin(a)));}
  const grades=edges.map(h=>Math.abs(h-y)/12),worst=Math.max(...grades);
  if(worst>.51||edges.some(y=>y<WATER+5.5))continue;
  const score=(.51-worst)*1.9+h(8)*.35;
  if(!best||score>best.score){
   const id='survey:'+label,kind=q.macro.kind;
   best={id,x,z,y,kind,name:colourNames[Math.floor(h(9)*colourNames.length)]+' '+motifs[kind],
     score,angle:h(10)*Math.PI*2};
  }
 }
 if(cache.size>=90)cache.delete(cache.keys().next().value);
 cache.set(label,best);return best;
}
export function localSurveySite(x,z,r=840){
 const X=Math.floor(x/SURVEY_CELL),Z=Math.floor(z/SURVEY_CELL);
 let nearest=null,min=r;
 for(let j=Z-1;j<=Z+1;j++)for(let i=X-1;i<=X+1;i++){
  // Short-circuit cells that cannot contain a station within the query.
  if(x<i*SURVEY_CELL-r||x>(i+1)*SURVEY_CELL+r||z<j*SURVEY_CELL-r||z>(j+1)*SURVEY_CELL+r)continue;
  const s=surveySite(i,j);if(!s)continue;
  const d=Math.hypot(s.x-x,s.z-z);if(d<min){nearest=s;min=d;}
 }
 return nearest;
}
export const canSurvey=(site,x,z,y)=>!!site&&Math.hypot(x-site.x,z-site.z)<3.2&&Math.abs(y-site.y)<2.3;
export function surveyEntry(code){
 const cells={glacial:[12,17],dune:[5,-11],fen:[8,6],rift:[-7,-9]};
 const k=cells[code];if(!k)return null;
 const s=surveySite(...k);
 if(!s)return null;
 let best=null;
 for(let j=0;j<16;j++){
  const a=j*Math.PI/8,dx=Math.sin(a),dz=Math.cos(a);let max=0,prev=s.y;
  for(let r=1;r<=32;r++){const y=groundAtWalk(s.x-dx*r,s.z-dz*r);max=Math.max(max,Math.abs(y-prev));prev=y;}
  if(!best||max<best.max)best={x:s.x-dx*32,z:s.z-dz*32,yaw:a,pitch:.016,max};
 }
 return best;
}

// Return only navigable traces inside the visible atlas viewport. The
// queried neighborhood stays bounded even at the widest map zoom.
export function chartedSurveySites({x,z,span,width,height},known=[],cap=9){
 if(![x,z,span,width,height].every(Number.isFinite)||span<=0||width<=0||height<=0)return [];
 const prior=new Set(known.map(s=>s.id)),out=[];
 const U=span*.491,V=span*height/width*.483;
 const X=Math.floor(x/SURVEY_CELL),Z=Math.floor(z/SURVEY_CELL);
 for(let j=Z-2;j<=Z+2;j++)for(let i=X-2;i<=X+2;i++){
  if(i*SURVEY_CELL>x+U||(i+1)*SURVEY_CELL<x-U||j*SURVEY_CELL>z+V||(j+1)*SURVEY_CELL<z-V)continue;
  const s=surveySite(i,j);
  if(!s||prior.has(s.id)||Math.abs(s.x-x)>U||Math.abs(s.z-z)>V)continue;
  out.push({id:s.id,x:s.x,z:s.z,name:'Unsurveyed field trace',distance:Math.hypot(s.x-x,s.z-z),unrecorded:true});
 }
 return out.sort((a,b)=>a.distance-b.distance||a.id.localeCompare(b.id)).slice(0,Math.max(0,Math.min(12,cap)));
}
