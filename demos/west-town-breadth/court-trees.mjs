import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {sculptCourtCrown} from './court-crown-forms.mjs';
const Y=new T.Vector3(0,1,0);
const placings=[
 {id:'north lime tree',x:-75.57,z:-27.02,rx:.99,rz:1.11,h:4.22,crown:1.49,az:.85,leaf:.127,density:61,kind:'lime'},
 {id:'south rowan',x:-74.24,z:27.67,rx:1.18,rz:1.11,h:3.63,crown:1.37,az:.92,leaf:.102,density:54,kind:'rowan'},
 {id:'stable service pear',x:-24.49,z:-32.06,rx:1.08,rz:.74,h:3.54,crown:1.04,az:.64,leaf:.099,density:49,kind:'pear'}
];
const tones={
 lime:['#4a6751','#667c55','#7e8957','#3f553f'],
 rowan:['#746d4a','#8a7e4c','#a18a53','#576148'],
 pear:['#526d4d','#728358','#8a8a4f','#586047']
};
const r=k=>{const v=Math.sin(k*87.941+2.21)*30294.317;return v-Math.floor(v);};
const C=x=>new T.Color(x);
export function seedCourtTrees({scene,lots,floorY,includePockets=null,advancedCrowns=false}){
 const batches={masonry:[],wood:[],foliage:[]},proof=[];
 function collect(type,geo,col,n){
  const g=geo.index?geo.toNonIndexed():geo;if(g!==geo)geo.dispose();
  const p=g.attributes.position,buf=new Float32Array(p.count*3);
  if(!g.attributes.uv)g.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(p.count*2),2));
  for(let k=0;k<p.count;k++){
   const q=.90+.16*r(n+Math.floor(k/12)*1.31);
   buf[k*3]=col.r*q;buf[k*3+1]=col.g*q;buf[k*3+2]=col.b*q;
  }
  g.setAttribute('color',new T.BufferAttribute(buf,3));batches[type].push(g);
 }
 const loose=[],rgb=[];
 for(const [i,k] of placings.entries()){
  if(includePockets!==null&&!includePockets.has(k.id))continue;
  const n=i*1337+123;
  const ground=floorY(k.x,k.z);
  if(ground===null||ground<-.03||ground>.11)throw Error('Tree bed has no original court floor');
  const stone=C('#817b68'),damp=C('#686650'),wood=C('#64513d');const green=tones[k.kind].map(C);
  const stretch=[k.rx,k.rz];
  const crosses=(x,z)=>lots.some(l=>x>l.x0+.10&&x<l.x1-.10&&z>l.z0+.10&&z<l.z1-.10);
  const inLane=(x,z)=>i===0?Math.abs(x+72.12)<1.36&&z> -32.2&&z< -21.7:i===1?Math.abs(x+71.10)<1.38&&z>22.8&&z<31.9:Math.abs(z+34.39)<1.38;
  const samples=[];
  for(let j=0;j<32;j++){
   const a=j*Math.PI/16,s=.94+.055*r(n+j*8),x=k.x+k.rx*s*Math.cos(a),z=k.z+k.rz*s*Math.sin(a),y=floorY(x,z);
   if(crosses(x,z)||inLane(x,z)||y===null||Math.abs(ground-y)>.075)throw Error('Tree bed could obstruct existing court or lane '+k.id);
   const rock=new T.IcosahedronGeometry(1,0).scale(.157+.082*r(n+j*37),.139+.049*r(n+j*73),.139+.084*r(n+j*16)).rotateY(-a).translate(x,y+.075,z);
   collect('masonry',rock,stone.clone().lerp(damp,r(n+j*515)*.45),n+j);
   samples.push([x,y,z]);
  }
  const soil=new T.CircleGeometry(1,28).rotateX(-Math.PI/2).scale(k.rx*.96,1,k.rz*.96).translate(k.x,ground+.023,k.z);
  collect('masonry',soil,C('#5e5847'),n+341);
  const seg=(p,q,w0,w1,seed)=>{
   const dir=q.clone().sub(p),matrix=new T.Quaternion().setFromUnitVectors(Y,dir.clone().normalize()),mid=p.clone().lerp(q,.5);
   const g=new T.CylinderGeometry(w1,w0,dir.length()+.015,7,1).applyQuaternion(matrix).translate(...mid.toArray());
   collect('wood',g,wood.clone().multiplyScalar(.78+.31*r(seed)),seed);
  };
  const createLeaf=(pos,az,size,t,col)=>{
   const u=new T.Vector3(Math.cos(az)*size,.22*size*Math.sin(t),Math.sin(az)*size),v=new T.Vector3(-Math.sin(az)*size*.49,-.22*size,Math.cos(az)*size*.49);
   const A=pos.clone().sub(u),B=pos.clone().add(v),C0=pos.clone().add(u),D=pos.clone().sub(v),H=pos.clone().add(new T.Vector3(0,.033,0));
   for(const [j,list] of [[0,[A,B,H,B,C0,H]],[1,[C0,D,H,D,A,H]]])for(const q of list){
    loose.push(...q.toArray());const f=(j?.92:1.02)*(.88+.14*r(t));rgb.push(col.r*f,col.g*f,col.b*f);
   }
  };
  const a=new T.Vector3(k.x,ground,k.z);
  let revised;
  if(advancedCrowns&&['lime','pear'].includes(k.kind)){
   revised=sculptCourtCrown({spec:k,base:a,seed:n,segment:seg,emit:(vs,tone)=>{
    for(const p of vs){loose.push(...p.toArray());rgb.push(tone.r,tone.g,tone.b);}
   }});
   if(revised.maximumCrownRadius>2.05||revised.crownBase<2.37||revised.aboveBedBranchHeight<1.82)
    throw Error('Replacement crown exceeds planned court clearance '+JSON.stringify(revised));
  }else{
  const b=a.clone().add(new T.Vector3(i===0?.15:i===1?-.19:.08, k.h*.40,i===0?-.12:.045)),c=a.clone().add(new T.Vector3(i===0?.09:i===1?-.3:.18,k.h*.76,i===0?.14:-.059));
  seg(a,b,.097,.073,n);seg(b,c,.074,.048,n+3);
  for(let j=0;j<16;j++){
   const theta=j*2.39996+r(n+j*31)*.3,rad=k.crown*(.45+.37*r(n+j*55));
   const P=a.clone().add(new T.Vector3(Math.cos(theta)*rad, k.h*(.64+.31*r(n+j*9)), Math.sin(theta)*rad*k.az));
   const A=b.clone().lerp(c,.34+.55*r(n+j));
   seg(A,P,.041-.021*r(n+j*37),.009,n+j*79);
   for(let q=0;q<k.density;q++){
    const j0=n+j*37+q*107,aa=q*2.39996,rho=k.crown*.33*Math.sqrt(r(j0));
    createLeaf(P.clone().add(new T.Vector3(rho*Math.cos(aa),(r(j0+4)-.48)*(i===1?.73:.63),rho*Math.sin(aa)*k.az)),r(j0+1)*6.283,k.leaf*(.63+.71*r(j0+7)),j0,green[Math.floor(4*r(j0+9))]);
   }
  }
  }
  proof.push({id:k.id,...(revised?{revised}:{}),pocketXZ:[k.x,k.z],bedExtents:stretch,agedStructuralHeight:k.h,sourceGroundSamples:samples.length+1,rootY:ground,protectedGroundBands:true});
 }
 const leafG=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(loose,3));
 leafG.setAttribute('color',new T.Float32BufferAttribute(rgb,3));leafG.computeVertexNormals();
 const root=new T.Group();root.name='Planted interior court pockets';
 for(const type of ['masonry','wood','foliage']){
  const geo=type==='foliage'?leafG:mergeGeometries(batches[type]);
  if(type!=='foliage')batches[type].forEach(g=>g.dispose());
  const mesh=new T.Mesh(geo,new T.MeshStandardMaterial({vertexColors:true,roughness:.94,side:type==='foliage'?T.DoubleSide:T.FrontSide}));
  mesh.receiveShadow=true;mesh.castShadow=true;mesh.name='Court trees '+type;
  root.add(mesh);
 }
 scene.add(root);
 return {pockets:proof,addedMeshes:root.children.length,triangles:root.children.reduce((n,o)=>n+o.geometry.attributes.position.count/3,0),collidersChanged:false};
}
