import * as T from 'three';
import {groundAtWalk,WATER} from './world.mjs';
import {saltglassSeat,saltglassLocal,SALTGLASS} from './saltglass-archipelago-field.mjs';
import {makeBlackglassSkiff} from './blackglass-skiff.mjs';
import {hullAdmissible} from './blackglass-skiff-route.mjs';
const v=-620;
const H=(u,z=v)=>{const p=saltglassSeat(u,z);return groundAtWalk(p.x,p.z);};
export const saltglassBearings=[Math.PI*.5+SALTGLASS.yaw,Math.PI*1.5+SALTGLASS.yaw];
export const saltglassDocks=[{name:'Trade Pier',...saltglassSeat(-383,v),foot:saltglassSeat(-393.4,v)},
 {name:'East Spit',...saltglassSeat(335,v),foot:saltglassSeat(342.8,v)}];
export const saltglassFerryEntry={...saltglassSeat(-398.5,v),yaw:saltglassBearings[0],pitch:-.039};
const ramp=u=>8.15+(11.55-8.15)*Math.max(0,Math.min(1,(u-342)/68));
export function saltglassFerryFloor(x,z,g,feet){
 const q=saltglassLocal(x,z);if(q.u<341.5||q.u>410||Math.abs(q.v-v)>2.26||feet<ramp(q.u)-1.07)return g;
 return Math.max(g,ramp(q.u));
}
export function saltglassAtDock(i,x,z,feet){
 const q=saltglassDocks[i].foot;
 return Math.hypot(x-q.x,z-q.z)<3.8&&Math.abs(feet-8.12)<1.19;
}
export function saltglassMooring(s){
 if(Math.abs(s.vesselSpeed)>=2.5)return -1;
 return saltglassDocks.findIndex(q=>Math.hypot(s.x-q.x,s.z-q.z)<5.2);
}
export function saltglassHull(x,z,bearing){
 const q=saltglassLocal(x,z),across=Math.abs(q.v-v);
 if(across<4.75&&(q.u<-387.2||q.u>337.85))return false;
 return true;
}
export function saltglassReady(i){
 const a=saltglassDocks[i],yaw=saltglassBearings[i];
 return hullAdmissible(a.x,a.z,yaw,groundAtWalk)&&saltglassHull(a.x,a.z,yaw);
}
export function buildSaltglassLanding(){
 const entry=saltglassSeat(342,v),root=new T.Group();root.position.set(entry.x,0,entry.z);root.rotation.y=SALTGLASS.yaw;root.name='East Spit · shallow draft landing';
 const material=new T.MeshStandardMaterial({roughness:.92}),geom=new T.BoxGeometry(1,1,1);
 const batch=new T.InstancedMesh(geom,material,247),mesh=new T.Object3D();let count=0;
 const plank=new T.Color('#9d8163'),post=new T.Color('#5f5549');
 function a(x,y,z,w,h,d,color){
  mesh.position.set(x-342,y,z);mesh.scale.set(w,h,d);mesh.updateMatrix();batch.setMatrixAt(count,mesh.matrix);batch.setColorAt(count++,color);
 }
 for(let j=0;j<208;j++){
  const u=342+68*(j+.5)/208;
  a(u,ramp(u)-.106,0,.323,.212,4.48,plank.clone().multiplyScalar(.84+.15*Math.sin(j*2.17)**2));
 }
 let supports=0;
 for(let u=343;u<408;u+=4.72){
  for(const q of [-1.99,1.99]){
   const g=H(u,v+q)-.26,roof=ramp(u)+1.13;
   if(roof>g){a(u,(g+roof)*.5,q,.29,roof-g,.29,post);supports++;}
  }
 }
 for(const u of [343,345.5,348,386,388.5,391]){
  const y=ramp(u);
  a(u,y-.17,0,.21,.34,4.80,post);
 }
 batch.count=count;batch.castShadow=batch.receiveShadow=true;batch.computeBoundingSphere();root.add(batch);
 return {root,supports,dispose(){batch.dispose();geom.dispose();material.dispose();}};
}
export function makeSaltglassFerry(){
 const f=makeBlackglassSkiff();
 f.root.name='Saltglass courier skiff';
 // Indigo pennant marks the shallow-water courier; it ships with the
 // standard game hull so collision and water cutout remain exact.
 const g=new T.PlaneGeometry(.94,.63,5,2),m=new T.MeshStandardMaterial({color:'#37536a',side:T.DoubleSide,roughness:.91});
 const p=new T.Mesh(g,m);p.position.set(.38,1.88,1.15);p.rotation.y=Math.PI*.13;f.root.add(p);return f;
}
