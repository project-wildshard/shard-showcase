import test from 'node:test';
import assert from 'node:assert/strict';
import {Group,Vector3} from 'three';
import {bowfieldPocketCarrier} from './merlot-bowfield-fit.mjs';
test('Bowfield swivels around the same waist origin, behind the moving frontal petals',()=>{
 const p=new Group(),carrier=bowfieldPocketCarrier(p);
 p.updateMatrixWorld(true);
 const center=carrier.localToWorld(new Vector3(0,0,.015));
 assert(center.distanceTo(new Vector3(0,0,.015))<1e-10);
 for(const local of [new Vector3(-.13,.015,.114),new Vector3(-.068,-.103,.139)]){
  const world=carrier.localToWorld(local);
  assert(Math.atan2(world.x,world.z-.015)<-1.75);
  assert(world.x<-.075&&world.z<-.045);
 }
});
