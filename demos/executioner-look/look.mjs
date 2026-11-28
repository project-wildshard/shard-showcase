import {temperedPlateFor} from './tempered-plate.mjs';
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {DUEL_CAMERA_AXIS,SPAR_CAMERA_AXIS,DUEL_CAMERA_FOV,duelDistance} from '../forge-yard/duel-camera.mjs';
import {createFoundryDressing} from '../forge-yard/foundry-dressing.mjs';
import {COVER} from '../forge-yard/arena.mjs';
import {setupMotionStudy} from './motion.mjs';
import {applyFoundryMaterial} from './foundry-material.mjs';

const stage=document.querySelector('#stage'), status=document.querySelector('#status');
try {
 const params=new URL(location.href).searchParams,forge=params.get('stage')==='forge';
 const r=new T.WebGLRenderer({antialias:true,powerPreference:'low-power'});
 r.setPixelRatio(Math.min(devicePixelRatio,1.5));r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=forge?1.16:1.05;
 r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;stage.prepend(r.domElement);
 const scene=new T.Scene();const sky=forge?0x172b34:0x39464a;scene.background=new T.Color(sky);scene.fog=new T.FogExp2(sky,forge?.036:.045);
 const env=new RoomEnvironment(),pmrem=new T.PMREMGenerator(r);
 scene.environment=pmrem.fromScene(env,.08).texture;scene.environmentIntensity=forge?.40:.62;env.dispose();pmrem.dispose();
 scene.add(new T.HemisphereLight(forge?0xa6dce7:0xb6cfe7,forge?0x302822:0x514336,forge?1.18:1.22));
 const key=new T.DirectionalLight(forge?0xffdabd:0xffe5cb,forge?2.44:2.45);key.position.set(...(forge?[-6,11,4]:[-3.2,7.6,4.4]));key.castShadow=true;
 key.shadow.mapSize.set(1024,1024);key.shadow.camera.left=-4;key.shadow.camera.right=4;
 key.shadow.camera.top=4;key.shadow.camera.bottom=-4;key.shadow.normalBias=.021;scene.add(key);
 const rim=new T.DirectionalLight(forge?0x86cafa:0xb2d0ee,forge?1.28:1.15);rim.position.set(...(forge?[8,6,-8]:[3,4,-5]));scene.add(rim);
 const ground=new T.Mesh(new T.PlaneGeometry(300,300),new T.MeshStandardMaterial({color:0x444a48,roughness:.91,metalness:.08}));
 ground.rotation.x=-Math.PI/2;ground.position.y=.007;ground.receiveShadow=true;
 if(forge){
  createFoundryDressing(scene,COVER);
  scene.traverse(o=>{if(o.isMesh)o.receiveShadow=true;});
 }else scene.add(ground);
 stage.dataset.dressing=forge?'forge-yard':'neutral-stage';
 const source=params.get('mesh')??'./look.glb';
 if(!/^\.\/[a-z0-9-]+\.glb$/i.test(source))throw Error('Use a local GLB filename.');
 const clay=params.get('tone')==='clay';
 const localized=!clay&&params.get('tone')==='localized';
 const procedural=!clay&&(localized||params.get('tone')==='procedural');
 const neutral=clay?new T.MeshStandardMaterial({color:0x888783,roughness:.72,metalness:0}):null;
 const gltf=await new GLTFLoader().loadAsync(source);scene.add(gltf.scene);
 let tris=0;
 const finished=[];let authored=0;
 gltf.scene.traverse(o=>{
  if(!o.isMesh)return;
  if(neutral)o.material=neutral;
  else if(procedural){
   const plate=params.get('finish')==='tempered'?temperedPlateFor(o,params.get('rim')==='authored'):null;
   if(plate){o.material=o.material.clone();finished.push(o.name);if(plate.authored)authored++;}
   applyFoundryMaterial(o.material,localized,plate);
  }
  o.castShadow=true;o.receiveShadow=true;
  tris+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3;
 });
 stage.dataset.finishPlates=String(finished.length);
 stage.dataset.authoredRims=String(authored);
 stage.dataset.finishDebug=finished.join(',');
 const bounds=new T.Box3().setFromObject(gltf.scene), span=bounds.getSize(new T.Vector3());
 if(span.y<1.75||span.y>2.15||!Number.isFinite(tris))throw Error('Unexpected model scale.');
 const camera=new T.PerspectiveCamera(39,1,.1,100);
 const views={desktop:[[0.96,3.62,7.3],[0,1.02,0]],close:[[1.78,1.52,3.1],[0,1.02,0]],
   profile:[[3.2,1.39,0.12],[0,1.01,0]],left:[[-2.6,1.62,2.45],[0,1.04,0]],rear:[[1.14,1.55,-3.38],[0,1.04,0]]};
 const motion=params.get('motion'),guard=motion==='guard',strike=motion==='strike'||motion==='return'||motion==='bellows'||motion==='closed-guard'||motion==='stalk'||motion==='turn-left'||motion==='turn-right';
 let view='desktop';
 function draw(){
  const w=stage.clientWidth,h=stage.clientHeight;camera.aspect=w/h;camera.updateProjectionMatrix();r.setSize(w,h,false);
  r.render(scene,camera);
  const bot=new T.Vector3(0,bounds.min.y,0).project(camera),top=new T.Vector3(0,bounds.max.y,0).project(camera);
  stage.dataset.heightPixels=(Math.abs(top.y-bot.y)*h/2).toFixed(1);stage.dataset.viewport=w+'x'+h;
 }
 function choose(name){
  if(!(name in views))return;
  view=name;const [p,target]=views[view];camera.fov=39;camera.position.set(...p);
  // The short dimension must fit the full model in narrow phone views.
  if(window.innerWidth<560&&view!=='desktop')camera.position.lerp(new T.Vector3(...target),-.11);
  if(strike&&view==='desktop'){
   const axis=params.get('axis')==='spar'?SPAR_CAMERA_AXIS:DUEL_CAMERA_AXIS;
   const playerZ=2.6, target=new T.Vector3(0,.91,playerZ*(1-.46));
   const fit=duelDistance(target,stage.clientWidth/stage.clientHeight,
     [{x:0,z:playerZ,radius:.59,height:2.14},{x:0,z:0,radius:.63,height:2.0}],axis);
   camera.fov=DUEL_CAMERA_FOV;camera.position.copy(target).addScaledVector(new T.Vector3(...axis),fit);camera.lookAt(target);
   stage.dataset.camera='forge-fixed';stage.dataset.cameraAxis=axis===SPAR_CAMERA_AXIS?'spar':'forge';stage.dataset.cameraDistance=fit.toFixed(3);
  }else{camera.lookAt(...target);stage.dataset.camera='inspection';delete stage.dataset.cameraDistance;delete stage.dataset.cameraAxis;}
  camera.updateMatrixWorld();
  for(const el of document.querySelectorAll('button'))el.setAttribute('aria-pressed',String(el.value===view));
  stage.dataset.view=view;draw();
 }
 document.querySelector('nav').addEventListener('click',e=>{if(e.target.tagName==='BUTTON')choose(e.target.value);});
 window.addEventListener('resize',()=>choose(view));choose('desktop');
 if(guard||strike){
  const handView=strike&&params.get('inspect')==='glove';
  const clothView=params.get('inspect')==='visor-cloth';
  const mailView=strike&&params.get('inspect')==='mail';
  const neck=mailView?gltf.scene.getObjectByName('neck'):null;
  if(mailView&&!neck)throw Error('Missing throat anchor.');
  const bootView=strike&&params.get('inspect')==='boots';
  const boot=bootView?gltf.scene.getObjectByName('footR'):null;
  if(bootView&&!boot)throw Error('Missing boot anchor.');
  const visorView=strike&&(params.get('inspect')==='visor'||clothView);
  const head=visorView?gltf.scene.getObjectByName('head'):null;
  if(visorView&&!head)throw Error('Missing visor anchor.');
  if(handView||visorView||bootView||mailView){
   stage.dataset.inspection=mailView?'mail':bootView?'boots':visorView?(clothView?'visor-cloth':'visor'):'glove';
   document.querySelector('nav').hidden=true;
  }
  const renderMotion=()=>{
   if(mailView){
    const point=neck.getWorldPosition(new T.Vector3());
    const target=point.clone().add(new T.Vector3(0,.048,.100));
    camera.fov=37;camera.position.copy(target).add(new T.Vector3(.19,.044,.51));
    camera.lookAt(target);camera.updateProjectionMatrix();camera.updateMatrixWorld();
    stage.dataset.closeAnchor=point.toArray().map(n=>n.toFixed(5)).join(',');
    r.render(scene,camera);return;
   }
   if(bootView){
    const point=boot.getWorldPosition(new T.Vector3());
    const target=point.clone().add(new T.Vector3(0,-.012,.077));
    camera.fov=35;camera.position.copy(target).add(new T.Vector3(.33,.19,.57));
    camera.lookAt(target);camera.updateProjectionMatrix();camera.updateMatrixWorld();
    stage.dataset.closeAnchor=point.toArray().map(n=>n.toFixed(5)).join(',');
    r.render(scene,camera);return;
   }
   if(visorView){
    const point=head.getWorldPosition(new T.Vector3());
    const target=point.clone().add(clothView?new T.Vector3(-.02,.015,.042):new T.Vector3(0,.106,.072));
    camera.fov=clothView?39:34;camera.position.copy(target).add(clothView?
     new T.Vector3(-.31,.064,.61):new T.Vector3(.24,.045,.52));
    camera.lookAt(target);camera.updateProjectionMatrix();camera.updateMatrixWorld();
    stage.dataset.closeAnchor=point.toArray().map(n=>n.toFixed(5)).join(',');
    r.render(scene,camera);return;
   }
   if(!handView){r.render(scene,camera);return;}
   const point=new T.Vector3(...stage.dataset.motionMark.split(';').at(-1).split(',').map(Number));
   const pitch=new T.Vector3(.205,.123,.338);
   const aim=point.clone().add(new T.Vector3(.015,-.045,.015));
   camera.fov=32;camera.position.copy(point).add(pitch);camera.lookAt(aim);
   camera.updateProjectionMatrix();camera.updateMatrixWorld();
   stage.dataset.closeAnchor=point.toArray().join(',');
   r.render(scene,camera);
  };
  setupMotionStudy(gltf,stage,renderMotion,motion);
  if(handView||visorView||bootView||mailView)window.addEventListener('resize',renderMotion);
 }
 status.textContent=motion==='stalk'?'Stalk cycle animation. No world movement or combat.':motion==='closed-guard'?'Planted closed guard and breath. No target or combat.':motion?.startsWith('turn-')?'Two-step turn animation. No input or combat.':motion==='bellows'?'Bellows Break animation study. No target or combat.':motion==='return'?'Planted strike plus a weighted return to stance. No target or combat.':strike?'Planted air-strike study. Forge camera framing; no target or combat.':
  guard?'Skinned Blender guard study. No combat or locomotion.':'Static pose from the editable Blender model. No gameplay.';
 stage.dataset.tone=clay?'clay':localized?'localized':procedural?'procedural':'color';stage.dataset.triangles=String(tris);stage.dataset.modelHeight=span.y.toFixed(3);stage.dataset.state='ready';
} catch(error){stage.dataset.state='error';status.textContent=error.message;console.error(error);}
