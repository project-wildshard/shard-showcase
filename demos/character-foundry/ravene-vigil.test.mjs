import test from 'node:test';
import assert from 'node:assert/strict';
import {Vector3} from 'three';
import {raveneTorso,raveneThigh,RAVENE_BODY,RAVENE_VIGIL} from './ravene-figure.mjs';
import {CHARACTER_STYLES} from './appearance.mjs';
import {encodeLoadout,decodeLoadout} from './loadout.mjs';
test('High Vigil body keeps Night Witness face, hair and equipment while varying authored contours',()=>{
 const {body,face,hair,ensemble,boots,tone,eyes,hue,facialHair}=CHARACTER_STYLES.RaveneVigil;
 for(const key of ['face','hair','ensemble','boots'])assert.equal(CHARACTER_STYLES.RaveneWitness[key],CHARACTER_STYLES.RaveneVigil[key]);
 assert(RAVENE_VIGIL.height-RAVENE_BODY.height>.062);
 assert(RAVENE_VIGIL.hip>RAVENE_BODY.hip&&RAVENE_VIGIL.chest<RAVENE_BODY.chest);
 const dh=raveneTorso(.122,.065,.056,true,true)[0]-raveneTorso(.122,.065,.056,true,false)[0];
 const dx=raveneTorso(.069,.241,.093,true,true)[2]-raveneTorso(.069,.241,.093,true,false)[2];
 assert(dh>.004&&dx<-.004);
 const thigh=new Vector3(.052,-.276,.052);
 assert(raveneThigh(thigh.clone(),1,1,true).x<raveneThigh(thigh.clone(),1,1).x-.004);
 const loadout={body,face,hair,tone,eyes,hue,facialHair,kit:{robe:ensemble,boots}};
 assert.deepEqual(decodeLoadout(encodeLoadout(loadout)),loadout);
});
