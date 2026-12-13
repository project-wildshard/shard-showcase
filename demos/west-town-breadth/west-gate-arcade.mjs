import * as T from 'three';
import {drafter,prism,surf} from './rebuilt-block.mjs';

const C=x=>new T.Color(x), V=(u,y,v)=>new T.Vector3(u,y,v);
const M=new T.Matrix4().makeRotationY(Math.PI/2).setPosition(-128,0,0);
const W=(u,y,v)=>V(u,y,v).applyMatrix4(M);
const R=i=>{const a=Math.sin(i*74.519+6.33)*45129.871;return a-Math.floor(a);};
const mid=5.55, rise=2.05, span=6.04;
const point=(a,t=0)=>[(span+t)*Math.cos(a),mid+(rise+t)*Math.sin(a)];
const stone=C('#a09074'), shade=C('#6c6656'), flint=C('#888776'), slate=C('#434d50'), oak=C('#554835');

// Retain the original rectangular native passage. The rendered arch
// springs above it, and each tower bears on an original stone pier.
export function buildWestGateArcade({scene,base}){
 const solids=[];
 base.traverse(o=>{if(o.isMesh&&/^zip.*west_gate_(beam|cap|pier)/i.test(o.name))solids.push(o);});
 const beam=solids.find(o=>/beam$/i.test(o.name));
 if(!beam)throw Error('West Gate header missing');
 const ray=new T.Raycaster(),gates=[];
 const get=(u,y,v,dy,far,targets=solids)=>{
  ray.set(W(u,y,v),V(0,dy,0));ray.far=far;
  return ray.intersectObjects(targets,false)[0];
 };
 const oldClear=5.505,header=[];
 for(const u of [-5.98,-3.7,0,3.7,5.98])for(const v of [-.55,0,.55]){
  const h=get(u,4.8,v,1,1.83,[beam]);
  if(!h||Math.abs(h.point.y-oldClear)>.008)throw Error('Native West Gate passage changed');
  header.push([u,v,h.point.y]);
 }
 for(const side of [-1,1])for(const u of [6.30,6.80,7.37])for(const v of [-1,0,1]){
  const h=get(side*u,6.85,v,-1,1.2);
  if(!h||!/cap/i.test(h.object.name)||Math.abs(h.point.y-6.26)>.016)
   throw Error('West Gate stone bearing changed');
  gates.push([side*u,v,h.point.y]);
 }
 const d=drafter(),root=new T.Group();root.name='West Gate arc and slate watch turrets';
 let minClear=Infinity,blocks=0,tiles=0,vents=0;
 const add=(mode,g,color)=>{
  const p=g.getAttribute('position');
  for(let i=0;i<p.count;i++){
   const u=p.getX(i),y=p.getY(i);
   if(Math.abs(u)<=6.00001)minClear=Math.min(y,minClear);
  }
  d.add(mode,g,color,M,.042);
 };
 const cut=(path,lo,hi,color,mode='limestone')=>add(mode,prism(path,lo,hi),color);
 const box=(mode,u,y,v,a,b,c,col)=>add(mode,new T.BoxGeometry(a,b,c).translate(u,y,v),col);
 const grad=(i,a=.22)=>stone.clone().lerp(shade,a*R(i));
 // One curved load-bearing ring with visibly cut ashlar on either face.
 // A deep, closed intrados keeps the lintel weight legible from below.
 for(let i=0;i<27;i++){
  const a=i*Math.PI/27,b=(i+1)*Math.PI/27;
  const path=(A,B,T0,T1)=>[point(A,T0),point(A,T1),point(B,T1),point(B,T0)];
  cut(path(a,b,.016,.59),-1.185,1.185,shade.clone().lerp(stone,.43));
  for(const s of [-1,1]){
   const outer=i===13?.756:.665,inner=i===13?-.001:.011;
   cut(path(a+.003,b-.003,inner,outer),s>0?1.148:-1.39,s>0?1.39:-1.148,grad(i*131+s,.43));
   blocks++;
  }
 }
 const sillY=8.36;
 // A closed, dark timber roof deck under the external slates. A
 // player below the eaves sees the soffit, not a one-sided sky gap.
 const roofSection=[[-1.60,8.465],[-1.584,8.515],[-1.05,8.803],[-.53,9.159],[0,9.581],
                    [.53,9.159],[1.05,8.803],[1.584,8.515],[1.60,8.465]];
 add('oak',prism(roofSection.map(([v,y])=>[-v,y]),-6.405,6.405).rotateY(Math.PI/2),oak.clone().multiplyScalar(.82));
 // The masonry above the voussoirs closes the space to the roof,
 // rather than leaving a flat slab visible behind the curved opening.
 for(let i=0;i<27;i++){
  const a=i*Math.PI/27,b=(i+1)*Math.PI/27;
  const p=point(a,.565),q=point(b,.565);
  for(const s of [-1,1]){
   cut([q,p,[p[0],sillY],[q[0],sillY]],s>0?.92:-1.178,s>0?1.178:-.92,grad(17+i*3+s,.52));
  }
 }
 for(const s of [-1,1]){
  box('oak',0,sillY+.023,s*1.25,12.53,.16,.174,oak);
  // Continuous slate canopy, curved crossfall, individual stepped laps.
  for(let i=0;i<38;i++)for(let j=0;j<6;j++){
   const a=-6.42+i*12.84/38,b=a+12.84/38-.009,v=j*.264,w=(j+1)*.264;
   const y=t=>9.59-1.09*(t/1.584)**.84;
   const zz=k=>s*k;
   const top=[a,y(v)+.015,zz(v),b,y(v)+.014,zz(v),a,y(w)+.018,zz(w),b,y(w)+.016,zz(w)];
   const face=s>0?[0,2,1,1,2,3]:[0,1,2,1,3,2],tone=slate.clone().multiplyScalar(.76+.42*R(62*i+j*13+s));
   add('tile',surf(top,face),tone);
   add('oak',surf(top.map((m,n)=>n%3===1?m-.073:m),face.slice().reverse()),oak.clone().multiplyScalar(.71+.14*R(i*63+j)));
   tiles++;
  }
  const u=s*6.86;
  // Octagonal stone shafts change the silhouette on both ends. The
  // outboard footprint is on the source cap; no new volume at street level.
  const profile=[[-.81,-.64],[-.62,-.96],[.61,-.96],[.81,-.68],[.81,.67],[.61,.96],[-.59,.96],[-.81,.65]];
  const course=(y,h,k,scale=1)=>{
   const ring=profile.map(([x,z])=>[u+x*scale,-z*scale]);
   add('limestone',prism(ring,y,y+h).rotateX(-Math.PI/2),grad(k,.62));
  };
  course(6.248,.26,19,1.015);
  for(let j=0;j<6;j++)course(6.50+j*.38,.37,j*57+s,1-(j/5)*.052);
  course(8.76,.135,921,1.109);
  course(8.89,.27,292,1.042);
  for(const v of [-1,1]){
   // Shadowed timber vent frames mounted on projecting corner stones.
   const side=v*.972;
   cut([[u-.31,7.35],[u+.31,7.35],[u+.31,8.46],[u,8.64],[u-.31,8.46]],side-.067,side+.067,oak,'oak');
   for(let j=0;j<7;j++)box('oak',u,7.48+j*.139,side+v*.077,.49,.054,.073,oak.clone().lerp(flint,.29+R(j)*.15));
   box('limestone',u,7.3,side,.78,.12,.23,grad(s+195,.6));
   vents++;
  }
  // Visible lower eave return and solid roof liner; outer shingles
  // are still the weathering surface above this timber.
  add('oak',new T.CylinderGeometry(1.125,1.126,.106,32).scale(1,1,1.14).translate(u,9.09,0),oak.clone().multiplyScalar(.69));
  add('oak',new T.LatheGeometry(Array.from({length:9},(_,k)=>{
   const f=k/8;return new T.Vector2(.068+1.095*(1-f)**1.17,9.098+1.71*f);
  }),32).scale(1,1,1.14).translate(u,0,0),oak.clone().multiplyScalar(.77));
  const levels=7;
  for(let j=0;j<levels;j++){
   const rad=f=>.09+1.12*(1-f)**1.17,height=f=>9.10+1.73*f;
   const l=j/levels,h=(j+1)/levels;
   for(let k=0;k<32;k++){
    const a=2*Math.PI*k/32,b=2*Math.PI*(k+1)/32-.008;
    const p=(f,g)=>[u+rad(f)*Math.cos(g),height(f),rad(f)*Math.sin(g)*1.14];
    add('tile',surf([...p(l,a),...p(l,b),...p(h,a),...p(h,b)],[0,2,1,1,2,3]),slate.clone().multiplyScalar(.73+.46*R(k*419+j*51+s)));
    tiles++;
   }
  }
  add('iron',new T.CylinderGeometry(.032,.06,.28,7).translate(u,10.91,0),shade);
 }
 for(let i=0;i<39;i++){
  const unit=12.84/39;
  box('tile',-6.42+(i+.5)*unit,9.617,0,unit-.011,.119,.159,slate.clone().multiplyScalar(.85+.3*R(i*7)));
 }
 if(minClear<oldClear-.001)throw Error('West Gate decorative arch encroached on native headroom: '+minClear);
 const batches=d.attach(root);
 scene.add(root);beam.visible=false;
 return {sourceBeam:beam.name,header,towerBearings:gates,nativeHeadroom:oldClear,minimumSpanY:minClear,blocks,tiles,vents,batches,visualOnly:true,nativeCollisionChanged:false};
}
