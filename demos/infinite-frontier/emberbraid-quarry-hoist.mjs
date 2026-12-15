import * as T from 'three';
import {groundAtWalk,hash} from './world.mjs';
import {emberSeat,emberAxis,EMBERBRAID,emberQuarryAt,emberLocal} from './emberbraid-fan-field.mjs';
const X=601,Z=emberAxis(X)-673,origin=emberSeat(X,Z),V=(a=0,b=0,c=0)=>new T.Vector3(a,b,c),U=V(0,1),r=(i,j)=>hash(i,j,715437);
const C=x=>new T.Color(x),mix=(a,b,u)=>a.clone().lerp(b,u),oak=C('#705241'),dry=C('#aa8862'),brass=C('#af7852'),iron=C('#50615f'),hemp=C('#8a765a'),stone=C('#ba947c');
const PILLARS=[[0,-2.7],[5.41,-2.7],[0,2.7],[5.41,2.7],[32.8,-2.9],[37.6,-2.9],[32.8,2.9],[37.6,2.9]];
const site=(a,b)=>emberSeat(X+a,Z+b),floor=(a,b)=>{const q=site(a,b);return groundAtWalk(q.x,q.z);};
export const emberHoistNear=(x,z)=>Math.hypot(x-origin.x,z-origin.z)<1240;
export function buildEmberHoist(){
 const root=new T.Group();root.name='Emberbraid · Copper Quarry cable works';root.position.set(origin.x,0,origin.z);root.rotation.y=EMBERBRAID.yaw;
 const data=[[],[],[]],o=new T.Object3D(),q=new T.Quaternion(),Q=new T.Quaternion(),v=V();
 const a=floor(2.6,0)+24.3,b=floor(35.5,0)+24.3;
 const path=t=>V(2.6+32.9*t,a+(b-a)*t-2*Math.sin(Math.PI*t),0);
 const plume=(i,p,s,c,q=Q)=>data[i].push([p,s,c,q.clone()]);
 const beams=[new T.BoxGeometry(1,1,1),new T.CylinderGeometry(.47,.56,1,10),new T.DodecahedronGeometry(.66)];
 const coat=new T.MeshStandardMaterial({roughness:.91,vertexColors:false});
 const hardware=new T.MeshStandardMaterial({color:'#755d4f',roughness:.57,metalness:.54});
 const wireMat=new T.MeshStandardMaterial({color:'#6e5847',roughness:.78,metalness:.19});
 const rustRim=new T.TorusGeometry(.95,.116,12,48),discMat=new T.MeshStandardMaterial({color:'#87694e',roughness:.66,metalness:.27});
 function beam(i,a,b,w,t,k){
  const d=b.clone().sub(a);q.setFromUnitVectors(U,d.clone().normalize());
  plume(i,a.clone().lerp(b,.5),V(w,d.length(),t),k,q);
 }
 const wheels=[],h=(i)=>i<4?a:b;
 for(const [i,[x,z]] of PILLARS.entries()){
  const y=floor(x,z)-.2,top=h(i)-.72;
  beam(0,V(x,y,z),V(x+(i%2?-.23:.22),top,z-(i%4<2?-.21:.21)),.48,.42,mix(oak,dry,.43+.20*r(i,47)));
  plume(2,V(x,y+.29,z),V(1.54,.94,1.29),mix(iron,stone,.66+.11*r(i,61)));
  for(const j of [-1,1])plume(1,V(x,y+.53,z+j*.17),V(.032,.23,.032),brass);
 }
 for(const [base,e] of [[0,a],[4,b]]){
  const f=(j,y)=>{
   const [x,z]=PILLARS[base+j];return V(x,y,z);
  };
  for(const [i,j] of [[0,1],[0,2],[1,3],[2,3]]){
   beam(0,f(i,e-.69),f(j,e-.69),.30,.28,oak);
   beam(0,f(i,e-3.46),f(j,e-3.46),.21,.17,dry);
   beam(0,f(i,e-3.46),f(i,e-.70).lerp(f(j,e-.70),.66),.16,.19,oak);
   for(const k of [7.5,11.6,15.8,19.6]){
    beam(0,f(i,e-k),f(j,e-k),.23,.20,mix(oak,dry,.36));
    beam(0,f(i,e-k),f(j,e-k+3.2),.133,.136,oak);
   }

  }
  const x=base?35.4:2.60;
  beam(1,V(x,e-.67,-3.02),V(x,e-.67,3.02),.13,.13,iron);
  const wheel=new T.Group();wheel.position.set(x,e-.52,0);
  const ring=new T.Mesh(rustRim,discMat);wheel.add(ring);
  const spokeGeo=new T.CylinderGeometry(.043,.043,.96,7);
  for(let n=0;n<12;n++){
   const a0=n*2*Math.PI/12,spoke=new T.Mesh(spokeGeo,hardware);
   spoke.position.set(Math.cos(a0)*.48,Math.sin(a0)*.48,0);spoke.rotation.z=a0-Math.PI/2;wheel.add(spoke);
  }
  wheel.userData.spokes=spokeGeo;wheel.castShadow=true;root.add(wheel);wheels.push(wheel);
 }
 const cableCurve=new T.CatmullRomCurve3(Array.from({length:33},(_,i)=>path(i/32)));
 const cableGeo=new T.TubeGeometry(cableCurve,40,.041,6,false);
 const cable=new T.Mesh(cableGeo,wireMat);root.add(cable);
 const carrier=new T.Group(),cordGeo=new T.CylinderGeometry(.036,.039,1.57,8),slat=new T.BoxGeometry(1.16,.14,.16),cargoMat=new T.MeshStandardMaterial({color:'#997458',roughness:.87}),bin=new T.BoxGeometry(1.13,.63,1.16);
 for(const x of [-.55,.55])for(const z of [-.55,.55]){
  const line=new T.Mesh(cordGeo,wireMat);line.rotation.z=x*.36;line.rotation.x=z*.31;line.position.set(x*.47,-.80,z*.47);carrier.add(line);
 }
 const back=new T.Mesh(bin,cargoMat);back.position.y=-1.93;carrier.add(back);
 for(let i=0;i<7;i++){
  for(const s of [-1,1]){
   const board=new T.Mesh(slat,wireMat);board.position.set(0,-1.77-i*.06,s*.58);board.rotation.y=i*.012;carrier.add(board);
  }
 }
 root.add(carrier);
 const structures=data.map((a,i)=>{
  const m=new T.InstancedMesh(beams[i],coat,a.length);
  for(const [j,[p,s,k,r]] of a.entries()){
   o.position.copy(p);o.scale.copy(s);o.quaternion.copy(r);o.updateMatrix();m.setMatrixAt(j,o.matrix);m.setColorAt(j,k);
  }
  m.castShadow=m.receiveShadow=true;m.computeBoundingSphere();root.add(m);return m;
 });
 let carrierPhase=.12;
 function update(t){
  const phase=.055*t+.133*Math.sin(t*.11),a=.12+.76*(.50-.50*Math.cos(phase*2*Math.PI));
  carrier.position.copy(path(a));carrier.rotation.y=.09*Math.sin(t*.80);carrier.rotation.z=.048*Math.sin(t*1.65);
  for(const o of wheels)o.rotation.z=a*32.9/.95;
  carrierPhase=a;return a;
 }
 update(0);
 return {root,receipt:{towers:2,cableMetres:cableCurve.getLength(),minGroundClearance:Math.min(...Array.from({length:81},(_,i)=>{const p=path(i/80);return p.y-floor(p.x,p.z);})),groundedFeet:8,cableCarrier:true},update,carrierPhase(){return carrierPhase;},clear(p,x,z){
  const g=emberLocal(x,z),a=g.s-X,b=g.v-Z;
  if(Math.abs(a)>42||Math.abs(b)>6)return true;
  return PILLARS.every(([x,z])=>Math.hypot(a-x,b-z)>.31);
 },dispose(){
  for(const x of structures)x.dispose();
  for(const w of wheels)w.userData.spokes.dispose();
  for(const x of [...beams,coat,wireMat,hardware,rustRim,discMat,cableGeo,cordGeo,slat,bin,cargoMat])x.dispose();
 }};
}
