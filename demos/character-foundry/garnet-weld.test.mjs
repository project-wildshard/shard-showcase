import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import * as T from 'three';
import {clipGarnetNeck,GARNET_NECK_CUT} from './garnet-weld.mjs';
import {createGarnetPortrait} from './garnet-portrait.mjs';

test('Garnet clips the actual neck triangles and seals the whole animated circumference',()=>{
 const raw=readFileSync(new URL('./assets/reference-head.bin',import.meta.url)),n=raw.readUInt32LE(4),m=raw.readUInt32LE(8);
 const points=Float32Array.from({length:3*n},(_,i)=>raw.readInt16LE(12+i*2)*.00001);
 const indices=Uint16Array.from({length:m},(_,i)=>raw.readUInt16LE(12+6*n+i*2));
 const template=new T.BufferGeometry().setAttribute('position',new T.BufferAttribute(points,3))
  .setAttribute('headAtlas',new T.Float32BufferAttribute(new Float32Array(3*n),3)).setIndex(new T.BufferAttribute(indices,1));
 template.computeVertexNormals();
 const wax=clipGarnetNeck(template),p=new T.Group();
 createGarnetPortrait(p,0xcba594,0x694b35,0x4e2626,wax);
 const head=p.userData.garnetCranium.geometry.attributes.position,neck=wax.geometry.attributes.position;
 assert(wax.rings.length>20);assert(neck.array.every(Number.isFinite));
 const v=new T.Vector3(),tmp=new T.Vector3(),at=(a,i)=>tmp.fromBufferAttribute(a,i);
 const size=Array.from({length:head.count},(_,i)=>i).find(i=>head.getY(i)>GARNET_NECK_CUT+.0002);
 const starts=wax.rings.map(({id})=>{v.fromBufferAttribute(neck,id);let j;for(let i=0;i<size;i++)if(v.distanceTo(at(head,i))<5e-6){j=i;break;}assert(j!==undefined);return[j,id]});
 for(const [theta,offset] of [[.19,.007],[-.11,-.005]]){
  const pAttr=template.attributes.position;
  for(let i=0;i<pAttr.count;i++){
   const x=points[i*3],y=points[i*3+1],z=points[i*3+2];pAttr.setXYZ(i,x-offset,y*Math.cos(theta)-z*Math.sin(theta),y*Math.sin(theta)+z*Math.cos(theta));}
  pAttr.needsUpdate=true;template.computeVertexNormals();p.userData.fitGarnetWeld();
  for(const [j,id] of starts){v.fromBufferAttribute(neck,id);assert(v.distanceTo(at(head,j))<5e-6);}
 }
});
