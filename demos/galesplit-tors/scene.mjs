import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {Sky} from 'three/addons/objects/Sky.js';
import {batch,box,mat,mesh,seed} from '../bracken-deck/kit.mjs';
const V=(...p)=>new T.Vector3(...p);
const scene=new T.Scene(),camera=new T.PerspectiveCamera(51,1,.05,385),r=new T.WebGLRenderer({antialias:true});
scene.fog=new T.FogExp2('#a6b5b4',.0094);
const sky=new Sky();sky.scale.setScalar(350);const U=sky.material.uniforms;U.sunPosition.value.set(3,1.7,5);U.turbidity.value=4.2;U.rayleigh.value=2.1;U.mieCoefficient.value=.006;scene.add(sky);
scene.add(new T.HemisphereLight('#c0d6e5','#77664b',1.4));
const sun=new T.DirectionalLight('#ffdfb1',2.64);sun.position.set(45,36,49);sun.target.position.set(-25,16,-6);scene.add(sun,sun.target);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-56,right:56,top:52,bottom:-52,far:160});sun.shadow.normalBias=.043;
r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.05;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap;document.body.append(r.domElement);
const loader=new GLTFLoader(),load=async u=>(await loader.loadAsync(u)).scene;
const [base,ring,ridge,tree]=await Promise.all([
 load('w08-reference.glb'),load('../../public/assets/wildshard-art/w7a-summit-outboard-ring.glb'),
 load('wsc-module-072-galesplit-tors.glb'),load('wsc-prop-123-windhook-pine.glb')]);
const proof=await (await fetch('../../project/layouts/w7a-summit-hop-proof.json')).json();
const origin=V(...proof.unchangedZiplineLaunch);origin.y=0;
const local=p=>V(...p).sub(origin);
function add(object,p,yaw=0,scale=1){object.position.copy(p);object.rotation.y=yaw;object.scale.setScalar(scale);scene.add(object);object.traverse(m=>{if(m.isMesh)m.castShadow=m.receiveShadow=true});return object}
add(base,origin.clone().negate());add(ring,local(proof.hooks[4]));
const added=[add(ridge,V(-37,.02,-1),-.21)];
const piers=[[-29,.02,13,1.02],[-39,.02,19,.91],[-46,.02,15,1.24],[-51,.02,5,.82],[-37,.02,-19,1.13],[-27,.02,-17,.74],[-35,.02,-21,.92],[-43,.02,-15,.61],[-32,.02,14,.58],[-44,.02,22,.71],[-23,.02,17,.59]];
for(let i=0;i<piers.length;i++){const[x,y,z,s]=piers[i];added.push(add(tree.clone(true),V(x,y,z),.23+seed(i*59)*.53,s))}
const field=box(scene,mat('#677657',.98),-153,-.34,-15,380,.54,580);field.receiveShadow=true;
// Lightweight extrapolated valley/grass, not a new collision surface.
const lane=new T.Group(),grass=['#62754b','#80915e','#a09363','#758969'].map(c=>mat(c,.94));
for(const g of grass)g.side=T.DoubleSide;
for(let i=0;i<31;i++){
 const o=mesh(lane,new T.IcosahedronGeometry(1,3),grass[i%4],-84-seed(i*19)*101,-8,-145+seed(i*71)*298);
 o.scale.set(9+seed(i*23)*24,10+seed(i*31)*28,16+seed(i*83)*33);o.rotation.y=i*1.4;
}
for(let i=0;i<1100;i++){
 const x=-19-seed(i*79)*39,z=-28+seed(i*91+48)*58,h=.11+seed(i*47+99)*.41;
 for(let k=0;k<4;k++){
  const a=i*2.4+k*1.37;
  const shape=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute([x-.034*Math.sin(a),.018,z+.034*Math.cos(a),x+.034*Math.sin(a),.018,z-.034*Math.cos(a),x+Math.cos(a)*h*.35,h,z+Math.sin(a)*h*.35],3));shape.computeVertexNormals();
  mesh(lane,shape,grass[(i+k)%4]);
 }
}
// Different attribute layouts for triangle blades and dome geometry.
const groups=new Map(); for(const o of [...lane.children]){
 const id=String(!!o.geometry.attributes.uv)+o.material.uuid;
 if(!groups.has(id)) groups.set(id,new T.Group());
 const g=groups.get(id);g.add(o);
}
for(const g of groups.values()) scene.add(batch(g));
scene.updateMatrixWorld(true);
const boxes=added.map(o=>new T.Box3().setFromObject(o,true)),clearX=boxes.map(b=>b.max.x+origin.x);
const traces=proof.centre.flatMap(a=>['start','approach','landing','end'].map(k=>a[k])).concat(proof.hooks,[proof.unchangedZiplineLaunch], [[-115,14,-16.5]]);
// Conservative X-separation from every sample in a straight-line envelope, accounting for 3 m padding around each control.
const westEdge=Math.min(...traces.map(v=>v[0]))-3;
const sections=traces.slice(1).map((b,i)=>[traces[i],b]);const ray=new T.Raycaster();let clear=0,tests=0;
for(const [a,b] of sections)for(const [side,h] of [[0,0],[-.58,.22],[.58,.22],[0,1.6]]){
 const start=local(a).add(V(side,h,0)),end=local(b).add(V(side,h,0)),dir=end.sub(start);ray.far=dir.length();if(ray.far<1e-5)continue;
 ray.set(start,dir.normalize());tests++;if(!ray.intersectObjects(added,true).length)clear++;
}
const view=new URLSearchParams(location.search).get('view')??'summit';
function render(){
 const phone=innerWidth/innerHeight<.72;
 const targets={
  summit:[phone?[12,56,22]:[12,53,16],phone?[-18,32,-5]:[-24,38,-7]],
  cleft:[phone?[-3,23,31]:[2,23,35],[-36,21,0]],
  pine:[phone?[-22,2.42,23]:[-19,2.85,23],[-29,3.25,13]],
 };
 const [from,to]=targets[view];camera.position.set(...from);camera.lookAt(...to);camera.aspect=innerWidth/innerHeight;camera.fov=phone?65:52;camera.updateProjectionMatrix();
 sky.position.copy(camera.position);r.setSize(innerWidth,innerHeight);r.render(scene,camera);
}
render();window.addEventListener('resize',render);
window.galeProof=()=>({view,originalHookCount:proof.hooks.length,launch:proof.unchangedZiplineLaunch,ring:proof.hooks[4],references:traces.length,
 westEdge,closestNewArt:Math.max(...clearX),separationM:westEdge-Math.max(...clearX),clear,tests,pines:piers.length,draws:r.info.render.calls,triangles:r.info.render.triangles});
document.documentElement.dataset.gale='ready';
