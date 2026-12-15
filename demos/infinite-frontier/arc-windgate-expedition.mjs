import {glassCoilSeat} from './glasscoil-caldera.mjs';
const way=glassCoilSeat(19847,5791);
export const windGateExpedition={id:'arc-cinderway-windgate',title:'The Three Wind Gates',
 brief:'Follow the Cinderway to the saddle and walk under the basalt windows.',
 goals:[{id:'arc-windgate-crossed',name:'Walk through the three Wind Gates',
  hint:'Approach from the Cinderway. Keep to the central aisle through the last arch.',
  mark:{id:'arc-windgate-trailhead',name:'Wind Gate walk-in',...way}}]};
export function makeWindGateTracker(){
 let armed=false,prev=0,furthest=0;
 return (u,v,walking)=>{
  if(!walking||!Number.isFinite(u)||Math.abs(v-5791)>4.4||u<19820||u>19983){
   armed=false;return false;
  }
  if(u>=19837&&u<=19864){armed=true;prev=u;furthest=u;return false;}
  if(!armed)return false;
  if(Math.abs(u-prev)>7.5||u<furthest-5.5){armed=false;return false;}
  prev=u;furthest=Math.max(furthest,u);
  if(u>19964){armed=false;return true;}
  return false;
 };
}
