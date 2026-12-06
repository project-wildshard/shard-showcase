import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

// Weak blank elevations from the street audits. The bays are visibly
// closed; no new doorways, interactions or game collision are authored.
const bays=[
 [1,'east','oak',3.82,-.35],[4,'west','brick',4.22,0],[12,'east','lime',3.21,.08],
 [18,'east','oak',3.44,-.35],[23,'east','lime',4.11,.27],[24,'west','brick',3.72,-.14],
 [34,'east','brick',3.98,.12],[34,'west','oak',3.74,.20],[39,'west','lime',3.55,-.21]
];
const family={
 oak:['#82735b','#605140','#756047','#4c4e3f'],
 brick:['#9c7867','#6e5b52','#77685d','#535951'],
 lime:['#a19880','#656760','#596c63','#82765e']
};
function idOf(o,base){for(let x=o;x&&x!==base;x=x.parent){const m=x.name.match(/LOT[^0-9]*([0-9]+)/i);if(m)return Number(m[1]);}return null;}
const rgb=x=>new T.Color(x);
const random=k=>{const f=Math.sin(k*86.57+.743)*29258.7;return f-Math.floor(f);};
function mkFace(geo,object,l,s,cut){
 const ix=geo.index, a=geo.attributes;
 if(!ix||!a.position||!a.normal)throw Error('Missing authored body attributes');
 const inverse=object.matrixWorld.clone().invert(),p=new T.Vector3(),coords=new T.Vector3(),refNormal=new T.Vector3();
 const first=a.position.count;
 const attrNames=Object.keys(a);
 if(attrNames.some(k=>!['position','normal','uv'].includes(k)))throw Error('Unexpected body attribute outside known W0b donor');
 const pos=[...a.position.array], nor=[...a.normal.array], uv=a.uv?[...a.uv.array]:null, out=[];
 const plane=(s>0?l.x1-.4:l.x0+.4);
 const on=i=>Math.abs(p.fromBufferAttribute(a.position,i).applyMatrix4(object.matrixWorld).x-plane)<.00003;
 let count=0;
 for(let i=0;i<ix.count;i+=3){
  const A=ix.getX(i),B=ix.getX(i+1),C=ix.getX(i+2);
  if(on(A)&&on(B)&&on(C)){
   count++;refNormal.fromBufferAttribute(a.normal,A);continue;
  }
  out.push(A,B,C);
 }
 if(count!==2)throw Error('A bay must replace exactly one original side quad');
 const corners=[
  [l.z0+.4,l.z1-.4,cut.top,l.h],
  [l.z0+.4,l.z1-.4,0,cut.bottom],
  [l.z0+.4,cut.z0,cut.bottom,cut.top],
  [cut.z1,l.z1-.4,cut.bottom,cut.top]
 ];
 for(const [z0,z1,y0,y1] of corners){
  const k=pos.length/3;
  for(const [z,y] of [[z0,y0],[z0,y1],[z1,y1],[z1,y0]]){
   coords.set(plane,y,z).applyMatrix4(inverse);pos.push(...coords.toArray());nor.push(...refNormal.toArray());if(uv)uv.push((z-l.z0)/(l.z1-l.z0),y/l.h);
  }
  out.push(...(s>0?[k,k+1,k+2,k,k+2,k+3]:[k,k+2,k+1,k,k+3,k+2]));
 }
 const newG=new T.BufferGeometry();
 newG.setAttribute('position',new T.Float32BufferAttribute(pos,3));newG.setAttribute('normal',new T.Float32BufferAttribute(nor,3));if(uv)newG.setAttribute('uv',new T.Float32BufferAttribute(uv,2));newG.setIndex(out);newG.computeBoundingBox();newG.computeBoundingSphere();
 object.geometry=newG;
 return {removed:count,newFaceTriangles:8,sourceVertices:first};
}
export function buildRecessedBays({scene,base,lots,floorY}){
 const src=new Map();
 base.updateMatrixWorld(true);base.traverse(x=>{
  const id=idOf(x,base);
  if(x.isMesh&&id&&x.geometry.attributes.position.count===24&&(x.geometry.index?.count??0)===36&&/^W0b (lime|clay|sand|sage)/i.test(x.material?.name??'')&&!src.has(id)){
   src.set(id,x);
  }
 });
 const list={stone:[],timber:[],iron:[]},info=[];
 for(const [id,face,type,width,shift] of bays){
  const l=lots[id-1],mesh=src.get(id);
  if(!mesh)throw Error('No W0b body mesh for lot '+id);
  const s=face==='east'?1:-1,xc=s>0?l.x1-.4:l.x0+.4,zc=(l.z0+l.z1)*.5+shift;
  const bounds={z0:zc-width*.5,z1:zc+width*.5,bottom:.705,top:type==='oak'?2.94:2.775};
  if(bounds.z0<l.z0+1.4||bounds.z1>l.z1-1.4)throw Error('Bay crosses original side bounds');
  const newGeo=mkFace(mesh.geometry,mesh,l,s,bounds);
  const dim=bounds.top-bounds.bottom;
  const transform=new T.Matrix4().makeRotationY(s*Math.PI/2).setPosition(xc,0,zc);
  const [limestone,shadow,timber,metal]=family[type].map(rgb);
  let k=0;const open=width*.5, cy=(bounds.top+bounds.bottom)*.5;
  const add=(kind,geo,t,x,y,z)=>{
   geo.translate(x,y,z);geo.computeBoundingBox();const b=geo.boundingBox;
   if(b.max.z>.405)throw Error('Outer surround entered walkway '+id);
   geo.applyMatrix4(transform);
   const g=geo.index?geo.toNonIndexed():geo;
   if(g!==geo)geo.dispose();
   const vv=new Float32Array(g.attributes.position.count*3);
   for(let j=0;j<vv.length;j+=3){
    const mul=.89+.17*random(id*26+k+Math.floor(j/18)*.59);
    vv[j]=t.r*mul;vv[j+1]=t.g*mul;vv[j+2]=t.b*mul;
   }
   g.setAttribute('color',new T.BufferAttribute(vv,3));list[kind].push(g);k++;
  };
  const box=(kind,t,w,h,d,x,y,z)=>add(kind,new T.BoxGeometry(w,h,d),t,x,y,z);
  // Real return planes reach 37 centimetres back from the surface.
  for(const u of [-open+.045,open-.045])box('stone',shadow,.091,dim,.44,u,cy,-.202);
  box('stone',shadow,width,.076,.44,0,bounds.top-.037,-.202);
  box('stone',limestone,width+.22,.125,.51,0,bounds.bottom+.01,-.155);
  box('timber',shadow,width-.13,dim-.095,.095,0,cy,-.335);
  const li=type==='oak'?10:type==='brick'?12:14;
  for(let j=0;j<li;j++){
   const y=bounds.bottom+.145+(j+.5)*(dim-.31)/li;
   box('timber',timber.clone().lerp(shadow,.12*(j%3)),width-.42,(dim-.31)/li-.021,.072,0,y,-.263-.015*(j%2));
  }
  const div=type==='oak'?[-.33,.33]:type==='brick'?[-.43,.0,.43]:[-.46,.46];
  for(const u of div)box('timber',shadow,.086,dim-.15,.133,u*width,cy,-.193);
  const pillars=type==='brick'?8:type==='lime'?6:2;
  for(const side of [-1,1])for(let j=0;j<pillars;j++){
   const h=(dim+.13)/pillars;
   box(type==='oak'?'timber':'stone',limestone.clone().lerp(shadow,.09*(j%3)),.242+(j===0?.11:0),h-.015,.22,side*(open+.065),bounds.bottom-.08+h*(j+.5),.005);
  }
  box(type==='oak'?'timber':'stone',limestone,width+.45,.196,.31,0,bounds.top+.056,.026);
  box('stone',shadow,width+.27,.079,.32,0,bounds.top-.036,.011);
  const metalSign=type==='oak'?-.14:.14;
  box('iron',metal,.18,.235,.13,metalSign,cy,-.137);
  box('iron',timber,.12,.047,.035,metalSign,cy,-.056);
  const ground=floorY(xc+s*.65,zc);
  if(ground===null||ground<-.24||ground>.20)throw Error('No measured approach support at '+id);
  info.push({id,face,finish:type,insideDepth:.37,aperture:bounds,originalApproachY:ground,...newGeo});
 }
 const root=new T.Group();root.name='Recessed closed workshop and storage bays';
 for(const [kind,g] of Object.entries(list)){
  const geo=mergeGeometries(g);g.forEach(x=>x.dispose());
  const mesh=new T.Mesh(geo,new T.MeshStandardMaterial({vertexColors:true,roughness:.88,metalness:kind==='iron'?.13:0}));
  mesh.castShadow=true;mesh.receiveShadow=true;mesh.name=kind+' recesses';root.add(mesh);
 }
 scene.add(root);
 return {bays:info,neverOpen:true,collidersChanged:false,sourceFacesRebuilt:info.length,addedMeshes:root.children.length,addedTriangles:root.children.reduce((n,m)=>n+m.geometry.attributes.position.count/3,0)+info.length*6};
}
