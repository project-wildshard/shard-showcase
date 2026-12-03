import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js';
import {host} from '../rock-lookout/cairnlight-host.generated.mjs';
import {trailZ,trailY,topY} from '../rock-lookout/rock.mjs';
import {arcade,surveyTable,tread,terrace,footings} from './kit.mjs';
const {scene,shelf,bench,overlay,camera,renderer,site}=host;
const B=o=>new T.Box3().setFromObject(o,true),q=new URLSearchParams(location.search),v=(x,y,z)=>new T.Vector3(x,y,z);
const ray=new T.Raycaster(),down=v(0,-1,0),base=shelf.children[0];
function hit(o,d,range,objs){ray.set(o,d);ray.far=range;return ray.intersectObjects(objs,true)[0];}
const ground=(x,z)=>hit(v(x,20,z),down,8,[base])?.point.y;
const [x,z]=terrace;
const locs=[];
for(const dx of [-2.18,-1.8,-1.35,0,1.35,1.8,2.18])for(const dz of [-1,-.62,0,.62,1]){
 const y=ground(x+dx,z+dz);
 if(!Number.isFinite(y))throw Error('Terrace over void '+[x+dx,z+dz]);
 locs.push([dx,y,dz]);
}
const y=Math.max(...locs.map(([_,b])=>b))+.045;
const columns=arcade(),relief=surveyTable(),path=[];
columns.position.set(x,y,z);
relief.position.set(x-.48,y+.043,z+.102);relief.rotation.y=-.17;
scene.add(columns,relief);
const foundation=[];
for(let i=0;i<10;i++)for(let j=0;j<5;j++){
 if(i>0&&i<9&&j>0&&j<4&&(i+j)%2)continue;
 const px=x+(i-4.5)*.45,pz=z+(j-2)*.44,g=ground(px,pz);
 if(!Number.isFinite(g))throw Error('Footing support missing');
 foundation.push([px,g,pz,.445,.426]);
}
const skirt=footings(foundation,y-.074);
scene.add(skirt);
for(let i=0;i<8;i++){
 const px=x-.58+.37*Math.sin(i*.48),pz=-2.96+i*.414,py=ground(px,pz);
 if(!Number.isFinite(py)||Math.abs(pz-trailZ(px))<1.38)continue;
 const o=tread(),landing=ground(px,pz-.18);
 if(!Number.isFinite(landing))throw Error('Missing flagstone seat');
 o.position.set(px,Math.min(py+.078,landing+.10),pz);o.rotation.y=.13*Math.sin(i*.87);path.push(o);scene.add(o);
}
scene.updateMatrixWorld(true);
const art=[columns,relief,skirt,...path],bounds=art.map(B);
if(overlap(scene.getObjectByName('Pinned near pine'),columns))throw Error('Belvedere intersects the original pine envelope');
function overlap(a,b){return B(a).intersectsBox(B(b));}
const adds=(p,d,len)=>hit(p,d,len,art);
let unchanged=0,guarded=0,vista=0,foots=0;
for(let i=0;i<=115;i++){
 const px=site.trailMin+i*(site.trailMax-site.trailMin)/115;
 const tz=trailZ(px);
 for(const t of [-1.14,-.65,0,.65,1.14]){
  const p=v(px,20,tz+t),old=hit(p,down,6,[base]),now=hit(p,down,6,[base,...art]);
  if(!old||!now||old.point.distanceTo(now.point)>1e-6)throw Error('Trail grade changed '+p.toArray());
  unchanged++;
 }
 for(const hy of [.18,.76,1.52,2.02]){
  if(adds(v(px,trailY(px)+hy,tz-1.14),v(0,0,1),2.28))throw Error('Original 2.28m tread obstructed');
  guarded++;
 }
}
for(const dz of [-1.8,-.65,0,.65,1.8])for(const dy of [-.33,0,.28]){
 const a=v(...site.seatedEye),b=v(...site.seatedTarget).add(v(0,dy,dz));
 if(adds(a,b.clone().sub(a).normalize(),a.distanceTo(b)))throw Error('Original town vista blocked');
 vista++;
}
for(const p of path){
 const o=p.position, h=ground(o.x,o.z);
 if(!Number.isFinite(h)||o.y-h>.102||o.y-h<.02)throw Error('Floating flag');
 foots++;
}
for(const p of overlay.placements){
 if(bounds.some(b=>p.x>b.min.x+.01&&p.x<b.max.x-.01&&p.z>b.min.z+.01&&p.z<b.max.z-.01&&p.y>b.min.y-.7&&p.y<b.max.y+.05))
  throw Error('New object overlaps recorded plant root '+JSON.stringify(p));
}
const old=B(bench);if(Math.abs(old.min.y-16)>1e-5||bounds.some(b=>b.intersectsBox(old)))throw Error('Bench changed');
window.study={scope:'Static additions to the pinned Heather Shelf reference scene; original town, geometry, plants, bench and props retained. No native traversal, viewpoint interaction, deployment of playable content or terrain changes.',
  origin:site.origin,archivedShelfCommit:'08d8760f881a7bcb5445299d1b472c2b8cbdc676',walkWidth:2.28,walkSurfaceSamples:unchanged,clearanceRays:guarded,
  vistaRays:vista,terraceSupportSamples:locs.length,foots,windwardRootsChecked:overlay.placements.length,benchBounds:[old.min.toArray(),old.max.toArray()],terraceLocal:columns.position.toArray()};
window.exportModels=async()=>{
 const out=[],loader=new GLTFLoader();
 for(const [filename,g] of [['wsc-module-113-cairnlight-arcade.glb',arcade()],['wsc-prop-172-cairnlight-relief-table.glb',surveyTable()]]){
  const data=await new GLTFExporter().parseAsync(g,{binary:true}),re=(await loader.parseAsync(data,'')).scene,src=B(g),bb=B(re);
  if(src.min.distanceTo(bb.min)>1e-5||src.max.distanceTo(bb.max)>1e-5)throw Error('GLB bounds changed');
  let triangles=0,meshes=0;
  re.traverse(o=>{if(o.isMesh){meshes++;triangles+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3;if(!o.geometry.hasAttribute('color'))throw Error('Vertex finish lost');}});
  const u=new Uint8Array(data);let raw='';for(let i=0;i<u.length;i+=16384)raw+=String.fromCharCode(...u.subarray(i,i+16384));
  out.push({filename,b64:btoa(raw),bytes:u.length,triangles,meshes,min:bb.min.toArray(),max:bb.max.toArray()});
 }
 return out;
};
const phone=innerWidth<610,view=q.get('view')??'approach';
const pose={
 approach:phone?[[-18.8,18.69,1.29],[-14.64,17.34,-4.62],65]:[[-18.7,18.73,1.28],[-14.31,17.13,-4.02],55],
 detail:phone?[[-12.42,18.15,-2.88],[-14.86,16.85,-4.28],61]:[[-12.16,18.26,-2.73],[-14.84,16.9,-4.36],55],
 wide:phone?[[-21.5,22.05,5.42],[-10.3,16.04,-1.66],65]:[[-21.7,22.05,5.30],[-6.22,16.04,-1.38],56]
};
const [a,b,fov]=pose[view]??pose.approach;
camera.position.set(...a);camera.lookAt(...b);camera.fov=fov;camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();
for(const o of art)o.visible=!q.has('before');
renderer.render(scene,camera);
document.documentElement.dataset.ready='true';
