import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {weather} from '../ferncut-mouth/strata.mjs';
import {batch,box,mat,mesh,rod,seed} from '../bracken-deck/kit.mjs';
import {marker,enamel} from './kit.mjs';
const V=(...a)=>new T.Vector3(...a), view=new URLSearchParams(location.search).get('view')??'entry';
const scene=new T.Scene(), c=new T.PerspectiveCamera(56,1,.045,100),r=new T.WebGLRenderer({antialias:true});
r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.07;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap;r.setPixelRatio(Math.min(1.5,devicePixelRatio));document.body.append(r.domElement);
scene.background=new T.Color('#0a171c');scene.fog=new T.FogExp2('#12242a',.019);
const pm=new T.PMREMGenerator(r),room=new RoomEnvironment();scene.environment=pm.fromScene(room,.16).texture;scene.environmentIntensity=.30;room.dispose();pm.dispose();
scene.add(new T.HemisphereLight('#91bdc4','#605255',1.10));
function key(color,p,t,intensity,cone=.8,shadow=false){
 const a=new T.SpotLight(color,intensity,35,cone,.68,2);
 a.position.set(...p);a.target.position.set(...t);a.castShadow=shadow;
 if(shadow){a.shadow.mapSize.set(1536,1536);a.shadow.normalBias=.017;a.shadow.camera.near=.5;a.shadow.camera.far=29;}
 scene.add(a,a.target);
}
key('#ffcd8c',[-14.3,6.97,2.8],[-10.2,2.7,-1],855,.82,true);
key('#a6e1ef',[-6.86,10.8,-1.80],[-7.8,4.3,.5],884,.84,true);
key('#6da7bc',[-1.45,10.48,3.70],[-1.10,4.90,0],638,.67,false);
key('#ffd8ab',[-10.43,5.30,1.3],[-9.5,3.5,-3.88],148,.71,false);
const l=new T.PointLight('#f9bd85',15,5.2,2);l.position.set(-12.04,3.86,-3.3);scene.add(l);
const loader=new GLTFLoader();const fetchModel=async v=>(await loader.loadAsync(v)).scene;
const [donor,fixture]=await Promise.all([
 fetchModel('./e10c-room3-lower-donor.glb'),fetchModel('./wsc-module-068-vault-ledge-light.glb')
]);
const originMaterial=new Map();donor.traverse(o=>{if(o.isMesh){originMaterial.set(o,o.material.uuid);o.castShadow=o.receiveShadow=true}});
const dummy=new T.Mesh(new T.PlaneGeometry(1,1),mat('#303636'));weather([donor],dummy);
dummy.geometry.dispose();dummy.material.map?.dispose();dummy.material.dispose();
// Batch only the visible donor; keep original named meshes for spatial proofs.
const materials=new Map();
donor.traverse(o=>{if(o.isMesh){
 const attrs=Object.keys(o.geometry.attributes).sort().map(k=>k+':'+o.geometry.attributes[k].array.constructor.name+':'+o.geometry.attributes[k].itemSize).join('|');
 const name=originMaterial.get(o)+'/'+attrs;
 if(!materials.has(name))materials.set(name,o.material);
 o.material=materials.get(name);
}});
donor.updateMatrixWorld(true);
const renderDonor=batch(donor);scene.add(renderDonor);

const add=(o,pt)=>{o.position.set(...pt);o.traverse(a=>{if(a.isMesh)a.castShadow=a.receiveShadow=true});scene.add(o);return o};
function sign(no,label,arrows,pt){
 const p=marker(),image=enamel(no,label,arrows);image.position.z=.032;p.add(image);
 return add(p,pt);
}
const marks=[
 sign('01','LADDER',1,[-12.31,2.78,-4.139]),
 sign('02','LEDGES',2,[-7.15,5.78,-4.139])
];
const ledges=[[-9.17,4.021,1.643],[-7.33,4.444,1.643],[-5.97,4.804,1.546]];
const lamps=ledges.map(v=>add(fixture.clone(true),v));
for(const [x,y,z] of ledges){
 const spill=new T.PointLight('#ff9547',6.6,2.1,2);spill.position.set(x,y-.07,z+.115);scene.add(spill);
}
const dress=new T.Group(),dark=mat('#304447',.84,.38),rim=mat('#586563',.76,.54),age=mat('#345c5f',.83,.28);
// Off-route conduits tie the wayfinding pieces into the back wall.
for(const z of [-4.196,-4.127]){
 for(const [x1,x2,y] of [[-15.88,-12.99,2.12],[-11.64,-10.85,2.12],[-10.75,-7.90,5.13],[-6.45,-4.20,5.13]])
  rod(dress,age,[x1,y,z],[x2,y,z],.032,.032,9);
}
for(const x of [-15.43,-14.18,-10.95,-9.46,-8.06,-5.86,-4.66]){
 const y=x<-10.8?2.12:5.13;box(dress,rim,x,y,-4.17,.043,.116,.13);
}
const roof=mesh(dress,new T.BoxGeometry(31.3,.45,9.7),dark,-1.73,14.57,.06);
const decor=batch(dress);scene.add(decor);scene.updateMatrixWorld(true);
const ladderMeshes=[],stockStepLights=[],count={mesh:0};
donor.traverse(o=>{if(o.isMesh){count.mesh++; if(/^Step[ _]light/.test(o.name))stockStepLights.push(new T.Box3().setFromObject(o)); if(o.name.includes('01_wall_ladder')||o.name.includes('01 wall ladder'))ladderMeshes.push(o)}});
const perLadder=new T.Box3();for(const o of ladderMeshes)perLadder.expandByObject(o);
const ray=new T.Raycaster();const boxes=[...marks,...lamps].map(o=>new T.Box3().setFromObject(o));
const intersections=boxes.slice(marks.length).flatMap(a=>stockStepLights.filter(b=>a.intersectsBox(b))).length;
let gaitTotal=0,gaitClear=0,ladderTotal=0,ladderClear=0,markerTotal=0,markerVisible=0;
for(let i=0;i<43;i++)for(let j=0;j<15;j++){
 const x=-15.9+i*.278,z=(j-7)*.144,base=x< -10.69? .91 : x<-8?4.45:x<-6.7?4.87:x<-5.26?5.23:5.5;
 gaitTotal++;if(!boxes.some(bb=>bb.containsPoint(V(x,base+.10,z))||bb.containsPoint(V(x,base+1.65,z))))gaitClear++;
}
for(let i=0;i<38;i++)for(let j=0;j<17;j++){
 const y=.93+i*.098,z=(j-8)*.047;
 ladderTotal++;if(!boxes.some(bb=>bb.intersectsBox(new T.Box3(V(-12.16,y-.035,z-.009),V(-10.46,y+.035,z+.009)))))ladderClear++;
}
for(const [index,mark] of marks.entries()){
 const anchor=mark.position.clone().add(V(0,.03,.036));
 const origins=index===0?[[-15.3,2.50,0],[-14.42,2.53,.88],[-13.51,2.52,.62]]:[[-10.02,5.98,.79],[-8.89,5.93,.65],[-8.43,5.96,-.45]];
 for(const from of origins){
  const eye=V(...from),span=anchor.clone().sub(eye);
  ray.set(eye,span.clone().normalize());ray.near=.01;ray.far=span.length()-.08;
  markerTotal++;if(!ray.intersectObject(donor,true).length)markerVisible++;
 }
}
const b=boxBounds=>boxBounds.min.toArray().concat(boxBounds.max.toArray());
function draw(){
 const p=innerWidth/innerHeight<.72;
 const views={
  entry:[p?[-16.91,2.54,2.44]:[-16.54,2.70,3.02],[-11.78,3.57,-1.67]],
  climb:[p?[-12.13,5.07,3.53]:[-13.29,5.48,4.62],[-7.80,5.05,-1.26]],
  detail:[p?[-14.10,3.43,-1.72]:[-14.25,3.45,-1.43],[-12.14,2.96,-3.97]]
 };
 const [a,t]=views[view]??views.entry;
 c.position.set(...a);c.lookAt(...t);c.fov=p?62:51;c.aspect=innerWidth/innerHeight;c.updateProjectionMatrix();
 r.setSize(innerWidth,innerHeight);r.render(scene,c);
}
addEventListener('resize',draw);draw();
window.azimuthProof=()=>({view,meshes:count.mesh,ladder:ladderMeshes.length,ladderBounds:b(perLadder),markerTotal,markerVisible,gaitTotal,gaitClear,ladderTotal,ladderClear,
 stockLights:stockStepLights.length,intersections,drawings:r.info.render.calls,triangles:r.info.render.triangles});
document.documentElement.dataset.ready='true';
