import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {seed} from '../bracken-deck/kit.mjs';
import {mountCrossing} from '../aldersill-crossing/scene.mjs';
import {creekAtmosphere} from './effects.mjs';

const query=new URLSearchParams(location.search);
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const explicit=query.has('t')?Number(query.get('t')):null;
if(explicit!==null&&!Number.isFinite(explicit))throw Error('Non-finite capture time');
const frozen=reduce||explicit!==null;
const initial=explicit??1.56;
const V=(...p)=>new T.Vector3(...p);
const poses={
 stream:[[[ -169.8,1.58,85.30],[-183.8,1.59,87.3],50],[[-170.4,2.40,86.4],[-183.2,1.56,87.88],59]],
 deck:[[[-185.8,3.43,96.8],[-177.4,1.45,79.05],52],[[-184.32,3.21,96.6],[-179.15,1.7,82.24],62]],
 park:[[[-172.15,1.55,81.35],[-176.12,.65,84.34],50],[[-173.72,1.65,82.17],[-175.62,.91,84.43],53]]
};
mountCrossing(async ({scene,camera,renderer,grade,creek,waterY,sun,back,sky,view,portrait,at,north,south,across,proof})=>{
 const [eye,target,fov]=poses[view][+portrait];camera.position.set(...eye);camera.lookAt(...target);camera.fov=fov;camera.updateProjectionMatrix();
 sky.position.set(eye[0],0,eye[2]);
 sky.material.fragmentShader=sky.material.fragmentShader.replace('.68,.708,.575','.87,.705,.518').replace('.18,.37,.49','.13,.275,.43').replace('.81,.759,.62','.85,.695,.545');
 const hemi=scene.children.find(o=>o.isHemisphereLight);
 hemi.color.set('#abc5d7');hemi.groundColor.set('#716343');hemi.intensity=.695;
 sun.position.set(-218.3,16.2,105.9);sun.target.position.set(-179,0,88);sun.color.set('#ffc680');sun.intensity=2.85;
 back.color.set('#c8d6e6');back.intensity=.61;
 scene.fog=new T.FogExp2('#abbab1',.0115);scene.environmentIntensity=.245;
 renderer.toneMappingExposure=1.19;
 const asset=(await new GLTFLoader().loadAsync('./wsc-prop-144-alder-flag-iris.glb')).scene;const roots=[];
 const placement=(x,z,k,i)=>{
  const h=grade(x,z);
  if(h.d<3.16||h.y<waterY-.125||h.y>waterY+2.42)return false;
  const o=asset.clone(true);o.position.set(x,h.y-.068,z);o.scale.setScalar(k);o.rotation.y=i*2.39996;
  o.traverse(m=>{if(m.isMesh){m.castShadow=i<29;m.receiveShadow=true;}});
  scene.add(o);roots.push(o);return true;
 };
 for(const [i,[x,z,k]] of [[-178.5,84.14,1.03],[-179.34,83.86,.87],[-179.98,83.62,.63],[-176.67,87.70,.91],[-176.4,89.71,.7],[-184.89,87.51,1.01],[-175.95,84.00,.8]].entries())placement(x,z,k,i);
 for(let i=0;i<196&&roots.length<32;i++){
  const x=-171.1-seed(i*27+72)*31,z=creek(x)+(seed(i*79+23)-.5)*14.5;
  placement(x,z,.32+seed(i*35+8)*.72,i+8);
 }
 scene.updateMatrixWorld(true);
 const box=new T.Box3(),r=new T.Raycaster();
 const rayPlan=[];
 for(let i=1;i<=24;i++){
  const a=i/25,pt=north.clone().lerp(south,a),d=south.clone().sub(north).normalize();
  rayPlan.push([pt,d,across]);
  for(const lane of [0,1]){const e=at(lane,a);rayPlan.push([e.p,e.t,e.n]);}
 }
 let rays=0;
 for(const [p,d,n] of rayPlan)for(const side of [-1.84,-.92,0,.92,1.84]){
  r.set(p.clone().addScaledVector(n,side).add(V(0,.25,0)),d.clone().normalize());r.far=.38;
  if(r.intersectObjects(roots,true).length)throw Error('Iris entered sampled clear walking strip');
  rays++;
 }
 let nearest=Infinity;
 for(const o of roots){
  box.setFromObject(o,true);
  for(const x of [box.min.x,box.max.x])for(const z of [box.min.z,box.max.z])nearest=Math.min(nearest,grade(x,z).d);
 }
 if(roots.length<20||nearest<2.18)throw Error('Iris bank placement failed: '+roots.length+', '+nearest);
 const fx=creekAtmosphere(creek,waterY);scene.add(fx.group);
 const renderAt=t=>{fx.at(t);renderer.render(scene,camera);};
 window.firstLight={setTime:renderAt,proof:()=>({view,irisClumps:roots.length,nearestCanopyToSampledPath_m:+nearest.toFixed(3),plantClearanceRays:rays,
  mistLayers:fx.layerCount,seedMotes:fx.moteCount,sampledTime_s:fx.time(),frozen,reducedMotion:reduce,
  priorSupportHits:proof.floorHits,priorSeamHits:proof.seamHits,priorMaxSeamLip_mm:proof.maxSeamLip_mm})};
 renderAt(initial);
 if(!frozen){const start=performance.now();let last=0;const tick=ms=>{if(ms-last>39){renderAt(initial+(ms-start)/1000);last=ms;}requestAnimationFrame(tick);};requestAnimationFrame(tick);}
}).catch(e=>{document.querySelector('#error').textContent=e.stack;console.error(e);});
