import assert from 'node:assert/strict';
import * as T from 'three';
import {planWestToShardbreakPrologue} from './west-to-shardbreak-prologue.mjs';
import {resolveWildshardWorkingDistricts} from './wildshard-working-district-presets.mjs';

const scene=new T.Scene(),floorY=(x,z)=>x>=-134&&x<=4&&Math.abs(z)<8?.06:null;
const gate={receipt:{totalCameraMeters:120.57},
 shot:u=>({eye:[-25.5+u*120.57,1.79,.35],aim:[12.8,6.2,1.8],fov:63,chapter:'From Civic Square'})};
const plinth=new T.Mesh(new T.BoxGeometry(5.2,1.8,4.0),new T.MeshStandardMaterial());
plinth.name='Signed Beacon Dial model';plinth.position.set(-33.9,.87,0);scene.add(plinth);
const a=planWestToShardbreakPrologue(scene,floorY,gate), p=a.receipt;
assert(p.totalTourMeters>222&&p.westTownMeters>105&&p.signedFloorSamples>2120&&p.signedClearanceRays>12500);
assert.equal(p.collidersChanged,0);assert.equal(a.shot(0).eye[0],-130.27);
assert(Math.abs(a.shot(1).eye[0]-95.07)<.001);
const samples=Array.from({length:101},(_,j)=>a.shot(j/100));
assert(samples.every((s,i)=>!i||new T.Vector3(...s.eye).distanceTo(new T.Vector3(...samples[i-1].eye))<2.45));
assert.throws(()=>planWestToShardbreakPrologue(scene,x=>x<-55?null:.06,gate),/original ground/);
const opt=resolveWildshardWorkingDistricts('?preset=west-gate-to-shardbreak');
for(const f of ['civic-east-approach','west-to-shardbreak-prologue','market-street-sails','ward-awning-wind','east-ironwash-working-stations'])
 assert(opt.has(f),f);
console.log(JSON.stringify(p));
