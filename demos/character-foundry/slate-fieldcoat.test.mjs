import test from 'node:test';
import assert from 'node:assert/strict';
import {CATALOG,equip} from './catalog.mjs';
import {CHARACTER_STYLES} from './appearance.mjs';
import {SLATE_FIELDCOAT} from './slate-fieldcoat.mjs';
test('Bridgeward coat is a separate selectable garment and preserves Orin’s kit',()=>{
 const style=CHARACTER_STYLES.Slate;
 assert.equal(style.ensemble,SLATE_FIELDCOAT);
 assert.equal(equip({},CATALOG.find(x=>x.id===SLATE_FIELDCOAT)).robe,SLATE_FIELDCOAT);
 assert.notEqual(style.boots,CHARACTER_STYLES.OrinChoir.boots);
 assert.equal(CATALOG.find(x=>x.id===SLATE_FIELDCOAT).variant,true);
});
import * as T from 'three';
import {slateFieldcoat} from './slate-fieldcoat.mjs';
test('dispatch strap ends fall inside their stitched shoulder anchors',()=>{
 const pieces=new Map();
 slateFieldcoat({spine:new T.Group(),b:{feminine:false,hip:.162,depth:1},L:1.77,legs:[],clothFrames:[],pattern:()=>.12},
 {surface(_p,_m,fn){return {set name(n){pieces.set(n,fn);}};},strip(){}});
 const front=pieces.get('Slate field coat / cross-body dispatch strap'),rear=pieces.get('Slate field coat / back dispatch strap'),frontTab=pieces.get('Slate field coat / front sewn harness anchor'),rearTab=pieces.get('Slate field coat / rear sewn harness anchor');
 assert(front&&rear&&frontTab&&rearTab);
 for(const f of [front,rear,frontTab,rearTab])for(const v of [0,.50,1])assert(f(.5,v).every(Number.isFinite));
 const a=new T.Vector3().fromArray(front(.5,1)),b=new T.Vector3().fromArray(rear(.5,1));
 assert(a.distanceTo(new T.Vector3().fromArray(frontTab(.5,1)))<.015);
 assert(b.distanceTo(new T.Vector3().fromArray(rearTab(.5,1)))<.015);
});
