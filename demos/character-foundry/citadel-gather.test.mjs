import test from 'node:test';
import assert from 'node:assert/strict';
import {Group,PlaneGeometry} from 'three';
import {CITADEL_GATHER,citadelPanel,bindCitadelGather} from './citadel-gather.mjs';
import {CHARACTER_STYLES} from './appearance.mjs';
test('Citadel cut has real raised gathers, separate wool + sateen, and follows live projected triangles',()=>{
 for(const k of ['BramCitadel','SlateCitadel'])assert.equal(CHARACTER_STYLES[k].ensemble,CITADEL_GATHER);
 assert(citadelPanel(.5,.38,1)[2]>citadelPanel(.5,0,1)[2]+.009);
 const fake=new PlaneGeometry(.47,.60,10,10).translate(0,.20,.107),p=new Group(),arms=[{arm:{rotation:{x:0}}},{arm:{rotation:{x:0}}}];
 const bind=bindCitadelGather(p,fake,1,arms);
 assert(bind.frame());
 const shell=p.children.find(o=>o.name.includes('folded camel wool')),lining=p.children.find(o=>o.name.includes('silk lapel'));
 assert(shell&&lining&&shell.geometry!==lining.geometry&&shell.material!==lining.material);
 const pos=shell.geometry.attributes.position,i=24*47+24,z=pos.getZ(i);
 arms[0].arm.rotation.x=.57;arms[1].arm.rotation.x=-.32;
 assert(bind.frame());assert(pos.getZ(i)>z+.001);
});
