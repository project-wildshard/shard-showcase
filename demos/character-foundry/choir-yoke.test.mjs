import * as T from 'three';
import assert from 'node:assert/strict';import {test} from 'node:test';
import {choirShoulderFrame,fitChoirShoulders,choirYokeSeam} from './choir-yoke.mjs';import {finish} from './garment-finish.mjs';
const TAU=2*Math.PI,at=(u,v,d=0)=>{const a=(u-.5)*TAU;return [(.185+d)*Math.sin(a),.055+.270*v,.015+(.101+d)*Math.cos(a)];};
test('a stable seam binds the shaped yoke to the robe upper while the center flexes',()=>{
 const {yoke,standing,facing}=choirShoulderFrame(1,at);
 for(let i=0;i<=32;i++){const u=i/32;
  assert.deepEqual(yoke(u,0,0,-.25),yoke(u,0,0,.25));
  assert.deepEqual(yoke(u,0,0,0),at(u,choirYokeSeam(u),0));
  assert(yoke(u,.5,0,.25).every(Number.isFinite));
  assert(standing(u,.9,0,.2).every(Number.isFinite));
  assert(facing(-1,.45,u,0,-.14).every(Number.isFinite));
 }
 assert(yoke(.75,.52,0,.35)[1]>yoke(.75,.52,0,-.35)[1]);
 assert(standing(0,1)[1]>.405);
 assert(standing(.5,1)[1]<.355);
});
test('shoulder movement updates supported pewter facing but not the outer seam',()=>{
 const spine=new T.Group(),arms=[-1,1].map(()=>({arm:new T.Group()}));const clothFrames=[];
 const surface=(parent,m,fn,w,h)=>{
  const v=[],indices=[];
  for(let j=0;j<=h;j++)for(let i=0;i<=w;i++){v.push(...fn(i/w,j/h));if(j<h&&i<w){const a=j*(w+1)+i,b=a+w+1;indices.push(a,a+1,b,a+1,b+1,b);}}
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(v,3)).setIndex(indices);g.computeVertexNormals();const mesh=new T.Mesh(g,m);parent.add(mesh);return mesh;
 };
 const materials={black:finish(0x222332,'velvet'),lapel:finish(0x484554,'silk'),pewter:finish(0x555d68,'silk'),binding:finish(0x919da1,'bronze')};
 fitChoirShoulders({spine,arms,L:1,clothFrames,materials,at},{surface,ball(){}});
 assert.equal(clothFrames.length,1);assert.equal(spine.children.length,7);
 clothFrames[0]();const yoke=spine.getObjectByName('Glass Choir / tailored pewter facing');
 const pos=yoke.geometry.attributes.position,old=Float32Array.from(pos.array);arms[0].arm.rotation.x=.30;arms[1].arm.rotation.x=-.28;clothFrames[0]();
 assert(pos.array.some((v,i)=>Math.abs(v-old[i])>.001));
 assert(pos.array.slice(0,97*3).every((v,i)=>Math.abs(v-old[i])<1e-8));
 assert(yoke.geometry.hasAttribute('wardrobeRest'));
});
