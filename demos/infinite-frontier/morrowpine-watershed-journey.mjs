import {morrowSpanLocal,morrowSpanLength} from './morrowpine-ropebridge-field.mjs';
import {fallbankLocal,MORROW_FALLBANK_LENGTH} from './morrowpine-fallbank-field.mjs';
import {headwaterTrailLocal,HEADWATER_TRAIL_LENGTH} from './morrowpine-headwater-trail-field.mjs';
import {TARN_SURVEYOR} from './morrowpine-surveyor-field.mjs';
const names=['start at Rainsong','cross Rainsong','reach the far bank','follow Fallbank Shelf','climb the watershed','record at Greyglass'];
const spanHalf=morrowSpanLength*.5;
export function makeWatershedJourney(){
 let phase=0,previous=null,metres=0,finished=false;
 const reset=()=>{phase=0;previous=null;metres=0;};
 function advance(s,onFoot){
  if(finished)return;
  if(!onFoot||!Number.isFinite(s?.x)||!Number.isFinite(s?.z)){reset();return;}
  if(previous){
   const d=Math.hypot(s.x-previous.x,s.z-previous.z);
   if(d>19){reset();}
   else if(phase>0)metres+=d;
  }
  previous={x:s.x,z:s.z};
  if(phase<3){
   const q=morrowSpanLocal(s.x,s.z);
   if(Math.abs(q.v)>7.5)return;
   if(phase===0&&q.s>-26&&q.s<4)phase=1;
   else if(phase===1&&q.s>spanHalf-9&&q.s<spanHalf+19)phase=2;
   else if(phase===2&&q.s>morrowSpanLength+4&&q.s<morrowSpanLength+24)phase=3;
   return;
  }
  if(phase===3){
   const q=fallbankLocal(s.x,s.z);
   if(q&&q.offset<9&&q.along>=MORROW_FALLBANK_LENGTH-7)phase=4;
   return;
  }
  if(phase===4){
   const q=headwaterTrailLocal(s.x,s.z);
   if(q&&q.offset<9&&q.along>=HEADWATER_TRAIL_LENGTH-6)phase=5;
  }
 }
 function takeReading(s){
  if(finished||phase!==5||metres<2050||Math.hypot(s.x-TARN_SURVEYOR.x,s.z-TARN_SURVEYOR.z)>5)return false;
  finished=true;return true;
 }
 return {advance,takeReading,state:()=>({phase,next:names[phase]??names.at(-1),metres,finished})};
}
