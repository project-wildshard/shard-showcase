import * as T from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { porch,stand,seed } from './tack.mjs';

const mode=new URLSearchParams(location.search).get('view');
const view=['detail','fit'].includes(mode)?mode:'porch';
const renderer=new T.WebGLRenderer({antialias:true});
renderer.setPixelRatio(Math.min(1.5,devicePixelRatio));renderer.toneMapping=T.ACESFilmicToneMapping;
renderer.toneMappingExposure=1.04;renderer.shadowMap.enabled=true;
renderer.shadowMap.type=T.PCFShadowMap;document.body.append(renderer.domElement);
const scene=new T.Scene();
scene.background=new T.Color('#9cbdd3');scene.fog=new T.FogExp2('#a6bbbf',.023);
const pmrem=new T.PMREMGenerator(renderer),room=new RoomEnvironment();
scene.environment=pmrem.fromScene(room,.08).texture;scene.environmentIntensity=.35;
room.dispose();pmrem.dispose();
const sky=new T.Mesh(new T.SphereGeometry(100,40,18),new T.ShaderMaterial({
 side:T.BackSide,depthWrite:false,vertexShader:`varying vec3 local;
 void main(){local=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`varying vec3 local;
 float h(vec2 p){return fract(sin(dot(p,vec2(13.25,68.59)))*43758.54);}
 float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
 void main(){vec3 d=normalize(local);float e=max(0.,d.y);
 vec3 c=mix(vec3(.52,.73,.87),vec3(.11,.36,.64),pow(e,.53));
 vec2 p=d.xz/(e+.25)*3.;float q=.6*n(p)+.27*n(2.3*p)+.13*n(5.*p);
 c=mix(c,vec3(.94,.93,.89),smoothstep(.54,.76,q)*smoothstep(.015,.22,e)*.81);
 gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`
}));sky.renderOrder=-99;scene.add(sky);
scene.add(new T.HemisphereLight('#e4efff','#9b7952',1.1));
const sun=new T.DirectionalLight('#ffdda9',2.51);
sun.position.set(-9,14,8);sun.target.position.set(-1,0,0);
sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
Object.assign(sun.shadow.camera,{left:-14,right:14,top:14,bottom:-14,near:.2,far:42});
sun.shadow.normalBias=.019;sun.shadow.bias=-.0002;scene.add(sun,sun.target);
const camera=new T.PerspectiveCamera(40,1,.05,125);
function orient(){
 const w=innerWidth,h=innerHeight,mobile=w/h<.9;camera.aspect=w/h;
 if(view==='porch'){
  camera.fov=mobile?63:45;
  camera.position.set(mobile?2.45:3.9,mobile?3.34:2.83,mobile?9.60:7.10);
  camera.lookAt(mobile?.05:.08,1.35,-.03);
 }else if(view==='fit'){
  camera.fov=mobile?60:48;
  camera.position.set(mobile?5.2:7.7,5.3,mobile?15.8:14.3);
  camera.lookAt(.25,.89,3.35);
 }else{
  camera.fov=mobile?54:43;
  camera.position.set(mobile?.20:.55,mobile?1.77:1.89,mobile?2.52:2.29);
  camera.lookAt(-.83,mobile?.90:1.01,-.54);
 }
 camera.updateProjectionMatrix();renderer.setSize(w,h);
}
addEventListener('resize',()=>{orient();renderer.render(scene,camera)});orient();
const groundCanvas=document.createElement('canvas');groundCanvas.width=1024;groundCanvas.height=1024;
const gc=groundCanvas.getContext('2d');gc.fillStyle='#817448';gc.fillRect(0,0,1024,1024);
const gr=gc.createLinearGradient(62,0,908,0);
for(const [p,c] of [[0,'#6f794c'],[.28,'#797746'],[.40,'#a48a5e'],[.57,'#ac8c62'],[.71,'#978256'],[1,'#708253']])gr.addColorStop(p,c);
gc.fillStyle=gr;gc.fillRect(0,0,1024,1024);
for(let i=0;i<67000;i++){
 const x=seed(i*11)*1024,y=seed(i*19+11)*1024,k=seed(i*13);
 gc.globalAlpha=.06+k*.23;gc.fillStyle=['#d0b383','#3c3a28','#abb17a','#594d39'][i%4];
 gc.fillRect(x,y,.5+2.7*k,.45+1.9*k);
}
for(let i=0;i<620;i++){
 const x=seed(i*7+34)*1024,y=seed(i*3+6)*1024,k=seed(i+11);
 gc.fillStyle=i%2?'#7b6e44':'#b2986b';gc.globalAlpha=.11;
 gc.beginPath();gc.ellipse(x,y,3+10*k,1+5*k,k*6.28,0,6.28);gc.fill();
}
const tex=new T.CanvasTexture(groundCanvas);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8;
const ground=new T.Mesh(new T.PlaneGeometry(72,76),new T.MeshStandardMaterial({map:tex,roughness:1}));
ground.rotation.x=-Math.PI/2;ground.position.set(2,-.007,2);ground.receiveShadow=true;scene.add(ground);
const grassP=[],grassC=[];
for(let i=0;i<1600;i++){
 const x=(seed(i*3+34)-.53)*49,z=(seed(i*7+10)-.52)*50;
 if((Math.abs(x)<2.95&&Math.abs(z)<2.03)||(x>10&&x<22)||(z>1.7&&z<10&&x>-.8&&x<3.8))continue;
 if(Math.abs(x)<7&&seed(i*9)>.54)continue;
 const c=new T.Color(['#747748','#59603a','#98965e','#b8a875'][i%4]);
 for(let j=0;j<4;j++){
  const a=seed(i+j*31)*6.28,k=.024+seed(i+j*57)*.20,b=.008+k*.049;
  const ux=Math.cos(a),uz=Math.sin(a),u=x+(j-1.5)*.08,v=z+.12*uz;
  grassP.push(u-b*ux,0,v-b*uz,u+b*ux,0,v+b*uz,u+.41*k*uz,k,v+.41*k*ux);
  for(const d of [.67,.68,1.18])grassC.push(c.r*d,c.g*d,c.b*d);
 }
}
const grass=new T.BufferGeometry();grass.setAttribute('position',new T.Float32BufferAttribute(grassP,3));
grass.setAttribute('color',new T.Float32BufferAttribute(grassC,3));grass.computeVertexNormals();
scene.add(new T.Mesh(grass,new T.MeshStandardMaterial({vertexColors:true,roughness:1,side:T.DoubleSide})));
const gravel=new T.InstancedMesh(new T.IcosahedronGeometry(.037,0),new T.MeshStandardMaterial({color:'#978061',roughness:1}),280);
const pebble=new T.Object3D();
for(let i=0;i<gravel.count;i++){
 const s=.3+seed(i*4+5)*.8, side=i%2?1:-1;
 pebble.position.set(side*(2.72+seed(i+8)*1.95),.014,(seed(i*17)-.5)*9.7);
 pebble.rotation.y=seed(i*19)*6.28;pebble.scale.set(s*1.3,s*.67,s);pebble.updateMatrix();
 gravel.setMatrixAt(i,pebble.matrix);
}
gravel.receiveShadow=true;scene.add(gravel);
for(let i=0;i<11;i++){
 const ridge=new T.Mesh(new T.SphereGeometry(1,24,10),new T.MeshStandardMaterial({color:i%2?'#748d71':'#84916b',roughness:1}));
 ridge.scale.set(10+8*seed(i+7),2.5+3.3*seed(i+26),7);
 ridge.position.set(-47+8.6*i,-1.9,-34-5*seed(i+4));scene.add(ridge);
}
const loader=new GLTFLoader(),exporter=new GLTFExporter(),exported={};
const dir='../../public/assets/wildshard-art/';
const donors=new Map();
async function place(n,x,y,z,yaw=0,k=1){
 if(!donors.has(n))donors.set(n,loader.loadAsync(dir+n+'.glb').then(v=>v.scene));
 const root=(await donors.get(n)).clone(true);
 root.scale.setScalar(k);root.position.set(x,y,z);root.rotation.y=yaw;
 root.traverse(m=>{if(m.isMesh){m.receiveShadow=true;m.castShadow=true}});scene.add(root);root.updateMatrixWorld(true);return root;
}
function join(g){
 g.updateMatrixWorld(true);
 const group=new T.Group(),layers=new Map();
 group.name=g.name;
 for(const o of g.children){
  const key=o.material.name.split('-')[0],geo=o.geometry.clone().applyMatrix4(o.matrixWorld);
  const color=new Float32Array(geo.attributes.position.count*3);
  for(let i=0;i<color.length;i+=3)o.material.color.toArray(color,i);
  geo.setAttribute('color',new T.BufferAttribute(color,3));
  if(!layers.has(key)){
   const material=o.material.clone();material.name=key;material.color.setRGB(1,1,1);material.vertexColors=true;
   layers.set(key,{material,geos:[]});
  }
  layers.get(key).geos.push(geo);
 }
 for(const [key,{material,geos}] of layers){
  const mesh=new T.Mesh(mergeGeometries(geos),material);mesh.name=key;
  group.add(mesh);geos.forEach(g=>g.dispose());
 }
 return group;
}
const bb=o=>new T.Box3().setFromObject(o,true);
function distance(a,b){return Math.hypot(Math.max(a.min.x-b.max.x,b.min.x-a.max.x,0),Math.max(a.min.z-b.max.z,b.min.z-a.max.z,0))}
const exporting=new URLSearchParams(location.search).get('bake')==='1';
async function exportAndPlace(filename,g,x,y,z){
 let bytes;
 if(exporting){
  bytes=await exporter.parseAsync(join(g),{binary:true,maxTextureSize:256});
  exported[filename]=bytes;
 }else{
  const res=await fetch('./'+filename);
  if(!res.ok)throw new Error('Missing standalone asset '+filename+' ('+res.status+')');
  bytes=await res.arrayBuffer();
 }
 const obj=(await loader.parseAsync(bytes,'')).scene;
 obj.position.set(x,y,z);let tris=0,meshes=0;
 obj.traverse(o=>{
  if(o.isMesh){o.castShadow=true;o.receiveShadow=true;meshes++;
   tris+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3}
 });
 scene.add(obj);obj.updateMatrixWorld(true);
 const bounds=bb(obj),width=bounds.getSize(new T.Vector3());
 return {obj,bounds,bytes:bytes.byteLength,triangles:tris,meshes,size:width.toArray().map(v=>+v.toFixed(4))};
}
try{
 const context=await Promise.all([
  place('w10a-paddock-trough-wip',4,0,8),
  place('w10a-paddock-feed-bin',-1,0,8),
  place('wsc-plan-008-horse-mounting-block-wip',20,0,4),
  ...Array.from({length:10},(_,i)=>place('wsc-module-011-riding-fence',i<5?10:22,0,-25.4-2.8*(i%5),Math.PI/2,.90)),
  ...Array.from({length:7},(_,i)=>place('wsc-module-011-riding-fence',-8.04,0,9-2.8*i,Math.PI/2,.90)),
  ...Array.from({length:9},(_,i)=>place('wsc-prop-012-deciduous-tree-far',-22+i*5.6,0,-18-8*seed(i+7),6.28*seed(i),.69+.34*seed(i*3))),
  place('town-gate-merchant-house',-8.1,0,-12.9,Math.PI/8,1.04),
  place('town-gate-merchant-house',4.9,0,-15.8,-Math.PI/7,.92)
 ]);
 const part=await exportAndPlace('tack-porch.glb',porch(),0,0,0);
 const tack=await exportAndPlace('saddled-tack-stand.glb',stand(),-.95,.139,-.52);
 const aisle=2.18-.125-tack.bounds.max.x;
 const rays=new T.Raycaster(), eaveSampleX=[-1.7,-1.1,-.5,.1,.7,1.3,1.7];
 const upward=new T.Vector3(0,1,0);
 const eaveHeights=eaveSampleX.map(x=>{
  rays.set(new T.Vector3(x,.2,1.72),upward);
  const hit=rays.intersectObject(part.obj,true)[0];
  if(!hit)throw new Error('No eave above '+x);
  return hit.point.y;
 });
 const clearance={
  porchToTrough:distance(part.bounds,bb(context[0])),porchToFeedBin:distance(part.bounds,bb(context[1])),
  porchToArchivedChuteSide:10-part.bounds.max.x,rightSideAisle:aisle,
  frontEaveY:Math.min(...eaveHeights),
 };
 const precision=obj=>Object.fromEntries(Object.entries(obj).map(([k,v])=>[k,+v.toFixed(3)]));
 const metrics=part=>({bytes:part.bytes,triangles:part.triangles,meshes:part.meshes,size:part.size});
 document.documentElement.dataset.ready='true';
 window.tackProof=()=>({view,dimensions: {porch:metrics(part),tack:metrics(tack)},clearance:precision(clearance),
   draws:renderer.info.render.calls,triangles:renderer.info.render.triangles,linkedProps:context.length});
 window.tackExport=name=>Array.from(new Uint8Array(exported[name]));
 renderer.render(scene,camera);
}catch(e){document.querySelector('#error').textContent=e.message;throw e}
