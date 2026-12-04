import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {finish} from './materials.mjs';
const V=(...v)=>new T.Vector3(...v);
const R=(a,b,t,k=.68)=>[Math.sign(Math.cos(t))*Math.abs(Math.cos(t))**k*a,Math.sign(Math.sin(t))*Math.abs(Math.sin(t))**k*b];
const rnd=n=>{const q=Math.sin(n*745.17+1.3)*9741.11;return q-Math.floor(q)};
const palette={
 stone:finish('stone'),bowl:finish('bowl'),foot:finish('foot'),bronze:finish('bronze'),iron:finish('iron'),enamel:finish('enamel'),
 edge:new T.MeshStandardMaterial({color:0x9d784b,roughness:.41,metalness:.69,name:'worn hand polish'}),
 drain:new T.MeshStandardMaterial({color:0x222c26,roughness:.71,metalness:.43,name:'dark drain grille'}),
};
function shape(coords){const p=new T.Shape();coords.forEach(([a,b],i)=>i?p.lineTo(a,b):p.moveTo(a,b));p.closePath();return p;}
class Kit{
 bins=new Map();
 add(mesh,mat){
  const g=mesh.index?mesh.toNonIndexed():mesh;
  if(!g.hasAttribute('normal'))g.computeVertexNormals();
  if(!g.hasAttribute('uv'))g.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(g.attributes.position.count*2),2));
  if(!this.bins.has(mat))this.bins.set(mat,[]);
  this.bins.get(mat).push(g);
 }
 slab(x,y,z,w,h,d,mat,seed=0){
  const co=[[-.43,-.5],[.43,-.5],[.50,-.40],[.5,.36],[.38,.5],[-.39,.5],[-.5,.38],[-.5,-.39]];
  const S=shape(co.map(([a,b],i)=>[w*(a+(rnd(seed+i)-.5)*.035),h*(b+(rnd(seed+i+10)-.5)*.035)]));
  const g=new T.ExtrudeGeometry(S,{depth:d,bevelEnabled:true,bevelSegments:3,bevelSize:.011,bevelThickness:.013,curveSegments:3});
  this.add(g.translate(x,y,z-d/2),mat);
 }
 cylinder(x,y,z,r,h,mat,n=20,axis='y'){
  const g=new T.CylinderGeometry(r,r*.967,h,n,1,false);
  if(axis==='z')g.rotateX(Math.PI/2);if(axis==='x')g.rotateZ(Math.PI/2);
  this.add(g.translate(x,y,z),mat);
 }
 pipe(ps,r,mat,n=30,t=12){this.add(new T.TubeGeometry(new T.CatmullRomCurve3(ps.map(a=>V(...a))),n,r,t,false),mat);}
 hoop(x,y,z,R,r,mat,axis='z'){
  const g=new T.TorusGeometry(R,r,10,36);
  if(axis==='y')g.rotateX(Math.PI/2);
  this.add(g.translate(x,y,z),mat);
 }
 done(){
  const out=new T.Group();
  for(const [m,g] of this.bins){
   const merged=mergeGeometries(g);
   if(!merged)throw Error('Failed to combine hero materials');
   const o=new T.Mesh(merged,m);o.castShadow=o.receiveShadow=true;o.name=m.name;
   out.add(o);
  }
  return out;
 }
}
// One continuous turned shaft, not stacked cubes. Tread is at y=.00.
function leg(kit,x,serial){
 const n=48, ring=[[.00,.215,.287],[.012,.228,.298],[.037,.228,.303],[.047,.214,.284],
 [.073,.202,.273],[.088,.206,.275],[.103,.193,.252],[.125,.174,.227],[.155,.151,.204],
 [.178,.148,.197],[.209,.141,.188],[.277,.145,.196],[.338,.160,.210],
 [.373,.171,.220],[.395,.183,.232],[.413,.192,.248],[.426,.214,.263],[.456,.213,.264],[.47,.220,.270]];
 const ps=[],ix=[];
 for(let j=0;j<ring.length;j++)for(let i=0;i<=n;i++){
  const a=2*Math.PI*i/n,[y,w,d]=ring[j],f=.008*Math.sin(12*a+serial*1.15)*T.MathUtils.smoothstep(y,.10,.20)*(1-T.MathUtils.smoothstep(y,.32,.44))+.0017*Math.cos(23*a+j*.36);
  const [u,v]=R(w+f,d+f,a,.74);
  ps.push(x+u,y,v);
  if(j&&i){const k=j*(n+1)+i,a=k-n-2,b=a+1,c=k-1;ix.push(a,c,b,b,c,k);}
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(ps,3));g.setIndex(ix);g.computeVertexNormals();kit.add(g,palette.foot);
}
// Smooth carve with distinct lip, rolled edges, stepped interior and shallow slip into drain.
// Lower silhouette is asymmetric and heavy; rolled corners recover into broad
// hewn faces rather than an inflated symmetric pillow.
const rings=[
 [.804,.272,.452],[.850,.289,.470],[.871,.305,.488],[.882,.315,.527],
 [.887,.320,.628],[.891,.322,.715],[.897,.326,.738],[.958,.378,.752],
 [.966,.389,.767],[.963,.389,.785],[.948,.378,.798],[.920,.355,.804],
 [.888,.331,.798],[.865,.310,.782],[.841,.294,.745],[.805,.275,.699],
 [.746,.219,.612],[.666,.169,.566],[.001,.001,.555]
];
export const waterY=.685,impact=[.082,waterY,.024],mouth=[.055,1.082,-.011],drain=[.487,.569,.108];
function washBowl(kit){
 const n=112;const pos=[],indices=[];
 for(let j=0;j<rings.length;j++)for(let i=0;i<=n;i++){
  const [w,d,y]=rings[j], a=(i%n)*2*Math.PI/n;
  const chip=(c,w)=>Math.exp(-((Math.atan2(Math.sin(a-c),Math.cos(a-c))/w)**2));
  const cornerChip=(.015*chip(.63,.072)+.023*chip(1.72,.055)+.026*chip(2.32,.047)+
    .012*chip(3.94,.061)+.009*chip(5.2,.050))*Math.exp(-((j-10.25)**2)/17);
  const noisy=.0049*Math.sin(a*9+1.2)+.003*Math.cos(a*21-.4)+.0023*Math.cos(a*31+j*.52);
  const [x,z]=R(w-(cornerChip+noisy)*Math.min(1,w*10),d-(cornerChip*.82-noisy)*Math.min(1,d*12),a,.58);
  const undulate=(.0016*Math.sin(a*13)+.0011*Math.cos(a*27))*Math.min(1,w*12);
  pos.push(x,y+undulate*1.25-cornerChip*.59+(j>=16?-.014*x:.006*x),z);
  if(j&&i){const k=j*(n+1)+i,a=k-n-2,b=a+1,c=k-1;
   indices.push([a,c,b,b,c,k]);}
 }
 const full=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(pos,3));full.setIndex(indices.flat());full.computeVertexNormals();
 for(const [lo,hi,mat] of [[0,12,palette.stone],[12,18,palette.bowl]]){
  const o=full.clone(), from=lo*n*6,to=hi*n*6;
  o.setIndex(indices.flat().slice(from,to));kit.add(o,mat);
 }
 kit.cylinder(drain[0],drain[1]+.026,drain[2],.071,.009,palette.drain);
 kit.hoop(drain[0],drain[1]+.031,drain[2],.067,.005,palette.bronze,'y');
 for(let i=-3;i<=3;i++){
  const len=Math.sqrt(.060**2-(i*.015)**2)*2*.90;
  const g=new T.BoxGeometry(.006,.003,len);kit.add(g.translate(drain[0]+i*.015,drain[1]+.033,drain[2]),palette.edge);
 }
}
const signMap=()=>{
 const c=document.createElement('canvas');c.width=768;c.height=348;
 const t=c.getContext('2d');const g=t.createLinearGradient(0,0,0,348);g.addColorStop(0,'#355d52');g.addColorStop(.57,'#183c35');g.addColorStop(1,'#2d4940');
 t.fillStyle=g;t.fillRect(0,0,768,348);
 const border=(w,pad,color)=>{t.strokeStyle=color;t.lineWidth=w;t.strokeRect(pad,pad,768-2*pad,348-2*pad);};
 border(7,13,'#c1a577');border(1.6,24,'#9f8b63');
 t.textAlign='center';t.fillStyle='#ede4ce';t.font='36px Georgia';t.fillText('R O O K   W A R D',384,106);
 t.font='700 100px Georgia';t.fillText('WASH',384,219);t.font='30px Georgia';t.fillText('WEST MAIN STREET  /  07',384,285);
 for(let u=0;u<8000;u++){
  t.fillStyle=u%3===0?'#172b26':'#caaf8a';
  t.globalAlpha=(u%5)*.027;t.fillRect(rnd(u)*768,rnd(u+100000)*348,.25+rnd(u+2)*4.2,.27+rnd(u+3)*2.2);
 }
 const m=new T.CanvasTexture(c);m.colorSpace=T.SRGBColorSpace;m.anisotropy=6;return m;
};
export function buildHero(){
 const k=new Kit(),H=palette.bronze,I=palette.iron,E=palette.edge;
 washBowl(k);
 leg(k,-.587,13);leg(k,.587,71);
 k.slab(0,.394,-.116,1.31,.13,.224,palette.foot,91);
 // Supply enters the wall at the back corner, rises in copper and makes a clear elbow to the mouth.
 const feed=[[.505,.282,-.503],[.505,.282,-.366],[.505,.334,-.317],[.505,.985,-.317],[.498,1.083,-.306],
 [.447,1.142,-.283],[.309,1.158,-.254],[.116,1.158,-.245],[.068,1.158,-.215],[.056,1.162,-.128],[.054,1.142,-.055],mouth];
 k.pipe(feed,.025,H,67,14);
 k.cylinder(.505,.282,-.484,.071,.028,I,30,'z');
 for(const y of [.41,.62,.926,1.027]){
  k.cylinder(.505,y,-.317,.039,.044,I,12);
  k.hoop(.505,y+.027,-.317,.033,.004,E,'y');
 }
 k.hoop(mouth[0],mouth[1]+.013,mouth[2],.025,.005,E,'y');
 k.cylinder(mouth[0],mouth[1]+.004,mouth[2],.021,.005,palette.drain,24);
 const wheel=V(.309,1.159,-.216);
 k.cylinder(wheel.x,wheel.y,wheel.z,.063,.036,H,18,'z');
 k.cylinder(wheel.x,wheel.y,wheel.z+.039,.029,.047,E,16,'z');
 k.hoop(wheel.x,wheel.y,wheel.z+.071,.095,.011,H);
 for(let i=0;i<6;i++){
  const a=i*Math.PI/3;
  k.pipe([[wheel.x+.019*Math.cos(a),wheel.y+.019*Math.sin(a),wheel.z+.071],
          [wheel.x+.046*Math.cos(a),wheel.y+.047*Math.sin(a),wheel.z+.080],
          [wheel.x+.087*Math.cos(a),wheel.y+.087*Math.sin(a),wheel.z+.071]],.008,i%2===0?E:H,10,8);
 }
 // Drain returns down a readable P-bend under the bowl; wall escutcheon hides entry.
 k.pipe([[.487,.557,.108],[.487,.434,.108],[.487,.248,.104],[.487,.185,.018],[.487,.185,-.056],[.487,.252,-.13],[.487,.273,-.251],[.487,.273,-.457]],.030,I,35,12);
 k.cylinder(.487,.273,-.439,.071,.038,H,24,'z');
 k.cylinder(.487,.408,.108,.040,.043,H,12);
 for(const x of [-.69,.69]){
  k.cylinder(x,.679,.341,.031,.025,I,12,'z');k.hoop(x,.651,.362,.037,.008,H);
 }
 // Back plate makes the public fitting look like one wall-mounted system.
 k.slab(-.126,1.043,-.460,.801,.636,.070,palette.foot,209);
 k.slab(-.126,1.393,-.437,.857,.051,.125,palette.stone,232);
 // Sandstone tails key under the archived sill. No fixtures move.
 for(const x of [-.393,.218]){
   k.slab(x,.810,-.542,.128,.155,.151,palette.foot,x<0?23:67);
   k.slab(x,.739,-.541,.092,.017,.155,I,x<0?47:72);
 }
 k.slab(-.126,.847,-.418,.721,.042,.046,H,34);
 for(const x of [-.464,.211])for(const y of [.834,1.386]){
  k.cylinder(x,y,-.414,.025,.020,I,8,'z');
  k.cylinder(x,y,-.400,.014,.012,H,10,'z');
 }
 for(const [x,y] of [[-.39,.727],[.39,.727]]){
  k.cylinder(x,y,.374,.0094,.01,H,12,'z');
 }
 // An old crack was pinned using forged butterfly staples sunk across the visible apron.
 for(const [x,y,z,a] of [[-.407,.723,.356,.27],[-.432,.692,.335,.40]]){
  const g=new T.BoxGeometry(.058,.009,.006).rotateZ(a).translate(x,y,z);
  k.add(g,I);
  for(const dx of [-.023,.023])k.cylinder(x+dx,y+a*dx,z+.003,.006,.004,H,8,'z');
 }
 const plaqueX=-.175;
 const rounded=new T.Shape().moveTo(-.325,-.109).lineTo(.325,-.109).quadraticCurveTo(.35,-.109,.35,-.08).lineTo(.35,.156)
    .quadraticCurveTo(.35,.18,.322,.18).lineTo(-.322,.18).quadraticCurveTo(-.35,.18,-.35,.147)
    .lineTo(-.35,-.078).quadraticCurveTo(-.35,-.109,-.325,-.109);
 k.add(new T.ExtrudeGeometry(rounded,{depth:.035,bevelEnabled:true,bevelSegments:3,bevelThickness:.007,bevelSize:.008,curveSegments:16}).translate(plaqueX,1.235,-.386),I);
 for(const x of [plaqueX-.322,plaqueX+.322])for(const y of [1.153,1.384]){
  k.cylinder(x,y,-.343,.014,.012,H,12,'z');
 }
 const o=k.done();
 const panel=new T.Mesh(new T.PlaneGeometry(.609,.254),new T.MeshStandardMaterial({color:0xf2f1dc,map:signMap(),roughness:.41,metalness:.13}));
 panel.position.set(plaqueX,1.270,-.3435);panel.name='Original enamel wash lettering';panel.receiveShadow=true;
 o.add(panel);o.name='Rook Washstand hero candidate';
 return o;
}
