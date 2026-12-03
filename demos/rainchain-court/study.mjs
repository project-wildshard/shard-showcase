import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {chain,basin} from './kit.mjs';
const V=(x,y,z)=>new T.Vector3(x,y,z),B=o=>new T.Box3().setFromObject(o,true),args=new URLSearchParams(location.search);
const scene=new T.Scene(),cam=new T.PerspectiveCamera(45,innerWidth/innerHeight,.038,90),rc=new T.Raycaster();
const r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});r.setSize(innerWidth,innerHeight);r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.00;document.body.append(r.domElement);
const pmrem=new T.PMREMGenerator(r),room=new RoomEnvironment();scene.environment=pmrem.fromScene(room,.07).texture;scene.environmentIntensity=.50;room.dispose();pmrem.dispose();
scene.background=new T.Color(0x334458);scene.fog=new T.Fog(0x334458,19,52);
scene.add(new T.HemisphereLight(0xbdd6fc,0x57412f,1.09));
const sun=new T.DirectionalLight(0xb8ceef,1.28);sun.position.set(-5,7,3.7);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.021;sun.shadow.bias=-.00037;Object.assign(sun.shadow.camera,{left:-9,right:9,top:8,bottom:-8,near:.15,far:25});scene.add(sun);
const loader=new GLTFLoader(),pins=await fetch('./pins.json').then(r=>r.json());
const src=Object.fromEntries(await Promise.all(Object.keys(pins).filter(n=>n.endsWith('.glb')).map(async f=>[f,(await loader.loadAsync('../../public/assets/wildshard-art/'+f)).scene])));
function place(name,x,y,z,deg=0,s=1,center=true){
 const asset=src[name].clone(true), group=new T.Group();group.name=name;
 if(center){const box=B(asset),c=box.getCenter(V(0,0,0));c.y=box.min.y;asset.position.sub(c);}
 group.add(asset);group.position.set(x,y,z);group.rotation.y=deg*Math.PI/180;group.scale.setScalar(s);
 group.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;}});
 scene.add(group);return group;
}
const floors=[];
for(const x of [-4.8,0,4.8])for(const y of [-3.56,1.24,6.04]){
 const p=place('wsc-arch-005-plaza-paving-kit.glb',x,-.154,-y), mats=new Map();
 p.traverse(o=>{if(!o.isMesh)return;const wet=a=>{if(!mats.has(a)){const c=a.clone();c.color.multiplyScalar(.68);c.roughness=.285;mats.set(a,c);}return mats.get(a);};o.material=Array.isArray(o.material)?o.material.map(wet):wet(o.material);});floors.push(p);
}
const house=place('town-gate-merchant-house.glb',.47,0,-6.05,0,.86),board=place('quest-board.glb',.54,0,-.33,0,.81);
const overlay=place('w11a-plaza-pool-overlay.glb',0,0,0,0,1,false),oldFixtures=[board];
overlay.traverse(o=>{if(o.isMesh)o.castShadow=false;});
for(const [x,y,deg] of [[-2.95,-.71,20],[3.05,-.21,-16],[3.45,3.55,-8]]){
 const angle=deg*Math.PI/180,offset=d=>[x+d*Math.sin(angle),-y+d*Math.cos(angle)];
 oldFixtures.push(place('wsc-prop-004-lantern-post.glb',x,0,-y,deg,1,false));
 const [a,b]=offset(.182);oldFixtures.push(place('wall-lantern.glb',a,2.27,b,deg,1,false));
 const [c,d]=offset(.809),light=new T.PointLight(0xffb06d,19,9,2);light.position.set(c,2.45,d);scene.add(light);
}
const backing=new T.Mesh(new T.PlaneGeometry(80,80),new T.MeshStandardMaterial({color:0x343737,roughness:.86}));backing.rotation.x=-Math.PI/2;backing.position.y=-.161;backing.receiveShadow=true;scene.add(backing);
scene.updateMatrixWorld(true);
const down=V(0,-1,0),fwd=V(0,0,-1);
function hit(p,d,far,os){rc.set(p,d);rc.far=far;return rc.intersectObjects(os,true)[0];}
const floor=(x,z,obs=floors)=>hit(V(x,1.0,z),down,2,obs);
const cb=B(house), approachStrip=[-1.59,1.59];
const candidates=[];
for(const x of [-2.08,-2.25,2.25,2.44,-1.99,2.1,-2.43,2.62])for(const h of [2.29,2.51,2.13,2.73,2.92]){
 const support=[];
 for(const dx of [-.057,0,.057])for(const dy of [-.061,0,.061])support.push(hit(V(x+dx,h+dy,5),fwd,18,[house])?.point.z);
 if(!support.every(Number.isFinite)||Math.max(...support)-Math.min(...support)>.025)continue;
 const z=support[4]+.389, y=floor(x,z)?.point.y;
 if(!Number.isFinite(y)||!(z<-.12&&z>-9.75))continue;
 const cell=new T.Box3(V(x-.445,y,z-.44),V(x+.445,h+.26,z+.45));
 if(oldFixtures.some(o=>B(o).intersectsBox(cell))||B(overlay).max.z<z+.28&&z>0)continue;
 // The catch and chain are outside an unaltered 3.18 m clear approach.
 if(cell.max.x>=approachStrip[0]&&cell.min.x<=approachStrip[1])continue;
 let supported=0;
 for(let i=0;i<16;i++){const aa=i*Math.PI*2/16,p=floor(x+.33*Math.cos(aa),z+.33*Math.sin(aa));if(p&&Math.abs(p.point.y-y)<.075)supported++;}
 if(supported!==16)continue;
 candidates.push({x,z,y,h,support,supported});
}
if(!candidates.length)throw Error('No edge fit. House bounds '+JSON.stringify([cb.min.toArray(),cb.max.toArray()]));
const fit=candidates[0],{x,y,z,h}=fit, {g:runoff,clip,nodes}=chain(h-y-.021), catcher=basin();
runoff.position.set(x,y,z);catcher.position.set(x,y+.004,z);scene.add(runoff,catcher);
const mixer=new T.AnimationMixer(runoff);mixer.clipAction(clip).play();mixer.setTime(.74);scene.updateMatrixWorld(true);
const additions=[runoff,catcher],overlayMeshCount=overlay.children[0].children.length;
if(overlayMeshCount!==4)throw Error('Original four pools not preserved');
let laneRays=0;
for(let i=-7;i<=7;i++)for(let j=0;j<37;j++){
 const xx=i*.212,zz=.36+j*.144, a=floor(xx,zz),b=floor(xx,zz,[...floors,...additions]);if(!a||!b||Math.abs(a.point.y-b.point.y)>1e-8)throw Error('Paver lane changed');laneRays++;
}
let poolClearance=Infinity;
overlay.traverse(o=>{if(o.isMesh){const a=B(o),b=B(catcher);const dx=Math.max(0,a.min.x-b.max.x,b.min.x-a.max.x),dz=Math.max(0,a.min.z-b.max.z,b.min.z-a.max.z);if(Math.hypot(dx,dz)<.04)throw Error('Catch touches original pool');poolClearance=Math.min(poolClearance,Math.hypot(dx,dz));}});
const arm=runoff.getObjectByName('Wall flange on rear');
const back=B(arm).min.z, supportGap=Math.max(...fit.support.map(v=>Math.abs(v-back)));
if(supportGap>.004)throw Error('Bracket wall fit drift');
window.study={scope:'W11a art study derived from exact wet/dry plaza staging; no native map, collision, rainfall simulation or friction edits.',reference:'3b74753ed19250de7e33baacc57a6c6f8387bfa0',fit:{...fit,supportGap,poolClearance},floorModules:floors.length,overlayMeshCount,laneRays,catchFootprintProbes:fit.supported,clipSeconds:clip.duration,droplets:nodes.length};
const names=['wsc-module-107-rainchain-sandstone-catch.glb','wsc-prop-166-brasswick-copper-rainchain.glb'];
window.exportModels=async()=>{
 const a=[];
 for(const [i,s] of [catcher,runoff].entries()){
  if(i)mixer.setTime(0);
  const o=s.clone(true);o.position.setScalar(0);o.visible=true;
  const bytes=new Uint8Array(await new GLTFExporter().parseAsync(o,{binary:true,onlyVisible:true,animations:i?[clip]:[]}));
  const re=await new GLTFLoader().parseAsync(bytes.buffer,''),bb=B(re.scene),src=B(o);
  if(bb.min.distanceTo(src.min)>4e-5||bb.max.distanceTo(src.max)>4e-5)throw Error('GLB reimport bounds changed');
  let animation=null;
  if(i){
   const c=re.animations[0],mix=new T.AnimationMixer(re.scene),node=re.scene.getObjectByName('Rain_4');
   if(c?.duration!==3||c.tracks.length!==20||!node)throw Error('Missing runoff channels');
   mix.clipAction(c).play();mix.setTime(0);const pos=node.position.clone();mix.setTime(.67);const delta=pos.distanceTo(node.position);
   if(delta<.035)throw Error('Runoff did not move');
   mix.setTime(3);if(pos.distanceTo(node.position)>1e-5)throw Error('Runoff loop did not close');
   animation={name:c.name,loopSeconds:c.duration,tracks:c.tracks.length,measuredDropletMovementM:delta};
  }
  let triangles=0,meshes=0;re.scene.traverse(m=>{if(m.isMesh){meshes++;triangles+=(m.geometry.index?.count??m.geometry.attributes.position.count)/3;}});
  let raw='';for(let j=0;j<bytes.length;j+=16384)raw+=String.fromCharCode(...bytes.subarray(j,j+16384));
  a.push({filename:names[i],triangles,meshes,min:bb.min.toArray(),max:bb.max.toArray(),bytes:bytes.length,b64:btoa(raw),...(animation?{animation}:{})});
 }
 return a;
};
const side=x<0?-1:1,portrait=innerWidth<620, view=args.get('view'), cameras={
 approach:portrait?[[x-side*.57,2.13,z+5.1],[x-side*.36,1.44,z]]:[[x-side*1.58,2.22,z+5.75],[x-side*1.2,1.37,z-.16]],
 detail:portrait?[[x-side*.56,1.98,z+3.67],[x,1.41,z-.05]]:[[x-side*.65,1.85,z+3.95],[x+.02,1.40,z+.02]],
 wide:portrait?[[x-side*2.0,2.53,z+9.55],[x-side*1.65,1.42,z]]:[[side*.1,2.4,8.2],[.1,1.67,-2.6]]
};
const [p,t]=cameras[view]??cameras.approach;cam.position.set(...p);cam.lookAt(...t);
if(args.has('before'))additions.forEach(o=>o.visible=false);
r.render(scene,cam);document.documentElement.dataset.ready='true';
