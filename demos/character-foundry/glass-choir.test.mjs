import test from 'node:test';
import assert from 'node:assert/strict';
import {Group} from 'three';
import {glassChoir} from './glass-choir.mjs';
import {BODIES} from './appearance.mjs';

test('Glass Choir has a distinct tailored collar on masculine bodies and Veyra has a mantle-free fitted twill coat',()=>{
 for(const kind of ['Orin','Veyra']){
  const b=BODIES[kind],L=b.height/1.75,spine=new Group(),clothFrames=[],cuts=[];
  const ring=[[-.42,.038,.040,0,0],[.09,.049,.044,0,0]];
  glassChoir({spine,b,L,kit:{},arms:[{s:-1,bicep:ring,forearm:ring},{s:1,bicep:ring,forearm:ring}],legs:[],
   pattern:theta=>1/Math.hypot(Math.sin(theta)/b.chest,Math.cos(theta)/.099),clothFrames},{
   surface(parent,material,fn){const o=new Group();o.material=material;o.sample=fn(.5,0);for(const u of [0,.15,.5,.85,1]) for(const v of [0,.2,.6,1]) assert(fn(u,v).every(Number.isFinite));cuts.push(o);parent.add(o);return o;},
   strip(parent,material,points){assert(points.every(point=>point.every(Number.isFinite)));},ball(){}
  });
  const parts=cuts.map(o=>o.name);
  assert.equal(parts.includes('Glass Choir / tailored pewter facing'),kind==='Orin');
  assert.equal(parts.includes('Glass Choir / ivory mantle'),false);
  assert.equal(parts.includes('Veyra / petrol brushed twill'),kind==='Veyra');
  assert.equal(parts.filter(n=>n.includes('blind placket')).length,kind==='Orin'?2:0);
  assert.equal(parts.includes('Glass Choir / bent stand and turned collar'),kind==='Orin');
  assert.equal(parts.includes('Glass Choir / slate waistcoat'),false);
  assert.equal(parts.includes('Glass Choir / bias-cut back mantle'),false);
  assert.equal(parts.includes('Glass Choir / silk hem facing'),false);
  assert.equal(clothFrames.length,0,'Both coats use shared native sleeve surfaces instead of a second cap');
 }
});
