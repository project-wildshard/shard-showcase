import {Group} from 'three';
import test from 'node:test';
import assert from 'node:assert/strict';
import {BODIES,CHARACTER_STYLES} from './appearance.mjs';
import {CATALOG,equip} from './catalog.mjs';
import {fitBridgewatch,BRIDGEWATCH} from './bram-bridgewatch.mjs';

test('bridgewatch owns a separate rig-compatible charcoal canvas and independently hung split apron',()=>{
 const look=CHARACTER_STYLES.BramBridgewatch;
 assert.equal(equip({},CATALOG.find(item=>item.id===look.ensemble)).robe,BRIDGEWATCH);
 assert.notEqual(look.ensemble,CHARACTER_STYLES.BramHeron.ensemble);
 const b=BODIES.Bram,L=b.height/1.75,spine=new Group(),clothFrames=[],pieces=[],anchors=[];
 const legs=[-1,1].map(s=>{
  const upper=new Group(),lower=new Group();spine.add(upper);upper.add(lower);
  upper.position.x=s*b.hip*.51;lower.position.y=-.393*L;
  return {upper,lower,thigh:[[-.407*L,b.leg*.53,.056,0,0],[.020*L,b.leg,.089,0,0]],shin:[[-.394*L,.033,.042,0,0],[.014*L,b.leg*.57,.055,0,0]]};
 });
 fitBridgewatch({spine,b,L,legs,clothFrames,pattern:t=>1/Math.hypot(Math.sin(t)/b.chest,Math.cos(t)/.101)},{
  surface(parent,mat,fn){for(const u of [0,.1,.5,.9,1])for(const v of [0,.2,.7,.95,1])assert(fn(u,v).every(Number.isFinite));const g=new Group();pieces.push(g);parent.add(g);return g;},
  strip(parent,mat,points){assert(points.every(p=>p.every(Number.isFinite)));},
  fit(rows,x,z){return rows.map(([y,a,d,c,e])=>[y,a+x,d+z,c,e]);},
  follow(parent,side,rear){const out=new Group();parent.parent.add(out);anchors.push({side,rear,out});return out;}
 });
 assert.equal(anchors.length,4);assert.notEqual(anchors[0].out,anchors[1].out);
 assert(anchors.filter(a=>!a.rear).every(p=>!p.rear&&p.out.children.some(m=>m.name.includes('long cutaway front'))));
 assert(pieces.some(x=>x.name.includes('double breasted ivory facing')));
 assert.equal(clothFrames.length,2);for(const draw of clothFrames)draw();
});
