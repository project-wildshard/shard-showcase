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
 shell:[0x726452,0,.93], shingle:[0x9b8a71,0,.9], bedrock:[0x8b795e,0,.93], limestone:[0xb2a083,0,.87],
 shale:[0x625d4c,0,.93], loam:[0x5f5840,0,.96], groundcover:[0x647342,0,.97],
 twig:[0x6b5a3a,0,.96], olive:[0x7e8a52,0,.91], fern:[0x4a643e,0,.91],
 reed:[0xa39d57,0,.87], seedhead:[0xc69a4e,.02,.89], dry:[0x946b3c,0,.9],
 seasoned:[0x80522f,.04,.78], endgrain:[0xaa744a,.04,.80], darkOak:[0x5f432c,.03,.83], grain:[0xac7a55,.01,.83],
 blackiron:[0x434f46,.53,.63], forged:[0x5e6154,.56,.6], wornBrass:[0xa68a52,.53,.51]
};
for(const [k,[color,metalness,roughness]] of Object.entries(spec))mats[k]=new T.MeshStandardMaterial({color,metalness,roughness});
const bump=(x,w)=>.36*(x/w)**2;
function turf(w,r,x,z,y,s){
 for(let i=0;i<7;i++){
  const a=i*2.399+r()*.38,h=s*(.31+.63*r()),l=h*(.26+.25*r());
  const u=V(x,y,z),v=V(x+Math.sin(a)*l*.56,y+h*.70,z+Math.cos(a)*l*.56),p=V(x+Math.sin(a)*l,y+h,z+Math.cos(a)*l);
  const d=V(.022*Math.cos(a)*s/.32,.0,-.022*Math.sin(a)*s/.32);
  const mat=['fern','olive','reed'][i%3];
  for(const pts of [[u.clone().sub(d),u.clone().add(d),v.clone().addScaledVector(d,.56),v.clone().addScaledVector(d,-.56)],[v.clone().addScaledVector(d,-.56),v.clone().addScaledVector(d,.56),p,p]]){
   // Explicit reverse side keeps leaf shading stable in glTF.
   w.quad(...pts,mat);w.quad(...pts.toReversed(),mat);
  }
  if(i===3){
   const q=V(x+Math.sin(a)*l*.57,y+h+.12,z+Math.cos(a)*l*.57);
   w.rod(u,q,.013,'twig',5,.004);
   w.item(new T.IcosahedronGeometry(.039,0),'seedhead',q,new T.Quaternion(),V(.66,1.52,.68));
  }
 }
}
function tier(w,r,half,front,back,y,grain){
 const slabs=14;
 for(let i=0;i<slabs;i++){
  const x0=-half+i*2*half/slabs,x1=-half+(i+1)*2*half/slabs;
  const a=V(x0,y,front+bump(x0,half)),b=V(x1,y,front+bump(x1,half)),c=V(x1,y,back+bump(x1,half)*.63),d=V(x0,y,back+bump(x0,half)*.63);
  w.quad(a,d,c,b,grain);
  w.quad(V(b.x,y-.53,b.z),V(a.x,y-.53,a.z),a,b,'shell');
  w.quad(c,d,V(d.x,y-.53,d.z),V(c.x,y-.53,c.z),'shell');
  for(let j=0;j<2;j++){
   const v0=(x0+x1)/2+(j-.5)*.285,depth=.20+.042*r(),xx=Math.max(x0+.071,Math.min(x1-.074,v0));
   const zz=front+bump(xx,half),wide=(x1-x0)*(.42+r()*.063), m=['shingle','limestone','bedrock','shale'][(i+j+Math.round(r()*4))%4];
   w.box(xx,y-.073,zz+.013,wide,.125,depth,m,.015*(r()-.5),-.18*(xx/half),.019*(r()-.5));
   w.box(xx+(r()-.5)*.045,y-.212,zz+.051,wide,.104,depth*.67,m,0,-.19*(xx/half),0);
  }
 }
 for(const sign of [-1,1])w.quad(V(sign*half,y-.53,front+.36),V(sign*half,y-.53,back+.227),V(sign*half,y,back+.227),V(sign*half,y,front+.36),'shell');
}
export const terracesAt=V(-10.70,0,11.04);
export const seatsAt=[V(-12.67,.405,11.04),V(-8.71,.405,11.04),V(-12.67,.88,12.46),V(-8.71,.88,12.46)];
export function terraces(){
 const w=new Work(),r=rand(64992);
 tier(w,r,4.08,-1.63,2.05,.405,'shingle');
 tier(w,r,3.80,.92,2.83,.88,'loam');
 tier(w,r,3.51,2.21,3.14,1.15,'groundcover');
 // Three sandstone noses at the centre of the spectator approach.
 for(let i=0;i<2;i++){
  const h=.142+i*.132, z=-2.02+i*.245;
  w.box(0,h/2,z,1.08,h,.53,'bedrock');
  w.box(0,h,z-.036,1.13,.052,.267,'limestone');
 }
 for(let i=0;i<3;i++){
  const h=.155+i*.155,z=.38+i*.27;
  w.box(0,.405+h*.5,z,1.15,h,.55,'shingle');
  w.box(0,.405+h,z-.042,1.20,.027,.24,'limestone');
 }
 for(const x of [-3.81,3.81]){
  w.box(x,.30,-.48,.37,.60,2.91,'shell');
  for(let j=0;j<5;j++){
   const z=-1.59+j*.49;
   w.box(x,.614,z,.44,.138,.455,j%2?'bedrock':'limestone',0,.025*(j%2),0);
   w.box(x,.49,z,.42,.105,.477,j%2?'shingle':'bedrock');
  }
 }
 for(let j=0;j<42;j++){
  const x=(r()-.5)*7.55,z=2.53+r()*.54+.14*(x/3.8)**2;
  turf(w,r,x,z,1.15,.23+.39*r());
 }
 for(const s of [-1,1])for(let j=0;j<10;j++)turf(w,r,s*(3.43+.28*r()),.05+j*.238,.63,.18+.33*r());
 return w.done('Hazel Steps limestone spectator terrace');
}
function curvedSlat(w,y,z,d,k,wood){
 const h=x=>y+.031*(x/1.31)**2;
 const arc=x=>z+.074*(x/1.31)**2;
 const pts=Array.from({length:14},(_,i)=>-1.28+2.56*i/13);
 for(let i=0;i<13;i++){
  const x0=pts[i],x1=pts[i+1],z0=arc(x0),z1=arc(x1),h0=h(x0),h1=h(x1);
  const a=V(x0,h0,z0),b=V(x1,h1,z1),c=V(x1,h1+k,z1+d),e=V(x0,h0+k,z0+d);
  const t=V(0,.047,0);
  w.quad(a,e,c,b,wood);w.quad(a,b,b.clone().sub(t),a.clone().sub(t),'endgrain');w.quad(c,e,e.clone().sub(t),c.clone().sub(t),'darkOak');w.quad(b.clone().sub(t),c.clone().sub(t),e.clone().sub(t),a.clone().sub(t),'darkOak');
  if(i===0)w.quad(e,a,a.clone().sub(t),e.clone().sub(t),'endgrain');
  if(i===12)w.quad(b,c,c.clone().sub(t),b.clone().sub(t),'endgrain');
 }
}
export function bench(){
 const w=new Work(),r=rand(798);
 for(const side of [-1,1]){
  const x=side*.91;
  w.box(x,.059,-.14,.158,.101,.237,'forged');w.box(x,.059,.25,.158,.101,.231,'forged');
  w.bar(V(x,.081,-.17),V(x,.414,-.125),.063,.061,'blackiron');
  w.bar(V(x,.081,.265),V(x,.418,.20),.063,.065,'blackiron');
  w.bar(V(x,.405,-.172),V(x,.416,.249),.087,.071,'forged');
  w.bar(V(x,.39,.211),V(x,.91,.399),.056,.064,'blackiron');
  w.bar(V(x,.441,-.148),V(x,.71,-.108),.039,.039,'blackiron');
  w.bar(V(x,.71,-.13),V(x,.71,.322),.073,.052,'seasoned');
  for(const z of [-.206,-.074,.193,.306])w.disc(x,.119,z,.023,.029,.025,'wornBrass',8);
 }
 for(let i=0;i<4;i++)curvedSlat(w,.467,-.226+i*.108,.096,i*.003,i%3?'seasoned':'endgrain');
 for(let i=0;i<3;i++)curvedSlat(w,.707+i*.085,.28+i*.033,.056,.056,i===1?'endgrain':'seasoned');
 for(let i=0;i<11;i++){
  const y=.468,z=-.192+(i%4)*.108,x=-1.03+r()*1.44,l=.15+.30*r();
  const pts=[V(x,y+.033*(x/1.31)**2+.001,z+.07*(x/1.31)**2),V(x+l,y+.033*((x+l)/1.31)**2+.001,z+.07*((x+l)/1.31)**2)];
  w.rod(pts[0],pts[1],.0016,'grain',5);
 }
 return w.done('Hazel Steps steam-bent oak spectator bench');
}
