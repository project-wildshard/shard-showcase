import * as T from 'three';
import {mergeVertices,mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
const V=(x,y,z)=>new T.Vector3(x,y,z);
export function rand(seed){return()=>{seed=(Math.imul(seed,1664525)+1013904223)|0;return (seed>>>0)/4294967296}}
const mats={};
function mat(k,c,r=.62,m=0){
 mats[k]=new T.MeshStandardMaterial({color:c,roughness:r,metalness:m});return mats[k];
}
mat('skid',0x353c39,.58,.56);mat('pipe',0x59645f,.48,.71);mat('warmIron',0x8e7158,.63,.50);
mat('bakelite',0x4f665c,.55,.28);mat('ash',0x93744d,.87);mat('rubber',0x293330,.87);
mat('enamel',0xd4c2a0,.32,.08);mat('blue',0x596f83,.42,.12);mat('brass',0xbc8950,.46,.58);
mat('oxide',0x783b29,.67,.43);mat('cinder',0x313e3a,.46,.45);mat('safety',0xc8a16a,.59,.17);
mat('sling',0x77644d,.91);mat('seam',0xb59661,.91);mat('mark',0x484b40,.80);
function worn(seed,bright){
 const r=rand(seed),c=document.createElement('canvas');c.width=c.height=192;const ctx=c.getContext('2d');ctx.fillStyle=bright?'#dfded6':'#c6c2b7';ctx.fillRect(0,0,192,192);
 for(let i=0;i<4300;i++){
  ctx.globalAlpha=.025+r()*.152;ctx.fillStyle=i%3===0?'#5f5042':i%2?'#f9e5c4':'#aa9286';
  ctx.fillRect(192*r(),192*r(),.25+r()*3.15,.25+r()*.76);
 }
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t;
}
const steel=worn(481,false),glaze=worn(2142,true);
for(const m of ['skid','pipe','oxide','warmIron','ash'])mats[m].map=steel;
for(const m of ['enamel','blue'])mats[m].map=glaze;
mats.sling.side=T.DoubleSide;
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
const A=(...p)=>V(...p),H=Math.PI/2;
for(const [k,c,r,m] of [
 ['rail',0x3c4238,.68,.56],['stain',0x887057,.83,.24],['sageTank',0x677061,.68,.43],
 ['tankRibs',0x9e9572,.60,.63],['blueTank',0x536963,.72,.49],['ironRed',0x874b35,.68,.45],
 ['chalkOre',0x8a8069,.97,0],['darkOre',0x57584b,.94,0],['spall',0xb19b7d,.90,0]
])mat(k,c,r,m).map=steel;
const pipe=(w,k,points,r)=>w.item(new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>A(...p))),24,r,8,false),k);
function skid(w,k){
 for(const z of [-.645,.645])w.box(0,.097,z,4.36,.194,.175,k);
 for(const x of [-1.96,-.91,.91,1.96])w.box(x,.211,0,.21,.102,1.60,k);
 for(const x of [-1.92,1.92])for(const z of [-.71,.71]){
  w.box(x,.247,z,.32,.13,.29,'stain');
  for(const dx of [-.114,.114])w.disc(x+dx,.322,z,.041,.041,.033,'tankRibs',8);
 }
}
function ring(w,x,y,z,rad,thick,k){
 w.item(new T.TorusGeometry(rad,thick,10,32),k,A(x,y,z),new T.Quaternion().setFromAxisAngle(A(0,1,0),H));
}
export function bottleCrate(){
 const w=new Work();skid(w,'rail');
 const run=[[-1.89,0],[-1.89,.08],[-1.86,.28],[-1.77,.44],[-1.61,.57],[-1.40,.65],[-1.21,.682],[1.21,.682],[1.40,.65],[1.61,.57],[1.77,.44],[1.86,.28],[1.89,.08],[1.89,0]];
 w.item(new T.LatheGeometry(run.map(([x,r])=>new T.Vector2(r,x)),48),'sageTank',A(0,1.06,0),new T.Quaternion().setFromAxisAngle(A(0,0,1),-H));
 for(const x of [-1.23,1.23]){
  w.box(x,.387,0,.297,.37,1.53,'rail');
  ring(w,x,1.06,0,.686,.043,'tankRibs');
  for(const z of [-.54,.54])w.bar(A(x,.27,z),A(x,.76,z),.13,.16,'rail');
 }
 for(const x of [-1.59,1.59]){
  ring(w,x,1.06,0,.573,.021,'blueTank');
  for(let i=0;i<12;i++){
   const a=i*Math.PI/6;w.rod(A(x,1.06+.554*Math.cos(a),.554*Math.sin(a)),A(x+Math.sign(x)*.04,1.06+.554*Math.cos(a),.554*Math.sin(a)),.021,'tankRibs',7);
  }
 }
 for(const s of [-1,1])for(const z of [-.74,.74]){
  w.bar(A(s*1.98,.18,z),A(s*1.98,1.45,z),.117,.11,'rail');
  w.bar(A(s*1.96,.36,z),A(s*1.30,.27,z),.087,.084,'rail');
  w.bar(A(s*1.98,1.42,z),A(s*1.55,.26,z),.092,.086,'rail');
 }
 for(const x of [-1.98,1.98])w.box(x,1.485,0,.182,.128,1.58,'rail');
 for(const x of [-.67,.41]){
  w.disc(x,1.755,0,.165,.175,.108,'tankRibs',28);
  w.disc(x,1.838,0,.133,.137,.091,'rail',24);
 }
 pipe(w,'blueTank',[[.45,1.841,.13],[.61,1.89,.18],[.85,1.83,.17],[.98,1.69,.12]],.031);
 for(let i=0;i<5;i++)w.box(-.46+i*.13,1.19,.680,.082,.17,.012,i%2?'tankRibs':'rail',0,0,-.3);
 return w.done('WSC-MODULE-116 Rounded salvage pressure freight');
}
export function stonePan(){
 const w=new Work();skid(w,'rail');
 // Bowl sides flare; front side is made in three panels around the strengthening ribs.
 const v=(x,y,z)=>A(x,y,z);
 for(const s of [-1,1]){
  for(let i=0;i<4;i++){
   const x=-1.8+i*.9,k=x+.9;
   const a=v(x,.48,s*.44),b=v(k,.48,s*.44),c=v(k,1.19,s*.86),d=v(x,1.19,s*.86);
   if(s>0){w.quad(a,b,c,d,'ironRed');w.quad(b,a,d,c,'stain')}else{w.quad(b,a,d,c,'ironRed');w.quad(a,b,c,d,'stain')}
   w.bar(v(x,.44,s*.43),v(x,1.20,s*.877),.070,.074,'rail');
  }
  w.bar(v(-1.87,1.197,s*.872),v(1.87,1.197,s*.872),.107,.120,'rail');
  w.bar(v(-1.8,.447,s*.442),v(1.8,.447,s*.442),.086,.095,'rail');
  for(const y of [.68,1.03])for(const x of [-1.75,-.89,0,.90,1.75]){
   const z=s*(.451+(y-.48)*.594);
   w.rod(v(x-.045,y,z),v(x-.045,y,z+s*.021),.022,'tankRibs',6);
  }
 }
 for(const s of [-1,1]){
  const x=s*1.8;
  const a=v(x,.48,-.44),b=v(x,.48,.44),c=v(x,1.19,.86),d=v(x,1.19,-.86);
  w.quad(a,b,c,d,'stain');w.quad(b,a,d,c,'ironRed');
  w.bar(v(x,1.195,-.872),v(x,1.195,.872),.09,.12,'rail');
  w.box(x+s*.073,.77,0,.148,.27,.32,'rail');
  w.rod(v(x+s*.10,.79,-.12),v(x+s*.10,.79,.12),.042,'tankRibs',10);
  w.bar(v(x,.44,-.44),v(x,1.20,-.877),.078,.077,'rail');
  w.bar(v(x,.44,.44),v(x,1.20,.877),.078,.077,'rail');
 }
 w.box(0,.466,0,3.58,.049,.87,'stain');
 const r=rand(42555);
 for(let i=0;i<74;i++){
  const x=(r()-.5)*2.87,z=(r()-.5)*.70;
  const e=.105+.105*r(),h=1.071-.106*Math.abs(x)-.066*Math.abs(z)+.100*r();
  const g=new T.DodecahedronGeometry(e,0);
  w.item(g,i%4===0?'spall':i%4===1?'darkOre':'chalkOre',A(x,h,z),new T.Quaternion().setFromEuler(new T.Euler(r()*3,r()*3,r()*3)),A(.94+.53*r(),.65+.49*r(),.64+.44*r()));
 }
 return w.done('WSC-PROP-175 Open quarry salvage pan');
}
