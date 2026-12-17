import test from 'node:test';
import assert from 'node:assert/strict';
import {fittedFieldShell} from './fitted-field-shell.mjs';

test('structured chest ease bridges a local hollow without adding side or back bulk',()=>{
 const body={hip:.16,depth:1,feminine:true};
 const profile=t=>.124+.041*Math.exp(-((Math.abs(t)-.535)**2)/.026);
 const plain=fittedFieldShell(1,body,profile);
 const fitted=fittedFieldShell(1,body,profile,.27,{chestBridge:true});
 const z=(shell,u,v)=>shell(u,v)[2];
 const added=z(fitted,.5,.76)-z(plain,.5,.76);
 assert.ok(added>.012&&added<.023, 'add only modest ease at chest center');
 assert.deepEqual(fitted(.75,.76),plain(.75,.76));
 assert.deepEqual(fitted(0,.76),plain(0,.76));
 assert.deepEqual(fitted(.5,.17),plain(.5,.17));
 const male={...body,feminine:false};
 assert.deepEqual(fittedFieldShell(1,male,profile,.27,{chestBridge:true})(.5,.76),fittedFieldShell(1,male,profile)(.5,.76));
});
