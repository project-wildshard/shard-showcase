import * as T from 'three';
import {batch,box,extrude,mat,rod,seed} from '../bracken-deck/kit.mjs';
const m=(n,c,r=.8,z=0)=>Object.assign(mat(c,r,z),{name:n});
const wood=['#947455','#987759','#947355','#a7835e','#856549','#b18c66','#84644a'].map((c,i)=>m('Cedar '+i,c,.88));
const end=m('Weathered end grain','#685546',.92),metal=m('Blackened shoe iron','#3c4844',.74,.47),green=m('Distressed green enamel','#3f5852',.71,.27),brass=m('Patinated brass','#ab905d',.64,.60);
const stone=m('Hewn limestone','#8f8671',.94),frame=m('Reclaimed dark oak','#655143',.92);
const V=(...v)=>new T.Vector3(...v);
export const rampLength=5.28, width=2.78, rise=.43;
const startPlatform=.53;
export const deckHeight=x=>rise*(1-T.MathUtils.clamp((x-startPlatform)/(rampLength-startPlatform-.48),0,1));
const bolt=(g,x,y,z,r=.018)=>rod(g,brass,[x,y,z],[x,y+.012,z],r,r*.96,8);
function beam(g,material,a,b,w,h){
 const A=V(...a),B=V(...b);
 const d=B.clone().sub(A),o=box(g,material,...A.clone().lerp(B,.5),w,h,d.length());
 o.quaternion.setFromUnitVectors(V(0,0,1),d.normalize());return o;
}
export function ramp(){
 const g=new T.Group();g.name='WSC-MODULE-084 | Cedar landing ramp';
 for(const z of [-1.18,0,1.18]){
  for(const [a,b] of [[0,startPlatform],[startPlatform,rampLength-.48],[rampLength-.48,rampLength]]){
   const h=x=>deckHeight(x)-.131; beam(g,end,[a,h(a),z],[b,h(b),z],.139,.188);
  }
 }
 for(let i=0;i<32;i++){
  const x=(i+.5)*rampLength/32,y=deckHeight(x);
  const a=box(g,wood[Math.floor(seed(i*93+1)*wood.length)],x,y-.045,0,rampLength/32-.0065,.09,width);
  a.rotation.z=Math.atan2(deckHeight(x+.035)-deckHeight(x-.035),.07);
  for(const z of [-1.29,1.29])bolt(g,x,y+.001,z,.013);
 }
 for(const x of [.67,2.67,4.56])for(const z of [-1.45,1.45]){
  const base=deckHeight(x)-.014;
  box(g,metal,x,base-.043,z,.246,.086,.237);
  box(g,wood[4],x,base+.496,z,.124,1.021,.136);
  box(g,metal,x,base+.105,z,.148,.131,.155);
  for(const a of [-.078,.078])bolt(g,x+a,base+.016,z,.016);
 }
 for(const z of [-1.45,1.45])for(const [a,b] of [[.52,2.67],[2.67,4.70]]){
  beam(g,frame,[a,deckHeight(a)+1.01,z],[b,deckHeight(b)+1.07,z],.112,.096);
  for(let j=0;j<2;j++){
   const h=.29+j*.372;beam(g,metal,[a,deckHeight(a)+h,z-.0086],[b,deckHeight(b)+h,z-.0086],.037,.040);
  }
 }
 for(const x of [.372,4.91]){
  const yy=deckHeight(x);
  box(g,green,x,yy+.002,0,.12,.008,2.60);
  for(let j=0;j<17;j++)bolt(g,x,yy+.007,-1.1+j*.137,.009);
 }
 return batch(g);
}
const amber=new T.MeshStandardMaterial({name:'Etched honey glass',color:'#ecb65b',emissive:'#ff9f30',emissiveIntensity:1.55,roughness:.37});
export function screen(){
 const g=new T.Group();g.name='WSC-PROP-139 | Amber cedar windscreen';
 for(const x of [-1.29,1.29]){
  box(g,stone,x,.102,0,.40,.205,.49);
  box(g,frame,x,1.12,0,.164,2.06,.19);
  for(const y of [.29,1.96])box(g,metal,x,y,0,.192,.114,.204);
 }
 for(const y of [.36,1.99]){
  box(g,frame,0,y,0,2.69,.135,.148);
  for(const x of [-.81,-.26,.26,.81])rod(g,metal,[x,y,.075],[x,y,.105],.031,.027,10);
 }
 for(let i=0;i<17;i++){
  const x=-1.123+i*.1376, h=1.61;
  box(g,wood[Math.floor(seed(i*11+19)*wood.length)],x,1.16,0,.084,h,.15).rotation.y=.48;
  box(g,end,x,1.959,0,.082,.012,.138).rotation.y=.48;
 }
 const lip=extrude(g,green,[[-1.392,0],[1.392,0],[1.33,.069],[-1.33,.069]],.25,.016);
 lip.position.set(0,2.056,-.125);
 for(const x of [-.81,.81]){
  box(g,metal,x,1.93,.115,.247,.115,.071);
  const h=extrude(g,amber,[[-.083,0],[.083,0],[.059,.082],[-.059,.082]],.034,.008);h.position.set(x,1.899,.15);
  box(g,metal,x,1.982,.166,.216,.033,.076);
 }
 return batch(g);
}
