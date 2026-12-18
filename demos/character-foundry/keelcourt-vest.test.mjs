import test from 'node:test';
import assert from 'node:assert/strict';
import {Group,PlaneGeometry} from 'three';
import {BODIES,CHARACTER_STYLES} from './appearance.mjs';
import {KEELCOURT,keelQuilt,fitKeelcourt,bindKeelUpper} from './keelcourt-vest.mjs';
test('Keelcourt has two real fronts, raised quilt cells and independently hung long quarters',()=>{
 assert.equal(CHARACTER_STYLES.BramKeelcourt.ensemble,KEELCOURT);
 assert.equal(CHARACTER_STYLES.SlateKeelcourt.ensemble,KEELCOURT);
 assert(keelQuilt(.5,.5)>.0029);
 assert.equal(Math.abs(keelQuilt(0,.3)),0);
 for(const b of [BODIES.Bram,BODIES.Orin]){
  const L=b.height/1.8,spine=new Group(),parts=[],anchors=[];
  const legs=[-1,1].map(s=>{const upper=new Group();upper.position.x=s*b.hip*.51;spine.add(upper);return {upper,thigh:[[-.4*L,b.leg*.54,.055,0,0],[.02*L,b.leg,.089,0,0]]};});
  fitKeelcourt({spine,b,L,legs,pattern:a=>1/Math.hypot(Math.sin(a)/b.chest,Math.cos(a)/.105)},{
   surface(parent,material,f){for(const u of [0,.11,.45,.82,1])for(const v of [0,.18,.44,.89,1])assert(f(u,v).every(Number.isFinite));const mesh=new Group();parts.push(mesh);parent.add(mesh);return mesh;},
   strip(_,mat,p){assert(p.flat().every(Number.isFinite));},fit(r,x,z){return r.map(([l,a,c,d,e])=>[l,a+x,c+z,d,e]);},
   follow(parent,side,rear){const group=new Group();parent.parent.add(group);anchors.push({group,side,rear});return group;}
  });
  const mesh=new PlaneGeometry(.42,.53,12,14).translate(0,.20,.104);
  const upper=bindKeelUpper(spine,mesh,L);
  assert(upper.frame());
  assert.equal(spine.children.filter(x=>x.name.includes('full overlapping raglan front')).length,2);
  assert(spine.children.some(x=>x.name.includes('independently quilted waist lining')));
  const front=spine.children.find(x=>x.name.includes('full overlapping raglan front')).geometry.attributes.position,z=front.getZ(90);
  for(let i=0;i<mesh.attributes.position.count;i++)mesh.attributes.position.setZ(i,.118);
  assert(upper.frame());assert(front.getZ(90)>z+.012);
  assert.equal(new Set(anchors.map(a=>a.group)).size,4);
  assert(anchors.filter(a=>!a.rear).every(a=>a.group.children.some(c=>c.name.includes('long front quarter'))));
 }
});
