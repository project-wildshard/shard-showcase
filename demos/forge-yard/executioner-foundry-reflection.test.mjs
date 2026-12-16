import {test} from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {executionerFoundryReflection} from './executioner-furnace-stage.mjs';

test('the local reflection environment contains cool clerestory and warm work-bay directions',()=>{
 const unpack=T.DataUtils.fromHalfFloat;
 const texTarget={texture:{tag:'reflection'}};
 const observed=executionerFoundryReflection({
  fromEquirectangular(src){
   const {data,width:w,height:h}=src.image;
   assert.equal(src.mapping,T.EquirectangularReflectionMapping);
   assert.equal(src.type,T.HalfFloatType);
   assert.equal(data.length,w*h*4);
   const color=(az,el)=>{
    const x=Math.max(0,Math.min(w-1,Math.floor((.5+az/(2*Math.PI))*w)));
    const y=Math.max(0,Math.min(h-1,Math.floor((.5+el/Math.PI)*h)));
    return [...data.slice(4*(y*w+x),4*(y*w+x)+3)].map(unpack);
   };
   const west=color(3.13,.54), warm=color(0,0), opposing=color(0,.54);
   assert(west[2]>west[0]*1.31&&west[2]>opposing[2]*5);
   assert(warm[0]>warm[2]*2.4);
   assert(data.every(n=>Number.isFinite(unpack(n))));
   return texTarget;
  },
 });
 assert.equal(observed,texTarget);
});
