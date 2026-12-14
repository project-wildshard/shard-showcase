import assert from 'node:assert/strict';
import * as T from 'three';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {replaceRangeNativeShrubCanopies} from './range-native-shrub-canopies.mjs';
globalThis.self=globalThis;
const data=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const loader=new GLTFLoader().register(()=>({name:'native fixtures',loadTexture:()=>Promise.resolve(new T.Texture())}));
const base=(await loader.parseAsync(data.buffer.slice(data.byteOffset,data.byteOffset+data.byteLength),'')).scene,scene=new T.Scene();
scene.add(base);scene.updateMatrixWorld(true);
const ground=base.getObjectByName('WIP_precinct_ground'),tracks=base.getObjectByName('inferred_garden_loop_and_three_planted_meadow_islands_2');
const g=ground.geometry,p=tracks.geometry,m=tracks.material,c=base.getObjectByName('five_sculpted_shade_trees_and_seat_blocks_1'),geometry=c.geometry;
const ray=new T.Raycaster(),down=new T.Vector3(0,-1,0);
function floor(x,z){ray.set(new T.Vector3(x,.65,z),down);ray.far=1.05;return ray.intersectObject(ground,false)[0]?.point.y??null;}

const a=replaceRangeNativeShrubCanopies(scene,base,floor),r=a.receipt;
assert(r.originalBushFootings===22&&r.shapedCanopyLeaves===4752&&r.renderBatches===2&&r.addedColliders===0);
const bush=base.getObjectByName('low_profile_ornamental_planting_outside_footpaths');
assert(!bush.visible&&ground.geometry===g);a.toggle(false);assert(bush.visible);a.toggle(true);
console.log(JSON.stringify(r,null,2));
