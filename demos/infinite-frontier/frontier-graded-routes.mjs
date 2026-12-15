import {frostShoreSeat,coldwaterStep,COLDWATER_METRES} from './frostglass-inlet-field.mjs';
import {thunderTrackSeat,blueFaultSeat,BLUE_FAULT_START,BLUE_FAULT_END,blueSpanSeat,BLUE_SPAN,THUNDER_LOOKOUT_LENGTH,thunderLookoutStep} from './thunderglass-basin-field.mjs';
import {gypsumRouteSeat,gypsumNorth,gypsumSouth} from './emberbraid-fan-field.mjs';
import {rustSeat} from './emberbraid-rustspan-field.mjs';
import {emberRimPoint,EMBER_DESCENT,EMBER_DESCENT_LENGTH,EMBER_TOWPATH,EMBER_TOW_LENGTH,EMBER_QUARRY,EMBER_QUARRY_LENGTH,emberSeat,chalkReachSeat} from './emberbraid-fan-field.mjs';
import {STAVEHAVEN_TRACE} from './nacre-sound-field.mjs';
import {staveTraceLength} from './nacre-stavehaven-field.mjs';
import {NACRE_COAST_COURSE,NACRE_HARP_COURSE,NACRE_STAVE_COURSE} from './nacre-coast-skiff-route.mjs';
import {morrowSpanSeat,morrowSpanLength} from './morrowpine-ropebridge-field.mjs';
import {fallbankAt,MORROW_FALLBANK_LENGTH} from './morrowpine-fallbank-field.mjs';
import {headwaterTrailAt,HEADWATER_TRAIL_LENGTH} from './morrowpine-headwater-trail-field.mjs';
// Chart the same real path control points used by terrain and collision.
import {glassCoilSeat} from './glasscoil-caldera.mjs';
import {cinderwayPoint,CINDERWAY_LENGTH} from './arc-cinderway.mjs';
import {fernSeat} from './fernreach-fall-line.mjs';
import {fernTrailPoint,FERN_TRAIL_METRES} from './fernreach-high-route.mjs';
const catalog=[
 {id:'atlas-morrow-rainsong',name:'Rainsong Bridge',colour:'#9d5332',length:morrowSpanLength,point:m=>morrowSpanSeat(m)},
 {id:'atlas-morrow-fallbank',name:'Fallbank Shelf',colour:'#736743',length:MORROW_FALLBANK_LENGTH,point:fallbankAt},
 {id:'atlas-morrow-watershed',name:'Watershed Trail',colour:'#375746',length:HEADWATER_TRAIL_LENGTH,point:headwaterTrailAt},
 {id:'atlas-cinderway',name:'Cinderway',colour:'#8f582b',length:CINDERWAY_LENGTH,point:m=>{const q=cinderwayPoint(m);return glassCoilSeat(q.u,q.v);}},
 {id:'atlas-fern-west-climb',name:'Fernreach West Climb',colour:'#547c55',length:FERN_TRAIL_METRES,point:m=>{const q=fernTrailPoint(m);return fernSeat(q.u,q.v);}}
];
export const gradedRoutes=catalog.map(a=>{
 const parts=Math.ceil(a.length/32);
 const points=Array.from({length:parts+1},(_,i)=>a.point(i*a.length/parts));
 return {...a,points};
});
gradedRoutes.push({id:'atlas-nacre-skiff',name:'Inner Narrows sailing line',colour:'#396c78',
 length:NACRE_COAST_COURSE.slice(1).reduce((m,q,i)=>m+Math.hypot(q.x-NACRE_COAST_COURSE[i].x,q.z-NACRE_COAST_COURSE[i].z),0),
 points:NACRE_COAST_COURSE,water:true});
gradedRoutes.push({id:'atlas-nacre-outer-harp',name:'Outer Harp sailing line',colour:'#457c89',
 length:NACRE_HARP_COURSE.slice(1).reduce((m,q,i)=>m+Math.hypot(q.x-NACRE_HARP_COURSE[i].x,q.z-NACRE_HARP_COURSE[i].z),0),
 points:NACRE_HARP_COURSE,water:true});
const nave=NACRE_STAVE_COURSE.slice(NACRE_HARP_COURSE.length-1);
gradedRoutes.push({id:'atlas-nacre-stavehaven-sailing',name:'Stavehaven outer water',colour:'#4d7775',
 length:nave.slice(1).reduce((m,q,i)=>m+Math.hypot(q.x-nave[i].x,q.z-nave[i].z),0),points:nave,water:true});

gradedRoutes.push({id:'atlas-nacre-stavehaven-rim',name:'Stavehaven Copper Rim trail',colour:'#a9856e',
 length:staveTraceLength,points:STAVEHAVEN_TRACE});

export const arcRoadLandmarks=[
 {id:'arc-ashwind-road',name:'Ashwind Station',...glassCoilSeat(17135,5867)},
 {id:'arc-windgate-road',name:'Three Wind Gates',...glassCoilSeat(19847,5791)}
];

const emberRimLine=Array.from({length:92},(_,i)=>emberRimPoint(-4600+i*99));
gradedRoutes.push({id:'atlas-emberbraid-east-rim',name:'Emberbraid Banded Rim',colour:'#ac7b63',
 length:emberRimLine.slice(1).reduce((m,q,i)=>m+Math.hypot(q.x-emberRimLine[i].x,q.z-emberRimLine[i].z),0),points:emberRimLine});

gradedRoutes.push({id:'atlas-emberbraid-saffron-descent',name:'Emberbraid · Saffron Descent',colour:'#b79567',
 length:EMBER_DESCENT_LENGTH,points:EMBER_DESCENT.map(q=>emberSeat(q.s,q.v))});

gradedRoutes.push({id:'atlas-emberbraid-reed-gate',name:'Emberbraid · Reed Gate Towpath',colour:'#85956b',
 length:EMBER_TOW_LENGTH,points:EMBER_TOWPATH.map(q=>emberSeat(q.s,q.v))});

gradedRoutes.push({id:'atlas-emberbraid-rustspan',name:'Emberbraid · Rustspan',colour:'#b18566',length:198,points:[rustSeat(0,99),rustSeat(0,-99)]});

gradedRoutes.push({id:'atlas-emberbraid-copper-quarry',name:'Emberbraid · Copper Quarry Road',colour:'#b07361',
 length:EMBER_QUARRY_LENGTH,points:EMBER_QUARRY.map(q=>emberSeat(q.s,q.v))});

const chalkRoute=Array.from({length:35},(_,i)=>chalkReachSeat(8775+i*20));
gradedRoutes.push({id:'atlas-emberbraid-chalk-reach',name:'Emberbraid · Chalk Reach bench',colour:'#d6b79b',
 length:chalkRoute.slice(1).reduce((m,q,i)=>m+Math.hypot(q.x-chalkRoute[i].x,q.z-chalkRoute[i].z),0),points:chalkRoute});

const gypsumLine=Array.from({length:86},(_,i)=>gypsumRouteSeat(gypsumSouth+(gypsumNorth-gypsumSouth)*i/85));
gradedRoutes.push({id:'atlas-emberbraid-gypsum-saddle',name:'Emberbraid · Gypsum Saddle Trail',colour:'#dfb07a',
 length:gypsumLine.slice(1).reduce((m,q,i)=>m+Math.hypot(q.x-gypsumLine[i].x,q.z-gypsumLine[i].z),0),points:gypsumLine});

const thunderTracks=Array.from({length:100},(_,i)=>thunderTrackSeat(-1300+i*20));
gradedRoutes.push({id:'atlas-thunderglass-lip',name:'Thunderglass · Slate Lip',colour:'#b5b68a',length:thunderTracks.slice(1).reduce((m,q,i)=>m+Math.hypot(q.x-thunderTracks[i].x,q.z-thunderTracks[i].z),0),points:thunderTracks});

const blueFaultWalk=Array.from({length:74},(_,i)=>blueFaultSeat(BLUE_FAULT_START+(BLUE_FAULT_END-BLUE_FAULT_START)*i/73));
gradedRoutes.push({id:'atlas-thunderglass-blue-fault',name:'Thunderglass · Blue Fault descent',colour:'#8aa5a8',length:blueFaultWalk.slice(1).reduce((m,q,i)=>m+Math.hypot(q.x-blueFaultWalk[i].x,q.z-blueFaultWalk[i].z),0),points:blueFaultWalk});

gradedRoutes.push({id:'atlas-thunderglass-faultspan',name:'Thunderglass · Faultspan',colour:'#98a7a1',length:2*BLUE_SPAN.half,points:[blueSpanSeat(-BLUE_SPAN.half),blueSpanSeat(BLUE_SPAN.half)]});

gradedRoutes.push({id:'atlas-thunderglass-windcrest',name:'Thunderglass · Windcrest switchbacks',colour:'#bec4a6',length:THUNDER_LOOKOUT_LENGTH,points:Array.from({length:107},(_,i)=>thunderLookoutStep(i*THUNDER_LOOKOUT_LENGTH/106))});

const inletTrail=Array.from({length:87},(_,i)=>frostShoreSeat(-1120+i*20));
gradedRoutes.push({id:'atlas-frostglass-shore',name:'Frostglass · Western shoreline',colour:'#8eb8b6',length:inletTrail.slice(1).reduce((m,q,i)=>m+Math.hypot(q.x-inletTrail[i].x,q.z-inletTrail[i].z),0),points:inletTrail});

gradedRoutes.push({id:'atlas-frostglass-coldwater',name:'Frostglass · Coldwater Slip',colour:'#9aa9a5',length:COLDWATER_METRES,points:Array.from({length:63},(_,i)=>coldwaterStep(COLDWATER_METRES*i/62))});
