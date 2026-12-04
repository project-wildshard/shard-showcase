import * as T from 'three';
import assert from 'node:assert/strict';
import {faceStone} from './footing.mjs';
import {serviceLamp} from './lantern.mjs';
import {planterFoliage} from './leaves.mjs';
import {compileRunoff} from './runoff.mjs';
import {addClerestory} from './frontage.mjs';
import {buildWorkshop} from './workshop.mjs';
import {buildWashArch,washOpening} from './wash-arch.mjs';
import {courtStoneGeometry} from './court-stone.mjs';
import {rookSlateRoof} from './roof-slate.mjs';
const {root:lamp}=serviceLamp();lamp.updateMatrixWorld(true);
const b=new T.Box3().setFromObject(lamp,true);
// All new lamp geometry remains behind the wall and out of pedestrian eye-height.
assert.ok(b.min.x>=-3.85&&b.max.x<=-3.54);
assert.ok(b.min.y>=2.035&&b.max.y<=2.58);
assert.ok(b.min.z>=-5.80&&b.max.z<=-5.29);
let blocks=0;
for(let row=0;row<2;row++)for(let i=0;i<24;i++){
 const group=new T.Group(),x=-7.188+i*.62,y=.151+row*.27,z=.059;
 faceStone(group,.60,.244,.235,x,y,z,row*149+i);
 const a=new T.Box3().setFromObject(group,true),e=.000002;
 assert.ok(a.min.x>=x-.30-e&&a.max.x<=x+.30+e);
 assert.ok(a.min.y>=y-.122-e&&a.max.y<=y+.122+e);
 assert.ok(a.min.z>=z-.1175-e&&a.max.z<=z+.1175+e);
 blocks++;
}
const herbTests=[];
for(const seed of [0,763]){
 const leaf=planterFoliage(seed),g=leaf.geometry;g.computeBoundingBox();
 const leafBox=g.boundingBox,expected=97*32+(seed===0?25:24)*40;
 assert.equal(g.index.count,expected*3);
 assert.equal(g.attributes.position.count,g.attributes.normal.count);
 assert.equal(g.attributes.position.count,g.attributes.color.count);
 assert.ok(leafBox.min.x>=-.43&&leafBox.max.x<=.43&&leafBox.min.z>=-.43&&leafBox.max.z<=.43);
 assert.ok(leafBox.min.y>=-.021&&leafBox.max.y<.31);
 herbTests.push({seed,triangles:expected,bounds:[leafBox.min.toArray(),leafBox.max.toArray()]});
}
const layers=new T.Group();
for(const z of [0,-4.26,4.26]){
 const p=new T.Mesh(new T.PlaneGeometry(45.6,2.53),new T.MeshStandardMaterial());
 p.position.set(.6,.06,z);layers.add(p);
}
const original=layers.children.map(o=>({position:o.position.clone(),geometry:o.geometry,shader:o.material.onBeforeCompile}));
const runoff=compileRunoff({layers});
assert.equal(runoff.additionalDraws,0);
assert.equal(layers.children.length,3);
for(const [i,o] of layers.children.entries()){
 assert.ok(o.position.equals(original[i].position));
 assert.equal(o.geometry,original[i].geometry);
 assert.equal(o.material.onBeforeCompile===original[i].shader,i!==1);
}
const upper=new T.Group();addClerestory(upper);
const upperBox=new T.Box3().setFromObject(upper,true);
assert.ok(upperBox.min.x>=-7.16&&upperBox.max.x<=7.16);
assert.ok(upperBox.min.y>=2.68&&upperBox.max.y<=4.24);
assert.ok(upperBox.min.z>=.017&&upperBox.max.z<=.326);
const room=buildWorkshop(),roomBox=new T.Box3().setFromObject(room,true);
assert.ok(roomBox.min.x>=-1.16&&roomBox.max.x<=1.16);
assert.ok(roomBox.min.z>=-2.25&&roomBox.max.z<=-.30);
assert.ok(roomBox.min.y>=.68&&roomBox.max.y<=2.71);
assert.equal(room.children.filter(x=>x.isMesh).length,7);
assert.equal(room.children.filter(x=>x.isPointLight).length,1);
const moving=buildWorkshop(true), stroke=moving.userData.bellows, animate=moving.userData.animateBellows;
assert.equal(stroke.poses,32);
assert.ok(stroke.angleSpan[1]-stroke.angleSpan[0]>.21);
assert.ok(stroke.swept.maxY<1.57&&stroke.swept.minZ> -1.73&&stroke.swept.maxZ<-.69);
assert.ok(Math.abs(animate(.33)-animate(.33+stroke.period))<1e-12);
const arch=buildWashArch();arch.updateMatrixWorld(true);
const niche=arch.userData.washArch;
assert.equal(niche.dressed,19);
assert.equal(niche.walkable,false);
assert.ok(niche.bounds[0][0]>=-3.41&&niche.bounds[1][0]<-1.19);
assert.ok(niche.bounds[0][2]>-.98&&niche.bounds[1][2]<.41);
const ray=new T.Raycaster(),forward=new T.Vector3(0,0,-1);
function seatAt(x,y){
 ray.set(new T.Vector3(x,y,.70),forward);
 const [hit]=ray.intersectObject(arch,true);
 assert.ok(hit);
 return hit.point.z;
}
const back=seatAt(washOpening.x,1.4);
const jamb=seatAt(washOpening.x+.69,1.4);
const crown=seatAt(washOpening.x,2.51);
assert.ok(back<-.65&&back>-.83);
assert.ok(jamb>.19&&crown>.19);
assert.ok(jamb-back>.90);
const flags=courtStoneGeometry();
const pos=flags.g.attributes.position,norm=flags.g.attributes.normal;
assert.ok(flags.stones>=375&&flags.stones<=425&&flags.g.index.count/3<24500);
let upward=0,faces=0;
for(let i=0;i<pos.count;i++){
 assert.ok(Number.isFinite(pos.getX(i))&&Number.isFinite(pos.getZ(i)));
 assert.ok(pos.getY(i)>.058&&pos.getY(i)<.081);
 assert.ok(norm.getY(i)>-.01);
 if(pos.getY(i)>.066){faces++;if(norm.getY(i)>.70)upward++;}
}
assert.ok(faces>4000&&upward>=faces*.96);
// The new stone mesh is a low visual overlay. None of its points
// enter the location of any of the original drain grille openings.
assert.ok(flags.g.boundingBox.max.z< -3.120);
assert.ok(flags.g.boundingBox.min.x>=-10.65&&flags.g.boundingBox.max.x<=3.38);
const roof=rookSlateRoof(), roofProof=roof.userData.slateRoof;
assert.ok(roofProof.slates>=875&&roofProof.slates<=885);
assert.equal(roofProof.dormers,2);
assert.equal(roofProof.chimneys,1);
assert.ok(roofProof.bounds[0][0]>-7.85&&roofProof.bounds[1][0]<7.85&&roofProof.bounds[0][1]>4.84);
assert.ok(roofProof.bounds[0][2]>-7.02&&roofProof.bounds[1][2]<.90);
assert.ok(roofProof.bounds[1][1]>=7.4&&roofProof.bounds[1][1]<7.47);
assert.equal(roof.children.length,6);
assert.equal(roof.children.find(o=>o.material.name==='Rook roof: slate').castShadow,false);
assert.equal(roof.children.find(o=>o.material.name==='Rook roof: oak').castShadow,true);
const roofTriangles=roof.children.reduce((n,o)=>n+o.geometry.attributes.position.count/3,0);
assert.ok(roofTriangles<=22800);
const volume=x=>[x.min.toArray(),x.max.toArray()];
console.log(JSON.stringify({blocks,lampBounds:volume(b),herbTests,runoff,upper:volume(upperBox),room:volume(roomBox),stroke,washNiche:{...niche,rays:{back,jamb,crown}},flags:{stones:flags.stones,triangles:flags.g.index.count/3,bounds:volume(flags.g.boundingBox),upward},roof:{...roofProof,triangles:roofTriangles}}));
