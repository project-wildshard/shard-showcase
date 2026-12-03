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
const A=(...p)=>V(...p);
const use=(k,c,r,m)=>{const o=mat(k,c,r,m);o.map=steel;return o};
use('lightStone',0x9e8b6c,.89,0);use('laidStone',0x867358,.92,0);
use('wetStone',0x514f3c,.71,0);use('gold',0xb18244,.54,.55);
use('bronze',0x55684e,.71,.60);use('stain',0x746a51,.90,0);
use('iron',0x36413a,.63,.58);use('slate',0x615d4b,.92,0);
const rimSpec=[
 [0.86,.338,.505],[.86,.338,.670],[.915,.376,.740],[.962,.404,.769],
 [.977,.418,.794],[.953,.399,.822],[.868,.329,.825],[.833,.292,.796],
 [.822,.278,.680],[.796,.247,.592],[.743,.204,.575],[0.0001,.0001,.575]
];
const rr=(w,d,t)=>{const p=.5, c=Math.cos(t),s=Math.sin(t);return [w*Math.sign(c)*Math.abs(c)**p,d*Math.sign(s)*Math.abs(s)**p]};
function shell(w,profiles,style,segments=96){
 for(let k=1;k<profiles.length;k++){
  const a=profiles[k-1],b=profiles[k],pos=[],uv=[],ix=[];
  for(let j=0;j<=segments;j++){
   const t=j*2*Math.PI/segments;
   for(const [rx,rz,y] of [a,b]){
    const [x,z]=rr(rx,rz,t);
    pos.push(x,y,z);uv.push(2*j/segments,y*5);
   }
   if(j){const i=2*j;ix.push(i-2,i-1,i,i-1,i+1,i);}
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  g.setIndex(ix);g.computeVertexNormals();w.item(g,style(k));
 }
}
function scroll(w,mat,pts,r){
 w.item(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>A(...p))),32,r,10,false),mat);
}
function polished(w,x,y,z,s1,s2,depth,m,axis=0){
 w.item(new T.CylinderGeometry(s1,s2,depth,32),m,A(x,y,z),new T.Quaternion().setFromAxisAngle(A(1,0,0),axis));
}
export function basin(){
 const w=new Work();
 for(const x of [-.59,.59]){
  for(const [by,width,h,d,m] of [[.042,.61,.084,.80,'slate'],[.109,.54,.05,.73,'lightStone'],[.167,.44,.061,.60,'laidStone'],[.313,.38,.23,.54,'laidStone'],[.449,.48,.045,.64,'lightStone'],[.49,.57,.047,.69,'slate']]){
   w.box(x,by,0,width,h,d,m);
  }
  for(const s of [-1,1])for(const d of [-.132,.132]){
   w.bar(A(x+d,.15,.28*s),A(x+d,.426,.28*s),.024,.027,'lightStone');
  }
  for(const s of [-1,1])polished(w,x,.30,s*.280,.063,.068,.016,'gold',Math.PI/2);
 }
 w.box(0,.295,-.105,1.34,.169,.19,'laidStone');
 shell(w,rimSpec,k=>k>=9?'wetStone':k===4?'lightStone':k===5?'lightStone':k>=7?'stain':k===2?'laidStone':'slate');
 // Front drain branch and muslin cloth keeper rings.
 scroll(w,'bronze',[[.42,.575,.26],[.42,.49,.305],[.42,.42,.346],[.42,.28,.346],[.36,.225,.324]],.027);
 for(const x of [-.67,.67])w.item(new T.TorusGeometry(.047,.009,8,24),'gold',A(x,.712,.359));
 polished(w,.42,.582,.138,.085,.087,.012,'iron');
 for(let i=0;i<7;i++)w.box(.42+(i-3)*.017,.590,.138,.008,.004,.10,'wetStone');
 return w.done('WSC-MODULE-115 Rook limestone washstand');
}
function plaque(w){
 const shape=new T.Shape().moveTo(-.245,.80).lineTo(.245,.80).lineTo(.245,1.245).quadraticCurveTo(.236,1.44,0,1.57).quadraticCurveTo(-.236,1.44,-.245,1.245).closePath();
 w.item(new T.ExtrudeGeometry(shape,{depth:.045,bevelEnabled:true,bevelThickness:.013,bevelSize:.016,bevelSegments:3,steps:1,curveSegments:22}),'bronze',A(0,0,-.344));
 const p='wash-enamel';
 if(!mats[p]){
  const c=document.createElement('canvas');c.width=256;c.height=192;
  const a=c.getContext('2d');a.fillStyle='#e4d6ad';a.fillRect(0,0,256,192);
  a.strokeStyle='#2b655c';a.lineWidth=7;a.strokeRect(4,4,248,184);
  a.fillStyle='#24554e';a.textAlign='center';
  a.font='bold 28px Georgia';a.fillText('ROOK WARD',128,58);a.font='bold 42px Georgia';a.fillText('WASH',128,110);
  a.font='18px Georgia';a.fillText('PUBLIC SPOUT',128,144);
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;mat(p,0xffffff,.38,.10).map=t;
 }
 w.quad(A(-.196,1.077,-.278),A(.196,1.077,-.278),A(.196,1.371,-.278),A(-.196,1.371,-.278),p);
}
export function tap(){
 const w=new Work();plaque(w);
 for(const x of [-.17,.17])for(const y of [.855,1.47])polished(w,x,y,-.301,.019,.023,.020,'gold',Math.PI/2);
 for(const x of [-.148,.148])w.box(x,.720,-.381,.076,.27,.107,'bronze');
 polished(w,0,.998,-.273,.094,.104,.044,'gold',Math.PI/2);
 scroll(w,'bronze',[[0,.998,-.259],[0,1.004,-.163],[0,1.006,-.078],[0,.990,-.037],[0,.948,-.015]],.038);
 polished(w,0,.959,-.015,.048,.046,.029,'gold');
 polished(w,0,.938,-.015,.036,.039,.023,'bronze');
 polished(w,0,1.057,-.145,.037,.042,.095,'bronze');
 w.bar(A(-.132,1.095,-.145),A(.132,1.095,-.145),.023,.023,'gold');
 polished(w,-.13,1.094,-.145,.033,.025,.036,'gold');
 polished(w,.13,1.094,-.145,.033,.025,.036,'gold');
 return w.done('WSC-PROP-174 Rook enamel public tap cartridge');
}
