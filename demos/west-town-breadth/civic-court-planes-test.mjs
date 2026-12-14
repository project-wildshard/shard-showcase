import * as T from 'three';
import assert from 'node:assert/strict';
import {buildCivicCourtPlanes} from './civic-court-planes.mjs';
const s=new T.Scene(),b=new T.Group();s.add(b);
const p=new T.Mesh(new T.BoxGeometry(5,1.3,5),new T.MeshStandardMaterial());p.position.set(-34,.65,0);p.name='22m_obelisk_source_landmark';b.add(p);
const a=buildCivicCourtPlanes(s,b,()=>.07),r=a.receipt;
assert(r.sceneryOnly&&r.nativeCivicPathUnchanged&&r.originalPlinthUnchanged&&r.rootedPlaneCourts===2&&r.modeledLeaves>1400&&r.minimumSetback>7.0&&r.addedColliders===0);
a.toggle(false);assert(!a.root.visible);
console.log(JSON.stringify(r));
