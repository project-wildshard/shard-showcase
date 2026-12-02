import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js';
import {kit,DIM,rng} from './kit.mjs';
const p=new URLSearchParams(location.search), on=!p.has('before');
const fixture=await fetch('../../project/layouts/e3-screen-grid-proof.json').then(r=>{if(!r.ok)throw Error('E3 fixture missing');return r.json()});
const loader=new GLTFLoader(), source=await loader.loadAsync('../../project/layouts/e3-suspended-pillar-screen.glb');
const scene=new T.Scene();scene.background=new T.Color(0x94a7a3);scene.fog=new T.FogExp2(0x94a7a3,.015);
const A=new T.Vector3(DIM.center[0],0,DIM.center[1]);
const rel=(x,z)=>[x-A.x,z-A.z];
const engine=new T.WebGLRenderer({antialias:true});
engine.setPixelRatio(1);engine.setSize(innerWidth,innerHeight);
engine.toneMapping=T.ACESFilmicToneMapping;engine.toneMappingExposure=1.28;
engine.shadowMap.enabled=true;engine.shadowMap.type=T.PCFShadowMap;
document.body.append(engine.domElement);
scene.add(new T.HemisphereLight(0xd9f1f3,0x876b54,1.65));
const sun=new T.DirectionalLight(0xffd0a3,3.35);
sun.position.set(-13,10,11);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
Object.assign(sun.shadow.camera,{left:-27,right:27,top:17,bottom:-17,near:.7,far:58});
sun.shadow.normalBias=.045;sun.shadow.bias=-.0002;scene.add(sun);
const geometry=new T.PlaneGeometry(130,130,130,130);geometry.rotateX(-Math.PI/2);
const positions=geometry.attributes.position,colors=[];
const rand=rng(476);
for(let i=0;i<positions.count;i++){
 const x=positions.getX(i)-42,z=positions.getZ(i)+48;
 const worn=.55+.45*Math.sin(x*.21)*Math.cos(z*.37);
 const shade=(.81+.22*rand())*(.78+.30*worn);
 const color=new T.Color(Math.abs(z-8.5-3.5*Math.sin(x*.09))<3.2?0x716756:0x867965).multiplyScalar(shade);
 colors.push(color.r,color.g,color.b);positions.setXYZ(i,x,0,z);
}
geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3));geometry.computeVertexNormals();
const scratch=document.createElement('canvas');scratch.width=scratch.height=256;const c=scratch.getContext('2d'),img=c.createImageData(256,256);
for(let i=0;i<img.data.length;i+=4){const v=Math.floor(152+rand()*103);img.data[i]=img.data[i+1]=img.data[i+2]=v;img.data[i+3]=255}
c.putImageData(img,0,0);const grain=new T.CanvasTexture(scratch);grain.wrapS=grain.wrapT=T.RepeatWrapping;grain.repeat.set(77,77);grain.colorSpace=T.SRGBColorSpace;grain.anisotropy=8;
const ground=new T.Mesh(geometry,new T.MeshStandardMaterial({vertexColors:true,roughness:1,map:grain}));ground.receiveShadow=true;scene.add(ground);
// Distant landscape is staging beyond the north zone line, and never exported.
const ridgeMat=new T.MeshStandardMaterial({vertexColors:true,roughness:1});
for(let layer=0;layer<3;layer++){
 const geo=new T.PlaneGeometry(176,43,71,15);geo.rotateX(-Math.PI/2);
 const a=geo.attributes.position,c=[];
 for(let i=0;i<a.count;i++){
  const x=a.getX(i)-29,z=a.getZ(i),amplitude=1.2+layer*.8;
  const taper=Math.sin((z+21.5)/43*Math.PI);
  const y=taper*(1.9+layer*3.4+amplitude*(1.3+Math.sin(x*.12+layer)+Math.cos(x*.24-layer)*.33)+rand()*.25);
  a.setXYZ(i,x,y-.16,z-26-layer*22);
  const cc=new T.Color([0x6d6e61,0x627774,0x71898c][layer]).multiplyScalar(.90+rand()*.19);c.push(cc.r,cc.g,cc.b)
 }
 geo.setAttribute('color',new T.Float32BufferAttribute(c,3));geo.computeVertexNormals();scene.add(new T.Mesh(geo,ridgeMat));
}
const clones=[];
for(const row of fixture.rows.filter(r=>r.installedInFixture)){
 const model=source.scene.clone(true),[x,z]=rel(row.x,row.z);
 model.name='Archived E3 screen '+row.ordinal;model.position.set(x,0,z);model.rotation.y=row.ry;
 model.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});
 scene.add(model);clones.push({row,model});
}
const {shelf,hoist}=kit();
hoist.position.set(...DIM.hoist);hoist.rotation.y=.20;
for(const model of [shelf,hoist])model.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});
scene.add(shelf,hoist);
scene.updateMatrixWorld(true);
const anchors=clones.map(({row,model})=>({number:row.ordinal,position:[model.position.x+A.x,model.position.y,model.position.z+A.z],yaw:model.rotation.y}));
for(const {row,model} of clones){if(model.position.distanceTo(new T.Vector3(row.x-A.x,0,row.z-A.z))>1e-10||row.ry!==model.rotation.y)throw Error('Donor changed')}
const additions=[shelf,hoist], ray=new T.Raycaster(), vector=(x,y,z)=>new T.Vector3(x,y,z);
const hits=(origin,axis,max)=>{ray.set(origin,axis);ray.far=max;return ray.intersectObjects(additions,true).length>0};
let heightChecks=0,crossingRays=0,packRays=0,postChecks=0;
function world(model,x,y,z){return model.localToWorld(vector(x,y,z))}
for(const {model} of clones){
 for(let s=-2.8;s<=2.81;s+=.4) for(const y of [.18,.92,1.72,2.10]){
  const a=world(model,s,y,-2.6),b=world(model,s,y,2.6);
  if(hits(a,b.clone().sub(a).normalize(),a.distanceTo(b)))throw Error('New geometry crosses original opening '+model.name);
  crossingRays++;
 }
 for(const x of [-4,4])for(const y of [.14,1.5,2.10])for(const z of [-.8,0,.8]){
   if(hits(world(model,x,y,z),vector(0,-1,0),y+.005))throw Error('New geometry under original posts '+model.name);
   postChecks++;
 }
}
for(const pack of fixture.dayPacks){
 const [x,z]=rel(pack.x,pack.z);
 for(let y=.07;y<3.9;y+=.23)for(let a=0;a<Math.PI*2;a+=Math.PI/24){
   if(hits(vector(x,y,z),vector(Math.cos(a),0,Math.sin(a)),8))throw Error('New geometry approaches pack centre');
   packRays++;
 }
}
for(let x=122;x<=128.01;x+=.5)for(let z=-224;z<=-188.01;z+=.5){
 if(hits(vector(x-A.x,4,z-A.z),vector(0,-1,0),4.005))throw Error('New geometry touches archived entry vicinity');
 heightChecks++;
}
for(const o of additions){
 const bounds=new T.Box3().setFromObject(o,true);if(bounds.min.x+A.x < fixture.zone.x0||bounds.max.x+A.x > fixture.zone.x1||bounds.min.z+A.z < fixture.zone.z0||bounds.max.z+A.z > fixture.zone.z1)throw Error('Outside Band 3');
 for(const pack of fixture.dayPacks){const px=pack.x-A.x,pz=pack.z-A.z;const dx=Math.max(bounds.min.x-px,px-bounds.max.x,0),dz=Math.max(bounds.min.z-pz,pz-bounds.max.z,0);if(Math.hypot(dx,dz)<8)throw Error('Conservative pack radius overlap')}
}
let winchBaseChecks=0;
for(let x=-1.16;x<1.18;x+=.18)for(let z=-.53;z<.55;z+=.14){
 const a=world(hoist,x,.24,z);ray.set(a,vector(0,-1,0));ray.far=.242;
 if(ray.intersectObject(shelf,true).length)throw Error('Winch base intersects shelf');
 if(!ray.intersectObject(ground).some(r=>Math.abs(r.point.y)<1e-6))throw Error('Winch missing review floor');
 winchBaseChecks++;
}
window.study={anchors,winchBaseChecks,archive:fixture.archive,originalRejected:fixture.rows.filter(r=>!r.installedInFixture).map(r=>r.ordinal),
  crossingRays,packRays,postChecks,heightChecks,scope:'Static catalogue slice, preserved flat archive floor, geometry-only checks; no engine collision/network or encounter changes.',
  bounds:Object.fromEntries(additions.map(o=>{const b=new T.Box3().setFromObject(o,true);return [o.name,[b.min.clone().add(A).toArray(),b.max.clone().add(A).toArray()]]}))};
window.exportModels=async()=>{
 const result=[];
 for(const [filename,obj] of [['wsc-module-094-garnet-cut.glb',shelf],['wsc-prop-153-hand-winch.glb',hoist]]){
  const root=obj.clone(true);root.position.setScalar(0);root.rotation.set(0,0,0);
  const bytes=await new GLTFExporter().parseAsync(root,{binary:true,onlyVisible:true});
  const parsed=await loader.parseAsync(bytes,'');
  let triangles=0,meshes=0;
  parsed.scene.traverse(o=>{if(o.isMesh){meshes++;triangles+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3}});
  const b=new T.Box3().setFromObject(parsed.scene,true),source=new T.Box3().setFromObject(root,true);
  if(b.min.distanceTo(source.min)>1e-5||b.max.distanceTo(source.max)>1e-5||!b.getSize(new T.Vector3()).toArray().every(v=>v>0&&Number.isFinite(v)))throw Error('GLB size changed');
  const u=new Uint8Array(bytes);let binary='';
  for(let i=0;i<u.length;i+=16384)binary+=String.fromCharCode(...u.subarray(i,i+16384));
  result.push({filename,b64:btoa(binary),bytes:u.length,triangles,meshes,min:b.min.toArray(),max:b.max.toArray()});
 }
 return result;
};
shelf.visible=hoist.visible=on;
const portrait=innerWidth<600, aspect=innerWidth/innerHeight;
const views={
 cut:portrait?[[16.9,4.7,10.8],[3.7,2.18,1.68],58]:[[10.7,5.1,14.0],[0,2.45,1.2],53],
 winch:portrait?[[10.6,2.05,6.95],[8.05,.9,3.65],50]:[[10.6,2.40,7.85],[7.80,1.04,3.43],46],
 fields:portrait?[[18,12.5,17.8],[0,1.8,2.5],56]:[[9,13,22],[-5.5,2.1,2.6],59]
};
const [eye,focus,fov]=views[p.get('view')]??views.cut;
const camera=new T.PerspectiveCamera(fov,aspect,.08,180);camera.position.set(...eye);camera.lookAt(...focus);
engine.render(scene,camera);
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();engine.setSize(innerWidth,innerHeight);engine.render(scene,camera)});
document.documentElement.dataset.ready='true';
