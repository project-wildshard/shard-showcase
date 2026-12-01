import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {Sky} from 'three/addons/objects/Sky.js';
import {batch,box,mat,mesh,rod,seed} from '../bracken-deck/kit.mjs';
import {weather} from '../ferncut-mouth/strata.mjs';
const V=(...a)=>new T.Vector3(...a);
const view=new URLSearchParams(location.search).get('view')??'ramp';
const r=new T.WebGLRenderer({antialias:true}), sc=new T.Scene(),cam=new T.PerspectiveCamera(55,1,.045,260);
r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.1;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap;r.setPixelRatio(Math.min(devicePixelRatio,1.5));document.body.append(r.domElement);
const env=new RoomEnvironment(),pm=new T.PMREMGenerator(r);sc.environment=pm.fromScene(env,.12).texture;sc.environmentIntensity=.40;env.dispose();pm.dispose();
sc.fog=new T.FogExp2('#92a49b',.01); const sky=new Sky();sky.scale.setScalar(225);
const u=sky.material.uniforms;u.sunPosition.value.set(-8,3.7,6);u.turbidity.value=5.2;u.rayleigh.value=2.3;u.mieCoefficient.value=.009;sc.add(sky);
sc.add(new T.HemisphereLight('#d2e5ec','#937860',1.34));
const sun=new T.DirectionalLight('#ffe0ae',2.73);sun.position.set(-17,31,10);sun.target.position.set(17,0,-14);sc.add(sun,sun.target);sun.castShadow=true;
sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-29,right:29,bottom:-21,top:25,far:105});sun.shadow.normalBias=.025;
const loader=new GLTFLoader();
const load=async f=>(await loader.loadAsync(f)).scene;
const [donor,shelter,tally]=await Promise.all([load('../../public/assets/wildshard-art/wsc-scene-007-c1-loading-yard.glb'),load('./wsc-module-067-verdigris-shelter.glb'),load('./wsc-prop-116-cargo-tally.glb')]);
const layout=await(await fetch('../../project/layouts/wsc-scene-007-c1-loading.json')).json();
const terrace=[17,3.012,-18.41],desk=[17.62,3.012,-19.10];
shelter.position.set(...terrace);tally.position.set(...desk);
for(const o of [donor,shelter,tally]){sc.add(o);o.traverse(a=>{if(a.isMesh)a.castShadow=a.receiveShadow=true})}
const apron=new T.Group(),bg=new T.Group();
const terrain=box(sc,mat('#756d58',.98),0,-.65,-2,185,.33,166);terrain.receiveShadow=true;
const concrete=mat('#807763',.95),mud=mat('#645e50',.98),rust=mat('#765645',.89,.32),steel=mat('#3c504d',.88,.31);
for(const [x,z,h,w] of [[-24,-33,8,16],[-6,-36,9,15],[16,-37,8,12],[36,-32,6,15],[52,-36,9.7,15]]){
 box(bg,concrete,x,h/2,z,w,h,9);
 box(bg,steel,x,h+.12,z,w+.34,.24,9.47);
 for(let i=0;i<5;i++){
  const dx=(i-2)*w*.167;
  box(bg,steel,x+dx,h*.66,z+4.56,w*.10,1.22,.12);
  box(bg,rust,x+dx,h*.66-.65,z+4.62,w*.12,.10,.23);
 }
}
for(const [x,z,h] of [[-.5,-44,16],[29,-46,18],[43,-44,13.4]]){
 rod(bg,rust,[x,0,z],[x,h,z],.53,.39,18);
 for(const y of [h*.53,h*.82,h-.16])rod(bg,steel,[x,y,z],[x,y+.14,z],.54,.54,18);
}
for(let i=0;i<17;i++){
 const a=mesh(bg,new T.IcosahedronGeometry(1,2),mud,-75+9*i,-1,-62-seed(i+81)*20);
 a.scale.set(11+seed(i+19)*13,7+seed(i+51)*11,10+seed(i+15)*12);
}
const left=mat('#b69b58',.94),bar=mat('#817046',.93);
for(const x of [14.15,19.85])for(let i=0;i<5;i++)box(apron,left,x,3.016,-19.62+i*.55,.043,.003,.34);
for(let j=0;j<12;j++)box(apron,j%2?bar:left,14.34+j*.487,3.017,-16.57,.38,.005,.108);
const label=document.createElement('canvas');label.width=1024;label.height=192;const ctx=label.getContext('2d');
ctx.fillStyle='#354944';ctx.fillRect(0,0,1024,192);ctx.strokeStyle='#a59065';ctx.lineWidth=3;ctx.strokeRect(14,14,996,164);ctx.fillStyle='#e6d4a6';
ctx.font='bold 82px sans-serif';ctx.textBaseline='middle';ctx.textAlign='center';ctx.fillText('C1  /  CARGO RECORDS',512,99);
const labelTexture=new T.CanvasTexture(label);labelTexture.colorSpace=T.SRGBColorSpace;
mesh(sc,new T.PlaneGeometry(2.56,.48),new T.MeshStandardMaterial({map:labelTexture,roughness:.8}),17,5.28,-17.09);
box(sc,steel,17,5.28,-17.117,2.60,.52,.042).castShadow=true;
const dressed=batch(apron);sc.add(dressed,batch(bg));weather([donor,shelter,tally],terrain);sc.updateMatrixWorld(true);
const ray=new T.Raycaster(),o=V(),down=V(0,-1,0),addons=[shelter,tally,dressed];
const vertical=(xs,x,z)=>{ray.set(o.set(x,4.4,z),down);ray.near=0;ray.far=5;return ray.intersectObjects(xs,true)[0]?.point.y;};
let samples=0,floor=0,clear=0,head=0,approachClear=0,foot=0;
const sample=(x,z,y)=>{
 const hit=vertical([donor],x,z);
 samples++;
 if(Math.abs(hit-y)<.065)floor++;
 if(vertical(addons,x,z)===undefined)clear++;
};
for(let j=0;j<43;j++)for(let i=0;i<15;i++)sample(7+j*.478,-15.16+(i-7)*.141,3);
for(let j=0;j<42;j++)for(let i=0;i<17;i++){
 const dz=.12+j*.20,z=-13+dz;
 sample(25+(i-8)*.40,z,3*(1-dz/8.5));
}
for(let i=0;i<21;i++)for(let j=0;j<9;j++){
 const x=14.8+i*.216,z=-17.75+j*.15;
 ray.set(o.set(x,3.05,z),V(0,1,0));ray.near=0;ray.far=2.05;if(!ray.intersectObjects(addons,true).length)head++;
}
for(let i=0;i<13;i++)for(let j=0;j<19;j++){
 const x=15.95+i*.10,z=-18.55+j*.10;
 const ht=vertical([donor],x,z);if(Math.abs(ht-3.012)<.02)foot++;
 // Corridor ends before the freestanding console front face.
 ray.set(o.set(x,3.10,z),V(0,1,0));ray.near=0;ray.far=1.91;if(!ray.intersectObjects(addons,true).length)approachClear++;
}
const donorMeshes=(()=>{let n=0;donor.traverse(o=>n+=o.isMesh?1:0);return n})();
const render=()=>{
 const p=innerWidth/innerHeight<.72;
 const poses={
  ramp:[p?[27.5,3.65,-8.0]:[31.3,3.95,-9.5],p?[18.0,4.35,-18.0]:[17.3,4.54,-18.1]],
  terrace:[p?[15.37,5.02,-13.72]:[10.5,5.4,-15.4],[17.25,4.43,-18.35]],
  detail:[p?[16.70,4.58,-16.82]:[16.28,4.65,-16.52],[17.53,3.93,-19.0]]
 };
 const [a,b]=poses[view]??poses.ramp;
 cam.fov=p?59:49;cam.position.set(...a);cam.lookAt(...b);
 cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();r.setSize(innerWidth,innerHeight);r.render(sc,cam);
};
window.addEventListener('resize',render);render();
window.inspectionProof=()=>({view,origin:layout.origin_world_x_y_z,rampCenters:layout.ramp_center_x,donorMeshes,terrace,desk,samples,floor,clear,head,foot,approachClear,triangles:r.info.render.triangles,draws:r.info.render.calls});
document.documentElement.dataset.ready='true';
