import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {portal,drive} from './kit.mjs';
const files=['wsc-module-114-oreline-transfer-portal.glb','wsc-prop-173-oreline-retired-drive.glb'];
export async function overlayPortal({T,scene,camera,renderer,sky,zone,mb,old,prior}){
 const V=(x,y,z)=>new T.Vector3(x,y,z),args=new URLSearchParams(location.search),ray=new T.Raycaster(),down=V(0,-1,0);
 const shapes=[portal(),drive()],fixtures=old.map(mb);
 const hit=(o,d,max,objs)=>{ray.set(o,d);ray.far=max;return ray.intersectObjects(objs,true)[0]};
 shapes[0].position.set(0,-.051,4.48);
 const motorY=hit(V(11.24,2,3.8),down,2.5,zone)?.point.y;
 if(!Number.isFinite(motorY))throw Error('Missing motor footing');
 shapes[1].position.set(11.24,motorY+.003,3.8);shapes[1].rotation.y=.19;
 scene.add(...shapes);scene.updateMatrixWorld(true);
 const bounds=shapes.map(mb);
 if(bounds.some(b=>fixtures.some(f=>f.intersectsBox(b))))throw Error('Original fixture overlaps Oreline envelope');
 let footing=0,floors=0,headroom=0,drain=0,minClear=Infinity;
 for(const x of [-13.27,13.27])for(const z of [4.48-1.12,4.48+1.12])for(const a of [-.51,-.25,0,.25,.51])for(const b of [-.44,-.22,0,.22,.44]){
  const h=hit(V(x+a,1,z+b),down,1.5,zone);
  if(!h||Math.abs(h.point.y+.051)>.001)throw Error('Tower foundation does not meet grade');
  footing++;
 }
 for(const c of [-5,5])for(let i=0;i<=100;i++)for(let j=0;j<=14;j++){
  const o=V(c-2.42+j*4.84/14,3.3,2.42+i*43.58/100);
  const pre=hit(o,down,3.5,zone),post=hit(o,down,3.5,[...zone,...shapes]);
  if(!pre||!post||Math.abs(pre.point.y-post.point.y)>1e-9)throw Error('Existing driving strip changed');
  if(hit(o,V(0,0,1),43.7,shapes))throw Error('Approach blocked at service height');
  floors++;
 }
 for(const c of [-5,5])for(let i=0;i<=28;i++)for(let j=0;j<=12;j++){
  const o=V(c-2.42+4.84*i/28,.04,3.5+j*.159),ceil=hit(o,V(0,1,0),9,shapes);
  if(!ceil||ceil.point.y<5.2)throw Error('Under-portal '+JSON.stringify({o:o.toArray(),h:ceil?.point.y}));
  const floor=hit(V(o.x,1,o.z),down,1.2,zone);
  const h=ceil.point.y-floor.point.y;
  if(h<5.2)throw Error('Measured deck clearance below 5.2 m');
  minClear=Math.min(minClear,h);headroom++;
 }
 for(const s of [-1,1])for(let i=0;i<=15;i++)for(const y of [.06,.25,.80,1.2,1.9]){
  if(hit(V(s*(8.84+i*.027),y,3.36),V(0,0,1),43,shapes))throw Error('Drain and apron narrowed');
  drain++;
 }
 const m=bounds[1];let motorFooting=0;
 for(let i=0;i<=8;i++)for(let j=0;j<=8;j++){
  const h=hit(V(T.MathUtils.lerp(m.min.x,m.max.x,i/8),2,T.MathUtils.lerp(m.min.z,m.max.z,j/8)),down,3,zone);
  if(!h||Math.abs(h.point.y-motorY)>.001)throw Error('Motor straddles grade break');
  motorFooting++;
 }
 window.study={scope:'Static E02 yard art study at threshold of archived Copperline scene. No canonical map, vehicle, runtime collision, or working machinery changes.',source:'91a7c64ecc0a1d11f0ab96692d47fc535de5bbca',priorLaneHits:prior.hits,dividerBays:prior.dividerBays,originalFixtureEnvelopes:fixtures.length,unchangedLaneFloors:floors,minimumDeckHeadroom:minClear,overheadSamples:headroom,footingSamples:footing,motorPadSamples:motorFooting,drainClearanceSamples:drain,poses:shapes.map(o=>[...o.position.toArray(),o.rotation.y]),bounds:bounds.map(b=>[b.min.toArray(),b.max.toArray()])};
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
  approach:t?[[24.8,3.95,-8.6],[8.8,3.64,4.5],63]:[[13.7,3.2,-11.3],[1.38,3.44,5.1],59],
  detail:t?[[14.45,1.75,1.15],[11.24,.64,3.86],54]:[[13.19,1.64,1.28],[11.39,.71,3.71],50],
  wide:t?[[24,10.2,10.8],[4.9,3.8,4.7],65]:[[17.7,9.6,16.06],[.56,3.55,4.68],58]};
 const [p,q,f]=cams[args.get('view')]??cams.approach;
 camera.fov=f;camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();camera.position.set(...p);camera.lookAt(...q);
 sky.position.set(p[0],0,p[2]);renderer.setSize(innerWidth,innerHeight);renderer.render(scene,camera);
 document.documentElement.dataset.ready='true';
}
