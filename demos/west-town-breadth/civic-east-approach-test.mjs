import assert from 'node:assert/strict';
import * as T from 'three';
import {planCivicEastApproach} from './civic-east-approach.mjs';
const s=new T.Scene();
const east={
 receipt:{routeMeters:87.2},
 shot:u=>({eye:[7.78+u*87.2,1.79,1.35],aim:[32.15,9.12,3.07],fov:67,chapter:'East road'})
};
const west=(x)=>x<=3.48?.06:null, eastGround=x=>x>=2.85?.06:null;
const a=planCivicEastApproach(s,west,eastGround,east);
assert(a.receipt.nativePrologueMeters>33&&a.receipt.totalCameraMeters>120);
assert(a.receipt.clearanceRays>4400&&a.receipt.floorSamples>730);
assert.equal(a.shot(0).chapter,'Leaving Civic Square');
assert(a.shot(1).eye[0]>90);
assert.throws(()=>planCivicEastApproach(s,x=>x<-3?.06:west(x)&&x>3?.06:null,eastGround,east),/Missing original/);
const m=new T.Mesh(new T.BoxGeometry(1,3,1),new T.MeshStandardMaterial());
m.name='Signed obstruction fixture';m.position.set(-12,1,.15);s.add(m);
assert.throws(()=>planCivicEastApproach(s,west,eastGround,east),/obstacle/);
console.log(JSON.stringify(a.receipt));
