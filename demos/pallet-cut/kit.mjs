import * as T from 'three';
import {batch,box,extrude,mat,mesh,rod} from '../bracken-deck/kit.mjs';
const basalt=mat('#555854',.94), steel=mat('#3e4b49',.64,.53), edge=mat('#69756b',.57,.53);
const rust=mat('#a46942',.8,.29), copper=mat('#987556',.6,.51), oak=mat('#71513d',.93);
const paint=mat('#b7a166',.79,.23), pin=mat('#969988',.49,.66), dark=mat('#2c3331',.88,.28);
const roofMat=['#4a5c55','#516761','#5e7063','#464f48','#6d7163'].map(c=>mat(c,.78,.35));
for(const m of roofMat)m.side=T.DoubleSide;
function curved(g,m,x0,x1,z0,z1,height,nx=24,nz=4){
 const verts=[],index=[];
 for(let iz=0;iz<=nz;iz++)for(let ix=0;ix<=nx;ix++){
  const x=T.MathUtils.lerp(x0,x1,ix/nx),z=T.MathUtils.lerp(z0,z1,iz/nz);
  verts.push(x,height(x,z),z);
  if(iz<nz&&ix<nx){const i=iz*(nx+1)+ix,j=i+nx+1;index.push(i,j,i+1,i+1,j,j+1)}
 }
 const geo=new T.BufferGeometry();
 geo.setAttribute('position',new T.Float32BufferAttribute(verts,3));geo.setIndex(index);geo.computeVertexNormals();
 geo.setAttribute('uv',new T.Float32BufferAttribute(verts.flatMap((p,i)=>i%3===0?[p,verts[i+2]]:[]),2));
 const o=mesh(g,geo,m);return o;
}
export function hoist(){
 const g=new T.Group();g.name='WSC-MODULE-061 Pallet Cut freight hood';
 const roof=(x,z)=>4.13-.123*x*x+.039*Math.cos(z*45)+.009*Math.sin(z*106);
 for(const x of [-2.17,2.17])for(const z of [-1.77,1.77]){
  box(g,basalt,x,.142,z,.67,.284,.70);
  box(g,steel,x,1.87,z,.19,3.30,.21);
  for(const dz of [-.116,.116])box(g,edge,x,1.87,z,.33,3.30,.049);
  for(const dx of [-.22,.22])for(const dz of [-.24,.24])rod(g,pin,[x+dx,.28,z+dz],[x+dx,.336,z+dz],.034,.03,6);
  const sx=Math.sign(x),sz=Math.sign(z);
  rod(g,steel,[x,2.57,z],[x-sx*.87,3.59,z],.058,.059,8);
  rod(g,edge,[x,2.67,z],[x,3.65,z-sz*.84],.048,.049,8);
 }
 for(const x of [-2.18,2.18]){
  box(g,steel,x,3.47,0,.19,.16,4.53);
  box(g,copper,x,3.57,0,.36,.052,4.67);
 }
 for(const z of [-2.34,-1.75,0,1.75,2.34]){
  for(let i=0;i<24;i++){
   const x=-2.62+i*(5.24/24),b=x+5.24/24;
   rod(g,z*z>4?copper:steel,[x,4.055-.123*x*x,z],[b,4.055-.123*b*b,z],.038,.038,8);
  }
 }
 for(let i=0;i<17;i++){
  const a=-2.41+i*.284;
  curved(g,roofMat[i%5],-2.66,2.66,a,a+.282,roof,12,13);
 }
 for(const z of [-1.77,1.77]){
  box(g,rust,0,3.61,z,4.55,.133,.11);
  for(let i=0;i<6;i++){
   const a=-2.02+i*.674,b=a+.674;
   rod(g,dark,[a,i%2?3.64:3.94,z],[b,i%2?3.94:3.64,z],.033,.032,7);
  }
 }
 // A stationary hoist truck rides a beam under the crown. Its short loop
 // parks above head height; no controller or collision proxy is exported.
 box(g,steel,0,3.53,0,.17,.19,4.50);
 box(g,edge,0,3.41,0,.38,.067,4.52);
 for(const x of [-.21,.21]){box(g,rust,x,3.28,.39,.12,.29,.49);
 for(const z of [.24,.56])rod(g,pin,[x-.074,3.35,z],[x+.073,3.35,z],.069,.067,12);}
 for(let i=0;i<7;i++){
  const o=mesh(g,new T.TorusGeometry(.049,.010,7,16),dark,.06,3.16-i*.066,.39);
  o.rotation.y=i%2?Math.PI*.5:0;
 }
 const hk=mesh(g,new T.TorusGeometry(.088,.024,8,24,Math.PI*1.52),rust,.065,2.63,.39);hk.rotation.z=1.7;
 box(g,oak,0,3.2,2.15,.83,.28,.09);
 box(g,paint,0,3.2,2.205,.71,.209,.027);
 for(let i=0;i<3;i++)box(g,steel,(i-1)*.174,3.2,2.224,.073,.141,.008);
 return batch(g);
}
export function guide(){
 const g=new T.Group();g.name='WSC-PROP-110 Pallet Cut twin chain guide';
 const body=[[-.53,.07],[.53,.07],[.42,.31],[.31,.37],[.29,.71],[.19,.87],[-.22,.87],[-.32,.71],[-.36,.38],[-.47,.29]];
 box(g,basalt,0,.065,0,1.26,.13,.83);
 for(const z of [-.27,.18]){
  const a=extrude(g,steel,body,.09,.037);a.position.z=z;
  const b=extrude(g,rust,[[-.36,.205],[.38,.205],[.29,.28],[-.27,.30]],.092,.015);b.position.z=z;
 }
 for(const x of [-.19,.19]){
  rod(g,pin,[x,.59,-.35],[x,.59,.36],.073,.073,16);
  rod(g,dark,[x,.59,-.18],[x,.59,.17],.183,.183,32);
  for(const z of [-.18,.145])rod(g,copper,[x,.59,z],[x,.59,z+.045],.208,.208,32);
  for(const z of [-.341,.304])rod(g,rust,[x,.59,z],[x,.59,z+.045],.113,.113,20);
 }
 for(const x of [-.50,.50])for(const z of [-.27,.27])
  rod(g,pin,[x,.121,z],[x,.178,z],.045,.041,6);
 for(const s of [-1,1]){
  const x=s*.477;rod(g,steel,[x,.21,-.264],[x*.69,.54,-.264],.044,.052,8);
  rod(g,steel,[x,.21,.266],[x*.69,.54,.267],.044,.052,8);
 }
 return batch(g);
}
