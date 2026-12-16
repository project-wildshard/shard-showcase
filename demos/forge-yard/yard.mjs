import {createBellowsHeat} from './executioner-bellows-heat.mjs';
import {createExecutionerFurnaceStage,gradeWalkerForFurnace,executionerFoundryReflection} from './executioner-furnace-stage.mjs';
import {buildFurnaceExecutioner} from './executioner-furnace-body.mjs';
import {bindExecutionerMantle} from './executioner-mantle-motion.mjs';
import {executionerContact} from './executioner-contact.mjs';
import {cleanroomEntry,CLEANROOMS} from './cleanroom-entry.mjs';
import {temperedPlateFor} from '../executioner-look/tempered-plate.mjs';
import {executionerProfile,guardBlendNext} from './executioner-profile.mjs';
import {allowExecutionerReadCamera,createExecutionerPortraitRead,createExecutionerReadCamera,createSparFraming} from './spar-framing.mjs';
import {EXECUTIONER,EXECUTIONER_RETURN,EXECUTIONER_STALK,EXECUTIONER_TURN,EXECUTIONER_BELLOWS,BELLOWS_BREAK,STALK_STEP,TURN_STEP,bellowsPhase,executionerPhase} from './executioner-spar.mjs';
import {applyFoundryMaterial} from '../executioner-look/foundry-material.mjs';
import {SIGNATURE_STRIKES,walkerStrike,walkerStrikePhase} from './walker-strike.mjs';
import {beaconThrustWeight,createThrustAlignment} from './thrust-alignment.mjs';
import {DUEL_CAMERA_AXIS,SPAR_CAMERA_AXIS,DETAIL_SPAR_AXIS,DUEL_CAMERA_FOV,duelDistance} from './duel-camera.mjs';
import {createImpactEffects,surfaceCue} from './impact-effects.mjs';
import {createSurgeFx} from './breakwater-surge-fx.mjs';
import {SURGE} from './breakwater-surge.mjs';
import {createSnareTell} from './snare-tell.mjs';
import {createBreakwaterGantry,GANTRY_Z,GANTRY_HEIGHT_SCALE} from './breakwater-gantry.mjs';
import {createBreakwaterDressing} from './breakwater-dressing.mjs';
import {createFoundryDressing} from './foundry-dressing.mjs';
import {addForgeFilterBank} from './forge-filter-bank.mjs';
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {ARENA,COVER,WEAPONS,WALKER_DODGE_SECONDS,ramOpen,wardenOpen,RAM_OPEN_SECONDS,sweepRadius,create,spawn,press,select,tick,MORTAR_RADIUS,CROSS_HALF_WIDTH,RELAY_RADIUS,STILT_RADIUS,splitMarks,SEED_RADIUS,FLANK_RADIUS,HARROW_WIND,seedMarks,harrowLine,lockOpen,LOCK_HALF_WIDTH,LOCK_VENT_RADIUS,LOOM_INNER,LOOM_OUTER,LOOM_CORE,RAY_WING_OFFSET,RAY_WING_HALF,RAY_KEEL_HALF,RAY_NEAR} from './arena.mjs';
import {VARIANTS} from './variants.mjs';

const $=n=>document.querySelector('#'+n);
const wrap=$('yard'),notice=$('notice'),human=$('hero'),rival=$('enemy');
const set=(el,text)=>{if(el.textContent!==String(text))el.textContent=text;};
const enemyBase=new URL('../../art/actors/dock-enemies/',location.href);
const specialistBase=new URL('../../art/actors/dock-specialists/',location.href);
const ordnanceBase=new URL('../../art/actors/dock-ordnance/',location.href);
const foundryBase=new URL('../../art/actors/dock-foundry/',location.href);
const terminalBase=new URL('../../art/actors/dock-terminal/',location.href);
const lockkeeperBase=new URL('../../art/actors/dock-lockkeeper/',location.href);
const rayBase=new URL('../../art/actors/dock-ray/',location.href);
const loomBase=new URL('../../art/actors/dock-loom/',location.href);
const weaponBase=new URL('../../art/weapons/',location.href);
const clipNames={idle:'Idle',move:'Move',turn:'Turn',feint:'Move',windup:'Windup',active:'Attack',recover:'Recover',hit:'Hit',defeat:'Defeat'};
const mat=(c,metal=.45,rough=.46)=>new T.MeshStandardMaterial({color:c,metalness:metal,roughness:rough});
const basic=(c,opacity)=>new T.MeshBasicMaterial({color:c,transparent:true,opacity,depthWrite:false,side:T.DoubleSide});
const mesh=(g,m)=>new T.Mesh(g,m);
function box(parent,sz,pos,m){
 const o=mesh(new T.BoxGeometry(...sz),m);o.position.set(...pos);parent.add(o);return o;
}
function joint(parent,x,y,z){
 const o=new T.Group();o.position.set(x,y,z);parent.add(o);return o;
}
const clamp=(v,a,b)=>Math.max(a,Math.min(v,b));
const face=(x,z)=>Math.atan2(x,z);

try{
 const render=new T.WebGLRenderer({antialias:true,powerPreference:'low-power'});
 render.setPixelRatio(Math.min(devicePixelRatio,1.5));render.toneMapping=T.ACESFilmicToneMapping;render.toneMappingExposure=1.16;
 wrap.prepend(render.domElement);
 const query=executionerProfile(new URL(location.href).searchParams);
 const spar=query.get('opponent')==='executioner';
 const cleanroom=spar?cleanroomEntry(query):null;
 const furnaceBody=cleanroom==='featured'&&query.get('skin')==='furnace';
 const skylight=furnaceBody&&query.get('light')==='skylight';
 const heroPreset=query.get('hero')??(cleanroom&&!furnaceBody?'work-armor':'base');
 const heroArmor=['work-armor','floodline','kiln-surveyor','tidemark-salvager','estuary-courier'].includes(heroPreset)?heroPreset:null;
 const returning=spar&&query.get('recovery')==='step';
 const requestedCostume=query.get('costume');
 const costume=returning&&['split','glove'].includes(requestedCostume)?requestedCostume:null;
 const costumeModel=costume==='glove'?'glove-finish.glb':costume==='split'?'costume-study.glb':null;
 const stalking=costume==='glove'&&query.get('gait')==='stalk';
 const reactions=stalking&&query.get('reaction')==='play';
 const requestedFace=query.get('face');
 const faceStyle=reactions&&['recessed','cowl'].includes(requestedFace)?requestedFace:null;
 const plantedTurn=faceStyle==='cowl'&&query.get('turn')==='step';
 const faceModel=faceStyle==='cowl'?'cowl-finish.glb':faceStyle==='recessed'?'visor-finish.glb':'reaction-finish.glb';
 const bellows=plantedTurn&&query.get('special')==='bellows';
 const forgedBoots=bellows&&query.get('boots')==='forge';
 const oxideCoat=forgedBoots&&query.get('coat')==='oxide';
 const gillVisor=oxideCoat&&query.get('visor')==='gill';
 const heavyBellows=gillVisor&&query.get('motion')==='weighted';
 const drapedShoulder=heavyBellows&&query.get('shoulder')==='draped';
 const leadingTurn=drapedShoulder&&query.get('gaze')==='lead';
 const tailoredUnderlayer=leadingTurn&&query.get('cloth')==='tailored';
 const closedGuard=tailoredUnderlayer&&query.get('guard')==='closed';
 const seamedHood=closedGuard&&query.get('hood')==='seamed';
 const forgedStalk=seamedHood&&query.get('legs')==='forged';
 const tempered=query.get('finish')==='tempered';
 const settledApron=forgedStalk&&query.get('apron')==='settled';
 const authoredRim=settledApron&&tempered&&query.get('rim')==='authored';
 const firedVisor=authoredRim&&query.get('enamel')==='fired';
 const fullMail=firedVisor&&query.get('mail')==='links';
 const furnaceLight=forgedBoots&&query.get('light')==='furnace';
 const framing=plantedTurn&&['clear','steady'].includes(query.get('frame'))?query.get('frame'):null;
 const detailLens=drapedShoulder&&!framing&&query.get('lens')==='detail';
 const splitView=framing?createSparFraming({steady:framing==='steady'}):null;
 const readCamera=furnaceBody&&detailLens&&!splitView?createExecutionerReadCamera({frontal:query.get('angle')==='crest'}):null;
 const coast=!spar&&query.get('arena')==='breakwater';
 const shift=!spar&&query.get('trial')==='double-shift';
 const sky=coast?0x496972:furnaceBody?(skylight?0x354652:0x1a272d):0x172b34;
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(DUEL_CAMERA_FOV,1,.09,85);
 scene.background=new T.Color(sky);scene.fog=new T.FogExp2(sky,coast?.028:skylight?.058:.036);
 const pmrem=new T.PMREMGenerator(render);
 if(furnaceBody)scene.environment=executionerFoundryReflection(pmrem).texture;
 else{
  const env=new RoomEnvironment();
  scene.environment=pmrem.fromScene(env,.06).texture;env.dispose();
 }
 scene.environmentIntensity=furnaceLight?.30:.40;pmrem.dispose();
 scene.add(new T.HemisphereLight(furnaceBody?0xb3d3e0:0xa6dce7,coast?0x3b4b53:0x302822,coast?1.43:furnaceBody?(skylight?.92:.47):furnaceLight?.86:1.18));
 const key=new T.DirectionalLight(coast?0xffd9bd:0xffdabd,coast?2.8:2.44);key.position.set(-6,11,4);scene.add(key);
 const rim=new T.DirectionalLight(0x86cafa,furnaceBody?2.0:furnaceLight?1.66:1.28);rim.position.set(8,6,-8);scene.add(rim);
 if(furnaceBody){
  // Two authored light directions, not a glowing outline. Keep the floor
  // and telegraph visible, let the steel and wool resolve separately.
  key.color.setHex(0xc2d8ed);key.intensity=3.05;key.position.set(-9.54,3.75,-4.31);
  rim.position.set(4.2,4.0,-4.8);rim.color.setHex(0xf4c7a7);rim.intensity=1.47;
  // Soft spill from the work bay lights the face and apron without
  // lifting the entire far wall out of shadow.
  const bounce=new T.SpotLight(0xffe2c7,43,16,.58,.91,2);
  bounce.position.set(2.45,4.25,4.15);
  bounce.target.position.set(0,1.4,-.70);
  scene.add(bounce,bounce.target);
  scene.environmentIntensity=.83;
  render.toneMappingExposure=1.08;
  if(skylight){
   // A larger overhead bounce raises the window-side planes, not every
   // surface equally. It keeps the hearth warmer than the outside light.
   key.color.setHex(0xe6efff);key.intensity=2.28;
   rim.intensity=.87;
   bounce.color.setHex(0xe0ecf4);bounce.intensity=61;
   scene.environmentIntensity=.95;
   render.toneMappingExposure=1.12;
  }
  render.shadowMap.enabled=true;
  render.shadowMap.type=T.PCFShadowMap;
  key.target.position.set(0,0,-1.2);scene.add(key.target);
  key.castShadow=true;
  const shadowRes=innerWidth<600?768:1024;
  key.shadow.mapSize.set(shadowRes,shadowRes);
  Object.assign(key.shadow.camera,{left:-5.5,right:5.5,top:5.5,bottom:-5.5,near:.25,far:21});
  key.shadow.camera.updateProjectionMatrix();
  key.shadow.bias=-.00023;key.shadow.normalBias=.013;
 }
 if(furnaceLight){
  render.shadowMap.enabled=true;render.shadowMap.type=T.PCFShadowMap;
  render.toneMappingExposure=1.12;
  key.color.setHex(0xffb880);key.intensity=2.9;key.position.set(-4.8,7.8,5.1);
  key.target.position.set(0,0,-1.5);scene.add(key.target);
  key.castShadow=true;key.shadow.mapSize.set(1024,1024);
  Object.assign(key.shadow.camera,{left:-7.2,right:7.2,top:7.2,bottom:-7.2,near:.3,far:29});
  key.shadow.camera.updateProjectionMatrix();key.shadow.bias=-.00025;key.shadow.normalBias=.018;
  wrap.dataset.lightStudy='furnace';wrap.dataset.shadowPixels='1024';
 }

 const updateSurge=coast?createSurgeFx(scene):null;
 const gantry=coast?createBreakwaterGantry(scene):null;
 let gantryClock=0;
 const tideNotice=$('tide');
 const dressing=coast?createBreakwaterDressing(scene,COVER):createFoundryDressing(scene,COVER);
 if(furnaceBody)createExecutionerFurnaceStage(scene,{skylight});
 if(furnaceLight||furnaceBody)scene.traverse(o=>{
  if(o.isMesh&&o.material&&!o.material.transparent)o.receiveShadow=true;
 });
 if(coast){
  document.title='Signal Breakwater | Wildshard Combat Prototype';
  $('arena-name').firstChild.data='Signal ';
  $('arena-name').querySelector('span').textContent='Breakwater';
 }
 wrap.dataset.sceneKit=coast?'signal-breakwater':'foundry-evening';
 wrap.dataset.lightPools=String(dressing.lightPools);
 wrap.dataset.practicalLights=String(dressing.practicalLights);
 wrap.dataset.sceneBatches=String(dressing.batches+(gantry?.batches??0));
 wrap.dataset.sceneInstances=String(dressing.instances+(gantry?.instances??0));
 wrap.dataset.sceneCover=String(dressing.coverCount);
 if(dressing.wallModules)wrap.dataset.wallModules=String(dressing.wallModules);

 const loader=new GLTFLoader(),alivePlayer=joint(scene,0,0,0);
 const sceneryBase=new URL('../../art/props/forge-filter-bank/',location.href);
 const filters=coast?Promise.resolve():addForgeFilterBank(scene,loader,sceneryBase,ARENA)
  .then(count=>{wrap.dataset.filterFixtures=String(count);})
  .catch(()=>{wrap.dataset.filterFixtures='unavailable';});
 function shadow(parent,scale){
  if(furnaceLight)return null;
  const o=mesh(new T.CircleGeometry(scale,24),basic(0x081116,.39));
  o.rotation.x=-Math.PI/2;o.position.y=.012;parent.add(o);return o;
 }
 shadow(alivePlayer,.49);
 const grip=new T.Group(),gripPoint=new T.Vector3(),aimMarker=new T.Vector3();
 const aimThrust=createThrustAlignment();
 const thrustKits=new Set(['016','021','025']);
 let weaponBasis=null;
 let walker=null,heroHit=0,heroTurn=0,heroYaw=Math.PI;
 const heroClips=['Idle','Stride','Turn','Dodge','Hit','Defeat','Sweep','Chop','Thrust',...Object.values(SIGNATURE_STRIKES)];
 async function loadWalker(){
  const heroFile=heroArmor?'walker-'+heroArmor+'.glb':'walker.glb';
  const g=await loader.loadAsync(new URL('../../art/actors/forge-walker/'+heroFile,location.href).href);
  if(heroArmor)wrap.dataset.heroArmor=heroArmor;
  if(furnaceBody)gradeWalkerForFurnace(g.scene);
  const hand=g.scene.getObjectByName('grip_R');
  const clips=Object.fromEntries(g.animations.map(a=>[a.name,a]));
  if(!hand||!g.scene.getObjectByName('ground_socket')||heroClips.some(n=>!clips[n]))throw Error('Walker rig or animation missing');
  if(furnaceLight||furnaceBody)g.scene.traverse(o=>{
   if(o.isMesh){o.castShadow=true;o.receiveShadow=true;}
  });
  alivePlayer.add(g.scene);hand.add(grip);
  walker={mixer:new T.AnimationMixer(g.scene),clips,name:null,last:null};
  wrap.dataset.heroRig='Walker';wrap.dataset.weaponSocket=hand.name;
 }
 function heroPose(name,seconds=0,scrub=false){
  if(name===walker.name)return;
  const a=walker.mixer.clipAction(walker.clips[name]).reset();
  if(['Idle','Stride'].includes(name)){a.setLoop(T.LoopRepeat,Infinity);a.clampWhenFinished=false;}
  else{a.setLoop(T.LoopOnce,1);a.clampWhenFinished=true;}
  if(seconds)a.setDuration(seconds);
  a.paused=scrub;
  if(walker.last){const fade=name==='Dodge'?.035:.063;walker.last.fadeOut(fade);a.fadeIn(fade);}
  a.play();walker.name=name;walker.last=a;
  wrap.dataset.heroClip=name;
 }
 const warningPlane=mesh(new T.PlaneGeometry(1,1),basic(0xff552f,.29));
 const snareTell=createSnareTell(scene);
 const warningRing=mesh(new T.RingGeometry(.88,1,64),basic(0xff552f,.74));
 // Three reusable decals; the bright outside edge is the same radius as damage.
 const sweepMarks=joint(scene,0,.032,0);
 sweepMarks.rotation.x=-Math.PI/2;sweepMarks.visible=false;
 const sweepDecal=(geometry,color,opacity,order)=>{
  const m=basic(color,opacity);m.toneMapped=false;
  const o=mesh(geometry,m);o.renderOrder=order;sweepMarks.add(o);return o;
 };
 const sweepFill=sweepDecal(new T.CircleGeometry(.988,64),0xa63420,.21,4);
 const sweepEdge=sweepDecal(new T.RingGeometry(.981,1,64),0xff7843,.86,5);
 const sweepClockGeo=new T.RingGeometry(.896,.942,64);
 const sweepClock=sweepDecal(sweepClockGeo,0xffc376,.92,6);
 sweepClock.rotation.z=Math.PI/2;
 const rayTellGroup=joint(scene,0,.040,0);rayTellGroup.visible=false;
 const rayStrip=(offset,half,color,edge)=>{
  const g=new T.Group();rayTellGroup.add(g);g.position.x=offset;
  const decal=(w,h,x,z,y,c,a)=>{
   const m=basic(c,a);m.toneMapped=false;
   const o=mesh(new T.PlaneGeometry(w,h),m);o.rotation.x=-Math.PI/2;o.position.set(x,y,z);g.add(o);return o;
  };
  const fill=decal(half*2,1,0,.5,0,color,.24);
  for(const sign of [-1,1])decal(.028,1,sign*(half-.014),.5,.005,edge,.93);
  for(const t of [.12,.50,.88])decal(half*1.48,.030,0,t,.007,edge,.75);
  return {g,fill};
 };
 const rayWings=[-RAY_WING_OFFSET,RAY_WING_OFFSET].map(x=>rayStrip(x,RAY_WING_HALF,0x27a78d,0x83f0cd));
 const rayKeel=rayStrip(0,RAY_KEEL_HALF,0xc04422,0xffa46a);
 const loomMarks=joint(scene,0,.036,0);
 loomMarks.rotation.x=-Math.PI/2;loomMarks.visible=false;
 const loomMark=(g,c,o)=>{const m=basic(c,o);m.toneMapped=false;const decal=mesh(g,m);loomMarks.add(decal);return decal;};
 const loomAnnulus=loomMark(new T.RingGeometry(LOOM_INNER,LOOM_OUTER,80),0xd56322,.32);
 const loomInner=loomMark(new T.RingGeometry(LOOM_INNER,LOOM_INNER+.032,80),0xffb269,.91);
 const loomOuter=loomMark(new T.RingGeometry(LOOM_OUTER-.033,LOOM_OUTER,80),0xffad5e,.88);
 const loomCenter=loomMark(new T.CircleGeometry(LOOM_CORE,80),0xe44727,.31);
 const loomCenterEdge=loomMark(new T.RingGeometry(LOOM_CORE-.042,LOOM_CORE,80),0xffad4e,.94);
 const pulseRing=mesh(new T.RingGeometry(.77,1,56),basic(0xffa241,.68));
 const counterRing=mesh(new T.RingGeometry(.92,1,54,1,0,Math.PI*1.66),basic(0x53ffff,.92));
 for(const o of [warningPlane,warningRing,pulseRing,counterRing]){o.rotation.x=-Math.PI/2;o.visible=false;scene.add(o);}
 const fan=(half,color)=>{
  const g=new T.CircleGeometry(1,44,Math.PI*.5-half,half*2),o=mesh(g,basic(color,.32));
  o.rotation.x=-Math.PI/2;o.visible=false;scene.add(o);return o;
 };
 const intakeFan=fan(Math.acos(.89),0xee744e),jetFan=fan(Math.acos(.84),0xee5a36);
 const harrowFan=fan(HARROW_WIND,0xe86a39);
 const harrowTrace=mesh(new T.BoxGeometry(.085,.052,1),basic(0xff8f4b,.92));harrowTrace.visible=false;scene.add(harrowTrace);
 const splitRings=[0,1,2].map(i=>{
  const o=mesh(new T.RingGeometry(.88,1,56),basic(i?0xfcac43:0xf85d39,.77));
  o.rotation.x=-Math.PI/2;o.visible=false;scene.add(o);return o;
 });
 const effects=createImpactEffects(scene),tipPoint=new T.Vector3(),weaponBasePoint=new T.Vector3(),weakPoint=new T.Vector3();
 let fxTip=null,fxGrip=null,previousSlash=null,hitSerial=0,prevFxPhase='';
 const shellShot=mesh(new T.IcosahedronGeometry(.13,1),basic(0xffad68,.99));
 const muzzleTrace=mesh(new T.BoxGeometry(.045,.045,1),basic(0xff996b,.88));
 scene.add(shellShot,muzzleTrace);shellShot.visible=muzzleTrace.visible=false;
 let noticeUntil=0,salvoFlash=0,bellowsFlash=null;
 const bellowsHeat=furnaceBody&&bellows?createBellowsHeat(scene,BELLOWS_BREAK.radius):null;
 const hotDisc=bellows?mesh(new T.CircleGeometry(1,64),basic(0xe87425,.10)):null;
 const hotEdge=bellows?mesh(new T.RingGeometry(.97,1,64),basic(0xffbb62,.92)):null;
 const hotSweep=bellows?mesh(new T.RingGeometry(.91,1,64),basic(0xffd17e,.9)):null;
 if(bellows)for(const o of [hotDisc,hotEdge,hotSweep]){
  o.rotation.x=-Math.PI/2;o.visible=false;scene.add(o);
 }
 function say(text,until=1){set(notice,text);noticeUntil=s.time+until;}
 const actorBases=[enemyBase,specialistBase,ordnanceBase,foundryBase,terminalBase,lockkeeperBase,loomBase,rayBase];
 const manifests=spar?[]:await Promise.all(actorBases.map(path=>fetch(new URL('manifest.json',path)).then(r=>{if(!r.ok)throw Error('Enemy manifest missing');return r.json();})));
 const data={enemyTypes:spar?[{...(bellows?EXECUTIONER_BELLOWS:plantedTurn?EXECUTIONER_TURN:stalking?EXECUTIONER_STALK:returning?EXECUTIONER_RETURN:EXECUTIONER),
  ...(cleanroom?{name:CLEANROOMS[cleanroom],model:'attempt.glb'}:forgedBoots?{model:fullMail?'full-mail-study.glb':firedVisor?'enamel-study.glb':authoredRim?'authored-rim-study.glb':settledApron?'settled-apron-study.glb':forgedStalk?'forged-hip-study.glb':seamedHood?'hoodfold-study.glb':closedGuard?'closed-guard-study.glb':tailoredUnderlayer?'quilt-study.glb':leadingTurn?'lead-turn-study.glb':drapedShoulder?'fitted-mantle-study.glb':heavyBellows?'heavy-bellows-study.glb':gillVisor?'gill-visor-study.glb':oxideCoat?'oxidecoat-study.glb':'boots-finish.glb'}:reactions&&!plantedTurn?{model:faceModel}:!stalking&&costumeModel?{model:costumeModel}:{}),source:new URL(cleanroom?'../executioner-cleanrooms/'+cleanroom+'/':'../executioner-look/',location.href)}]:
  manifests.flatMap((d,i)=>d.enemyTypes.map(a=>({...a,source:actorBases[i]})))};
 if(spar){
  document.title='Foundry Executioner | Local Spar';
  if(cleanroom)wrap.dataset.cleanroom=cleanroom;
  wrap.dataset.spar='executioner';
  wrap.dataset.recovery=returning?'step':'planted';
  if(costume)wrap.dataset.costume=costume;
  if(stalking)wrap.dataset.gait='stalk';
  if(reactions)wrap.dataset.reactions='authored';
  if(faceStyle)wrap.dataset.face=faceStyle;
  if(plantedTurn)wrap.dataset.turnStudy='step';
  if(bellows)wrap.dataset.specialStudy='bellows';
  if(forgedBoots)wrap.dataset.boots='forge';
  if(oxideCoat)wrap.dataset.coatStudy='oxide';
  if(gillVisor)wrap.dataset.visorStudy='gill';
  if(heavyBellows)wrap.dataset.bellowsMotion='weighted';
  if(drapedShoulder)wrap.dataset.shoulderStudy='draped';
  if(leadingTurn)wrap.dataset.gazeStudy='lead';
  if(tailoredUnderlayer)wrap.dataset.clothStudy='tailored';
  if(closedGuard)wrap.dataset.guardStudy='closed';
  if(seamedHood)wrap.dataset.hoodStudy='seamed';
  if(forgedStalk)wrap.dataset.legStudy='forged';
  if(settledApron)wrap.dataset.apronStudy='settled';
  if(settledApron&&tempered)wrap.dataset.finishStudy='tempered';
  if(firedVisor)wrap.dataset.enamelStudy='fired';
  if(fullMail)wrap.dataset.mailStudy='links';
  if(detailLens)wrap.dataset.lens='detail';
  if(splitView)wrap.dataset.framing=framing;
  set(wrap.querySelector('.tag'),'Wildshard / local spar');
  for(const n of ['next','trial-link'])$(n).hidden=true;
  $('rival').parentElement.hidden=true;
 }
 const shiftRivals=['WSC-ENM-001','WSC-ENM-002'].map(id=>data.enemyTypes.findIndex(e=>e.id===id));
 if(shift&&shiftRivals.some(n=>n<0))throw Error('Double Shift roster missing');
 let round=0,banked=0;
 const shiftBoard=$('shift-board'), winNext=$('win-next'), bout=$('bout'), bench=$('bench');
 if(shift){
  wrap.dataset.trial='double-shift';
  shiftBoard.hidden=false;
  $('next').hidden=true;$('rival').parentElement.hidden=true;
  $('reset').textContent='Restart trial';
  $('trial-link').textContent='Free sparring';
  $('trial-link').href=coast?'?arena=breakwater':'?';
 }else if(coast)$('trial-link').href='?arena=breakwater&trial=double-shift';
 const artists=new Map(),loadingModels=new Map();
 function loadRival(n){
  if(artists.has(n))return Promise.resolve(artists.get(n));
  if(loadingModels.has(n))return loadingModels.get(n);
  const a=data.enemyTypes[n];
  const result=loader.loadAsync(new URL(a.model,a.source).href)
   .then(model=>{
    let finishedPlates=0,authoredRims=0;
    if(spar)model.scene.traverse(o=>{
     if(!o.isMesh)return;
     const plate=!cleanroom&&tempered&&settledApron?temperedPlateFor(o,authoredRim):null;
     if(plate){o.material=o.material.clone();finishedPlates++;if(plate.authored)authoredRims++;}
     if(!cleanroom)applyFoundryMaterial(o.material,true,plate);
     o.castShadow=true;o.receiveShadow=true;
     if(o.isSkinnedMesh)o.frustumCulled=false;
    });
    if(!cleanroom&&settledApron&&tempered)wrap.dataset.finishPlates=String(finishedPlates);
    if(!cleanroom&&authoredRim)wrap.dataset.authoredRims=String(authoredRims);
    if(furnaceBody){
     model.furnaceBody=buildFurnaceExecutioner(model.scene,{batch:query.get('batch')==='forge'});
     wrap.dataset.executionerSkin='furnace';
     wrap.dataset.executionerDrawGroups=JSON.stringify(model.furnaceBody.drawGroups);
    }
    artists.set(n,model);return model;
   })
   .finally(()=>loadingModels.delete(n));
  loadingModels.set(n,result);return result;
 }
 let s=create(data.enemyTypes,{breakwater:coast}),i=0,variant=null,enemy=null,actor=null,weapon=null,wmix=null,wa=null,sequence=0,who=-1;
 const opts=$('weapon');
 for(const w of WEAPONS){const o=document.createElement('option');o.value=w.id;o.textContent=w.name;opts.append(o);}
 const variants=$('variant'),picker=$('rival');
 for(const [n,rival] of data.enemyTypes.entries()){
  const o=document.createElement('option');o.value=String(n);o.textContent=rival.name;picker.append(o);
 }
 for(const v of [{id:'',name:'Base type'},...VARIANTS]){
  const o=document.createElement('option');o.value=v.id;o.textContent=v.id?'Variant: '+v.name:v.name;
  o.title=v.rule??'Original rig and attack';variants.append(o);
 }
 const vCopper=mat(0xaa592b),vViolet=mat(0x685598),vPlating=mat(0x98a5a7,.88,.27),vTeal=new T.MeshBasicMaterial({color:0x67e4d5}),vAmber=new T.MeshBasicMaterial({color:0xffb450});
 function kit(b,parent){
  if(!b.variant)return null;
  const layer=joint(parent,0,0,0),h=b.height,w=b.radius;
  if(b.variant==='rusher'){
   for(const s of [-1,1]){
    box(layer,[.22,.17,.51],[s*w*.80,.57*h,-w*.62],vCopper).rotation.x=.27;
    box(layer,[.17,.12,.06],[s*w*.80,.54*h,-w*.62-.26],vAmber);
   }
  }else if(b.variant==='bulwark'){
   for(const q of [-1,1]){
    box(layer,[.23,.38,.50],[q*w*.76,.58*h,.34],vPlating).rotation.y=q*.32;
    box(layer,[.10,.07,.044],[q*w*.76,.58*h,.58],vAmber);
   }
  }else if(b.variant==='feinter'){
   for(const q of [-1,1]){
    box(layer,[.35,.095,.18],[q*w*.90,.70*h,.04],vViolet).rotation.z=q*.51;
    box(layer,[.085,.07,.039],[q*w*1.12,.78*h,.11],vTeal);
   }
  }else if(b.variant==='echo'){
   for(const q of [-1,1]){
    box(layer,[.075,.36,.08],[q*w*.36,h+.075,-.06],vPlating).rotation.z=q*.18;
    box(layer,[.115,.067,.11],[q*w*.39,h+.255,-.06],vTeal);
   }
  }else{
   const coil=mesh(new T.TorusGeometry(.235,.057,8,20),vCopper);layer.add(coil);
   coil.rotation.x=-Math.PI/2;coil.position.y=.89*h;
   box(layer,[.15,.25,.15],[0,.90*h,0],vAmber);
  }
  return layer;
 }
 const cache=new Map();
 function weaponURL(id){return new URL(id==='014'?'signal-shear/signal-shear.glb':'forge-roster/'+id+'.glb',weaponBase).href;}
 async function loadWeapon(id){
  const t=++sequence;
  if(!cache.has(id))cache.set(id,loader.loadAsync(weaponURL(id)));
  const g=await cache.get(id);
  if(t!==sequence)return;
  if(weapon)grip.remove(weapon);
  weapon=new T.Group();weapon.rotation.x=Math.PI/2;weapon.rotation.z=-.22;weaponBasis=weapon.quaternion.clone();
  weapon.add(g.scene);grip.add(weapon);
  fxTip=g.scene.getObjectByName('tip_socket');fxGrip=g.scene.getObjectByName('grip_socket');
  if(!fxTip||!fxGrip)throw Error('Weapon motion sockets missing');
  wrap.dataset.fxSockets=fxGrip.name+','+fxTip.name;
  wmix=new T.AnimationMixer(g.scene);wa=g.animations.find(c=>c.name==='Arc_Cut'||c.name.startsWith('Attack_'));
  if(!wa)throw Error('Weapon attack clip missing');
  wrap.dataset.equipped=id;
 }
 function updateHealth(p){human.value=p.hp;set($('hero-hp'),p.hp);rival.max=enemy.maxHp;rival.value=enemy.life;set($('enemy-hp'),enemy.life);}
 function start(n,carryHp=null){
  if(actor){
   actor.mixer.stopAllAction();
   actor.kiln?.gates.forEach((o,j)=>{o.position.x=actor.kiln.rests[j];});
   if(actor.kit){actor.kit.traverse(o=>o.geometry?.dispose());actor.kit.removeFromParent();}
   actor.contact?.dispose();
   scene.remove(actor.group);
  }
  const old=s.weapon;
  delete wrap.dataset.lockRelease;
  delete wrap.dataset.rayRelease;
  delete wrap.dataset.rayTell;
  delete wrap.dataset.loomRelease;
  delete wrap.dataset.loomTell;
  s=create(data.enemyTypes,{breakwater:coast});select(s,old);
  if(spar){
   s.player.z=.65;who=-1;
   delete wrap.dataset.contact;wrap.dataset.contactCount='0';
   wrap.dataset.pose='idle';wrap.dataset.strikeTime='0';delete wrap.dataset.turnCompleteYaw;delete wrap.dataset.bellowsResult;wrap.dataset.bellowsCount='0';bellowsFlash=null;
  }
  if(carryHp!==null)s.player.hp=carryHp;
  heroYaw=face(...s.player.face);heroHit=heroTurn=0;
  effects.clear();previousSlash=null;prevFxPhase='';wrap.dataset.fxPhase='idle';wrap.dataset.fxKind='';
  if(walker){walker.mixer.stopAllAction();walker.name=walker.last=null;heroPose('Idle');}
  i=n;picker.value=String(n);enemy=spawn(s,i,{x:0,z:-2.45},variant);
  const g=artists.get(i);const group=joint(scene,enemy.x,0,enemy.z);group.add(g.scene);
  const contact=cleanroom==='featured'&&!furnaceLight?executionerContact(group,g.scene):null;
  if(!contact)shadow(group,enemy.radius*.95);
  const mantle=cleanroom==='featured'?bindExecutionerMantle(g.scene):null;
  delete wrap.dataset.mantleDrag;
  delete wrap.dataset.mantleForearmTuck;
  const armor=kit(enemy,group);
  if(armor)g.scene.getObjectByName('body')?.attach(armor);
  const mixer=new T.AnimationMixer(g.scene);
  const clips=Object.fromEntries(g.animations.map(c=>[c.name,c]));
  const gates=enemy.attack==='guard'?['door_L','door_R'].map(n=>g.scene.getObjectByName(n)):[];
  const kiln=gates.length&&gates.every(Boolean)?{gates,rests:gates.map(x=>x.position.x),slide:0}:null;
  // The two jaws track actual guard state; remove only the offline-authored jaw tracks.
  if(kiln)for(const [name,clip] of Object.entries(clips))clips[name]=new T.AnimationClip(name,clip.duration,
   clip.tracks.filter(t=>!/^door_[LR]\./.test(t.name)));
  delete wrap.dataset.kilnGap;delete wrap.dataset.kilnGuard;
  // The yard owns heading. Keep the articulated motion but discard the baked root swivel.
  if(clips.Turn)clips.Turn=new T.AnimationClip('Turn',clips.Turn.duration,clips.Turn.tracks.filter(t=>!/^root\.(position|quaternion)$/.test(t.name)));
  const sparClip=spar?clips[returning?'Executioner Planted Strike and Return':'Executioner Planted Strike']:null;
  const stalkClip=stalking?clips['Executioner Stalk']:null;
  if(spar&&(!sparClip||g.animations.length!==(closedGuard?8:bellows?7:plantedTurn?6:reactions?4:stalking?2:1)||stalking&&!stalkClip))throw Error('Generate the requested Executioner GLB first.');
  const sparAction=sparClip?mixer.clipAction(sparClip).play():null;
  if(sparAction)sparAction.paused=true;
  let stalk=null;
  if(stalkClip){
   const a=mixer.clipAction(stalkClip).setEffectiveWeight(0).play();a.paused=true;
   const feet=['footL','footR'].map(n=>g.scene.getObjectByName(n));
   if(feet.some(n=>!n))throw Error('Missing stalk feet.');
   stalk={a,feet,meters:0,blend:0,prev:[enemy.x,enemy.z],vec:new T.Vector3()};
  }
  let reaction=null;
  if(reactions){
   const hit=clips['Executioner Hit'],down=clips['Executioner Defeat'];
   const head=g.scene.getObjectByName('head');
   if(!hit||!down||!head)throw Error('Missing reaction actions or joint.');
   const startAction=clip=>{
    const a=mixer.clipAction(clip).setEffectiveWeight(0).play();a.paused=true;return a;
   };
   reaction={hit:startAction(hit),down:startAction(down),head,vec:new T.Vector3()};
  }
  let stepTurn=null;
  if(plantedTurn){
   const make=n=>{
    const clip=clips[n];if(!clip)throw Error('Missing step-turn action.');
    const a=mixer.clipAction(clip).setEffectiveWeight(0).play();a.paused=true;return a;
   };
   const root=g.scene.getObjectByName('root');
   if(!root)throw Error('Missing animated turn root.');
   stepTurn={last:false,R:make('Executioner Step Turn R'),L:make('Executioner Step Turn L'),
    root,vec:new T.Vector3()};
  }
  let bellowsAction=null;
  if(bellows){
   const clip=clips['Executioner Bellows Break'];if(!clip)throw Error('Missing bellows action.');
   bellowsAction=mixer.clipAction(clip).setEffectiveWeight(0).play();bellowsAction.paused=true;
  }
  let guard=null;
  if(closedGuard){
   const clip=clips['Executioner Closed Guard'];
   if(!clip)throw Error('Missing planted guard animation.');
   const a=mixer.clipAction(clip).setEffectiveWeight(0).play();a.paused=true;
   guard={a,clock:0,weight:0,seconds:clip.duration-STALK_STEP.firstKey};
  }
  actor={group,contact,mantle,furnaceBody:g.furnaceBody,mixer,guard,sparAction,sparClip,stalk,reaction,stepTurn,bellowsAction,weak:g.scene.getObjectByName('weak_socket'),kit:armor,kiln,clips,mode:null,last:null,yaw:face(...enemy.face),turnFor:0,turnCooldown:0};
  wrap.dataset.enemy=enemy.id;wrap.dataset.outcome='';wrap.dataset.variant=enemy.variant??'';wrap.dataset.variantParts=String(armor?.children.length??0);wrap.dataset.variantCue='';wrap.dataset.counterHit='';delete wrap.dataset.thrustAxes;delete wrap.dataset.thrustGap;
  updateHealth(s.player);$('win').hidden=true;set($('enemy-name'),enemy.name);say(enemy.rule??('Fight: '+enemy.name),1.4);
  if(shift){
   wrap.dataset.round=String(round+1);
   set(bout,'ROUND 0'+(round+1)+' / 02');
   set(bench,round===0?'NEXT · '+data.enemyTypes[shiftRivals[1]].name:'FINAL RIVAL');
  }
 }
 function action(bot,name){
  if(name===actor.mode)return;
  actor.mode=name;
  const clip=actor.clips[name==='active'&&(bot.echoed||bot.vent||bot.loomCore||bot.rayKeel||['mortar','relay','seed','flank'].includes(bot.attack))?'Special':clipNames[name]]??actor.clips.Idle;
  if(!clip)return;
  if(actor.last){actor.last.fadeOut(.08);}
  const a=actor.mixer.clipAction(clip).reset().fadeIn(.10);
  if(!['idle','move'].includes(name)){
   a.setLoop(T.LoopOnce,1);a.clampWhenFinished=true;
   const sec={turn:.28,windup:bot.windReady,feint:.24,active:bot.activeDuration,recover:bot.recover,hit:.24,defeat:1.03}[name];
   if(sec)a.setDuration(sec);
  }
  a.play();actor.last=a;
  wrap.dataset.pose=clip.name;
 }
 let input=[0,0],pointer=-1;const keys=new Set();
 const updateStick=e=>{
  const b=$('stick').getBoundingClientRect(),x=e.clientX-(b.left+b.width*.5),y=e.clientY-(b.top+b.height*.5);
  const d=Math.hypot(x,y),R=42,k=Math.min(1,R/Math.max(.1,d));
  $('knob').style.transform=`translate(${x*k}px,${y*k}px)`;
  input=d>9?[x/d,y/d]:[0,0];
 };
 $('stick').addEventListener('pointerdown',e=>{pointer=e.pointerId;$('stick').setPointerCapture(pointer);updateStick(e);});
 $('stick').addEventListener('pointermove',e=>{if(e.pointerId===pointer)updateStick(e);});
 for(const op of ['lostpointercapture','pointercancel','pointerup'])$('stick').addEventListener(op,e=>{
  if(e.pointerId===pointer){pointer=-1;input=[0,0];$('knob').style.transform='';}
 });
 const pass=k=>{
  if(rivalLoading||shift&&wrap.dataset.outcome||(k==='attack'&&wrap.dataset.equipped!==WEAPONS[s.weapon].id))return;
  if(!press(s,k))return;
  if(k==='attack'&&wmix&&wa){wmix.stopAllAction();const a=wmix.clipAction(wa).reset().setLoop(T.LoopOnce,1);a.clampWhenFinished=false;a.setDuration(WEAPONS[s.weapon].cycle);a.play();}
 };
 $('dodge').addEventListener('pointerdown',e=>{e.preventDefault();pass('dodge');});
 $('attack').addEventListener('pointerdown',e=>{e.preventDefault();pass('attack');});
 for(const k of ['attack','dodge'])$(k).addEventListener('click',e=>{if(!e.detail)pass(k);});
 document.addEventListener('keydown',e=>{
  if(e.target.tagName==='SELECT'||e.target.tagName==='BUTTON')return;
  if(['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space','ShiftLeft','ShiftRight'].includes(e.code))e.preventDefault();
  keys.add(e.code);if(e.repeat)return;
  if(e.code==='Space')pass('attack');if(e.code.startsWith('Shift'))pass('dodge');
 });
 document.addEventListener('keyup',e=>keys.delete(e.code));window.addEventListener('blur',()=>keys.clear());
 opts.addEventListener('change',()=>{
  const n=WEAPONS.findIndex(w=>w.id===opts.value);select(s,n);
  opts.value=WEAPONS[s.weapon].id;void loadWeapon(opts.value).catch(()=>say('Weapon load failed.',3));
 });
 let rivalLoading=false;
 const nav=[$('next'),$('win-next'),$('reset'),variants,opts,picker];
 async function chooseRival(n){
  if(rivalLoading||n===i||!Number.isInteger(n)||!data.enemyTypes[n])return;
  if(artists.has(n)){start(n);return;}
  rivalLoading=true;wrap.dataset.rivalLoading=String(n+1);
  for(const b of nav)b.disabled=true;
  say('Loading '+data.enemyTypes[n].name+'…',90);
  try{await loadRival(n);start(n);}
  catch(e){picker.value=String(i);say('Rival could not load. Select it or tap Next to retry.',3);}
  finally{rivalLoading=false;delete wrap.dataset.rivalLoading;for(const b of nav)b.disabled=false;}
 }
 variants.addEventListener('change',()=>{variant=variants.value||null;start(i);});
 picker.addEventListener('change',()=>void chooseRival(Number(picker.value)));
 function restartShift(){
  if(rivalLoading)return;
  round=0;banked=0;start(shiftRivals[0]);
 }
 async function advanceShift(){
  if(rivalLoading||wrap.dataset.outcome!=='clear')return;
  rivalLoading=true;for(const b of nav)b.disabled=true;
  set($('win-body'),'Opening the next gate…');
  try{
   const next=shiftRivals[round+1];
   await loadRival(next);
   const hp=s.player.hp;
   banked+=s.time;round+=1;start(next,hp);
  }catch{set($('win-body'),'The next rival could not load. Tap again to retry.');}
  finally{rivalLoading=false;for(const b of nav)b.disabled=false;}
 }
 $('next').onclick=()=>void chooseRival((i+1)%data.enemyTypes.length);
 winNext.onclick=()=>{
  if(spar){start(i);return;}
  if(!shift){$('next').onclick();return;}
  if(wrap.dataset.outcome==='clear')void advanceShift();
  else restartShift();
 };
 $('reset').onclick=()=>shift?restartShift():start(i);
 const first=shift?shiftRivals[0]:0;
 await Promise.all([loadRival(first),loadWeapon('014'),loadWalker(),filters]);
 start(first);
 const look=new T.Vector3(),goal=new T.Vector3(),point=new T.Vector3(),cameraRay=furnaceBody&&detailLens?[.623,.225,.749]:detailLens?DETAIL_SPAR_AXIS:spar?SPAR_CAMERA_AXIS:DUEL_CAMERA_AXIS, cameraAxis=new T.Vector3(...cameraRay);
 const portraitRead=readCamera&&query.get('portrait')==='clear'?createExecutionerPortraitRead(cameraRay):null;
 let cameraDistance=0;
 let last=0,accum=0;
 function resize(){const w=wrap.clientWidth,h=wrap.clientHeight;if(!w||!h)return;camera.aspect=w/h;camera.updateProjectionMatrix();render.setSize(w,h,false);}
 window.addEventListener('resize',resize);resize();
 wrap.dataset.state='ready';
 render.setAnimationLoop(now=>{
  const dt=last?clamp((now-last)*.001,0,.05):0;last=now;accum+=dt;
  const vx=Number(keys.has('KeyD')||keys.has('ArrowRight'))-Number(keys.has('KeyA')||keys.has('ArrowLeft'));
  const vz=Number(keys.has('KeyS')||keys.has('ArrowDown'))-Number(keys.has('KeyW')||keys.has('ArrowUp'));
  const m=pointer!==-1?input:[vx,vz];const p=s.player;let impactEvent=null,blockedHit=false;
  const cut=who!==i;if(cut)who=i;
  for(;accum>=1/60;accum-=1/60)if(!rivalLoading&&!(shift&&wrap.dataset.outcome))tick(s,1/60,m);
  for(const e of s.events.splice(0)){
   if(e.type==='enemy-state'&&e.state==='windup'){
    const cue={executioner:'PLANTED STRIKE · step away or dodge',windmill:'SWEEP · step back',beam:'BEAM · move sideways',pounce:'POUNCE · dodge',charge:'CHARGE · break the line',
     hook:'HOOK · leave the lane',guard:'CORE OPEN · watch the shove',burrow:'SNARE · leave the mark',burst:'BURST · get out of the ring',salvo:'SALVO · step out of the line',lunge:'LUNGE · dodge sideways',mortar:'MORTAR · leave the landing zone',crosscut:'CROSSCUT · step forward or back',vacuum:'INTAKE · leave the pull lane',stilt:'DOUBLE CUT · leave the marks',relay:'LANTERNS · stay in the gap',recoil:'RECOIL · step out of the jet',shutter:'SHUTTERS OPEN · punish the piston',seed:'SEED LINE · step across the marks',harrow:'SWEEP · leave the fan or dodge through',flank:'SIDE STEP · leave your mark',slipray:enemy.rayKeel?'KEEL WAKE · step sideways':'WING WAKE · stay in the clear center',cinderloom:enemy.loomCore?'CORE FLARE · back out':'CINDER RING · step inside or clear the edge',lockgate:enemy.vent?'PRESSURE VENT · retreat beyond the ring':'GATE RAM · step across the lane'};
    say(enemy.bellows?'BELLOWS BREAK · leave the amber ring':cue[enemy.attack],enemy.windReady+.18);
   }
   if(e.type==='enemy-state'&&e.state==='recover'&&wardenOpen(enemy))say('CORE OPEN · strike before it closes',enemy.recover);
   if(e.type==='enemy-state'&&e.state==='recover'&&ramOpen(enemy))say('ARMOR OPEN · counter now',RAM_OPEN_SECONDS);
   if(e.type==='enemy-state'&&e.state==='recover'&&lockOpen(enemy))say('LOCK OPEN · counter now',1.20);
   if(e.type==='lock-release'){
    wrap.dataset.lockRelease=e.move+(e.hit?':hit':':clear');
   }
   if(e.type==='ray-release')wrap.dataset.rayRelease=e.move+(e.hit?':hit':':clear');
   if(e.type==='loom-release')wrap.dataset.loomRelease=e.move+(e.hit?':hit':':clear');
   if(e.type==='salvo-shot')salvoFlash=.11;
   if(e.type==='executioner-turn-done')wrap.dataset.turnCompleteYaw=face(...e.heading).toFixed(5);
   if(e.type==='executioner-bellows-release'){
    wrap.dataset.bellowsResult=e.result;wrap.dataset.bellowsCount=String(+wrap.dataset.bellowsCount+1);
    bellowsFlash={mark:e.mark,at:s.time};say(e.result==='dodged'?'Dodged the heat pulse':e.result==='miss'?'Heat pulse missed':'Bellows Break',.55);
   }
   if(e.type==='executioner-contact'){
    wrap.dataset.contact=e.result;
    wrap.dataset.contactCount=String(+wrap.dataset.contactCount+1);
    if(e.result!=='hit')say(e.result==='dodged'?'Dodged':'Strike missed',.48);
   }
   if(e.type==='mortar-impact')say('Mortar impact',.34);
   if(e.type==='shield')blockedHit=true;
   const variation={shield:'Shield reduced your hit',rush:'RUSH · take space',feint:'FEINT · watch the next tell',echo:'ECHO · follow-up coming',pulse:'OVERLOAD · step outside',discharge:'Discharge'};
   if(variation[e.type]){
    wrap.dataset.variantCue=e.type;
    say(variation[e.type],e.type==='pulse'?.77:.45);
   }
   if(e.type==='enemy-hit'){
    impactEvent={style:p.slash?.weapon.style??WEAPONS[s.weapon].style,blocked:blockedHit};
    if(e.counter){wrap.dataset.counterHit=String(e.damage);say('COUNTER · '+e.damage+' damage',.66);}
    else if(!blockedHit)say('Hit',.34);
   }
   if(e.type==='player-hit'){heroHit=.26;say(e.style==='surge'?'Tide hit · −'+e.damage:'You took a hit',.65);}
   if(e.type==='defeat'&&(!shift||p.hp>0)){
    const more=shift&&round<shiftRivals.length-1;
    wrap.dataset.outcome=more?'clear':'win';
    set($('win-title'),shift?(more?'First gate cleared':'Double Shift cleared'):enemy.name+' defeated');
    set($('win-body'),shift?(more?p.hp+' HP carries into the next fight.':p.hp+' HP left · '+(banked+s.time).toFixed(1)+'s in the arena.'):spar?(reactions?'Local spar cleared.':'Local spar cleared. No defeat clip in this version.'):'Try a different rival or change weapons.');
    set(winNext,shift?(more?'Open next gate':'Run it back'):spar?'Run it back':'Next rival');
    $('win').hidden=reactions;
   }
  }
  if(p.hp===0){
   wrap.dataset.outcome='loss';set($('win-title'),'Walker down');
   set($('win-body'),shift?'Round '+(round+1)+' of 2. A new run starts at the first gate.':spar?'Restart to try the tell again.':'Restart or try another rival.');
   set(winNext,shift?'Retry trial':spar?'Retry spar':'Next rival');$('win').hidden=false;
  }
  if(s.time>noticeUntil)set(notice,WEAPONS[s.weapon].name);
  updateHealth(p);
  if(s.surge){
   const phase=s.surge.section?.phase??'idle';
   updateSurge(s.surge.section);
   wrap.dataset.surgePhase=phase;wrap.dataset.surgeHits=String(s.surge.hits);
   wrap.dataset.surgeFront=s.surge.section?.hi?.toFixed(3)??'';
   wrap.dataset.surgeLeft=s.surge.section?.remaining?.toFixed(3)??'';
   const nearby=Math.abs(p.x-SURGE.x)<SURGE.halfWidth+1.25&&p.z>SURGE.near-1&&p.z<SURGE.far+1;
   tideNotice.hidden=!nearby||phase==='idle'||p.hp===0;
   if(!tideNotice.hidden)set(tideNotice,phase==='warn'?'TIDE INCOMING · leave the blue lane':'TIDE CROSSING');
  }
  wrap.dataset.playerX=p.x.toFixed(3);wrap.dataset.playerZ=p.z.toFixed(3);
  wrap.dataset.enemyX=enemy.x.toFixed(3);wrap.dataset.enemyZ=enemy.z.toFixed(3);
  alivePlayer.position.set(p.x,0,p.z);
  const wish=face(...p.face),yawErr=Math.atan2(Math.sin(wish-heroYaw),Math.cos(wish-heroYaw));
  const moving=Math.hypot(...m)>.10&&!rivalLoading&&!(shift&&wrap.dataset.outcome);
  if(Math.abs(yawErr)>.88&&moving&&!p.slash&&!p.dodge&&heroTurn<=0)heroTurn=.25;
  heroYaw+=yawErr*(1-Math.exp(-dt*(p.slash?23:14)));alivePlayer.rotation.y=heroYaw;
  heroHit=Math.max(0,heroHit-dt);heroTurn=Math.max(0,heroTurn-dt);
  const strike=p.slash?.weapon;
  if(p.hp===0)heroPose('Defeat',.95);
  else if(p.dodge){
   heroPose('Dodge',0,true);
   const phase=clamp(1-p.dodge/WALKER_DODGE_SECONDS,0,1);
   walker.last.time=walker.last.getClip().duration*phase;
   wrap.dataset.dodgePhase=phase.toFixed(4);
  }
  else if(strike){
   heroPose(walkerStrike(strike),0,true);
   const elapsed=impactEvent?p.slash.releaseAt:p.slash.time;
   const phase=walkerStrikePhase(elapsed,p.slash.releaseAt??strike.wind,strike.cycle);
   walker.last.time=walker.last.getClip().duration*phase;
   wrap.dataset.heroStrikePhase=phase.toFixed(5);
   wrap.dataset.heroStrikeTime=elapsed.toFixed(5);
   wrap.dataset.heroStrikeRelease=p.slash.releaseAt?.toFixed(5)??'';
  }
  else if(heroHit)heroPose('Hit',.26);
  else if(heroTurn)heroPose('Turn',.25);
  else if(moving)heroPose('Stride',.61);
  else heroPose('Idle',1.6);
  if(!p.dodge||!p.hp)delete wrap.dataset.dodgePhase;
  if(!strike||p.hp===0)delete wrap.dataset.heroStrikePhase;
  walker.mixer.update(dt);
  wmix?.update(dt);
  grip.getWorldPosition(gripPoint);alivePlayer.worldToLocal(gripPoint);
  wrap.dataset.gripLocal=gripPoint.toArray().map(x=>x.toFixed(3)).join(',');
  actor.group.position.set(enemy.x,0,enemy.z);
  const tracking=enemy.state==='idle'||enemy.state==='move';
  const locking=enemy.state==='windup'||enemy.state==='active';
  const enemyYaw=face(...enemy.face),enemyYawError=Math.atan2(Math.sin(enemyYaw-actor.yaw),Math.cos(enemyYaw-actor.yaw));
  actor.turnCooldown=Math.max(0,actor.turnCooldown-dt);
  if(tracking&&Math.abs(enemyYawError)>.34&&!actor.turnCooldown){
   actor.turnFor=.28;actor.turnCooldown=.55;
  }
  actor.turnFor=tracking?Math.max(0,actor.turnFor-dt):0;
  // Never lag the readable, locked attacks behind the simulation.
  if(actor.stepTurn&&enemy.state==='turn'){
   actor.yaw=face(...enemy.turnFrom);actor.stepTurn.last=true;
  }else if(actor.stepTurn?.last){
   actor.yaw=face(...(enemy.turnDoneFace??enemy.face));actor.stepTurn.last=false;
  }else if(tracking)actor.yaw+=enemyYawError*(1-Math.exp(-dt*7));
  else if(locking||spar&&enemy.state==='recover')actor.yaw=face(...enemy.lock);
  actor.group.rotation.y=actor.yaw;
  if(spar){
   const u=executionerPhase(enemy);
   if(reactions||enemy.state!=='defeat'){
    // Avoid sampling the exact loop boundary. A completed recovery is held for
    // the remainder of the state; the optional variant completes the weighted reset.
    const walk=actor.stalk;
    const hit=reactions&&enemy.state==='hit',down=reactions&&enemy.state==='defeat';
    if(!hit&&!down)actor.sparAction.time=Math.min(actor.sparClip.duration-.0001,u+STALK_STEP.firstKey);
    if(walk){
     const distance=Math.hypot(enemy.x-walk.prev[0],enemy.z-walk.prev[1]);
     walk.prev=[enemy.x,enemy.z];
     const moving=enemy.state==='move';
     walk.meters+=moving?distance:0;
     const phase=walk.meters/STALK_STEP.stride%1;
     walk.blend=clamp(walk.blend+(moving?1:-1)*dt/(moving?.18:.14),0,1);
     walk.a.time=STALK_STEP.firstKey+STALK_STEP.seconds*phase;
     walk.a.setEffectiveWeight(walk.blend);
     actor.sparAction.setEffectiveWeight(1-walk.blend);
     wrap.dataset.gaitPhase=phase.toFixed(5);
     wrap.dataset.gaitBlend=walk.blend.toFixed(4);wrap.dataset.gaitMeters=walk.meters.toFixed(4);
    }
    if(reactions){
     const r=actor.reaction,fallLength=r.down.getClip().duration-STALK_STEP.firstKey;
     const hitRatio=clamp(enemy.t/.24,0,1);
     const hitWeight=hit?Math.min(clamp(hitRatio/.22,0,1),clamp((1-hitRatio)/.34,0,1)):0;
     const downWeight=down?clamp(enemy.t/.12,0,1):0;
     const turn=actor.stepTurn,turning=!!turn&&enemy.state==='turn';
     const turnWeight=turning?clamp(enemy.t/.10,0,1):0;
     const cast=bellows&&enemy.bellows,castWeight=cast?1:0;
     const under=1-hitWeight-downWeight-turnWeight-castWeight;
     if(actor.bellowsAction){
      actor.bellowsAction.setEffectiveWeight(castWeight);
      actor.bellowsAction.time=Math.min(actor.bellowsAction.getClip().duration-.0001,STALK_STEP.firstKey+bellowsPhase(enemy));
      wrap.dataset.bellowsPhase=cast?enemy.state:'';
      wrap.dataset.bellowsTime=cast?bellowsPhase(enemy).toFixed(4):'';
     }
     if(turn){
      for(const [name,a] of [['L',turn.L],['R',turn.R]]){
       a.setEffectiveWeight(turning&&(enemy.turnSign>0?'R':'L')===name?turnWeight:0);
       if(turning)a.time=Math.min(a.getClip().duration-.0001,STALK_STEP.firstKey+enemy.t);
      }
      wrap.dataset.turnSign=turning?String(enemy.turnSign):'';
      wrap.dataset.turnBlend=turnWeight.toFixed(4);
      wrap.dataset.turnElapsed=turning?enemy.t.toFixed(4):'';
     }
     r.hit.time=Math.min(r.hit.getClip().duration-.0001,STALK_STEP.firstKey+(r.hit.getClip().duration-STALK_STEP.firstKey)*hitRatio);
     r.down.time=Math.min(r.down.getClip().duration-.0001,STALK_STEP.firstKey+Math.max(0,enemy.t));
     r.hit.setEffectiveWeight(hitWeight);r.down.setEffectiveWeight(downWeight);
     const planted=(1-walk.blend)*under;
     let guarded=0;
     if(actor.guard){
      const g=actor.guard;
      g.weight=guardBlendNext(g.weight,enemy,dt);
      if(g.weight>0)g.clock=(g.clock+dt)%g.seconds;
      g.a.time=STALK_STEP.firstKey+g.clock;
      guarded=g.weight*planted;
      g.a.setEffectiveWeight(guarded);
      wrap.dataset.guardWeight=guarded.toFixed(4);
      wrap.dataset.guardTime=g.clock.toFixed(4);
     }
     actor.sparAction.setEffectiveWeight(planted-guarded);
     walk.a.setEffectiveWeight(walk.blend*under);
     wrap.dataset.reactionMode=down?'defeat':hit?'hit':'none';
     wrap.dataset.reactionBlend=Math.max(hitWeight,downWeight).toFixed(4);
     if(down)$('win').hidden=enemy.t<fallLength;
    }
    actor.mixer.update(0);
    if(actor.furnaceBody){
     const t=enemy.bellows?bellowsPhase(enemy):0;
     const rise=clamp((t-.19)/.64,0,1), fall=clamp(1-(t-1.23)/.60,0,1);
     const open=rise*rise*(3-2*rise)*fall;
     actor.furnaceBody.update(open,open*(.49+.51*clamp((t-.61)/.54,0,1)),down,actor.stalk?.blend??0,t);
     wrap.dataset.furnaceOpen=open.toFixed(3);
    }
    actor.contact?.update();
    if(reactions){
     if(!actor.contact)actor.group.updateMatrixWorld(true);
     wrap.dataset.reactionHeadY=actor.reaction.head.getWorldPosition(actor.reaction.vec).y.toFixed(5);
    }
    if(actor.stepTurn){
     const turn=actor.stepTurn;
     turn.root.getWorldDirection(turn.vec);
     wrap.dataset.turnModelYaw=Math.atan2(turn.vec.x,turn.vec.z).toFixed(5);
     wrap.dataset.turnFaceYaw=face(...enemy.face).toFixed(5);
     if(enemy.state==='turn')wrap.dataset.turnFeet=actor.stalk.feet.map(n=>
      n.getWorldPosition(turn.vec).toArray().map(x=>x.toFixed(5)).join(',')).join(';');
    }
    if(walk&&enemy.state==='move'){
     actor.group.updateMatrixWorld(true);
     wrap.dataset.gaitFeet=walk.feet.map(n=>n.getWorldPosition(walk.vec).toArray().map(x=>x.toFixed(5)).join(',')).join(';');
    }
   }
   wrap.dataset.pose=enemy.state;
   wrap.dataset.strikeTime=u.toFixed(3);
   wrap.dataset.attackClipTime=actor.sparAction.time.toFixed(3);
  }else{action(enemy,actor.turnFor?'turn':enemy.state);actor.mixer.update(dt);}
  if(actor.mantle){
   const drag=actor.mantle.step(dt,enemy.state,{
    bellows:!!enemy.bellows,stride:actor.stalk?.blend??0,
    phase:(actor.stalk?.meters??0)/1.04,
    strikeTime:actor.sparAction.time,strikeWeight:actor.sparAction.getEffectiveWeight(),
   });
   wrap.dataset.mantleDrag=drag.toFixed(4);
   wrap.dataset.mantleForearmTuck=actor.mantle.forearmTuck.toFixed(4);
  }
  if(actor.kiln){
   const open=wardenOpen(enemy),k=actor.kiln;
   const target=(open||enemy.state==='defeat') ? .30 : 0;
   k.slide+=Math.sign(target-k.slide)*Math.min(Math.abs(target-k.slide),dt*4);
   k.gates.forEach((o,j)=>{o.position.x=k.rests[j]+(j===0?-k.slide:k.slide);});
   wrap.dataset.kilnGap=(2*k.slide).toFixed(3);
   wrap.dataset.kilnGuard=open?'open':enemy.life>0?'closed':'down';
  }
  if(bellows){
   const cast=enemy.bellows&&['windup','active'].includes(enemy.state)&&!enemy.dashHit;
   const origin=cast?enemy.mark:bellowsFlash?.mark;
   const age=bellowsFlash?s.time-bellowsFlash.at:Infinity;
   hotEdge.visible=!!cast;
   hotDisc.visible=!!cast&&!bellowsHeat;hotSweep.visible=!bellowsHeat&&!cast&&age<.36;
   if(bellowsHeat)bellowsHeat.update({origin,casting:!!cast,time:s.time,
    progress:cast?bellowsPhase(enemy)/BELLOWS_BREAK.wind:0,releaseAge:age});
   if(origin){
    hotDisc.position.set(origin.x,.021,origin.z);hotEdge.position.set(origin.x,.025,origin.z);
    hotDisc.scale.setScalar(BELLOWS_BREAK.radius);hotEdge.scale.setScalar(BELLOWS_BREAK.radius);
    hotDisc.material.opacity=.08+.09*clamp(bellowsPhase(enemy)/BELLOWS_BREAK.wind,0,1);
    hotSweep.position.set(origin.x,.031,origin.z);
    hotSweep.scale.setScalar(BELLOWS_BREAK.radius*Math.max(.22,Math.min(1,age/.26)));
    hotSweep.material.opacity=.91*Math.max(0,1-age/.36);
   }
  }
  const bomb=enemy.attack==='mortar',cross=enemy.attack==='crosscut';
  const two=['stilt','relay','seed'].includes(enemy.attack),flank=enemy.attack==='flank',harrow=enemy.attack==='harrow';
  const markerAfter=enemy.life>0&&enemy.state==='active'&&flank&&!enemy.dashHit;
  const warn=enemy.life>0&&(enemy.state==='windup'||(bomb&&enemy.state==='active'&&!enemy.dashHit));
  const lock=enemy.attack==='lockgate',vent=lock&&enemy.vent;
  const lockTell=lock&&enemy.life>0&&(enemy.state==='windup'||(enemy.state==='active'&&!enemy.dashHit));
  if(lock)wrap.dataset.lockTell=lockTell?(vent?'vent':'gate'):'';
  const rayRival=enemy.attack==='slipray';
  const rayTell=rayRival&&enemy.life>0&&(enemy.state==='windup'||(enemy.state==='active'&&!enemy.dashHit));
  rayTellGroup.visible=rayTell;
  if(rayRival){
   wrap.dataset.rayTell=rayTell?(enemy.rayKeel?'keel':'wings'):'';
   if(rayTell){
    const [x,z]=enemy.lock;
    rayTellGroup.position.set(enemy.x+x*RAY_NEAR,.040,enemy.z+z*RAY_NEAR);
    rayTellGroup.rotation.y=Math.atan2(x,z);
    const alpha=enemy.state==='windup'?.22+.21*clamp(enemy.t/enemy.windReady,0,1):.45;
    for(const lane of [...rayWings,rayKeel]){
     lane.g.visible=(lane===rayKeel)===!!enemy.rayKeel;
     lane.g.scale.z=enemy.reach-RAY_NEAR;lane.fill.material.opacity=alpha;
    }
   }
  }
  const loom=enemy.attack==='cinderloom';
  const loomTell=loom&&enemy.life>0&&(enemy.state==='windup'||(enemy.state==='active'&&!enemy.dashHit));
  loomMarks.visible=loomTell;
  if(loom){
   wrap.dataset.loomTell=loomTell?(enemy.loomCore?'core':'ring'):'';
   if(loomTell){
    loomMarks.position.set(enemy.x,.036,enemy.z);
    loomAnnulus.visible=loomInner.visible=loomOuter.visible=!enemy.loomCore;
    loomCenter.visible=loomCenterEdge.visible=!!enemy.loomCore;
    const a=enemy.state==='windup'?clamp(enemy.t/enemy.windReady,0,1):1;
    loomAnnulus.material.opacity=.18+.19*a;loomCenter.material.opacity=.22+.19*a;
   }
  }
  const radial=['windmill','pounce','burst','mortar','flank'].includes(enemy.attack);
  const fanned=enemy.attack==='vacuum'||enemy.attack==='recoil'||harrow;
  const sweep=enemy.attack==='windmill'&&enemy.life>0;
  const releasing=sweep&&enemy.state==='active'&&enemy.t<.14;
  sweepMarks.visible=sweep&&(warn||releasing);
  wrap.dataset.sweepPhase=sweepMarks.visible?(releasing?'release':'windup'):'';
  if(sweepMarks.visible){
   const r=sweepRadius(enemy);
   sweepMarks.position.set(enemy.x,.032,enemy.z);sweepMarks.scale.setScalar(r);
   const left=releasing?0:clamp(1-enemy.t/enemy.windReady,0,1);
   const fade=releasing?1-enemy.t/.14:1;
   sweepEdge.material.opacity=(releasing?.91:.86)*fade;
   sweepFill.material.opacity=(releasing?.26:.19)*fade;
   sweepClock.visible=!releasing;
   sweepClockGeo.setDrawRange(0,6*Math.ceil(left*64));
   wrap.dataset.sweepRadius=r.toFixed(3);wrap.dataset.sweepRemaining=left.toFixed(3);
  }
  warningRing.visible=(warn&&radial&&!sweep)||markerAfter||(lockTell&&vent);warningPlane.visible=lock?(lockTell&&!vent):warn&&!spar&&!radial&&!two&&!fanned&&!loom&&!rayRival&&enemy.attack!=='burrow';
  intakeFan.visible=enemy.life>0&&enemy.attack==='vacuum'&&(warn||enemy.state==='active'&&enemy.t<.42);
  jetFan.visible=warn&&enemy.attack==='recoil';
  for(const o of [intakeFan,jetFan])if(o.visible){
   o.position.set(enemy.x,.045,enemy.z);o.rotation.z=face(...enemy.lock)+Math.PI;
   o.scale.setScalar(enemy.reach+(o===intakeFan?.14:.10));
  }
  harrowFan.visible=harrow&&warn;
  if(harrowFan.visible){harrowFan.position.set(enemy.x,.044,enemy.z);harrowFan.rotation.z=face(...enemy.lock)+Math.PI;harrowFan.scale.setScalar(enemy.reach+.12);}
  harrowTrace.visible=harrow&&enemy.life>0&&enemy.state==='active';
  if(harrowTrace.visible){
   const [x,z]=harrowLine(enemy),d=enemy.reach;
   harrowTrace.position.set(enemy.x+x*d*.5,1.30,enemy.z+z*d*.5);harrowTrace.rotation.y=face(x,z);harrowTrace.scale.z=d;
  }
  if(warningRing.visible){
   const r=enemy.attack==='pounce'?.85:enemy.reach+.25,d=enemy.attack==='pounce'?Math.min(enemy.lockLength,enemy.reach):0;
   const marked=bomb||flank;
   warningRing.position.set(marked?enemy.mark.x:enemy.x+enemy.lock[0]*d,.027,marked?enemy.mark.z:enemy.z+enemy.lock[1]*d);
   warningRing.scale.setScalar(bomb?MORTAR_RADIUS:flank?FLANK_RADIUS:r);
  }
  if(lockTell&&vent){
   warningRing.position.set(enemy.x,.031,enemy.z);warningRing.scale.setScalar(LOCK_VENT_RADIUS);
  }
  const tell=snareTell(enemy);
  if(tell){
   wrap.dataset.snarePhase=tell.phase;wrap.dataset.snareRadius=tell.radius;
   wrap.dataset.snareX=enemy.mark.x.toFixed(3);wrap.dataset.snareZ=enemy.mark.z.toFixed(3);
  }else delete wrap.dataset.snarePhase;
  if(warningPlane.visible){
   const d=enemy.reach;
   warningPlane.position.set(cross?enemy.mark.x:enemy.x+enemy.lock[0]*d/2,.030,cross?enemy.mark.z:enemy.z+enemy.lock[1]*d/2);
   warningPlane.rotation.z=face(...enemy.lock)+(cross?Math.PI/2:0);
   warningPlane.scale.set(cross?CROSS_HALF_WIDTH*2:lock?2*LOCK_HALF_WIDTH:enemy.attack==='beam'||enemy.attack==='salvo'?1.22:1.48,cross?3.44:d,1);
  }
  const splitVisible=two&&enemy.life>0&&(enemy.state==='windup'||enemy.state==='active');
  const seeded=enemy.attack==='seed';
  const twins=splitVisible?(seeded?seedMarks(enemy):splitMarks(enemy,enemy.attack==='stilt'?.54:1.23)):null;
  splitRings.forEach((r,j)=>{
   r.visible=splitVisible&&j<twins.length&&(enemy.state==='windup'||enemy.shots<=j);
   if(r.visible){r.position.set(twins[j].x,.035+j*.005,twins[j].z);r.scale.setScalar(seeded?SEED_RADIUS:enemy.attack==='stilt'?STILT_RADIUS:RELAY_RADIUS);}
  });
  shellShot.visible=bomb&&enemy.state==='active'&&!enemy.dashHit&&enemy.life>0;
  if(shellShot.visible){
   const v=clamp(enemy.t/.50,0,1);
   shellShot.position.set(T.MathUtils.lerp(enemy.x,enemy.mark.x,v),T.MathUtils.lerp(1.66,.09,v)+Math.sin(Math.PI*v)*2.52,T.MathUtils.lerp(enemy.z,enemy.mark.z,v));
  }
  salvoFlash=Math.max(0,salvoFlash-dt);
  muzzleTrace.visible=enemy.life>0&&enemy.state==='active'&&enemy.attack==='salvo'&&salvoFlash>0;
  if(muzzleTrace.visible){
   const d=enemy.reach, x=enemy.lock[0],z=enemy.lock[1];
   muzzleTrace.position.set(enemy.x+x*d/2,1.2,enemy.z+z*d/2);muzzleTrace.rotation.y=face(x,z);
   muzzleTrace.scale.z=d;muzzleTrace.material.opacity=salvoFlash/.11*.88;
  }
  pulseRing.visible=enemy.life>0&&enemy.pulse>0;
  if(pulseRing.visible){pulseRing.position.set(enemy.x,.047,enemy.z);pulseRing.scale.setScalar(2.25);pulseRing.material.opacity=.62+Math.sin(enemy.pulse*30)*.18;}
  counterRing.visible=ramOpen(enemy)||lockOpen(enemy);
  wrap.dataset.counterOpen=counterRing.visible?'1':'0';
  if(counterRing.visible){
   counterRing.position.set(enemy.x,.054,enemy.z);counterRing.scale.setScalar(enemy.r+.39);
   counterRing.material.opacity=.33+.58*Math.max(0,1-enemy.t/(lock?1.2:RAM_OPEN_SECONDS));
  }
  const weak=(impactEvent||strike?.style==='thrust')?actor.weak?.getWorldPosition(weakPoint):null;
  const cue=impactEvent?surfaceCue(p,enemy,weak?.y):null;
  if(thrustKits.has(wrap.dataset.equipped)&&weapon){
   const dx=enemy.x-p.x,dz=enemy.z-p.z,range=Math.hypot(dx,dz);
   const active=strike?.style==='thrust'&&(enemy.life>0||impactEvent)&&
    (impactEvent||range<strike.reach+enemy.r+.45&&dx*p.face[0]+dz*p.face[1]>.15);
   const at=impactEvent?p.slash?.releaseAt:p.slash?.time;
   const weight=active?beaconThrustWeight(at,p.slash.releaseAt??strike.wind,strike.cycle):0;
   let target=null;
   if(active){
    const seek=strike.id==='021'&&weak?weak:null;
    target=seek??aimMarker.fromArray((cue??surfaceCue(p,enemy,weak?.y)).at);
   }
   const a=aimThrust(weapon,weaponBasis,grip,fxGrip,fxTip,target,weight);
   if(impactEvent&&a){
    wrap.dataset.thrustAxes=[a.before.toFixed(2),a.after.toFixed(2),a.gripSlip.toFixed(5)].join(',');
    wrap.dataset.thrustGap=[a.tipGapBefore.toFixed(3),a.tipGapAfter.toFixed(3),a.tipAxialError.toFixed(3)].join(',');
   }
  }
  if(impactEvent){
   effects.hit(cue.at,cue.outer,impactEvent.style,impactEvent.blocked);
   wrap.dataset.fxImpact=String(++hitSerial);wrap.dataset.fxKind=impactEvent.blocked?'block':impactEvent.style;
   wrap.dataset.fxAnchor=cue.at.map(x=>x.toFixed(3)).join(',');
  }
  if(p.slash&&p.slash!==previousSlash)previousSlash=p.slash;
  const swingWindow=p.slash&&p.slash.time>=Math.max(.075,p.slash.weapon.wind-.105)&&p.slash.time<=p.slash.weapon.wind+.11;
  const trailCount=effects.trailSample(dt,fxGrip?.getWorldPosition(weaponBasePoint),fxTip?.getWorldPosition(tipPoint),swingWindow,previousSlash?.weapon.style);
  const sparkCount=effects.stepParticles(impactEvent?0:dt);
  const phase=sparkCount?'impact':trailCount?'trail':'idle';
  if(prevFxPhase!==phase){wrap.dataset.fxPhase=phase;prevFxPhase=phase;}
  wrap.dataset.fxTrailSegments=String(trailCount);wrap.dataset.fxParticles=String(sparkCount);
  if(sparkCount)wrap.dataset.fxAgeMs=String(Math.round(effects.age()*1000));
  // Frame both rigs without changing the world-relative stick axes.
  const a=cut?1:1-Math.exp(-dt*8),dx=enemy.x-p.x,dz=enemy.z-p.z;
  const bias=furnaceBody?.545:.46;
  look.lerp(goal.set(p.x+dx*bias,furnaceBody?1.01:.91,p.z+dz*bias),a);
  const safeWideRead=readCamera&&allowExecutionerReadCamera(camera.aspect);
  if(readCamera&&!safeWideRead&&!portraitRead){
   // Tall frames often back the camera into the foreground roof truss
   // during Bellows. Retain the verified, fixed-angle portrait framing.
   readCamera(0,0,0,true);
   cameraAxis.fromArray(cameraRay);
   delete wrap.dataset.framingYaw;
   delete wrap.dataset.flankView;
  }
  const detail=(splitView??(safeWideRead?readCamera:portraitRead))?.(-dx,-dz,dt,cut);
  const ray=detail?.axis??cameraRay;
  if(detail){
   cameraAxis.fromArray(ray);
   wrap.dataset.framingYaw=detail.yaw.toFixed(4);
   wrap.dataset.flankView=detail.onFlank?'split':'normal';
  }
  const mark=detailLens?(furnaceBody?((enemy.bellows&&enemy.mark)||(bellowsFlash&&s.time-bellowsFlash.at<.48?bellowsFlash.mark:null)):(enemy.bellows&&enemy.mark?enemy.mark:{x:enemy.x+enemy.face[0]*BELLOWS_BREAK.offset,z:enemy.z+enemy.face[1]*BELLOWS_BREAK.offset})):null;
  const fit=duelDistance(look,camera.aspect,[{x:p.x,z:p.z,radius:.59,height:2.14},enemy],ray,
    detailLens?{minimum:furnaceBody?(mark?4.45:3.85):4.85,mark,radius:BELLOWS_BREAK.radius}:undefined);
  cameraDistance=cut?fit:Math.max(fit,cameraDistance+(fit-cameraDistance)*(1-Math.exp(-dt*4)));
  camera.position.copy(look).addScaledVector(cameraAxis,cameraDistance);
  wrap.dataset.cameraDistance=cameraDistance.toFixed(3);
  camera.lookAt(look);camera.updateMatrixWorld();
  const viewport=(who,x,h,z)=>{
   point.set(x,h,z).project(camera);
   wrap.dataset[who+'ViewX']=point.x.toFixed(3);wrap.dataset[who+'ViewY']=point.y.toFixed(3);
  };
  viewport('player',p.x,1.02,p.z);viewport('enemy',enemy.x,Math.min(enemy.height*.60,1.10),enemy.z);
  if(drapedShoulder){
   const bottom=point.set(enemy.x,.02,enemy.z).project(camera).y;
   const top=point.set(enemy.x,enemy.height,enemy.z).project(camera).y;
   wrap.dataset.enemyModelHeightPx=(Math.abs(top-bottom)*wrap.clientHeight*.5).toFixed(2);
   if(mark){
    let width=0,height=0;
    for(let j=0;j<32;j++){const t=j/32*Math.PI*2;
     point.set(mark.x+BELLOWS_BREAK.radius*Math.cos(t),.025,mark.z+BELLOWS_BREAK.radius*Math.sin(t)).project(camera);
     width=Math.max(width,Math.abs(point.x));height=Math.max(height,Math.abs(point.y));
    }
    wrap.dataset.ringFraming=[width.toFixed(4),height.toFixed(4)].join(',');
   }
  }
  if(splitView){
   const from=point.set(p.x,1.02,p.z).project(camera).x;
   const to=point.set(p.x+.20,1.02,p.z).project(camera).x;
   wrap.dataset.worldRightProjection=(to-from).toFixed(6);
  }
  if(gantry){
   const pose=gantry.step(gantryClock+=dt);
   viewport('cargo',pose.x,(4.09-pose.drop)*GANTRY_HEIGHT_SCALE,GANTRY_Z);
   wrap.dataset.gantryX=pose.x.toFixed(3);
   wrap.dataset.gantryDrop=pose.drop.toFixed(3);
   wrap.dataset.gantryTriangles=String(gantry.triangles);
  }
  render.render(scene,camera);
  if(furnaceLight&&key.shadow.map)wrap.dataset.actorShadowMap='ready';
 });
}catch(e){wrap.dataset.state='error';set(notice,'Forge Yard could not load. WebGL and served assets are required.');console.error(e);}
