import {poses} from './poses.mjs';
import assert from 'node:assert/strict';
import * as T from 'three';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {fitCornerWorkEdges} from './corner-work-edges.mjs';
import {preflightPortraitFacades} from './portrait-facade-preflight.mjs';
const buf=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const lots=JSON.parse(await readFile(new URL('../baseline/town-lots.json',import.meta.url)));
const {scene:original}=await new GLTFLoader().register(()=>({name:'test-texture',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(buf.buffer.slice(buf.byteOffset,buf.byteOffset+buf.byteLength),'');
const scene=new T.Group();scene.add(original);scene.updateMatrixWorld(true);
const native=[];original.traverse(o=>{if(o.isMesh)native.push([o,o.geometry,o.material,o.visible]);});
const mesh=native.map(x=>x[0]),r=new T.Raycaster(),V=(...p)=>new T.Vector3(...p);
const floorY=(x,z)=>{r.set(V(x,.63,z),V(0,-1,0));r.far=1;return r.intersectObjects(mesh,false)[0]?.point.y??null;};
const samples=[];
for(let x=-73.3;x< -60;x+=.49)for(const z of [33.4,34.15,35.22,36.07])samples.push([x,z,floorY(x,z)]);
const seats={};
for(const [k,p] of Object.entries(poses))if(k.startsWith('w278-')||['lot-19-north-west','lot-36-north-east','lot-37-north-west'].includes(k)){
 const [x,y,z]=p.eye,s=floorY(x,z);assert(s!==null&&Math.abs(y-s-1.7)<.003,[k,s]);seats[k]=s;
}
assert.equal(Object.keys(seats).length,8);
const proof=fitCornerWorkEdges({scene,lots,floorY});scene.updateMatrixWorld(true);
assert(proof.sail.courses>=10&&proof.sail.projection<=.181);
assert(proof.apron.count>=78);
assert(native.every(([o,g,m,v])=>o.geometry===g&&o.material===m&&o.visible===v));
for(const [x,z,y] of samples)assert.equal(floorY(x,z),y);
const overlay=scene.children.at(-1),parts=Object.fromEntries(overlay.children.map(o=>[o.name,o]));
const stone=new T.Box3().setFromObject(parts['Rebuilt block limestone'],true);
assert(stone.min.x>-90.82&&stone.min.z>-45.32&&stone.max.x<-89.61&&stone.max.z<-44.07,stone);
const measured=[];
for(const [x,z,y] of samples){
 if(y===null)continue;
 r.set(V(x,.5,z),V(0,-1,0));r.far=.65;
 const hit=r.intersectObject(parts['Rebuilt block road'],false)[0]?.point.y??null;
 if(hit!==null){assert(hit-y>0&&hit-y<.076,[x,z,y,hit]);measured.push(hit-y);}
}
assert(measured.length>=36,measured.length);

// Visible fixture, unsupported candidate and an occluder are each distinguished.
const l={x0:-5,x1:5,z0:-5,z1:5,h:7},g=new T.Group();
const box=(w,h,d,x,y,z)=>{
 const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshBasicMaterial());m.position.set(x,y,z);g.add(m);return m;
};
box(9.33,7,9.33,0,3.5,0).name='test corner wall';
const scan=(ground=()=>.012)=>preflightPortraitFacades({scene:g,lots:[l],floorY:ground,targets:[[1,'north-east']],corners:true}).scans[0];
const clear=scan();
assert(clear.accepted.length>=30&&clear.skips.cropped>0);
assert(clear.accepted.every(p=>p.support.length===5&&p.frames.length===5));
const unsupported=scan((x,z)=>x>8.4&&z< -8.4?null:.012);
assert(unsupported.skips.unsupported>0&&unsupported.accepted.length<clear.accepted.length);
box(20,8,.21,12,4,-6.12).name='independent lane obstruction';
const blocked=scan();
assert(blocked.skips.occluded>0&&blocked.blockers['independent lane obstruction']>0&&blocked.accepted.length<clear.accepted.length);
console.log(JSON.stringify({proof,seats,nativeMeshes:mesh.length,protectedFloorSamples:samples.length,groundFitRays:measured.length,groundFitMaxRise:Math.max(...measured),fixtures:{clear:clear.accepted.length,blocked:blocked.skips.occluded,unsupported:unsupported.skips.unsupported}}));
