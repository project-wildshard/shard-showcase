import * as T from 'three';
import {mergeVertices,mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
const V=(x,y,z)=>new T.Vector3(x,y,z);
export function rand(seed){return()=>{seed=(Math.imul(seed,1664525)+1013904223)|0;return (seed>>>0)/4294967296}}
const mats={};
const mat=(k,c,r=.7,e=0)=>mats[k]=new T.MeshStandardMaterial({color:c,roughness:r,emissive:e?c:0,emissiveIntensity:e});
mat('rock',0x566360,.94);mat('strata',0x777963,.93);mat('flint',0x4a5751,.96);
mat('loam',0x5a5d40,.92);mat('baseLichen',0x517761,.83,.10);mat('fernGold',0xa5a36c,.77);
mat('core',0xb2ecb0,.83,.58);mat('palelime',0xa6d8ae,.78,.47);mat('body',0x34423d,.78);
mat('vein',0xe2cda1,.82,.10);mat('amber',0xe3af66,.83,.12);mat('tail',0xbeeaab,.76,.70);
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
function texture(){
 const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d'),r=rand(90341);
 x.fillStyle='#d6dad0';x.fillRect(0,0,256,256);
 for(let i=0;i<6000;i++){
  const y=r()*256,z=r()*256,s=.44+r()*4;
  x.globalAlpha=.08+r()*.16;x.fillStyle=i%4?'#839087':'#c7b58c';x.fillRect(z,y,s*(i%19===0?8:1),s*.42);
 }
 const m=new T.CanvasTexture(c);m.colorSpace=T.SRGBColorSpace;return m;
}
for(const k of ['rock','strata','flint'])mats[k].map=texture();
function stone(w,x,y,z,rx,h,rz,seed,mat){
 const g=new T.SphereGeometry(1,22,13),p=g.attributes.position;
 for(let i=0;i<p.count;i++){
  const a=p.getX(i),b=p.getY(i),c=p.getZ(i),n=1+.087*Math.sin(16*a+10*b+7*c+seed)+.055*Math.sin(4*a+3*c+seed)*Math.cos(3*b-5*c);
  p.setXYZ(i,rx*a*n,h*(Math.max(-.47,b*(.76+.17*Math.sin(a*7+c*4+seed)))),rz*c*n);
 }g.computeVertexNormals();w.item(g,mat,V(x,y,z),new T.Quaternion().setFromAxisAngle(V(0,1,0),seed*.17));
}
function cup(w,x,y,z,d,seed){
 const rng=rand(seed),k=18;const pos=[],uv=[],ix=[];
 for(let j=0;j<3;j++)for(let i=0;i<k;i++){
  const a=i/k*Math.PI*2,rad=d*[.21,.79,1][j]*(.96+.16*Math.sin(a*5+seed)+.08*Math.cos(a*7-seed));
  pos.push(x+rad*Math.cos(a),y+[0,.009,.026][j]+d*.13*Math.sin(a*3+seed)*j/2,z+rad*Math.sin(a));uv.push(.5+rad*Math.cos(a)/d*.5,.5+rad*Math.sin(a)/d*.5);
  if(j){const t=(j-1)*k+i,u=(j-1)*k+(i+1)%k;ix.push(t,t+k,u,u,t+k,u+k);}
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(pos,3)).setAttribute('uv',new T.Float32BufferAttribute(uv,2));
 g.setIndex(ix);g.computeVertexNormals();w.item(g,'baseLichen');
 for(let n=0;n<4;n++){
  const xx=x+(rng()-.5)*d*.48,zz=z+(rng()-.5)*d*.52;
  w.rod(V(xx,y+.018,zz),V(xx+.005,y+.040+rng()*d*.34,zz+.008),.0083,n%3?'core':'palelime',6,.013);
 }
}
export function shelf(){
 const w=new Work(),r=rand(48731);
 stone(w,0,.19,0,.90,.33,.47,1,'rock');
 stone(w,-.58,.155,-.23,.43,.30,.30,3,'flint');
 stone(w,.58,.124,.19,.41,.26,.33,7,'strata');
 stone(w,.12,.25,-.11,.60,.25,.36,2,'strata');
 for(let i=0;i<25;i++){
  const a=r()*6.28,d=Math.sqrt(r())*.77,x=Math.cos(a)*d,z=Math.sin(a)*d*.58;
  const h=.245+.19*Math.sqrt(Math.max(0,1-Math.pow(x/.87,2)-Math.pow(z/.49,2)));
  cup(w,x,h,z,.037+r()*.107,i+7);
 }
 for(let i=0;i<7;i++){
  const x=(i-3)*.20,z=.23+.21*r(),h=.29;
  for(let j=0;j<3;j++){
   const start=V(x,h,z),tip=V(x-.05+.081*j,h+.112+r()*.08,z+.12+r()*.064),m=start.clone().lerp(tip,.49).add(V(0,.034,0));
   w.quad(start,m.clone().add(V(.011,0,.016)),tip,m.clone().sub(V(.011,0,.016)),'fernGold');
  }
 }
 return w.done('Siltlight limestone and luminous cup-lichen shelf');
}
function wingTexture(){
 const c=document.createElement('canvas');c.width=256;c.height=160;const x=c.getContext('2d'),r=rand(2893);
 const grd=x.createLinearGradient(0,30,256,130);grd.addColorStop(0,'#8a5f51');grd.addColorStop(.39,'#c8a071');grd.addColorStop(.70,'#dfbf8d');grd.addColorStop(1,'#a58f78');
 x.fillStyle=grd;x.fillRect(0,0,256,160);
 for(let i=0;i<3600;i++){x.globalAlpha=.22+r()*.29;x.fillStyle=i%3?'#c6a677':'#7f6355';x.fillRect(r()*256,r()*160,.5+r()*1.6,.3+r()*.75)}
 x.globalAlpha=.8;x.strokeStyle='#674d40';
 for(let j=0;j<5;j++){x.beginPath();x.moveTo(0,79);x.quadraticCurveTo(128,46+j*11,250,12+j*36);x.lineWidth=1.8-j*.16;x.stroke()}
 x.lineWidth=3.5;x.beginPath();x.moveTo(159,9);x.bezierCurveTo(237,39,234,121,173,151);x.stroke();
 x.fillStyle='#705442';x.beginPath();x.ellipse(165,72,16,12,.60,0,Math.PI*2);x.fill();
 x.fillStyle='#d7cc98';x.beginPath();x.ellipse(164,72,8,6,.60,0,Math.PI*2);x.fill();
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t;
}
const wingMat=new T.MeshStandardMaterial({map:wingTexture(),side:T.DoubleSide,roughness:.90,color:0xf7e8c5,emissive:0x473e24,emissiveIntensity:.41});
function wing(side){
 const p=[[0,0,0],[.058,.010,-.068],[.143,.018,-.088],[.231,.015,-.064],[.244,.014,-.012],[.22,.004,.065],[.161,-.008,.096],[.110,-.01,.104],[.045,-.006,.072]],ps=[],uv=[],ix=[];
 for(let i=0;i<p.length;i++){const [x,y,z]=p[i];ps.push(side*x,y,z);uv.push(x/.246,(z+.09)/.194);if(i>=2)ix.push(0,i-1,i);}
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(ps,3)).setAttribute('uv',new T.Float32BufferAttribute(uv,2));
 g.setIndex(ix);g.computeVertexNormals();const o=new T.Mesh(g,wingMat);o.castShadow=false;return o;
}
export function flutter(){
 const group=new T.Group();group.name='Siltlight moth cluster';
 const times=Array.from({length:145},(_,i)=>i/36),tracks=[],actors=[];
 const Y=V(0,1,0),Z=V(0,0,1),a=q=>new T.Quaternion();
 for(let j=0;j<3;j++){
  const o=new T.Group();o.name='Moth_'+j;const L=new T.Group(),R=new T.Group();
  L.name='Lwing_'+j;R.name='Rwing_'+j;L.add(wing(-1));R.add(wing(1));o.add(L,R);
  const w=new Work();
  w.rod(V(0,0,-.067),V(0,0,.089),.025,'body',11,.018);
  w.rod(V(0,0,.095),V(0,0,.147),.017,'tail',10,.009);
  for(const s of [-1,1])w.rod(V(s*.010,0,-.062),V(s*.048,.021,-.129),.0031,'vein',6,.0014);
  o.add(w.done('Moth body '+j));group.add(o);
  const p=[],yaw=[],lq=[],rq=[];
  for(const t of times){
   const phase=2*Math.PI*t/4,jp=j*2.11,dx=.36*Math.sin(phase+jp),dz=.23*Math.cos(phase+jp);
   p.push((j-1)*.68+dx,.51+j*.19+.15*Math.sin(phase*2+jp),.16*(j-1)+dz);
   yaw.push(...a().setFromAxisAngle(Y,.38+.87*Math.cos(phase+jp)).toArray());
   const flap=.26+1.05*Math.sin(2*Math.PI*(5+j)*t+j*.20);
   lq.push(...a().setFromAxisAngle(Z,-flap).toArray());rq.push(...a().setFromAxisAngle(Z,flap).toArray());
  }
  o.position.fromArray(p);o.quaternion.fromArray(yaw);L.quaternion.fromArray(lq);R.quaternion.fromArray(rq);
  tracks.push(new T.VectorKeyframeTrack(o.name+'.position',times,p),new T.QuaternionKeyframeTrack(o.name+'.quaternion',times,yaw),new T.QuaternionKeyframeTrack(L.name+'.quaternion',times,lq),new T.QuaternionKeyframeTrack(R.name+'.quaternion',times,rq));actors.push(o);
 }
 const clip=new T.AnimationClip('Siltlight four-second flight loop',4,tracks);
 return {group,clip,actors};
}
