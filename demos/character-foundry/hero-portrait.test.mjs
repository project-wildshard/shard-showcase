import test from 'node:test';
import assert from 'node:assert/strict';
import {nasalCartilage,restMouth} from './hero-portrait.mjs';
test('resting mouth carries both edges together without moving jaw and eye anchors',()=>{
 for(const p of [[.0308,.012,.072],[0,-.101,.034],[0,-.077,.075],[0,-.044,.031]])assert.deepEqual(restMouth(...p),[0,0]);
 const upper=restMouth(.027,-.046,.088),lower=restMouth(.027,-.050,.088);
 assert(upper[0]<-.004&&lower[0]<-.004);
 assert(Math.abs(upper[0]-lower[0])<.00030);
});

test('soft nose tip retracts and paired wings widen without affecting mouth or sockets',()=>{
 for(const p of [[.0308,.011,.071],[0,-.049,.096],[.016,-.105,.038]])assert.deepEqual(nasalCartilage(...p),[0,0,0]);
 assert(nasalCartilage(0,-.010,.111)[2]<-.004);
 assert(nasalCartilage(.014,-.022,.097)[0]>.0015);
 assert(nasalCartilage(-.014,-.022,.097)[0]<-.0015);
});
