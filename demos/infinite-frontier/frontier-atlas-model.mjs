import {FROSTGLASS_MARK,COLDWATER_MARK,FROST_QUAYS,LANTERN_ARCH_MARK} from './frostglass-inlet-field.mjs';
import {THUNDER_MARK,BLUE_FAULT_MARK,BLUE_SPAN_MARK,THUNDER_LOOKOUT_MARK} from './thunderglass-basin-field.mjs';
import {GYPSUM_CROWNS_MARK} from './emberbraid-fan-field.mjs';
import {RUSTSPAN} from './emberbraid-rustspan-field.mjs';
import {EMBER_STATION} from './emberbraid-gauge-field.mjs';
import {EMBER_FAN_MARK,EMBER_FAN_JUNCTION,EMBER_SAFFRON_BAR,EMBER_REED_GATE,EMBER_QUARRY_PEAK,EMBER_CHALK_MARK} from './emberbraid-fan-field.mjs';
import {STAVEHAVEN_MARK,STAVEHAVEN_RIM} from './nacre-sound-field.mjs';
import {MORROW_RIDGE_REST} from './morrowpine-ridge-rest-field.mjs';
import {NACRE_HARP_MARK} from './nacre-sound-field.mjs';
import {NACRE_NARROWS_CHANNEL} from './nacre-coast-skiff-route.mjs';
import {landingJetties} from './nacre-landing-jetty-field.mjs';
import {NACRE_SALT_MARKET,NACRE_MARKET_LEDGER} from './nacre-salt-market-field.mjs';
import {TARN_SURVEYOR} from './morrowpine-surveyor-field.mjs';
import {MORROW_HEADWATER} from './morrowpine-headwater-field.mjs';
import {MORROW_FALLBANK} from './morrowpine-fallbank-field.mjs';
import {MORROW_FEATHER_FALL} from './morrowpine-cascade-field.mjs';
import {MORROW_SPAN} from './morrowpine-ropebridge-field.mjs';
import {MORROW_PASS,MORROW_MERE} from './morrowpine-basin-field.mjs';
import {NACRE_LANTERN} from './nacre-lantern-field.mjs';
import {VEIL_CLIMB_START,VEIL_CLIMB_END} from './veilbreak-climb-field.mjs';
import {NACRE_GROTTO} from './nacre-grotto-field.mjs';
import {NACRE_VISTA,NACRE_HEAD,NACRE_BAR_ENTRY,NACRE_BAR_END} from './nacre-sound-field.mjs';
import {VEIL_WEST,VEIL_GATE,VEIL_STONE_WINDOW} from './veilbreak-field.mjs';
import {OPAL_REED_PIER} from './opal-reed-pier-field.mjs';
import {opalGauges} from './opal-gauge-field.mjs';
import {OPAL_RIM_MARK,opalRimHead} from './opal-west-rim-field.mjs';
import {OPAL_LANDMARK,OPAL_VISTA,OPAL_SPILL_MARK,OPAL_NORTH_LOOK} from './opal-terraces.mjs';
import {KESTREL_EAST_GATE} from './kestrel-road-field.mjs';
import {KESTREL_WAYSTONE} from './kestrel-waystone-field.mjs';
import {KESTREL_LANDMARK,KESTREL_RIM} from './kestrel-gates.mjs';
import {cloudBrookLandmark,cloudFallLandmark,cloudMillLandmark,cloudRootLandmark,cloudRootVistaLandmark} from './cloudroot-vale.mjs';
import {crownSteamLandmark} from './arc-crown-steam-site.mjs';
import {crownRimLookout} from './arc-crown-rim-trail.mjs';
import {crownLandmark,crownNorthRim} from './arc-crown-cirque.mjs';
import {arcRoadLandmarks} from './frontier-graded-routes.mjs';
import {sillMapPin} from './arc-vault-sill-site.mjs';
import {GLASSCOIL,glassCoilReviewSeat} from './glasscoil-caldera.mjs';
import {FERNREACH,fernSeat,fernValleyCentre} from './fernreach-fall-line.mjs';
import {SALTGLASS,saltglassSeat} from './saltglass-archipelago-field.mjs';
import {canopyWalkMark} from './reedwater-canopy-route.mjs';
import {cypressBasin} from './reedwater-cypress-field.mjs';
import {siltworks} from './ochre-siltworks-field.mjs';
import {ochreFold} from './ochre-fold-field.mjs';
import {thermalSurvey} from './whitecrown-thermal-field.mjs';
import {skyshard} from './skyshard-reach-field.mjs';
import {thread} from './rainwood-thread-route.mjs';
import {springPosition} from './brasswater-spring-route.mjs';
import {brasswater} from './brasswater-basin.mjs';
import {windGarden} from './coralglass-lift-route.mjs';
import {iceGallery} from './highfold-ice-route.mjs';
import {cairnWatchOrigin} from './blackglass-cairn-route.mjs';
import {WATER,land,hash} from './world.mjs';
import {coastEntry} from './blackglass-coast.mjs';
import {outerEntry} from './outer-entry.mjs';

export const WORLD_VISIT_LIMIT=1e8;
export const atlasSpans=[1600,4800,16000,54000,160000,420000,720000,1440000];
export const CONTINENTAL_ATLAS_SPAN=1440000;
export const continentalLandmarks=[
 EMBER_FAN_MARK, GYPSUM_CROWNS_MARK,EMBER_CHALK_MARK,THUNDER_MARK,FROSTGLASS_MARK,
 MORROW_PASS,
 NACRE_VISTA,
 NACRE_HARP_MARK,
 STAVEHAVEN_MARK, STAVEHAVEN_RIM,
 VEIL_WEST,
 KESTREL_LANDMARK,
 OPAL_LANDMARK,
 {id:'glasscoil-caldera',name:'Glasscoil Caldera',...glassCoilReviewSeat(),major:true,tint:'#459193'},
 {id:'fernreach-watershed',name:'Fernreach',...fernSeat(fernValleyCentre(-420)-43,-420),major:true,tint:'#527c52'},
 {id:'ivory-gorge-region',name:'Ivory Gorge',x:-151698.59,z:31674,major:true,tint:'#765da0'},
 {id:'saltglass-east-spit',name:'Saltglass',...saltglassSeat(420,-620),major:true,tint:'#7e5740'},
 {id:'stillreed-flood-region',name:'Stillreed',x:73941.039,z:108653.706,major:true,tint:'#536f82'}
];
export const landmarks=[
 ...continentalLandmarks,
 BLUE_FAULT_MARK, BLUE_SPAN_MARK, THUNDER_LOOKOUT_MARK, COLDWATER_MARK, ...FROST_QUAYS, LANTERN_ARCH_MARK,
 EMBER_FAN_JUNCTION, EMBER_SAFFRON_BAR, EMBER_REED_GATE, EMBER_STATION, RUSTSPAN, EMBER_QUARRY_PEAK,
 MORROW_MERE,
 MORROW_SPAN,
 MORROW_FEATHER_FALL,
 MORROW_FALLBANK,
 MORROW_HEADWATER,
 TARN_SURVEYOR,
 MORROW_RIDGE_REST,
 NACRE_SALT_MARKET,
 NACRE_MARKET_LEDGER,
 ...landingJetties,
 NACRE_NARROWS_CHANNEL,
 NACRE_HEAD,
 NACRE_LANTERN,
 NACRE_BAR_ENTRY,
 NACRE_BAR_END,
 NACRE_GROTTO,
 VEIL_GATE,
 VEIL_STONE_WINDOW,
 VEIL_CLIMB_START,
 VEIL_CLIMB_END,
 KESTREL_RIM,
 KESTREL_WAYSTONE,
 KESTREL_EAST_GATE,
 {id:'opal-rim-head',name:'Opal · Seven-Rim Trailhead',...opalRimHead()},
 OPAL_RIM_MARK,
 ...opalGauges,
 OPAL_VISTA,
 OPAL_REED_PIER,
 OPAL_NORTH_LOOK,
 OPAL_SPILL_MARK,
 ...arcRoadLandmarks,
 sillMapPin,
 crownLandmark,
 crownNorthRim,
 crownSteamLandmark,
 cloudRootLandmark,
 cloudBrookLandmark,
 cloudMillLandmark,
 cloudFallLandmark,
 cloudRootVistaLandmark,
 crownRimLookout,
 {id:'wayfarer',name:'Wayfarer Arches',x:-40,z:-360},
 {id:'bridgewatch',name:'Bridgewatch Hollow',x:-208,z:-320},
 {id:'rainwood',name:'Rainwood Cascades',x:214,z:3270},
 {id:'skyshard-reach',name:'Skyshard Reach',x:skyshard.x,z:skyshard.z},
 {id:'rainwood-threadbridge',name:'Rainwood Threadbridge',x:thread.west,z:thread.z},
 {id:'blackglass',name:'Blackglass Signal',x:9912,z:8100},
 {id:'blackglass-harbor',name:'Blackglass Quay',x:10120,z:8201},
 {id:'cairn-watch',name:'Cairn Watch Landing',...cairnWatchOrigin},
 {id:'blackglass-rim',name:'The Sunken Teeth',...coastEntry['blackglass-rim']},
 {id:'whitecrown-thermals',name:'Whitecrown Steam Terraces',...thermalSurvey},
 {id:'whitecrown',name:'Whitecrown Uplands',x:180,z:-16640},
 {id:'ochre-siltworks',name:'Ochre Siltworks',...siltworks},
 {id:'ochre-fold',name:'Ochre Fold Caldera',x:ochreFold.x,z:ochreFold.z},
 {id:'ochre',name:'Ochre Mesas',x:-385,z:17850},
 {id:'highfold',name:'Highfold Peaks',...outerEntry.highfold},
 {id:'highfold-ice-gallery',name:'Highfold Ice Gallery',x:iceGallery.x,z:iceGallery.z},
 {id:'coralglass',name:'Coralglass Dunes',...outerEntry.coralglass},
 {id:'coralglass-wind-garden',name:'Coralglass Wind Garden',x:windGarden.x,z:windGarden.z},
 {id:'brasswater-oasis',name:'Brasswater Oasis',x:brasswater.x,z:brasswater.z},
 {id:'brasswater-spring',name:'Brasswater Spring Court',...springPosition},
 {id:'reedwater',name:'Reedwater Fens',...outerEntry.reedwater},
 {id:'sable-rift',name:'Sable Rift',...outerEntry['sable-rift']},
 {id:'sable-meridian',name:'Sable Meridian Court',x:22724,z:6830},
 {id:'reedwater-canopy-blind',name:'Reedwater Canopy Blind',...canopyWalkMark()},
 {id:'reedwater-cypress',name:'Reedwater Cypress Backwater',x:cypressBasin.x,z:cypressBasin.z},
 {id:'reedwater-rookery',name:'Reedwater Rookery',x:24865,z:-16645},
];
export const radians=a=>a*Math.PI/180;
export const roundBearing=a=>((a+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;
export function atlasToWorld({x,z,span,height,width},u,v){
 return {x:x+(u/width-.5)*span,z:z+(.5-v/height)*span*height/width};
}
export function atlasToPixel({x,z,span,height,width},worldX,worldZ){
 return {u:(.5+(worldX-x)/span)*width,v:height*.5-(worldZ-z)*width/span};
}
export function bearingTo(origin,target){
 const dx=target.x-origin.x,dz=target.z-origin.z,bearing=Math.atan2(dx,dz),walk=Math.hypot(dx,dz);
 return {bearing,walk,relative:roundBearing(bearing-origin.yaw)};
}
const colour=[[130,147,119],[176,128,78],[77,104,81],[131,118,103]];
const low=[107,128,102],deep=[39,76,92],shallow=[76,132,121],bright=[202,207,195];
const lerp=(a,b,t)=>a+(b-a)*t,sat=t=>Math.max(0,Math.min(1,t));
export function drawFrontierAtlas({x,z,span,width,height}){
 const layout={x,z,span,width,height};
 if(!Number.isFinite(x)||!Number.isFinite(z)||Math.max(Math.abs(x),Math.abs(z))>WORLD_VISIT_LIMIT||
 !atlasSpans.includes(span)||width<100||width>420||height<80||height>300)throw RangeError('Atlas view out of range');
 const h=new Float32Array(width*height),basis=new Uint8Array(width*height*3),pixel=new Uint8ClampedArray(width*height*4);
 for(let j=0;j<height;j++)for(let i=0;i<width;i++){
  const p=atlasToWorld(layout,i+.5,j+.5),q=land(p.x,p.z),k=j*width+i;
  h[k]=q.y;
  for(let b=0;b<3;b++){
   let pigment=low[b];
   if(q.macro?.weight>0){
    const add=q.macro.blend.reduce((a,n,v)=>a+colour[v][b]*n,0);
    pigment=lerp(pigment,add,q.macro.weight);
   }
   basis[3*k+b]=pigment;
  }
 }
 if(span>160000){
  // Continental rendering averages actual height and wet fraction over a
  // physical footprint instead of assigning one raw biome to each pixel.
  const blur=new Float32Array(h.length),water=new Float32Array(h.length);
  const px=span/width,rad=Math.max(2,Math.min(8,Math.round(11200/px)));
  for(let y=0;y<height;y++)for(let x=0;x<width;x++){
   let k=0,H=0,W=0;
   for(let sy=-rad;sy<=rad;sy++)for(let sx=-rad;sx<=rad;sx++){
    const q=Math.max(0,Math.min(height-1,y+sy))*width+Math.max(0,Math.min(width-1,x+sx)),
       w=(rad+1-Math.abs(sx))*(rad+1-Math.abs(sy));
    H+=h[q]*w;W+=(h[q]<WATER?1:0)*w;k+=w;
   }
   blur[y*width+x]=H/k;water[y*width+x]=W/k;
  }
  const ranges=[[112,139,119],[158,166,131],[194,180,140],[216,197,164],[236,229,204]];
  const aqua=[73,115,128],shallows=[117,154,151],loam=[132,146,119],salt=[177,190,163];
  for(let j=0;j<height;j++)for(let i=0;i<width;i++){
   const k=j*width+i,y=blur[k],n=i?blur[k-1]:y,e=i+1<width?blur[k+1]:y;
   const s=j?blur[k-width]:y,w=j+1<height?blur[k+width]:y;
   const heightBand=Math.min(ranges.length-1,Math.max(0,(y-18)/47)),band=Math.floor(heightBand);
   const hill=heightBand-band,shade=sat(.51+(n-e+s-w)*8.4/px),wet=water[k];
   const near=Math.min(1,wet*1.40),grid=(i%Math.ceil(width/6)===0||j%Math.ceil(height/4)===0)?.954:1;
   const contour=y>42&&Math.floor(y/28)!==Math.floor(n/28)&&Math.abs(y-n)>3.1;
   for(let b=0;b<3;b++){
    let soil=lerp(ranges[band][b],ranges[Math.min(4,band+1)][b],hill);
    soil=lerp(soil,loam[b],sat((12-y)/35)*.52);
    if(contour)soil*=.936;
    let sea=lerp(shallows[b],aqua[b],sat((wet-.43)/.45));
    sea=lerp(sea,salt[b],sat(1.-Math.abs(wet-.32)*9.)*.34);
    const c=lerp(soil*(.78+shade*.39),sea,near);
    pixel[k*4+b]=c*grid;
   }
   pixel[k*4+3]=255;
  }
  return pixel;
 }
 for(let j=0;j<height;j++)for(let i=0;i<width;i++){
  const k=j*width+i,y=h[k],detail=(hash(i,j,327671)-.5)*3;
  const slope=(h[k-(i>0?1:0)]-h[k+(i+1<width?1:0)] +h[k+(j+1<height?width:0)]-h[k-(j>0?width:0)])/(span/width);
  const hShade=sat(.52+slope*.73);
  const high=sat((y-99)/219);
  const metres=span/width;
  const graph=y>WATER&&Math.floor(y/40)>Math.floor(h[k-(i>0?1:0)]/40);
  const grid=(i%Math.ceil(width/5)===0||j%Math.ceil(width/5)===0)?.94:1;
  for(let b=0;b<3;b++){
   let c;
   if(y<WATER){
    c=lerp(deep[b],shallow[b],sat(1-(WATER-y)/36));
    if(y>WATER-1.5)c+=10;
   }else{
    c=lerp(basis[3*k+b],bright[b],high*.81)*(.81+.52*hShade);
    if(graph&&metres<76)c*=.83;
   }
   pixel[k*4+b]=c*grid+detail;
  }
  pixel[k*4+3]=255;
 }
 return pixel;
}
