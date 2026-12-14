import {arrivalSurface} from './arrival-walk.mjs';
import {watercourtSurface,watercourtStep,canUseSluice} from './watercourt-walk.mjs';

// Inputs and measured render seats, not teleport points. Use stock movement
// and the stock Watercourt bridge/ramp sampler through the whole sequence.
const route=Object.freeze([
 [-76.4,.40],[-61.7,.31],[-49.0,.52],[-40.25,1.12],[-37.81,2.67],
 [-37.53,5.1],[-37.16,8.5],[-36.73,16.0],[-36.49,22.65],[-36.50,32.0],
 [-37.27,34.02],[-41.04,34.02],[-41.38,32.65],[-41.59,29.86],
 [-41.58,26.25],[-42.35,25.92],[-44.77,25.92],[-45.19,27.83],
]);
const goals=Object.freeze([
 {k:0,aim:[-35.0,5.4,.10],f:65},
 {k:2,aim:[-34.2,6.1,.12],f:66},
 {k:4,aim:[-33.88,5.18,1.2],f:66},
 {k:5,aim:[-34.23,2.6,12.3],f:65},
 {k:7,aim:[-37.92,2.64,32.8],f:64},
 {k:10,aim:[-44.15,1.45,32.63],f:66},
 {k:12,aim:[-42.51,2.10,24.9],f:62},
 {k:15,aim:[-48.0,1.55,25.9],f:66},
 {k:17,aim:[-47.58,1.89,27.0],f:66},
]);
function smooth(t){return t*t*(3-2*t);}
export function planWestCivicWatercourse(floorY){
 if(typeof floorY!=='function')throw new TypeError('Expected the staged ground sampler');
 const surface=(x,z)=>watercourtSurface(x,z,floorY,true)??arrivalSurface(x,z,floorY);
 const first=route[0],start=surface(...first);
 if(start===null)throw Error('Native Main Street starting point is missing');
 const states=[{x:first[0],z:first[1],y:start,yaw:Math.PI/2,pitch:0}],knots=[0];
 let probes=0,stalled=0,length=0;
 for(const [i,[x,z]] of route.slice(1).entries()){
  const [x0,z0]=route[i],count=Math.ceil(Math.hypot(x-x0,z-z0)/.07);
  for(let s=0;s<=count;s++){
   const u=x0+(x-x0)*s/count,v=z0+(z-z0)*s/count;
   if(surface(u,v)===null)throw Error('Native route is not open at '+[u,v].map(n=>n.toFixed(2)));
   probes++;
  }
  let steps=0;
  while(Math.hypot(x-states.at(-1).x,z-states.at(-1).z)>.075){
   const old=states.at(-1),intended=Math.atan2(x-old.x,z-old.z),
    delta=Math.atan2(Math.sin(intended-old.yaw),Math.cos(intended-old.yaw));
   const next=watercourtStep(old,{forward:true,dx:delta/.0042},.025,floorY,true,true),
    span=Math.hypot(next.x-old.x,next.y-old.y,next.z-old.z);
   if(span>.31)throw Error('Continuity error: walking solver moved too far');
   if(span<.001)stalled++;
   states.push(next);length+=span;
   if(++steps>260)throw Error('Native movement cannot reach '+[x,z]);
  }
  knots.push(states.length-1);
 }
 if(stalled||!canUseSluice(states.at(-1),true))throw Error('Native walk must reach a usable sluice position without stalls');
 const camera=index=>{
  if(index<0||index>=states.length||!Number.isInteger(index))throw RangeError('Unknown route sample');
  const p=states[index],q=Math.max(0,goals.findIndex(g=>knots[g.k]>=index)-1),
    a=goals[q],b=goals[q+1],t=smooth(Math.min(1,Math.max(0,(index-knots[a.k])/(knots[b.k]-knots[a.k]))));
  let aim=a.aim.map((n,i)=>n+(b.aim[i]-n)*t);
  // The existing entrance is 1.96 m wide. Lead the camera through the
  // center of the doorway from the north bank before looking inside,
  // instead of aiming through the adjacent wall during the turn.
  if(index>=knots[12]&&index<=knots[15]){
   const inT=smooth(Math.min(1,(index-knots[12])/Math.max(1,(knots[13]-knots[12])*.83)));
   const outT=smooth(Math.min(1,Math.max(0,(26.50-p.z)/.54)));
   const portalAim=[-42.09,2.03,25.89],q=inT*(1-outT);
   aim=aim.map((n,i)=>n+(portalAim[i]-n)*q);
  }
  const eye=[p.x,p.y+1.68+.016*Math.sin(index*.23),p.z];
  return {eye,aim,fov:a.f+(b.f-a.f)*t};
 };
 return {camera,states,knots,proof:{nativeFloorSamples:probes,nativePlayerSteps:states.length-1,stalledSteps:stalled,
  traveledMeters:+length.toFixed(2),sluiceReach:true,notTeleported:true,starts:'Main Street',ends:'Pump House'}};
}
export function compareWestCivicWatercourse(floorY){
 const path=planWestCivicWatercourse(floorY);
 return {toggle:()=>{},receipt:{...path.proof,views:goals.map(g=>path.camera(path.knots[g.k]))}};
}
