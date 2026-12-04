import * as T from 'three';
import {basin,tap} from '../rook-washstand/kit.mjs';
import {washWater} from '../rook-washstand/water.mjs';
import {buildHero,waterY,mouth,impact,drain} from './hero.mjs';
import {flow} from './flow.mjs';
import {setCourt} from './court.mjs';
import {drapedLinen} from './linen.mjs';
export function assembleStudy({scene,camera,paved,layers,blocked,dress,r,curve,opt,reflectDetail=null}){
 const yard=opt.get('take')==='hero';
 const V=(...v)=>new T.Vector3(...v),target=V(-3.26,1.01,-4.96),datum=V(-3.26,.056,-4.99);
 const control=new T.Group();control.add(basin(),tap());
 const o=yard?buildHero():control,fx=yard?flow():washWater();
 o.position.copy(datum);fx.root.position.copy(datum);
 const court=setCourt({scene,datum,opt,hero:yard});
 const linen=yard&&opt.get('awning')!=='legacy'?drapedLinen():null;
 if(linen){for(let i=0;i<16;i++){linen.userData.pose(i/4);linen.geometry.computeBoundingBox();
  const b=linen.geometry.boundingBox;if(b.max.z>.434||b.min.y<.354||b.min.x<-.761)throw Error('Folded linen exceeded tested envelope');}
  linen.userData.pose(.0);linen.geometry.computeBoundingBox();o.add(linen);
 }
 scene.add(o,fx.root);scene.updateMatrixWorld(true);
 const bounds=new T.Box3().setFromObject(o,true);
 if(bounds.min.z< -5.64||bounds.max.z> -4.35||bounds.min.x<-4.28||bounds.max.x>-2.24)throw Error('Washstand out of original placement envelope: '+JSON.stringify([bounds.min,bounds.max]));
 const blockedBox=[...blocked,...dress].map(m=>[m.name,new T.Box3().setFromObject(m,true)]);
 const exclusions=blockedBox.filter(([n,b])=>b.intersectsBox(bounds));
 if(exclusions.length)throw Error('Archived fixture overlap: '+JSON.stringify(exclusions));
 const routeMin={x:0,margin:Infinity};
 const verify=(x,z)=>{
  const m=z-bounds.max.z;
  if(x>=bounds.min.x-.32&&x<=bounds.max.x+.32&&m<routeMin.margin){routeMin.x=x;routeMin.margin=m;}
  if(x>=bounds.min.x-.32&&x<=bounds.max.x+.32&&m<.40)throw Error('Protected route affected');
 };
 const ray=new T.Raycaster(),down=V(0,-1,0);
 let roots=0;
 for(const x of [-.587,.587])for(const dx of [-.12,0,.12])for(const dz of [-.19,0,.19]){
  ray.set(V(datum.x+x+dx,2,datum.z+dz),down);
  const hit=ray.intersectObjects([paved,layers],true)[0];
  if(!hit||Math.abs(hit.point.y-datum.y)>.047)throw Error('Washstand support not grounded '+(hit?.point.y));
  roots++;
 }
 let pulses=0,maxSplash=0;
 for(let i=0;i<96;i++){
  const f=fx.setTime(fx.period*i/96);
  if(yard&&(f.minY<waterY||f.maxY>mouth[1]+.001||f.maxWidth>.151))throw Error('Invalid water envelope: '+JSON.stringify(f));
  if(yard)maxSplash=Math.max(maxSplash,f.maxWidth);pulses++;
 }
 fx.setTime(.45);
 const focus=V(-3.26,1.045,-4.94);
 const proof={case:yard?'hero':'original',draft:true,placement:datum.toArray(),
  court,linenPhases:linen?16:0,bounds:[bounds.min.toArray(),bounds.max.toArray()],excludedFixtures:exclusions.length,footSamples:roots,flowPhases:pulses,maximumSplashRadiusM:yard?maxSplash:null,
  fluid:yard?{waterY,mouth,impact,drain,mouthToWaterM:mouth[1]-waterY}:null,routeMin,artSource:'d6bc4facdc0a3dec64236a002dbafbdde5aeaf64',streetSource:'ec595165edeef9ccf84dd9a84cfdcb751241f56b'};
 return {proof,checkRoute:verify,setTime:t=>{linen?.userData.pose(t);return fx.setTime(t);},lookAt(p,a,u){
   const linger=T.MathUtils.smoothstep(u,.055,.29)*(1-T.MathUtils.smoothstep(u,.57,.87));
   return a.lerp(focus,.93*linger);
  },detail(){
   const phone=innerWidth<600;
   camera.position.set(-2.08,1.51,-3.18);camera.lookAt(target);
   camera.fov=phone?54:45;camera.updateProjectionMatrix();
   reflectDetail?.();r.render(scene,camera);
 }};
}
