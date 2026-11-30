import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {Sky} from 'three/addons/objects/Sky.js';
import {batch,box,mat,mesh,rod,seed} from '../bracken-deck/kit.mjs';
import {weather} from '../ferncut-mouth/strata.mjs';
import {hoist,guide} from './kit.mjs';
const V=(...p)=>new T.Vector3(...p);
const proof=await (await fetch('../../project/layouts/e8b-pit-threshold-proof.json')).json();
const view=new URLSearchParams(location.search).get('view')??'approach';
const sc=new T.Scene(),cam=new T.PerspectiveCamera(54,1,.035,255),r=new T.WebGLRenderer({antialias:true});
r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.04;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap;
r.setPixelRatio(Math.min(1.5,devicePixelRatio));document.body.append(r.domElement);
const env=new RoomEnvironment(),pm=new T.PMREMGenerator(r);sc.environment=pm.fromScene(env,.1).texture;sc.environmentIntensity=.43;env.dispose();pm.dispose();
sc.fog=new T.FogExp2('#999b86',.015);
const sky=new Sky();sky.scale.setScalar(215);
const U=sky.material.uniforms;U.sunPosition.value.set(-5,1.65,4);U.turbidity.value=5.1;U.rayleigh.value=2.3;U.mieCoefficient.value=.012;sc.add(sky);
sc.add(new T.HemisphereLight('#c9dae7','#897358',1.42));
const sun=new T.DirectionalLight('#ffdaac',2.68);sun.position.set(-22,13,17);sun.target.position.set(1,0,10);sc.add(sun,sun.target);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-28,right:28,top:22,bottom:-22,far:90});sun.shadow.normalBias=.035;
const load=async f=>(await new GLTFLoader().loadAsync('../../public/assets/wildshard-art/'+f)).scene;
function add(o,x=0,y=0,z=0,yaw=0){o.position.set(x,y,z);o.rotation.y=yaw;sc.add(o);o.traverse(m=>{if(m.isMesh)m.castShadow=m.receiveShadow=true});return o}
const [pit,lantern]=await Promise.all([load('e8b-big-pallet-pit.glb'),load(proof.lantern.name)]);
add(pit);const lanterns=proof.placements.map(({local})=>add(lantern.clone(true),...local));
const hood=add(hoist(),7.32,0,21.4,-.10), chain=add(guide(),4.48,.068,23.82,-.31), other=add(guide(),9.73,.065,23.12,.15);
const walk=mat('#8b8573',.98),filler=mat('#5d5c51',.97),iron=mat('#4d554e',.69,.52),oxide=mat('#785844',.87,.31);
const gravel=mat('#827a63',.95),terrain=box(new T.Group(),gravel,0,-.10,6,110,.20,122);terrain.receiveShadow=true;sc.add(terrain);
const court=new T.Group(),border=new T.Group(),scrub=new T.Group(),distant=new T.Group();
const ash=['#777362','#76695b','#91876a','#685f4e','#877d67'].map(c=>mat(c,.94));
const grass=['#586043','#666749','#7b744d','#8a7f50','#5c6548'].map(c=>mat(c,.96));
for(let i=0;i<12;i++){
 const z=15.9+i*1.99;
 for(const x of [-2.43,-1.20,0,1.20,2.43]){
  const o=box(court,i%3===0?ash[0]:walk,x,-.023+i%3*.0008,z,1.207,.052,1.966);
  o.rotation.y=.006*(seed(i*232+x*57)-.5);
 }
}
for(const x of [-3.21,3.21])for(let j=0;j<14;j++){
 const z=15.9+j*1.62,h=.075+seed(j+Math.abs(x)*89)*.043;
 box(border,ash[j%5],x,h*.49,z,.31,h,1.57);
}
for(let i=0;i<10;i++)for(let j=0;j<6;j++){
 const x=4.2+j*1.08+(i%2)*.11,z=16.89+i*1.07;
 box(court,ash[(j+i)%5],x,.024,z,1.062,.050,1.052);
}
for(const x of [6.63,7.99]){
 box(court,iron,x,.051,21.30,.059,.020,13.0);
 for(let i=0;i<17;i++)box(court,oxide,x,.049,15.18+.764*i,.20,.008,.281);
}
for(const x of [-8.03,13.48]){
 const side=Math.sign(x),farX=x+side*.85,z0=18.6;
 for(let i=0;i<13;i++){
  const z=z0+i*1.32,h=.66+Math.min(i,5)*.12;
  box(border,ash[(i+1)%5],x,h*.47,z,.80,h*.94,1.304);
  box(border,ash[i%5],x,h,z,.91,.115,1.31);
  box(border,ash[3],farX,h*.23,z,1.02,h*.46,1.33);
  if(i%3===0)box(border,ash[2],x-side*.13,h*.47,z,.73,h*.92,.49);
 }
}
for(let i=0;i<115;i++){
 const side=i%2===0?-1:1,x=side*(10.65+seed(i*17+20)*9.15),z=14.3+seed(i*23+9)*27.3;
 const h=.22+seed(i*37)*.45;
 for(let k=0;k<4;k++){
  const a=2.4*k+i,b=.058+k*.029;
  rod(scrub,grass[(i+k)%5],[x,.05,z],[x+Math.sin(a)*h*.47,h*(1-k*.11),z+Math.cos(a)*h*.47],b,.008,4);
 }
 if(i%2===0){
  const o=mesh(scrub,new T.IcosahedronGeometry(.20+seed(i*49)*.43,1),ash[i%5],x,.15,z);o.scale.set(1.29,.51,.85);o.rotation.y=i;
 }
}
for(let i=0;i<40;i++){
 const x=i%2? -3.86-seed(i)*3.13:11.65+seed(i)*2.25,z=19+seed(32+i*177)*13.6;
 for(let j=0;j<5;j++){
  const f=j*2.4+i,dx=Math.sin(f),dz=Math.cos(f),r=.21+seed(i*17+j*3)*.12,h=.23+seed(i*79+j)*.27;
  const a=mesh(scrub,new T.IcosahedronGeometry(r,1),grass[(i+j)%5],x+dx*j*.069,h,z+dz*j*.071);
  a.scale.set(1.07,.62,.87);a.rotation.y=f;
  rod(scrub,oxide,[x,.032,z],[x+dx*j*.066,h,z+dz*j*.067],.019,.005,5);
 }
}
for(let k=0;k<18;k++){
 const x=-49+k*5.7,z=-29-seed(k*19)*15,y=-2;
 const o=mesh(distant,new T.IcosahedronGeometry(1,2),ash[3+k%2],x,y,z);
 o.scale.set(7+seed(k*12)*12,5+seed(k*61)*9,7+seed(k*131)*9);o.rotation.y=k*.81;
}
for(let i=0;i<37;i++){
 const x=-37+seed(i*71+11)*76,z=-19-seed(i*61)*15,h=2.8+seed(i*108)*5.1;
 rod(distant,oxide,[x,0,z],[x,h,z],.094,.054,6);
 for(let k=0;k<3;k++)rod(distant,grass[(i+k)%5],[x,h*(.28+.265*k),z],[x,h*(.72+.135*k),z],(1-k*.23)*h*.208,.02,7);
}
for(const [x,z,w,h] of [[-19,-17,8,7.1],[-13,-20,8.8,5.9],[20,-18,9.6,6.5],[31,-16,8.2,7.4]]){
 box(distant,filler,x,h/2,z,w,h,5.2);
 for(const s of [-1,1]){
  const roof=box(distant,iron,x,h+.6,z+s*1.39,w+.38,.13,3.18);roof.rotation.x=s*.33;
 }
 for(let i=0;i<5;i++){
  const u=x+(i-2)*w*.173;
  box(distant,iron,u,h*.67,z+2.64,w*.117,.89,.11);box(distant,oxide,u,h*.67-.53,z+2.70,w*.13,.08,.17);
 }
}
for(const [x,z,h] of [[19,-23,13],[-18,-22,10],[30,-19,16]]){
 rod(distant,oxide,[x,0,z],[x,h,z],.65,.42,16);
 for(const y of [h-.05,h-.51,h*.4])rod(distant,iron,[x,y-.09,z],[x,y,z],.52,.52,16);
}
const dressedCourt=batch(court),edgeScape=batch(border);
sc.add(dressedCourt,edgeScape);for(const f of [scrub,distant])sc.add(batch(f));
weather([dressedCourt,edgeScape],terrain);sc.updateMatrixWorld(true);
const render=()=>{const p=innerWidth/innerHeight<.72;
 const poses={
  approach:[p?[.45,3.4,32.2]:[-4.8,4.73,30.45],p?[2.37,1.33,13.0]:[2.31,1.33,12.2]],
  loading:[p?[11.80,3.05,28.94]:[12.9,3.72,28.9],[7.11,1.75,20.0]],
  guide:[p?[3.26,1.83,25.91]:[2.75,1.95,25.65],[4.54,.57,23.79]]
 };
 const [a,b]=poses[view]??poses.approach;
 cam.fov=p?61:52;cam.position.set(...a);cam.lookAt(...b);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();r.setSize(innerWidth,innerHeight);r.render(sc,cam);
};
window.addEventListener('resize',render);render();
const ray=new T.Raycaster(),down=V(0,-1,0),seen=(objects,x,z,from,to)=>{
 ray.set(V(x,from,z),down);ray.near=0;ray.far=from-to;return ray.intersectObjects(objects,true)[0];
};
const addOns=[hood,chain,other],points=[];
for(let i=0;i<15;i++)for(let j=0;j<79;j++)points.push([(i-7)*.40,-16+j*.667]);
let laneClear=0,floorCount=0,shoulderClear=0,minFloor=100,maxFloor=-100;
const dressing=sc.children.filter(o=>!o.isLight&&!o.isCamera&&o!==sky&&o!==terrain&&o!==pit);
for(const [x,z] of points){
 if(!seen([pit,...dressing],x,z,2.45,.085))laneClear++;
 const q=seen([pit,terrain,dressedCourt],x,z,.081,-.10);if(q){minFloor=Math.min(minFloor,q.point.y);maxFloor=Math.max(maxFloor,q.point.y);if(q.point.y>=-.001&&q.point.y<=.080)floorCount++;}
}
for(let i=0;i<17;i++)for(const x of [-6.1,-5.4,-4.7,11.1,11.7,12.3])
 if(!seen(addOns,x,17.7+i*.73,2.35,.088))shoulderClear++;
const b=new T.Box3().setFromObject(pit,true);
window.cutProof=()=>({view,worldCenter:proof.center,lanterns:lanterns.map(o=>o.position.toArray()),pitSize:b.getSize(V()).toArray().map(x=>+x.toFixed(4)),laneClear,floorCount,laneSamples:points.length,minFloor:+minFloor.toFixed(4),maxFloor:+maxFloor.toFixed(4),shoulderClear,shoulderTotal:102,draws:r.info.render.calls,triangles:r.info.render.triangles});
document.documentElement.dataset.ready='true';
