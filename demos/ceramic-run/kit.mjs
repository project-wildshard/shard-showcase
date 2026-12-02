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
const materials2={
 basalt:[0x504c43,0,.91], pebble:[0x6b6053,0,.94], seal:[0x2a302c,.04,.91], paleCement:[0x8a8478,0,.92], cement:[0x68665f,0,.95], wornCement:[0xa1957f,0,.89],
 pewter:[0x4b595c,.63,.47], grating:[0x495253,.43,.53], zinc:[0x758180,.55,.54], rust:[0x8b5840,.29,.70], oxide:[0x55433a,.24,.66], rubber:[0x242728,0,.94],
 copperWire:[0x9d5532,.60,.44], porcelain:[0xe1cfaa,.13,.35], enamel:[0x297f82,.35,.34], darkCast:[0x303c3a,.49,.65], tin:[0x9ea4a0,.60,.52]
};
for(const [k,[color,metalness,roughness]] of Object.entries(materials2))mats[k]=new T.MeshStandardMaterial({color,metalness,roughness});
const TOR=2*Math.PI,Q=new T.Quaternion();
function curve(w,points,r,m,n=23,k=9){
 const c=new T.CatmullRomCurve3(points,false,'centripetal');
 w.item(new T.TubeGeometry(c,n,r,k,false),m);
}
function boulder(w,r,x,y,z,s,mat){
 w.item(new T.IcosahedronGeometry(1,0),mat,V(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(r()*4,r()*4,r()*4)),V(s,s*.49,s*(.62+.49*r())));
}
export const drainAt=V(6.38,0,3.78);
export const postAt=V(7.46,0,2.76);
export function drain(){
 const w=new Work(),r=rand(49701),n=7;
 w.box(0,.018,0,1.33,.066,7.33,'basalt');
 w.box(0,.064,0,.87,.040,6.9,'seal');
 for(const x of [-.61,.61]){
  for(let j=0;j<14;j++){
   const z=(j-6.5)*.514;
   const mat=['cement','paleCement','wornCement','paleCement'][j%4];
   w.box(x,.101+r()*.018,z,.22,.14,.497,mat,0,0,0);
   w.box(x,.182,z,.155,.021,.49,mat);
   for(let k=0;k<3;k++)boulder(w,r,x+(x>0?.16:-.16)+r()*.046,.055,z+(r()-.5)*.44,.039+.039*r(),k%2?'pebble':'basalt');
  }
  w.box(x*.787,.121,0,.046,.069,7.24,'oxide');
  w.box(x*.731,.159,0,.033,.042,7.22,'zinc');
 }
 for(let i=0;i<n;i++){
  const z=(i-3)*1.022;
  const open=i===0||i===4;
  for(const l of [-.38,.38])w.box(l,.143,z,.070,.053,.967,'pewter');
  for(const zz of [-.46,.46])w.box(0,.143,z+zz,.80,.058,.042,'zinc');
  if(!open){
   for(let j=0;j<8;j++){
    const t=z+(j-3.5)*.107;
    w.box(0,.157,t,.795,.038,.025,j%3?'grating':'zinc',0,0,0);
   }
   for(const x of [-.178,.178])w.box(x,.13,z,.028,.044,.89,'oxide');
  }else{
   for(const x of [-.23,.23])w.box(x,.103,z,.030,.027,.947,'grating');
   for(const x of [-.30,-.20,.13,.246])w.disc(x,.096,z,.015,.022,.025,'basalt',5);
  }
  for(const x of [-.402,.402])for(const dz of [-.42,.42])w.disc(x,.182,z+dz,.019,.024,.025,'tin',6);
 }
 for(const x of [-.115,.061]){
  const points=Array.from({length:14},(_,j)=>V(x+.024*Math.sin(j*.7+x),.105+.012*Math.sin(j*.9),-3.47+j*.53));
  curve(w,points,.027,x<0?'copperWire':'enamel',40,8);
 }
 for(const z of [-3.61,3.61])w.box(0,.137,z,1.35,.13,.155,'cement');
 return w.done('Ceramic Run segmented service raceway');
}
function cup(w,x,z,y,m){
 const p=[V(.123,0,0),V(.143,.024,0),V(.175,.041,0),V(.178,.069,0),V(.145,.084,0),V(.106,.098,0),V(.097,.118,0)];
 w.item(new T.LatheGeometry(p.map(a=>new T.Vector2(a.x,a.y)),24),m,V(x,y,z));
}
export function terminal(){
 const w=new Work();
 w.box(0,.067,0,1.29,.132,.76,'cement');
 w.box(0,.145,0,1.12,.035,.65,'wornCement');
 w.box(0,.260,0,.97,.22,.54,'darkCast');
 for(const x of [-.385,.385])for(const z of [-.195,.195])w.disc(x,.375,z,.074,.074,.044,'tin',8);
 for(const x of [-.29,.29]){
  w.disc(x,.483,0,.12,.151,.229,'pewter',16);
  for(let i=0;i<6;i++)cup(w,x,0,.593+i*.112,i===4?'enamel':'porcelain');
  w.disc(x,1.316,0,.097,.126,.087,'copperWire',12);
  w.disc(x,1.384,0,.075,.084,.075,'tin',12);
  w.rod(V(x-.088,1.389,0),V(x+.088,1.389,0),.027,'zinc');
 }
 curve(w,[V(-.29,1.384,.01),V(-.31,1.58,.017),V(-.18,1.70,.039),V(.07,1.68,.065),V(.28,1.53,.036),V(.29,1.384,.013)],.036,'copperWire',27,12);
 curve(w,[V(-.29,1.372,-.02),V(-.46,1.59,-.060),V(-.62,1.43,-.078),V(-.64,.79,-.054),V(-.63,.35,-.012),V(-.60,.199,.08),V(-.54,.148,.22)],.050,'rubber',38,11);
 for(const z of [-.19,.19])for(let i=0;i<7;i++)w.box((i-3)*.097,.315,z*1.46,.059,.026,.018,'zinc');
 w.box(.04,.298,.283,.225,.102,.027,'enamel');
 for(let i=0;i<4;i++)w.box(-.030+i*.042,.300,.301,.020,.051,.006,'porcelain');
 return w.done('Ceramic Run porcelain terminal');
}
