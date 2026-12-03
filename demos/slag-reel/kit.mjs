import * as T from 'three';
import {mergeGeometries,mergeVertices} from 'three/addons/utils/BufferGeometryUtils.js';
const V=(x,y,z)=>new T.Vector3(x,y,z);
export const rand=s=>()=>((s=Math.imul(1664525,s)+1013904223>>>0)/4294967296);
function palette(){
 return [[.12,.66],[.01,.96],[.42,.5],[0,.87]].map(([metalness,roughness])=>new T.MeshStandardMaterial({vertexColors:true,metalness,roughness}));
}
const steel=0x35484a,rust=0x8e5333,cable=0x827762,edge=0xa6a088,oxide=0x6e684d;
function build(seed){
 const mats=palette(),groups=mats.map(()=>[]),r=rand(seed);
 const add=(g,c,slot,x=0,y=0,z=0,rx=0,ry=0,rz=0)=>{
  if(g.index)g=g.toNonIndexed();
  g.rotateX(rx).rotateY(ry).rotateZ(rz).translate(x,y,z);
  const a=g.attributes.position, colors=[], base=new T.Color(c);
  for(let i=0;i<a.count;i++){
   const grain=Math.sin(a.getX(i)*24+a.getY(i)*90+a.getZ(i)*14)*.025+Math.sin(a.getX(i)*5-a.getY(i)*46+a.getZ(i)*27)*.075;
   const hash=Math.sin(a.getX(i)*337.17+a.getY(i)*233.43+a.getZ(i)*549.71)*4235.139; 
   const k=.87+grain+(hash-Math.floor(hash))*.18;
   colors.push(base.r*k,base.g*k,base.b*k);
  }
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.deleteAttribute('uv');
  groups[slot].push(g);
 };
 const result=name=>{
  const g=new T.Group();g.name=name;
  groups.forEach((items,i)=>{if(!items.length)return;const m=new T.Mesh(mergeVertices(mergeGeometries(items)),mats[i]);m.castShadow=true;m.receiveShadow=true;g.add(m);});
  return g;
 };
 const box=(x,y,z,w,h,d,c,k,ry=0)=>add(new T.BoxGeometry(w,h,d),c,k,x,y,z,0,ry);
 const lathe=(profile,c,k,x,y,z)=>add(new T.LatheGeometry(profile.map(p=>new T.Vector2(...p)),48),c,k,x,y,z,0,0,Math.PI/2);
 const cyl=(a,b,h,c,k,x,y,z,n=24)=>add(new T.CylinderGeometry(a,b,h,n),c,k,x,y,z,0,0,Math.PI/2);
 const tube=(p,r,c,k)=>{
  const curve=new T.CatmullRomCurve3(p.map(x=>Array.isArray(x)?V(...x):x));
  add(new T.TubeGeometry(curve,Math.max(12,p.length*2),r,6,false),c,k);
 };
 return {add,box,lathe,cyl,tube,result,r};
}
export function reel(){
 const {add,box,lathe,cyl,tube,result}=build(143);
 const y=.91;
 cyl(.384,.384,1.84,steel,0,0,y,0,48);
 cyl(.114,.114,2.32,edge,2,0,y,0);
 for(const side of [-1,1]){
  const x=side*.93;
  cyl(.619,.619,.069,rust,0,x,y,0,48);
  lathe([[.565,-.054],[.582,-.085],[.625,-.081],[.65,-.035],[.65,.034],[.625,.08],[.581,.08],[.565,.051]],steel,0,x,y,0);
  cyl(.237,.237,.27,edge,0,side*1.05,y,0,36);
  cyl(.162,.167,.058,rust,2,side*1.205,y,0,24);
  for(let n=0;n<9;n++){
   const a=n*Math.PI*2/9;
   cyl(.022,.029,.035,edge,2,x+side*.055,y+.505*Math.cos(a),.505*Math.sin(a),6);
  }
  // Integral rounded bearing pedestals lean into the load, then widen into flanged feet.
  const x2=side*1.25;
  const s=new T.Shape();
  for(const [i,[z,h]] of [[-.42,.10],[-.26,.58],[-.16,.98],[-.10,1.102],[.10,1.102],[.16,.98],[.26,.58],[.42,.10]].entries())i?s.lineTo(z,h):s.moveTo(z,h);
  s.closePath();
  const body=new T.ExtrudeGeometry(s,{depth:.138,bevelEnabled:true,bevelSegments:3,bevelSize:.045,bevelThickness:.043,steps:1});
  add(body,steel,0,x2-.069,0,0,0,Math.PI/2);
  box(x2,.11,0,.48,.14,1.02,steel,0);
  for(const z of [-.39,.39])
   {
   add(new T.CylinderGeometry(.037,.037,.015,16),rust,0,x2,.188,z);
   add(new T.CylinderGeometry(.026,.031,.031,6),edge,2,x2,.210,z);
  }
 }
 for(const z of [-.38,.38])box(0,.055,z,2.99,.11,.115,oxide,0);
 // Oxidized, stranded hawser: proper helices, not stacked toruses.
 const lead=[];
 for(let j=0;j<350;j++){
  const u=j/349,a=Math.PI*2*u*21;
  lead.push(V(-.801+1.58*u,y+Math.sin(a)*.414,Math.cos(a)*.414));
 }
 tube(lead,.028,cable,3);
 // Dark crossover glimpses and two slipped cable turns on the outside wrap.
 for(const [start,end,ph] of [[.079,.317,.08],[.513,.782,-.12],[.815,.964,.11]]){
  const wire=[];
  for(let j=0;j<=75;j++){
   const u=start+(end-start)*j/75,a=Math.PI*2*u*21+ph;
   wire.push([- .801+1.58*u,y+Math.sin(a)*.439,Math.cos(a)*.439]);
  }
  tube(wire,.0058,0x4d4840,3);
 }
 const loose=[];
 for(let j=0;j<=21;j++){
  const u=j/21,a=u*4+.18;
  loose.push([.779+u*.28,y+Math.sin(a)*(.414+.21*u)-.46*u*u,Math.cos(a)*(.414+u*.28)]);
 }
 tube(loose,.025,0x7b6b5b,3);
 const ratchetX=-1.37; cyl(.214,.214,.082,rust,0,ratchetX,y,0);
 for(let i=0;i<14;i++){
  const t=i*Math.PI*2/14;
  const g=new T.BoxGeometry(.068,.055,.098).rotateX(t);
  add(g,steel,0,ratchetX,y+.213*Math.cos(t),.213*Math.sin(t));
 }
 return result('Cast salvage reel · steel hubs and wound hawser');
}
export function foundation(){
 const {add,box,result,r}=build(7749);
 // Contoured poured plinth with scarred formwork, cut-back corners and a recessed iron throat.
 function slab(x,z,w,d,h,col,phase){
  const path=new T.Shape(),points=[[-.42,-.5],[.39,-.5],[.5,-.34],[.5,.31],[.43,.50],[-.38,.50],[-.50,.37],[-.5,-.4]];
  points.forEach(([u,v],i)=>{const a=u*w+(r()-.5)*.075,b=v*d+(r()-.5)*.063;i?path.lineTo(a,b):path.moveTo(a,b);});path.closePath();
  const g=new T.ExtrudeGeometry(path,{depth:h,bevelEnabled:true,bevelSegments:2,bevelThickness:.03,bevelSize:.052,steps:2});
  add(g,col,1,x,phase,z,-Math.PI/2);
 }
 slab(0,0,3.76,1.95,.29,0x827869,.015);
 slab(0,.26,3.43,1.20,.11,0xaaa089,.295);
 for(const s of [-1,1]){
  slab(s*1.3,-.72,.61,.38,.41,0x827f71,0);
  for(let i=0;i<10;i++){
   const z=-.78+r()*.28,x=s*(.38+r()*1.28),v=.018+r()*.031;
   add(new T.IcosahedronGeometry(v,0),i%3?0x5b5147:0xaea286,1,x,.303,z,0,r()*5,0);
  }
 }
 box(0,.340,-.59,1.34,.035,.31,0x3d3730,0);
 for(const z of [-.745,-.43])box(0,.368,z,1.39,.048,.055,steel,0);
 for(let i=0;i<8;i++)box(-.57+i*.164,.373,-.59,.052,.050,.295,i%2?steel:rust,0,.16);
 for(let i=0;i<11;i++){
  const x=-1.6+i*.32;
  box(x,.22,-.974,.075,.016,.010,0x5a5044,1);
 }
 return result('Reel footing · chamfered concrete, guide grate and split mounts');
}
