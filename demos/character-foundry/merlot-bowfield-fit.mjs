import {Group} from 'three';
import {fitMerlotPocket} from './merlot-pocket.mjs';
export const BOWFIELD_POCKET_SWIVEL=-Math.PI*.49;
const HIP_ORIGIN_Z=.015;
export function bowfieldPocketCarrier(pelvis){
 const carrier=new Group(),s=Math.sin(BOWFIELD_POCKET_SWIVEL),c=Math.cos(BOWFIELD_POCKET_SWIVEL);
 carrier.name='Merlot / rear-lateral Bowfield harness';
 carrier.position.set(-HIP_ORIGIN_Z*s,0,HIP_ORIGIN_Z*(1-c));
 carrier.rotation.y=BOWFIELD_POCKET_SWIVEL;
 pelvis.add(carrier);
 return carrier;
}
export function fitBowfieldMerlot(options,builders){
 // Roll the entire suspended geometry around the measured waist centre,
 // then let the existing contact solver fit that rear thigh instead.
 // Bowfield's front two leaves and every other Merlot pairing are unchanged.
 fitMerlotPocket({...options,pelvis:bowfieldPocketCarrier(options.pelvis)},builders);
}
