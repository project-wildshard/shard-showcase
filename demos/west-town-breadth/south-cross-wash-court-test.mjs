import * as T from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {readFile} from 'node:fs/promises';
globalThis.self=globalThis;
const raw=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const n=raw.readUInt32LE(12), asset=JSON.parse(raw.subarray(20,20+n).toString()), bin=raw.subarray(20+n);
function detexture(a){if(Array.isArray(a))return a.forEach(detexture);if(!a||typeof a!=='object')return;
 for(const k of Object.keys(a))if(/texture$/i.test(k))delete a[k];else detexture(a[k]);}
delete asset.images;delete asset.textures;delete asset.samplers;detexture(asset.materials);
const b=Buffer.from(JSON.stringify(asset)),m=(b.length+3)&~3,j=Buffer.alloc(8+m,32);j.writeUInt32LE(m,0);j.writeUInt32LE(0x4e4f534a,4);b.copy(j,8);
const hdr=Buffer.from(raw.subarray(0,12));hdr.writeUInt32LE(12+j.length+bin.length,8);
const bytes=Uint8Array.from(Buffer.concat([hdr,j,bin]));
const scene=(await new GLTFLoader().parseAsync(bytes.buffer,'')).scene;scene.updateMatrixWorld(true);
const rr=new T.Raycaster,top=new T.Vector3,down=new T.Vector3(0,-1,0),objs=[];scene.traverse(o=>{if(o.isMesh)objs.push(o);});
function hit(x,z){rr.set(top.set(x,.63,z),down);rr.far=1;const h=rr.intersectObjects(objs,false)[0];return h?[+h.point.y.toFixed(4),h.object.name]:[null,null];}

const {fitSouthCrossWashCourt}=await import('./south-cross-wash-court.mjs');
const initial=objs.map(o=>[o,o.material,o.geometry]);
const visual=new T.Scene();
const point=([x,y,z],dir)=>{rr.set(new T.Vector3(x,y,z),new T.Vector3(...dir));rr.far=3;return rr.intersectObjects(objs,false).find(o=>o.object.name==='east_south_walls_and_three_gates')?.point.z;};
const faces=[];
for(const x of [-63.47,-63,-62.01,-61,-60.55])for(const y of [.44,1.52,2.42,3.05]){
 const inner=point([x,y,58],[0,0,1]),outer=point([x,y,62],[0,0,-1]);
 if(Math.abs(inner-59.4)>.001||!(outer>59.92))throw Error('recess not backed by wall thickness: '+[x,y,inner,outer]);
 faces.push([x,y,+inner.toFixed(4),+outer.toFixed(4)]);
}
const p=fitSouthCrossWashCourt({scene:visual,base:scene,floorY:(x,z)=>hit(x,z)[0]});
const altered=initial.filter(([o,m,g])=>o.material!==m||o.geometry!==g);
if(altered.length!==2||altered.some(([o,m,g])=>o.geometry!==g))throw Error('Changed source geometry or unexpected donors');
if(p.floor.length!==120||p.archStones!==15||p.pairedSpouts!==2||p.collisionChanged)throw Error('Missing geometry or support evidence');
const src=scene.getObjectByName(p.wall);
if(src.geometry!==initial.find(([o])=>o===src)[2])throw Error('Walls were re-meshed');
console.log(JSON.stringify({baseFaceSamples:faces,supportSamples:p.floor,donors:altered.map(([o])=>o.name),nativeGeometryUnchanged:true,sourceGLB:await import('node:crypto').then(c=>c.createHash('sha256').update(raw).digest('hex')),newBounds:p.worldBounds}, null,2));
