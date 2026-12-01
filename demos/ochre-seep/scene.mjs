import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {Sky} from 'three/addons/objects/Sky.js';
import {batch,box,mat,mesh,rod,seed} from '../bracken-deck/kit.mjs';
import {stageCauseway} from '../vault-forecourt/causeway.mjs';
import {weather} from '../ferncut-mouth/strata.mjs';
const V=(...p)=>new T.Vector3(...p),view=new URLSearchParams(location.search).get('view')??'arrival';
const sc=new T.Scene(),c=new T.PerspectiveCamera(51,1,.044,215),r=new T.WebGLRenderer({antialias:true});
r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.0;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap;r.setPixelRatio(Math.min(1.5,devicePixelRatio));document.body.append(r.domElement);
const pm=new T.PMREMGenerator(r),env=new RoomEnvironment();sc.environment=pm.fromScene(env,.11).texture;sc.environmentIntensity=.41;env.dispose();pm.dispose();
const sky=new Sky();sky.scale.setScalar(188);sc.add(sky);
const u=sky.material.uniforms;u.sunPosition.value.set(5,1.65,-3.3);u.turbidity.value=5.5;u.rayleigh.value=2.35;u.mieCoefficient.value=.009;
sc.fog=new T.FogExp2('#beb5a0',.012);
sc.add(new T.HemisphereLight('#b5d7ed','#856a51',1.18));
const sun=new T.DirectionalLight('#ffd3a1',2.96);sun.position.set(15,23,27);sun.target.position.set(-2.0,0,35.4);sc.add(sun,sun.target);
sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.032;
Object.assign(sun.shadow.camera,{left:-25,right:25,bottom:-23,top:23,far:90});
const mortar=mat('#826b5b',.94),brick=['#965840','#92624f','#985a48','#a36548','#a77154'].map(x=>mat(x,.89));
const soil=box(sc,mat('#716756',.95),0,-.098,24,124,.177,133);soil.receiveShadow=true;
weather([],soil);
const texture=soil.material.map, loader=new GLTFLoader();
const place=(src,x,y,z,a=0,k=1,parent=sc)=>{
 const o=src.clone(true);o.position.set(x,y,z);o.rotation.y=a;o.scale.setScalar(k);
 o.traverse(m=>{if(m.isMesh)m.castShadow=m.receiveShadow=true});parent.add(o);return o
};
const [stage,rock,reed]=await Promise.all([
 stageCauseway({scene:sc,loader,place,brick,mortar,texture}),
 loader.loadAsync('./wsc-module-070-ochre-basalt-bank.glb').then(a=>a.scene),
 loader.loadAsync('./wsc-prop-120-ironlace-rush.glb').then(a=>a.scene)
]);
const bank=place(rock,-5.73,.001,37.63,1.59);
const reeds=[];
for(const [x,z,rot,k] of [[-4.49,35.78,-.2,.67],[-4.87,37.21,.23,.89],[-4.72,38.03,1.15,.71],[-4.96,39.01,.5,.82],[-5.19,36.22,.7,.59],[-4.89,34.96,.82,.63],[-5.53,39.89,.72,.49]]){
 reeds.push(place(reed,x,.006,z,rot,k));
}
const border=new T.Group(),background=new T.Group();
const clay=['#7b5b48','#8e674b','#91694e','#695743','#a97551'].map(x=>mat(x,.97));
const moss=['#7d7755','#6e6c48','#796245'].map(x=>mat(x,.94));
const vat=mat('#515a58',.83,.44),roof=mat('#424c48',.89,.42),warm=mat('#74574b',.89,.26);
for(let i=0;i<45;i++){
 const x=-5.06+seed(i*93)*1.35,z=34.79+seed(i*42+22)*5.53;
 const o=mesh(border,new T.IcosahedronGeometry(.043+seed(i*87)*.077,1),clay[i%5],x,.022,z);
 o.scale.set(1.03,.43,1.43);o.rotation.y=i*1.3;
}
for(let i=0;i<81;i++){
 const x=-6.64+seed(i*51)*1.24,z=34.8+seed(i*23+7)*5.36;
 for(let k=0;k<3;k++){
  const h=.10+seed(i*60+k)*.29;
  rod(border,moss[(i+k)%3],[x,.004,z],[x+.084*Math.cos(k*2+i),h,z+.07*Math.sin(k*2+i)],.009,.001,4);
 }
}
for(const [x,z,w,h] of [[-19,41.5,12,6.8],[13,47.3,7.0,4.39],[-26,35,8,6.3],[16,39,7.1,5.19]]){
 box(background,warm,x,h*.5,z,w,h,7.6);box(background,roof,x,h,z,w+.35,.235,7.9);
 const s=x<0?1:-1;
 for(let i=0;i<7;i++)box(background,vat,x+s*(w/2+.018),h*.65,z-2.85+i*.93,.074,1.19,.53);
}
for(const [x,z,h] of [[-23,47.3,12.8],[-27,43.6,16.6],[-13.9,50.0,10.3],[20,41.5,9.45]]){
 rod(background,warm,[x,0,z],[x,h,z],.62,.42,18);
 for(const y of [h-.13,h*.78,h*.51])rod(background,vat,[x,y-.081,z],[x,y,z],.53,.53,16);
}
for(let i=0;i<18;i++){
 const o=mesh(background,new T.IcosahedronGeometry(1,2),clay[(i+3)%5],-54+i*6.2,-3.3,62+seed(i*67)*21);
 o.scale.set(8.4+seed(i*8)*13,7+seed(i*21)*12,8+seed(i*44)*10);
}
const scatter=batch(border);sc.add(scatter,batch(background));weather([bank,scatter],soil);
// Frozen reflective water accents from a seeded shape, not a fluid simulation.
const stains=new T.Group(),silt=mat('#594637',.74,.12),surface=mat('#627577',.29,.57);
surface.onBeforeCompile=shader=>{
 shader.vertexShader=shader.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 wpos;').replace('#include <begin_vertex>','#include <begin_vertex>\nwpos=(modelMatrix*vec4(position,1.)).xz;');
 shader.fragmentShader=shader.fragmentShader.replace('#include <common>','#include <common>\nvarying vec2 wpos;').replace('#include <color_fragment>',`#include <color_fragment>
 float current=sin(wpos.y*94.+sin(wpos.x*21.+wpos.y*12.)*.52+sin(wpos.y*17.)*.34);
 float highlights=pow(.5+.5*current,13.)*smoothstep(.11,.83,.5+.5*sin(wpos.x*17.+wpos.y*3.));
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.45,.53,.49),.26*highlights); `);
};
function puddle(x,z,w,len,k){
 const pts=Array.from({length:48},(_,i)=>{
  const a=i*Math.PI*2/48,q=.93+.10*Math.sin(5*a+k)+.07*Math.sin(8*a+.52);
  return new T.Vector2(Math.cos(a)*w*q,Math.sin(a)*len*q)
 });
 for(const [m,s,h] of [[silt,1.14,.006],[surface,1,.0105]]){
  const g=new T.ShapeGeometry(new T.Shape(pts));g.rotateX(-Math.PI/2);
  const ob=mesh(stains,g,m,x,h,z);
  ob.scale.set(s,1,s);ob.receiveShadow=true;
 }
}
puddle(-4.30,37.07,.35,1.77,2.3);puddle(-4.75,39.39,.26,.62,6.1);puddle(-4.47,34.80,.17,.61,1.17);
sc.add(stains);sc.updateMatrixWorld(true);
const ray=new T.Raycaster(),down=V(0,-1,0),corr=[bank,...reeds,scatter,stains],geometry=[...stage.roots,...corr];
let checks=0,supported=0,span=0,clear=0,sceneClear=0,extraHits=0;
for(let i=0;i<=80;i++){
 const p=stage.path.getPointAt(i/80),t=stage.path.getTangentAt(i/80),side=V(-t.z,0,t.x).normalize();
 for(const a of [-.99,-.66,-.33,0,.33,.66,.99]){
  const o=p.clone().addScaledVector(side,a).setY(2.12);ray.set(o,down);ray.near=0;ray.far=3;checks++;
  const h=ray.intersectObjects([stage.routeBase,soil],true)[0]?.point.y;
  if(Math.abs(h)<.02)supported++;
  if(ray.intersectObjects(corr,true).length)extraHits++;
 }
 for(const y of [.27,.93,1.72]){
  const o=p.clone().addScaledVector(side,-1.05).setY(y);ray.set(o,side);ray.near=0;ray.far=2.10;span++;
  if(!ray.intersectObjects(corr,true).length)clear++;
  if(!ray.intersectObjects(geometry,true).length)sceneClear++;
 }
}
function draw(){
 const p=innerWidth/innerHeight<.72,poses={
  arrival:[p?[-.73,2.93,30.98]:[2.70,3.53,30.58],p?[-3.13,1.33,37.96]:[-2.67,1.24,37.16]],
  waterline:[p?[-3.78,2.20,33.92]:[-3.52,2.44,33.61],[-4.99,.82,37.63]],
  detail:[p?[-3.83,1.58,35.71]:[-3.52,1.69,35.53],[-4.84,.54,37.22]]
 };
 const [a,b]=poses[view]??poses.arrival;
 c.position.set(...a);c.lookAt(...b);c.fov=p?66:50;c.aspect=innerWidth/innerHeight;c.updateProjectionMatrix();r.setSize(innerWidth,innerHeight);r.render(sc,c);
}
addEventListener('resize',draw);draw();
window.seepProof=()=>({view,worldBay:stage.localToWorld(stage.bay),arch:stage.layout.arch_x_z,markerDistance:stage.markerDistance,
 path:stage.path.getLength(),checks,supported,span,clear,sceneClear,extraHits,reedCount:reeds.length,draws:r.info.render.calls,triangles:r.info.render.triangles});
document.documentElement.dataset.ready='true';
