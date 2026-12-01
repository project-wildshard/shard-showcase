import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {stormStage} from '../stormglass-yard/scene.mjs';
import {emitters,makeRunoff} from './runoff.mjs';
const {scene,camera,renderer,sky,rain,go,local,route}=stormStage;
window.removeEventListener('resize',go);
const baseline=window.stormProof,opts=new URLSearchParams(location.search),view=opts.get('view')??'approach';
const root=(await new GLTFLoader().loadAsync('./wsc-prop-122-copper-rain-chain.glb')).scene;
const chains=emitters.map(({x,z})=>{
 const chain=root.clone(true);chain.position.set(...local(x,0,z));scene.add(chain);return chain;
});
const effect=makeRunoff(local);scene.add(effect.group);scene.updateMatrixWorld(true);
const V=(...p)=>new T.Vector3(...p);
const box=new T.Box3();for(const ch of chains)box.union(new T.Box3().setFromObject(ch));
let pathSamples=0,chainHits=0;
for(let k=1;k<route.length;k++){
 const [x,z]=route[k-1],[u,w]=route[k],L=Math.hypot(u-x,w-z),n=Math.ceil(L/.43);
 const ray=new T.Raycaster();
 for(let i=0;i<n;i++){
  const f=(i+.5)/n,wx=x+(u-x)*f,wz=z+(w-z)*f,side=V((z-w)/L,0,(u-x)/L);
  for(const y of [.34,1.35]){
   ray.set(V(...local(wx,y,wz)).addScaledVector(side,-.82),side);ray.far=1.64;pathSamples++;
   if(ray.intersectObjects(chains,true).length)chainHits++;
  }
 }
}
const optics=()=>{
 const phone=innerWidth/innerHeight<.72;
 const shots={
  approach:[phone?[130.42,2.65,13.02]:[130.06,2.68,13.00],[136.34,2.01,11.71]],
  eave:[phone?[140.16,2.35,13.20]:[141.72,2.29,13.20],[135.95,2.06,11.39]],
  detail:[phone?[138.70,1.48,13.57]:[138.84,1.61,13.66],[137.31,.98,11.94]]
 };
 const [a,b]=shots[view]??shots.approach;
 camera.position.set(...local(...a));camera.lookAt(...local(...b));camera.aspect=innerWidth/innerHeight;
 camera.fov=phone?67:52;camera.updateProjectionMatrix();
 for(const back of [sky,rain])back.position.set(camera.position.x,0,camera.position.z);
 renderer.setSize(innerWidth,innerHeight);
};
const render=(t)=>{const f=effect.at(t);renderer.render(scene,camera);return f;};
let t=Number(opts.get('t')??'.73');if(!Number.isFinite(t))t=.73;
const animate=!opts.has('still')&&!matchMedia('(prefers-reduced-motion: reduce)').matches;
optics();render(t);
window.addEventListener('resize',()=>{optics();render(t);});
if(animate){const start=performance.now();function tick(ts){t=(ts-start)/1000;render(t);requestAnimationFrame(tick)}requestAnimationFrame(tick);}
window.leewardProof=(dt)=>{const f=render(dt??t),m=baseline();return {view,origin:m.origin,controls:m.entries.map(a=>a.control),wallSegments:m.wallSegments,
 floor:m.checked,ground:m.hit,routeHits:m.blocked,baseClear:m.clearance,pathSamples,chainHits,
 chainCount:chains.length,chainBounds:box.min.toArray().concat(box.max.toArray()),effect:f,animate,draws:renderer.info.render.calls,triangles:renderer.info.render.triangles};};
document.documentElement.dataset.leeward='ready';
