import {windGateExpedition} from './arc-windgate-expedition.mjs';
import {glassCoilExpedition} from './glasscoil-expedition.mjs';
import {fernBridgeEntry} from './fernreach-stonebridge.mjs';
import {saltglassSeat} from './saltglass-archipelago-field.mjs';
const at=(id,name,x,z)=>({id,name,x,z});
const trade=saltglassSeat(-396,-620),spit=saltglassSeat(335,-620),rise=saltglassSeat(420,-620);
const crossing=fernBridgeEntry();
export const farExpeditions=[
 windGateExpedition,
 glassCoilExpedition,
 {id:'fernreach-lower-crossing',title:'Where the Green River Falls',brief:'Sail to Fernreach and cross the lower gorge on foot.',
  goals:[{id:'fernreach-crossed-stonebridge',name:'Cross the Fernreach stone bridge west to east',
  hint:'Land by the west bridge steps. Cross the stone deck on foot without leaving its railings.',
  mark:at('fernreach-bridge-west','Fernreach lower crossing',crossing.x,crossing.z)}]},
 {id:'saltglass-tidal-crossing',title:'Through the Saltglass Tides',brief:'Take the courier skiff between the inhabited islands.',goals:[
  {id:'saltglass-boarded-west',name:'Board on the west trade pier',hint:'Walk to the end of the trade pier and press F by the indigo pennant.',mark:at('saltglass-west-departure','Saltglass west departure',trade.x,trade.z)},
  {id:'saltglass-crossed-east',name:'Pilot the skiff to East Spit',hint:'Follow the open channel under power. Ease off and press F at East Spit.',mark:at('saltglass-east-berth','East Spit berth',spit.x,spit.z)},
  {id:'saltglass-landfall',name:'Reach East Spit on foot',hint:'Follow the rising timber ramp off the berth and onto solid ground.',mark:at('saltglass-east-landfall','East Spit shore',rise.x,rise.z)}
 ]},
 {id:'ivory-gorge-high-rim',title:'The Indigo Switchbacks',brief:'Climb from the western canyon floor to the high rim.',goals:[
   {id:'ivory-gorge-climbed',name:'Climb the Ivory Gorge on foot',hint:'Follow the indigo flags from the low saddle to the rim. The route heads down-canyon before the ascent.',mark:at('ivory-gorge-rim-start','Indigo Switchbacks',-151698.59,31674)}
 ]},
 {id:'stillreed-flood-watch',title:'Across the Floodplain',brief:'Follow Stillreed’s old cedar causeway to the floodwatch.',goals:[
   {id:'stillreed-crossed-on-foot',name:'Walk the Stillreed causeway from west to east',hint:'Join it at the west bank. Stay on the boardwalk all the way to the far bank.',mark:at('stillreed-causeway-west','Stillreed west bank',73941.039,108653.706)},
   {id:'stillreed-floodwatch-reached',name:'Reach the floodwatch deck',hint:'After the causeway, take the raised approach under the tall reed roof.',mark:at('stillreed-floodwatch','Floodwatch tower',73841.458,109082.302)},
   {id:'stillreed-relay-lit',name:'Light the causeway lamps',hint:'Use E on the floodwatch deck to send light back over the bridge.',mark:at('stillreed-floodwatch','Floodwatch tower',73841.458,109082.302)}
 ]},
 {id:'cinder-inner-fault',title:'Into the Cinder Fault',brief:'Leave the exchange and descend from the basalt rim into the gallery.',goals:[
   {id:'cinder-exchange-recorded',name:'Discover Cinder Exchange',hint:'Walk through the market gate to chart the exchange.',mark:at('market:5:-11','Cinder Exchange',33271,-62348)},
   {id:'cinder-fault-gallery-reached',name:'Reach the inner fault gallery on foot',hint:'Follow the copper posts from behind the exchange, through the arch and down to the vapour basin.',mark:at('market:5:-11:fault','Cinder Fault Gallery',33353.285,-62947.245)}
 ]},
 {id:'skyrime-moraine-refuge',title:'Shelter Above the Ice',brief:'Follow the poles through the Skyrime glacial trough to its shelter.',goals:[
   {id:'skyrime-moraine-reached',name:'Reach the Skyrime moraine shelf',hint:'Follow the pale trail out of Skyrime Exchange and through the blue ice.',mark:at('market:-7:-9:moraine','Skyrime Moraine Shelf',-37727.48,-50184.16)},
   {id:'skyrime-refuge-entered',name:'Enter the Morainelight Refuge',hint:'Go up the short front ramp toward the amber-lit windows.',mark:at('skyrime-refuge','Morainelight Refuge',-37741.573,-50187.717)}
 ]}
];
// Track progress in metres along a single deck. Entering by flight or
// first appearing on the east bank cannot complete the crossing.
export function makeStillreedCrossingTracker(lo,hi){
 let armed=false,last=lo;
 return (u,side,aboveDeck,isWalking)=>{
  if(!isWalking||!Number.isFinite(u)||Math.abs(side)>2.20||u<lo-15||u>hi+9){armed=false;return false;}
  if(u>=lo-10&&u<=lo+5){armed=true;last=u;}
  if(!armed)return false;
  if(Math.abs(u-last)>8||u<last-6||(u>lo+6&&u<hi-5&&!aboveDeck)){armed=false;return false;}
  last=Math.max(last,u);
  if(u>=hi+2){armed=false;return true;}
  return false;
 };
}
