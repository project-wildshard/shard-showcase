import assert from 'node:assert/strict';
import * as T from 'three';
import {buildEastForgeTerraceAwnings} from './east-forge-terrace-awnings.mjs';
const scene=new T.Scene(),ground=new T.Mesh(new T.PlaneGeometry(180,48).rotateX(-Math.PI/2),new T.MeshStandardMaterial());
ground.position.x=50;ground.name='Clipped existing East road terrain';scene.add(ground);
import {buildEastIronwashWorkstations} from './east-ironwash-working-stations.mjs';
const forge=buildEastForgeTerraceAwnings(scene,()=>0),w=buildEastIronwashWorkstations(scene,()=>0,forge.receipt.fittedWorkingCourts);
const r=w.receipt;assert(r.operatingSpaceTypes.length===3&&r.visibleToolsAndMaterialProps===35&&r.addedColliders===0);
w.toggle(false);assert(!w.root.visible);w.toggle(true);assert(w.root.visible);console.log(JSON.stringify(r));
