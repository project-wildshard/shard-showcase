import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {Sky} from 'three/addons/objects/Sky.js';
import {batch,box,mat,mesh,rod,seed,extrude} from '../bracken-deck/kit.mjs';
import {weather} from '../ferncut-mouth/strata.mjs';
import {runnel,relay} from './kit.mjs';
const V=(...a)=>new T.Vector3(...a),spec=await (await fetch('../../project/layouts/w4a-native-grate-proof.json')).json();
const view=new URLSearchParams(location.search).get('view')??'arrival';
const sc=new T.Scene(),cam=new T.PerspectiveCamera(53,1,.045,240),r=new T.WebGLRenderer({antialias:true});
r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.1;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap;
r.setPixelRatio(Math.min(1.5,devicePixelRatio));document.body.append(r.domElement);
const env=new RoomEnvironment(),pm=new T.PMREMGenerator(r);sc.environment=pm.fromScene(env,.10).texture;sc.environmentIntensity=.38;env.dispose();pm.dispose();
sc.fog=new T.FogExp2('#b4b6a0',.012);
const sky=new Sky();sky.scale.setScalar(205);const U=sky.material.uniforms;U.sunPosition.value.set(-4,2.1,5);U.turbidity.value=3.6;U.rayleigh.value=2.0;U.mieCoefficient.value=.006;sc.add(sky);
sc.add(new T.HemisphereLight('#edf1e5','#827056',1.35));
const sun=new T.DirectionalLight('#ffdfaa',2.8);sun.position.set(-14,22,15);sc.add(sun);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-25,right:25,top:20,bottom:-20,far:75});sun.shadow.normalBias=.033;
const ld=new GLTFLoader(), donor=f=>ld.loadAsync('../../public/assets/wildshard-art/'+f).then(o=>o.scene);
function install(o){o.traverse(m=>{if(m.isMesh)m.castShadow=m.receiveShadow=true});sc.add(o);o.updateMatrixWorld(true);return o}
const B=o=>new T.Box3().setFromObject(o,true),plates=[],crates=[],treads=[];
const ds=await Promise.all([donor('w4a-plate-gate-grate.glb'),...spec.plates.map(()=>donor('wsc-plan-006-pressure-plate.glb')),donor('haul-crate.glb'),donor('haul-crate.glb')]);
const origin=V(-67,0,192),toLocal=(x,y,z)=>V(x,y,z).sub(origin);
const gate=ds[0];gate.position.copy(toLocal(-52,spec.gate.yBottom,spec.gate.z));install(gate);
const floor=.06;
for(const [i,p] of spec.plates.entries()){
 const plate=ds[i+1],t=plate.getObjectByName('Moving_Tread')??(()=>{let t;plate.traverse(o=>{if(o.name.includes('Moving_Tread'))t=o});return t})();
 if(!t)throw Error('Pinned plate tread is missing');
 plate.position.copy(toLocal(p.x,0,p.z));plate.updateMatrixWorld(true);
 const top=B(t).max.y;
 plate.position.y=p.y+.04-top;
 install(plate);
 if(i<2){
  const pos=t.getWorldPosition(V());pos.y-=.04;
  t.position.copy(t.parent.worldToLocal(pos));plate.updateMatrixWorld(true);
  const o=ds[i+4];o.updateMatrixWorld(true);const b=B(o),c=b.getCenter(V());
  o.position.copy(toLocal(p.x,B(t).max.y,p.z)).sub(V(c.x,b.min.y,c.z));install(o);crates.push(o);
 }
 plates.push(plate);treads.push(t);
}
const drainGroup=new T.Group(),fixtures=[];
for(let i=0;i<7;i++){const o=runnel();o.position.set(-12+i*4.02,floor,6.96);drainGroup.add(o)}
const drains=batch(drainGroup);sc.add(drains);fixtures.push(drains);
const a=relay();a.position.set(3.05,floor,5.66);a.rotation.y=-.46;sc.add(a);fixtures.push(a);
const g=new T.Group(),field=new T.Group(),stone=new T.Group(),plants=new T.Group();
const m=['#b3a182','#a99678','#a38c6c','#b0a18a','#a39482','#857964'].map(c=>mat(c,.93));
const joint=mat('#555344',.99),roof=['#5a7066','#455b53','#536258','#647367'].map(c=>mat(c,.84)),oak=mat('#63513a',.9),black=mat('#30362e',.95),paper=mat('#a4a27a',.72,.15);
const ground=box(g,m[4],0,floor-.1,0,91,.2,75);ground.receiveShadow=true;sc.add(ground);
for(let j=-5;j<=5;j++)for(let i=-13;i<=14;i++){
 const x=i*2.22+(j%2)*.92,z=j*1.58;
 box(field,joint,x+1.1,floor+.001,z,.020,.003,1.53);
 box(field,m[Math.floor(seed(i+j*59)*m.length)],x,floor+.001,z+.78,2.22,.003,.027);
 if(seed(i+j*341)<.22)box(field,m[(i+j+99)%5],x,floor+.001,z,.38+seed(i*20+j)*.83,.003,.41);
}
for(const z of [-11.4,10.8])for(let i=0;i<28;i++){
 const x=-27.9+i*2.09,h=z<0?1.51:.83;
 box(stone,m[5],x,.12,z,2.084,.25,.95);
 for(let j=0;j<(z<0?5:3);j++)box(stone,m[Math.floor(seed(i*33+j)*5)],x+(j%2)*.46,.37+j*.25,z,2.07,.239,.76);
 box(stone,m[(i+3)%5],x,h,z,2.08,.14,1.03);
}
function arc(group,x,z,span=.99,base=2.06){
 for(let i=0;i<13;i++){
  const f=Math.PI*(i+.5)/13;
  const lip=box(group,m[(i+2)%5],x+Math.cos(f)*span,base+Math.sin(f)*span,z,.23,.29,.24);lip.rotation.z=f-Math.PI/2;
 }
 for(const dx of [-span,span])for(let j=0;j<6;j++)box(group,m[j%4],x+dx,.25+j*.306,z,.24,.297,.24);
}
for(const [cx,dx,h] of [[-22,8,5.6],[-9,10,6.1],[5,12,5.5],[18,8,7.1],[28,9,6.0]]){
 const z=-20,fr=z+3.07;
 box(stone,m[2],cx,h/2,z,dx,h,6.0);
 box(stone,oak,cx,h,fr,dx+.3,.17,.26);
 for(const sx of [-1,1]){
  const o=box(stone,roof[(cx+50)%4],cx,h+.8,z+sx*1.61,dx+.65,.13,3.64);o.rotation.x=sx*.46;
  for(let i=0;i<12;i++){
   const t=cx+(i-5.5)*dx/12;rod(stone,roof[i%4],[t,h+.04,z+sx*3.35],[t,h+1.56,z+sx*.13],.031,.030,6);
  }
 }
 for(let i=0;i<3;i++){
  const x=cx+(i-1)*dx*.278;
  box(stone,black,x,1.36,fr,1.88,2.52,.16);
  arc(stone,x,fr+.09,.96,1.97);
  for(let j=0;j<6;j++)box(stone,j===3?paper:oak,x+(j-2.5)*.27,.89,fr+.10,.251,1.59,.043);
  box(stone,oak,x,.63,fr+.137,1.77,.08,.054);
  box(stone,oak,x,1.37,fr+.132,1.77,.08,.052);
 }
}
const bark=mat('#61513c',.98),leaf=['#586546','#748452','#89935f','#4d6248','#697750'].map(c=>mat(c,.94));
for(let t=0;t<11;t++){
 const x=-28+t*5.55,z=-13.45-seed(t)*2.29,h=3+seed(t+132)*3;
 rod(plants,bark,[x,.06,z],[x+.23,h,z],.22,.075,8);
 for(let j=0;j<13;j++){
  const ang=j*2.4,r=seed(j+t*13)*1.72,y=h-.75+seed(j*82+t)*1.73;
  const a=x+Math.sin(ang)*r,b=z+Math.cos(ang)*r;
  if(j%3===0)rod(plants,bark,[x,h*.63,z],[a,y,b],.08,.024,7);
  const o=mesh(plants,new T.IcosahedronGeometry(.81+seed(t*31+j)*.49,1),leaf[(t+j)%5],a,y,b);o.scale.set(1.12,.73,1.04);o.rotation.y=ang;
 }
}
for(let i=0;i<84;i++){
 const x=-19+seed(i*79+123)*40,z=(i%2?8.60:-9.5)+seed(i*23)*1.4;
 const h=.16+seed(i)*.37;rod(plants,leaf[i%5],[x,.06,z],[x-.16+seed(i*7)*.33,h,z+.12],.024,.003,5);
}
// Past the pinned grate: a continuation of the town court, not a backdrop void.
for(const [x,z,w,h] of [[27,-12,7.3,5.8],[29,-3.8,7.4,7.1],[30,5.3,8.6,6.2],[27,14.6,6.1,4.7]]){
 const front=x-w/2-.02;
 box(stone,m[2],x,h/2,z,w,h,7.8);
 box(stone,m[0],x,.26,z,w+.14,.43,8);
 box(stone,oak,x,h-.17,z,w+.36,.18,8.14);
 for(const a of [-1,1]){
  const o=box(stone,roof[(Math.round(z)+16)%4],x+a*w*.255,h+.67,z,w*.585,.17,8.22);
  o.rotation.z=-a*.39;
 }
 for(const dz of [-2.34,0,2.34]){
  box(stone,black,front,1.16,z+dz,.089,2.08,1.22);
  for(let j=0;j<5;j++){
   box(stone,oak,front-.05,.96,z+dz+(j-2)*.222,.045,1.78,.209);
   box(stone,m[j%5],front-.06,.27+j*.37,z+dz-.72,.20,.356,.21);
   box(stone,m[(j+2)%5],front-.045,.27+j*.37,z+dz+.72,.20,.356,.21);
  }
  box(stone,m[0],front-.095,2.13,z+dz,.25,.23,1.74);
  box(stone,black,front-.041,h-.96,z+dz,.085,.69,.51);
  box(stone,m[3],front-.11,h-1.34,z+dz,.24,.12,.75);
 }
}
for(const [x,z] of [[19.3,-7.1],[19.5,7.8],[25.3,10],[22.5,-13.4]]){
 box(stone,m[3],x,.24,z,1.61,.43,2.63);
 box(stone,m[0],x,.51,z,1.69,.11,2.69);
 box(stone,black,x,.573,z,1.28,.04,2.28);
 for(let i=0;i<18;i++){
  const u=x+(seed(i+x)-.5)*1.19,v=z+(seed(i+z)-.5)*2.02;
  const o=mesh(plants,new T.IcosahedronGeometry(.19+seed(i*12+z)*.18,1),leaf[i%5],u,.65+seed(i+u)*.15,v);
  o.scale.set(1.02,.72,.77);
 }
}
for(const group of [field,stone,plants])sc.add(batch(group));
weather([],ground);sc.updateMatrixWorld(true);
const draw=()=>{const phone=innerWidth/innerHeight<.72;
 const pose={
  arrival:[phone?[-21,3.8,8.85]:[-21,4.7,10.0],phone?[-4,1.2,.6]:[-4,1.1,-.4]],
  gate:[phone?[19,4.0,10.6]:[21,5.8,12.2],[11,1.36,-.1]],
  relay:[phone?[.8,2.09,9.45]:[-.5,2.42,9.43],[2.76,.99,5.52]]
 }[view];
 cam.fov=phone?64:51;cam.aspect=innerWidth/innerHeight;cam.position.set(...pose[0]);cam.lookAt(...pose[1]);cam.updateProjectionMatrix();r.setSize(innerWidth,innerHeight);r.render(sc,cam)
};
window.addEventListener('resize',draw);draw();
const ray=new T.Raycaster(),shoot=(a,b,obs)=>{
 const d=b.clone().sub(a);ray.set(a,d.clone().normalize());ray.near=0;ray.far=d.length();return ray.intersectObjects(obs,true)[0];
};
const round=x=>+x.toFixed(5),world=p=>p.clone().add(origin).toArray().map(round);
const gb=B(gate),gateBounds=[world(gb.min),world(gb.max)];
const treadTops=treads.map(t=>round(B(t).max.y)),crateBottoms=crates.map(o=>round(B(o).min.y));
const plateCenters=plates.map(o=>[round(o.position.x+origin.x),round(o.position.z+origin.z)]);
let support=0,clear=0,count=0;
for(let i=0;i<31;i++)for(let j=0;j<15;j++){
 const x=-19+i*.95,z=(j-7)*.69;count++;
 if(Math.abs(shoot(V(x,.4,z),V(x,-.30,z),[ground])?.point.y-floor)<.001)support++;
 if(!shoot(V(x,2.30,z),V(x,.065,z),fixtures))clear++;
}
let grateHits=0,grateSamples=0;for(let i=0;i<73;i++)for(let j=0;j<9;j++){
 const z=spec.gate.z+(i-36)*.26,y=.16+j*.41;grateSamples++;
 if(shoot(toLocal(spec.gate.x-1,y,z),toLocal(spec.gate.x+1,y,z),[gate]))grateHits++;
}
window.commonsProof=()=>({view,gateBounds,treadTops,crateBottoms,plateCenters,support,clear,count,grateHits,grateSamples,draws:r.info.render.calls,triangles:r.info.render.triangles});
document.documentElement.dataset.ready='true';
