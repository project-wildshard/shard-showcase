import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {parkStage} from '../park-gate-verge/scene.mjs';
import {basis,at,tangent,vergeGround} from '../park-gate-verge/gate-walk.mjs';
import {batch,mat,mesh,seed} from '../bracken-deck/kit.mjs';
const {scene,camera,renderer,sky,sun,newRoute,render}=parkStage;
if(!newRoute)throw Error('Use ?crossing&view=approach to include the retained Park Gate route.');
window.removeEventListener('resize',render);
const baseProof=window.parkProof, V=(...p)=>new T.Vector3(...p),loader=new GLTFLoader();
const view=new URLSearchParams(location.search).get('view')??'approach',L=async p=>(await loader.loadAsync(p)).scene;
const [trees,well]=await Promise.all([L('wsc-prop-125-quince-tree.glb'),L('wsc-module-074-quince-cistern.glb')]);
const oldTrees=newRoute.treeRows.flat(),path=Array.from({length:601},(_,i)=>at(i/600)),additions=[];
const span=(x,z)=>Math.min(...path.map(p=>Math.hypot(x-p.x,z-p.z)));
const oldGap=(x,z)=>Math.min(...oldTrees.map(([a,,b,,s])=>Math.hypot(x-a,z-b)-s*1.55));
const placed=[];
function put(o,x,y,z,yaw,s=1){
 o.position.set(x,y,z);o.rotation.y=yaw;o.scale.setScalar(s);o.traverse(m=>{if(m.isMesh)m.castShadow=m.receiveShadow=true});scene.add(o);additions.push(o);return o;
}
const wx=-73.45,wz=-11.00,wy=vergeGround(wx,wz)+.01;
put(well,wx,wy,wz,-1.08); 
for(const [i,n] of [[-76.8,-8.85],[-70.0,-7.7],[-66.4,-9.5],[-73.9,-3.5],[-69.4,-3.4],[-64.8,-3.35],[-62.2,-7.8]].entries()){
 const s=[.92,.87,1.08,.92,1.06,.81,.98][i];
 let choice=null;
 for(let j=0;j<121;j++){
  const a=j*2.39996,r=j===0?0:.16+Math.sqrt(j)*.245,x=n[0]+Math.cos(a)*r,z=n[1]+Math.sin(a)*r;
  if(span(x,z)<3.55+2.17*s||oldGap(x,z)<1.95*s||Math.hypot(x-wx,z-wz)<2.5||placed.some(([p,q,,t])=>Math.hypot(x-p,z-q)<(s+t)*1.67))continue;
  choice=[x,z,vergeGround(x,z),s,seed(i*25+17)*6.28];break;
 }
 if(!choice)continue;
 placed.push(choice);const [x,z,y,t,yaw]=choice;put(trees.clone(true),x,y+.069*t,z,yaw,t);
}
const decor=new T.Group(),stone=['#827860','#9b8c6c','#79776a','#a5987d'].map(c=>mat(c,.97));
const moss=['#707b49','#53663e','#838248'].map(c=>mat(c,.97));
const greens=moss.map(c=>{const o=c.clone();o.side=T.DoubleSide;return o;});
const soil=mat('#756347',.98);
function patch(x,z,w,r,steps,index){
 const p=[x,vergeGround(x,z)+.016,z],uv=[.5,.5],ii=[];
 for(let k=0;k<=steps;k++){const a=k/steps*Math.PI*2,j=.86+.14*seed(index*71+k%steps*19);const xx=x+Math.cos(a)*w*j,zz=z+Math.sin(a)*r*j;
  p.push(xx,vergeGround(xx,zz)+.018,zz);uv.push(Math.cos(a)*.5+.5,Math.sin(a)*.5+.5);if(k<steps)ii.push(0,k+2,k+1);
 }
 const g=new T.BufferGeometry().setIndex(ii).setAttribute('position',new T.Float32BufferAttribute(p,3)).setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.computeVertexNormals();
 mesh(decor,g,soil);
}
patch(wx,wz,1.57,1.46,26,31);
placed.forEach(([x,z,,s],i)=>patch(x,z,.49*s,.43*s,17,i));
for(let i=0;i<8;i++){
 const x=wx+Math.sin(i*.63)*.64-.26,z=wz+i*.46-2.00;
 if(span(x,z)<3.75)continue;
 const o=mesh(decor,new T.IcosahedronGeometry(1,1),stone[i%4],x,vergeGround(x,z)+.036,z);o.scale.set(.38,.064,.30);o.rotation.y=i*.58;
}
for(let i=0;i<260;i++){
 const x=-81.5+seed(i*19+51)*20.4,z=-11.0+seed(i*31+71)*10.6;
 if(span(x,z)<3.75||Math.hypot(x-wx,z-wz)<1.49)continue;
 const k=seed(i*47+99),a=i*2.39996,y=vergeGround(x,z)+.014;
 const p=[],uv=[];
 for(let j=0;j<4;j++){
  const b=a+j*1.61,dx=Math.cos(b),dz=Math.sin(b);
  p.push(x-.017*dz,y,z+.017*dx,x+.017*dz,y,z-.017*dx,x+dx*.145,y+.12+k*.21-j*.018,z+dz*.145);
  uv.push(0,0,1,0,.5,1);
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)).setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.computeVertexNormals();mesh(decor,g,greens[i%3]);
}
const verge=batch(decor);scene.add(verge);
scene.updateMatrixWorld(true);
const ray=new T.Raycaster(),metrics={route:0,clear:0,floor:0,hits:0};
for(let i=0;i<201;i++){
 const t=(i+.25)/201,a=at(t),d=tangent(t),b=V(-d.z,0,d.x);
 for(const y of [.12,1.12,1.75]){
  ray.set(a.clone().addScaledVector(b,-3.26).add(V(0,y,0)),b);ray.far=6.52;metrics.route++;
  if(!ray.intersectObjects([...additions,verge],true).length)metrics.clear++;
 }
 for(const x of [-2.68,0,2.68]){
  ray.set(a.clone().addScaledVector(b,x).add(V(0,1.6,0)),V(0,-1,0));ray.far=2;metrics.floor++;
  if(ray.intersectObject(newRoute.walk,false).length)metrics.hits++;
 }
}
const near=placed.map(([x,z,y,s])=>({local:[x,y,z],world:[-z-112,y,x+143],scale:s,centerFromRoute:span(x,z),retainedTreeMargin:oldGap(x,z)}));
sun.position.set(-96,31,29);sun.target.position.set(-69,0,-11);scene.updateMatrixWorld(true);
function shot(){
 const phone=innerWidth/innerHeight<.72,t={
   approach:[phone?[-77.0,2.55,-16.65]:[-77.6,2.63,-17.55],[-72.4,1.89,-8.65]],
   court:[phone?[-66.1,2.24,-7.8]:[-64.35,2.63,-7.9],[-75.0,1.75,-8.55]],
   quince:[phone?[-72.15,2.21,-10.40]:[-72.85,2.18,-10.58],[-70.0,2.18,-8.96]],
 }[view];
 camera.position.set(...t[0]);camera.lookAt(...t[1]);camera.fov=phone?61:51;camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();
 sky.position.set(camera.position.x,0,camera.position.z);renderer.setSize(innerWidth,innerHeight);renderer.shadowMap.needsUpdate=true;renderer.render(scene,camera);
}
shot();window.addEventListener('resize',shot);
window.quinceProof=()=>({view,basis,metrics,base:baseProof().crossingProof,near,cistern:{local:[wx,wy,wz],gap:span(wx,wz)},draws:renderer.info.render.calls,triangles:renderer.info.render.triangles});
document.documentElement.dataset.quince='ready';
