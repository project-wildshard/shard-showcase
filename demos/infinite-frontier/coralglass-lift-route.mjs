import {clip,groundAtWalk,mix} from './world.mjs';

export const windGarden={x:-19124,z:-10205,platformRadius:2.96,deckRadius:9.03};
const {x:X,z:Z}=windGarden;
const sample=(x,z)=>groundAtWalk(X+x,Z+z),knots=[];
for(let i=0;i<16;i++){
 const a=i*Math.PI/8;knots.push(sample(9.5*Math.cos(a),9.5*Math.sin(a)));
}
export const lower=Math.max(sample(0,0)+.27,...knots.map(y=>y+.08));
export const stroke=17.80,upper=lower+stroke;
export const duneLiftEntry={x:X,z:Z+53.3,yaw:Math.PI,pitch:.025};
export const duneLiftVista={x:X+27.8,z:Z+31.0,yaw:-2.409,pitch:.099};
const radius=(x,z)=>Math.hypot(x-X,z-Z);
const ease=t=>{const u=clip(t);return u*u*(3.-2.*u);};

export function windLiftY(x,z,nativeY,beforeY,carriage){
 const d=radius(x,z);
 if(d<windGarden.platformRadius&&Math.abs(beforeY-(lower+carriage))<2.14)return lower+carriage;
 if(d<windGarden.deckRadius&&d>=windGarden.platformRadius-.07&&beforeY>upper-1.21)return upper;
 if(d<windGarden.deckRadius)return lower;
 if(d<windGarden.deckRadius+6.45&&Math.abs(x-X)<5.7&&z>Z)return mix(lower,nativeY,ease((d-windGarden.deckRadius)/6.45));
 return nativeY;
}
export function canTurnLift(x,z,y,carriage){
 return radius(x,z)<windGarden.platformRadius-.16&&Math.abs(y-(lower+carriage))<1.17;
}
export function onSkyDeck(x,z,y){
 const d=radius(x,z);return d>windGarden.platformRadius+.19&&d<windGarden.deckRadius-.02&&Math.abs(y-upper)<.83;
}
export function windLiftAllows(pos,x,z,carriage){
 const d=radius(x,z),old=radius(pos.x,pos.z),inside=canTurnLift(pos.x,pos.z,pos.y,carriage);
 if(inside&&carriage>.63&&carriage<stroke-.51&&d>windGarden.platformRadius-.11)return false;
 if(onSkyDeck(pos.x,pos.z,pos.y)&&(d>windGarden.deckRadius-.17||d<windGarden.platformRadius-.015&&carriage<stroke-.51))return false;
 // The four columns are the only fixed obstruction on the lower floor.
 if(pos.y<lower+3.0)for(const [a,b] of [[5.76,5.76],[-5.76,5.76],[-5.76,-5.76],[5.76,-5.76]]){
  if(Math.hypot(x-X-a,z-Z-b)<.86)return false;
 }
 return true;
}
export function stepWindLift(old,heightTarget,dt){
 const t=clip(dt,0,.20),g=heightTarget?stroke:0,d=g-old.h,sign=Math.sign(d);
 const speed=sign*Math.min(3.17,Math.max(.17,Math.sqrt(Math.abs(d)*3.3)));
 let v=old.v+(speed-old.v)*clip(t*3.2),h=clip(old.h+v*t,0,stroke);
 if(Math.abs(d)<.02||Math.sign(g-h)!==sign){v=0;h=g;}
 return {h,v};
}
