import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {Sky} from 'three/addons/objects/Sky.js';
import {batch,box,mat,mesh,rod,seed} from '../bracken-deck/kit.mjs';
import {hood,trap} from './kit.mjs';
import {patina} from './finishes.mjs';
const V=(...p)=>new T.Vector3(...p),view=new URLSearchParams(location.search).get('view')??'court';
const sc=new T.Scene(), cam=new T.PerspectiveCamera(49,1,.045,300), r=new T.WebGLRenderer({antialias:true});
r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.06;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap;
r.setPixelRatio(Math.min(devicePixelRatio,1.5));document.body.append(r.domElement);
const env=new RoomEnvironment(),pm=new T.PMREMGenerator(r);sc.environment=pm.fromScene(env,.075).texture;sc.environmentIntensity=.43;env.dispose();pm.dispose();
sc.fog=new T.FogExp2('#a9bab2',.013);
const sky=new Sky();sky.scale.setScalar(224);const U=sky.material.uniforms;U.sunPosition.value.set(4,2,-4);U.rayleigh.value=1.8;U.turbidity.value=3.7;U.mieCoefficient.value=.007;sc.add(sky);
sc.add(new T.HemisphereLight('#d9e9eb','#777565',1.64));
const sun=new T.DirectionalLight('#ffe1b2',2.65);sun.position.set(7,28,22);sun.target.position.set(42,3,0);sc.add(sun,sun.target);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-34,right:34,top:26,bottom:-26,far:100});sun.shadow.normalBias=.033;
const root='../../public/assets/wildshard-art/';
const loader=new GLTFLoader(), fetchMesh=async path=>(await loader.loadAsync(root+path)).scene;
const [office,gold,trim]=await Promise.all(['c3-office-sector.glb','w9b-gold-find-cube.glb','e13-foreman-roof-dressing.glb'].map(fetchMesh));
patina(office);
const origin=V(70*Math.SQRT1_2,8.5,0),up=V(0,1,0),angle=-Math.PI/4;
const p=(x,y,z)=>V(x,y,z).applyAxisAngle(up,angle).add(origin);
const place=(o,x,y,z,a=0)=>{o.position.copy(p(x,y,z));o.rotation.y=angle+a;sc.add(o);return o};
place(trim,0,0,0);gold.position.copy(origin).add(V(0,.0003,0));sc.add(office,gold);
for(const k of [office,gold,trim])k.traverse(o=>{if(o.isMesh)o.castShadow=o.receiveShadow=true});
const fixtures=[place(hood(),-2.84,0,-2.70,.13),place(trap(),.26,0,-2.99,.13)];
// Additional skyline and roof detailing is visibly separate from the archived donor.
const dressing=new T.Group(), steel=mat('#465657',.78,.45), old=mat('#836451',.75,.41), base=mat('#555d58',.9), stripe=mat('#9d894f',.88);
const pipe=(a,b,radius)=>rod(dressing,steel,p(...a).toArray(),p(...b).toArray(),radius,radius,10);
pipe([-2.08,.46,-2.85],[.02,.46,-2.96],.062);
pipe([-3.67,.46,-2.90],[-4.28,.46,-2.99],.077);
pipe([-4.28,.46,-2.99],[-4.28,.14,-2.99],.077);
for(const z of [-3.90,2.77]){
 const a=p(.1,.016,z),o=box(dressing,base,...a.toArray(),7.6,.024,.046);o.rotation.y=angle;
}
for(let i=0;i<6;i++){
 const a=p(3.56+i*.142,.019,-1.08),o=box(dressing,stripe,...a.toArray(),.082,.018,.35);o.rotation.y=angle+.34;
}
sc.add(batch(dressing));
const back=new T.Group(), earth=mat('#72786a',.98),walls=['#676d67','#7f7f73','#686e6b'].map(c=>mat(c,.9));
box(back,earth,27,-.25,0,220,.36,193);
for(let i=0;i<14;i++){
 const z=(i-6)*7.6,x=61+seed(i+20)*12,h=3+seed(i+10)*6,w=5+seed(i+40)*9,d=3.4+seed(i+33)*3.2;
 box(back,walls[i%3],x,h*.5,z,w,h,d);
 box(back,old,x,h+.08,z,w+.38,.16,d+.32);
 for(let b=0;b<4;b++)box(back,steel,x-w*.5-.026,h*.64,z+(b-1.5)*.64,.043,h*.27,.44);
}
for(const [x,z,h,rad] of [[67,10,15,.82],[74,12,19,.66],[78,-8,15,.82],[66,-18,12,.59],[79,28,15,.6]]){
 rod(back,old,[x,0,z],[x,h,z],rad,rad*.74,20);
 for(const off of [.17,1.18,2.36])rod(back,steel,[x,h-off-.14,z],[x,h-off,z],rad*.80,rad*.80,20);
}
for(let i=0;i<19;i++){
 const x=77+seed(i+190)*35,z=(i-9)*10+seed(i+110)*5;
 mesh(back,new T.IcosahedronGeometry(1,1),earth,x,0,z).scale.set(11+seed(i+89)*18,4+seed(i+6)*10,10+seed(i+2)*10);
}
sc.add(batch(back));
sc.updateMatrixWorld(true);
const cameraPos=()=>{const phone=innerWidth/innerHeight<.8;
 const [eye,target]=view==='bench'?[p(phone?.23:.85,phone?1.95:1.61,phone?2.94:.73),p(-1.10,.50,-2.76)]:
 view==='summit'?[p(phone?4.78:3.75,phone?2.72:2.05,phone?6.32:4.45),p(-.88,.38,-1.20)]:
 [V(phone?24:27,phone?3.25:4.0,phone?9.4:14.75),V(45.1,5.45,-.1)];
 cam.fov=phone?60:49;cam.position.copy(eye);cam.lookAt(target);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();r.setSize(innerWidth,innerHeight);r.render(sc,cam);
};
window.addEventListener('resize',cameraPos);cameraPos();
const ray=new T.Raycaster(), occluders=[office,trim,...fixtures];
const samples=[8.55,8.75,9,9.25,9.45];
const clear=eye=>samples.map(y=>{const d=V(origin.x,y,origin.z).sub(eye);ray.set(eye,d.clone().normalize());ray.near=0;ray.far=d.length()-.0001;return ray.intersectObjects(occluders,true).length===0;});
let roofSamples=0,roofTotal=0;
for(const o of fixtures){
 const b=new T.Box3().setFromObject(o,true);
 for(let i=0;i<9;i++)for(let j=0;j<9;j++){
  ray.set(V(T.MathUtils.lerp(b.min.x,b.max.x,i/8),11,T.MathUtils.lerp(b.min.z,b.max.z,j/8)),V(0,-1,0));
  ray.near=0;ray.far=6;const hit=ray.intersectObject(office,true)[0];roofTotal++;if(hit&&Math.abs(hit.point.y-8.5)<.001)roofSamples++;
 }
}
window.copperCapProof=()=>({view,court:clear(V(20,1.75,4.7)),roof:clear(p(3.75,1.7,4.45)),roofSamples,roofTotal,draws:r.info.render.calls,triangles:r.info.render.triangles});
document.documentElement.dataset.ready='true';
