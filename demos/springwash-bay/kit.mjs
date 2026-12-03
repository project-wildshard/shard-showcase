import * as T from 'three';
import {mergeGeometries,mergeVertices} from 'three/addons/utils/BufferGeometryUtils.js';
const V=(x,y,z)=>new T.Vector3(x,y,z);
export const rand=s=>()=>((s=Math.imul(1664525,s)+1013904223>>>0)/4294967296);
function build(seed){
 const matrices=new Map(),r=rand(seed);
 const materials=[
  new T.MeshStandardMaterial({vertexColors:true,roughness:.95}),
  new T.MeshStandardMaterial({vertexColors:true,roughness:.82}),
  new T.MeshStandardMaterial({vertexColors:true,roughness:.36,metalness:.60}),
  new T.MeshStandardMaterial({vertexColors:true,roughness:.28,metalness:.28}),
  new T.MeshStandardMaterial({vertexColors:true,roughness:.25,transparent:true,opacity:.58,depthWrite:false})
 ];
 function add(g,color,k,x=0,y=0,z=0,ry=0){
  if(g.index)g=g.toNonIndexed();
  g.rotateY(ry).translate(x,y,z);
  const p=g.attributes.position,c=new T.Color(color),cs=[],shift=r()*4,a=r();
  for(let i=0;i<p.count;i++){
   const X=p.getX(i),Y=p.getY(i),Z=p.getZ(i);
   const detail=k===1?Math.sin(Y*3+Z*62+X*34+3*Math.sin(X*2+Y*2))*0.07:Math.sin(X*19+Y*23+Z*11)*.055;
   const bright=.92+detail+.07*Math.sin(X*7+Z*9+Y*10+shift)+a*.10;
   cs.push(c.r*bright,c.g*bright,c.b*bright);
  }
  g.setAttribute('color',new T.Float32BufferAttribute(cs,3));g.deleteAttribute('uv');
  if(!matrices.has(k))matrices.set(k,[]);matrices.get(k).push(g);
 }
 function box(x,y,z,w,h,d,c,k,ry=0){add(new T.BoxGeometry(w,h,d,Math.ceil(w*3),Math.ceil(h*4),Math.ceil(d*5)),c,k,x,y,z,ry);}
 function beam(a,b,w,d,c,k=1){
  const p=V(...a),q=V(...b),v=q.clone().sub(p),m=p.clone().lerp(q,.5);
  const g=new T.BoxGeometry(w,v.length(),d,2,Math.ceil(v.length()*5),2);
  g.applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0,1,0),v.normalize()));add(g,c,k,...m.toArray());
 }
 function stone(x,y,z,w,h,d,c,ry=0,k=0){
  const s=new T.Shape(),corner=.11;
  [[-1+corner,-1],[1-corner,-1],[1,-1+corner],[1,1-corner],[1-corner,1],[-1+corner,1],[-1,1-corner],[-1,-1+corner]].forEach(([u,v],i)=>{
   const A=u*w*.5+(r()-.5)*.032,B=v*h*.5+(r()-.5)*.026;i?s.lineTo(A,B):s.moveTo(A,B);
  });s.closePath();
  const g=new T.ExtrudeGeometry(s,{depth:d-.044,bevelEnabled:true,bevelSize:.025,bevelThickness:.022,bevelSegments:2,steps:1});
  g.translate(0,0,-(d-.044)*.5);
  add(g,c,k,x,y,z,ry);
 }
 function pipe(point,radius,c,k=2,n=32){
  const curve=new T.CatmullRomCurve3(point.map(p=>V(...p)));
  add(new T.TubeGeometry(curve,n,radius,10,false),c,k);
 }
 function output(name){
  const g=new T.Group();g.name=name;
  for(const [k,v] of matrices){const m=new T.Mesh(mergeVertices(mergeGeometries(v)),materials[k]);m.castShadow=k!==3&&k!==4;m.receiveShadow=true;g.add(m);}
  return g;
 }
 return {add,box,beam,stone,pipe,output,r};
}
const limestone=[0x8f8671,0xada187,0x867e6d,0x9e9480,0x7d796b,0x9a8d75];
export function shelter(){
 const {add,box,beam,stone,output,r}=build(1468);
 const oak=0x604a35,old=0x6d5033,cut=0x836448,ridge=0x574536;
 // Shallow sectional base. Independent apron begins at the open front edge.
 for(let i=0;i<10;i++)for(let j=0;j<5;j++){
  const tone=limestone[(i*7+j*3)%6];
  stone(-3.15+i*.70,.035,-1.58+j*.72,.665,.145,.676,tone,(r()-.5)*.052);
 }
 for(const x of [-2.8,2.8])for(const z of [-1.40,1.37]){
  stone(x,.191,z,.49,.295,.48,limestone[3]);
  stone(x,.365,z,.404,.11,.402,limestone[0]);
  beam([x,.39,z],[x,2.66,z],.197,.225,old);
  beam([x,.45,z],[x,.72,z],.218,.246,0x4d493d);
  for(const side of [-1,1])add(new T.CylinderGeometry(.032,.033,.035,10).rotateX(Math.PI/2),0x695a45,2,x,.57,z+side*.127);
  beam([x,1.8,z],[x*.72,2.58,z],.115,.165,cut);
  if(z<0)beam([x,1.86,z],[x,2.55,z+.63],.125,.128,cut);
  else beam([x,1.86,z],[x,2.55,z-.63],.125,.128,cut);
 }
 for(const z of [-1.4,1.37])box(0,2.61,z,6.36,.242,.209,oak,1);
 for(const x of [-3.06,-2.42,-1.61,-.81,0,.81,1.61,2.42,3.06]){
  beam([x,2.438,-1.96],[x,3.315,0],.108,.153,cut);
  beam([x,3.315,0],[x,2.438,1.96],.108,.153,cut);
 }
 box(0,3.307,0,6.8,.166,.175,ridge,1);
 for(const z of [-1.99,1.99])box(0,2.505,z,6.83,.132,.112,oak,1);
 // Individually profiled slate slips. Lifted edges are modeled and shaded; not a flat roof texture.
 function slate(w,d,side,xi,zi,tone,lift){
  const p=[],n=[];
  for(const a of [0,1])for(const b of [0,1]){
   const zz=side*(zi+d*b),yy=3.435-Math.abs(zz)*.435+(1-b)*.019+a*.008+lift;
   p.push([xi-w*.5,yy,zz],[xi+w*.5-.016*b,yy-.012*b,zz]);
  }
  const f=side===1?[4,6,5,5,6,7,0,1,2,2,1,3,0,4,1,1,4,5,2,3,6,3,7,6,0,2,4,4,2,6,1,5,3,5,7,3]:
                   [4,5,6,5,7,6,0,2,1,2,3,1,0,1,4,1,5,4,2,6,3,3,6,7,0,4,2,4,6,2,1,3,5,5,3,7];
  for(const i of f)n.push(...p[i]);
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(n,3));g.computeVertexNormals();add(g,tone,0);
 }
 const shale=[0x4c5a50,0x52625c,0x5c6860,0x424f4e,0x647169,0x536358];
 for(const side of [-1,1])for(let j=0;j<9;j++)for(let i=0;i<26;i++){
  const x=-3.33+i*.257+(j%2)*.115;
  if(x>3.33)continue;
  slate(.255+r()*.01,.293,side,x,j*.229,shale[Math.floor(r()*6)],r()*.015);
 }
 for(let i=0;i<24;i++){
  const x=-3.38+(i+.5)*.283;
  const tile=new T.CylinderGeometry(.124,.128,.288,12,1,false,0,Math.PI).rotateZ(Math.PI/2).rotateX(Math.PI/2);
  add(tile,0x46534d,0,x,3.461,0);
 }
 for(let i=0;i<18;i++){
  const x=-2.83+(i+.5)*.315;
  stone(x,.73,1.35,.291,.68,.103,limestone[i%6]); // rear splashwall, open front
 }
 box(0,1.095,1.34,5.76,.122,.226,cut,1);
 return output('Springwash canopy · open front, slate slopes and low splashwall');
}
export function trough(){
 const {add,box,stone,pipe,output,r}=build(268);
 const L=3.73,D=1.18;
 stone(0,.11,0,L,.23,D,0x777264);
 for(const z of [-.46,.46])for(let i=0;i<8;i++){
  const x=-1.63+i*.464;
  stone(x,.339,z,.446,.234,.262,limestone[(i+8)%6]);
  stone(x+.023,.537,z,.433,.234,.290,limestone[(i*3+1+i%4)%6]);
 }
 for(const x of [-1.73,1.73])for(const [i,z] of [-.217,.217].entries()){
  stone(x,.358,z,.309,.29,.435,limestone[i+2]);stone(x,.56,z,.32,.228,.430,limestone[i+1]);
 }
 for(const z of [-.498,.498])for(let i=0;i<6;i++)stone(-1.54+i*.615,.678,z,.613,.135,.304,limestone[(i+3)%6]);
 for(const x of [-1.804,1.804])stone(x,.680,0,.266,.134,.744,limestone[2]);
 box(0,.430,0,3.285,.050,.707,0x435744,0);
 for(const z of [-.352,.352])for(let i=0;i<36;i++){
  const x=-1.599+i*.094,v=.017+r()*.032;
  add(new T.IcosahedronGeometry(v,0).scale(1.85,.28,.55),i%8?0x5a6046:0x767750,0,x,.564+r()*.018,z);
 }
 const w=new T.PlaneGeometry(3.373,.720,80,24);w.rotateX(-Math.PI/2);
 const pos=w.attributes.position;
 for(let j=0;j<pos.count;j++){
  const x=pos.getX(j),z=pos.getZ(j),d=Math.hypot((x+1.16)*.95,(z-.20)*1.3);
  pos.setY(j,.003*Math.cos(z*43+x*4)+.006*Math.cos(d*79)*Math.exp(-d*2.9));
 }
 w.computeVertexNormals();add(w,0x527566,3,0,.582,0);
 for(let i=0;i<7;i++){
  const g=new T.RingGeometry(.046+i*.042,.049+i*.043,36,1).rotateX(-Math.PI/2);
  add(g,i%2?0x718a6f:0x637e6b,3,-1.16,.594-.0004*i,.158);
 }
 const copper=0x6a7045;
 const pp=[[-1.22,.61,.584],[-1.22,.925,.584],[-1.21,1.08,.542],[-1.21,1.11,.436],[-1.21,1.07,.335],[-1.21,.99,.284]];
 pipe(pp,.042,copper,2);
 for(const y of [.716,.925])add(new T.CylinderGeometry(.061,.062,.043,18),0x746345,2,-1.22,y,.584);
 add(new T.TorusGeometry(.055,.012,9,24).rotateX(Math.PI/2),0xac8961,2,-1.21,.981,.284);
 pipe([[-1.21,.977,.283],[-1.205,.914,.258],[-1.203,.805,.230],[-1.196,.689,.194],[-1.192,.603,.158]],.012,0x78aa94,4,16);
 for(let i=0;i<12;i++){
  const gap=r()*.034,h=.015+r()*.055;
  add(new T.IcosahedronGeometry(gap,0),0x7ba28c,3,-1.19+(r()-.5)*.05,.60+h,.219+(r()-.5)*.065);
 }
 return output('Springwash trough · coursed stone, copper spout and shallow water');
}
export function washApron(){
 const {add,stone,box,output,r}=build(4912);
 for(let j=0;j<7;j++){
  for(let i=0;i<7;i++)stone((i-3)*.445+(j%2-.5)*.09,.013,(j-3)*.46,.429,.074,.439,limestone[(i*2+j)%6],(r()-.5)*.098);
 }
 for(const x of [-1.47,1.47])for(let j=0;j<7;j++)box(x,.055,(j-3)*.454,.113,.042,.425,0x616152,2);
 for(let j=0;j<15;j++)box(-1.34+j*.19,.056,-1.36,.093,.038,.15,0x565c4e,2);
 return output('Fitted review apron · pitched slabs and runoff edge');
}
