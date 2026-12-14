// A deterministic bird path, independent of rendering and spawn order.
import {WATER,groundAtWalk,hash,SEED,clip,mix} from './world.mjs';
import {onRookery} from './reedwater-crossing.mjs';
const smooth=t=>{const u=clip(t);return u*u*(3-2*u);};
const TAU=2*Math.PI;
const gather=[
 [-8.3,32.2,0.13],[-14.9,36.9,.51],[-21.4,41.2,.67],
 [-10.88,45.6,.24],[-17.92,48.7,.39],[-24.4,53.6,.78],
 [-14.8,57.1,.02],[-22.9,63.15,.61],[-28.6,68.3,.26]
];
export const reedFlockHomes=gather.map(([u,v,a],i)=>{const q=onRookery(u,v);return {
 ...q,phase:hash(i,978,SEED+2761)*TAU,lag:.18+i*.121,
 size:.80+.27*hash(i,74,SEED+2762),angle:1.16+a,colour:i%3,seed:i,
 y:Math.max(WATER+.01,groundAtWalk(q.x,q.z)+.015)
};});
export const activeFlock=(x,z)=>reedFlockHomes.some(q=>(q.x-x)**2+(q.z-z)**2<29.6**2);
export function reedFlightPose(home,age,weather){
 const n=home.seed,launch=Math.max(0,age-home.lag),phase=home.phase,angle=home.angle,b=Math.cos(angle),a=Math.sin(angle);
 if(age<home.lag)return {
  ...home,rise:0,airborne:false,wing:.035+.02*Math.sin(weather*1.15+phase),secondary:.054,roll:0,
  neck:.09*Math.sin(weather*.72+phase),wade:.10*Math.sin(weather*1.42+phase),flightFraction:0
 };
 const first=2.18,k=.142+.019*hash(n,83,SEED+2763),speed=12.8+.90*hash(n,89,SEED+2764);
 const take=Math.min(first,launch);
 // A short running acceleration matches the start of the turning arc.
 const d=speed*take*take/(2*first),circle=Math.max(0,launch-first);
 const heading=angle+k*circle;
 const x=home.x+a*d+(speed/k)*(Math.cos(angle)-Math.cos(heading));
 const z=home.z+b*d+(speed/k)*(Math.sin(heading)-Math.sin(angle));
 const lift=(1.-Math.exp(-launch*.22))*(19.+3.5*n)+.44*Math.sin(launch*.77+n)*smooth(launch*.17);
 const flightFraction=smooth(launch/.84),effort=.55*(1-smooth((launch-1.9)/3.8))+.23;
 const intermittent=.77+.23*Math.cos(launch*.60+phase);
 const stroke=Math.sin(launch*TAU*(launch<2.5?1.92:1.45)+phase);
 const wing=stroke*effort*intermittent*flightFraction+.092;
 return {x,z,y:home.y+lift,angle:heading,rise:lift,airborne:launch>.39,wing,secondary:.34*wing+.08*stroke,
  roll:-.18*smooth(circle/2.0)+.049*stroke,neck:-.27*flightFraction+.023*stroke,wade:.52*stroke*(1-flightFraction),flightFraction};
}
