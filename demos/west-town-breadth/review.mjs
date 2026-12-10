import {rebuildMoversTrade} from './movers-trade.mjs';
import {rebuildSouthCrossReturns} from './south-cross-returns.mjs';
import {fitCourtLinks} from './court-link.mjs';
import {rebuildRangeVerge} from './range-verge.mjs';
import {rebuildMarketRoofs} from './market-roofs.mjs';
import {makeTownContactLight} from './town-contact-light.mjs';
import {fitCivicSquare} from './civic-square.mjs';
import {rebuildNorthwestLanes} from './northwest-lanes.mjs';
import {renovateWestArrival} from './west-arrival.mjs';
import {renovateCivicGatehouses} from './civic-gatehouses.mjs';
import {renovateMainStreet} from './main-street.mjs';
import {checkTownWalk,mountTownWalkReview,townWalkSeat,townWalkStops} from './town-walk.mjs';
import {renovateStableYard} from './stable-yard-renovation.mjs';
import {rebuildRangeWatercourt} from './range-watercourt.mjs';
import {rebuildMoversYard} from './movers-yard.mjs';
import {tuneWardLight} from './ward-light.mjs';
import {anchorWardLandmarks} from './ward-landmarks.mjs';
import {crownParkThreshold, rebuildParkGate, rebuildSouthWard} from './rebuilt-block.mjs';
import {scoutWeakLaneViews} from './weak-lanes-audit.mjs';
import {relayServiceSetts} from './service-setts.mjs';
import {refitPerimeterHouses} from './perimeter-houses.mjs';
import {fitMoversPorches} from './movers-porches.mjs';
import {weatherExteriorAprons} from './wall-verges.mjs';
import {exteriorSkylineAudit} from './outer-skyline-audit.mjs';
import {carveWallSupports} from './wall-buttresses.mjs';
import {plantVergeTerraces} from './verge-terraces.mjs';
import {refurbishYardFronts} from './yard-fronts.mjs';
import {reviewRouteContinuity} from './review-routes.mjs';
import {weatherDistrictPlaster} from './plaster-districts.mjs';
import {seedCourtTrees} from './court-trees.mjs';
import {traceNarrowAlleyFaces} from './alley-sightlines.mjs';
import {buildRecessedBays} from './recessed-bays.mjs';
import {stageEastOutside} from './east-outside.mjs';
import {dressGateJambs} from './gate-work.mjs';
import {dressPlazaEdges} from './plaza-shelters.mjs';
import {fitTownThresholds} from './thresholds.mjs';
import {cornerSightlines} from './corner-sightlines.mjs';
import {articulateResidentialRoofs} from './residential-roofs.mjs';
import {dressInnerCourts} from './inner-courts.mjs';
import {finishStreetFabric} from './street-fabric.mjs';
import {finishCurtains} from './curtain-walls.mjs';
import {refitHousingCorners} from './residential-corners.mjs';
import {landscapeParkLawns} from './park-lawns.mjs';
import {dressStableCourt} from './stable-court.mjs';
import {dressStreetReturns} from './street-returns.mjs';
import {finishRoofline} from './roofline.mjs';
import {finishStreetWalls} from './street-walls.mjs';
import {streetSightlines} from './street-sightlines.mjs';
import {lotSweep} from './lot-sweep.mjs';
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {dressGateLinks} from './gate-links.mjs';
import {dressOuterVerges} from './outer-verges.mjs';
import {finishTownEnvelopes} from './envelopes.mjs';
import {furnishCivicCourt} from './civic.mjs';
import {dressFrontages} from './frontages.mjs';
import {poses} from './poses.mjs';
import {renovateApproaches} from './approaches.mjs';
const renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.02;
renderer.setSize(innerWidth,innerHeight,false);renderer.setPixelRatio(1);document.body.append(renderer.domElement);
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap;
const scene=new T.Scene();
scene.background=new T.Color('#adbec8');scene.fog=new T.Fog('#b5c1bc',86,225);
const camera=new T.PerspectiveCamera(61,innerWidth/innerHeight,.045,330);
const env=new RoomEnvironment(),pmrem=new T.PMREMGenerator(renderer);
scene.environment=pmrem.fromScene(env,.11).texture;scene.environmentIntensity=.31;env.dispose();pmrem.dispose();
scene.add(new T.HemisphereLight('#c7d7e8','#a59a87',1.11));
const sun=new T.DirectionalLight('#fff0d8',2.18);sun.castShadow=true;
sun.shadow.mapSize.set(1024,1024);sun.shadow.normalBias=.026;
Object.assign(sun.shadow.camera,{left:-27,right:27,top:27,bottom:-27,near:.5,far:105});sun.shadow.camera.updateProjectionMatrix();
scene.add(sun,sun.target);
const gltf=await new GLTFLoader().loadAsync('../baseline/range-landscape-WIP.glb');
const base=gltf.scene;base.name='Verified W0b Range predecessor';scene.add(base);scene.updateMatrixWorld(true);
const floor=[];
base.traverse(o=>{
 if(!o.isMesh)return;
 o.receiveShadow=true;o.castShadow=true;
 // A deliberately ground-height ray skips house roofs, gates and canopies.
 floor.push(o);
});
const ray=new T.Raycaster();
const down=new T.Vector3(0,-1,0), top=new T.Vector3();
const floorY=(x,z)=>{
 ray.set(top.set(x,.63,z),down);ray.far=1.0;
 return ray.intersectObjects(floor,false)[0]?.point.y??null;
};
const b0=new T.Box3().setFromObject(base,true);
const opt=new URLSearchParams(location.search);
const eastOutside=opt.has('east-outside');
const blockStudy=opt.has('block-study');
const blockLook=opt.get('block-study');
const joinedWalk=blockLook==='town-walk';
const mainRenovation=joinedWalk&&opt.has('main-street');
const rangeVerge=joinedWalk&&opt.has('range-verge');
const courtLinkMode=joinedWalk&&opt.has('court-links');
const southCross=joinedWalk&&opt.has('south-cross');
const civicEast=joinedWalk&&opt.has('civic-east');
const westArrival=joinedWalk&&opt.has('west-arrival');
const northwestLanes=joinedWalk&&opt.has('northwest-lanes');
const joinedSurvey=joinedWalk||opt.has('town-walk-views');
const stableYard=blockLook==='stable-yard'||joinedWalk;
const replacedInWalk=new Set([12,14,15,18,19,22,26,27,28,29,30,32,33,34,35,38,39,41,42,43]);
if(mainRenovation)for(const n of [3,4,5])replacedInWalk.add(n);
if(northwestLanes)for(const n of [10,11,13])replacedInWalk.add(n);
if(southCross)for(const n of [36,37])replacedInWalk.add(n);
const blockMorning=blockStudy&&opt.has('ward-morning');
const blockRebuild=['rebuild','anchored','cloth-court','linked-ward','town-walk'].includes(blockLook);
const serviceSetts=opt.get('batch')==='west-perimeter-setts';
const perimeterHouses=serviceSetts||opt.get('batch')==='west-perimeter-houses';
const moversPorches=perimeterHouses||opt.get('batch')==='west-movers-porches';
const exteriorAprons=moversPorches||opt.get('batch')==='west-exterior-aprons';
const exteriorSupports=exteriorAprons||opt.get('batch')==='west-exterior-supports';
const vergeTerraces=exteriorSupports||opt.get('batch')==='west-verge-terraces';
const yardFronts=vergeTerraces||opt.get('batch')==='west-yard-fronts';
const districtPlaster=yardFronts||opt.get('batch')==='west-district-plaster';
const plannedPockets=districtPlaster||opt.get('batch')==='west-court-trees';
const serviceRoutes=plannedPockets||opt.get('batch')==='west-service-links';
const recessedBays=serviceRoutes||opt.get('batch')==='west-recessed-bays';
const gateJambs=recessedBays||opt.get('batch')==='west-gate-jambs';
const plazaShelters=gateJambs||opt.get('batch')==='west-plaza-shelters';
const thresholds=plazaShelters||opt.get('batch')==='west-closed-thresholds';
const profile=thresholds||opt.get('batch')==='west-residential-roofs';
const courts=profile||opt.get('batch')==='west-inner-courts';
const fabric=courts||opt.get('batch')==='west-street-fabric';
const footways=fabric||opt.get('batch')==='west-public-footways';
const curtains=footways||opt.get('batch')==='west-curtain-walls';
const housing=curtains||opt.get('batch')==='west-housing-corners';
const parkLawns=housing||opt.get('batch')==='west-park-lawns';
const stableCourt=parkLawns||opt.get('batch')==='west-stable-court';
const streetReturns=stableCourt||opt.get('batch')==='west-street-returns';
const roofline=streetReturns||opt.get('batch')==='west-roofline';
const passages=roofline||opt.get('batch')==='west-cross-passages';
const walls=passages||opt.get('batch')==='west-street-walls';
const batch=walls?'west-gate-links':opt.get('batch');
const caseProof=['west-gates','west-frontages','west-civic','west-envelopes','west-landscape','west-gate-links'].includes(batch)?renovateApproaches({T,scene,base,floorY,civic:['west-civic','west-envelopes','west-landscape','west-gate-links'].includes(batch),outer:['west-landscape','west-gate-links'].includes(batch)||stableYard,remaining:batch==='west-gate-links'||stableYard,passages,stableCourt:stableCourt||stableYard,parkLawns,footways,serviceRoutes}):null;
let frontageProof=null, townLots=null;
if(['west-frontages','west-civic','west-envelopes','west-landscape','west-gate-links'].includes(batch)){
 const r=await fetch('../baseline/town-lots.json');
 if(!r.ok)throw Error('Missing tracked seed-31 lot build');
 townLots=await r.json();
 frontageProof=blockStudy&&blockLook!=='current'&&!joinedWalk?null:dressFrontages({scene,base,lots:townLots,excludeLots:joinedWalk?replacedInWalk:new Set()});
}
const plazaProof=['west-civic','west-envelopes','west-landscape','west-gate-links'].includes(batch)?furnishCivicCourt({scene}):null;
const envelopeProof=['west-envelopes','west-landscape','west-gate-links'].includes(batch)?finishTownEnvelopes({scene,base,sun,renderer}):null;
const landscapeProof=(['west-landscape','west-gate-links'].includes(batch)||['movers-yard','range-watercourt','stable-yard','town-walk'].includes(blockLook))?dressOuterVerges({scene,base,floorY,excludeGates:rangeVerge?new Set(['Range']):new Set()}):null;
const gateLinkProof=batch==='west-gate-links'?dressGateLinks({scene,floorY}):null;
const wallFinish=walls?finishStreetWalls({base}):null;
const rooflineProof=roofline?finishRoofline({base,lots:townLots}):null;
const streetReturnProof=streetReturns?dressStreetReturns({scene,base,lots:townLots}):null;
const stableCourtProof=(stableCourt||stableYard)?dressStableCourt({scene,base,lots:townLots,skipRear:stableYard}):null;
const parkLawnsProof=(parkLawns||(blockLook==='linked-ward'&&opt.has('park-threshold'))||joinedWalk)?landscapeParkLawns({scene,floorY}):null;
const housingProof=housing?refitHousingCorners({scene,base,lots:townLots}):null;
const curtainProof=(curtains||['linked-ward','movers-yard','range-watercourt','stable-yard','town-walk'].includes(blockLook))?finishCurtains({base}):null;
const courtProof=courts?dressInnerCourts({scene,base,floorY,lots:townLots}):null;
const profileProof=profile?articulateResidentialRoofs({scene,base,lots:townLots}):null;
const fabricProof=fabric?finishStreetFabric({base}):null;
const thresholdProof=thresholds?fitTownThresholds({scene,base,lots:townLots,floorY}):null;
const sheltersProof=(plazaShelters||joinedWalk)?dressPlazaEdges({scene,floorY}):null;
const jambsProof=(gateJambs||joinedWalk)?dressGateJambs({scene,base,floorY,excludeGates:joinedWalk?new Set(westArrival?['Park','West']:['Park']):new Set()}):null;
const eastProof=eastOutside?await stageEastOutside({scene,floorY,transition:opt.has('east-transition')}):null;
const recessProof=recessedBays?buildRecessedBays({scene,base,lots:townLots,floorY}):null;
const pocketProof=(plannedPockets||courtLinkMode)?seedCourtTrees({scene,lots:townLots,floorY,includePockets:plannedPockets?null:new Set(['north lime tree','stable service pear'])}):null;
const plasterProof=districtPlaster?weatherDistrictPlaster({scene,base,lots:townLots}):null;
const yardFrontsProof=yardFronts?refurbishYardFronts({scene,base,lots:townLots,floorY}):null;
const vergeTerraceProof=vergeTerraces?plantVergeTerraces({scene,floorY,outerTrees:landscapeProof?.trees??[]}):null;
const supportsProof=exteriorSupports?carveWallSupports({scene,base,floorY}):null;
const apronsProof=exteriorAprons?weatherExteriorAprons({base}):null;
const moversPorchesProof=moversPorches?fitMoversPorches({scene,base,floorY}):null;
const perimeterHouseProof=perimeterHouses?refitPerimeterHouses({base,lots:townLots}):null;
const serviceSettProof=serviceSetts?relayServiceSetts({base,floorY}):null;
const parkGateProof=['park-loggias','linked-ward','town-walk'].includes(blockLook)?rebuildParkGate({scene,base,lots:townLots,floorY}):null;
const blockStudyProof=blockRebuild?rebuildSouthWard({scene,base,lots:townLots,floorY,clothCourt:['cloth-court','linked-ward','town-walk'].includes(blockLook)}):null;
const anchorProof=['anchored','cloth-court','linked-ward','town-walk'].includes(blockLook)?anchorWardLandmarks({scene,base,lots:townLots,floorY}):null;
const parkCrown=(blockLook==='linked-ward'&&opt.has('park-threshold')||joinedWalk)?crownParkThreshold({scene,base,floorY}):null;
const moversYard=(blockLook==='movers-yard'||joinedWalk)?rebuildMoversYard({scene,base,lots:townLots,floorY}):null;
const watercourt=(blockLook==='range-watercourt'||joinedWalk)?rebuildRangeWatercourt({scene,base,lots:townLots,floorY}):null;
const rebuiltStable=stableYard?renovateStableYard({scene,base,lots:townLots,floorY,replaceRearSetts:courtLinkMode}):null;
const mainStreet=mainRenovation?renovateMainStreet({scene,base,lots:townLots,floorY}):null;
const civicGatehouses=civicEast?renovateCivicGatehouses({scene,base,lots:townLots,floorY,crownFinish:opt.has('civic-crowns')}):null;
const westArrivalProof=westArrival?renovateWestArrival({scene,base,floorY}):null;
const northwestProof=northwestLanes?rebuildNorthwestLanes({scene,lots:townLots,base,floorY}):null;
const civicSquare=joinedWalk&&opt.has('civic-square')?fitCivicSquare({scene,base,floorY}):null;
const marketRoofs=joinedWalk&&opt.has('market-roofs')?rebuildMarketRoofs({scene,base,lots:townLots,floorY}):null;
const rangeVergeProof=rangeVerge?rebuildRangeVerge({scene,base,floorY}):null;
const courtLinks=courtLinkMode?fitCourtLinks({scene,base,lots:townLots,floorY}):null;
const moversTrade=joinedWalk&&opt.has('movers-trade')?rebuildMoversTrade({scene,base,floorY}):null;
const southCrossProof=southCross?rebuildSouthCrossReturns({scene,base,lots:townLots,floorY}):null;
const wardLighting=blockMorning?tuneWardLight({T,scene,sun,renderer}):null;
const townContact=joinedWalk&&opt.has('contact-light')?makeTownContactLight({T,scene,camera,sun,renderer}):null;
const renderReview=()=>townContact?townContact.render():renderer.render(scene,camera);
if(watercourt&&opt.has('animate-watercourt')){const ripple=(t)=>{watercourt.waterClock.value=t*.001;renderReview();requestAnimationFrame(ripple);};requestAnimationFrame(ripple);}
const joinedProof=joinedSurvey?checkTownWalk(floorY):null;
const footprints=[],viewSeats=new Map();
for(const stop of townWalkStops)if(joinedSurvey){
 const y=floorY(stop.eye[0],stop.eye[2]);
 if(y===null)throw Error('Town walk station has no original floor: '+stop.key);
 viewSeats.set(stop.key,[stop.eye[0],y+1.7,stop.eye[2]]);
 footprints.push({name:stop.key,eye:[stop.eye[0],y+1.7,stop.eye[2]],target:stop.aim,ground:y,stage:'staged; original floor support'});
}
for(const [name,p] of Object.entries(poses)){
 const [x,y,z]=p.eye;
 if(p.surface==='east'){
  const ground=eastProof?.floorEast(x,z)??null;
  if(ground!==null)viewSeats.set(name,[x,ground+1.7,z]);
  footprints.push({name,eye:ground===null?p.eye:[x,ground+1.7,z],target:p.aim,ground,stage:'staged East art only'});
 }else if(p.surface==='roof'){
  ray.set(top.set(x,y-.04,z),down);ray.far=3.4;
  const roof=ray.intersectObjects(floor,false).find(h=>{
   if(p.roofLot){
    if(!/w0b roof2/i.test(h.object.material?.name??''))return false;
    for(let o=h.object;o&&o!==base;o=o.parent){const m=o.name.match(/LOT[^0-9]*([0-9]+)/i);if(m&&Number(m[1])===p.roofLot)return true;}
    return false;
   }
   return /Zip.?House.*(rooftop.?plane|flat.?cyan.?shell)|Landing.?pad|roof.?deck/i.test(h.object.name);
  });
  if(!roof)throw Error('No supported rooftop deck at the sampled eye point');
  const seat=[x,roof.point.y+1.7,z];viewSeats.set(name,seat);
  footprints.push({name,eye:seat,target:p.aim,ground:roof.point.y,support:roof.object.name,stage:p.roofLot?'staged W9b gatehouse roof':'landed roof look'});
 }else if(p.surface==='air'){
  footprints.push({name,eye:p.eye,target:p.aim,ground:null,stage:'staged cable arrival'});
 }else if(p.targetLot){
  const ground=floorY(x,z);
  if(ground===null)throw Error('No original exterior ground for '+name);
  const seat=[x,ground+1.7,z],from=new T.Vector3(...seat);
  const look=new T.Vector3(...p.aim).sub(from);
  ray.set(from,look.clone().normalize());ray.far=look.length()+.2;
  const hit=ray.intersectObjects(floor,false)[0];
  let tag=null;
  for(let o=hit?.object;o&&o!==base;o=o.parent){const m=o.name.match(/LOT[^0-9]*([0-9]+)/i);if(m){tag=Number(m[1]);break;}}
  viewSeats.set(name,seat);
  footprints.push({name,eye:seat,target:p.aim,ground,stage:'outer sightline; upper partial only',requestedLot:p.targetLot,visibleLot:tag,hit:hit?.object?.name??null,hitHeight:hit?.point?.y??null});
 }else footprints.push({name,eye:p.eye,target:p.aim,ground:floorY(x,z)});
}
const lotAudit=opt.has('lot-audit'), cornerAudit=opt.has('corner-audit'), survey=opt.has('lot-survey');
const sweptFaces=townLots&&(lotAudit||survey)?lotSweep({lots:townLots,base,floorY}):null;
const sweptCorners=townLots&&(cornerAudit||survey)?lotSweep({lots:townLots,base,floorY,corners:true}):null;
const allAudit={...sweptFaces?.all,...sweptCorners?.all};
const streetTargets=opt.get('street-sightlines')==='ungraded'?
 await fetch('./ungraded-faces.json').then(r=>{if(!r.ok)throw Error('Missing ungraded face manifest');return r.json();}):null;
const wide=townLots&&opt.has('street-sightlines')?streetSightlines({lots:townLots,base,floorY,targets:streetTargets}):null;
const corners=townLots&&opt.has('corner-sightlines')?cornerSightlines({lots:townLots,base,floorY}):null;
Object.assign(allAudit,wide?.shots,corners?.shots);
window.cornerSightlines=()=>corners?.summary??[];
const narrow=townLots&&opt.has('narrow-sightlines')?traceNarrowAlleyFaces({lots:townLots,base,floorY}):[];
for(const q of narrow)if(q.pose)allAudit[q.key]=q.pose;
window.narrowSightlines=()=>narrow;
const exteriorSkyline=townLots&&opt.has('outer-skyline')?exteriorSkylineAudit({base,lots:townLots,floorY}):[];
for(const v of exteriorSkyline)if(v.pose)allAudit[v.key]=v.pose;
window.exteriorSkyline=()=>exteriorSkyline;
const weakLaneViews=townLots&&opt.has('weak-lanes')?scoutWeakLaneViews({base,lots:townLots,floorY}):[];
for(const q of weakLaneViews)if(q.pose)allAudit[q.key]=q.pose;
window.weakLaneViews=()=>weakLaneViews;
window.streetSightlines=()=>wide?.summary??[];
const choices=[...(sweptFaces?.choices??[]),...(sweptCorners?.choices??[])];
const front={1:'south',2:'north',3:'south',4:'north',5:'north',6:'south-east',7:'west',8:'south-west',9:'north-west'};
function representative(){
 if(!survey)return [];
 return townLots.map((_,i)=>{
  const id=i+1;
  const available=choices.filter(c=>c.lot===id&&c.chosen);
  const grade=c=>{
   const [x,,z]=c.pose.eye;
   const inside=x>=-127.9&&x<=-8.1&&z>=-59.9&&z<=59.9;
   return (c.face===front[id]?30:0)+(inside?6:0)+(c.face.includes('-')?3:0)+c.pose.reach-1.2*Math.abs(c.pose.offset);
  };
  available.sort((a,b)=>grade(b)-grade(a)||a.key.localeCompare(b.key));
  return {lot:id,choice:available[0]??null};
 });
}
const routeProof=opt.has('route-review')?reviewRouteContinuity({scene,base,floorWest:floorY,floorEast:eastProof?.floorEast}):null;
Object.assign(allAudit,routeProof?.photos);
window.routeReview=()=>routeProof;
window.lotAudit=()=>choices;
window.lotSurvey=()=>representative();
const wardView=(key,eye,aim,f)=>{
 camera.position.fromArray(eye);camera.fov=f;camera.updateProjectionMatrix();camera.lookAt(...aim);
 const a=eye[0],b=eye[2];sun.target.position.set(a,0,b);const [sx,sy,sz]=townContact?.sunOffset??wardLighting?.sunOffset??[-25,44,23];sun.position.set(a+sx,sy,b+sz);scene.updateMatrixWorld(true);
 renderReview();
 return {key,draws:renderer.info.render.calls,triangles:renderer.info.render.triangles};
};
window.reviewAt=key=>{
 const p=(joinedSurvey?townWalkStops.find(s=>s.key===key):null)??poses[key]??allAudit[key];if(!p)throw Error('Unknown review key '+key);
 return wardView(key,viewSeats.get(key)??p.eye,p.aim,p.f);
};
window.walkTown=(route,u)=>{
 if(!joinedSurvey)throw Error('Town walk camera is only available in the town comparison');
 const q=townWalkSeat(route,Number(u),floorY);
 return {...wardView(route,q.eye,q.aim,61),...q};
};
window.walkWard=t=>{
 if(!blockStudy)throw Error('Ward walk is only available in the comparison preview');
 const u=T.MathUtils.clamp(Number(t),0,1);
 const x=-98.35-26.13*u,z=34.05+.23*Math.sin(u*3.6);
 const y=floorY(x,z);
 if(y===null||y<-.07||y>.23)throw Error('No original support under ward comparison camera');
 const aim=[Math.max(-127.38,x-7.8),2.5+.28*Math.sin(4.37*u),34.09+1.16*Math.sin(6.4*u)];
 return {...wardView('walk-ward',[x,y+1.7,z],aim,63),u,eye:[x,y+1.7,z],aim,sourceFloor:y};
};
window.reviewReceipt=()=>({bounds:[b0.min.toArray(),b0.max.toArray()],footprints,approaches:caseProof,frontages:frontageProof,civic:plazaProof,envelopes:envelopeProof,landscape:landscapeProof,gateLinks:gateLinkProof,wallFinish,roofline:rooflineProof,returns:streetReturnProof,stableCourt:stableCourtProof,parkLawns:parkLawnsProof,housingCorners:housingProof,curtainWalls:curtainProof,streetFabric:fabricProof,innerCourts:courtProof,residentialRoofs:profileProof,thresholds:thresholdProof,plazaShelters:sheltersProof,gateJambs:jambsProof,eastOutside:eastProof?.receipt??null,recessedBays:recessProof,courtTrees:pocketProof,districtPlaster:plasterProof,yardFronts:yardFrontsProof,vergeTerraces:vergeTerraceProof,wallSupports:supportsProof,exteriorAprons:apronsProof,moversPorches:moversPorchesProof,perimeterHouses:perimeterHouseProof,serviceSetts:serviceSettProof,blockStudy:blockStudyProof,parkGate:parkGateProof,parkThreshold:parkCrown,moversYard,watercourt,rebuiltStable,mainStreet,civicGatehouses,westArrivalProof,northwestProof,civicSquare,marketRoofs,rangeVergeProof,courtLinks,southCrossProof,moversTrade,townContactLight:townContact?.receipt??null,joinedProof,blockAnchors:anchorProof,wardLighting,routeVisualReview:routeProof?.receipts??null,source:'Exact tracked Range Gate predecessor'});
window.reviewAt('range-in');
if(joinedSurvey&&opt.has('review-controls'))mountTownWalkReview({reviewAt:window.reviewAt,walkTown:window.walkTown,joined:joinedWalk});
document.documentElement.dataset.ready='true';
if(blockStudy&&opt.has('animate-ward')){
 const begin=performance.now();
 const tick=now=>{window.walkWard(Math.min(1.,(now-begin)/6500));if(now-begin<6500)requestAnimationFrame(tick);};
 requestAnimationFrame(tick);
}
