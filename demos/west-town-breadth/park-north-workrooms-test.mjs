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
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {rebuildSouthWard} from './rebuilt-block.mjs';
const lots=JSON.parse(await readFile(new URL('../baseline/town-lots.json',import.meta.url),'utf8'));
const base=scene, floorY=(x,z)=>hit(x,z)[0];
const refs=objs.map(o=>[o.geometry,o.geometry.attributes.position,o.material]);
const inNorth=(x,z)=>[[28,19],[30,36]].some(([id,z0])=>{
 const l=lots[id-1];return x>=l.x0+.38&&x<=l.x1-.38&&z>=z0-.42&&z<=z0+.873;
});
function inspect(enabled){
 const stage=new T.Scene(),out=rebuildSouthWard({scene:stage,base,lots,floorY,clothCourt:true,parkLaneHouses:true,twoServiceFaces:true,parkDrying:true,
 parkSoffit:true,parkCornerAttic:true,clothLoadingBay:true,seatedVatsLoft:true,parkDyersSide:true,loadingSaddles:true,parkNorthWorkrooms:enabled});
 const cert={};
 stage.children[0].traverse(o=>{
  if(!o.isMesh)return;
  const g=o.geometry, [p,n,c]=['position','normal','color'].map(k=>g.getAttribute(k)),outside=createHash('sha256');
  let triangles=0;
  for(let j=0;j<p.count;j+=3){
   if([j,j+1,j+2].some(i=>inNorth(p.getX(i),p.getZ(i))))continue;
   for(const a of [p,n,c]){
    const i=a.array.byteOffset+j*3*a.array.BYTES_PER_ELEMENT;
    outside.update(new Uint8Array(a.array.buffer,i,9*a.array.BYTES_PER_ELEMENT));
   }
   triangles++;
  }
  cert[o.name]=[triangles,outside.digest('hex')];
 });
 return {out,cert};
}
const before=inspect(false),after=inspect(true),{workrooms,triangleCounts,...unchanged}=after.out;
assert.deepEqual(unchanged,(({triangleCounts,...a})=>a)(before.out));
assert.deepEqual(before.cert,after.cert,'Outside triangle/color/normal drift');
assert(refs.every(([g,p,m],i)=>objs[i].geometry===g&&g.attributes.position===p&&objs[i].material===m));
assert.equal(workrooms.length,2);
assert.equal(workrooms[1].sashOpenings,3);
assert(workrooms.every(x=>x.centerDoorKept&&!x.collisionChanged&&x.projectionMax<.4));
const floor=[],nonStreet=[];
for(const [lot,edge] of [[28,19],[30,36]]){
 const l=lots[lot-1];
 for(let x=l.x0+.9;x<l.x1-.5;x+=.64)for(const z of [edge-1.43,edge-.93,edge-.43]){
  const y=floorY(x,z);
  if(y===null||y<=-.12||y>=.26){nonStreet.push([lot,x,z,y]);continue;}
  assert(y>-.12&&y<.26);floor.push([lot,x,z,y]);
 }
}
assert(floor.length>=95);
console.log(JSON.stringify({sourceGLB:createHash('sha256').update(raw).digest('hex'),outsideTriangles:after.cert,floorSamples:floor.length,excludedNonStreetProbes:nonStreet,originalGeometry:true,workrooms},null,2));
