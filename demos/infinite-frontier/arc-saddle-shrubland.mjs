import * as T from 'three';
import {glassCoilLocal,glassCoilSeat,GLASSCOIL} from './glasscoil-caldera.mjs';
import {groundAtWalk,hash} from './world.mjs';
const origin=glassCoilSeat(19912,5791),seed=926227;
const leaf=['#626235','#79814d','#57613f','#8d8a58','#9d8854'].map(x=>new T.Color(x));
const bark=new T.Color('#554332');
const M=Math.PI*2;
export function makeSaddlePlants(){
 const out=[];
 for(let x=-54;x<=55;x++)for(let z=-34;z<=34;z++){
  const u=x*7.4+(hash(x,z,seed)-.5)*5.5,v=z*8+(hash(z,x,seed+1)-.5)*6.1;
  if(Math.abs(v)<11||Math.abs(u)<104&&Math.abs(v)<28)continue;
  const patch=.50+.22*Math.sin(u*.059+v*.022)*Math.sin(v*.037-u*.023);
  const order=hash(x,z,seed+2);
  if(order>patch*.63)continue;
  const p=glassCoilSeat(19912+u,5791+v),y=groundAtWalk(p.x,p.z),
   slope=Math.hypot(groundAtWalk(p.x+2,p.z)-y,groundAtWalk(p.x,p.z+2)-y)/2;
  if(slope>.67||y<286||y>463)continue;
  out.push({u,v,y,order,scale:.48+1.23*hash(x,z,seed+11),turn:hash(x,z,seed+12)*M});
 }
 return out;
}
export function saddlePlantsVisible(x,z){return Math.hypot(x-origin.x,z-origin.z)<930;}
export function buildSaddlePlants(){
 const root=new T.Group(),rows=makeSaddlePlants();
 root.position.set(origin.x,0,origin.z);root.rotation.y=GLASSCOIL.yaw;
 root.name='Eastern Arc · wind-pressed heather, bunchgrass and yellow broom';
 const bins=new Map();let P,C,I;
 function band(a,b,d,e,t){
  const n=P.length/3;
  for(const p of [a,b,d,e]){P.push(...p);C.push(...t.toArray());}
  I.push(n,n+1,n+2,n,n+2,n+3);
 }
 const A=(x,y,z)=>[x,y,z];
 for(const [id,a] of rows.entries()){
  const gU=Math.floor(a.u/104),gV=Math.floor(a.v/104),tag=gU+':'+gV;
  if(!bins.has(tag))bins.set(tag,{u:gU*104+52,v:gV*104+52,P:[],C:[],I:[]});
  ({P,C,I}=bins.get(tag));
  const n=5+Math.floor(7*a.order),x=a.u,z=a.v,y=a.y;
  for(let k=0;k<n;k++){
   const az=a.turn+k*2.399,ca=Math.cos(az),sa=Math.sin(az),S=a.scale*(.44+.76*hash(id,k,seed+14));
   const base=0.10*hash(id,k,seed+18),skew=.18*S;
   const pos=(r,h,w=0)=>A(x+ca*r-sa*w+skew*h,y+h,z+sa*r+ca*w);
   band(pos(base,-.04,-.021),pos(base,-.04,.021),pos(S*.73,S*.53,.015),pos(S*.73,S*.53,-.015),bark);
   for(let l=0;l<3;l++){
    const r=S*(.22+.16*l),h=S*(.19+.10*l),w=S*(.145-.027*l);
    const c=leaf[(id+k+l)%leaf.length].clone().multiplyScalar(.86+.22*hash(id+k,l,seed+32));
    band(pos(r,h,-w*.68),pos(r,h,w*.68),pos(r+.25*S,h+.119*S,w*.89),pos(r+.32*S,h+.156*S,-w*.77),c);
    band(pos(r+.25*S,h+.119*S,w*.89),pos(r+.32*S,h+.156*S,-w*.77),pos(r+.49*S,h+.17*S,-w*.10),pos(r+.49*S,h+.17*S,w*.10),c);
   }
  }
 }
 const mat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.92});
 const patches=[...bins.values()].map(({u,v,P,C,I})=>{
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3))
    .setAttribute('color',new T.Float32BufferAttribute(C,3)).setIndex(I);
  g.computeVertexNormals();g.computeBoundingSphere();
  const m=new T.Mesh(g,mat);m.receiveShadow=true;root.add(m);return {u,v,m};
 });
 let showing=0;
 return {root,receipt:{plants:rows.length,groups:patches.length},
  get showing(){return showing;},
  update(x,z){const p=glassCoilLocal(x,z);showing=0;for(const r of patches){
   const m=r.m;m.visible=Math.hypot(r.u-(p.u-19912),r.v-(p.v-5791))<251;showing+=m.visible?1:0;
  }},
  dispose(){for(const {m} of patches)m.geometry.dispose();mat.dispose();}};
}
