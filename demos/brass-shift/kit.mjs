import * as T from 'three';
import {mergeVertices,mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
const V=(x,y,z)=>new T.Vector3(x,y,z);
export const pivot=V(-4.5,4.0,0);
export function rand(seed){return()=>{seed=(Math.imul(seed,1664525)+1013904223)|0;return (seed>>>0)/4294967296}}
const materials={
 paint:[0x213332,.49,.45],edge:[0x456164,.52,.39],hammered:[0x936b3d,.58,.48],
 brass:[0xce9a57,.58,.38], dark:[0x222925,.36,.73], slot:[0x121c17,.18,.58],
 enamel:[0x214c40,.27,.36], copper:[0x81503d,.55,.47], pale:[0xffdb9e,.24,.57],
 amber:[0xc26b30,.32,.44], opal:[0xffd383,.12,.39], cold:[0x7eb5aa,.39,.39],
 slate:[0x516161,.61,.58], oxide:[0x985735,.41,.64], patina:[0x516d58,.54,.58]
};
const mats=Object.fromEntries(Object.entries(materials).map(([m,[color,metalness,roughness]])=>[m,new T.MeshStandardMaterial({color,metalness,roughness})]));
mats.opal.emissive.setHex(0x9f510f);mats.opal.emissiveIntensity=.49;
class Work{
 bins=new Map();
 item(g,m,pos=V(0,0,0),quat=new T.Quaternion(), scale=V(1,1,1)){
  const o=(g.index?g.toNonIndexed():g).applyMatrix4(new T.Matrix4().compose(pos,quat,scale));
  if(!this.bins.has(m))this.bins.set(m,[]);
  this.bins.get(m).push(o);
 }
 box(x,y,z,w,h,d,m,ax=0,ay=0,az=0){
  this.item(new T.BoxGeometry(w,h,d),m,V(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(ax,ay,az)));
 }
 rod(a,b,r,m,n=9,r2=r){
  const d=b.clone().sub(a);
  this.item(new T.CylinderGeometry(r2,r,d.length(),n),m,a.clone().lerp(b,.5),new T.Quaternion().setFromUnitVectors(V(0,1,0),d.normalize()));
 }
 bar(a,b,x,z,m){
  const d=b.clone().sub(a);
  this.item(new T.BoxGeometry(x,d.length(),z),m,a.clone().lerp(b,.5),new T.Quaternion().setFromUnitVectors(V(0,1,0),d.normalize()));
 }
 disc(x,y,z,a,b,h,m,n=16){
  this.item(new T.CylinderGeometry(a,b,h,n),m,V(x,y,z));
 }
 quad(a,b,c,d,m){
  const g=new T.BufferGeometry().setFromPoints([a,b,c,a,c,d]);
  g.setAttribute('uv',new T.Float32BufferAttribute([0,0,1,0,1,1,0,0,1,1,0,1],2));
  g.computeVertexNormals();
  this.item(g,m);
 }
 done(name){
  const group=new T.Group();group.name=name;
  for(const [m,parts] of this.bins){
   const mesh=new T.Mesh(mergeVertices(mergeGeometries(parts)),mats[m]);
   mesh.name=m;mesh.castShadow=!m.endsWith('pane');mesh.receiveShadow=!m.endsWith('pane');mesh.renderOrder=m.endsWith('pane')?1:0;group.add(mesh);
  }
  return group;
 }
}
export function canopy(){
 const w=new Work(),Spans=[-2.8,-1.44,0,1.44,2.8],segments=32;
 const zt=i=>(i/segments-.5)*9.34;
 const height=z=>.96+1.51*Math.cos(z/4.67*Math.PI/2);
 for(const x of [-2.35,0,2.35])for(const z of [-4.00,4.00]){
  w.box(x,.092,z,.56,.184,.68,'slate');
  w.box(x,.395,z,.210,.635,.22,'paint');
  w.box(x,.74,z,.40,.14,.37,'edge');
  for(const dx of [-.17,.17])for(const dz of [-.218,.218])w.disc(x+dx,.194,z+dz,.037,.041,.034,'brass',8);
  for(const s of [-1,1])w.bar(V(x,.30,z),V(x+s*.62,.79,z),.082,.074,'hammered');
 }
 for(const z of [-4.32,4.32]){
  w.box(0,.86,z,5.83,.22,.32,'edge');w.box(0,.63,z,5.72,.11,.16,'copper');
  w.box(0,.81,z+Math.sign(z)*.187,5.58,.08,.043,'brass');
  for(let j=0;j<=18;j++){
   const x=(j-9)*.29;const g=new T.SphereGeometry(.047,8,5);
   w.item(g,'hammered',V(x,.88,z+Math.sign(z)*.194),new T.Quaternion(),V(.8,.8,.5));
  }
 }
 for(const x of Spans){
  for(let i=0;i<segments;i++){
   const z0=zt(i),z1=zt(i+1),a=V(x,height(z0),z0),b=V(x,height(z1),z1);
   w.bar(a,b,x===Spans[0]||x===Spans.at(-1)?.13:.09,.14,'paint');
   if(i%4===0&&i>0&&i<segments-3){
    const inner=z0,delta=.11*Math.sign(inner);
    w.rod(V(x, height(inner)-.41,inner),V(x, height(inner)-.04,inner-delta),.038,'edge',8);
    w.rod(V(x, height(inner)-.41,inner),V(x, height(inner+.46)-.07,inner+.46-delta),.031,'hammered',8);
   }
  }
 }
 for(let bay=0;bay<Spans.length-1;bay++)for(let j=0;j<segments;j++){
  const x0=Spans[bay]+.026,x1=Spans[bay+1]-.026,z0=zt(j),z1=zt(j+1),y0=height(z0)+.026,y1=height(z1)+.026;
  // A narrow open ridge slot emits a stripe of daylight onto the floor.
  if(j>=15&&j<=16)continue;
  const tones=['copper','oxide','patina','oxide','copper','slate'];
  const m=tones[(rand((bay+2)*83+(j+Math.floor(j/4))*59)()*24|0)%tones.length];
  w.quad(V(x0,y0,z0),V(x0,y1,z1),V(x1,y1,z1),V(x1,y0,z0),m);
  w.quad(V(x0,y0-.027,z0),V(x1,y0-.027,z0),V(x1,y1-.027,z1),V(x0,y1-.027,z1),'oxide');
  if(bay===0)w.bar(V(x0,y0+.028,z0),V(Spans.at(-1),y0+.028,z0),.030,.056,'hammered');
 }
 for(const z of [-1.38,1.38])for(const x of [-2.67,2.67]){
  w.box(x,height(z)-.29,z,.19,.22,.76,'paint');
  w.box(x,height(z)-.39,z,.166,.06,.63,'opal');
  w.box(x,height(z)-.39,z,.19,.09,.043,'dark');
 }
 return w.done('Brass Shift sidewall canopy');
}
function round(w,x,y,z,a,b,d,mat,n=40){
 w.item(new T.CylinderGeometry(a,b,d,n),mat,V(x,y,z),new T.Quaternion().setFromAxisAngle(V(0,0,1),Math.PI/2));
}
export function dial(){
 const w=new Work();
 round(w,0,0,0,.99,.88,.22,'dark',56);
 round(w,-.124,0,0,.91,.98,.092,'copper',56);
 round(w,-.168,0,0,.822,.838,.038,'enamel',56);
 const Q=new T.Quaternion().setFromAxisAngle(V(0,1,0),Math.PI/2);
 for(const [r,d,m] of [[.978,.046,'brass'],[.855,.033,'brass'],[.814,.012,'edge'],[.395,.008,'edge']]){
  w.item(new T.TorusGeometry(r,d,8,56),m,V(-.201,0,0),Q);
 }
 for(let j=0;j<60;j++){
  const a=j*Math.PI/30,major=j%5===0,r=major?.701:.757;
  w.bar(V(-.207,r*Math.cos(a),r*Math.sin(a)),V(-.207,(.785)*Math.cos(a),.785*Math.sin(a)),.014,major?.029:.013,major?'pale':'hammered');
 }
 for(const j of [3,9,15,21,27,33,39,45,51,57]){
  const a=j*Math.PI/30;round(w,-.208,Math.cos(a)*.913,Math.sin(a)*.913,.025,.025,.026,'dark',10);
 }
 for(const [l,a,m] of [[.51,1.06,'brass'],[.65,-.64,'pale'],[.28,2.7,'amber']])
  w.bar(V(-.224,-Math.cos(a)*.096,-Math.sin(a)*.096),V(-.224,Math.cos(a)*l,Math.sin(a)*l),.03,.038,m);
 round(w,-.249,0,0,.050,.076,.047,'brass',20);
 w.box(.09,1.04,0,.37,.29,.34,'paint');
 for(const z of [-.09,.09])round(w,-.114,1.08,z,.037,.04,.014,'hammered',8);
 return w.done('Brass Shift painted shift clock');
}
