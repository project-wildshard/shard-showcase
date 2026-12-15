import assert from 'node:assert/strict';
import {MeshStandardMaterial, Color} from 'three';
import {glassCoilReviewSeat} from './glasscoil-caldera.mjs';
import {makeFrontierHorizon} from './frontier-horizon.mjs';
import {TILE,FAR,renderedHeight} from './world.mjs';
const o=glassCoilReviewSeat(),f=makeFrontierHorizon(),c=new Color('#859cab');
f.detailWith(new MeshStandardMaterial());
f.update(Math.floor(o.x/TILE),Math.floor(o.z/TILE),true,c);
const g=f.root.children[0].geometry,p=g.attributes.position;
let j=0,m=0;
for(;j<1408;j++){
 const x=p.getX(j),z=p.getZ(j),y=renderedHeight(Math.floor(x/TILE),Math.floor(z/TILE),x,z,FAR);
 m=Math.max(m,Math.abs(y-p.getY(j)));
}
assert(m<.008&&f.receipt().calderaDetail);
console.log(JSON.stringify({exactBoundarySamples:j,worstVerticalDifference:m,triangles:f.receipt().triangles}));
