import * as T from 'three';
import {mergeVertices,mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
const V=(x,y,z)=>new T.Vector3(x,y,z);
export function rand(seed){return()=>{seed=(Math.imul(seed,1664525)+1013904223)|0;return (seed>>>0)/4294967296}}
const mats={};
const add=(key,color,roughness,metalness=0)=>mats[key]=new T.MeshStandardMaterial({color,roughness,metalness});
const tile=[0x4b8179,0x467970,0x598878,0x3f7780,0x839687,0x37696d];
tile.forEach((c,i)=>add('tile'+i,c,.32+i*.018,.07));
[0x3b3933,0x6d5d49,0x87745a,0x584a3c].forEach((c,i)=>add('oak'+i,c,.81));
add('mortar',0x4e5148,.88);add('base',0x71685b,.88);add('wear',0xa39275,.75);
add('ivory',0xb6baa3,.31);add('edge',0x879682,.38);add('iron',0x424d4c,.54,.72);add('copper',0x9e6d48,.45,.62);add('patina',0x65806b,.59,.42);add('rubber',0x292f2a,.82);add('cloth',0xa58c61,.93);add('seam',0x7e5748,.93);add('water',0x536e68,.23,.12);
mats.cloth.side=T.DoubleSide;mats.seam.side=T.DoubleSide;mats.water.side=T.DoubleSide;
// Small packed surface maps remain editable here and are included in the GLBs.
function finish(kind,color,seed){
 const r=rand(seed),c=document.createElement('canvas');c.width=c.height=128;const ctx=c.getContext('2d');
 ctx.fillStyle=color;ctx.fillRect(0,0,128,128);
 for(let i=0;i<(kind==='oak'?105:1700);i++){
  const a=r(),x=r()*128,y=r()*128;
  ctx.globalAlpha=(.06+r()*.21)*(kind==='oak'?1:.45);ctx.fillStyle=i%5<2?'#5d4936':'#e0c8a6';
  if(kind==='oak'){
   ctx.beginPath();ctx.moveTo(x,y);ctx.bezierCurveTo(x+1+r()*6,y+25,x-4+r()*7,y+48,x+(r()-.5)*4,y+84);
   ctx.strokeStyle=ctx.fillStyle;ctx.lineWidth=.25+r()*.63;ctx.stroke();
  }else{
   ctx.fillRect(x,y,.4+a*2,.4+r()*1.25);
  }
 }
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t;
}
const timber=finish('oak','#e5dbca',77), ceramic=finish('stone','#d1e1df',275), baseMap=finish('stone','#d6d2ca',487);
for(const [name,m] of Object.entries(mats)){
 if(name.startsWith('oak'))m.map=timber;
 if(name.startsWith('tile')||name==='edge'||name==='ivory')m.map=ceramic;
 if(name==='base'||name==='mortar')m.map=baseMap;
}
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
export const benchAt=V(-4.49,0,3.85),standAt=V(-1.49,0,2.92);
// Segmented curved tile bed, with continuous smooth cap and separate oak end grain.
export function bench(){
 const w=new Work(),r=rand(4842), R=2.67, span=.86;
 const P=(a,d,y)=>V((R+d)*Math.sin(a),y,(R+d)*Math.cos(a)-R);
 for(let i=0;i<34;i++){
  const a=(i/34-.5)*span*2,b=((i+1)/34-.5)*span*2,m=(a+b)*.5;
  const p=P(m,0,0), length=P(a,0,0).distanceTo(P(b,0,0)),ang=m;
  w.box(p.x,.095,p.z,length*1.06,.19,.62,'base',0,ang);
  w.box(p.x,.247,p.z,length*1.15,.27,.57,'mortar',0,ang);
  for(const side of [-1,1])for(let j=0;j<3;j++){
   const pa=P(m,side*.29,.151+j*.075);
   w.box(pa.x,pa.y,pa.z,length*(side>0?1.078:.881),.070,.045,'tile'+(j===0&&i%8===0?4:Math.floor(r()*6)),(r()-.5)*.077,ang+(r()-.5)*.014);
  }
  const p1=P(m,.04,.326);
  w.box(p1.x,p1.y,p1.z,length*1.10,.029,.715,'edge',0,ang);
 }
 for(let i=0;i<56;i++){
  const a=(i/55-.5)*span*2,p=P(a,.03,.391),d=.71-.18*Math.pow(Math.abs((i-27.5)/27.5),8);
  w.box(p.x,p.y,p.z,.066,.076,d,'oak'+Math.floor(r()*4),0,a);
  for(let j=0;j<2;j++){
   const q=P(a,(r()-.5)*d*.75,.4309);
   w.box(q.x,q.y,q.z,.004,.001,.048+r()*.08,r()>.67?'wear':'oak0',0,a+(r()-.5)*.18);
  }
  if(i%4===0)for(const k of [-1,1]){
   const f=P(a,k*d*.395,.427);
   w.disc(f.x,f.y,f.z,.010,.011,.005,'iron',6);
  }
 }
 for(const a of [-span,span]){
  const p=P(a,0,.217);
  w.box(p.x,p.y,p.z,.053,.315,.62,'edge',0,a);
 }
 return w.done('Cinder Wash curved glazed clinker and oak bench');
}
function lathe(w,rings,mat,x,y,z,n=32,s=V(1,1,1)){
 w.item(new T.LatheGeometry(rings.map(([r,y])=>new T.Vector2(r,y)),n),mat,V(x,y,z),new T.Quaternion(),s);
}
function pipe(w,points,rad,mat){
 w.item(new T.TubeGeometry(new T.CatmullRomCurve3(points.map(a=>V(...a))),28,rad,9),mat);
}
export function stand(){
 const w=new Work();
 for(const x of [-.37,.37])for(const z of [-.24,.24]){
  w.disc(x,.020,z,.060,.067,.040,'rubber',12);
  w.rod(V(x,.045,z),V(x*.93,.91,z*.90),.027,'iron',9,.025);
 }
 for(const y of [.27,.77]){
  for(const z of [-.23,.23])w.bar(V(-.35,y,z),V(.35,y,z),.042,.033,'iron');
  for(const x of [-.35,.35])w.bar(V(x,y,-.23),V(x,y,.23),.042,.033,'iron');
 }
 for(let j=0;j<10;j++)w.box((j-4.5)*.061,.295,0,.046,.031,.45,'oak'+(j%4));
 w.box(0,.850,0,.851,.067,.583,'iron');
 w.box(0,.887,0,.901,.019,.615,'copper');
 lathe(w,[[0,0],[.21,0],[.304,.035],[.40,.128],[.427,.171],[.422,.186],[.404,.191],[.39,.181],[.379,.148],[.326,.092],[.237,.054],[0,.041]],'ivory',0,.90,0,48,V(1,1,.68));
 lathe(w,[[.409,.165],[.425,.172],[.426,.183],[.416,.192],[.403,.192],[.397,.185]],'edge',0,.90,0,48,V(1,1,.68));
 lathe(w,[[0,0],[.048,0],[.048,.008],[0,.008]],'iron',0,.943,0,18);
 for(let i=0;i<6;i++)w.disc(.024*Math.cos(i*Math.PI/3),.952,.024*Math.sin(i*Math.PI/3),.005,.005,.003,'rubber',7);
 pipe(w,[[0,.831,0],[0,.693,0],[0,.567,-.026],[0,.532,-.10],[0,.605,-.185],[0,.639,-.33]],.029,'copper');
 pipe(w,[[0,.90,-.230],[0,1.17,-.230],[0,1.30,-.221],[0,1.326,-.145],[0,1.29,-.060],[0,1.236,-.049]],.019,'copper');
 w.disc(0,.924,-.230,.058,.065,.069,'patina',14);
 w.disc(0,1.223,-.049,.025,.029,.035,'iron',18);
 for(const x of [-.18,.18]){
  w.disc(x,.918,-.225,.045,.054,.065,'patina',12);w.disc(x,.962,-.225,.018,.024,.046,'copper',12);
  w.bar(V(x-.049,.989,-.225),V(x+.049,.989,-.225),.023,.023,'copper');
  w.disc(x,.996,-.225,.017,.017,.012,'edge',12);
 }
 w.bar(V(-.448,.805,-.243),V(-.448,.805,.222),.023,.023,'iron');
 // Hanging linen is a sewn grid, not a flattened slab.
 const pts=[],uv=[],ix=[],U=18,H=18;
 for(let i=0;i<=U;i++)for(let j=0;j<=H;j++){
  const u=i/U,v=j/H,z=(u-.5)*.278+.014*Math.sin(v*2.7+u*1.5),x=-.447-.063*Math.sin(Math.PI*v*.90)+(.005+v*.027)*Math.sin(u*26+v*2),y=.814-.482*v+.023*Math.sin(u*8+v*4)*v;
  pts.push(x,y,z);uv.push(u,v);
  if(i&&j){const a=i*(H+1)+j;ix.push(a-H-2,a-1,a,a-H-2,a,a-H-1);}
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pts,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();w.item(g,'cloth');
 for(let i=0;i<U;i++){
  const a=((H+1)*i+H)*3,b=a+(H+1)*3;
  w.rod(V(...pts.slice(a,a+3)),V(...pts.slice(b,b+3)),.0044,'seam',5);
 }
 // Recessed soap pan and bar.
 w.box(.334,.922,-.207,.13,.022,.085,'iron');
 w.box(.333,.944,-.207,.092,.039,.067,'edge',0,-.17);
 return w.done('Cinder Wash enamel workshop basin with working-height frame');
}
