import {glassCoilSeat,glassCoilReviewSeat} from './glasscoil-caldera.mjs';
const rim=glassCoilReviewSeat(),shore=glassCoilSeat(-550,214);
export const glassCoilExpedition={
 id:'glasscoil-lake-and-rim',title:'The Two Glasscoil Lakes',brief:'Chart a basalt rim, then descend to the mineral shallows.',
 goals:[
  {id:'glasscoil-rim-footreach',name:'Reach the western crater rim on foot', hint:'Follow the rock shoulder to the viewpoint above both basins.',mark:{id:'glasscoil-rim-chart',name:'Glasscoil western rim',x:rim.x,z:rim.z}},
  {id:'glasscoil-lake-shore-swim',name:'Swim off the south shelf and return to land',hint:'Use the shallow shelf on the main lake. Wade in until swimming, then retrace the shore.',mark:{id:'glasscoil-lake-shelf-chart',name:'Glasscoil south lake shelf',x:shore.x,z:shore.z}}
 ]};
export function makeGlassCoilTracker(){
 let first=null,walk=null,cleared=false;
 return (pose,mode,eligible)=>{
  if(cleared)return false;
  if(!eligible||!Number.isFinite(pose.d)||Math.abs(pose.d)>17||pose.v<19||pose.v>245||mode==='other'){
   walk=first=null;return false;
  }
  if(mode==='walking'&&pose.v>153){
   if(first!==null&&first<112&&pose.v-first>=39){cleared=true;return true;}
   walk=pose.v;first=null;return false;
  }
  if(mode==='swimming'&&walk!==null&&pose.v<110){
   first=first===null?pose.v:Math.min(first,pose.v);
  }
  return false;
 };
}
