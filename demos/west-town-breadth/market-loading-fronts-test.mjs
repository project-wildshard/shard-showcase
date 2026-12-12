import * as T from 'three';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {buildWeighEastWorkfront,buildLoadingHood} from './market-loading-fronts.mjs';
import {drafter,prism,surf} from './rebuilt-block.mjs';
import {poses} from './poses.mjs';
const raw=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const lots=JSON.parse(await readFile(new URL('../baseline/town-lots.json',import.meta.url),'utf8'));
const {scene:base}=await new GLTFLoader().register(()=>({name:'test-texture',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.byteLength),'');
base.updateMatrixWorld(true);
const native=[],V=(...q)=>new T.Vector3(...q), ray=new T.Raycaster();
base.traverse(o=>{if(o.isMesh)native.push([o,o.geometry,o.matrixWorld.elements.slice(),o.visible,new T.Box3().setFromObject(o,true)]);});
const floorY=(x,z)=>{
 const near=native.filter(([, , , ,b])=>b.min.x<=x&&b.max.x>=x&&b.min.z<=z&&b.max.z>=z&&b.min.y<=.63).map(([o])=>o);
 ray.set(V(x,.63,z),V(0,-1,0));ray.far=.93;
 return ray.intersectObjects(near,false)[0]?.point.y??null;
};
const groups=[];
const make=(t,build)=>{
 const d=drafter(),group=new T.Group();
 const proof=build({d,t,prism,surf});
 const triangles=d.attach(group);group.updateMatrixWorld(true);groups.push(group);
 return {proof,triangles,bounds:new T.Box3().setFromObject(group,true),group};
};
const w=lots[4],a=lots[1],cx=(a.x0+a.x1)/2;
assert.equal(w.x1,-104);assert.equal(w.z1,18);assert.equal(a.z1,20);
const E=w.x1-.36,Z=(w.z0+w.z1)/2;
const east=make(new T.Matrix4().makeRotationY(Math.PI/2).setPosition(E,0,Z),
 args=>buildWeighEastWorkfront({...args,w:w.z1-w.z0-.72,h:w.h}));
const rear=make(new T.Matrix4().makeTranslation((w.x0+w.x1)/2,0,w.z1-.36),
 args=>buildLoadingHood({...args,site:'weigh'}));
const arms=make(new T.Matrix4().makeTranslation(cx,0,a.z1-.4),
 args=>buildLoadingHood({...args,site:'armory'}));
assert(east.bounds.max.x<E+.769&&east.proof.stoneBlocks>=87&&east.proof.wedges===70);
assert(arms.bounds.max.z<=20.76&&arms.bounds.min.y>=2.89&&arms.proof.roof.span>4.35);
assert(rear.bounds.max.z<=18.39&&rear.bounds.min.y>=.03&&rear.proof.cornerCourses>=9&&rear.bounds.min.x>=-119.84);
assert(east.proof.doorAxis===.94&&east.proof.roof.shingle>=180);
const down=V(0,1,0),source=[];
const hit=(o,p,n,limit)=>{
 ray.set(V(...p),n);ray.far=limit;
 return ray.intersectObjects(o.children,false)[0]??null;
};
let passage=0,door=0,recess=0,hoodRays=0,cornerFit=0;
for(let z=5.98;z<18.05;z+=.10)for(const x of [-103.56,-103.46,-103.21,-102.96,-102.72,-102.45]){
 assert.equal(hit(east.group,[x,.065,z],down,2.44),null,[x,z]);
 const g=floorY(x,z);assert(g!==null&&g>=-.11&&g<=.3,[x,z,g]);passage++;
}
for(let x=-73;x<-56.6;x+=.137)for(let z=19.81;z<22;z+=.21){
 assert.equal(hit(arms.group,[x,.063,z],down,2.51),null);
 door++;
}
for(let x=-120.1;x<-104;x+=.147)for(let z=17.94;z<19.71;z+=.18){
 assert.equal(hit(rear.group,[x,.063,z],down,2.51),null);
 door++;
}
for(const v of east.proof.bays){
 for(const k of [-.31,-.19,.07,.19,.34])for(const f of [.24,.54,.77]){
  const q=[E+.8,v.b+(v.s-v.b)*f,Z-v.x-v.w*k],d=hit(east.group,q,V(-1,0,0),1.55);
  assert(d&&d.point.x<E+(v.door?.002:.205),[q,d?.point.toArray()]);
  if(!v.door)assert(d.point.x<E-.085,[q,d?.point.toArray()]);
  recess++;
 }
}
for(const [g,x0,x1,z] of [[arms.group,-68.35,-64.34,20.20],[rear.group,-119.23,-115.86,17.99]]){
 for(let x=x0;x<x1;x+=.137){
  const h=hit(g,[x,8.2,z],V(0,-1,0),3.5);
  if(h){assert(h.point.y>=5.83);hoodRays++;}
 }
}
assert(hoodRays>=40);
for(let y=.13;y<2.61;y+=.048){
 const west=hit(rear.group,[-120.1,y,17.46],V(1,0,0),.6);
 const south=hit(rear.group,[-119.29,y,18.19],V(0,0,-1),.62);
 if(west&&south){
  assert(west.point.x>-119.83&&west.point.x<-119.72);
  assert(south.point.z>17.74&&south.point.z<17.83);
  cornerFit++;
 }
}
assert(cornerFit>=36);
for(const key of ['market-smith-south','weigh-east-walk','weigh-house-southwest','w278-25-south-east']){
 const p=poses[key],y=floorY(p.eye[0],p.eye[2]);assert(y!==null&&Math.abs(y+1.7-p.eye[1])<.097,[p,y]);source.push({key,...p,ground:y});
}
for(const [o,g,m,visible] of native){
 assert.equal(o.geometry,g);assert.deepEqual(o.matrixWorld.elements,m);assert.equal(o.visible,visible);
}
console.log(JSON.stringify({east:east.proof,arms:arms.proof,rear:rear.proof,nativeMeshes:native.length,passage,door,recess,hoodRays,cornerFit,
 seats:Object.fromEntries(source.map(({key,...p})=>[key,p]))},null,2));
