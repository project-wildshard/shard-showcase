import test from 'node:test';
import assert from 'node:assert/strict';
import {SRGBColorSpace,LinearMipmapLinearFilter} from 'three';
import {lunarJacquard} from './lunar-jacquard.mjs';
test('Lunar brocade shares one opaque, mipmapped artwork across moving palette pieces',()=>{
 const tex=lunarJacquard();
 assert.equal(lunarJacquard(),tex);
 assert.equal(tex.colorSpace,SRGBColorSpace);
 assert.equal(tex.generateMipmaps,true);
 assert.equal(tex.minFilter,LinearMipmapLinearFilter);
 const {data,width,height}=tex.image;
 assert.equal(data.length,4*width*height);
 let dark=0,bright=0;
 for(let i=0;i<data.length;i+=4){
  assert.equal(data[i+3],255);
  if(data[i]<90)dark++;
  if(data[i]>115)bright++;
 }
 assert(dark>width*height*.80);
 assert(bright>1400);
});
