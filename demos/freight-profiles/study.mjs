import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {bottleCrate,stonePan} from './kit.mjs';
const files=['wsc-module-116-rounded-freight-cradle.glb','wsc-prop-175-open-salvage-pan.glb'];
export async function overlayFreight({T,scene,camera,renderer,sky,zone,mb,old,stock,swapped,prior}){
 const V=(x,y,z)=>new T.Vector3(x,y,z),args=new URLSearchParams(location.search),ray=new T.Raycaster(),down=V(0,-1,0);
 const hit=(o,d,max,objs)=>{ray.set(o,d);ray.far=max;return ray.intersectObjects(objs,true)[0]};
 const shapes=[bottleCrate(),stonePan()],fixtures=old.map(mb),original=stock.map(mb);
 let samples=0,contact=0,unchanged=0,drains=0,openSightlines=0;
 for(let i=0;i<2;i++){
  const [x,_,z,a]=swapped[i],o=shapes[i];
  const foot=hit(V(x,2.8,z),down,3,zone)?.point.y;
  if(!Number.isFinite(foot))throw Error('Original cargo pad missing');
  o.position.set(x,foot,z);o.rotation.y=a;scene.add(o);
  stock[i].visible=args.has('before');o.visible=!args.has('before');
 }
 scene.updateMatrixWorld(true);
 const bounds=shapes.map(mb);
 for(const [i,b] of bounds.entries()){
  if(fixtures.some(f=>f.intersectsBox(b)))throw Error('Placement overlaps host object '+JSON.stringify(fixtures.filter(x=>x.intersectsBox(b))));
  if(b.min.x<-15.4||b.max.x>15.4||Math.min(Math.abs(b.min.x),Math.abs(b.max.x))<10.7)throw Error('Cargo outside workside strip');
  if(b.min.z<31.7||b.max.z>36.8)throw Error('Cargo outside reserved bay');
  for(let j=0;j<=8;j++)for(let k=0;k<=12;k++){
   const a=V(T.MathUtils.lerp(b.min.x,b.max.x,j/8),1.5,T.MathUtils.lerp(b.min.z,b.max.z,k/12));
   const h=hit(a,down,2,zone);
   if(!h||Math.abs(h.point.y-b.min.y)>.015)throw Error('Cargo pad is uneven');
   contact++;
  }
  if(b.max.y>original[i].max.y-.25)throw Error('Revised profile does not open a lowered sightline');
 }
 for(const c of [-5,5])for(let i=0;i<=80;i++)for(let j=0;j<=12;j++){
  const o=V(c-2.42+j*4.84/12,3.0,6+i*40/80);
  const before=hit(o,down,3.5,[...zone,...stock]),after=hit(o,down,3.5,[...zone,...shapes]);
  if(!before||!after||before.point.distanceTo(after.point)>1e-8)throw Error('Host service lanes were changed');
  unchanged++;
 }
 for(const s of [-1,1])for(let i=0;i<=18;i++)for(const h of [.08,.30,1.65,2.08]){
  if(hit(V(s*(8.84+i*.026),h,11),V(0,0,1),35,shapes))throw Error('Host drain apron obstructed');
  drains++;
 }
 for(const [i,b] of original.entries()){
  const dir=Math.sign(shapes[i].position.x);
  for(let j=0;j<6;j++)for(let k=0;k<4;k++){
   const top=b.max.y-.05,base=shapes[i].position.y+(bounds[i].max.y-shapes[i].position.y)*1.01;
   const v=V(dir*8.2,T.MathUtils.lerp(base,top,k/3),T.MathUtils.lerp(b.min.z+.24,b.max.z-.24,j/5));
   const d=V(dir,0,0);
   if(hit(v,d,9,[stock[i]])&&!hit(v,d,9,[shapes[i]]))openSightlines++;
   samples++;
  }
 }
 if(openSightlines<30)throw Error('Did not materially improve silhouette gaps: '+openSightlines);
 window.study={scope:'Original art alternatives compared with two rectangular containers on the archived Copperline slice. Clean-room Pallet Docks footage is an external visual benchmark only; no import, scene reuse, or canonical game changes.',archiveRef:'91a7c64ecc0a1d11f0ab96692d47fc535de5bbca',originalLaneHits:prior.hits,unchangedLaneFloors:unchanged,padSamples:contact,clearDrainSweeps:drains,freightSightlines:samples,newlyOpenSightlines:openSightlines,anchors:swapped,bounds:bounds.map(b=>[b.min.toArray(),b.max.toArray()]),stockBounds:original.map(b=>[b.min.toArray(),b.max.toArray()])};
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
 const t=innerWidth<600;
 const cams={
  approach:t?[[-14.55,1.71,28.03],[-12.49,.79,34.23],54]:[[-14.81,1.68,28.02],[-12.14,.87,34.08],53],
  detail:t?[[15.10,2.06,31.06],[12.52,.69,34.04],56]:[[15.68,2.16,29.51],[12.44,.82,34.31],49],
  wide:t?[[14.17,3.27,27.19],[12.35,.91,34.28],59]:[[16.83,4.09,26.77],[12.52,.87,34.21],58]};
 const [p,q,f]=cams[args.get('view')]??cams.approach;
 camera.fov=f;camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();camera.position.set(...p);camera.lookAt(...q);
 sky.position.set(p[0],0,p[2]);renderer.setSize(innerWidth,innerHeight);renderer.render(scene,camera);
 document.documentElement.dataset.ready='true';
}
