import {geomorphKey} from './continental-warp.mjs';
// The outer world is a seeded mosaic, not extensions of one river corridor.
// Each geological cell can be sampled without allocating any map or reading
// neighbour state. 3x3 feature candidates are enough with bounded jitter.
export const CONTINENT_CELL=6144;
export const outerNames=['Highfold Peaks','Coralglass Dunes','Reedwater Fens','Sable Rift'];
const clip=t=>Math.max(0,Math.min(1,t));
const sm=(a,b,t)=>{const q=clip((t-a)/(b-a));return q*q*(3-2*q);};
const mix=(a,b,t)=>a+(b-a)*t;
const G=801527;
function feature(i,j,H){
 const s=H(i,j,G+101),a=H(i,j,G+102)*Math.PI*2;
 return {
  x:(i+.5+(H(i,j,G+107)-.5)*.49)*CONTINENT_CELL,
  z:(j+.5+(H(i,j,G+109)-.5)*.49)*CONTINENT_CELL,
  type:Math.floor(4*s),s,ca:Math.cos(a),sa:Math.sin(a)
 };
}
export function lockedProvince(x,z){
 // Protect established provinces and landmarks while introducing a wider map.
 let k=0;
 if(Math.abs(x)<6600&&Math.abs(z)<6500)k=(1-sm(.72,1,Math.max(Math.abs(x)/6600,Math.abs(z)/6500)));
 if(x>5650&&x<14600&&z>4500&&z<11900)k=Math.max(k,1-sm(.84,1,Math.max(Math.abs(x-10125)/4475,Math.abs(z-8200)/3700)));
 if(Math.abs(x)<6800&&Math.abs(z)>9500&&Math.abs(z)<24400)k=Math.max(k,1-sm(.72,1,Math.hypot(x/6800,(Math.abs(z)-16950)/7450)));
 return k;
}
function shape(f,x,z,N,waterway,uncharted){
 const x0=x-f.x,z0=z-f.z,u=x0*f.ca+z0*f.sa,v=-x0*f.sa+z0*f.ca;
 const crumb=N(x*.0069-10,z*.0069-73,G+217)-.5;
 const macro=N(x*.00077+47,z*.00077-26,G+211);
 const warp=(N(x*.00153+179,z*.00184-13,G+231)-.5);
 const crease=1-Math.abs(macro*2-1);
 if(f.type===0){
  const crest=1.-Math.abs(N(x*.0022+61,z*.0021-14,G+233)*2.-1.);
  const axis=v+270*Math.sin(u*.00123+f.s*61)+230*warp;
  const backbone=Math.exp(-axis*axis/1440000);
  const elevation=35+Math.pow(crease,.67)*113+backbone*(95+207*crest**1.2)+19*crumb;
  const scree=elevation-WATER_FLOOR*waterway;
  return [scree,.26+macro*.31];
 }
 if(f.type===1){
  const bands=u*.0062+.77*Math.sin(v*.00157+6*f.s)+.92*warp;
  const lee=(Math.sin(bands)+1.)*.5;
  const dune=11+34*Math.pow(lee,2.1)+82*macro**2+7.4*crumb;
  return [dune-waterway*11,.032+macro*.11];
 }
 if(f.type===2){
  const basin=macro*.61+N(x*.00031-100,z*.00039-317,G+241)*.39;
  const peatStep=sm(.32,.61,basin);
  const rill=6.3*Math.pow(crease,2);
  const winding=u+399*Math.sin(v*.00162+f.s*10.7)+219*Math.sin(v*.0034-11.8*f.s)+240*warp;
  const alders=45+35*N(u*.0017-42.6,v*.00231+13.5,G+243);
  const channels=(1-sm(.52,1.65,Math.abs(winding)/alders))*(10+14*peatStep)*uncharted;
  return [-13+46*peatStep+rill+4*crumb-waterway*13-channels,.69+sm(.27,.54,basin)*.23];
 }
 const slip=u+350*Math.sin(v*.0011+f.s*9.4)+160*warp;
 const scarp=sm(-220,-30,slip),canal=Math.exp(-((slip-38)**2)/19500);
 const fractured=37+84*scarp+64*(crease**2)+61*macro+10*crumb;
 const bench=fractured/21,step=21*(Math.floor(bench)+sm(.28,.72,bench-Math.floor(bench)));
 return [step-(36+39*scarp)*canal-22*waterway+crumb*4.5+macro*6.5,.23+macro*.24];
}
const WATER_FLOOR=14;
const featureCaches=new WeakMap();
function cachedFeatures(X,Z,H){
 let map=featureCaches.get(H);
 if(!map){map=new Map();featureCaches.set(H,map);}
 const key=X+':'+Z;
 let sites=map.get(key);
 if(sites)return sites;
 sites=[];
 for(let j=Z-1;j<=Z+1;j++)for(let i=X-1;i<=X+1;i++){const f=feature(i,j,H);f.order=sites.length;sites.push(f);}
 if(map.size>=64)map.delete(map.keys().next().value);
 map.set(key,sites);
 return sites;
}
export function continent(x,z,y,oldWet,H,N){
 const k=lockedProvince(x,z);
 if(k>=1)return null;
 const warp=geomorphKey(x,z,N),X=Math.floor(warp.x/CONTINENT_CELL),Z=Math.floor(warp.z/CONTINENT_CELL);
 // First rank by squared distance. Spatial blending happens on distance
 // gaps rather than interval ownership, including at Voronoi triple points.
 const sites=cachedFeatures(X,Z,H);
 for(const f of sites){const a=warp.x-f.x,b=warp.z-f.z;f.d=a*a+b*b;}
 sites.sort((a,b)=>a.d-b.d||a.order-b.order);
 const r=Math.sqrt(sites[0].d),groove=1-sm(80,400,Math.sqrt(sites[1].d)-r);
 let weight=0,relief=0,moisture=0;const blend=[0,0,0,0];
 for(const f of sites){
  const gap=Math.sqrt(f.d)-r;if(gap>=1060)break;
  const w=1-sm(0,1060,gap),[h,m]=shape(f,x,z,N,groove,warp.m);
  weight+=w;relief+=h*w;moisture+=m*w;blend[f.type]+=w;
 }
 const kind=sites[0].type;
 return {y:mix(relief/weight,y,k),moisture:mix(moisture/weight,oldWet,k),kind,blend:blend.map(v=>v/weight),weight:1-k,part:sites[0].s,groove};
}
