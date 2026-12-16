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
 assert(early[0]>.55&&early[2]<.15,'crest leads the smaller, slower lower leaf');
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

test('the leather harness stays in front of the dished casting',()=>{
 const scene=new T.Group();
 for(const label of ['head','neck','chest','pelvis','apron','upperL','foreL','handL','thighL','shinL','footL','upperR','foreR','handR','thighR','shinR','footR']){
  const n=new T.Group();n.name=label;scene.add(n);
 }
 buildFurnaceExecutioner(scene);
 scene.updateWorldMatrix(true,true);
 const strap=scene.getObjectByName('Russet leather cross harness');
 const casting=scene.getObjectByName('Drawn and dished chest casting');
 const vertices=strap.geometry.attributes.position;
 for(const j of [4,9,14,19,23])for(const i of [4,17,29]){
  const n=34*j+i;
  const origin=new T.Vector3(vertices.getX(n),vertices.getY(n),.7);
  const hit=new T.Raycaster(origin,new T.Vector3(0,0,-1)).intersectObjects([strap,casting])[0];
  assert.equal(hit?.object,strap,'both stitched edges and the center of the harness must clear the iron');
 }
 const stitch=scene.getObjectByName('Inset lockstitch on the breast harness');
 assert(stitch?.parent===strap.parent);
 assert(stitch.geometry.attributes.position.count>200,'lockstitch should stay part of the strap, not the metal');
});

test('the eye recess interrupts the mask and three tapered channels pierce the forged jaw',()=>{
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
  const v=vent.geometry.attributes.position, sample=29*11+14;
  assert.equal(first(v.getX(sample),v.getY(sample))?.object,vent,'a real opening must expose the recessed intake instead of solid iron');
  const below=first(v.getX(sample)+.009,v.getY(sample));
  assert.equal(below?.object.name,'Blackened cheek and jaw shell','a forged rib separates each window from the next');
  assert(below.point.z-v.getZ(sample)>.012,'the dark interior must not be painted onto the face');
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
  else if(o.isMesh&&!o.visible&&!o.name.startsWith('Furnace scale inside the relief cavity')&&o.name!=='Telescoping crest carrier')originals.push(o);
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

test('the fitted chest exposes quilted body and a peaked floating belly gusset',()=>{
 const scene=new T.Group();
 for(const label of ['head','neck','chest','pelvis','apron','upperL','foreL','handL','thighL','shinL','footL','upperR','foreR','handR','thighR','shinR','footR']){
  const n=new T.Group();n.name=label;scene.add(n);
 }
 buildFurnaceExecutioner(scene);
 scene.updateWorldMatrix(true,true);
 const wool=scene.getObjectByName('Bias-quilted fitted undercoat');
 const gusset=scene.getObjectByName('Peaked floating belly gusset');
 const shell=scene.getObjectByName('Drawn and dished chest casting');
 assert(wool&&gusset&&shell);
 assert.equal(wool.parent,shell.parent);assert.equal(gusset.parent,shell.parent);
 const upper=gusset.geometry.attributes.position;
 const at=i=>upper.getY(i+17*35);
 assert(at(12)-Math.max(at(0),at(34))>.055,'the flared waist divider keeps a rising point');
 const surface=wool.geometry.attributes.position;
 let depth=0;
 for(let i=4;i<62;i++)depth=Math.max(depth,Math.abs(surface.getZ(29*66+i)-surface.getZ(29*66+i+1)));
 assert(depth>.006&&depth<.026,'quilt keeps raised folds without spiking out of its envelope');
});

test('the hood falls with the head at its top and stays near the chest at its hems',()=>{
 const scene=new T.Group();
 for(const label of ['head','neck','chest','pelvis','apron','upperL','foreL','handL','thighL','shinL','footL','upperR','foreR','handR','thighR','shinR','footR']){
  const n=new T.Group();n.name=label;scene.add(n);
 }
 const body=buildFurnaceExecutioner(scene,{batch:true});
 const cloth=scene.getObjectByName('Hanging shaped cowl panel 1'),brow=scene.getObjectByName('head');
 assert(cloth.visible);
 const pick=i=>new T.Vector3().fromBufferAttribute(cloth.geometry.attributes.position,i).applyMatrix4(cloth.matrixWorld);
 body.update(0,0,false);const top=pick(13),bottom=pick(25*27+13);
 brow.rotation.y=.27;body.update(0,0,false);
 assert(top.distanceTo(pick(13))>.035);
 assert(bottom.distanceTo(pick(25*27+13))<.009);
 assert.equal(brow.rotation.y,.27);
 brow.rotation.y=0;body.update(0,0,true);
 assert(bottom.distanceTo(pick(25*27+13))<1e-6);
});

test('the nested cast ribs travel with separate shutters and park on defeat',()=>{
 const scene=new T.Group();
 for(const label of ['head','neck','chest','pelvis','apron','upperL','foreL','handL','thighL','shinL','footL','upperR','foreR','handR','thighR','shinR','footR']){
  const n=new T.Group();n.name=label;scene.add(n);
 }
 const body=buildFurnaceExecutioner(scene,{batch:true});
 const rib=Array.from({length:3},(_,n)=>scene.getObjectByName('Nested split cast rib '+n));
 const closedCenters=rib.map(r=>r.parent.position.clone());
 const closed=rib.map((r,i)=>{
  assert.equal(r.parent.name,'Furnace louver '+i);
  assert(r.visible||r.parent.children.some(o=>o.visible&&o.userData.sourceParts?.includes(r.uuid)));
  return r.parent.quaternion.clone();
 });
 const travels=()=>rib.map((r,i)=>r.parent.quaternion.angleTo(closed[i]));
 body.update(1,.8,false,0,1.12);
 const fan=travels();
 assert(fan[0]>1.44&&fan[1]>1.06&&fan[2]>.70);
 assert(fan[0]-fan[2]>.73);
 const extension=rib.map((r,i)=>r.parent.position.clone().sub(closedCenters[i]));
 assert(extension[0].y-extension[1].y>.048&&extension[1].y-extension[2].y>.032,'The top, middle, and lower leaves spread to make gaps without relying on glow');
 body.update(0,0,true);
 assert(travels().every(r=>r<1e-6));
 assert(rib.every((r,i)=>r.parent.position.distanceTo(closedCenters[i])<1e-7));
});

test('the lasted boot remains at the plant height with a broad toe box and narrow heel',()=>{
 const scene=new T.Group();
 for(const label of ['head','neck','chest','pelvis','apron','upperL','foreL','handL','thighL','shinL','footL','upperR','foreR','handR','thighR','shinR','footR']){
  const joint=new T.Group();joint.name=label;scene.add(joint);
 }
 buildFurnaceExecutioner(scene);
 for(const side of ['L','R']){
  const foot=scene.getObjectByName('foot'+side);
  const welt=foot.getObjectByName('Low resoled work boot welt');
  const positions=welt.geometry.attributes.position;
  const width=(z0,z1)=>{
   let min=Infinity,max=-Infinity;
   for(let i=0;i<44;i++){
    const z=positions.getZ(i);
    if(z<z0||z>z1)continue;
    const x=positions.getX(i);min=Math.min(min,x);max=Math.max(max,x);
   }
   return max-min;
  };
  welt.geometry.computeBoundingBox();
  assert(Math.abs(welt.geometry.boundingBox.min.y-.014)<.0001,'plant floor matches the previous outsole');
  assert(width(.108,.165)>width(-.088,-.041)+.01,'toe box should carry a wider last than the heel');
  assert(foot.getObjectByName('Brushed low-profile toe thimble'),'toe cover is separately fitted');
 }
});

test('the rear cuirass and harness cover the undercoat without floating into the cape',()=>{
 const scene=new T.Group();
 for(const label of ['head','neck','chest','pelvis','apron','upperL','foreL','handL','thighL','shinL','footL','upperR','foreR','handR','thighR','shinR','footR']){
  const joint=new T.Group();joint.name=label;scene.add(joint);
 }
 buildFurnaceExecutioner(scene);
 scene.updateMatrixWorld(true);
 const plate=scene.getObjectByName('Dished rear cuirass with a raised load spine');
 const wool=scene.getObjectByName('Bias-quilted fitted undercoat');
 const belt=scene.getObjectByName('Rear return of the cross harness');
 const vertices=belt.geometry.attributes.position;
 for(const v of [3,7,13,18,22])for(const u of [3,8,14]){
  const i=18*v+u, x=vertices.getX(i), y=vertices.getY(i), z=vertices.getZ(i);
  const cast=new T.Raycaster(new T.Vector3(x,y,-.65),new T.Vector3(0,0,1));
  const hit=cast.intersectObjects([plate,wool])[0];
  assert.equal(hit?.object,plate,'steel must sit over the wool at the load points');
  assert(hit.point.z-z>.005&&hit.point.z-z<.027,'allow leather thickness, not an air gap');
 }
 const panel=scene.getObjectByName('Crimson tapered rear waist fly');
 const cloth=panel.geometry.attributes.position;
 const at=i=>cloth.getY(i);
 assert(at(0)<1.09,'rear waist panel begins at its belt holster rather than mid-back');
 assert(Math.min(...Array.from({length:26},(_,i)=>at(24*26+i)))>.34);
 const delta=panel.geometry.morphAttributes.position[0];
 const d=i=>Math.hypot(delta.getX(i),delta.getY(i),delta.getZ(i));
 assert(Array.from({length:26},(_,i)=>d(i)).every(n=>n<1e-6),'belt attachment must not float off the cinch');
 assert(Math.max(...Array.from({length:26},(_,i)=>d(24*26+i)))>.09,'the hem still trails the motion');
});

test('steam warns before release and clears without altering the native ring',()=>{
 const scene=new T.Group();
 for(const label of ['head','neck','chest','pelvis','apron','upperL','foreL','handL','thighL','shinL','footL','upperR','foreR','handR','thighR','shinR','footR']){
  const joint=new T.Group();joint.name=label;scene.add(joint);
 }
 const body=buildFurnaceExecutioner(scene,{batch:true});
 const mist=scene.getObjectByName('Three seams breathing furnace steam');
 assert.equal(mist.parent.name,'Pressure visual pivot upperL');
 body.update(0,0,false,0,.40);
 assert(!mist.visible);
 body.update(.51,.23,false,0,.79);
 assert(mist.visible);
 assert(mist.geometry.attributes.puffState.array.some((x,i)=>i%2===0&&x>.10&&x<.65));
 body.update(1,.8,true,0,1.13);
 assert(!mist.visible);
 body.update(0,0,false,0,1.89);
 assert(!mist.visible);
});

test('the flank ribs separate from the breast during Bellows and fully close on defeat',()=>{
 const scene=new T.Group();
 for(const label of ['head','neck','chest','pelvis','apron','upperL','foreL','handL','thighL','shinL','footL','upperR','foreR','handR','thighR','shinR','footR']){
  const joint=new T.Group();joint.name=label;scene.add(joint);
 }
 const body=buildFurnaceExecutioner(scene,{batch:true});
 const leaves=Array.from({length:3},(_,i)=>scene.getObjectByName('Flank relief leaf '+i));
 const scale=Array.from({length:3},(_,i)=>scene.getObjectByName('Furnace scale inside the relief cavity '+i));
 const state=leaves.map(l=>({q:l.quaternion.clone(),p:l.position.clone()}));
 const swing=()=>leaves.map((l,i)=>l.quaternion.angleTo(state[i].q));
 assert(leaves.every(l=>l.parent.name==='Pressure visual pivot chest'));
 scene.updateMatrixWorld(true,true);
 const casting=scene.getObjectByName('Drawn and dished chest casting');
 for(let i=0;i<3;i++){
  const recess=scene.getObjectByName('Dark bed behind the relief leaf '+i);
  const pos=recess.geometry.attributes.position, center=31*4+15;
  const origin=new T.Vector3(pos.getX(center),pos.getY(center),.7);
  const hit=new T.Raycaster(origin,new T.Vector3(0,0,-1)).intersectObjects([casting,recess])[0];
  assert.equal(hit?.object,recess,'a real cutout puts the hot iron behind the surface of the chest');
  const lid=scene.getObjectByName('Curved outer flank rib '+i);
  const closed=new T.Raycaster(origin,new T.Vector3(0,0,-1)).intersectObjects([lid,recess])[0];
  assert.equal(closed?.object,lid,'the shaped idle plate covers the actual recess');
 }
 assert(scale.every(m=>!m.visible));
 body.update(.11,.04,false,0,.575);
 const early=swing();
 assert(early[0]>.40&&early[1]>.19&&early[1]<early[0]-.13&&early[2]<early[1]-.13);
 assert(scale[0].visible&&!scale[1].visible&&!scale[2].visible,'the visible warm pressure travels one rib at a time');
 body.update(.72,.3,false,0,.79);
 assert(swing().every(a=>a>.37));
 assert(scale.every(m=>m.visible));
 body.update(1,.86,false,0,1.13);
 assert(swing().every(a=>a>.685));
 assert(leaves.every((l,i)=>l.position.distanceTo(state[i].p)>.025));
 body.update(1,.86,true,0,1.13);
 assert(swing().every(a=>a<1e-7));
 assert(scale.every(m=>!m.visible));
});

test('the cleft crown belongs to the active upper louver, not the fixed shoulder',()=>{
 const scene=new T.Group();
 for(const label of ['head','neck','chest','pelvis','apron','upperL','foreL','handL','thighL','shinL','footL','upperR','foreR','handR','thighR','shinR','footR']){
  const joint=new T.Group();joint.name=label;scene.add(joint);
 }
 const body=buildFurnaceExecutioner(scene);
 const top=scene.getObjectByName('Furnace louver 0');
 const tines=top.children.filter(o=>o.name==='Swept tine on the opening crest');
 assert.equal(tines.length,2,'the top casting must break into two tips');
 const pt=(o,row,col)=>new T.Vector3().fromBufferAttribute(o.geometry.attributes.position,row*20+col);
 const tips=tines.map(o=>pt(o,18,10));
 assert(tips[0].distanceTo(tips[1])>.095,'the two tips must read separately');
 assert(tips[0].distanceTo(pt(tines[0],0,10))>.17,'upper tip extends the original leaf');
 const sample=()=>{scene.updateMatrixWorld(true);return tines.map((o,i)=>o.localToWorld(tips[i].clone()));};
 const rest=sample();
 body.update(1,.86,false,0,1.13);
 assert(sample().every((p,i)=>p.distanceTo(rest[i])>.125),'both tips move with the attack');
 body.update(1,.86,true,0,1.13);
 assert(sample().every((p,i)=>p.distanceTo(rest[i])<1e-6),'the leaf parks on defeat');
});

test('the lifted crown stays mechanically tied to its two fixed guide ears',()=>{
 const scene=new T.Group();
 for(const label of ['head','neck','chest','pelvis','apron','upperL','foreL','handL','thighL','shinL','footL','upperR','foreR','handR','thighR','shinR','footR']){
  const o=new T.Group();o.name=label;scene.add(o);
 }
 const body=buildFurnaceExecutioner(scene,{batch:true});
 const pivot=scene.getObjectByName('Pressure visual pivot upperL');
 const top=scene.getObjectByName('Furnace louver 0');
 const rods=pivot.children.filter(o=>o.name==='Telescoping crest carrier');
 const ears=pivot.children.filter(o=>o.name==='Fixed shoulder hinge ear');
 assert.equal(rods.length,2);
 assert.equal(ears.length,2);
 const clevises=top.children.filter(o=>o.name==='Pivot ear sunk into the moving crown');
 assert.equal(clevises.length,2);
 const rest=top.position.clone();
 assert(rods.every(o=>!o.visible));
 body.update(1,.86,false,0,1.13);
 assert(top.position.y-rest.y>.19,'the crest rises beyond the idle silhouette');
 for(const [i,o] of rods.entries()){
  assert(o.visible&&o.scale.y>.08&&o.scale.y<.24);
  const tail=new T.Vector3(0,-.5*o.scale.y,0).applyQuaternion(o.quaternion).add(o.position);
  assert(tail.distanceTo(ears[i].position)<1e-6,'the rod sits in the fixed guide');
  const tip=new T.Vector3(0,.5*o.scale.y,0).applyQuaternion(o.quaternion).add(o.position);
  const grip=clevises[i].position.clone().applyQuaternion(top.quaternion).add(top.position);
  assert(tip.distanceTo(grip)<1e-6,'the exposed end meets the clevis on the moving plate');
 }
 body.update(1,.86,true,0,1.13);
 assert(rods.every(o=>!o.visible));
 assert(top.position.distanceTo(rest)<1e-6);
});

test('the active crest rises in the actor frame even when the attack rolls the shoulder',()=>{
 const scene=new T.Group();
 for(const label of ['head','neck','chest','pelvis','apron','upperL','foreL','handL','thighL','shinL','footL','upperR','foreR','handR','thighR','shinR','footR']){
  const o=new T.Group();o.name=label;scene.add(o);
 }
 const visual=buildFurnaceExecutioner(scene);
 const crest=scene.getObjectByName('Furnace louver 0'),arm=scene.getObjectByName('upperL');
 const rest=crest.position.clone();
 for(const [armRoll,yaw] of [[.85,0],[-1.12,2.4],[.05,-1.5]]){
  arm.rotation.z=armRoll;scene.rotation.y=yaw;
  visual.update(1,.86,false,0,1.13);
  const rootSpace=p=>scene.worldToLocal(crest.parent.localToWorld(p));
  const lift=rootSpace(crest.position.clone()).sub(rootSpace(rest.clone()));
  assert(lift.distanceTo(new T.Vector3(.097,.244,-.019))<1e-6,'body-space lift cannot turn into a downward swing');
 }
});
