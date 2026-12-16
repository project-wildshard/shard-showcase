import * as T from 'three';

// Large, distant silhouette behind the approach. This dressing sits on the
// existing back wall: it creates no collision, changes no arena geometry,
// and supplies no game cues of its own.
export function addExecutionerMeltBay(stage){
 const bay=new T.Group();bay.name='Closed iron melt bay';bay.position.set(-4.77,0,-9.55);stage.add(bay);
 const iron=new T.MeshStandardMaterial({color:0x262d30,metalness:.64,roughness:.56});
 const lip=new T.MeshStandardMaterial({color:0x62554a,metalness:.64,roughness:.49});
 const ledge=new T.MeshStandardMaterial({color:0x433933,metalness:.34,roughness:.72});
 const bolt=new T.MeshStandardMaterial({color:0x77634e,metalness:.73,roughness:.45});
 const dark=new T.MeshStandardMaterial({color:0x130f0d,roughness:.75});
 const glow=new T.MeshStandardMaterial({color:0x503223,emissive:0x9b2b04,emissiveIntensity:.3,roughness:.77});
 const weld=new T.MeshStandardMaterial({color:0x673e25,emissive:0xca4e0f,emissiveIntensity:.27,roughness:.86});
 const box=new T.BoxGeometry(1,1,1), cylinders=new T.CylinderGeometry(1,1,1,14);
 const regular=new T.Object3D();
 const batch=(geometry,material,parts)=>{
  const mesh=new T.InstancedMesh(geometry,material,parts.length);
  for(const [i,[x,y,z,w,h,d,angle=0]] of parts.entries()){
   regular.position.set(x,y,z);regular.scale.set(w,h,d);regular.rotation.set(0,0,angle);regular.updateMatrix();
   mesh.setMatrixAt(i,regular.matrix);
  }
  bay.add(mesh);
  return mesh;
 };
 const plane=new T.Mesh(box,dark);plane.position.set(0,1.61,-.037);plane.scale.set(3.16,2.94,.07);bay.add(plane);
 const liner=new T.Mesh(box,glow);liner.position.set(0,1.14,.004);liner.scale.set(2.69,1.83,.023);bay.add(liner);
 const rack=[],steel=[],edged=[],burned=[],bolts=[];
 for(const side of [-1,1]){
  const x=side*1.65;
  steel.push([x,1.58,.091,.34,3.13,.27],[side*1.29,1.31,.131,.15,2.59,.13]);
  edged.push([side*1.51,1.52,.22,.051,2.97,.046]);
  for(let k=0;k<6;k++){
   const y=.29+.44*k;
   bolts.push([x,y,.248,.045,.041,.045]);
   rack.push([side*(1.37+.009*k),y,.15,.34,.026,.07]);
  }
 }
 for(let i=0;i<15;i++){
  const x=(i-7)*.179;
  const lift=.51*Math.sqrt(Math.max(0,1-(x/1.47)**2));
  steel.push([x,1.41+lift*.23,.051,.121,2.36+lift,.046]);
  burned.push([x+.064,1.38+lift*.20,.073,.014,2.09+lift*.72,.020]);
  if(i%5===1)edged.push([x,1.48,.083,.06,2.20,.023]);
 }
 // Arch spring is high and recessed, so the scene reads industrial rather
 // than as another chunk standing in the gameplay lane.
 for(let j=0;j<17;j++){
  const a=j*Math.PI/16;
  const x=1.54*Math.cos(a),y=2.53+.68*Math.sin(a);
  const angle=Math.atan2(.68*Math.cos(a),-1.54*Math.sin(a));
  steel.push([x,y,.112,.25,.222,.22,angle]);
  edged.push([x*.976,y-.02,.230,.19,.038,.043,angle]);
  if(j%4===0)bolts.push([x,y,.251,.039,.040,.039]);
 }
 rack.push([0,.105,.13,3.59,.2,.25],[0,2.42,.152,3.30,.103,.20],[0,1.13,.12,2.68,.104,.19]);
 batch(box,ledge,rack);batch(box,iron,steel);batch(box,lip,edged);batch(box,weld,burned);
 const nails=batch(cylinders,bolt,bolts);nails.rotation.x=0;
 const vents=[];
 for(const side of [-1,1]){
  vents.push([side*1.78,3.63,.082,.123,.89,.14],[side*1.78,3.25,.068,.16,.06,.16]);
 }
 batch(cylinders,iron,vents);
 return bay;
}
