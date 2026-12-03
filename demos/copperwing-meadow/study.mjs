import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {stage} from '../park-gate-verge/meadow-host.generated.mjs';
import {foliage,shelves,rng,straw} from './kit.mjs';
const {scene,camera,renderer,sky,pad,paving,overlookProof,lanes}=stage;
const args=new URLSearchParams(location.search),V=(x,y,z)=>new T.Vector3(x,y,z),B=o=>new T.Box3().setFromObject(o,true), down=V(0,-1,0),random=rng(960243);
const ray=new T.Raycaster();function hit(p,d,n,os){ray.set(p,d);ray.far=n;return ray.intersectObjects(os,true)[0];}
const hill=scene.getObjectByName('Copperwing existing west berm');
if(!hill||overlookProof.obstructions||overlookProof.samples!==overlookProof.hits||lanes.length!==3)throw Error('Original lookout expectations changed.');
const cloth=document.createElement('canvas');cloth.width=cloth.height=384;
const c=cloth.getContext('2d'),silt=rng(1168);c.fillStyle='#eee9d4';c.fillRect(0,0,384,384);
for(let i=0;i<14000;i++){const a=silt(),b=silt();c.fillStyle=i%2?'#4d584b42':'#fff7dc55';c.fillRect(a*384,b*384,1+silt()*2.3,1+silt()*1.6);}
const tex=new T.CanvasTexture(cloth);tex.colorSpace=T.SRGBColorSpace;tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(8,6);tex.anisotropy=8;
hill.material=hill.material.clone();hill.material.map=tex;
const rack=[[-37.45,57.8,1.16,.12],[-40.15,53.58,.94,-.44],[-35.90,50.57,.77,.68],[-39.35,48.8,.55,-.14]];
const geology=new T.Group();geology.name='West berm slate clusters';
const landY=(x,z)=>hit(V(x,8,z),down,12,[hill])?.point.y;
const rock=shelves(),rockBoxes=[],footprints=[];
for(const [x,z,u,a] of rack){
 const y=landY(x,z);if(!Number.isFinite(y))throw Error('Unseated slate');
 const o=rock.clone();o.position.set(x,y-.052,z);o.rotation.y=a;o.scale.setScalar(u);geology.add(o);rockBoxes.push(B(o));footprints.push([x,y,z,u,a]);
}
scene.add(geology);
const normals=[foliage(0,143),foliage(1,272),foliage(2,317)], slot=[[],[],[]], meadowFoot=[],rayCast=[];
const groves=[
 [-36.9,56.55,1.55,2.7,29,1.05],[-38.65,59.6,1.58,1.19,26,.92],[-40.35,56.45,1.62,2.55,31,1.14],
 [-38.3,52.65,1.4,2.08,30,.9],[-42.1,54.65,2.12,2.7,36,.96],[-35.55,48.86,1.28,1.63,21,.82],
 [-38.8,50.35,1.90,1.85,27,1.04],[-41.35,49.3,1.55,1.50,26,.73],[-34.7,57.28,.82,1.90,22,.65]
];
for(const [x,z,rx,rz,n,u] of groves)for(let i=0;i<n;i++){
 const t=random()*6.283,h=Math.sqrt(random()),xv=x+Math.cos(t)*rx*h,zv=z+Math.sin(t)*rz*h,y=landY(xv,zv);
 if(!Number.isFinite(y)||y<.03||xv> -34.22)continue;
 if(rockBoxes.some(b=>xv>b.min.x-.16&&xv<b.max.x+.16&&zv>b.min.z-.16&&zv<b.max.z+.16&&y<b.max.y-.05))continue;
 if(meadowFoot.some(([x,_,z])=>Math.hypot(x-xv,z-zv)<.155))continue;
 const type=(random()<.44)?0:(random()<.60?1:2);
 const s=u*(.65+random()*.68),a=random()*6.283;slot[type].push([xv,y-.025,zv,s,a]);meadowFoot.push([xv,y,zv]);rayCast.push([xv,y,zv]);
}
const meadow=new T.Group();meadow.name='Seeded grass patches on the archived berm';const matrix=new T.Object3D();
for(const [i,set] of slot.entries()){
 // Merge in groups of 28 instead of sharing a scene-wide texture or issuing per-plant draws.
 for(let j=0;j<set.length;j+=28){
  const geom=[];
  for(const [x,y,z,s,a] of set.slice(j,j+28)){
   matrix.position.set(x,y,z);matrix.scale.set(s,s,s);matrix.rotation.y=a;matrix.updateMatrix();geom.push(normals[i].geometry.clone().applyMatrix4(matrix.matrix));
  }
  const mesh=new T.Mesh(mergeGeometries(geom),straw);mesh.castShadow=true;mesh.receiveShadow=true;meadow.add(mesh);
 }
}
scene.add(meadow);
scene.updateMatrixWorld(true);
const minClear=-33.50;
if(meadowFoot.length<100||B(meadow).max.x>minClear||B(geology).max.x>minClear)throw Error('Meadow crosses the deck margin');
const deckBounds=overlookProof.footprints.map(([a,b])=>new T.Box3(V(...a),V(...b)));
for(const q of [B(meadow),B(geology)])if(deckBounds.some(b=>q.intersectsBox(b)))throw Error('New meadow overlaps original seat or canopy');
let apron=0,runup=0;
for(let i=0;i<37;i++)for(let j=-2;j<=2;j++){
 const x=-15.8-i/36*17.0,z=54-.085*Math.min(i/36*34,22)+j*.23,h=V(x,2.9,z);
 if(!hit(h,down,5,[pad,...paving,scene.getObjectByName('Copperwing original staged finish')])||hit(h,down,5,[meadow,geology]))throw Error('Approach changed');
 apron++;
}
for(const x of [-11,0,11])for(let j=0;j<31;j++)for(const y of [.35,1.65]){
 if(hit(V(x-1.95,y,1+j*1.45),V(1,0,0),3.9,[meadow,geology]))throw Error('Lane changed');
 runup++;
}
window.study={scope:'Local W5a copperwing scene with exact archived geometry and a new meadow on the west berm. No native collision or physical-device claim.',reference:'10db18c265310b1c6e0ff1b8d4764de5db9c4ce5',lanes:lanes.map(a=>({x:a.x,width:a.width,span:a.span})),apronSamples:apron,runUpCrossSamples:runup,rootSeats:rayCast.length,tuftsByType:slot.map(s=>s.length),slateClusters:footprints,previousStructures:overlookProof.footprints,newFootprints:[B(geology),B(meadow)].map(q=>[q.min.toArray(),q.max.toArray()])};
const catalogPlant=new T.Group();catalogPlant.name='Three Copperwing meadow seed clusters';
[0,1,2].forEach((i)=>{const o=foliage(i,91+i*615,3);o.position.x=i*1.28;catalogPlant.add(o);});
window.exportModels=async()=>{
 const a=[];
 for(const [i,g] of [shelves(),catalogPlant].entries()){
  g.updateMatrixWorld(true);
  const data=await new GLTFExporter().parseAsync(g,{binary:true,onlyVisible:true});
  const re=await new GLTFLoader().parseAsync(data,''),bb=B(re.scene),src=B(g);
  if(bb.min.distanceTo(src.min)>2e-5||bb.max.distanceTo(src.max)>2e-5)throw Error('GLB bounds changed');
  let triangles=0,meshes=0;re.scene.traverse(o=>{if(o.isMesh){meshes++;triangles+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3;if(!o.geometry.hasAttribute('color'))throw Error('Material bands missing');}});
  if(meshes!==(i?3:1))throw Error('Lost variant group');
  const bytes=new Uint8Array(data);let raw='';for(let j=0;j<bytes.length;j+=16384)raw+=String.fromCharCode(...bytes.subarray(j,j+16384));
  a.push({filename:i?'wsc-prop-168-copperwing-seed-clusters.glb':'wsc-module-109-copperwing-slate-shelf.glb',triangles,meshes,min:bb.min.toArray(),max:bb.max.toArray(),bytes:bytes.length,b64:btoa(raw)});
 }
 return a;
};
const phone=innerWidth<620, view=args.get('view')??'approach';
const cameras=phone?{approach:[[-45,4.17,62.8],[-33.2,2.03,54.6]],detail:[[-41.18,3.39,60.79],[-37.57,1.71,57.54]],wide:[[-47.55,6.08,54.23],[-28.5,2.7,56.25]]}:{approach:[[-44.15,4.2,61.67],[-32.30,2.03,54.76]],detail:[[-40.08,2.89,60.14],[-37.62,1.30,57.5]],wide:[[-47.4,6.2,55.95],[-26.31,2.40,54.2]]};
const [p,t]=cameras[view]??cameras.approach;camera.position.set(...p);camera.lookAt(...t);camera.fov=phone?(view==='detail'?52:57):(view==='detail'?53:52);camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();sky.position.set(p[0],0,p[2]);
if(args.has('before')){geology.visible=false;meadow.visible=false;}renderer.shadowMap.needsUpdate=true;
renderer.render(scene,camera);document.documentElement.dataset.ready='true';
