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
const half=13.27,A=(...a)=>V(...a);
mat('hood',0x3a6760,.61,.49).map=steel;
mat('fold',0x57857a,.52,.6).map=steel;
mats.hood.side=T.DoubleSide;mats.fold.side=T.DoubleSide;
mat('footing',0x837766,.96,0).map=steel;
mat('edge',0xc08a43,.68,.22).map=steel;
mat('ore',0x4d4f43,.87,.10).map=steel;
function plate(w,x,y,z,word){
 const m='stamp-'+word;
 if(!mats[m]){
  const c=document.createElement('canvas');c.width=256;c.height=64;
  const a=c.getContext('2d');a.fillStyle='#303e39';a.fillRect(0,0,256,64);
  a.strokeStyle='#a78c61';a.lineWidth=2;a.strokeRect(4,4,248,56);
  a.fillStyle='#e5d3a8';a.textAlign='center';a.font='bold 23px monospace';a.fillText(word,128,41);
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;
  mat(m,0xffffff,.71,.16).map=t;
 }
 w.quad(A(x+1.28,y-.32,z),A(x-1.28,y-.32,z),A(x-1.28,y+.32,z),A(x+1.28,y+.32,z),m);
}
function flange(w,x,y,z){
 w.box(x,y,z,.41,.10,.5,'pipe');
 for(const dx of [-.145,.145])for(const dz of [-.187,.187])w.disc(x+dx,y+.059,z+dz,.027,.027,.035,'brass',6);
}
export function portal(){
 const w=new Work(), y=x=>6.05-.060*x;
 for(const s of [-1,1]){
  const x=s*half,z0=1.12,top=y(x);
  for(const z of [-z0,z0]){
   w.box(x,.08,z,1.14,.16,.98,'footing');
   w.box(x,.185,z,.90,.10,.74,'footing');
   flange(w,x,.247,z);
   for(const dx of [-.19,.19])w.bar(A(x+dx,.28,z),A(x+dx,top+.29,z),.066,.27,'skid');
   w.bar(A(x,.28,z),A(x,top+.29,z),.34,.088,'skid');
   for(let i=0;i<7;i++)w.box(x,.54+i*.52,z+(z>0?.173:-.173),.391,.05,.018,i%2?'warmIron':'edge');
  }
  const count=Math.ceil((top-.6)/1.46);
  for(let i=0;i<=count;i++){
   const a=.60+i*(top-.62)/count;
   w.bar(A(x,a,-z0),A(x,a,z0),.132,.11,'skid');
   if(i<count){
    const b=.60+(i+1)*(top-.62)/count;
    w.bar(A(x,a,i%2?z0:-z0),A(x,b,i%2?-z0:z0),.103,.078,'warmIron');
   }
  }
  w.box(x,top-.15,0,.91,.25,2.88,'skid');
  for(const z of [-.92,.92])w.bar(A(x,top-1.04,z),A(x-s*1.08,top+.02,z),.153,.13,'oxide');
 }
 const a=-13.65,b=13.65,n=14;
 for(const z of [-.96,.96]){
  for(const h of [.0,.91])w.bar(A(a,y(a)+h,z),A(b,y(b)+h,z),.17,.19,'skid');
  for(let i=0;i<=n;i++){
   const x=a+(b-a)*i/n;w.bar(A(x,y(x),z),A(x,y(x)+.94,z),.095,.10,'warmIron');
   if(i<n){
    const k=a+(b-a)*(i+1)/n;
    w.bar(A(x,y(x)+.91*(i%2),z),A(k,y(k)+.91*(1-i%2),z),.115,.085,'oxide');
   }
   w.box(x,y(x)+.09,z+Math.sign(z)*.112,.29,.23,.027,'pipe');
   w.box(x,y(x)+.81,z+Math.sign(z)*.112,.22,.15,.027,'pipe');
  }
 }
 for(let i=0;i<=n;i++){
  const x=a+(b-a)*i/n;
  w.bar(A(x,y(x)+.08,-.94),A(x,y(x)+.08,.94),.12,.11,'skid');
  w.rod(A(x,y(x)+.38,-.71),A(x,y(x)+.38,.71),.095,'ore',12);
  for(const z of [-.68,.68])w.rod(A(x,y(x)+.38,z-.048),A(x,y(x)+.38,z+.048),.121,'pipe',12);
 }
 w.bar(A(a,y(a)+.494,0),A(b,y(b)+.494,0),.07,1.28,'ore');
 for(const z of [-1.08,1.08])w.bar(A(a,y(a)+1.05,z),A(b,y(b)+1.05,z),.114,.10,'fold');
 const roof=(x,theta)=>A(x,y(x)+1.05+.49*Math.sin(theta),1.09*Math.cos(theta));
 for(let i=0;i<n*2;i++){
  const x=a+(b-a)*i/(n*2),k=a+(b-a)*(i+1)/(n*2);
  for(let j=0;j<10;j++){
   const t=j*Math.PI/10,u=(j+1)*Math.PI/10;
   w.quad(roof(x,t),roof(k,t),roof(k,u),roof(x,u),i%7===3?'fold':'hood');
   if(i%2===0)w.rod(roof(x,t),roof(x,u),.025,'fold',7);
  }
 }
 w.box(0,y(0)+.54,-1.097,2.62,.675,.085,'skid');
 plate(w,0,y(0)+.54,-1.145,'E02 / ORELINE');
 // Two service ladders sit on the outside of the yard, not its lane side.
 for(const s of [-1,1]){
  const x=s*(half+.39), top=y(s*half);
  for(const z of [-.26,.26])w.rod(A(x,.32,z),A(x,top+.35,z),.033,'warmIron');
  for(let h=.51;h<top+.32;h+=.30)w.rod(A(x,h,-.26),A(x,h,.26),.025,'pipe',8);
 }
 return w.done('WSC-MODULE-114 Oreline overhead transfer portal');
}
function ring(w,k,x,y,z,r,t,rot=0){
 w.item(new T.TorusGeometry(r,t,8,32),k,A(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(0,rot,0)));
}
export function drive(){
 const w=new Work(),z=.16,y=.69;
 for(const zz of [-.54,.54]){
  w.box(0,.082,zz,1.65,.16,.18,'skid');
  for(const x of [-.61,.61])w.disc(x,.18,zz,.053,.053,.04,'brass',8);
 }
 w.box(0,.211,0,1.41,.126,1.21,'skid');
 for(const x of [-.37,.29]){
  w.box(x,.307,z,.28,.075,.72,'warmIron');
  for(const k of [-.26,.26]){
   w.box(x,.414,z+k,.18,.19,.14,'hood');
   w.bar(A(x,.35,z+k*1.14),A(x,.55,z+k*.61),.18,.13,'hood');
   w.disc(x,.355,z+k*1.19,.039,.039,.034,'brass',8);
  }
 }
 for(const zz of [-.57,.57])for(const xx of [-.59,.59])w.disc(xx,.293,zz,.037,.037,.04,'pipe',8);
 // Split cast case and cooling fins orient along the drive shaft.
 w.rod(A(-.56,y,z),A(-.43,y,z),.326,'pipe',30,.365);
 w.rod(A(-.43,y,z),A(.46,y,z),.319,'hood',32);
 for(let i=0;i<15;i++){
  const t=i*Math.PI/7.5,c=.308*Math.cos(t),s=.308*Math.sin(t);
  w.item(new T.BoxGeometry(.74,.10,.05),'fold',A(.02,y+c,z+s),new T.Quaternion().setFromAxisAngle(A(1,0,0),t));
 }
 w.rod(A(.37,y,z),A(.58,y,z),.368,'hood',32,.281);
 w.rod(A(.58,y,z),A(.705,y,z),.085,'warmIron',20);
 w.rod(A(.689,y,z),A(.83,y,z),.246,'oxide',32);
 for(const x of [.70,.82])ring(w,'brass',x,y,z,.225,.021,Math.PI/2);
 for(const x of [.734,.773])ring(w,'ore',x,y,z,.244,.011,Math.PI/2);
 w.rod(A(.83,y,z),A(.854,y,z),.113,'pipe',22);
 w.rod(A(.854,y,z),A(.862,y,z),.042,'ore',12);
 for(let i=0;i<6;i++){
  const a=i*Math.PI/3, yy=y+.164*Math.cos(a),zz=z+.164*Math.sin(a);
  w.rod(A(.829,yy,zz),A(.847,yy,zz),.021,'warmIron',6);
 }
 const mark='motor-plate';
 if(!mats[mark]){
  const c=document.createElement('canvas');c.width=256;c.height=128;
  const a=c.getContext('2d');a.fillStyle='#434539';a.fillRect(0,0,256,128);
  a.strokeStyle='#c1a17c';a.lineWidth=4;a.strokeRect(6,6,244,116);
  a.fillStyle='#e8d8af';a.font='bold 24px monospace';a.fillText('ORELINE / 02',21,43);
  a.font='16px monospace';a.fillText('TRANSFER DRIVE',21,73);a.fillText('OUT OF SERVICE',21,99);
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;mat(mark,0xffffff,.72,.2).map=t;
 }
 w.box(0,.92,z+.364,.39,.152,.04,'pipe');
 w.box(0,.92,z+.269,.18,.15,.173,'hood');
 w.quad(A(-.182,.855,z+.385),A(.186,.855,z+.385),A(.186,.985,z+.385),A(-.182,.985,z+.385),mark);
 for(const x of [-.17,.174])for(const yy of [.866,.975])w.rod(A(x,yy,z+.384),A(x,yy,z+.396),.009,'brass',7);
 w.rod(A(-.61,y,z),A(-.79,y,z),.142,'skid',20);
 ring(w,'pipe',-.798,y,z,.197,.026,Math.PI/2);
 for(let i=0;i<8;i++){
  const t=i*Math.PI/4, yy=y+.327*Math.cos(t),zz=z+.327*Math.sin(t);
  w.rod(A(-.54,yy,zz),A(-.47,yy,zz),.028,'brass',6);
 }
 w.box(.06,.994,z-.17,.40,.19,.30,'skid');
 w.box(.06,1.10,z-.17,.44,.045,.34,'warmIron');
 for(let i=0;i<5;i++)w.box(.06+(i-2)*.062,1.129,z-.17,.016,.017,.228,'edge');
 const cable=new T.CatmullRomCurve3([A(-.18,1.01,z-.17),A(-.45,.99,-.27),A(-.81,.54,-.43),A(-.61,.18,-.49)]);
 w.item(new T.TubeGeometry(cable,30,.017,8,false),'ore');
 return w.done('WSC-PROP-173 retired finned Oreline drive');
}
