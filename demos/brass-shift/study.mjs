import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js';
import {canopy,dial,pivot,rand} from './kit.mjs';
const V=(x,y,z)=>new T.Vector3(x,y,z), p=new URLSearchParams(location.search);
const scene=new T.Scene();scene.background=new T.Color(0xafbdb1);scene.fog=new T.FogExp2(0xb8c2b0,.022);
const gl=new T.WebGLRenderer({antialias:true});gl.setPixelRatio(1);gl.setSize(innerWidth,innerHeight);
gl.toneMapping=T.ACESFilmicToneMapping;gl.toneMappingExposure=1.25;gl.shadowMap.enabled=true;gl.shadowMap.type=T.PCFShadowMap;
document.body.append(gl.domElement);
scene.add(new T.HemisphereLight(0xcde1dc,0x7b6d57,2.47));
const key=new T.DirectionalLight(0xffca98,3.8);key.position.set(-16,15,-10);key.castShadow=true;key.shadow.mapSize.set(2048,2048);
Object.assign(key.shadow.camera,{left:-29,right:30,bottom:-25,top:24,near:1,far:67});key.shadow.normalBias=.025;scene.add(key);
const fill=new T.DirectionalLight(0x9dc7ee,.65);fill.position.set(20,9,11);scene.add(fill);
const loader=new GLTFLoader();
const old=(await loader.loadAsync('../../project/g3-titan-lane-junction.glb')).scene;
old.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;}});scene.add(old);
const g=new T.PlaneGeometry(125,115,64,64);g.rotateX(-Math.PI/2);
const random=rand(378),color=[],m0=new T.Color(0x4d5653),m1=new T.Color(0x79726a);
const v=g.attributes.position;
for(let i=0;i<v.count;i++){
 const x=v.getX(i),z=v.getZ(i),a=.45+.28*Math.cos(x*.342)*Math.sin(z*.48)+.13*random();
 const c=m0.clone().lerp(m1,a);color.push(c.r,c.g,c.b);
}
g.setAttribute('color',new T.Float32BufferAttribute(color,3));
const surround=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:1}));surround.position.y=-.03;
surround.receiveShadow=true;scene.add(surround);
const hull=new T.BoxGeometry(1,1,1);const stone=new T.MeshStandardMaterial({color:0x585d53,roughness:1});
const metal=new T.MeshStandardMaterial({color:0x505c5d,roughness:.79,metalness:.24});
function staging(geo,m,x,y,z,sx,sy,sz){
 const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.scale.set(sx,sy,sz);scene.add(o);return o;
}
// Distant square shapes and chimneys establish scale; not part of the asset.
for(let i=0;i<19;i++){
 const x=31+random()*30,z=-43+random()*48,w=5+6*random(),h=2+random()*5;
 staging(hull,i%2?stone:metal,x,h*.5,z,w,h,3+5*random());
 if(i%3===0){
  const hei=6+10*random();
  staging(new T.CylinderGeometry(.72,1,1,16),metal,x,hei*.5,z,1,hei,1);
  staging(new T.CylinderGeometry(.84,.84,1,16),stone,x,hei-.13,z,1,.55,1);
 }
}
const roof=canopy(),clock=dial();roof.position.copy(pivot);
clock.position.set(pivot.x-2.83,5.19,0);
scene.add(roof,clock);scene.updateMatrixWorld(true);
const r=new T.Raycaster(),newSet=[roof,clock],ancestral=[old],TINY=.00001;
const cast=(o,dir,range,list)=>{r.set(o,dir);r.far=range;return r.intersectObjects(list,true);};
const floor=(x,z,list)=>cast(V(x-198,1.32,z-186),V(0,-1,0),1.42,list)[0]?.point.y;
const route=[...Array.from({length:405},(_,i)=>[164.5+i*.125,186]),...Array.from({length:132},(_,i)=>[215,186+(i+1)*.125])];
const support=route.map(([x,z])=>{
 const oldY=floor(x,z,ancestral),newY=floor(x,z,[old,...newSet]);
 if(oldY===undefined||newY===undefined||Math.abs(oldY-newY)>TINY)throw Error('Donor support mismatch '+x+','+z);
 return oldY;
});
let sweeps=0;
for(const y of [.22,.65,1.4,1.72,2.1,2.5,3.4,3.9]){
 for(let z=182.41;z<=189.59;z+=.12){
  const a=V(188.03-198,y,z-186);
  if(cast(a,V(1,0,0),20.87,newSet).length)throw Error('New cladding narrows side passage');
  sweeps++;
 }
 for(let x=211.35;x<=218.6;x+=.19){
  if(cast(V(x-198,y,0),V(0,0,1),16.5,newSet).length)throw Error('New asset crosses Titan lane');
  sweeps++;
 }
}
for(const [a,dir,span] of [[V(164.5-198,1.4,0),V(1,0,0),56.5],[V(17,1.4,0),V(0,0,1),16.5]]){
 if(cast(a,dir,span,[old,...newSet]).length)throw Error('Obstructed legacy center line');
}
const mount=[];
for(const x of [-2.35,0,2.35])for(const z of [-4,4]){
 const base=cast(V(pivot.x+x,4.40,z),V(0,-1,0),.62,ancestral)[0]?.point.y;
 if(base===undefined||Math.abs(base-pivot.y)>.025)throw Error('Foot support changed '+x+' '+z+' '+base);
 mount.push([pivot.x+x,base,z]);
}
const bb=new T.Box3().setFromObject(clock,true), underside=bb.min.y;
if(underside<4.10)throw Error('Clock clearance too low');
window.study={source:{origin:[198,0,186],donor:'g3-titan-lane-junction.glb',sha256:'d8d061f6f206b886971c245e97b0d5692a21daba339011fa7fc5791c8c75de62'},scope:'Static art addition preserving the exact reimported donor; no native movement, gate or encounter change.',floorSamples:support.length,sweeps,maximumOriginalStep:Math.max(...support.slice(1).map((y,i)=>Math.abs(y-support[i]))),mount,clockUnderside:underside,canopyPivot:pivot.toArray(),clockPivot:clock.position.toArray(),legacyWidth:7.2};
window.exportModels=async()=>{
 const out=[];
 for(const [filename,m] of [['wsc-module-096-brass-shift-canopy.glb',roof],['wsc-prop-155-shift-clock.glb',clock]]){
  const o=m.clone(true);o.position.setScalar(0);
  const x=await new GLTFExporter().parseAsync(o,{binary:true,onlyVisible:true});
  const re=(await loader.parseAsync(x,'')).scene,a=new T.Box3().setFromObject(o,true),b=new T.Box3().setFromObject(re,true);
  if(a.min.distanceTo(b.min)>TINY||a.max.distanceTo(b.max)>TINY)throw Error('GLB bounds changed '+filename);
  let triangles=0,meshes=0;re.traverse(n=>{if(n.isMesh){meshes++;triangles+=(n.geometry.index?.count??n.geometry.attributes.position.count)/3;}});
  const u=new Uint8Array(x);let raw='';for(let i=0;i<u.length;i+=16384)raw+=String.fromCharCode(...u.subarray(i,i+16384));
  out.push({filename,b64:btoa(raw),bytes:u.length,triangles,meshes,min:b.min.toArray(),max:b.max.toArray()});
 }
 return out;
};
roof.visible=clock.visible=!p.has('before');
const tall=innerWidth<600;
const poses={
 approach:tall?[[-18.25,2.55,-.88],[-5.33,4.36,0],56]:[[-18.2,2.62,-1.05],[-5.0,4.24,0],48],
 clock:tall?[[-13.2,5.6,.55],[-7.35,5.28,.01],51]:[[-10.9,5.38,.73],[-7.35,5.26,.04],40],
 junction:tall?[[11.5,15.4,20.4],[-4.50,2.4,.4],54]:[[3.8,14.7,17.4],[-3.30,2.7,.6],50]
};
const [eye,target,fov]=poses[p.get('view')]??poses.approach;
const cam=new T.PerspectiveCamera(fov,innerWidth/innerHeight,.1,140);cam.position.set(...eye);cam.lookAt(...target);gl.render(scene,cam);
document.documentElement.dataset.ready='true';
