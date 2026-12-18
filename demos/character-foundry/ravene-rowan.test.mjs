import test from 'node:test';
import assert from 'node:assert/strict';
import {rowanCage} from './ravene-rowan.mjs';
import {CHARACTER_STYLES} from './appearance.mjs';
test('Rowan is an optional Ravene face with unchanged costume, eye, tone and groom preset',()=>{
 const {RaveneVelvet:base,RaveneRowan:trial}=CHARACTER_STYLES;
 for(const k of ['body','hair','tier','eyes','ensemble','boots','tone','hue'])assert.equal(trial[k],base[k]);
 assert.equal(trial.face,'Rowan');
});
test('Rowan adds lower jaw volume, with near-zero displacement at eye and neck attachments',()=>{
 const at=[.049,-.061,.055],j=rowanCage([.042,-.061,.055],...at);
 assert.ok(j[0]>.050);
 for(const site of [[.0308,.01126,.073],[.048,-.110,.043]])assert.ok(Math.hypot(...rowanCage(site,...site).map((x,i)=>x-site[i]))<.0006);
});
