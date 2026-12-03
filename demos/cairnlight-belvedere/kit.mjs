import * as T from 'three';
import {mergeGeometries,mergeVertices} from 'three/addons/utils/BufferGeometryUtils.js';
const V=(x,y,z)=>new T.Vector3(x,y,z),colors=[0x8e8578,0x938b73,0xaaa091,0x7c776a,0x9b8f7a,0x665f54];
const rng=s=>()=>((s=Math.imul(1664525,s)+1013904223>>>0)/4294967296);
function work(seed){
 const r=rng(seed),slots=[[],[],[],[]];
 function add(g,c,k=0,x=0,y=0,z=0,ry=0){
  if(g.index)g=g.toNonIndexed();g.rotateY(ry);g.translate(x,y,z);g.deleteAttribute('uv');
  const pos=g.attributes.position,base=new T.Color(c),col=[];const p=r()*6.28;
  for(let i=0;i<pos.count;i++){
   const a=pos.getX(i),b=pos.getY(i),d=pos.getZ(i);
   const q=.93+.084*Math.sin(a*14+d*13+b*18+p)+.044*Math.sin(d*41-a*39+b*9);
   col.push(base.r*q,base.g*q,base.b*q);
  }
  g.setAttribute('color',new T.Float32BufferAttribute(col,3));slots[k].push(g);
 }
 function cube(x,y,z,w,h,d,c,k=0,ry=0){
  add(new T.BoxGeometry(w,h,d,Math.max(1,Math.ceil(w*8)),Math.max(1,Math.ceil(h*8)),Math.max(1,Math.ceil(d*8))),c,k,x,y,z,ry);
 }
 function cut(coords,depth,bevel,c,k,x=0,y=0,z=0,ry=0){
  const s=new T.Shape();for(const [i,[a,b]] of coords.entries())i?s.lineTo(a,b):s.moveTo(a,b);
  s.closePath();
  const g=new T.ExtrudeGeometry(s,{depth,steps:2,bevelEnabled:true,bevelSize:bevel,bevelThickness:bevel,bevelSegments:2});
  g.translate(0,0,-depth/2);add(g,c,k,x,y,z,ry);
 }
 function block(x,y,z,w,h,d,c,k=0,ry=0){
  const s=[[-.43,-.5],[.39,-.5],[.5,-.30],[.5,.35],[.34,.5],[-.40,.5],[-.5,.32],[-.5,-.32]];
  cut(s.map(([a,b])=>[a*w+(r()-.5)*.025,b*h+(r()-.5)*.014]),d,.022,c,k,x,y,z,ry);
 }
 const tube=(p,th,c,k=2,n=40)=>{
  const cc=new T.CatmullRomCurve3(p.map(a=>V(...a)));add(new T.TubeGeometry(cc,n,th,6,false),c,k);
 };
 function done(name){
  const g=new T.Group();g.name=name;
  slots.forEach((items,i)=>{
   if(!items.length)return;
   const m=new T.Mesh(mergeVertices(mergeGeometries(items)),new T.MeshStandardMaterial({vertexColors:true,metalness:i===2?.48:.0,roughness:[.96,.82,.41,.98][i]}));
   m.castShadow=m.receiveShadow=true;g.add(m);
  });return g;
 }
 return {add,block,cube,cut,tube,done,r};
}
export const terrace=[-14.63,-4.22],stageWidth=4.77,stageDepth=2.22;
export function arcade(){
 const {add,block,cube,cut,done,r}=work(591);
 // Open survey deck with a deep dressed edge so it can be seated into uneven rock.
 for(let j=0;j<4;j++)for(let i=0;i<9;i++){
  const x=(i-4)*.51,z=(j-1.5)*.51;
  block(x,-.024,z,.498,.143,.486,colors[(i*7+j*5)%6],0,(r()-.5)*.045);
 }
 for(let i=0;i<12;i++){
  const x=(i-5.5)*.388;
  block(x,-.053,-1.034,.377,.173,.094,colors[(i+2)%5]);
 }
 for(const x of [-2.05,-.68,.68,2.05]){
  const end=Math.abs(x)>1,base=end?.43:.39;
  block(x,.105,-.836,base+.12,.203,.43,colors[0]);
  block(x,.258,-.836,base+.047,.105,.337,colors[5]);
  for(let i=0;i<6;i++){
   const y=.399+i*.224,w=base-i*.010;
   block(x+(r()-.5)*.019,y,-.842,w,.213,.304,colors[(i+(x>0?2:1))%5]);
   if(i<5&&r()>.44){
    const z=-.668+(r()-.5)*.014;
    add(new T.IcosahedronGeometry(.05,0).scale(.40,.7,.083),0x717459,3,x+w*(r()-.55)*.65,y+.04,z);
   }
  }
  block(x,1.673,-.842,base+.082,.130,.436,colors[3]);
  block(x,1.781,-.842,base+.035,.066,.357,colors[1]);
  if(end){
   block(x,.218,-.465,.29,.321,.235,colors[0]);
   block(x,.449,-.487,.235,.164,.215,colors[5]);
  }
 }
 // Radial cut blocks have open joints, subtle irregularity and a stepped central key.
 for(const x of [-1.365,0,1.365])for(let i=0;i<11;i++){
  const a=i*Math.PI/11+.017,b=(i+1)*Math.PI/11-.017,ring=[];
  const cx=(r()-.5)*.021;
  const ri=.488,ro=i===5?.842:.747;
  for(let j=0;j<=3;j++){
   const t=a+(b-a)*j/3;ring.push([ri*Math.cos(t),ri*Math.sin(t)*1.10]);
  }
  for(let j=3;j>=0;j--){
   const t=a+(b-a)*j/3;ring.push([ro*Math.cos(t),ro*Math.sin(t)*1.10]);
  }
  cut(ring,i===5?.368:.305,.011,colors[(i*5+(x===0?2:3))%6],0,x+cx,1.805,-.842);
 }
 for(const side of [-1,1]){
  for(let i=0;i<4;i++){
   const z=-.62+i*.356;
   block(side*2.14,.264,z,.193,.495,.332,colors[(i+4)%6]);
   block(side*2.14,.524,z,.266,.091,.342,colors[1]);
  }
 }
 // Patinated binding pins in the outer caps; no labels or gameplay fixtures.
 for(const x of [-2.14,2.14])for(const z of [-.44,.64]){
  add(new T.CylinderGeometry(.023,.027,.024,9),0x6c7765,2,x,.581,z);
 }
 return done('Cairnlight stone arcade · three worked arch bays, deck and cheek walls');
}
function elevation(x,z){
 const p=.37+.3*Math.sin(x*3.4+z*1.83)*Math.sin(z*4.8-1.18*x)+.21*Math.cos(z*9.6+x*7.1);
 return .055+.21*Math.max(.04,p)*Math.max(.14,1-(x*.82)**2-(z*.81)**2);
}
export function surveyTable(){
 const {add,block,done}=work(818);
 for(const x of [-.53,.53]){
  block(x,.111,0,.431,.198,.62,colors[4]);
  for(let j=0;j<3;j++){const y=.278+j*.162;block(x,y,0,.36-.02*j,.16,.50-.026*j,colors[(3+j)%6]);}
  block(x,.663,0,.45,.12,.56,colors[2]);
 }
 block(0,.742,0,1.67,.108,.97,0x586258,1);
 block(0,.816,0,1.61,.068,.912,0x424c49,1);
 const g=new T.PlaneGeometry(1.43,.746,100,58);g.rotateX(-Math.PI/2);
 const p=g.attributes.position,color=[];
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),z=p.getZ(i),h=elevation(x*1.19,z*1.98);
  p.setY(i,.84+h);
  const q=(.3+Math.sin(h*410))*.48;
  const a=new T.Color(0x386963).lerp(new T.Color(0x839174),Math.max(.02,Math.min(.96,(h-.06)*6.2))).multiplyScalar(.88+.12*q);
  color.push(a.r,a.g,a.b);
 }
 g.computeVertexNormals();g.setAttribute('color',new T.Float32BufferAttribute(color,3));g.deleteAttribute('uv');
 // Complete relief with an authored brass edge and four sunk pins.
 const pack=done('Terrain relief on dressed stone trestles');
 const n=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:.67,metalness:.10}));
 n.castShadow=n.receiveShadow=true;pack.add(n);
 const more=work(42);
 for(const x of [-.737,.737])more.cube(x,.883,0,.020,.048,.787,0xa69463,2);
 for(const z of [-.390,.390])more.cube(0,.883,z,1.478,.048,.020,0xa69463,2);
 for(const x of [-.737,.737])for(const z of [-.390,.390])
  more.add(new T.CylinderGeometry(.024,.025,.016,12),0xaa9a6f,2,x,.913,z);
 const route=(f,n=43)=>{
  const a=[];for(let i=0;i<=n;i++){const u=i/n,[x,z]=f(u);a.push([x,.851+elevation(x*1.19,z*1.98),z]);}return a;
 };
 more.tube(route(u=>[-.62+1.25*u,.145*Math.sin(u*5.14)-.054*Math.sin(u*11.9)]),.007,0xb49c6c,2,82);
 more.tube(route(u=>[-.44+u*.72,.27-u*.13+.044*Math.sin(u*5.1)]),.005,0x7e8162,2,58);
 for(const side of [-1,1]){
  const x=side*.37,z=side*.177;
  more.add(new T.ConeGeometry(.034,.066,7),0xc0a879,2,x,.869+elevation(x*1.19,z*1.98),z);
 }
 pack.add(more.done('Brass frame and peaks'));return pack;
}
export function tread(){
 const {block,done}=work(71);
 block(0,-.024,0,1.12,.155,.42,0x968673);return done('Fitted path flag');
}

export function footings(cells,y){
 const {block,done}=work(4705);
 for(const [i,c] of cells.entries()){
  const [x,g,z,w,d]=c, height=y-g+.15;
  if(height<=.05)continue;
  const layers=Math.ceil(height/.175),step=height/layers;
  for(let j=0;j<layers;j++){
   const slope=1+.075*(layers-j)/layers;
   block(x,g-.15+(j+.5)*step,z,w*slope,step*.95,d*slope,colors[(i*7+j*3+3)%6],0,(i%3-1)*.031);
  }
 }
 return done('Cut-and-fitted masonry footing');
}
