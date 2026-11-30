import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {Sky} from 'three/addons/objects/Sky.js';
import {batch,box,mat,mesh,rod,seed} from '../bracken-deck/kit.mjs';
import {weather} from '../ferncut-mouth/strata.mjs';
import {boundary,hawthorn} from './kit.mjs';
const V=(...p)=>new T.Vector3(...p);
const spec=await (await fetch('../../project/layouts/w7a-pole-one-perch-proof.json')).json();
const origin=V(spec.startPadThreeXZ[0],0,spec.startPadThreeXZ[1]),L=p=>V(...p).sub(origin);
const view=new URLSearchParams(location.search).get('view')??'path';
const sc=new T.Scene(),cam=new T.PerspectiveCamera(54,1,.05,255),r=new T.WebGLRenderer({antialias:true});
r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.09;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap;
r.setPixelRatio(Math.min(1.5,devicePixelRatio));document.body.append(r.domElement);
sc.fog=new T.FogExp2('#a7ae9b',.0143);
const sky=new Sky();sky.scale.setScalar(215);const U=sky.material.uniforms;U.sunPosition.value.set(-4,2.3,6);U.turbidity.value=3.8;U.rayleigh.value=2.2;U.mieCoefficient.value=.009;sc.add(sky);
sc.add(new T.HemisphereLight('#d7e9ef','#85815a',1.62));
const sun=new T.DirectionalLight('#ffe3ac',2.65);sun.position.set(-22,16,20);sun.target.position.set(-3,0,-10);sc.add(sun,sun.target);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-29,right:29,top:23,bottom:-23,far:99});sun.shadow.normalBias=.037;
function add(o,...p){const yaw=p.pop();o.position.set(...p);o.rotation.y=yaw;sc.add(o);o.traverse(m=>{if(m.isMesh)m.castShadow=m.receiveShadow=true});return o}
const loader=new GLTFLoader(),load=async u=>(await loader.loadAsync(u)).scene;
const [pole,bench]=await Promise.all([load('w08-hook-one-pinned.glb'),load('../../public/assets/wildshard-art/w7a-pole-one-perch.glb')]);
const hook=L(spec.hook),perch=L([spec.deck.x,0,spec.deck.z]);
add(pole,hook.x,0,hook.z,0);add(bench,...perch.toArray(),0);
const trees=[], walls=[];const treeModel=hawthorn();
for(const [x,z,s,a] of [[-6.65,1.8,1.17,.34],[5.25,-2.4,1.05,-.51],[1.92,-14.0,.91,-.4],[-14.8,-15.1,.96,.77],[-16.3,-23,.82,.15],[8.7,-28.9,1.17,-.41]]){
 const o=add(treeModel.clone(true),x,.032,z,a);o.scale.setScalar(s);trees.push(o);
}
for(const [x,z,a] of [[4.02,.9,1.10],[2.40,-2.94,1.46],[1.54,-6.79,1.27],[-10.15,-8.28,-1.09],[-11.80,-11.85,-1.19],[-13.29,-15.62,-1.22]]){
 walls.push(add(boundary(),x,.033,z,a));
}
const groundMat=mat('#73835a',.98),soil=mat('#958769',.98),stone=['#9c9276','#827e6b','#adaa91','#827d65','#777563'].map(c=>mat(c,.95));
const field=box(new T.Group(),groundMat,-4,-.13,-13,103,.26,117);field.receiveShadow=true;sc.add(field);
const way=new T.Group(),flora=new T.Group(),distance=new T.Group();
function pathX(z){return z*8/22+.42*Math.sin(z*.286)}
const strip=[],inds=[],uv=[];
for(let i=0;i<=133;i++){
 const z=6-i*.312,x=pathX(z),y=.025+Math.sin(z*.661)*.006;
 for(let j=0;j<5;j++){
  const u=(j-2)/2,w=1.65+Math.sin(i*.239+j*.44)*.103+seed(i*17+j)*.085;
  strip.push(x+u*w,y-((j-2)/2)**2*.016,z);uv.push((x+u*w)*.4,z*.4);
  if(i<133&&j<4){const k=i*5+j;inds.push(k,k+1,k+5,k+1,k+6,k+5);}
 }
}
const trail=new T.BufferGeometry();trail.setAttribute('position',new T.Float32BufferAttribute(strip,3));trail.setAttribute('uv',new T.Float32BufferAttribute(uv,2));trail.setIndex(inds);trail.computeVertexNormals();mesh(way,trail,soil);
for(let i=0;i<105;i++){
 const z=3-i*.266,x=pathX(z)+(seed(i+721)-.5)*3.21;
 const o=mesh(way,new T.IcosahedronGeometry(.075+seed(i+499)*.159,0),stone[i%5],x,.032,z);o.scale.set(1.12,.13+seed(i+28)*.12,.68);o.rotation.y=i;
}
const grass=['#556d42','#879758','#627d45','#9e9a5c','#587054','#849068'].map(c=>mat(c,.94));
const bloom=['#b391ad','#d9c584','#d1c8af'].map(c=>mat(c,.9));
for(let i=0;i<380;i++){
 const z=8-seed(i*37+19)*48,side=i%2?1:-1,x=pathX(z)+side*(2.10+seed(i*73+31)*14.3),h=.14+seed(i*39)*.52;
 if(Math.hypot(x-hook.x,z-hook.z)<2.45||Math.hypot(x-perch.x,z-perch.z)<2.55)continue;
 for(let k=0;k<(i%4?3:5);k++){
  const a=i*2.4+k*1.34,w=h*.39,radius=.024+seed(i+k)*.022;
  rod(flora,grass[(i+k)%6],[x,.005,z],[x+Math.cos(a)*w,h*(1-k*.12),z+Math.sin(a)*w],radius,.0018,4);
 }
 if(i%6===0){
  let q=x-.15+seed(i+27)*.31;
  rod(flora,grass[i%6],[x,.015,z],[q,h*.9,z+.10],.012,.008,5);
  for (let j=0;j<4;j++){
   const o=mesh(flora,new T.IcosahedronGeometry(.035+seed(i+j)*.021,0),bloom[i%3],q+Math.sin(j*2.4)*.057,h*.92+j*.026,z+.10+Math.cos(j*2.4)*.057);o.scale.set(1,.75,1);
  }
 }
 if(i%8===0){
  const o=mesh(flora,new T.IcosahedronGeometry(.19+seed(i+724)*.31,1),stone[i%5],x,.1,z);o.scale.set(1.38,.49,.79);o.rotation.y=i;
 }
}
for(let i=0;i<23;i++){
 const o=mesh(distance,new T.IcosahedronGeometry(1,3),grass[i%6],-54+i*5,-1.8,-47-seed(i+53)*15);
 o.scale.set(8+seed(i*3)*8,6+seed(i*14)*10,6+seed(i*91)*7);o.rotation.y=i*1.3;
}
for(let i=0;i<36;i++){
 const x=-32+i*1.85,z=-43+Math.sin(i*.38)*5,h=2+seed(i*33)*3.8;
 rod(distance,stone[3],[x,0,z],[x,h,z],.12,.046,7);
 for(let k=0;k<3;k++)rod(distance,grass[(i+k)%6],[x,h*(.28+.19*k),z],[x,h*(.75+.134*k),z],h*(.24-.050*k),.009,8);
}
const path=batch(way),plants=batch(flora);sc.add(path,plants,batch(distance));weather([path],field);
sc.updateMatrixWorld(true);
const look=()=>{const p=innerWidth/innerHeight<.72;
 const poses={
  path:[p?[-.15,2.12,8.55]:[-.25,2.67,8.25],p?[-4.6,3.00,-13.4]:[-5.15,3.75,-15.5]],
  perch:[p?[-7.4,3.10,-12.5]:[-3.30,3.65,-10.6],[-8.34,6.65,-23.8]],
  thorn:[p?[-3.27,1.75,5.57]:[-1.11,2.21,5.53],[-4.78,2.03,1.98]]
 };
 const [a,b]=poses[view]??poses.path;cam.fov=p?64:52;cam.position.set(...a);cam.lookAt(...b);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();r.setSize(innerWidth,innerHeight);r.render(sc,cam)
};
window.addEventListener('resize',look);look();
const ray=new T.Raycaster(),hit=(a,b,obs)=>{
 const d=b.clone().sub(a);ray.set(a,d.clone().normalize());ray.near=0;ray.far=d.length()-.002;return ray.intersectObjects(obs,true)[0];
};
const decor=[...trees,...walls,plants],deck=[];
for(let ix=-4;ix<=4;ix++)for(let iz=-3;iz<=3;iz++){
 const q=perch.clone().add(V(ix*.32,0,iz*.26));
 const y=hit(q.clone().add(V(0,4.63,0)),q.clone().add(V(0,4.09,0)),[bench])?.point.y;
 if(Math.abs(y-spec.deck.y)<.002)deck.push(y);
}
let floor=0,clear=0,sights=0;const blocked=[];
for(let i=0;i<52;i++)for(let j=-4;j<=4;j++){
 const z=4-i*.42,x=pathX(z)+j*.32;
 const y=hit(V(x,.17,z),V(x,-.12,z),[field,path])?.point.y;
 if(y>=-.001&&y<=.101)floor++;
 const obs=hit(V(x,2.10,z),V(x,.108,z),decor);if(!obs)clear++;else blocked.push([x,z,obs.point.y]);
}
for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){
 if(!hit(V(i*.50,1.7,j*.50),hook,decor))sights++;
}
window.hawthornProof=()=>({view,anchor:spec.hook,start:spec.startPadThreeXZ,deck:spec.deck,deckPass:deck.length,deckSamples:63,floor,clear,blocked,paths:468,sights,sightSamples:25,draws:r.info.render.calls,triangles:r.info.render.triangles});
document.documentElement.dataset.ready='true';
