import {Vector3} from 'three';

// Spare the cloth, copper and visor. Keep the bright line on actual plate
// bands and worked ridges, rather than sprinkling noise on the whole actor.
const parts=[
 [/pauldron|articulated.?lame/i,1],
 [/^Cuirass/i,2],
 [/vambrace|tasset|thigh.?lames/i,3],
 [/^Rounded.?knee.?cop|^Shin.*sabaton/i,4],
];
export function temperedPlateFor(mesh, authored=false){
 if(!mesh?.isMesh || !mesh.material?.isMeshStandardMaterial ||
    !/(charcoal steel|quenched steel|temper-blue hip shell)/i.test(mesh.material.name))return null;
 const role=parts.find(([rx])=>rx.test(mesh.name))?.[1];
 if(!role)return null;
 mesh.geometry.computeBoundingBox();
 const min=mesh.geometry.boundingBox.min.clone();
 const span=mesh.geometry.boundingBox.getSize(new Vector3());
 if(!(Math.min(span.x,span.y,span.z)>1e-4))return null;
 return {role,min,span,authored:authored&&mesh.geometry.hasAttribute('_wsc_rim_weight')};
}
