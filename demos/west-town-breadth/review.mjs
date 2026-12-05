import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {furnishCivicCourt} from './civic.mjs';
import {dressFrontages} from './frontages.mjs';
import {poses} from './poses.mjs';
import {renovateApproaches} from './approaches.mjs';
const renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.02;
renderer.setSize(innerWidth,innerHeight,false);renderer.setPixelRatio(1);document.body.append(renderer.domElement);
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap;
const scene=new T.Scene();
scene.background=new T.Color('#adbec8');scene.fog=new T.Fog('#b5c1bc',86,225);
const camera=new T.PerspectiveCamera(61,innerWidth/innerHeight,.045,330);
const env=new RoomEnvironment(),pmrem=new T.PMREMGenerator(renderer);
scene.environment=pmrem.fromScene(env,.11).texture;scene.environmentIntensity=.31;env.dispose();pmrem.dispose();
scene.add(new T.HemisphereLight('#c7d7e8','#a59a87',1.11));
const sun=new T.DirectionalLight('#fff0d8',2.18);sun.castShadow=true;
sun.shadow.mapSize.set(1024,1024);sun.shadow.normalBias=.026;
Object.assign(sun.shadow.camera,{left:-27,right:27,top:27,bottom:-27,near:.5,far:105});sun.shadow.camera.updateProjectionMatrix();
scene.add(sun,sun.target);
const gltf=await new GLTFLoader().loadAsync('../baseline/range-landscape-WIP.glb');
const base=gltf.scene;base.name='Verified W0b Range predecessor';scene.add(base);scene.updateMatrixWorld(true);
const floor=[];
base.traverse(o=>{
 if(!o.isMesh)return;
 o.receiveShadow=true;o.castShadow=true;
 // A deliberately ground-height ray skips house roofs, gates and canopies.
 floor.push(o);
});
const ray=new T.Raycaster();
const down=new T.Vector3(0,-1,0), top=new T.Vector3();
const floorY=(x,z)=>{
 ray.set(top.set(x,.63,z),down);ray.far=1.0;
 return ray.intersectObjects(floor,false)[0]?.point.y??null;
};
const b0=new T.Box3().setFromObject(base,true);
const opt=new URLSearchParams(location.search);
const batch=opt.get('batch');
const caseProof=['west-gates','west-frontages','west-civic'].includes(batch)?renovateApproaches({T,scene,base,floorY,civic:batch==='west-civic'}):null;
let frontageProof=null;
if(['west-frontages','west-civic'].includes(batch)){
 const r=await fetch('../baseline/town-lots.json');
 if(!r.ok)throw Error('Missing tracked seed-31 lot build');
 frontageProof=dressFrontages({scene,base,lots:await r.json()});
}
const plazaProof=batch==='west-civic'?furnishCivicCourt({scene}):null;
const footprints=[];
for(const [name,p] of Object.entries(poses)){
 const [x,y,z]=p.eye;
 footprints.push({name,eye:p.eye,target:p.aim,ground:floorY(x,z)});
}
window.reviewAt=key=>{
 const p=poses[key];if(!p)throw Error('Unknown review key '+key);
 camera.position.fromArray(p.eye);camera.fov=p.f;camera.updateProjectionMatrix();camera.lookAt(...p.aim);
 const a=p.eye[0],b=p.eye[2];sun.target.position.set(a,0,b);sun.position.set(a-25,44,b+23);scene.updateMatrixWorld(true);
 renderer.render(scene,camera);
 return {key,draws:renderer.info.render.calls,triangles:renderer.info.render.triangles};
};
window.reviewReceipt=()=>({bounds:[b0.min.toArray(),b0.max.toArray()],footprints,approaches:caseProof,frontages:frontageProof,civic:plazaProof,source:'Exact tracked Range Gate predecessor'});
window.reviewAt('range-in');document.documentElement.dataset.ready='true';
