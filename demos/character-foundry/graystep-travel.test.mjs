import test from 'node:test';
import assert from 'node:assert/strict';
import {Group,PlaneGeometry} from 'three';
import {bindGraystepWelt,graystepShoulder,graystepMask,GRAYSTEP,STIRRUP} from './graystep-travel.mjs';
import {CHARACTER_STYLES} from './appearance.mjs';
import {patrolShaft} from './patrol-boots.mjs';

test('Graystep attaches raised hems and two drawstrings to live triangles instead of rest coordinates',()=>{
 const fake=new PlaneGeometry(.36,.45,8,8).translate(0,.19,.105),p=new Group(),rig=bindGraystepWelt(p,fake,1.);
 assert(rig.frame());
 assert(p.children.some(x=>x.name.includes('doubled leather welt')));
 assert.equal(p.children.filter(x=>x.name.includes('cotton drawstring')).length,2);
 const out=p.children[1].geometry.attributes.position,z=out.getZ(95);
 assert(z>.106);
 const f=fake.attributes.position;
 for(let i=0;i<f.count;i++)f.setZ(i,f.getZ(i)+.021);
 fake.computeVertexNormals();assert(rig.frame());
 assert(Math.abs(out.getZ(95)-z-.021)<.0001);
});
test('Graystep closes the native shoulder and pairs an independently thinner stirrup boot',()=>{
 for(const k of ['BramGraystep','SlateGraystep']){
  assert.equal(CHARACTER_STYLES[k].ensemble,GRAYSTEP);assert.equal(CHARACTER_STYLES[k].boots,STIRRUP);
 }
 assert(graystepMask(.19,.31,.073,.6,-.07,1)>0);
 assert(graystepMask(.02,.45,.073,.04,-.07,1)<0);
 assert(graystepShoulder(.20,.339,.061,.65,1)[1]<-.015);
 const rows=[[-.4,.041,.049,0,0],[-.07,.060,.068,0,0]];
 assert(patrolShaft(.25,1,1,rows,0,0,true)[1]<patrolShaft(.25,1,1,rows,0,0,false)[1]);
 assert(Math.abs(patrolShaft(.25,1,1,rows,0,0,true)[0])<Math.abs(patrolShaft(.25,1,1,rows,0,0,false)[0]));
});
