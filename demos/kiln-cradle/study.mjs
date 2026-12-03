import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {cradle,trolley} from './kit.mjs';
const files=['wsc-module-104-kiln-cradle-ceramic-cargo.glb','wsc-prop-163-kiln-cradle-transfer-trolley.glb'];
export async function overlayCradle({T,scene,camera,renderer,sky,zone,mb,old,prior}){
 const V=(x,y,z)=>new T.Vector3(x,y,z),args=new URLSearchParams(location.search), ray=new T.Raycaster(), down=V(0,-1,0);
 const shapes=[cradle(),trolley()], fixtures=old.map(mb);
 const poses=[[12.86,0,27.33,-.105],[14.13,0,23.42,2.45]];
 const hit=(o,d,max,objs)=>{ray.set(o,d);ray.far=max;return ray.intersectObjects(objs,true)[0]};
 for(let i=0;i<poses.length;i++){
  const [x,_,z,a]=poses[i],o=shapes[i];
  const y=hit(V(x,2.4,z),down,3,zone)?.point.y;
  if(!Number.isFinite(y))throw Error('No ground at new prop');
  o.position.set(x,y-mb(o).min.y+.002,z);o.rotation.y=a;scene.add(o);
 }
 scene.updateMatrixWorld(true);
 const bounds=shapes.map(mb);
 for(const b of bounds){
  if(b.min.x<=10.34||b.max.x>=15.45||fixtures.some(f=>f.intersectsBox(b))) {
   const overlaps=fixtures.filter(f=>f.intersectsBox(b));throw Error('Fixture / workside placement blocked '+JSON.stringify({b,overlaps}));
  }
 }
 if(bounds[0].intersectsBox(bounds[1]))throw Error('Trolley overlaps cradle');
 let ground=0,lanes=0,drain=0;
 for(const b of bounds) for(let i=0;i<=6;i++)for(let j=0;j<=6;j++){
  const x=T.MathUtils.lerp(b.min.x,b.max.x,i/6),z=T.MathUtils.lerp(b.min.z,b.max.z,j/6);
  const h=hit(V(x,2.4,z),down,3,zone);
  if(!h||Math.abs(h.point.y-b.min.y)>.035)throw Error('Packed ground contacts are uneven');
  ground++;
 }
 for(const c of [-5,5])for(let i=0;i<=90;i++)for(let j=0;j<=12;j++){
  const o=V(c-2.42+j*.4033,3,6+i*40/90);
  const before=hit(o,down,3.3,zone),after=hit(o,down,3.3,[...zone,...shapes]);
  if(!before||!after||Math.abs(before.point.y-after.point.y)>1e-9)throw Error('Existing lane floor changed');
  lanes++;
 }
 for(let i=0;i<=45;i++)for(const h of [.045,.25,.65,.95,1.4,2.0]){
  if(hit(V(8.83+i*.017,h,14.10),V(0,0,1),32,shapes))throw Error('Edge drain corridor occluded');
  drain++;
 }
 window.study={scope:'Static East E02 art fit in archived Copperline Yard study. Donors and procedural divider/reels retain archive poses. Original lanes preserved. Not a canonical map update or a runtime loading or interaction test.',source:'91a7c64ecc0a1d11f0ab96692d47fc535de5bbca',priorLaneHits:prior.hits,dividerBays:prior.dividerBays,cargoGroundSamples:ground,unchangedLaneFloors:lanes,edgeDrainClearanceSweeps:drain,positiveLaneReserve:Math.min(...bounds.map(b=>b.min.x))-7.42,poses:shapes.map(o=>[...o.position.toArray(),o.rotation.y]),bounds:bounds.map(b=>[b.min.toArray(),b.max.toArray()])};
 window.exportModels=async()=>{
  const out=[];
  for(let i=0;i<shapes.length;i++){
   const o=shapes[i].clone(true);o.position.setScalar(0);o.rotation.set(0,0,0);o.visible=true;
   const data=await new GLTFExporter().parseAsync(o,{binary:true,onlyVisible:true}), imported=(await new GLTFLoader().parseAsync(data,'')).scene,a=mb(o),b=mb(imported);
   if(a.min.distanceTo(b.min)>1e-5||a.max.distanceTo(b.max)>1e-5)throw Error('Reimport edited bounds');
   let triangles=0,meshes=0;imported.traverse(p=>{if(p.isMesh){meshes++;triangles+=(p.geometry.index?.count??p.geometry.attributes.position.count)/3}});
   const u=new Uint8Array(data);let raw='';for(let j=0;j<u.length;j+=16384)raw+=String.fromCharCode(...u.subarray(j,j+16384));
   out.push({filename:files[i],bytes:u.length,triangles,meshes,min:b.min.toArray(),max:b.max.toArray(),b64:btoa(raw)});
  }return out;
 };
 if(args.has('before'))shapes.forEach(o=>o.visible=false);
 const t=innerWidth<600;
 const cams={
  approach:t?[[16.12,3.10,18.70],[12.71,.93,25.44],59]:[[16.47,2.92,19.12],[12.25,1.02,25.65],56],
  detail:t?[[16.25,1.68,21.16],[14.15,.63,23.42],51]:[[10.74,1.96,24.13],[12.92,.63,27.25],49],
  wide:t?[[13.52,6.18,18.75],[11.05,.87,26.62],60]:[[13.47,6.02,18.78],[10.75,1.12,28.22],58]};
 const [p,q,f]=cams[args.get('view')]??cams.approach;
 camera.fov=f;camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();camera.position.set(...p);camera.lookAt(...q);
 sky.position.set(p[0],0,p[2]);renderer.setSize(innerWidth,innerHeight);renderer.render(scene,camera);
 document.documentElement.dataset.ready='true';
}
