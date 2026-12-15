import {makeNacreTravellerKit,nacreKitNames} from './nacre-traveller-kits.mjs';
import * as T from 'three';
import {nacreSeat,nacreWalk} from './nacre-sound-field.mjs';
import {nacreMarketAllows,NACRE_SALT_MARKET} from './nacre-salt-market-field.mjs';
import {makeFrontierSurveyor} from './frontier-surveyor.mjs';
import {groundAtWalk} from './world.mjs';
const paths=[
 {center:-1575,run:31,side:-5.1,rate:.074,phase:1.38,scale:.94,ink:'#d79c73'},
 {center:-1542,run:28,side:5.6,rate:.081,phase:.16,scale:1.05,ink:'#9daab1'},
 {center:-1493,run:24,side:-5.9,rate:.089,phase:3.29,scale:.88,ink:'#d7b58a'},
 {center:-1559,run:0,side:-11.2,rate:0,phase:1.72,scale:1.0,ink:'#c2a77d'},
 {center:-1507,run:0,side:-13.8,rate:0,phase:2.44,scale:.98,ink:'#af8268'},
 {center:-1470,run:0,side:-11.4,rate:0,phase:.89,scale:.97,ink:'#91a59a'},
];
const lines=[
 'Salt Landing is downhill. Look for the copper roof and the skiff on the right.',
 'The chalk road runs past seven tents. Stop at the blue canopy if you want the tide ledger.',
 'Take the deeper V through the Narrows. Even the pale part is deep enough there.',
 'I left the latest tide reading on the brass ledger. Take a look before you sail.',
 'At Glass Beach, keep the diamond to your open-water side. Turn in after the outer posts.',
 'The afternoon winds come down the Sound. If you want a steady landing, ease off before you reach the posts.'
];
export const nacreTalkRange=4.25;
const lakeRoad=(s,v)=>nacreSeat(s,nacreWalk(s)+v);
export function nacreTravellerPoint(i,t){
 const a=paths[i],u=a.rate*t+a.phase,s=a.center+a.run*Math.sin(u),v=a.side+.43*Math.sin(t*.11+a.phase),p=lakeRoad(s,v);
 const speed=Math.abs(a.run*a.rate*Math.cos(u)),q=lakeRoad(s+(a.run?Math.sign(Math.cos(u)):0),v+(a.run?0:1));
 return {...p,y:groundAtWalk(p.x,p.z),yaw:Math.atan2(q.x-p.x,q.z-p.z),speed:a.run?speed:0};
}
export function nacreTravellersNear(x,z){return Math.hypot(x-NACRE_SALT_MARKET.x,z-NACRE_SALT_MARKET.z)<245;}
export function buildNacreRoadTravellers(){
 const root=new T.Group();root.name='Salt Market · coastal traders and travellers';
 const figures=paths.map((q,i)=>{
  const a=makeFrontierSurveyor(),paint=a.root.material.clone();paint.color.multiply(new T.Color(q.ink));
  a.root.material=paint;a.root.name=nacreKitNames[i];
  const kit=makeNacreTravellerKit(i);
  a.root.skeleton.getBoneByName('spine').add(kit.pack);
  if(kit.hat)a.root.skeleton.getBoneByName('head').add(kit.hat);
  a.root.scale.setScalar(q.scale);root.add(a.root);return {...a,paint,kit};
 });
 let clock=0,walking=0,visible=0,closest=Infinity;
 function tick(t,dt,x,z){
  clock=t;walking=0;visible=0;closest=Infinity;
  for(let i=0;i<figures.length;i++){
   const a=figures[i],p=nacreTravellerPoint(i,t),r=Math.hypot(p.x-x,p.z-z);
   closest=Math.min(closest,r);
   a.root.visible=r<205&&nacreMarketAllows(p,p.x,p.z);
   if(!a.root.visible)continue;
   a.tick(p,t+paths[i].phase,dt,p.speed,false,false);
   walking+=+(p.speed>.15);visible++;
  }
 }
 function speaker(p){
  let best=null,nearest=nacreTalkRange;
  for(let i=0;i<figures.length;i++){
   const actor=figures[i].root,q=actor.position;
   if(!actor.visible||Math.abs(q.y-p.y)>1.6)continue;
   const d=Math.hypot(q.x-p.x,q.z-p.z);
   if(d>=nearest)continue;
   nearest=d;best={id:'nacre-trader-'+i,name:nacreKitNames[i],line:lines[i],x:q.x,z:q.z};
  }
  return best;
 }
 return {root,tick,speaker,receipt:{actors:figures.length,walkingRoutes:3,roleKits:nacreKitNames.length,rigBones:figures[0].bones},
  state(){return {clock,walking,visible,closest,actorsWorld:figures.flatMap((a,i)=>a.root.visible?[{
   name:nacreKitNames[i],stationary:i>=3,x:a.root.position.x,z:a.root.position.z
  }]:[])};},dispose(){for(const a of figures){a.paint.dispose();a.kit.dispose();a.root.skeleton.dispose();}}};
}
