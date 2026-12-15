import * as T from 'three';
import {waterLift} from './blackglass-skiff-route.mjs';
import {WATER} from './world.mjs';
import {NACRE_FAIRWAY_MARKS} from './nacre-fairway-field.mjs';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
const tau=Math.PI*2,up=V(0,1),soot='#262f2b',salt='#d4c6a3',bronze='#857656';
const lathe=pts=>new T.LatheGeometry(pts.map(([r,y])=>new T.Vector2(r,y)),28);
const iron=new T.MeshStandardMaterial({vertexColors:true,roughness:.72,metalness:.19});
const svelte=(value)=>Math.max(0,Math.min(1,value));
function cast(){
 const xyz=[],normal=[],rgb=[],mx=new T.Matrix4(),rot=new T.Quaternion();
 function add(g,paint,center=V(),q=new T.Quaternion(),sc=V(1,1,1),age=0){
  const geom=g.index?g.toNonIndexed():g,col=new T.Color(paint),saltTone=new T.Color(salt),oxide=new T.Color('#485152');
  mx.compose(center,q,sc);geom.applyMatrix4(mx);
  const p=geom.attributes.position,n=geom.attributes.normal;
  for(let i=0;i<p.count;i++){
   const x=p.getX(i),y=p.getY(i),z=p.getZ(i);
   xyz.push(x,y,z);normal.push(n.getX(i),n.getY(i),n.getZ(i));
   const t=.5+.5*Math.sin(x*18+y*23+z*9+.9*Math.sin(z*8-y*13));
   const wear=age*svelte((t-.63)*2.25),skirt=age*svelte(.30-y)*.55;
   const c=col.clone().lerp(saltTone,wear*.57).lerp(oxide,skirt).multiplyScalar(.85+.18*t);
   rgb.push(c.r,c.g,c.b);
  }
  if(geom!==g)geom.dispose();g.dispose();
 }
 function brace(p,q,r,c){
  const d=q.clone().sub(p);
  rot.setFromUnitVectors(up,d.clone().normalize());
  add(new T.CylinderGeometry(r*.92,r,d.length(),7),c,p.clone().lerp(q,.5),rot,V(1,1,1),.23);
 }
 function mesh(){
  const g=new T.BufferGeometry();
  for(const [name,data] of [['position',xyz],['normal',normal],['color',rgb]])g.setAttribute(name,new T.Float32BufferAttribute(data,3));
  g.computeBoundingSphere();return new T.Mesh(g,iron);
 }
 return {add,brace,mesh};
}
function build(mark){
 const f=cast(),root=new T.Group(),top=mark.height-1.07;
 root.name=mark.id;root.position.set(mark.x,WATER,mark.z);
 f.add(lathe([[0,-.76],[.48,-.76],[.83,-.57],[1.17,-.24],[1.18,.04],[1.07,.27],[.79,.43],[0,.43]]),mark.paint,V(),new T.Quaternion(),V(1,1,1),.61);
 f.add(lathe([[1.11,-.17],[1.138,-.17],[1.151,.002],[1.127,.012]]),soot,V(),new T.Quaternion(),V(1,1,1),.34);
 f.add(lathe([[1.046,.277],[1.10,.25],[1.098,.19],[1.026,.204]]),salt,V(),new T.Quaternion(),V(1,1,1),.48);
 const legs=mark.kind==='tripod'?3:4,spread=mark.kind==='diamond'?.58:.69;
 for(let i=0;i<legs;i++){
  const a=(i+.14)*tau/legs,b=(i+1.14)*tau/legs;
  const foot=V(Math.cos(a)*spread,.41,Math.sin(a)*spread),head=V(Math.cos(a)*.22,top,Math.sin(a)*.22);
  f.brace(foot,head,.066,soot);
  f.brace(foot.clone().lerp(head,.18),V(Math.cos(b)*.38,top*.69,Math.sin(b)*.38),.031,mark.paint);
  f.brace(foot.clone().lerp(head,.49),V(Math.cos(b)*.32,top*.55,Math.sin(b)*.32),.036,bronze);
 }
 f.add(new T.CylinderGeometry(.41,.46,.21,18),bronze,V(0,top+.02,0),new T.Quaternion(),V(1,1,1),.36);
 f.add(lathe([[.51,top+.56],[.39,top+.635],[.29,top+.737],[.16,top+.806],[.03,top+.93],[0,top+.93]]),soot,V(),new T.Quaternion(),V(1,1,1),.25);
 for(let i=0;i<7;i++){
  const a=i*tau/7,x=Math.cos(a)*.32,z=Math.sin(a)*.32;
  f.brace(V(x,top+.11,z),V(x,top+.55,z),.031,bronze);
 }
 if(mark.kind==='diamond'){
  const r=.45,w=.44,y=top-1.04,rot=-.48;
  const at=(x,dy)=>V(Math.cos(rot)*x,y+dy,Math.sin(rot)*x);
  const path=[at(0,r),at(w,0),at(0,-r),at(-w,0),at(0,r)];
  for(let i=1;i<path.length;i++)f.brace(path[i-1],path[i],.050,salt);
  f.brace(at(-w,0),at(w,0),.032,mark.paint);
 }
 const structure=f.mesh();
 structure.castShadow=false;structure.receiveShadow=true;
 const lamp=new T.Mesh(new T.CylinderGeometry(.285,.27,.44,16),new T.MeshStandardMaterial({
  color:mark.lamp,emissive:mark.lamp,emissiveIntensity:.29,roughness:.35,metalness:.04
 }));
 lamp.position.y=top+.33;root.add(structure,lamp);
 return {root,structure,lamp,mark};
}
export function buildNacreFairwayBuoys(){
 const root=new T.Group(),buoys=NACRE_FAIRWAY_MARKS.map(build);
 root.name='Nacre waterway · fairway buoys';root.add(...buoys.map(x=>x.root));
 let shown=0,clock=0;
 function tick(t,x,z){
  shown=0;clock=t;
  for(const [i,b] of buoys.entries()){
   const p=b.mark;b.root.visible=Math.hypot(p.x-x,p.z-z)<1110;
   if(!b.root.visible)continue;
   shown++;
   const ph=t*(.86+.06*i)+i*1.58;
   b.root.position.y=WATER+waterLift(p.x,p.z,t)*1.44+.04*Math.sin(ph*1.7);
   b.root.rotation.x=.032*Math.sin(ph);b.root.rotation.z=.050*Math.cos(ph*.91+.5);
   b.lamp.material.emissiveIntensity=.21+.19*(.5+.5*Math.sin(t*.88+i*1.42))**2;
  }
 }
 return {root,tick,receipt:{markers:3,draws:6,designs:NACRE_FAIRWAY_MARKS.map(x=>x.kind)},state:()=>({shown,clock}),
  dispose(){for(const b of buoys){b.structure.geometry.dispose();b.lamp.geometry.dispose();b.lamp.material.dispose();}}};
}
