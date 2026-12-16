import test from 'node:test';
import assert from 'node:assert/strict';
import {sculptVeteran} from './veteran-face.mjs';
const delta=(x,y,z)=>{const out=[x,y,z];sculptVeteran(out,0,x,y,z);return out.map((v,i)=>v-[x,y,z][i]);};
test('veteran head has a model-space ridge and dropped cheek without moving the neck join',()=>{
 const ridge=delta(.004,-.004,.103),cheek=delta(.056,-.040,.077);
 assert(ridge[2]>.0035);
 assert(cheek[1]<-.002 && cheek[2]<-.001);
 assert(Math.abs(delta(.045,-.134,.037)[2])<.00002);
 assert(Math.abs(delta(.04,.031,-.068)[2])<.000001);
 const a=delta(.042,.038,.076),b=delta(-.042,.038,.076);
 assert(Math.abs(a[1]-b[1])>.0003);
});
