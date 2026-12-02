import * as T from 'three';
import {mergeGeometries,mergeVertices} from 'three/addons/utils/BufferGeometryUtils.js';
export const DIM={center:[223,-234.45],hoist:[8.3,0,3.32]};
const clamp=T.MathUtils.clamp;
export function rng(seed){return()=>{seed=Math.imul(seed^seed>>>15,1|seed);seed^=seed+Math.imul(seed^seed>>>7,61|seed);return ((seed^seed>>>14)>>>0)/2**32}}
function stoneTexture(){
 const size=384, canvas=document.createElement('canvas');canvas.width=canvas.height=size;
 const normal=canvas.cloneNode(),c=canvas.getContext('2d'),nc=normal.getContext('2d');
 const im=c.createImageData(size,size),nm=nc.createImageData(size,size),rng0=rng(200);
 const scale=8;
 const cells=Array.from({length:scale*scale},rng0);
 function f(x,y){
  const a=x*scale/size,b=y*scale/size,i=Math.floor(a),j=Math.floor(b);
  const get=(i,j)=>cells[((j%scale+scale)%scale)*scale+(i%scale+scale)%scale];
  const w=a-i,v=b-j;
  const broad=T.MathUtils.lerp(T.MathUtils.lerp(get(i,j),get(i+1,j),w),T.MathUtils.lerp(get(i,j+1),get(i+1,j+1),w),v);
  return broad*.68+.045*Math.sin((y+3.5*Math.sin(x*Math.PI/64))*Math.PI/3)+.055*Math.sin((y+x*.55)*Math.PI/6)+.034*Math.cos((x-y*.34)*Math.PI/3);
 }
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){
  const idx=(y*size+x)*4, f0=f(x,y),v=clamp(Math.round(156+95*f0+45*rng0()),68,253);
  im.data.set([v,Math.round(v*.98),Math.round(v*.94),255],idx);
  const n=new T.Vector3((f0-f(x+1,y))*.27,(f0-f(x,y+1))*.34,1).normalize();
  nm.data.set([127+127*n.x,127+127*n.y,127+127*n.z,255],idx);
 }
 c.putImageData(im,0,0);nc.putImageData(nm,0,0);
 function asTex(source){const t=new T.CanvasTexture(source);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return t;}
 const map=asTex(canvas);map.colorSpace=T.SRGBColorSpace;
 return {map,normalMap:asTex(normal)};
}
const rock=new T.MeshStandardMaterial({vertexColors:true,roughness:.96,side:T.DoubleSide,...stoneTexture()});
const metals={steel:0x23494b,bolts:0x8f946e,shaft:0x222a2d,paint:0xa44c29,wire:0x555e5e,wood:0x654f3b,edge:0x41686b};
export function kit(){
 const shelf=new T.Group(),hoist=new T.Group(), r=rng(47691);
 shelf.name='Garnet Cut retaining shelf';hoist.name='Garnet Cut hand winch';
 const heights=[0,.27,.69,1.30,2.03,2.68,3.11,3.36];
 const depths=[2.30,2.23,1.60,.42,-.71,-1.48,-1.87,-2.30];
 const profiles=heights.map((h,j)=>Array.from({length:35},(_,i)=>{
   const span=(i-17)/17, taper=Math.pow(1-Math.pow(Math.abs(span),5),.6);
   const x=span*10.4, height=h*taper*(1+.075*Math.sin(i*.61)+.042*Math.sin(i*1.7))+((i===0||i===34)?0:(r()-.5)*.11)*(j>0);
   const z=depths[j]+(i===0||i===34?0:((r()-.5)*.32+.17*Math.sin(i*.91+j*.55)));
   return new T.Vector3(x,Math.max(0,height),Math.max(-2.48,z));
 }));
 const pos=[],col=[],uv=[];
 const palette=[0x6d5a47,0x8a725a,0x9c805f,0x57493e,0x946751,0x75624f,0x997855,0x625344];
 function face(a,b,c,hex,off=.18){
  const color=new T.Color(hex).multiplyScalar(1-off*.25+r()*off*.5);
  for(const v of [a,b,c]){pos.push(v.x,v.y,v.z);uv.push(v.x/2.5,(v.y*.88+v.z*.28)/1.74);const n=.95+.105*r();col.push(color.r*n,color.g*n,color.b*n)}
 }
 for(let j=0;j<profiles.length-1;j++)for(let i=0;i<34;i++){
   const a=profiles[j][i],b=profiles[j][i+1],c=profiles[j+1][i+1],d=profiles[j+1][i];
   const mid0=a.clone().lerp(d,.20),mid1=b.clone().lerp(c,.19);
   const tone=r()<.1?0x644f42:palette[j];
   face(a,b,mid1,palette[(j+7)%8],.24);face(a,mid1,mid0,0x725c47,.22);
   face(mid0,mid1,d,tone);face(mid1,c,d,tone);
 }
 const top=profiles.at(-1);
 for(let i=0;i<34;i++){
   const a=top[i],b=top[i+1],c=new T.Vector3(b.x,0,b.z),d=new T.Vector3(a.x,0,a.z);
   face(a,c,b,0x635746);face(a,d,c,0x635746);
   face(profiles[0][i],profiles[0][i+1],c,0x4b4237);face(profiles[0][i],c,d,0x4b4237);
 }
 for(let i=0;i<100;i++){
   const x=(r()-.5)*19.9,z=.31+r()*1.89;
   const profileX=clamp(Math.round((x/10.4)*17+17),0,34);
   const row=depths.findIndex(d=>d<z);
   if(row<1)continue;
   const p=profiles[row-1][profileX],q=profiles[row][profileX];
   const y=T.MathUtils.lerp(p.y,q.y,clamp((p.z-z)/(p.z-q.z),0,1));
   const angle=r()*6.28,span=.08+r()*.32;
   const a=new T.Vector3(x-span,y-.04,z-.12), b=new T.Vector3(x+span,y-.04,z-.08), c=new T.Vector3(x+.09,y-.025,z+.16),
    d=new T.Vector3(x+Math.cos(angle)*span*.45,y+.06+r()*.22,z+Math.sin(angle)*.15);
   const shade=r()<.28?0xa97459:0x8c745e;
   face(a,b,d,shade,.45);face(b,c,d,shade,.45);face(c,a,d,shade,.45);
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.computeVertexNormals();
 const ledge=new T.Mesh(g,rock);ledge.name='Layered ironstone';shelf.add(ledge);
 const batches=new Map();
 function add(geo,mat,x,y,z,rx=0,ry=0,rz=0){
  const o=new T.Object3D();o.position.set(x,y,z);o.rotation.set(rx,ry,rz);o.updateMatrix();
  const meshGeo=geo.index?geo.toNonIndexed():geo;meshGeo.applyMatrix4(o.matrix);
  if(!batches.has(mat))batches.set(mat,[]);batches.get(mat).push(meshGeo);
 }
 const box=(x,y,z,w,h,d,m,rz=0)=>add(new T.BoxGeometry(w,h,d),m,x,y,z,0,0,rz);
 const cyl=(x,y,z,r,h,m,a='y',n=14)=>add(new T.CylinderGeometry(r,r,h,n),m,x,y,z,a==='z'?Math.PI/2:0,0,a==='x'?Math.PI/2:0);
 const rod=(a,b,r,m)=>{a=new T.Vector3(...a);b=new T.Vector3(...b);const d=b.clone().sub(a),o=new T.Object3D();
  o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.clone().normalize());o.position.copy(a).lerp(b,.5);o.updateMatrix();
  const gg=new T.CylinderGeometry(r,r,d.length(),9).toNonIndexed();gg.applyMatrix4(o.matrix);
  if(!batches.has(m))batches.set(m,[]);batches.get(m).push(gg);
 };
 for(let i=0;i<10;i++)box(-1.08+i*.24,.090,0,.225,.18,.95,'wood');
 for(const x of [-.85,.85]){
   box(x,.24,0,.44,.14,1.14,'shaft');box(x,.66,0,.15,.83,.75,'steel');
   box(x,1.065,0,.30,.15,.81,'edge'); box(x,1.20,0,.23,.24,.53,'steel');
   for(const z of [-.35,.35]){
    cyl(x,.35,z,.06,.08,'bolts');rod([x,.31,z],[x-.20*Math.sign(x),.90,z*.75],.061,'edge');
   }
 }
 cyl(0,1.22,0,.30,1.75,'shaft','x',28);
 for(let i=-11;i<=11;i++){
   add(new T.TorusGeometry(.309,.018,6,24),'wire',i*.061,1.22,0,0,Math.PI/2);
 }
 for(const x of [-.64,.64]){
   cyl(x,1.22,0,.43,.065,'paint','x',32);
   add(new T.TorusGeometry(.402,.033,8,32),'edge',x,1.22,0,0,Math.PI/2);
   for(let j=0;j<10;j++){const a=j*.628;cyl(x*1.056,1.22+.369*Math.cos(a),.369*Math.sin(a),.023,.04,'bolts','x',6);}
 }
 cyl(1.03,1.22,0,.19,.12,'shaft','x');
 rod([1.1,1.22,0],[1.12,1.60,.19],.045,'paint');cyl(1.24,1.60,.19,.053,.24,'wood','x');
 box(-.02,.55,.45,.58,.27,.04,'shaft');box(-.02,.55,.477,.50,.19,.02,'edge');
 for(let i=0;i<5;i++)box(-.20+i*.092,.55,.49,.053,.116,.014,'bolts',-.38);
 for(const key of batches.keys()){
   const mesh=new T.Mesh(mergeVertices(mergeGeometries(batches.get(key))),new T.MeshStandardMaterial({
    color:metals[key],metalness:key==='wood'?.05:.59,roughness:key==='wood'?.91:.56
   }));mesh.name=key;mesh.castShadow=true;hoist.add(mesh);
 }
 return {shelf,hoist};
}
