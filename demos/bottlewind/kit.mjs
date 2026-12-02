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
const palette={
 graphite:[0x353d3a,.50,.74], cast:[0x4e5550,.57,.69], iron:[0x636e64,.60,.48],
 bronzed:[0xa38353,.58,.52], enamelTeal:[0x3a7771,.31,.62], hide:[0x897759,0,.96],
 basalt:[0x505752,0,.92], sand:[0x9b876c,0,.93], quartz:[0x7f7969,0,.91],
 soil:[0x3e3a2b,0,.97], weathered:[0x7e7352,.13,.82], reed:[0x73662d,0,.90],
 blades:[0x606a3f,0,.89], tips:[0xaca070,0,.94], heads:[0xb7995e,0,.84]
};
for(const [id,[color,metalness,roughness]] of Object.entries(palette))mats[id]=new T.MeshStandardMaterial({color,metalness,roughness});
for(const [id,col] of Object.entries({honey:0xd2a56b,sea:0x84bea9,pulp:0xd2cfb7,mossGlass:0x98a172})){
 mats[id]=new T.MeshPhysicalMaterial({color:col,transmission:.92,thickness:.032,ior:1.45,roughness:.29,metalness:0,transparent:false,side:T.DoubleSide,attenuationColor:new T.Color(col),attenuationDistance:1.25});
}
const glassIds=['honey','pulp','sea','mossGlass','sea','pulp','honey','sea','pulp'];
const curve=(x)=>.49*Math.cos(x*.52+.39)-.055*x;
const height=x=>1.65+1.16*Math.cos((x-.35)*.39)**2+.125*Math.sin(x*.87);
const ground=x=>.29+.018*Math.cos(x*.8);
function beam(w,a,b,width,depth,m){
 const d=b.clone().sub(a),q=new T.Quaternion().setFromUnitVectors(V(1,0,0),d.clone().normalize());
 w.item(new T.BoxGeometry(d.length()+.021,width,depth),m,a.clone().lerp(b,.5),q);
}
export const screenAt=V(8.92,-.032,-18.57);
export const potsAt=[V(6.03,-.032,-20.55),V(11.30,-.032,-20.18)];
export function screen(){
 const w=new Work(),r=rand(42877),n=9,a=-3.48,b=3.48,xx=i=>a+(b-a)*i/n;
 for(let i=0;i<n;i++){
  const x0=xx(i),x1=xx(i+1),p=V(x0,.112,curve(x0)),q=V(x1,.112,curve(x1));
  beam(w,p,q,.23,.61,'basalt');
  beam(w,p.clone().setY(.246),q.clone().setY(.246),.085,.668,i%4?'quartz':'sand');
  beam(w,p.clone().setY(.300),q.clone().setY(.300),.042,.308,'graphite');
  for(const dx of [.13,.38,.61]){
   const x=x0+dx,h=.095+r()*.051;
   w.box(x,h,curve(x)+.312,.133+r()*.08,.057+r()*.044,.074,i%3?'sand':'hide',0,r()*.47,0);
  }
  const xLeft=x0+.041,xRight=x1-.041,N=16;
  for(let j=0;j<N;j++){
   const x=xLeft+(xRight-xLeft)*j/N,k=xLeft+(xRight-xLeft)*(j+1)/N,z=curve(x)+.037*Math.sin(j*Math.PI/2),q=curve(k)+.037*Math.sin((j+1)*Math.PI/2);
   w.quad(V(x,ground(x)+.025,z),V(k,ground(k)+.025,q),V(k,height(k)-.055,q),V(x,height(x)-.055,z),glassIds[i]);
  }
  const m=(i%3===0)?'bronzed':'iron';
  for(let j=0;j<4;j++){
   const x0i=x0+(x1-x0)*j/4,x1i=x0+(x1-x0)*(j+1)/4;
   beam(w,V(x0i,height(x0i),curve(x0i)),V(x1i,height(x1i),curve(x1i)),.091,.155,m);
  }
 }
 for(let i=0;i<=n;i++){
  const x=xx(i),z=curve(x),h=height(x);
  w.box(x,(h+.29)*.5,z,.066,h-.24,.143,i%3?'cast':'bronzed');
  w.box(x,.305,z,.176,.072,.23,'graphite');
  for(const s of [-1,1]){
   w.disc(x+s*.058,.352,z-.073,.022,.024,.026,'bronzed',8);
   w.disc(x+s*.058,.352,z+.073,.022,.024,.026,'bronzed',8);
  }
 }
 for(const x of [-2.58,-.78,1.56,2.97]){
  const z=curve(x);
  w.rod(V(x,.278,z+.318),V(x,1.085,z+.054),.035,'cast',8,.027);
  w.box(x,.255,z+.307,.122,.061,.148,'graphite');
 }
 return w.done('Bottlewind fluted glass windbreak');
}
function blade(w,x,z,y,r,idx){
 const a=idx*2.399+r()*.61,h=.26+r()*.61,d=h*(.23+r()*.31),b=V(Math.cos(a),0,Math.sin(a)),side=V(-b.z,0,b.x),a0=V(x,y,z);
 const a1=a0.clone().addScaledVector(b,d*.53).add(V(0,h*.54,0)),a2=a0.clone().addScaledVector(b,d).add(V(0,h,0));
 const l=a1.clone().addScaledVector(side,.023),m=a1.clone().addScaledVector(side,-.021),base=a0.clone().addScaledVector(side,.016);
 w.quad(base,l,m,a0,'blades');w.quad(m,l,a2,a2,idx%3?'tips':'reed');w.quad(m,l,base,a0,'blades');w.quad(a2,a2,l,m,'tips');
 if(idx%5===1){
  w.rod(a0,a2,.010,'reed',5,.004);
  for(let j=0;j<3;j++)w.item(new T.IcosahedronGeometry(.026,0),'heads',a2.clone().add(V(j*.014,-j*.033,0)),new T.Quaternion().setFromEuler(new T.Euler(0,0,-.50+j*.40)),V(.59,1.55,.68));
 }
}
export function pot(){
 const w=new Work(),r=rand(46344),profile=[[.426,.0],[.487,.050],[.501,.12],[.494,.185],[.476,.204],[.543,.46],[.59,.595],[.61,.612],[.61,.663],[.584,.702],[.525,.702],[.508,.663],[.478,.620],[.46,.538]];
 w.item(new T.LatheGeometry(profile.map(v=>new T.Vector2(...v)),42),'cast',V(0,0,0));
 w.disc(0,.589,0,.481,.481,.031,'soil',35);
 w.disc(0,.51,0,.555,.548,.045,'enamelTeal',42);
 for(let i=0;i<26;i++){
  const a=i*Math.PI*2/26,x=.52*Math.cos(a),z=.52*Math.sin(a);
  w.rod(V(.478*Math.cos(a),.205,.478*Math.sin(a)),V(x,.557,z),.015,'graphite',7);
  if(i%3===0)w.item(new T.SphereGeometry(.023,8,5),'bronzed',V(.561*Math.cos(a),.578,.561*Math.sin(a)));
 }
 for(let i=0;i<48;i++){
  const a=r()*Math.PI*2,s=Math.sqrt(r())*.442;blade(w,s*Math.cos(a),s*Math.sin(a),.607,r,i);
 }
 return w.done('Bottlewind cast grass planter');
}
