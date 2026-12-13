import * as T from 'three';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {buildMarketBasin} from './market-basin.mjs';

globalThis.self=globalThis;
const raw=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const {scene:base}=await new GLTFLoader().register(()=>({name:'test-texture-stub',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.byteLength),'');
const scene=new T.Scene(),sun=new T.DirectionalLight(),hemi=new T.HemisphereLight(),sky=new T.Group(),native=[],before=new Map();
const color=()=>({value:new T.Color()});
sky.name='West Town high haze and broken cloud';sky.material={uniforms:{warm:color(),cool:color(),white:color()}};
scene.fog=new T.Fog('#aaa',70,200);scene.add(base,sun,hemi,sky);scene.updateMatrixWorld(true);
base.traverse(o=>{if(o.isMesh){native.push(o);before.set(o,[o.geometry,o.visible,o.material,o.matrixWorld.elements.slice()]);}});
const result=buildMarketBasin({scene,base,sun,renderer:{}});
scene.updateMatrixWorld(true);
assert(result.geography.triangles>40000&&result.geography.vertices>25000);
assert(result.geography.bounds[0][0]>80);
assert(result.geography.bounds[1][1]>50);
assert.equal(result.street.spans.length,3);assert.equal(result.street.lanterns,30);assert.equal(result.street.clothPanels,7);
assert(result.street.overheadMin>4.6);assert(result.landmark.originalLensVisible);
const r=new T.Raycaster(),v=(...p)=>new T.Vector3(...p);
const lanes=[],joins=[];
const street=scene.getObjectByName('Market basin: three cantilevered guild spans');
for(const z of [-5.5,-4,-2.5,0,2.5,4,5.5])for(const y of [.22,.82,1.7,2.38,3.12,4.25]){
 r.set(v(-122,y,z),v(1,0,0));r.far=66;assert.equal(r.intersectObject(street,true).length,0);
 lanes.push([z,y]);
}
for(const q of result.street.anchors){
 const side=Math.sign(q.z);r.set(v(q.x,q.y,q.z-side*1.05),v(0,0,side));r.far=1.70;
 const support=r.intersectObjects(native,false).find(h=>Math.abs(h.point.z-q.z)<.60);
 if(support)joins.push([q.x,q.y,q.z,+support.point.z.toFixed(4)]);
}
assert(joins.length>=10,JSON.stringify(joins));
for(const [o,[g,visible,m,transform]] of before){
 assert.equal(o.geometry,g);assert.equal(o.material,m);assert.equal(o.visible,visible);assert.deepEqual(o.matrixWorld.elements,transform);
}
console.log(JSON.stringify({...result,sourceWallBearingRays:joins,clearSightlinesBelow4_25m:lanes.length}));
