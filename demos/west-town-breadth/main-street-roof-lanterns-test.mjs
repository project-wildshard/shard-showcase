import assert from 'node:assert/strict';
import * as T from 'three';
import {readFile} from 'node:fs/promises';
import {crownMainStreetWithRoofLanterns} from './main-street-roof-lanterns.mjs';
const lots=JSON.parse(await readFile(new URL('../baseline/town-lots.json',import.meta.url),'utf8'));
const base=new T.Group(),scene=new T.Scene(),shell=new T.Group();
shell.name='Main Street lease lots: dressed approaches, different roof frames';scene.add(base,shell);
const floor=new T.Mesh(new T.PlaneGeometry(463,463));floor.name='WIP_precinct_ground';floor.rotation.x=-Math.PI/2;base.add(floor);
for(const i of [1,2,4]){
 const h=lots[i-1],roof=new T.Mesh(new T.BoxGeometry(h.x1-h.x0,.21,h.z1-h.z0),new T.MeshStandardMaterial());
 roof.position.set((h.x0+h.x1)*.5,h.h+.73,(h.z0+h.z1)*.5);roof.name='Rebuilt block tile';
 shell.add(roof);
}
const old=floor.geometry,p=crownMainStreetWithRoofLanterns(scene,base,lots),r=p.receipt;
assert(r.lanterns.length===3&&r.lanterns.every(l=>l.verifiedRoofSeats===25&&l.highest>9)&&r.addedColliders===0);
assert(r.slateCopperAndClayPieces===1248&&r.ventSlats===192);
p.toggle(false);assert(!p.root.visible&&floor.geometry===old);p.toggle(true);assert(p.root.visible);
console.log(JSON.stringify(r,null,2));
