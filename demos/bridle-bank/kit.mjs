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
const colors={
 loam:[0x5f5339,0,.97], sandstone:[0x9a8260,0,.93], dune:[0xab966d,0,.94], sienna:[0x806a53,0,.95], clinker:[0x715f4d,0,.94],
 stems:[0x665333,0,.94], folded:[0x7d8547,0,.87], young:[0xb2b16e,0,.87], flax:[0x777da8,0,.84], bloom:[0xa694ba,0,.84],
 ash:[0x8f6a43,.01,.82], heartwood:[0x755439,.01,.88], end:[0xa98155,0,.85], sheetIron:[0x484b46,.43,.63], wornBrass:[0xaa814e,.58,.49],
 indigoWool:[0x426d70,0,.84], rustWool:[0x9e5b45,0,.87], goldWool:[0xc8a779,0,.87], stripe:[0xdbc291,0,.86], redLeather:[0x563629,.05,.72]
};
for(const [k,[color,metalness,roughness]] of Object.entries(colors))mats[k]=new T.MeshStandardMaterial({color,metalness,roughness});
for(const k of ['indigoWool','rustWool','goldWool','stripe','folded','young'])mats[k].side=T.DoubleSide;
const quat=(a)=>new T.Quaternion().setFromAxisAngle(V(0,1,0),a);
export const bankAt=V(-7.10,0,14.10), rackAt=V(-7.10,0,11.76);
function plant(w,r,x,z,y,h){
 const seed=r()*5.4;
 for(let i=0;i<5;i++){
  const a=i*2.40+seed,s=h*(.44+r()*.65),dx=s*.22*Math.sin(a),dz=s*.22*Math.cos(a),base=V(x,y,z),p=V(x+dx,y+s,z+dz),mid=base.clone().lerp(p,.55),side=V(.062*Math.cos(a),0,-.062*Math.sin(a));
  w.rod(base,p,.014,'stems',6,.004);
  for(let j=0;j<2;j++){
   const start=base.clone().lerp(p,.2+j*.24),b=mid.clone().addScaledVector(side,1.37-2.75*j).add(V(0,j*.103,0)),tip=b.clone().addScaledVector(side,.42-.85*j).add(V(0,.045,0));
   w.quad(start,b.clone().add(V(0,.028,0)),tip,b.clone().sub(V(0,.032,0)),j?'folded':'young');
  }
  if(i===1||i===3)for(let j=0;j<4;j++){
   const v=p.clone().lerp(base,j*.038);v.x+=Math.sin(j*3.8+a)*.027;v.z+=Math.cos(j*3.8+a)*.027;
   w.item(new T.IcosahedronGeometry(.031-j*.0025,0),j%3?'flax':'bloom',v,new T.Quaternion(),V(.72,1.40,.87));
  }
 }
}
export function bank(){
 const w=new Work(),r=rand(48327), n=35,R=4.10,U=1.35;
 const edge=(i,f=1)=>V(f*R*Math.cos(i/n*Math.PI*2),0,f*U*Math.sin(i/n*Math.PI*2)+.08*Math.cos(i/n*Math.PI*4));
 for(let i=0;i<n;i++){
  const a=edge(i),b=edge(i+1),p=a.clone().lerp(b,.5),cz=Math.atan2(b.z-a.z,b.x-a.x),L=a.distanceTo(b);
  w.quad(V(0,.264,0),V(b.x,.264,b.z),V(a.x,.264,a.z),V(0,.264,0),'loam');
  w.box(p.x,.103+r()*.009,p.z,L*.964,.238,.233,['sandstone','dune','sienna','clinker'][i%4],0,-cz,.021*(r()-.5));
  w.box(p.x,.237,p.z,L*.945,.074,.263,['dune','sandstone','sienna'][i%3],0,-cz,.018*(r()-.5));
 }
 for(let i=0;i<34;i++){
  const a=r()*Math.PI*2,f=Math.sqrt(r())*.87,x=R*Math.cos(a)*f,z=U*Math.sin(a)*f;
  plant(w,r,x,z,.273,.53+r()*.45);
 }
 return w.done('Bridle Bank limestone and flax planting module');
}
function strap(w,p,m,rr=.034,flat=.019){
 const center=new T.CatmullRomCurve3(p,false,'centripetal'), g=new T.TubeGeometry(center,32,rr,6,false),v=g.attributes.position;
 for(let i=0;i<v.count;i++){const x=v.getX(i),y=v.getY(i),z=v.getZ(i),c=center.getPointAt(Math.floor(i/7)/32);v.setXYZ(i,x,y,c.z+(z-c.z)*flat/rr);}
 g.computeVertexNormals();w.item(g,m);
}
function drape(w,x,width,color,len,roll){
 const nd=24,m=17,k=0.12;
 const pos=(u,v)=>{
  const xx=x+(u-.5)*width+.027*Math.sin(v*4.5+u*4.2),h=1.515-len*v*v*.92+Math.sin(u*17+v*8.6)*.014, z=.03-.31*Math.sin(v*1.53)+.019*Math.sin(u*29+v*2.4)+roll*v;
  return V(xx,h,z);
 };
 for(let j=0;j<nd;j++)for(let i=0;i<m;i++){
  const finish=(i===1||i===m-2||j===nd-3||j===nd-5)?'stripe':color;
  w.quad(pos(i/m,j/nd),pos((i+1)/m,j/nd),pos((i+1)/m,(j+1)/nd),pos(i/m,(j+1)/nd),finish);
 }
 for(let i=0;i<=m;i++){
  const a=pos(i/m,1),b=a.clone().add(V(.004*(i%3-1),-.061-.027*(i%5/5),.010));
  w.rod(a,b,.006,i%4?'stripe':color,5,.0028);
 }
}
export function rack(){
 const w=new Work();
 for(const x of [-1.61,1.61]){
  w.box(x,.077,0,.29,.154,.56,'sandstone');
  w.box(x,.735,0,.136,1.33,.157,'ash');
  w.disc(x,1.459,0,.083,.108,.091,'sheetIron',10);
  w.box(x,.194,0,.158,.097,.188,'sheetIron');
  for(const z of [-.195,.195])w.disc(x,.167,z,.026,.027,.035,'wornBrass',8);
  for(const s of [-1,1])w.bar(V(x,.79,0),V(x-s*.25,1.33,s*.14),.041,.053,'heartwood');
 }
 for(const y of [.55,1.04,1.40])w.bar(V(-1.56,y,.048),V(1.56,y,.048),.077,.085,y>1.39?'end':'heartwood');
 w.rod(V(-1.44,1.47,.031),V(1.44,1.47,.031),.046,'ash',12,.045);
 drape(w,-.96,.63,'indigoWool',.79,.039);drape(w,.04,.63,'rustWool',.70,.023);drape(w,.98,.58,'goldWool',.88,.042);
 const points=[V(-.32,1.385,.093),V(-.40,1.03,.16),V(-.41,.75,.13),V(-.27,.67,.11),V(-.15,.80,.108),V(-.18,1.08,.128),V(-.32,1.385,.093)];
 strap(w,points,'redLeather',.024,.015);
 const ring=new T.TorusGeometry(.050,.011,8,26);w.item(ring,'wornBrass',V(-.277,.666,.131));
 w.item(ring,'wornBrass',V(-.424,.889,.161),quat(.22));
 return w.done('Bridle Bank ash tack and folded saddlecloths');
}
