import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {garnetPlane,createGarnetPortrait} from './garnet-portrait.mjs';
import {IVARA_BODY} from './ivara.mjs';
test('Garnet builds complete authored features without relying on the reference mesh or a texture atlas',()=>{
 const root=new T.Group(),blink=createGarnetPortrait(root,0xcba594,0x694b35,0x4e2626);
 const head=root.children[0],face=head.getObjectByName('cranium / maxilla / mandible');assert(face?.isMesh);
 assert(face.geometry.attributes.position.count>12000);assert(head.getObjectByName('Cupid peaks and philtral shelf'));assert(head.getObjectByName('lower lip / vermilion roll'));
 for(const obj of head.children){assert(obj.geometry.attributes.position.array.every(Number.isFinite));assert(obj.geometry.attributes.normal.array.every(Number.isFinite));}
 const eye=head.getObjectByName('tear-shaped corneal aperture 1').geometry.attributes.position;
 const center=(eye.count-1)-48,y=eye.getY(center);blink(5.01);assert(eye.getY(center)<y-.006);
 assert(garnetPlane(0,-17)>garnetPlane(14,-17)+10);assert(garnetPlane(29,12)<garnetPlane(29,31));assert(IVARA_BODY.legReach>1.05);
});
