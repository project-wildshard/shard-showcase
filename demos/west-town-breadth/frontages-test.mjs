import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import * as T from 'three';
import {dressFrontages,lotsByFace} from './frontages.mjs';
const path=process.argv[2]||new URL('../baseline/town-lots.json',import.meta.url);
const lots=JSON.parse(await readFile(path,'utf8'));
const base=new T.Group();
for(const [i,l] of lots.entries()){
 if(!['zip','stable'].includes(l.kind)){
  const p=new T.Group();p.name='TOWN | LOT '+String(i+1).padStart(2,'0')+' '+l.kind;base.add(p);
 }
}
const scene=new T.Scene();scene.add(base);
const meta=dressFrontages({scene,lots,base});
assert.equal(meta.frontages,Object.keys(lotsByFace).length);
assert.ok(meta.updatedLots.length>=23);
assert.equal(meta.newDraws,3);
assert.ok(meta.faces.every(x=>x.door||x.windows>0||x.kind==='tolet'));
assert.ok(meta.faces.filter(f=>f.kind==='house').every(f=>f.upper>=2));
for(const f of meta.faces){
 const [a,b,c,d]=f.boundsXZ,[[x0,y0,z0],[x1,y1,z1]]=f.assetBounds;
 assert.ok(x0>=a&&x1<=b&&z0>=c&&z1<=d&&y0>=0&&y1<=lots[f.lot-1].h);
}
for(const child of scene.children[1].children){
 assert.ok(child.geometry.attributes.position.array.every(Number.isFinite));
}
console.log(JSON.stringify(meta));
