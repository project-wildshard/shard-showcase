import {crownSeat} from './arc-crown-cirque.mjs';
import {buildCinderVapour} from './cinder-basin-vapour.mjs';
import {groundAtWalk,hash} from './world.mjs';
// Steam follows a ragged fault, offset from the lakeward slope, not a
// regular grid. These are rooted features shared by air and ground views.
const fields=[[-.185,.075,.91],[-.113,.049,.80],[-.081,-.073,1.15],[-.017,-.096,.92],[.044,-.052,.73],
 [.094,.043,1.38],[.154,.030,.91],[.211,.104,1.13],[.215,.166,.82],[.279,.179,1.24],
 [.328,.207,1.02],[.366,.243,.76],[.407,.246,1.04],[.442,.295,.75]];
const base=crownSeat(.09,.04);
export const crownSteamVisible=(x,z)=>Math.hypot(x-base.x,z-base.z)<4420;
export function crownSteamReviewSeat(){
 const p=crownSeat(-.441,.146);
 return {...p,yaw:Math.atan2(base.x-p.x,base.z-p.z),pitch:-.029};
}
export function crownSteamSources(){
 return fields.map(([u,v,sigma],i)=>{
  const p=crownSeat(u,v);return {...p,y:groundAtWalk(p.x,p.z),seed:i+80,size:1.35+sigma*.93,
   pace:.044+.029*hash(i,9,890663),plumeRise:62+48*sigma,drift:1.15+.53*sigma,opacity:1.08+.2*sigma};
 });
}
export function buildCrownSteamField(){
 const r=buildCinderVapour({sources:crownSteamSources(),origin:base,layers:10,visibleRange:[1600,4650],name:'Crown distant westbound steam'});
 return r;
}
