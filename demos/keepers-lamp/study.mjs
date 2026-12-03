import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {marker,lamp,stone} from './kit.mjs';
const V=(x,y,z)=>new T.Vector3(x,y,z), args=new URLSearchParams(location.search), scene=new T.Scene(),cam=new T.PerspectiveCamera(43,innerWidth/innerHeight,.045,70);
const renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(1);
renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.13;renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap;
document.body.append(renderer.domElement);
const pmrem=new T.PMREMGenerator(renderer), room=new RoomEnvironment();scene.environment=pmrem.fromScene(room,.06).texture;scene.environmentIntensity=.39;room.dispose();pmrem.dispose();
const bg=document.createElement('canvas');bg.width=128;bg.height=256;const bgc=bg.getContext('2d'),gradient=bgc.createLinearGradient(0,0,0,256);
gradient.addColorStop(0,'#253b4a');gradient.addColorStop(.63,'#53676a');gradient.addColorStop(1,'#878578');bgc.fillStyle=gradient;bgc.fillRect(0,0,128,256);
scene.background=new T.CanvasTexture(bg);scene.background.colorSpace=T.SRGBColorSpace;scene.fog=new T.Fog(0x728082,29,65);
scene.add(new T.HemisphereLight(0xd9e9fa,0x6e604d,1.33));
const sun=new T.DirectionalLight(0xffdfb8,2.14);sun.position.set(-5.5,7,6);sun.castShadow=true;
Object.assign(sun.shadow.camera,{left:-10,right:10,top:7,bottom:-7,near:.15,far:23});sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.034;sun.shadow.bias=-.00035;scene.add(sun);
const loader=new GLTFLoader(),base='../../public/assets/wildshard-art/';
const plan=await fetch('./wall-fit.json').then(x=>x.json());
const donors=Object.fromEntries(await Promise.all(Object.keys(plan.sha256_by_asset_stem).map(async f=>[f+'.glb',(await loader.loadAsync(base+f+'.glb')).scene])));
const local=(p)=>V(p[0]+42,p[1],p[2]-18);
const blender=(p)=>local([p[0],p[2],-p[1]]);
const fixture=new T.Group();fixture.rotation.y=Math.PI;scene.add(fixture);
const baseWall=donors['wsc-module-017-trophy-wall-backing.glb'];baseWall.position.copy(blender(plan.backing_blender_m));fixture.add(baseWall);
const mounts=donors['west-plaza-empty-mounts.glb'];mounts.position.set(42,0,-18);fixture.add(mounts);
const earned=[];
for(const f of plan.frames)if(f.display){
 const src=donors[f.source_asset].getObjectByName(T.PropertyBinding.sanitizeNodeName(f.source_node));
 if(!src)throw Error('Missing trophy '+f.display);
 const o=src.clone(true);o.position.copy(local(f.display_transform.gltf_translation_m));o.scale.setScalar(f.display_transform.scale);fixture.add(o);earned.push(o);
}
const ground=new T.Group();scene.add(ground);
const bed=new T.Mesh(new T.BoxGeometry(26,.14,39),new T.MeshStandardMaterial({color:0x514d44,roughness:.96}));
bed.position.set(0,-.083,11);bed.receiveShadow=true;ground.add(bed);
const paving=new T.BoxGeometry(1.04,.09,.635);const tx=stone(156);
const pavingMaterials=[0xb3a48e,0x9a907d,0xb9ad99,0x958d83,0xb5a48b,0xa29786].map(color=>new T.MeshStandardMaterial({color,roughness:.93,map:tx}));
for(let i=-4;i<41;i++)for(let j=-11;j<=11;j++){
 const m=new T.Mesh(paving,pavingMaterials[((i*i+5*j*j+3*i*j)%6+6)%6]);
 m.position.set(1.055*(j+(i%2)*.5),-.045,.651*i);m.receiveShadow=true;ground.add(m);
}
const plinth=marker(), lantern=lamp();plinth.position.set(-4.87,0,1.16);plinth.rotation.y=.18;lantern.position.set(-5.53,0,.58);lantern.rotation.y=.08;
scene.add(plinth,lantern);
const additions=[plinth,lantern], light=new T.PointLight(0xffab4b,5.5,4.2,2);light.position.set(-4.904,1.16,.67);scene.add(light);
const minmax=o=>new T.Box3().setFromObject(o,true);
const ray=new T.Raycaster(),down=V(0,-1,0);
function hit(p,d,n,os){ray.set(p,d);ray.far=n;return ray.intersectObjects(os,true)[0];}
scene.traverse(o=>{if(o.isMesh&&o.parent!==ground){o.castShadow=o.castShadow||!o.material.transparent;o.receiveShadow=true;}});
scene.updateMatrixWorld(true);
const clear=new T.Box3(V(-3.85,-.001,.48),V(3.85,2.30,8.8));let floors=0,sightlines=0,anchors=0;
for(const o of additions)if(minmax(o).intersectsBox(clear))throw Error('Visitor lane overlap '+o.name);
for(let j=-15;j<=15;j++)for(let i=0;i<31;i++){
 const p=V(j*.244,2,.57+i*.257),a=hit(p,down,3,[ground]),b=hit(p,down,3,[ground,...additions]);
 if(!a||!b||a.point.distanceTo(b.point)>1e-8)throw Error('Aisle floor changes');
 floors++;
}
for(const f of plan.frames){
 const p=fixture.localToWorld(blender(f.anchor_blender_m)), o=mounts.getObjectByName(T.PropertyBinding.sanitizeNodeName(f.frame));
 if(!o||p.distanceTo(o.getWorldPosition(V(0,0,0)))>1e-5)throw Error('Pinned frame moved');
 anchors++;
 for(const x of [-3.65,-2.1,0,2.1,3.65])for(const z of [3,5.8,8.4]){
  const origin=V(x,1.65,z),d=p.clone().sub(origin),limit=d.length()-.08;
  if(hit(origin,d.normalize(),limit,additions))throw Error('New asset blocks a mount sightline');
  sightlines++;
 }
}
if(earned.length!==9)throw Error('Expected nine prior display meshes');
const names=['wsc-module-106-keepers-plaza-marker.glb','wsc-prop-165-keepers-swan-lamp.glb'];
window.study={scope:'Detached art assembly of the original E8d wall fit; paving is a local review fixture. No progression, trophy display transforms, map traversal or production changes.',wallReference:'0d2844980c2ae12b4696ed97fa9d147a3c6e0d6d',originGLTF:[-42,0,18],fixtureYaw:Math.PI,anchors,displayed:earned.length,reserved:anchors-earned.length,floors,sightlines,clearStripX:[-3.85,3.85],placements:additions.map(o=>({position:o.position.toArray(),yaw:o.rotation.y,bounds:[minmax(o).min.toArray(),minmax(o).max.toArray()]}))};
window.exportModels=async()=>{
 const a=[];
 for(const [i,s] of additions.entries()){
  const o=s.clone(true);o.position.setScalar(0);o.rotation.set(0,0,0);o.visible=true;
  const data=await new GLTFExporter().parseAsync(o,{binary:true,onlyVisible:true});
  const re=await new GLTFLoader().parseAsync(data,''),bb=minmax(re.scene),src=minmax(o);
  if(bb.min.distanceTo(src.min)>2e-5||bb.max.distanceTo(src.max)>2e-5)throw Error('GLB bounds drift');
  let triangles=0,meshes=0;re.scene.traverse(s=>{if(s.isMesh){meshes++;triangles+=(s.geometry.index?.count??s.geometry.attributes.position.count)/3}});
  const bytes=new Uint8Array(data);let raw='';for(let j=0;j<bytes.length;j+=16384)raw+=String.fromCharCode(...bytes.subarray(j,j+16384));
  a.push({filename:names[i],triangles,meshes,min:bb.min.toArray(),max:bb.max.toArray(),bytes:bytes.length,b64:btoa(raw)});
 }
 return a;
};
const portrait=innerWidth<620, view=args.get('view');
const cameras=portrait?{approach:[[-4.27,2.12,8.9],[-4.22,1.20,.32]],detail:[[-4.39,2.16,4.08],[-4.98,1.12,.68]],wide:[[-.95,2.8,29.5],[-.95,1.35,.1]]}:{approach:[[-5.52,2.18,8.45],[-2.1,1.20,.30]],detail:[[-3.68,2.11,3.85],[-4.94,1.13,.62]],wide:[[.05,3.22,10.9],[-.55,1.20,.48]]};
const [eye,at]=cameras[view]??cameras.approach;cam.position.set(...eye);cam.lookAt(...at);
if(args.has('before')){for(const o of additions)o.visible=false;light.visible=false;}
renderer.render(scene,cam);document.documentElement.dataset.ready='true';
