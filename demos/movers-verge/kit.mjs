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
const spec={
 grit:[0x5a5144,.02,.91], limestone:[0x9b9075,.02,.96], sand:[0xc9b493,.02,.9], gray:[0x7b7966,.02,.96], ochre:[0xa89070,.04,.95], bed:[0x47412e,0,1], moss:[0x647144,0,.93],
 sage:[0x63815f,0,.87], young:[0xadc17e,0,.88], pine:[0x344c41,0,.91], stem:[0x534e39,0,1], bloom:[0xcc7c83,0,.74], rose:[0x974262,0,.82],
 gunmetal:[0x334b43,.54,.58], jade:[0x477d6c,.37,.35], steel:[0x656c67,.60,.51], paleBrass:[0xdcab59,.68,.31], glass:[0x73cba7,.38,.23]
};
for(const [n,[color,metalness,roughness]] of Object.entries(spec))mats[n]=new T.MeshStandardMaterial({color,metalness,roughness});
function rock(w,loc,rx,ry,rz,shade,seed){
 const g=new T.IcosahedronGeometry(1,1),rng=rand(seed),v=g.attributes.position;
 const calc=new Map();
 for(let i=0;i<v.count;i++){
  const x=v.getX(i),y=v.getY(i),z=v.getZ(i),id=[x,y,z].map(c=>Math.round(c*1000)).join(',');
  if(!calc.has(id))calc.set(id,.86+rng()*.27);const s=calc.get(id);
  v.setXYZ(i,Math.max(-.82,Math.min(.82,x*s)),Math.max(-.50,Math.min(.53,y*s)),Math.max(-.81,Math.min(.81,z*s)));
 }
 g.computeVertexNormals();
 w.item(g,shade,loc,new T.Quaternion().setFromAxisAngle(V(0,1,0),seed*.438),V(rx,ry,rz));
}
function leaf(w,a,b,half,m,twist){
 const d=b.clone().sub(a).normalize(), side=V(Math.cos(twist),.1,Math.sin(twist)).cross(d).normalize().multiplyScalar(half);
 const c=a.clone().lerp(b,.42),l=c.clone().add(side),r=c.clone().sub(side),crest=c.clone().add(V(0,half*.27,0));
 w.quad(a,l,b,crest,m);w.quad(a,crest,b,r,m);w.quad(a,r,b,l,m);
}
function tuft(w,r,x,z,y,tall){
 const shades=['pine','sage','young','sage','moss'];
 for(let j=0;j<7;j++){
  const dx=(r()-.5)*tall,dz=(r()-.5)*tall,ht=tall*(.54+r()*.63),a=V(x,y,z),b=V(x+dx*.26,y+.43*ht,z+dz*.26),c=V(x+dx,y+ht,z+dz);
  w.rod(a,b,.010,'stem',5,.007);w.rod(b,c,.007,'stem',5,.003);
  for(let k=0;k<4;k++){
   const a2=a.clone().lerp(c,.22+.16*k),tw=j*2.4+k*1.53;
   leaf(w,a2,a2.clone().add(V(Math.sin(tw)*tall*.26,tall*.27,Math.cos(tw)*tall*.26)),tall*.05,shades[(j+k)%5],tw);
  }
  if(j%3===1){
   for(let k=0;k<3;k++)w.item(new T.IcosahedronGeometry(tall*(.061-.009*k),0),k?'bloom':'rose',c.clone().add(V(.012*k,k*tall*.07,.018*k)));
  }
 }
}
export const vergeAt=V(8.88,0,1.04), gimbalAt=V(9.01,.07,1.22);
export function verge(){
 const w=new Work(),r=rand(19749);
 const edge=t=>V(2.92*Math.cos(t),0,1.34*Math.sin(t));
 for(let i=0;i<28;i++){
  const t=i/28*Math.PI*2;
  const a=edge(t),b=edge(t+Math.PI*2/28),mid=a.clone().lerp(b,.5);
  w.quad(V(0,.09,0),V(b.x,.09,b.z),V(a.x,.09,a.z),V(0,.09,0),'bed');
  for(let j=0;j<2;j++)rock(w,V(mid.x*(1-.024*j),.065+j*.104,mid.z*(1-.035*j)),.26+r()*.16,.139+r()*.049,.21+r()*.05,['limestone','gray','sand','ochre','grit'][Math.floor(r()*5)],1+i+j*53);
 }
 for(let j=0;j<28;j++){
  const x=(r()-.5)*5.32,z=(r()-.5)*2.18;
  if((x/2.77)**2+(z/1.22)**2>=.94||Math.hypot(x-.13,z-.18)<.59)continue;
  tuft(w,r,x,z,.10,.37+r()*.29);
 }
 for(let j=0;j<13;j++){
  const t=j*.47+.3,a=edge(t);
  rock(w,V(a.x*.86,.161,a.z*.84),.14,.131,.106,j%3?'grit':'moss',402+j);
 }
 return w.done('Movers Verge dry stone and sedum bed');
}
function curve(w,c,pts,m,r){
 const g=new T.TubeGeometry(new T.CatmullRomCurve3(pts,true,'centripetal'),64,r,8,true);
 w.item(g,m,c);
}
export function gimbal(){
 const w=new Work();
 w.disc(0,.058,0,.405,.43,.116,'grit',24);
 w.disc(0,.135,0,.32,.38,.055,'gunmetal',12);
 w.disc(0,.23,0,.237,.289,.15,'jade',12);
 w.disc(0,.542,0,.154,.207,.52,'gunmetal',16);
 w.disc(0,.51,0,.176,.176,.044,'paleBrass',16);
 w.disc(0,.817,0,.235,.174,.092,'jade',16);
 for(let i=0;i<8;i++){
  const a=i*Math.PI/4;
  w.disc(.33*Math.cos(a),.165,.33*Math.sin(a),.023,.029,.029,'paleBrass',8);
  w.rod(V(.188*Math.cos(a),.32,.188*Math.sin(a)),V(.15*Math.cos(a),.766,.15*Math.sin(a)),.016,'steel',6);
 }
 const y=1.45,c=V(0,y,0);
 for(const [radius,incline,m,r] of [[.646,0,'paleBrass',.032],[.530,1.15,'jade',.039],[.451,-.73,'steel',.016]]){
  const q=new T.Quaternion().setFromEuler(new T.Euler(incline,.24,0));
  const pts=Array.from({length:24},(_,i)=>V(Math.cos(i/24*2*Math.PI)*radius,Math.sin(i/24*2*Math.PI)*radius,0).applyQuaternion(q));
  curve(w,c,pts,m,r);
  if(radius>.6)for(let i=0;i<20;i++){
   const a=Math.PI*2*i/20,d=V(Math.cos(a),Math.sin(a),0);
   w.rod(c.clone().addScaledVector(d,.58),c.clone().addScaledVector(d,.655),i%5===0?.025:.013,'gunmetal',6);
  }
 }
 w.rod(V(-.46,1.39,-.24),V(.47,1.59,.29),.026,'paleBrass');
 const center=new T.SphereGeometry(.201,24,14);
 w.item(center,'glass',c,new T.Quaternion(),V(1,1,.87));
 w.disc(0,y,0,.238,.238,.055,'paleBrass',32);
 w.disc(0,y+.265,0,.035,.047,.09,'steel',8);
 const pts=[V(.34,1.57,.23),V(.63,1.63,.42),V(.43,1.48,.41),V(.48,1.55,.25)];
 w.quad(...pts,'paleBrass');w.quad(...pts.toReversed(),'paleBrass');
 return w.done('Movers Verge brass course calibrator');
}
