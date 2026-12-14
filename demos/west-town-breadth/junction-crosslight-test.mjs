import * as T from 'three';
import assert from 'node:assert/strict';
import {buildJunctionCrosslight} from './junction-crosslight.mjs';
const scene=new T.Scene();scene.fog=new T.Fog('#aabbcc',60,240);scene.environmentIntensity=.39;
const sun=new T.DirectionalLight('#eeddda',2.55),ambi=new T.HemisphereLight('#ffeeff','#998855',.95);
const sky=new T.Mesh(new T.SphereGeometry(100,10,8),new T.MeshBasicMaterial({color:0x9098ae}));
sky.name='West Town high haze and broken cloud';scene.add(sky,ambi,sun,sun.target);const original=sky.material;
const renderer={toneMappingExposure:1.19};
const map=Number(process.argv[2]??2048);assert([1024,2048].includes(map));sun.shadow.mapSize.set(map,map);sun.shadow.normalBias=.026;shadowFixture();
function shadowFixture(){Object.assign(sun.shadow.camera,{left:-27,right:27,top:27,bottom:-27});}
const shadow=sun.shadow.camera,left=shadow.left,oldFog=scene.fog.color.getHex(),oldSun=sun.color.getHex();
const r=buildJunctionCrosslight(scene,sun,renderer);
r.toggle(true);assert(r.active&&r.receipt.shadowSpan===78&&shadow.left===-39&&renderer.toneMappingExposure===.98&&sky.material!==original);
r.toggle(false);assert(!r.active&&shadow.left===left&&renderer.toneMappingExposure===1.19&&sky.material===original&&scene.fog.color.getHex()===oldFog&&sun.color.getHex()===oldSun&&scene.environmentIntensity===.39);
console.log(JSON.stringify(r.receipt));
