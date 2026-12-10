import * as T from 'three';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {drafter,prism,surf} from './rebuilt-block.mjs';
import {fitMarketWorkshopPocket,tintMarketPocketBounce} from './market-workshop-pockets.mjs';
const raw=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const {scene:base}=await new GLTFLoader().register(()=>({name:'test-texture-stub',loadTexture:()=>Promise.resolve(new T.Texture())}))
 .parseAsync(raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.byteLength),'');
base.updateMatrixWorld(true);
const native=[],refs=new Map();
base.traverse(o=>{if(o.isMesh){native.push(o);refs.set(o,[o.geometry,o.material,o.visible]);}});
const lots=JSON.parse(await readFile(new URL('../baseline/town-lots.json',import.meta.url),'utf8'));
const V=(...a)=>new T.Vector3(...a),ray=new T.Raycaster(),ground=V(0,-1,0),north=V(0,0,1);
const result=[];
for(const id of [4,5]){
 const lot=lots[id-1],cx=(lot.x0+lot.x1)/2,z=lot.z0+.36,w=lot.x1-lot.x0-.72,join=id===4;
 const t=new T.Matrix4().makeRotationY(Math.PI).setPosition(cx,0,z);
 const policy={rays:0,floorSamples:0,positiveNormals:0};
 const boxes=[];
 for(const [i,x] of (join?[-w*.25,0,w*.275]:[-w*.275,0,w*.276]).entries()){
  const door=i===1,width=join?(door?1.39:i===0?2.75:3.32):(door?1.97:2.65);
  const foot=door?.085:join?(i===0?.30:.86):.42,top=join?2.88:2.82;
  const path=[[x-width/2,foot],[x+width/2,foot],[x+width/2,top],[x-width/2,top]];
  const q={x,width,foot,top,path,door};
  const d=drafter(),g=new T.Group(),first=fitMarketWorkshopPocket({d,t,q,id,i,prism,surf});
  const d2=drafter(),g2=new T.Group();assert.deepEqual(first,fitMarketWorkshopPocket({d:d2,t,q,id,i,prism,surf}));
  const counts=d.attach(g);assert.deepEqual(counts,d2.attach(g2));
  g.updateMatrixWorld(true);
  for(const [j,o] of g.children.entries()){
   for(const a of ['position','normal','color'])assert.deepEqual(o.geometry.getAttribute(a).array,g2.children[j].geometry.getAttribute(a).array);
   const n=o.geometry.getAttribute('normal');
   for(let row=0;row<n.count;row++){
    const l=V().fromBufferAttribute(n,row).length();
    assert(Math.abs(l-1)<.001,[id,i,j,row,l]);policy.positiveNormals++;
   }
   tintMarketPocketBounce(o);
   const s={vertexShader:'#include <worldpos_vertex>',fragmentShader:'#include <lights_fragment_end>'};
   o.material.onBeforeCompile(s,{});
   assert(s.fragmentShader.includes('mppZone')&&s.vertexShader.includes('modelMatrix'));
  }
  const b=new T.Box3().setFromObject(g);
  assert(b.min.z>z-.134&&b.max.z<z+1.31&&b.max.y<3.05&&b.min.y>-.0105);
  for(const dy of [.18,.43,.68,.86])for(const du of [-.22,0,.22]){
   ray.set(V(cx-x-du*width,foot+(top-foot)*dy,z-1.22),north);ray.far=2.55;
   const n=ray.intersectObject(g,true)[0];
   assert(n&&n.point.z>z+.10&&n.point.z<z+1.24,[id,i,du,dy,n?.point.z]);
   policy.rays++;
  }
  for(const off of [.38,.86,1.54])for(const u of [-.45,-.26,0,.26,.45]){
   ray.set(V(cx-x-u*width,.64,z-off),ground);ray.far=1;
   const n=ray.intersectObjects(native,false)[0];
   assert(n&&n.point.y>=-.095&&n.point.y<=.23);
   assert(!ray.intersectObject(g,true).length);
   policy.floorSamples++;
  }
  boxes.push(first);
 }
 assert(boxes.filter(q=>q.closed).length===1&&boxes[1].x===0);
 result.push({lot:id,...policy,boxes});
}
for(const [o,p] of refs)assert.deepEqual([o.geometry,o.material,o.visible],p);
console.log(JSON.stringify(result,null,2));
