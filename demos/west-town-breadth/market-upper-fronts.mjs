import * as T from 'three';
import {drafter,prism,surf,tag} from './rebuilt-block.mjs';
import {cutRenderCorner} from './park-lane-massing.mjs';

const C=n=>new T.Color(n);
const noise=k=>{const q=Math.sin(k*31.729+.47)*34861.199;return q-Math.floor(q);};
const tint=(n,k,a=.21)=>C(n).multiplyScalar(1+(noise(k)-.5)*a);
const rect=(a,b,c,d)=>[[a,b],[c,b],[c,d],[a,d]];
const points=p=>p.map(v=>new T.Vector2(...v));
const ROOK_LEFT=-71.6,ROOK_RIGHT=-57.4,ROOK_FACE=-6.4,ROOK_FLOOR=5.755;

function galleryCut(x,b,w,h,shoulder=.32){
 return [[x-w/2,b],[x+w/2,b],[x+w/2,h-shoulder],[x+w*.37,h],[x-w*.37,h],[x-w/2,h-shoulder]];
}
function writer(d,t){
 const solid=(m,p,a,b,c)=>d.add(m,prism(p,a,b),c,t,.018);
 const box=(m,x,y,z,w,h,k,c)=>d.box(m,w,h,k,x,y,z,c,t);
 const beam=(m,a,b,w,k,c)=>d.bar(m,a,b,w,k,c,t);
 const sheet=(m,a,b,c,e,n)=>d.add(m,surf([...a,...b,...c,...e,...a,...b,...c,...e],[0,1,2,0,2,3,4,6,5,4,7,6]),n,t,.021);
 return {solid,box,beam,sheet};
}

// Keep the rest of the GLB mesh, and keep the old UV interpolation for
// the south wall below the cut. Only the upper street plane is rebuilt.
export function cutRookStreetWall(meshes,base){
 const found=meshes.filter(o=>o.isMesh&&tag(o,base)===1);
 const shell=found.find(o=>/^W0b lime\b/i.test(o.material?.name)&&o.geometry.attributes.position.count===24);
 if(!shell)throw Error('Tinker Rook street shell missing');
 const world=new T.Vector3(),edits=[],native=[];
 for(const o of found){
  if(o!==shell&&(!o.visible||!/^W0b (stone|trim|glass|wood)\b/i.test(o.material?.name)))continue;
  const g=o.geometry,pos=g.getAttribute('position'),i=g.index;
  const cut=[],keep=[];
  for(let j=0;j<(i?.count??pos.count);j+=3){
   const ix=[0,1,2].map(k=>i?i.getX(j+k):j+k);
   const v=ix.map(k=>new T.Vector3().fromBufferAttribute(pos,k).applyMatrix4(o.matrixWorld));
   const use=o===shell?v.every(p=>Math.abs(p.z-ROOK_FACE)<.008):
    v.every(p=>p.z>ROOK_FACE-.26&&p.y>ROOK_FLOOR-.035&&p.y<8.94&&p.x>ROOK_LEFT+.24&&p.x<ROOK_RIGHT-.24);
   (use?cut:keep).push(...ix);
  }
  if(!cut.length)continue;
  if(o===shell){
   if(cut.length!==6)throw Error('Tinker Rook street plane no longer two triangles');
   const piece=g.clone();
   piece.setIndex(cut);
   const lower=cutRenderCorner(piece,(x,y,z)=>ROOK_FLOOR-world.set(x,y,z).applyMatrix4(o.matrixWorld).y);
   if(!lower)throw Error('Tinker Rook retained lower wall absent');
   native.push(lower);
   const lowerMesh=new T.Mesh(lower,o.material);
   lowerMesh.name='Tinker Rook original lower street wall';
   lowerMesh.position.copy(o.position);lowerMesh.quaternion.copy(o.quaternion);lowerMesh.scale.copy(o.scale);
   lowerMesh.castShadow=o.castShadow;lowerMesh.receiveShadow=o.receiveShadow;
   o.parent.add(lowerMesh);
  }
  const keepGeo=g.clone();keepGeo.setIndex(keep);o.geometry=keepGeo;
  edits.push({mesh:o.name,cut:cut.length/3,retained:keep.length/3});
 }
 if(!edits.some(e=>e.mesh===shell.name)||edits.reduce((n,p)=>n+p.cut,0)<24)throw Error('Expected original Tinker Rook upper trim not located');
 return {edits,lowerCount:native[0].attributes.position.count/3};
}

const openings=[
 {x:-4.72,w:2.14,b:6.16,h:8.14},
 {x:-.44,w:4.78,b:6.09,h:8.66},
 {x:4.40,w:2.19,b:6.31,h:8.35},
];

export function buildRookUpperStreet({d,t,w}){
 const {solid,box,beam,sheet}=writer(d,t);
 const stone='#a09075', lime='#ad9779', oak='#574735', slat='#73614a', panel='#3d4037', shale='#6b6755';
 const shell=new T.Shape(points(rect(-w/2,ROOK_FLOOR,w/2,9)));
 const slots=openings.map(q=>galleryCut(q.x,q.b,q.w,q.h));
 for(const p of slots)shell.holes.push(new T.Path(points(p)));
 d.add('plaster',new T.ExtrudeGeometry(shell,{depth:.396,bevelEnabled:false}).translate(0,0,-.396),C(lime),t,.017);
 for(const [i,q] of openings.entries()){
  const {x,w,b,h}=q,p=slots[i],projection=i===1?.158:.048;
  solid('oak',p,-.406,-.357,tint(panel,i));
  for(let j=0;j<p.length;j++){
   const A=p[j],B=p[(j+1)%p.length];
   sheet('oak',[...A,.009],[...B,.009],[...B,-.356],[...A,-.356],tint(slat,i*91+j));
   beam('oak',[...A,projection],[...B,projection],i===1?.137:.11,.121,tint(oak,i*31+j));
  }
  const cols=i===1?5:3;
  for(let j=0;j<cols;j++){
   const x0=x+(j-cols/2)*w/cols+.085,x1=x+(j+1-cols/2)*w/cols-.065;
   for(const [n,y0,y1] of [[0,b+.17,b+.76],[1,b+.815,h-.365]]){
    const tone=tint(n?'#657171':'#59645a',j*82+i*31,.28);
    box('glass',(x0+x1)/2,(y0+y1)/2,-.306,x1-x0,y1-y0,.047,tone);
   }
   beam('oak',[x0-.014,b+.095,-.178],[x0-.014,h-.38,-.178],.076,.094,tint(oak,j+i));
  }
  beam('oak',[x-w*.48,b+.789,-.164],[x+w*.48,b+.789,-.164],.074,.11,tint(oak,i));
  solid('limestone',rect(x-w*.5-.15,b-.118,x+w*.5+.15,b+.032),-.147,.211,tint(stone,46+i));
 }
 for(const x of [-6.58,-3.04,2.27,5.86]){
  const s=x<0?1:-1;
  box('oak',x,7.361,.038,.173,3.214,.163,tint(oak,x*103));
  beam('oak',[x,5.904,.083],[x+s*.588,6.588,.083],.168,.14,tint(slat,x*3));
 }
 box('oak',0,5.834,.064,w+.004,.155,.245,C(oak));
 box('oak',0,8.936,.052,w+.004,.149,.215,C(oak));
 for(let j=0;j<22;j++){
  const a=-3.13+j*.244,b=a+.242;
  sheet('tile',[a,8.745,.245],[b,8.745,.245],[b,8.947,-.035],[a,8.947,-.035],tint(shale,j*19));
 }
 return {sweptWidth:w,upperCutHeight:ROOK_FLOOR,slots,standingJoins:4,deepestRecess:.357,roofUnchanged:true,lowerShopUnchanged:true};
}

export function renovateRookUpperStreet({scene,base,lots}){
 const lot=lots[0],w=lot.x1-lot.x0-.8;
 if(lot.kind!=='shop'||w!==14.2||lot.z1+.0!==-6)throw Error('Tinker Rook lot moved');
 const meshes=[];base.traverse(o=>{if(o.isMesh)meshes.push(o);});
 const native=cutRookStreetWall(meshes,base);
 const d=drafter(),g=new T.Group(),t=new T.Matrix4().makeTranslation((lot.x0+lot.x1)/2,0,lot.z1-.4);
 const wall=buildRookUpperStreet({d,t,w});
 g.name='Tinker Rook south re-authored long gallery';
 const triangles=d.attach(g);scene.add(g);
 return {lot:1,...wall,...native,triangles};
}

export const guildUpperCuts=[
 galleryCut(-3.78,4.31,2.07,5.98,.25), galleryCut(0,4.23,3.72,6.45,.28),galleryCut(3.78,4.31,2.07,5.98,.25)
];

export function fitGuildUpperHall({d,t,w}){
 const {solid,box,beam,sheet}=writer(d,t);
 const ash='#a7997d',oak='#625545',iron='#4f5147';
 for(const [i,p] of guildUpperCuts.entries()){
  const [l,b]=p[0],[r]=p[1], h=Math.max(...p.map(x=>x[1]));
  solid('oak',p,-.49,-.424,tint('#44433a',i));
  for(let j=1;j<p.length;j++){
   const a=p[j],b=p[(j+1)%p.length];
   sheet('limestone',[...a,.031],[...b,.031],[...b,-.412],[...a,-.412],tint(ash,i*27+j));
   beam('limestone',[...a,.061],[...b,.061],.129,.143,tint(ash,j*49+i));
  }
  const n=i===1?5:3;
  for(let j=0;j<n;j++){
   const a=l+(j+.04)*(r-l)/n,e=l+(j+.964)*(r-l)/n;
   const y=h-.331;
   box('glass',(a+e)/2,(b+.19+y)/2,-.338,e-a,y-b-.19,.069,tint('#6d7871',i*79+j,.28));
   beam('oak',[a,b+.081,-.219],[a,y,-.219],.082,.1,tint(oak,i+j));
  }
  beam('iron',[l+.058,b+.79,-.19],[r-.058,b+.79,-.19],.054,.066,tint(iron,i));
  solid('limestone',rect(l-.132,b-.157,r+.132,b+.005),-.193,.195,tint(ash,i));
 }
 // Bearing courses carry the upper openings along a single arcade rhythm.
 for(const y of [4.105,6.671])for(let i=0;i<17;i++){
  const a=-w/2+i*w/17,e=a+w/17-.010;
  solid('limestone',rect(a,y,e,y+.119),-.036,.102,tint(ash,i*49+y));
 }
 return {lot:3,cuts:guildUpperCuts,streetArchesRetained:true,roofUnchanged:true};
}
