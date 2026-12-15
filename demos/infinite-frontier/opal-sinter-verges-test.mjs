import assert from 'node:assert/strict';
import {opalSwimEntry} from './opal-terraces.mjs';
import {buildOpalSinterVerges} from './opal-sinter-verges.mjs';
const a=buildOpalSinterVerges(),p=opalSwimEntry();a.tick(p.x,p.z);
assert(a.receipt.opalSinterPools===7&&a.receipt.opalSinterTriangles===20776);
assert(a.state().opalSinterVisible>=3&&a.state().opalSinterVisible<7);
assert(a.root.children.every(s=>s.geometry.attributes.position.array.every(Number.isFinite)));
console.log({...a.receipt,...a.state()});a.dispose();
