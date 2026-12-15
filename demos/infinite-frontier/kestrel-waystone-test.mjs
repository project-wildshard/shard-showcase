import assert from 'node:assert/strict';
import {buildKestrelWaystone,KESTREL_WAYSTONE,kestrelWaystoneEntry,clearKestrelWaystone,canTraceKestrelWaystone} from './kestrel-waystone.mjs';
import {kestrelSeat,kestrelCenter} from './kestrel-gates.mjs';
const a=buildKestrelWaystone(),p=kestrelWaystoneEntry(),o=KESTREL_WAYSTONE,t=kestrelSeat(-1098.8,kestrelCenter(-1110)+32);
assert(clearKestrelWaystone(o.x,o.z)&&!canTraceKestrelWaystone(p.x,p.z)&&canTraceKestrelWaystone(t.x,t.z));
const column=kestrelSeat(-1110,kestrelCenter(-1110)+32.78);assert(!clearKestrelWaystone(column.x,column.z));
assert(a.receipt.waystoneArchWedges===25&&a.receipt.waystoneSetts===266);
assert(!a.marked());a.trace();assert(a.marked());a.dispose();
