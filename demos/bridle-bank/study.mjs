import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js';
import {bank,rack,bankAt,rackAt,rand} from './kit.mjs';
const V=(x,y,z)=>new T.Vector3(x,y,z), args=new URLSearchParams(location.search), scene=new T.Scene();
scene.background=new T.Color(0xb8c9bf);scene.fog=new T.FogExp2(0xc5c6a8,.014);
const gl=new T.WebGLRenderer({antialias:true});gl.setPixelRatio(1);gl.setSize(innerWidth,innerHeight);gl.toneMapping=T.ACESFilmicToneMapping;gl.toneMappingExposure=1.17;
gl.shadowMap.enabled=true;gl.shadowMap.type=T.PCFShadowMap;document.body.append(gl.domElement);
scene.add(new T.HemisphereLight(0xdce3cc,0x796e46,2.02));
const sun=new T.DirectionalLight(0xffdca0,2.84);sun.position.set(3,15,14);sun.target.position.set(-5,0,9);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
Object.assign(sun.shadow.camera,{left:-24,right:24,bottom:-23,top:27,near:1,far:70});sun.shadow.normalBias=.024;scene.add(sun,sun.target);
const loader=new GLTFLoader(), names=['wsc-module-010-riding-start-gantry','wsc-prop-042-riding-timer-display','wsc-prop-043-riding-ring','w10b-riding-lap-board','w10b-first-ring-ahead','wsc-prop-012-deciduous-tree-far','wsc-prop-046-conifer-tree-far'];
const models=await Promise.all(names.map(async n=>(await loader.loadAsync('../../project/'+n+'.glb')).scene));
function place(proto,x,y,z,ry=0,s=1){
 const o=proto.clone(true);o.position.set(x,y,z);o.rotation.y=ry;o.scale.setScalar(s);o.traverse(n=>{if(n.isMesh)n.castShadow=n.receiveShadow=true});scene.add(o);return o;
}
const gantry=place(models[0],0,.025,0,Math.PI/2);
const timer=place(models[1],-.71,5.25,0,Math.PI/2);
const ring1=place(models[2],-25,.69791,0,Math.PI/2,1.729894);
const ring2=place(models[2],-65,.69791,0,Math.PI/2,1.729894);
const board=place(models[3],0,0,11,Math.PI);
const arrow=place(models[4],4.4,0,6.9,Math.PI/2);
const random=rand(2596);
function surface(color,tones){
 const c=document.createElement('canvas');c.width=c.height=384;const ctx=c.getContext('2d');ctx.fillStyle=color;ctx.fillRect(0,0,384,384);
 for(let i=0;i<3900;i++){
  const x=random()*384,z=random()*384,s=.7+random()*5;
  ctx.globalAlpha=.07+random()*.26;ctx.fillStyle=tones[i%3];
  if(i<150){ctx.beginPath();ctx.ellipse(x,z,s*7,s*3,random()*6,0,Math.PI*2);ctx.fill();}
  else ctx.fillRect(x,z,s,s*(.42+random()*.49));
 }
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;return t;
}
const greenery=surface('#6d784a',['#8c9258','#555c3c','#929371']);
const dirt=surface('#a7906b',['#7b6e54','#c2a881','#a89e89']);
const baseGeometry=new T.PlaneGeometry(176,118,80,70);baseGeometry.rotateX(-Math.PI/2);const pos=baseGeometry.attributes.position;
for(let i=0;i<pos.count;i++){
 const x=pos.getX(i)-19,z=pos.getZ(i),gain=Math.min(1,Math.max(0,(Math.abs(z)-16)*.074));
 pos.setY(i,.62*gain*(1+.48*Math.cos(x*.16+z*.15)+.60*Math.sin(z*.12-x*.17)));
}
baseGeometry.computeVertexNormals();greenery.repeat.set(28,22);
const land=new T.Mesh(baseGeometry,new T.MeshStandardMaterial({map:greenery,roughness:1}));land.position.set(-19,-.009,0);land.receiveShadow=true;scene.add(land);
function road(x,z,w,d,y){
 const map=dirt.clone();map.repeat.set(w/6,d/6);const g=new T.PlaneGeometry(w,d),o=new T.Mesh(g,new T.MeshStandardMaterial({map,roughness:.93}));o.rotation.x=-Math.PI/2;o.position.set(x,y,z);o.receiveShadow=true;scene.add(o);return o;
}
const straight=road(-19,0,114,12,.003), pullout=road(-3.1,9.53,16,7.06,.004);
const wood=new T.MeshStandardMaterial({color:0xaba286,roughness:.91}), sd=new T.MeshStandardMaterial({color:0x9a8b6b,roughness:.94});
const box=new T.BoxGeometry(1,1,1);
function scratch(mat,x,y,z,w,h,d,rot=0){const a=new T.Mesh(box,mat);a.position.set(x,y,z);a.scale.set(w,h,d);a.rotation.y=rot;a.receiveShadow=true;a.castShadow=true;scene.add(a);return a}
for(const s of [-1,1])for(let i=0;i<32;i++){
 const x=-67+i*3.16,z=s*7.45;
 if(s===1&&x>-14.4&&x<9.75)continue;
 if(Math.abs(x)<3)continue;
 scratch(wood,x,.59,z,.155,1.18,.155);
 scratch(wood,x+1.52,.47,z,2.97,.090,.097);
 scratch(wood,x+1.52,.83,z,2.97,.090,.097);
}
for(let i=0;i<39;i++){const x=-14+(i*.66),z=12.35+random()*.27;if(x<-2.42)continue;scratch(sd,x,.022,z,.59,.036,.33,random()*.10);}
const scatter=[];
for(let i=0;i<49;i++){
 const x=-82+random()*132,z=(random()>.55?1:-1)*(17.5+random()*35.5),s=.67+random()*1.29;
 scatter.push([x,.29,z,s,random()*Math.PI*2]);
}
function grove(obj,list){
 obj.updateMatrixWorld(true);const helper=new T.Object3D(),a=new T.Matrix4();
 obj.traverse(o=>{if(!o.isMesh)return;const b=new T.InstancedMesh(o.geometry,o.material,list.length);b.castShadow=b.receiveShadow=true;
 list.forEach(([x,y,z,s,ry],i)=>{helper.position.set(x,y,z);helper.scale.setScalar(s);helper.rotation.y=ry;helper.updateMatrix();b.setMatrixAt(i,a.multiplyMatrices(helper.matrix,o.matrixWorld));});scene.add(b);});
}
grove(models[5],scatter.filter((_,i)=>i%3===0));grove(models[6],scatter.filter((_,i)=>i%3!==0));
const newBank=bank(),newRack=rack();newBank.position.copy(bankAt);newRack.position.copy(rackAt);scene.add(newBank,newRack);scene.updateMatrixWorld(true);
const bb=o=>new T.Box3().setFromObject(o,true),ray=new T.Raycaster(), added=[newBank,newRack], donor=[gantry,timer,ring1,ring2,board,arrow], surfaces=[land,straight,pullout];
function cast(o,d,range,objects){ray.set(o,d);ray.far=range;return ray.intersectObjects(objects,true)}
let laneFloor=0, laneSweeps=0, boardLines=0, archivedSight=0;
for(let i=0;i<190;i++)for(const z of [-5.95,-4.0,-2.0,0,2.0,4.0,5.95]){
 const p=V(-30+i*.263,3,z),d=V(0,-1,0),a=cast(p,d,3.25,surfaces)[0]?.point.y,b=cast(p,d,3.25,[...surfaces,...added])[0]?.point.y;
 if(!Number.isFinite(a)||!Number.isFinite(b)||Math.abs(a-b)>1e-8)throw Error('Changed near straight surface '+p.toArray());
 laneFloor++;
}
for(let i=0;i<=58;i++)for(const y of [.17,.54,.95,1.4,1.78,2.6,3.4]){
 const p=V(18,y,-5.94+i*11.88/58);
 if(cast(p,V(-1,0,0),56,added).length)throw Error('Penetrates riding strip');
 laneSweeps++;
}
const readPos=V(0,1.48,10.788);
for(const e of [V(-2,1.65,8.6),V(0,1.65,7.7),V(2,1.65,8.6)]){
 for(const x of [-.65,0,.65]){
  const d=readPos.clone().add(V(x,0,0)).sub(e);
  if(cast(e,d.clone().normalize(),d.length(),added).length)throw Error('Original board sightline blocked');
  boardLines++;
 }
}
for(const y of [2.35,2.60,2.85]){
 const eye=V(28,y,-1),d=V(-25,3.40,0).sub(eye);
 if(cast(eye,d.clone().normalize(),d.length()-.01,[gantry,timer,arrow,...added]).length)throw Error('Rider sightline blocked');
 archivedSight++;
}
const bound=bb(newBank).union(bb(newRack));if(bound.min.z<=10.7||bound.max.x>=-2.68)throw Error('Proposed art too close to board and track');
window.study={scope:'Static art placement with original five cue/route GLBs at recorded placements, surrounding ground, trees and fences are review staging; no live navigation, timers, collision, mounts or native placement.',
 source:'project/layouts/w10b-riding-start-cues.json at 9e7359d1d640306e2d81f81949b606fb6232fda4', origin:[-80,0,-148],timer:[-80.71,5.25,-148],board:[-80,0,-137],arrow:[-75.6,0,-141.1],firstRing:[-105,.69791,-148],secondStagedRing:[-145,.69791,-148],laneWidth:12,laneFloor,laneSweeps,boardLines,archivedSight,clearFromLane:bound.min.z-6,bank:bankAt.toArray(),rack:rackAt.toArray()};
window.exportModels=async()=>{
 const out=[];
 for(const [filename,m] of [['wsc-module-101-bridle-bank-flax-border.glb',newBank],['wsc-prop-160-bridle-bank-tack-rack.glb',newRack]]){
  const o=m.clone(true);o.position.setScalar(0);
  const x=await new GLTFExporter().parseAsync(o,{binary:true,onlyVisible:true}),re=(await loader.parseAsync(x,'')).scene,a=bb(o),b=bb(re);
  if(a.min.distanceTo(b.min)>1e-5||a.max.distanceTo(b.max)>1e-5)throw Error('GLB re-import bounds drift: '+filename);
  let triangles=0,meshes=0;re.traverse(n=>{if(n.isMesh){meshes++;triangles+=(n.geometry.index?.count??n.geometry.attributes.position.count)/3}});
  const u=new Uint8Array(x);let raw='';for(let i=0;i<u.length;i+=16384)raw+=String.fromCharCode(...u.subarray(i,i+16384));
  out.push({filename,b64:btoa(raw),bytes:u.length,triangles,meshes,min:b.min.toArray(),max:b.max.toArray()});
 }
 return out;
};
for(const o of added)o.visible=!args.has('before');
const tall=innerWidth<600;
const poses={
 approach:tall?[[3.91,2.95,8.78],[-2.8,1.30,11.72],65]:[[4.8,3.45,8.20],[-3.32,1.37,11.8],55],
 tack:tall?[[-4.48,1.65,7.2],[-7.0,.88,11.76],49]:[[-4.53,1.82,7.58],[-7.2,.94,11.89],44],
 oval:tall?[[5.6,11.55,24.66],[-3.38,1.59,5.55],58]:[[7.08,8.84,21.2],[-7.17,1.90,6.5],54]
};
const [eyePos,target,fov]=poses[args.get('view')]??poses.approach;
const cam=new T.PerspectiveCamera(fov,innerWidth/innerHeight,.09,176);cam.position.set(...eyePos);cam.lookAt(...target);gl.render(scene,cam);
document.documentElement.dataset.ready='true';
