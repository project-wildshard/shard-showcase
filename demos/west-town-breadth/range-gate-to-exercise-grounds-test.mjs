import assert from 'node:assert/strict';
import * as T from 'three';
import {planRangeGateToExerciseGrounds} from './range-gate-to-exercise-grounds.mjs';
const b=new T.Group(),s=new T.Scene(),terrain=new T.Mesh(new T.PlaneGeometry(500,500),new T.MeshStandardMaterial());
terrain.name='WIP_precinct_ground';terrain.rotation.x=-Math.PI/2;b.add(terrain);s.add(b);
const walls=new T.Group();walls.name='Range gate supports';s.add(walls);
for(const x of [-38,-34]){const a=new T.Mesh(new T.BoxGeometry(1.25,3.3,2.4));a.position.set(x,1.6,60.2);a.name='Range gate pillar';walls.add(a);}
const route=planRangeGateToExerciseGrounds(s,b,()=>0),r=route.receipt;
assert(r.meters>95&&r.sourceGroundSamples>=1000&&!r.terrainChanged&&!r.collisionChanged);
assert(r.clearedSideAndCenterRays>1000&&route.view(0).eye[2]<54&&route.view(1).eye[2]>148);
assert(route.view(.52).eye[1]<1.8&&route.view(.52).eye[1]>1.65);
assert.throws(()=>planRangeGateToExerciseGrounds(s,b,()=>null),/No continuously clear/);
console.log(JSON.stringify(r));
