import assert from 'node:assert/strict';
import {test} from 'node:test';
import * as T from 'three';
import {buildFurnaceExecutioner} from './executioner-furnace-body.mjs';

test('procedural body replaces the visible asset and follows the bind joints',()=>{
 const scene=new T.Group();
 for(const label of ['head','neck','chest','pelvis','apron','upperL','foreL','handL','thighL','shinL','footL','upperR','foreR','handR','thighR','shinR','footR']){
  const node=new T.Group();node.name=label;scene.add(node);
 }
 const legacy=new T.Mesh(new T.BoxGeometry(),new T.MeshStandardMaterial()); scene.add(legacy);
 const body=buildFurnaceExecutioner(scene);
 assert.equal(legacy.visible,false);
 const brow=scene.getObjectByName('One-piece ash enamel visor with a split score'), shoulder=scene.getObjectByName('Domed iron shoulder hood');
 const shutter=scene.getObjectByName('Furnace louver 1'), hot=scene.getObjectByName('Recessed live furnace slit');
 assert.equal(brow.parent.parent.name,'head');assert.equal(shoulder.parent.parent.name,'upperL');assert.equal(shutter.parent.parent.name,'upperL');
 const closed=shutter.quaternion.clone();const headBone=scene.getObjectByName('head'),h=brow.parent;
 const figureFinger=scene.getObjectByName('Gauntlet digit L1');const grip=figureFinger.quaternion.clone();
 const sparks=scene.getObjectByName('Released furnace scale');assert.equal(sparks.visible,false);
 const mantle=scene.getObjectByName('Crimson mourning mantle');
 assert.equal(mantle.morphTargetInfluences[0],0);
 body.update(1,1,false,0,.88);
 assert.equal(sparks.visible,true);assert(figureFinger.quaternion.angleTo(grip)>.53);assert(Math.abs(h.rotation.x)>.02);assert.deepEqual(headBone.rotation.toArray().slice(0,3),[0,0,0]);
 assert(shutter.quaternion.angleTo(closed)>.7);assert(hot.material.emissiveIntensity>1);assert(mantle.morphTargetInfluences[0]>.7);
 body.update(0,0,true,0,0);
 assert.equal(sparks.visible,false);assert(figureFinger.quaternion.angleTo(grip)<1e-6);assert.equal(Math.abs(h.rotation.x),0);
 assert(shutter.quaternion.angleTo(closed)<1e-6);assert(hot.material.emissiveIntensity<.02);assert.equal(mantle.morphTargetInfluences[0],0);
});

test('clinker trap deploys three distinct leaves and closes fully on defeat',()=>{
 const scene=new T.Group();
 for(const label of ['head','neck','chest','pelvis','apron','upperL','foreL','handL','thighL','shinL','footL','upperR','foreR','handR','thighR','shinR','footR']){
  const n=new T.Group();n.name=label;scene.add(n);
 }
 const body=buildFurnaceExecutioner(scene);
 const leaves=[0,1,2].map(i=>scene.getObjectByName('Furnace louver '+i));
 const bind=leaves.map(leaf=>leaf.quaternion.clone());
 const span=()=>leaves.map((leaf,i)=>leaf.quaternion.angleTo(bind[i]));
 body.update(.42,.2,false,0,.66);
 const early=span();
 assert(early[0]>.55&&early[2]<.14,'crest leads the smaller, slower lower leaf');
 body.update(1,.75,false,0,1.12);
 const deployed=span();
 assert(deployed[0]>1.2&&deployed[1]>.9&&deployed[2]>.6);
 assert(deployed[0]-deployed[2]>.59,'silhouette fans out, not a shared flap');
 body.update(1,.75,true,0,1.12);
 assert(span().every(n=>n<1e-6),'defeat closes every leaf on the same frame');
});

test('the draped hood frames the brow without masking the central face',()=>{
 const scene=new T.Group();
 for(const label of ['head','neck','chest','pelvis','apron','upperL','foreL','handL','thighL','shinL','footL','upperR','foreR','handR','thighR','shinR','footR']){
  const n=new T.Group();n.name=label;scene.add(n);
 }
 buildFurnaceExecutioner(scene);
 scene.updateWorldMatrix(true,true);
 const only=[scene.getObjectByName('One-piece ash enamel visor with a split score'),scene.getObjectByName('Continuous rolled face of the cowl'),scene.getObjectByName('Tailored swept furnace hood')];
 const first=(x,y)=>new T.Raycaster(new T.Vector3(x,y,.6),new T.Vector3(0,0,-1)).intersectObjects(only)[0]?.object;
 assert.equal(first(0,1.865)?.name,'One-piece ash enamel visor with a split score');
 assert.equal(first(.12,1.852)?.name,'Continuous rolled face of the cowl');
 assert.equal(first(-.12,1.852)?.name,'Continuous rolled face of the cowl');
});

test('the loose cape meets the floor without sinking or shifting the combat rig',()=>{
 const scene=new T.Group();
 for(const label of ['head','neck','chest','pelvis','apron','upperL','foreL','handL','thighL','shinL','footL','upperR','foreR','handR','thighR','shinR','footR']){
  const n=new T.Group();n.name=label;scene.add(n);
 }
 const body=buildFurnaceExecutioner(scene), chest=scene.getObjectByName('chest');
 const fabric=scene.getObjectByName('Crimson mourning mantle');
 const vertices=fabric.geometry.attributes.position;
 const minimum=()=>{
  const pos=new T.Vector3();
  fabric.updateWorldMatrix(true,false);
  let low=Infinity;
  for(let i=0;i<vertices.count;i++)low=Math.min(low,pos.fromBufferAttribute(vertices,i).applyMatrix4(fabric.matrixWorld).y);
  return low;
 };
 const neutral=minimum();
 chest.position.y=-neutral-.15;
 assert(minimum()<-.14);
 body.update(0,0,true);
 assert(minimum()>.011);
 assert.equal(chest.position.y,-neutral-.15);
 chest.position.y=0;
 body.update(0,0,false);
 assert(Math.abs(minimum()-neutral)<1e-6);
});

test('the moving covered sleeve clears the cape without rewriting a bone or losing the rest fit',()=>{
 const scene=new T.Group();
 for(const label of ['head','neck','chest','pelvis','apron','upperL','foreL','handL','thighL','shinL','footL','upperR','foreR','handR','thighR','shinR','footR']){
  const n=new T.Group();n.name=label;scene.add(n);
 }
 const body=buildFurnaceExecutioner(scene);
 const sleeve=scene.getObjectByName('upperR');
 const cape=scene.getObjectByName('Crimson mourning mantle');
 const attr=cape.geometry.attributes.position;
 body.update(0,0,false);
 const neutral=attr.array.slice();
 sleeve.position.set(-.043,.023,.014);
 body.update(0,0,false);
 const changed=attr.array.some((n,i)=>Math.abs(n-neutral[i])>.009);
 assert(changed,'the cape must react to the actual elbow pose');
 assert.deepEqual(sleeve.position.toArray(),[-.043,.023,.014]);
 sleeve.position.set(0,0,0);
 body.update(0,0,false);
 assert(attr.array.every((n,i)=>Math.abs(n-neutral[i])<1e-6));
});

test('the closer-cut apron follows an advancing knee and rests off the floor',()=>{
 const scene=new T.Group();
 for(const label of ['head','neck','chest','pelvis','apron','upperL','foreL','handL','thighL','shinL','footL','upperR','foreR','handR','thighR','shinR','footR']){
  const n=new T.Group();n.name=label;scene.add(n);
 }
 const body=buildFurnaceExecutioner(scene), apron=scene.getObjectByName('Oxblood single cut front apron');
 const shin=scene.getObjectByName('shinR'), knee=shin.position;
 const geom=apron.geometry.attributes.position;
 body.update(0,0,false);
 const rest=geom.array.slice();
 knee.z=.194;
 body.update(0,0,false);
 const advance=geom.array.some((value,i)=>i%3===2&&value-rest[i]>.025);
 assert(advance,'the cloth gives way ahead of the fitted moving knee');
 assert(Math.abs(knee.z-.194)<1e-8);
 knee.z=0;
 body.update(0,0,false);
 assert(geom.array.every((v,i)=>Math.abs(v-rest[i])<1e-7));
 scene.getObjectByName('apron').position.y=-.64;
 body.update(0,0,true);
 const world=new T.Vector3();
 apron.updateWorldMatrix(true,false);
 for(let i=0;i<geom.count;i++){
  world.fromBufferAttribute(geom,i).applyMatrix4(apron.matrixWorld);
  assert(world.y>=.00897,'fallen apron has no cloth vertices underground');
 }
});

test('Bellows leads with its furnace shoulder and relaxes to the original stance',()=>{
 const scene=new T.Group();
 for(const label of ['head','neck','chest','pelvis','apron','upperL','foreL','handL','thighL','shinL','footL','upperR','foreR','handR','thighR','shinR','footR']){
  const n=new T.Group();n.name=label;scene.add(n);
 }
 const body=buildFurnaceExecutioner(scene);
 const load=scene.getObjectByName('Pressure visual pivot upperL');
 const breast=scene.getObjectByName('Pressure visual pivot chest');
 const original=scene.getObjectByName('upperL');
 body.update(.96,.7,false,0,.8);
 assert(load.rotation.y<-.16&&breast.rotation.y>.15);
 body.update(.96,1,false,0,1.24);
 assert(breast.position.z>.031&&load.rotation.z<-.09);
 body.update(0,0,false,0,1.87);
 assert(load.quaternion.equals(new T.Quaternion()));
 assert.equal(breast.position.lengthSq(),0);
 assert(original.quaternion.equals(new T.Quaternion()));
});

test('the fitted leather harness stays in front of the dished casting',()=>{
 const scene=new T.Group();
 for(const label of ['head','neck','chest','pelvis','apron','upperL','foreL','handL','thighL','shinL','footL','upperR','foreR','handR','thighR','shinR','footR']){
  const n=new T.Group();n.name=label;scene.add(n);
 }
 buildFurnaceExecutioner(scene);
 scene.updateWorldMatrix(true,true);
 const strap=scene.getObjectByName('Wool bib fitted from the fitted shoulder to the waist');
 const casting=scene.getObjectByName('Drawn and dished chest casting');
 const vertices=strap.geometry.attributes.position;
 for(const j of [4,9,14,19,23]){
  const n=34*j+17;
  const origin=new T.Vector3(vertices.getX(n),vertices.getY(n),.7);
  const hit=new T.Raycaster(origin,new T.Vector3(0,0,-1)).intersectObjects([strap,casting])[0];
  assert.equal(hit?.object,strap,'the fitted diagonal wool must clear the actual face of the iron');
 }
});

test('the eye recess interrupts the mask and three tapered windows read above the jaw',()=>{
 const scene=new T.Group();
 for(const label of ['head','neck','chest','pelvis','apron','upperL','foreL','handL','thighL','shinL','footL','upperR','foreR','handR','thighR','shinR','footR']){
  const n=new T.Group();n.name=label;scene.add(n);
 }
 buildFurnaceExecutioner(scene);
 scene.updateWorldMatrix(true,true);
 const names=['Deep dark swept intake window','Blackened cheek and jaw shell',
  'Full depth inside the visor slit','One-piece ash enamel visor with a split score'];
 const parts=[];
 scene.traverse(o=>{if(names.includes(o.name))parts.push(o);});
 const vents=parts.filter(o=>o.name===names[0]);
 assert.equal(vents.length,3);
 const first=(x,y)=>new T.Raycaster(new T.Vector3(x,y,.7),new T.Vector3(0,0,-1)).intersectObjects(parts)[0];
 for(const vent of vents){
  const v=vent.geometry.attributes.position, sample=29*3+14;
  assert.equal(first(v.getX(sample),v.getY(sample))?.object,vent,'each window overlays the actual iron surface');
 }
 assert.equal(first(0,1.797)?.object.name,names[2],'vision slit is visibly distinct from the brow and jaw');
 assert(first(0,1.797).point.z<first(0,1.831).point.z-.012,'slit is actually recessed behind enamel');

});

test('the closed shoulder remains beside the visor and has a cutout silhouette',()=>{
 const scene=new T.Group();
 for(const label of ['head','neck','chest','pelvis','apron','upperL','foreL','handL','thighL','shinL','footL','upperR','foreR','handR','thighR','shinR','footR']){
  const n=new T.Group();n.name=label;scene.add(n);
 }
 buildFurnaceExecutioner(scene);
 const shoulder=scene.getObjectByName('Domed iron shoulder hood').geometry;
 shoulder.computeBoundingBox();
 assert(shoulder.boundingBox.max.y<1.835);
 assert(shoulder.boundingBox.min.x>.21);
 assert(shoulder.boundingBox.max.y-shoulder.boundingBox.min.y>.27);
 const verts=shoulder.attributes.position;
 const ring=[...Array(45)].map((a,i)=>verts.getZ(24*45+i));
 const height=i=>verts.getY(24*45+i);
 assert(Math.max(...ring)-Math.min(...ring)>.05,'shoulder crest should not pinch to a point');
 assert(height(10)-height(21)>.09,'the split crest breaks the rounded outline');
});

test('the optional joint batches preserve the mesh budget and leave live geometry separate',()=>{
 const scene=new T.Group();
 for(const label of ['head','neck','chest','pelvis','apron','upperL','foreL','handL','thighL','shinL','footL','upperR','foreR','handR','thighR','shinR','footR']){
  const n=new T.Group();n.name=label;
  n.position.set(Math.sin(label.length)*.14,Math.cos(label.length)*.07,-.09);
  n.rotation.y=label.length*.078;scene.add(n);
 }
 const body=buildFurnaceExecutioner(scene,{batch:true});
 const {removed,batches}=body.drawGroups;
 assert(removed>35&&batches>9,JSON.stringify(body.drawGroups));
 scene.updateWorldMatrix(true,true);
 const originals=[],merged=[];
 scene.traverse(o=>{
  if(o.name==='Furnace rigid joint batch')merged.push(o);
  else if(o.isMesh&&!o.visible)originals.push(o);
 });
 assert.equal(originals.length-merged.length,removed);
 const count=objects=>objects.reduce((n,o)=>n+o.geometry.index.count,0);
 assert.equal(count(merged),count(originals),'triangle and contact silhouettes are retained');
 const byId=new Map(originals.map(o=>[o.uuid,o]));
 const x=new T.Vector3(),y=new T.Vector3(),nx=new T.Vector3(),ny=new T.Vector3();
 const normalA=new T.Matrix3(),normalB=new T.Matrix3();let positionError=0,normalError=0;
 for(const batch of merged){
  const bg=batch.geometry.attributes;
  let at=0;normalA.getNormalMatrix(batch.matrixWorld);
  for(const uuid of batch.userData.sourceParts){
   const input=byId.get(uuid),ig=input.geometry.attributes;normalB.getNormalMatrix(input.matrixWorld);
   for(let i=0;i<ig.position.count;i++,at++){
    x.fromBufferAttribute(bg.position,at).applyMatrix4(batch.matrixWorld);
    y.fromBufferAttribute(ig.position,i).applyMatrix4(input.matrixWorld);
    nx.fromBufferAttribute(bg.normal,at).applyNormalMatrix(normalA);
    ny.fromBufferAttribute(ig.normal,i).applyNormalMatrix(normalB);
    positionError=Math.max(positionError,x.distanceTo(y));normalError=Math.max(normalError,nx.distanceTo(ny));
    assert(x.fromBufferAttribute(bg.forgeRest,at).equals(y.fromBufferAttribute(ig.forgeRest,i)),'rest shade must be exactly preserved');
   }
  }
  assert.equal(at,bg.position.count);
 }
 assert(positionError<2e-6,'render surfaces align within two micrometers: '+positionError);
 assert(normalError<2e-6,'render normals stay aligned: '+normalError);
 const cape=scene.getObjectByName('Crimson mourning mantle'),apron=scene.getObjectByName('Oxblood single cut front apron');
 assert(cape.visible&&apron.visible);
 assert.equal(cape.morphTargetInfluences[0],0);
 body.update(1,1,false,0,.9);
 assert(cape.morphTargetInfluences[0]>.7);
 assert(scene.getObjectByName('Furnace louver 0').children.some(m=>m.name==='Furnace rigid joint batch'||m.visible));
});

test('the furnace thigh reads as three overlapping courses with leather on the other side',()=>{
 const scene=new T.Group();
 for(const label of ['head','neck','chest','pelvis','apron','upperL','foreL','handL','thighL','shinL','footL','upperR','foreR','handR','thighR','shinR','footR']){
  const node=new T.Group();node.name=label;scene.add(node);
 }
 buildFurnaceExecutioner(scene);
 const thigh=scene.getObjectByName('thighL'), other=scene.getObjectByName('thighR');
 const pieces=Array.from({length:3},(_,i)=>scene.getObjectByName('Drawn and overlapping cuisse course '+i));
 const stats=pieces.map((part,i)=>{
  assert.equal(part.parent,thigh);
  assert.equal(scene.getObjectByName('Dark inward return at the cuisse rim '+i).parent,thigh);
  part.geometry.computeBoundingBox();
  return part.geometry.boundingBox;
 });
 assert.equal(scene.getObjectByName('Leather buckled thigh coat').parent,other);
 for(let i=0;i<stats.length-1;i++){
  assert(stats[i].min.y<stats[i+1].max.y-.01,'each course must tuck under its neighbor');
  assert(stats[i].max.y-stats[i+1].max.y>.07,'all three hems must remain visibly separate');
 }
 assert(stats.every(s=>s.max.x<.275&&s.max.z<.145&&s.min.y>.59),'courses stay inside the moving apron envelope');
});
