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
const H=Math.PI/2;
const round=(w,mat,center,radius,tube,n=32,ax=0,ay=0,az=0)=>w.item(new T.TorusGeometry(radius,tube,8,n),mat,V(...center),new T.Quaternion().setFromEuler(new T.Euler(ax,ay,az)));
function curve(w,pts,r,mat,n=24){w.item(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>V(...p))),n,r,8,false),mat)}
function lathe(w,mat,rs,c,n=36,ax=0,ay=0,az=0){
 w.item(new T.LatheGeometry(rs.map(([r,h])=>new T.Vector2(r,h)),n),mat,V(...c),new T.Quaternion().setFromEuler(new T.Euler(ax,ay,az)));
}
function core(w,x,z,i){
 const metal=i%2?'warmIron':'pipe', y=.57;
 lathe(w,i%3?'enamel':'blue',[
 [.085,-.515],[.128,-.51],[.142,-.475],[.134,-.43],[.149,-.412],
 [.255,-.390],[.284,-.366],[.286,-.338],[.266,-.313],[.168,-.272],[.154,-.236],
 [.268,-.215],[.291,-.192],[.291,-.163],[.274,-.140],[.162,-.112],[.148,-.073],
 [.274,-.055],[.295,-.031],[.294,-.002],[.278,.025],[.156,.056],[.144,.112],
 [.263,.129],[.289,.151],[.291,.178],[.270,.205],[.152,.236],[.139,.270],
 [.247,.289],[.274,.311],[.271,.339],[.235,.364],[.138,.403],[.137,.454],[.113,.475],[.091,.480]
 ],[x,y,z],48,H);
 for(const side of [-1,1]){
  const a=z+side*.48,b=z+side*.558;
  w.rod(V(x,y,a),V(x,y,b),.146,metal,24,.138);
  w.rod(V(x,y,b),V(x,y,z+side*.591),.093,'cinder',22);
  for(let j=0;j<8;j++){
   const t=j*Math.PI/4;w.rod(V(x+Math.cos(t)*.113,y+Math.sin(t)*.113,b),V(x+Math.cos(t)*.113,y+Math.sin(t)*.113,b+side*.017),.013,'brass',6);
  }
 }
 // Stamped faded rings read as a manufacturing mark, not warning signage.
 for(const zoff of [-.336,.163])round(w,'mark',[x,y,z+zoff],zoff<0?.280:.284,.006,36);
}
function restraint(w,x,y,z){
 const vs=[],fs=[],us=[],M=34,u=.318;
 for(let k=0;k<=M;k++){
  const a= Math.PI*k/M,xx=x+u*Math.cos(a),yy=y+.315*Math.sin(a);
  for(let i=0;i<2;i++){vs.push(xx,yy,z+(i-.5)*.092);us.push(i,k/M);}
  if(k){const i=k*2;fs.push(i-2,i-1,i,i,i-1,i+1)}
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(vs,3));g.setAttribute('uv',new T.Float32BufferAttribute(us,2));g.setIndex(fs);g.computeVertexNormals();w.item(g,'sling');
 for(const a of [-.32,.32]){
  w.box(x+a,y-.052,z,.09,.105,.117,'brass');
  w.disc(x+a,y+.004,z,.024,.024,.010,'cinder',8);
 }
 for(let j=0;j<=16;j++){
  const a=j*Math.PI/16,xx=x+(u+.001)*Math.cos(a),yy=y+.317*Math.sin(a);
  for(const s of [-1,1])w.rod(V(xx,yy,z+s*.039),V(xx+.014*Math.sin(a),yy-.014*Math.cos(a),z+s*.039),.0028,'seam',5);
 }
}
export function cradle(){
 const w=new Work();
 for(const x of [-1.49,1.49])for(const s of [-1,1]){
  w.box(x,.050,s*.625,.13,.10,.245,'skid');
  w.box(x,.16,s*.75,.14,.22,.14,'oxide');
  w.disc(x,.269,s*.75,.048,.048,.021,'brass',10);
 }
 for(const s of [-1,1]){
  w.box(0,.135,s*.618,3.13,.17,.145,'skid');
  w.box(0,.229,s*.618,3.13,.036,.173,'pipe');
  for(const x of [-1.26,-.62,.62,1.26]){
   w.box(x,.132,s*.697,.147,.090,.018,'warmIron',0,0,.18);
   w.rod(V(x,.13,s*.699),V(x,.13,s*.713),.012,'brass',7);
  }
  for(let j=0;j<12;j++){let x=(j-5.5)*.151;w.box(x,.222,s*.707,.07,.041,.007,j%2?'safety':'mark',0,0,Math.PI*.32);}
 }
 for(const x of [-1.27,0,1.27]){
  w.box(x,.13,0,.22,.15,1.20,'skid');
  w.box(x,.222,0,.228,.065,1.20,'ash');
 }
 for(let i=0;i<3;i++){
  const x=(i-1)*.976;
  w.box(x,.289,0,.72,.129,.849,'ash');
  for(const z of [-.24,.24])for(const s of [-1,1])
   w.box(x+s*.235,.385,z,.160,.195,.157,'rubber',0,0,-s*.42);
  core(w,x,0,i);restraint(w,x,.252+.345,0);
 }
 return w.done('Kiln Cradle · strapped ribbed stoneware cargo');
}
export function trolley(){
 const w=new Work();
 const t=V;
 for(const x of [-.53,.53]) {
  w.box(x,.171,-.12,.136,.137,1.42,'oxide',.03);
  w.box(x,.227,-.16,.151,.038,1.42,'pipe');
  for(const z of [-.71,.48]) {
   w.box(x,.157,z,.193,.088,.165,'skid');
   w.box(x,.105,z,.054,.071,.13,'pipe');
   w.rod(t(x-.054,.073,z),t(x+.054,.073,z),.073,'rubber',18);
   w.rod(t(x-.062,.073,z),t(x+.062,.073,z),.024,'brass',12);
  }
  w.bar(t(x,.18,.54),t(x*.84,.96,.29),.071,.075,'skid');
  w.bar(t(x,.20,-.31),t(x*.84,.92,.31),.054,.046,'cinder');
  for(const y of [.29,.64,.88])w.disc(x*.88,y,.30,.025,.025,.022,'brass',7);
 }
 for(const z of [-.69,-.30,.28,.61])w.box(0,.19,z,1.06,.09,.13,'skid');
 for(let j=0;j<6;j++){
  const x=(j-2.5)*.146;
  w.box(x,.278,-.235,.125,.067,.58,j%3?'bakelite':'pipe');
 }
 w.box(0,.964,.306,.97,.087,.09,'pipe');
 const o=[[-.40,.97,.31],[-.405,1.09,.40],[-.387,1.19,.55],[-.30,1.235,.63],[.30,1.235,.63],[.387,1.19,.55],[.405,1.09,.40],[.40,.97,.31]];
 curve(w,o,.030,'cinder',33); w.rod(t(-.19,1.236,.631),t(.19,1.236,.631),.042,'rubber',20);
 const p=[.403,.733,.473];
 round(w,'oxide',p,.213,.029,32);
 for(let i=0;i<6;i++){
  const a=i*Math.PI/3,p1=t(p[0]+Math.cos(a)*.035,p[1]+Math.sin(a)*.035,p[2]),p2=t(p[0]+Math.cos(a)*.196,p[1]+Math.sin(a)*.196,p[2]);
  w.bar(p1,p2,.034,.041,'warmIron');
 }
 w.rod(t(.403,.733,.272),t(.403,.733,.495),.058,'brass',18);
 w.rod(t(.546,.881,.465),t(.546,.881,.600),.032,'rubber',12);
 for(let i=0;i<26;i++){
  const a=i*Math.PI*2/26; const x=Math.cos(a)*.091,y=.708+Math.sin(a)*.091;
  w.box(x,y,.289,.024,.028,.048,'warmIron',0,0,a);
 }
 w.rod(t(0,.71,.12),t(0,.71,.326),.111,'pipe',26);
 for(const x of [-.07,.07])w.box(x,.418,.408,.066,.235,.067,'safety',0,0,-x);
 return w.done('Kiln Cradle · cast handwheel transfer trolley');
}
