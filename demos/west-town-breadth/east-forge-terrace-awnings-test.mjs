import assert from 'node:assert/strict';
import * as T from 'three';
import {buildEastForgeTerraceAwnings} from './east-forge-terrace-awnings.mjs';
const scene=new T.Scene(),ground=new T.Mesh(new T.PlaneGeometry(180,48).rotateX(-Math.PI/2),new T.MeshStandardMaterial());
ground.position.x=50;ground.name='Clipped existing East road terrain';scene.add(ground);
const t=buildEastForgeTerraceAwnings(scene,()=>0),r=t.receipt;
assert(r.fittedWorkingCourts.length===3&&r.modelledClothSections===540&&r.addedColliders===0&&r.unchangedNativeRoad);
assert(r.fittedWorkingCourts.every(n=>n.nativeFoundations===35&&n.nearestOriginalTrack>=7.25));
t.toggle(false);assert(!t.root.visible);t.toggle(true);assert(t.root.visible);console.log(JSON.stringify(r));
