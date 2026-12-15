import {EMBER_QUARRY_LENGTH,emberLocal,emberQuarryAt} from './emberbraid-fan-field.mjs';
import {rustLocal,rustDeck} from './emberbraid-rustspan-field.mjs';
export const EMBER_QUARRY_TRAVERSED='emberbraid-quarry-traversed';
export function makeQuarryExpedition(){
 let last=null,stage=0,distance=0;
 return{advance(p,walking){
  const d=last?Math.hypot(last.x-p.x,last.z-p.z):0;last={x:p.x,z:p.z};
  if(!walking||d>13){stage=0;distance=0;return false;}
  if(stage>0)distance+=d;
  const b=rustLocal(p.x,p.z),g=emberLocal(p.x,p.z),route=emberQuarryAt(g.s,g.v),v=route?.along??-1000;
  if(stage===0&&b.v>96&&b.v<117&&Math.abs(b.u)<2.6){stage=1;distance=0;}
  if(stage===1&&Math.abs(b.u)<2.9&&Math.abs(b.v)<10&&Math.abs(p.y-rustDeck(b.v))<.65)stage=2;
  if(stage===2&&b.v< -100&&b.v> -114&&Math.abs(b.u)<5)stage=3;
  if(stage===3&&v>584&&v<760&&route.dist<13)stage=4;
  if(stage===4&&v>1470&&v<1645&&route.dist<13)stage=5;
  if(stage===5&&v>EMBER_QUARRY_LENGTH-12&&route.dist<14&&distance>2360&&p.y>192)stage=6;
  return stage===6;
 },state(){return {stage,distance};}};
}
