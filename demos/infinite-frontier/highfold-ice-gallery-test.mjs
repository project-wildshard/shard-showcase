import assert from 'node:assert/strict';
import {MeshStandardMaterial,ShaderLib} from 'three';
import {groundAtWalk,move} from './world.mjs';
import {coatFrontierLithology} from './frontier-lithology.mjs';
import {buildHighfoldIceGallery} from './highfold-ice-gallery.mjs';
import {iceApproach,iceLocal,iceWorld,iceBed,iceFloorFor,icePlayerAllowed,inIceGallery,iceSurfaceCut,terrainIcePortals,galleryWidth,galleryCurve} from './highfold-ice-route.mjs';
import {Vector2} from 'three';
const surface=(x,z)=>groundAtWalk(x,z);
const head=iceWorld(0,5),over=iceWorld(0,69);
assert(iceSurfaceCut(head.x,head.z,surface(head.x,head.z)));
assert(!iceSurfaceCut(over.x,over.z,surface(over.x,over.z)));
assert.equal(iceFloorFor(over.x,over.z,surface(over.x,over.z),surface(over.x,over.z)),surface(over.x,over.z));
const inside={...over,y:iceBed(69),yaw:iceApproach.yaw},away=iceWorld(galleryWidth(69)+galleryCurve(69)+.46,69);
assert(!icePlayerAllowed(inside,away.x,away.z));
assert(icePlayerAllowed({...inside,y:surface(over.x,over.z)},away.x,away.z));
let me={...iceApproach,y:surface(iceApproach.x,iceApproach.z),vy:0},insideChecks=0,maxCover=0;
for(let i=0;i<140;i++){
 me=move(me,{forward:true,fast:true,back:false,left:false,right:false,jump:false},.04,
  (x,z)=>iceFloorFor(x,z,surface(x,z),me.y),(p,x,z)=>icePlayerAllowed(p,x,z));
 if(inIceGallery(me)){
  assert(Math.abs(iceBed(iceLocal(me.x,me.z).s)-me.y)<.12);
  maxCover=Math.max(maxCover,surface(me.x,me.z)-me.y);insideChecks++;
 }
}
const distance=Math.hypot(me.x-iceApproach.x,me.z-iceApproach.z);
assert(distance>165&&insideChecks>80&&maxCover>25&&iceLocal(me.x,me.z).s>140&&!inIceGallery(me));
const m=terrainIcePortals(coatFrontierLithology(new MeshStandardMaterial(),new Vector2())),s={vertexShader:ShaderLib.standard.vertexShader,fragmentShader:ShaderLib.standard.fragmentShader,uniforms:{}};
m.onBeforeCompile(s);assert(s.fragmentShader.includes('shape<1.009)discard'));assert.match(s.vertexShader,/frontierOrigin/);
const a=buildHighfoldIceGallery();assert(a.receipt.rings===166&&a.receipt.tunnelMetres===132);
console.log(JSON.stringify({coveredMetres:distance,insideChecks,maxCover,...a.receipt}));
