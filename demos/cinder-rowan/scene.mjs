import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {Sky} from 'three/addons/objects/Sky.js';
import {site,seed,trailZ,buildLookout,buildValley,erosionRibs,valleyY,distantFirGeometry} from '../rock-lookout/rock.mjs';
const V=(...a)=>new T.Vector3(...a), view=new URLSearchParams(location.search).get('view')??'trail';
const s=new T.Scene(),c=new T.PerspectiveCamera(54,1,.06,240),r=new T.WebGLRenderer({antialias:true});
r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.09;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap;
r.setPixelRatio(Math.min(1.5,devicePixelRatio));document.body.append(r.domElement);
const pm=new T.PMREMGenerator(r),env=new RoomEnvironment();s.environment=pm.fromScene(env,.12).texture;s.environmentIntensity=.56;env.dispose();pm.dispose();
const sky=new Sky();sky.scale.setScalar(185);sky.position.y=17;
const u=sky.material.uniforms;u.sunPosition.value.set(-5,1.55,3.6);u.turbidity.value=5.1;u.rayleigh.value=2.4;u.mieCoefficient.value=.009;s.add(sky);
s.fog=new T.FogExp2('#aec0af',.012);
s.add(new T.HemisphereLight('#c3deff','#8d6d4a',1.22));
const sun=new T.DirectionalLight('#ffe2b5',2.65);sun.position.set(-22,42,17);sun.target.position.set(-8,14,0);s.add(sun,sun.target);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
Object.assign(sun.shadow.camera,{left:-22,right:22,bottom:-17,top:17,near:.2,far:90});sun.shadow.normalBias=.027;
const shelf=buildLookout(),top=shelf.children[0];s.add(shelf,buildValley(),erosionRibs());s.updateMatrixWorld(true);
const ray=new T.Raycaster(),o=V(),d=V(0,-1,0);
function ground(x,z){ray.set(o.set(x,21,z),d);ray.near=0;ray.far=8;return ray.intersectObject(top,false)[0]?.point.y}
const loader=new GLTFLoader(),base='../../public/assets/wildshard-art/';
const load=async p=>(await loader.loadAsync(p)).scene;
const [near,far,bench,rail,fern,heather,conifer]=await Promise.all([
 load('./wsc-prop-117-cinder-rowan.glb'),load('./wsc-prop-117-cinder-rowan-far.glb'),
 load(base+'wsc-prop-044-lookout-bench.glb'),load(base+'wsc-prop-045-lookout-timber-guardrail.glb'),
 load(base+'w11-lookout-fern.glb'),load(base+'w9b-lookout-heather-far.glb'),load(base+'wsc-prop-046-conifer-tree-far.glb')
]);
function put(o,x,y,z,theta=0,k=1){
 const a=o.clone(true);a.position.set(x,y,z);a.rotation.y=theta;a.scale.setScalar(k);
 a.traverse(n=>{if(n.isMesh)n.castShadow=n.receiveShadow=true});s.add(a);a.updateMatrixWorld(true);return a;
}
const b=put(bench,...site.bench,Math.PI/2);
put(rail,3.15,15.96,1.1,Math.PI/2);
const positions=[[-7.25,4.14,-.48,1],[-15.52,-3.86,.37,.79],[-1.36,-3.92,.21,.70]];
const placements=positions.map(([x,z,yaw,k])=>{
 const y=ground(x,z);
 if(y===undefined)throw Error('No donor surface beneath rowan '+[x,z]);
 return put(near,x,y-.02,z,yaw,k);
});
for(const [x,z,yaw,k] of [[-10.1,-4.38,.7,1.0],[-15.5,4.40,1.5,.73]]){
 const y=ground(x,z);if(y!==undefined)put(conifer,x,y,z,yaw,k);
}
const stamp=new T.Object3D(),mat4=new T.Matrix4();
function bulk(root,poses){
 root.updateMatrixWorld(true);
 root.traverse(o=>{if(!o.isMesh)return;
  const inst=new T.InstancedMesh(o.geometry,o.material,poses.length);
  poses.forEach(([x,y,z,theta,k],i)=>{stamp.position.set(x,y,z);stamp.rotation.set(0,theta,0);stamp.scale.setScalar(k);stamp.updateMatrix();inst.setMatrixAt(i,mat4.multiplyMatrices(stamp.matrix,o.matrixWorld))});
  inst.receiveShadow=true;inst.computeBoundingSphere();s.add(inst);
 });
}
const distant=[],fir=[];
for(let i=0;i<219;i++){
 const x=9+seed(i*15+3)*112,z=-68+seed(i*24+9)*125;
 if(x<26&&Math.abs(z)<12)continue;
 if(i%5===1)distant.push([x,valleyY(x,z),z,-.48+seed(i*6)*.72,.68+seed(i*8)*.62]);
 else fir.push([x,valleyY(x,z),z,6.28*seed(i*7),.61+seed(i*33)*.89]);
}
bulk(far,distant);
const fg=new T.Group();fg.add(new T.Mesh(distantFirGeometry(),new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:1})));bulk(fg,fir);
const plants=[[],[]];
for(let i=0;i<81;i++){
 const x=-20+seed(i*57)*22,z=trailZ(x)+(i%2?1:-1)*(1.87+seed(i*37+22)*2.56),y=ground(x,z);
 if(y===undefined||positions.some(p=>Math.hypot(p[0]-x,p[1]-z)<.50)||(x>-1.4&&Math.abs(z)<2.65))continue;
 plants[i%2].push([x,y-.028,z,6.28*seed(i*46),.56+seed(i*76)*.40]);
}
bulk(fern,plants[0]);bulk(heather,plants[1]);
const closest=(x,z)=>{
 let best=Infinity;
 for(let i=0;i<=320;i++){
  const at=site.trailMin+(site.trailMax-site.trailMin)*i/320;
  best=Math.min(best,Math.hypot(x-at,z-trailZ(at)));
 }
 return best;
};
let gap=Infinity,verts=0;
const pos=V();
for(const obj of placements)obj.traverse(n=>{if(!n.isMesh)return;const p=n.geometry.attributes.position;
 for(let j=0;j<p.count;j++){
  pos.fromBufferAttribute(p,j).applyMatrix4(n.matrixWorld);
  gap=Math.min(gap,closest(pos.x,pos.z)-site.footHalf);verts++;
 }
});
let probes=0,floor=0;
for(let i=0;i<129;i++){
 const x=-19+20*i/128;
 for(let j=0;j<15;j++){probes++;const z=trailZ(x)+(j-7)*site.footHalf/7;if(ground(x,z)!==undefined)floor++;}
}
const bounds=new T.Box3().setFromObject(b);
function draw(){
 const p=innerWidth/innerHeight<.72;
 const poses={
  trail:[p?[-14.36,18.08,1.69]:[-14.60,18.0,.05],[-6.86,17.89,3.68]],
  rim:[p?[-1.70,19.87,7.34]:[-1.28,20.17,8.24],p?[-7.22,17.39,3.5]:[-7.01,16.91,.39]],
  leaves:[p?[-4.18,19.30,6.63]:[-3.86,19.31,6.64],[-6.18,18.55,4.65]]
 };
 const [q,t]=poses[view]??poses.trail;
 c.position.set(...q);c.lookAt(...t);c.fov=p?62:49;c.aspect=innerWidth/innerHeight;c.updateProjectionMatrix();
 r.setSize(innerWidth,innerHeight);r.render(s,c);
}
addEventListener('resize',draw);draw();
window.rowanProof=()=>({view,origin:site.origin,width:2*site.footHalf,bench:bounds.min.toArray().concat(bounds.max.toArray()),
 placements:placements.map(a=>a.position.toArray()),verts,margin:+gap.toFixed(4),probes,floor,far:distant.length,firs:fir.length,plants:plants.map(a=>a.length),
 draws:r.info.render.calls,triangles:r.info.render.triangles});
document.documentElement.dataset.ready='true';
