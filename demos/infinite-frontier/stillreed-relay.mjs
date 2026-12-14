import {stillreedLocal} from './stillreed-floodplain.mjs';
import {stillreedSignal} from './stillreed-signal-field.mjs';
export const canReachStillreedRelay=(p)=>{
 const q=stillreedLocal(p.x,p.z),s=stillreedSignal;
 return q.u>s.top+1.03&&q.u<s.end-.18&&Math.abs(q.v-s.centre)<s.deckHalf-.5&&Math.abs(p.y-s.y)<1.18;
};
export function makeStillreedRelay(on=false){
 let from=+on,to=+on,started=-5;
 const amount=(t)=>{
  const q=Math.max(0,Math.min(1,(t-started)/2.8));
  return from+(to-from)*q*q*(3-2*q);
 };
 return {
  amount,
  toggle(t){from=amount(t);to=1-to;started=t;return !!to;},
  state(t){return {lit:!!to,travellingLight:amount(t)};}
 };
}
