import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js';
import {terraces,bench,terracesAt,seatsAt} from './kit.mjs';

const V=(x,y,z)=>new T.Vector3(x,y,z), boxes=o=>new T.Box3().setFromObject(o,true), down=V(0,-1,0);
export async function addTerrace({scene,camera,r,sky,track,spectator,bodies,bench:benchSpec,lever}){
 const old=[...scene.children],t=terraces(),b=bench(),seats=seatsAt.map(()=>b.clone(true));
 t.position.copy(terracesAt);seats.forEach((o,i)=>o.position.copy(seatsAt[i]));
 scene.add(t,...seats);scene.updateMatrixWorld(true);
 const ray=new T.Raycaster(),added=[t,...seats];
 function sample(o,d,range,objs){
  ray.set(o,d);ray.far=range;return ray.intersectObjects(objs,true);
 }
 let roll=0,path=0,clear=0,support=0;
 for(let i=0;i<151;i++){
  const x=-13.0+i*.245;
  for(const z of [-1.72,-.85,0,.85,1.72]){
   const p=V(x,9,z),base=sample(p,down,9.2,track)[0]?.point.y,after=sample(p,down,9.2,[...track,...added])[0]?.point.y;
   if(!Number.isFinite(base)||!Number.isFinite(after)||Math.abs(base-after)>1e-7)throw Error('Roll floor changed '+x+','+z);
   roll++;
  }
 }
 for(let i=0;i<130;i++){
  const x=-21.5+i*.253;
  for(const z of [5.70,6.50,7.30,8.0]){
   const p=V(x,2.2,z),base=sample(p,down,2.2,[spectator])[0]?.point.y,after=sample(p,down,2.2,[spectator,...added])[0]?.point.y;
   if(!Number.isFinite(base)||!Number.isFinite(after)||Math.abs(base-after)>1e-7)throw Error('Pathed floor changed '+x+','+z);
   path++;
   for(const h of [.19,.45,1.22,1.72]){
    if(sample(V(x,h,z),V(1,0,0),1.33,added).length)throw Error('New obstruction in promenade');
    clear++;
   }
  }
 }
 for(const o of seats)for(const x of [-.91,.91])for(const z of [-.14,.25]){
  const at=V(o.position.x+x,o.position.y+.114,o.position.z+z);
  const hit=sample(at,down,.19,[t])[0]?.point.y;
  if(!Number.isFinite(hit)||Math.abs(hit-o.position.y)>.013)throw Error('Bench foot no longer on its tread '+at.toArray());
  support++;
 }
 const band=boxes(t);
 if(band.min.z<8.67)throw Error('Terrace bounds overlap perimeter pavers');
 // Ensure the skirt starts beside rather than across the prior timber cradle.
 const approachMid=terracesAt.x;
 const observations=[];
 for(const z of [8.62,8.89,9.19,9.49,10.0]){
  const x=approachMid, base=sample(V(x,2.8,z),down,3.0,old).find(q=>q.object.type==='Mesh'&&q.point.y<2.4)?.point.y??null;
  const next=sample(V(x,2.8,z),down,3.0,[...old,...added]).find(q=>q.object.type==='Mesh'&&q.point.y<2.4)?.point.y??null;
  observations.push({x,z,base,next});
 }
 window.study={scope:'Static terrace and bench art in the original published Millstone Run review scene; no physics, walk, scoring, controls or release change.',
  original:'adee35c81625ef41f6910fb7f086fb71f363f18c',frame:{zoneOrigin:[-42,0,196],ramp:benchSpec.ramp,stand:lever.stand},
  rollingFloorSamples:roll,spectatorFloorSamples:path,spectatorClearanceChecks:clear,benchFootSupports:support,originalBodyAnchors:bodies.length,approachMidline:observations,terrace:terracesAt.toArray(),seats:seatsAt.map(v=>v.toArray())};
 const loader=new GLTFLoader();
 window.exportModels=async()=>{
  const out=[];
  for(const [filename,m] of [['wsc-module-099-hazel-steps-terrace.glb',t],['wsc-prop-158-hazel-oak-bench.glb',b]]){
   const o=m.clone(true);o.position.setScalar(0);
   const bytes=await new GLTFExporter().parseAsync(o,{binary:true,onlyVisible:true}),re=(await loader.parseAsync(bytes,'')).scene,a=boxes(o),bb=boxes(re);
   if(a.min.distanceTo(bb.min)>1e-5||a.max.distanceTo(bb.max)>1e-5)throw Error('GLB re-import bounds drift: '+filename);
   let triangles=0,meshes=0;re.traverse(n=>{if(n.isMesh){meshes++;triangles+=(n.geometry.index?.count??n.geometry.attributes.position.count)/3;}});
   const u=new Uint8Array(bytes);let raw='';for(let i=0;i<u.length;i+=16384)raw+=String.fromCharCode(...u.subarray(i,i+16384));
   out.push({filename,b64:btoa(raw),bytes:u.length,triangles,meshes,min:bb.min.toArray(),max:bb.max.toArray()});
  }
  return out;
 };
 const args=new URLSearchParams(location.search);for(const o of added)o.visible=!args.has('before');
 const tall=innerWidth<600;
 const views={
  approach:tall?[[-17,3.1,2.9],[-10.59,1.12,11.1],58]:[[-18.1,3.65,3.82],[-10.5,1.06,11.0],50],
  seat:tall?[[-15.8,2.22,8.17],[-12.54,.90,11.17],47]:[[-16.2,2.36,8.32],[-12.49,.99,11.17],43],
  slope:tall?[[-23.15,12.16,22.1],[-9.36,1.02,6.22],55]:[[-20.05,11.52,18.91],[-9.57,1.21,6.43],56]
 };
 const [eye,target,fov]=views[args.get('view')]??views.approach;
 r.setPixelRatio(1);r.setSize(innerWidth,innerHeight);camera.aspect=innerWidth/innerHeight;camera.fov=fov;camera.updateProjectionMatrix();
 camera.position.set(...eye);camera.lookAt(...target);sky.position.set(eye[0],0,eye[2]);r.render(scene,camera);
 document.documentElement.dataset.ready='true';
}
