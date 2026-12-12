import * as T from 'three';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {furnishCivicCourt} from './civic.mjs';
import {fitServiceBoardBacks} from './service-board-backs.mjs';
import {dressServiceBoardFaces} from './service-board-fronts.mjs';
import {openCivicMarket} from './civic-open-market.mjs';
import {dressPlazaEdges} from "./plaza-shelters.mjs";
import {poses} from './poses.mjs';

globalThis.document={createElement:()=>({width:0,height:0,getContext:()=>({
 fillRect(){},strokeRect(){},fillText(){},
})})};
const bytes=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url)),V=(...p)=>new T.Vector3(...p);
const {scene:base}=await new GLTFLoader().register(()=>({name:'test-texture',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'');
const scene=new T.Scene(),ray=new T.Raycaster(),src=[];scene.add(base);scene.updateMatrixWorld(true);
base.traverse(o=>{if(o.isMesh)src.push([o,o.geometry,o.matrixWorld.elements.slice(),new T.Box3().setFromObject(o,true)]);});
const floorY=(x,z)=>{
 ray.set(V(x,.63,z),V(0,-1,0));ray.far=1;
 return ray.intersectObjects(src.filter(([, , , b])=>b.min.x<=x&&x<=b.max.x&&b.min.z<=z&&b.max.z>=z&&b.min.y<=.63).map(([o])=>o),false)[0]?.point.y??null;
};
furnishCivicCourt({scene});fitServiceBoardBacks({scene,base,floorY,shelters:true});dressServiceBoardFaces({scene,base,floorY});
const shelters=dressPlazaEdges({scene,floorY,formedEast:true});
const east=shelters.shelters.find(q=>q.id==="east waiting shelter");
assert(east.form==="hipped sailcloth and cut-stone feet"&&east.originalPostGround.length===4&&east.centreGroundProbes===63);
const proof=openCivicMarket({scene,base,floorY}),root=scene.children.at(-1);
assert(proof.source.booths.length===2&&proof.source.boards.length===2&&proof.labelsAndNoticeTrianglesRetained);
assert(proof.plots[0].localBounds[1][1]<1.45&&proof.plots[1].localBounds[1][1]>3.4);
const views=['range-pump-north-square','range-new-pump-corner','plaza-south-shelters','plaza-east-shelter'];
const seats={};
for(const k of views){
 const {eye,aim}=poses[k],ground=floorY(eye[0],eye[2]);
 assert(ground!==null&&Math.abs(eye[1]-ground-1.7)<.12,[k,eye,ground]);
 seats[k]={eye,aim,ground};
}
scene.updateMatrixWorld(true);
let tested=0;
for(let x=-53;x<=-17;x+=.25)for(const z of [-5.3,-3.35,0,3.35,5.3]){
 ray.set(V(x,4.0,z),V(0,-1,0));ray.far=4.03;
 assert.equal(ray.intersectObject(root,true).length,0);
 tested++;
}
let sourceEdits=0;
for(const [o,g,m] of src){
 assert.deepEqual(o.matrixWorld.elements,m);
 if(o.geometry!==g){assert(/^plaza_four|^TOWN_\|_(TROPHIES|CONTRACTS)$/.test(o.name));sourceEdits++;}
}
console.log(JSON.stringify({proof,east,seats,tested,sourceEdits,sourceGLBUntouched:true},null,2));
