import {test} from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {loomfallMotionFrame,loomfallTension,fitLoomfallStrap} from './loomfall-shoulder-fit.mjs';
test('Only Vale and Estuary take the scoped shoulder refinement; the cut stays fixed at fabric joins',()=>{
 assert(!loomfallMotionFrame({longRider:true}));
 assert(loomfallMotionFrame({estuaryFrame:true})&&loomfallMotionFrame({valeRunner:true}));

 for(const [t,v] of [[1.1,0],[1.1,1],[0,.64],[Math.PI,.66]])assert.equal(loomfallTension(t,v),1);
 assert(loomfallTension(.91,.68)<.15);
 assert.equal(loomfallTension(.93,.61),loomfallTension(-.93,.61));
});
test('Pinned strap follows its skin patch on step without changing marked seam endpoints',()=>{
 const U=4,V=8,source=new T.SphereGeometry(.110,32,22).translate(0,.1,0);
 const bare=new T.Mesh(source),fit=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(new Float32Array((U+1)*(V+1)*3),3));
 const draft=(u,v)=>[(u-.5)*.030,.102+.114*Math.sin(Math.PI*v),.111*Math.cos(Math.PI*v)];
 for(let j=0;j<=V;j++)for(let i=0;i<=U;i++)fit.attributes.position.setXYZ(j*(U+1)+i,...draft(i/U,j/V));
 const seams=()=>[...fit.attributes.position.array.slice(0,3*(U+1)),...fit.attributes.position.array.slice(-3*(U+1))];
 const originalSeams=seams(),apply=fitLoomfallStrap(bare,new T.Mesh(fit),draft,U,V,1),c=(V/2)*(U+1)+U/2;
 apply();const up=fit.attributes.position.getY(c);assert(up>.210);
 const geo=source.attributes.position;
 for(let i=0;i<geo.count;i++)geo.setY(i,geo.getY(i)+.004);
 apply();assert(fit.attributes.position.getY(c)>up+.0037);
 assert.deepEqual(seams(),originalSeams);assert(fit.attributes.position.array.every(Number.isFinite));
});
