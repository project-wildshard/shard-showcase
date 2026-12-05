import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

// The whole-town survey identified these weak turns. The compass pair
// specifies both existing wall faces around that corner.
const addresses=[
 [18,'SE','north-oak'],[22,'NE','north-oak'],[26,'NW','stable-stone'],
 [28,'NE','park-muted'],[30,'NE','park-muted'],[33,'NW','park-muted'],
 [39,'NW','range-timber'],[42,'NW','range-timber'],
];
const colors={
 'north-oak':['#67513f','#947253','#756756','#887850'],
 'stable-stone':['#877a64','#aa9b82','#756b5d','#695140'],
 'park-muted':['#536a61','#789183','#756d59','#6d6851'],
 'range-timber':['#746549','#9b845a','#7f7661','#5d5744'],
};
function assign(g,base,k){
 const p=g.index?g.toNonIndexed():g;if(p!==g)g.dispose();
 const attr=p.attributes.position,a=new Float32Array(attr.count*3);
 for(let q=0;q<a.length;q+=3){
  const n=.92+.074*Math.sin(k*7.36+q*.618);
  a[q]=base.r*n;a[q+1]=base.g*n;a[q+2]=base.b*n;
 }
 p.setAttribute('color',new T.BufferAttribute(a,3));return p;
}
function bevelFace(w,h,r){
 const a=w/2,b=h/2,p=new T.Shape();
 [[-a+r,-b],[a-r,-b],[a,-b+r],[a,b-r],[a-r,b],[-a+r,b],[-a,b-r],[-a,-b+r]].forEach(([x,y],i)=>i?p.lineTo(x,y):p.moveTo(x,y));
 p.closePath();return p;
}
export function refitHousingCorners({scene,base,lots}){
 const placed=[],products={frame:[],stone:[],cap:[]},authored=new Set();
 base.traverse(o=>{const r=o.name.match(/LOT[^0-9]*([0-9]+)/i);if(r)authored.add(Number(r[1]));});
 for(const [id,spec,style] of addresses){
  const l=lots[id-1];if(!l||l.kind!=='house'||!authored.has(id))throw Error('Wrong residence lot '+id);
  const [main,accent,masonry,metal]=colors[style].map(s=>new T.Color(s));
  const sx=spec[1]==='W'?-1:1,sz=spec[0]==='N'?-1:1;
  const ix=sx<0?l.x0+.40:l.x1-.40,iz=sz<0?l.z0+.40:l.z1-.40;
  const corner=new T.Box3();let ps=0;
  const place=(kind,g,m,col,k)=>{
   g.applyMatrix4(m);g.computeBoundingBox();corner.union(g.boundingBox);products[kind].push(assign(g,col,k+id));ps++;
  };
  const plank=(kind,w,h,d,x,y,z,col,angle=0,rad=.02)=>{
   const g=new T.ExtrudeGeometry(bevelFace(w,h,rad),{bevelEnabled:false,depth:d,steps:1}).translate(0,0,-d/2);
   const m=new T.Matrix4().makeRotationY(angle).setPosition(x,y,z);place(kind,g,m,col,ps);
  };
  const toe=Math.min(5.11,l.h-.49);
  if(style==='stable-stone'){
   for(let j=0;j<8;j++){
    plank('stone',j%2?.51:.38,.37,.15,ix+sx*.05,1.02+.40*j,iz-sz*.12,masonry.clone().lerp(accent,(j%3)*.14),Math.PI/2);
    plank('stone',j%2?.38:.51,.37,.15,ix-sx*.12,1.02+.40*j,iz+sz*.06,masonry.clone().lerp(accent,(j%3)*.14));
   }
  }else{
    // The tall wraps stop shy of the projected corner. They read
    // as structural corner posts without obscuring the old windows.
   plank('frame',.315,toe-.59,.315,ix+sx*.045,(toe+.59)/2,iz+sz*.045,main,0,.031);
   for(const y of [.91,toe-.08]){
    plank('cap',.347,.14,.347,ix+sx*.045,y,iz+sz*.045,accent,0,.026);
   }
  }
  // Leave lower apertures and original width intact. These bound
  // the upper edge of the lower facade and turn the visible corner.
  for(const axis of ['z','x']){
   const lit=axis==='x';
   const rot=lit?Math.atan2(sx,0):Math.atan2(0,sz);
   const half=lit?(l.z1-l.z0)/2:(l.x1-l.x0)/2;
   const u=lit?-sx*sz:sx*sz;
   const tx=lit?ix:(l.x1+l.x0)/2;
   const tz=lit?(l.z1+l.z0)/2:iz;
   const lng=Math.min(half-.54,3.7);
   const deckY=style==='stable-stone'?3.19:2.96;
   const offset=(half-.59-lng/2)*u;
   const m=new T.Matrix4().makeRotationY(rot).setPosition(tx,0,tz);
   const beam=(kind,w,h,d,x,y,z,c,roll=0)=>{
    const q=new T.ExtrudeGeometry(bevelFace(w,h,.024),{depth:d,bevelEnabled:false,steps:1}).translate(0,0,-d/2)
      .rotateZ(roll).translate(x,y,z);
    place(kind,q,m,c,ps);
   };
   beam('cap',lng,.15,.21,offset,deckY,.091,metal);
   beam('frame',lng-.038,.107,.23,offset,deckY-.136,.085,main);
   for(let j=0;j<3;j++){
    const x=offset+(j-1)*lng*.29;
    beam('frame',.115,.573,.150,x,deckY-.364,.055,accent,j%2?.23:-.19);
   }
  }
  if(corner.min.x<l.x0-1e-5||corner.min.z<l.z0-1e-5||corner.max.x>l.x1+1e-5||corner.max.z>l.z1+1e-5)throw Error('Residential casing exceeds original lot '+id);
  placed.push({id,corner:spec,style,pieces:ps,bounds:[corner.min.toArray(),corner.max.toArray()]});
 }
 const g=new T.Group();g.name='Eight residential wall corner frames';
 let tris=0;
 for(const [role,z] of Object.entries(products)){
  const mesh=mergeGeometries(z);z.forEach(v=>v.dispose());if(!mesh)throw Error('Cannot batch '+role);
  tris+=mesh.attributes.position.count/3;
  const m=new T.Mesh(mesh,new T.MeshStandardMaterial({vertexColors:true,roughness:.86}));m.castShadow=true;m.receiveShadow=true;m.name='Residential corner '+role;g.add(m);
 }
 scene.add(g);
 return {placements:placed,newMeshes:3,triangles:tris,visualOnly:true};
}
