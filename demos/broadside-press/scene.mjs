import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {Sky} from 'three/addons/objects/Sky.js';
import {batch,box,mat,mesh,rod,seed} from '../bracken-deck/kit.mjs';
import {buildCommons} from '../rook-parade/commons.mjs';
import {weather} from '../ferncut-mouth/strata.mjs';
const V=(...a)=>new T.Vector3(...a),view=new URLSearchParams(location.search).get('view')??'court';
const s=new T.Scene(),r=new T.WebGLRenderer({antialias:true}),c=new T.PerspectiveCamera(51,1,.045,165);document.body.append(r.domElement);
r.setPixelRatio(Math.min(devicePixelRatio,1.5));r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.02;
r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap;
s.fog=new T.FogExp2('#c2b69e',.017);
const env=new RoomEnvironment(),pm=new T.PMREMGenerator(r);s.environment=pm.fromScene(env,.11).texture;s.environmentIntensity=.37;env.dispose();pm.dispose();
const sky=new Sky();sky.scale.setScalar(153);sky.position.set(28,0,0);
const u=sky.material.uniforms;u.sunPosition.value.set(-5,2.5,-3);u.turbidity.value=4.3;u.rayleigh.value=2.67;u.mieCoefficient.value=.008;s.add(sky);
s.add(new T.HemisphereLight('#d1deed','#987b5a',1.13));
const sun=new T.DirectionalLight('#ffdaac',2.63);sun.position.set(23,21,4);sun.target.position.set(31,0,15);s.add(sun,sun.target);sun.castShadow=true;
sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-24,right:24,bottom:-20,top:20,far:81});sun.shadow.normalBias=.026;
const loader=new GLTFLoader(),load=p=>loader.loadAsync(p).then(x=>x.scene),donor=p=>load('../../public/assets/wildshard-art/'+p+'.glb');
const [commons,press,rack,tree,flor,obl]=await Promise.all([
 buildCommons({scene:s,loader}),load('./wsc-prop-121-broadside-press.glb'),load('./wsc-module-071-broadside-rack.glb'),
 donor('wsc-prop-012-deciduous-tree-far'),donor('wsc-prop-006-west-flower-tub'),donor('wsc-arch-004-obelisk')
]);
function set(o,at,yaw=0,k=1){
 const a=o.clone(true);a.position.set(...at);a.rotation.y=yaw;a.scale.setScalar(k);
 a.traverse(n=>{if(n.isMesh)n.castShadow=n.receiveShadow=true});s.add(a);return a;
}
const kit=[set(press,[34.20,.065,16.02],Math.PI+.085),set(rack,[36.62,.065,17.26],Math.PI+.135)];
set(flor,[32.05,.065,18.34],.33,.76);set(flor,[38.29,.065,17.96],.8,.70);
set(obl,[30,.04,0],0,1);
for(const [x,z,k] of [[11,18.9,.74],[14.6,22,.76],[45.6,19.9,.87],[48.3,15.3,.86],[41,-15.7,.75]])set(tree,[x,.04,z],x,k);
const pavement=new T.Group(),arch=new T.Group(),warm=mat('#a68c72',.94);
const paving=['#aa9580','#a28f7b','#b49a7c','#ad9277','#a6907b'].map(x=>mat(x,.96));
const terracotta=['#985e4a','#8e5949','#a76950','#96604c'].map(x=>mat(x,.89));
const plaster=['#c7a889','#d8b595','#ad9176','#c1a182'].map(x=>mat(x,.93));
const timber=mat('#5f4c3b',.88),slate=mat('#4c5a54',.82,.18),shutter=mat('#506059',.89);
const ground=box(s,warm,28,-.073,0,40,.226,40);ground.receiveShadow=true;
box(pavement,paving[4],28,-.075,21.25,42.1,.229,2.53);
for(let j=0;j<18;j++)for(let i=0;i<34;i++){
 const x=12.48+i*.92+(j%2?.46:0),z=6.66+j*.775;
 box(pavement,paving[Math.floor(seed(j*23+i*87)*5)],x,.0515,z,.908,.022,.759);
}
for(const [index,x,w,h] of [[0,11.1,5.3,6.4],[1,17.8,6.2,7.2],[2,24.0,6.43,6.05],[3,30.93,6.85,6.75],[4,38.15,7.0,6.41],[5,45.05,6.75,7.47]]){
 const z=24.15;
 box(arch,plaster[index%4],x,h*.50,z,w,h,5.2);
 for(const side of [-1,1]){
  const roof=box(arch,terracotta[index%4],x,h+.59,z+side*1.37,w+.43,.167,3.24);
  roof.rotation.x=side*.373;
 }
 box(arch,timber,x,h-.16,z-2.66,w+.16,.132,.20);
 box(arch,plaster[(index+1)%4],x,.25,z-2.66,w+.11,.47,.22);
 for(const m of [x-w*.23,x+w*.25]){
  box(arch,slate,m,h*.66,z-2.624,.83,1.28,.10);
  box(arch,shutter,m,h*.66,z-2.691,.69,1.03,.083);
  for(let j=0;j<8;j++)box(arch,slate,m,h*.66-.41+j*.118,z-2.742,.65,.047,.039);
  box(arch,timber,m,h*.66-.626,z-2.737,.974,.099,.275);
 }
 const landing=box(arch,timber,x,1.12,z-2.644,1.29,2.21,.087);
 for(let i=0;i<7;i++)box(arch,shutter,x-.52+i*.17,1.11,z-2.70,.134,2.100,.049);
}
const tiles=batch(pavement), facades=batch(arch);s.add(tiles,facades);weather([tiles,facades],ground);
// Dry oak grain is a scene finish; bright paper and metal retain their original materials.
for(const asset of kit)asset.traverse(n=>{if(n.isMesh&&n.material.roughness===.87&&n.geometry.attributes.uv){n.material=n.material.clone();n.material.map=ground.material.map;n.material.bumpMap=ground.material.map;n.material.bumpScale=.018;}});
s.updateMatrixWorld(true);
const q=commons.roots.quest;
let samples=0,supports=0,lanesClear=0,newHits=0;
const ray=new T.Raycaster(),down=V(0,-1,0);
for(let i=0;i<37;i++)for(let j=0;j<19;j++){
 const x=18+i*.52,z=8.4+j*.294;
 ray.set(V(x,2.8,z),down);ray.far=3.0;samples++;
 const floor=ray.intersectObjects([tiles,ground],true)[0];if(floor&&Math.abs(floor.point.y-.064)<.04)supports++;
 if(ray.intersectObjects(kit,true).length)newHits++;
}
for(let i=0;i<27;i++)for(const y of [.26,.95,1.67]){
 ray.set(V(27.1+i*.270,y,10.84),V(0,0,1));ray.far=3.345;
 if(!ray.intersectObjects(kit,true).length)lanesClear++;
}
function draw(){
 const p=innerWidth/innerHeight<.72,poses={
  court:[p?[30.53,3.1,9.13]:[31.24,3.36,9.37],p?[33.1,1.48,16.66]:[31.59,1.64,16.72]],
  workshop:[p?[33.81,2.28,12.25]:[32.96,2.65,11.87],[35.11,1.35,16.57]],
  detail:[p?[33.63,1.75,13.86]:[33.12,1.79,13.72],[34.24,1.30,16.04]]
 };
 const [a,b]=poses[view]??poses.court;
 c.position.set(...a);c.lookAt(...b);c.fov=p?65:50;c.aspect=innerWidth/innerHeight;c.updateProjectionMatrix();
 r.setSize(innerWidth,innerHeight);r.render(s,c);
}
addEventListener('resize',draw);draw();
window.pressProof=()=>({view,questWorld:[q.position.x-64,q.position.z],otherCivic:Object.values(commons.roots).map(g=>[g.position.x-64,g.position.z]),
 empty:commons.slots.length,plaza:[40,40],samples,supports,newHits,lanesClear,draws:r.info.render.calls,triangles:r.info.render.triangles});
document.documentElement.dataset.ready='true';
