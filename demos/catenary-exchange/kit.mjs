import * as T from 'three';
import {batch,box,mat,mesh,rod,extrude} from '../bracken-deck/kit.mjs';
const steel=mat('#485b5b',.62,.62),bracket=mat('#a4774b',.57,.65),dark=mat('#2a3236',.84,.35);
const pin=mat('#a5b1a6',.52,.68),paint=mat('#c58a46',.69,.35),wood=mat('#7d624d',.92,.10);
const copper=mat('#a77a52',.55,.68), glaze=mat('#6a786e',.37,.30);
const V=(...a)=>new T.Vector3(...a);
function tube(g,m,points,r,seg=20){
 const c=new T.CatmullRomCurve3(points.map(p=>V(...p)));
 return mesh(g,new T.TubeGeometry(c,seg,r,9),m);
}
export function crossarm(){
 const g=new T.Group();g.name='WSC-MODULE-059 Catenary cable bridge';
 for(const x of [-3.48,3.48]){
  box(g,dark,x,.083,0,1.01,.166,1.08);
  box(g,steel,x,2.08,0,.26,4.01,.282);
  for(const z of [-.148,.148])box(g,steel,x,2.08,z,.42,4.02,.070);
  for(const sx of [-1,1])for(const z of [-.36,.36])
   rod(g,pin,[x+sx*.30,.165,z],[x+sx*.30,.207,z],.036,.035,6);
  for(const z of [-.23,.23]){
   const a=extrude(g,bracket,[[x-.20,3.41],[x+.20,3.41],[x+.52,4.07],[x-.52,4.07]],.060,.014);
   a.position.z=z;
  }
  for(const z of [-.202,.202])for(const y of [.37,.53,.69])box(g,paint,x,y,z,.44,.059,.013);
  box(g,dark,x,2.29,.238,.30,.39,.14);box(g,bracket,x,2.29,.315,.23,.30,.022);
 }
 for(const z of [-.25,.25]){
  box(g,steel,0,4.12,z,7.38,.135,.104);
  box(g,steel,0,4.75,z,7.38,.136,.104);
  for(let i=0;i<12;i++){
   const a=-3.51+i*.585,b=a+.585;
   const u=i%2?4.17:4.70,v=i%2?4.70:4.17;
   rod(g,steel,[a,u,z],[b,v,z],.041,.041,6);
  }
 }
 for(let i=-4;i<=4;i++)box(g,steel,i*.82,4.74,0,.083,.082,.64);
 for(const x of [-2.64,0,2.64])for(const z of [-.36,.36]){
  rod(g,bracket,[x,4.18,z],[x,3.76,z],.039,.039,8);
  const p=[[0,0],[.07,0],[.071,.036],[.12,.048],[.116,.072],[.068,.095],[.069,.123],[.096,.134],[.09,.151],[.051,.169],[0,.171]];
  mesh(g,new T.LatheGeometry(p.map(p=>new T.Vector2(...p)),16),glaze,x,3.87,z);
 }
 for(const z of [-.36,.36]){
  tube(g,copper,[[-3.48,4.0,z],[-2.64,3.83,z],[-1.28,3.69,z],[0,3.83,z],[1.28,3.69,z],[2.64,3.83,z],[3.48,4.0,z]],.042,32);
 }
 return batch(g);
}
export function reel(){
 const g=new T.Group();g.name='WSC-PROP-108 Insulated cable reel on skid';
 for(const x of [-.55,.55]){
  box(g,wood,x,.074,0,.23,.148,1.35);
  for(const z of [-.41,.41])box(g,bracket,x,.16,z,.26,.051,.23);
 }
 const y=.925;
 rod(g,steel,[-.69,y,0],[.69,y,0],.083,.083,16);
 rod(g,wood,[-.48,y,0],[.48,y,0],.343,.343,32);
 for(const x of [-.48,.48]){
  rod(g,steel,[x-.048,y,0],[x+.048,y,0],.664,.664,48);
  const ring=mesh(g,new T.TorusGeometry(.623,.025,10,48),bracket,x+Math.sign(x)*.052,y,0);ring.rotation.y=Math.PI/2;
  const face=x+Math.sign(x)*.052;
  rod(g,wood,[face,y,0],[face+Math.sign(x)*.014,y,0],.565,.565,48);
  rod(g,bracket,[x-.068,y,0],[x+.068,y,0],.186,.186,16);
  for(let i=0;i<8;i++){
   const a=i*Math.PI/4,dy=Math.sin(a),dz=Math.cos(a);
   rod(g,steel,[face,y+dy*.18,dz*.18],[face,y+dy*.53,dz*.53],.027,.021,6);
   rod(g,pin,[face,y+dy*.516,dz*.516],[face+Math.sign(x)*.036,y+dy*.516,dz*.516],.024,.022,6);
  }
 }
 for(let i=0;i<11;i++){
  const o=mesh(g,new T.TorusGeometry(.376+(i%3)*.006,.037,8,42),i%4===0?copper:dark,(i-5)*.081,y,0);
  o.rotation.y=Math.PI/2;
 }
 tube(g,dark,[[.29,y+.37,0],[.47,y+.34,.37],[.575,.91,.58],[.60,.48,.65],[.60,.28,.77],[.31,.22,.82]],.037,29);
 rod(g,glaze,[.32,.22,.82],[.18,.22,.81],.059,.063,12);
 rod(g,bracket,[.18,.22,.81],[.137,.22,.801],.051,.047,12);
 return batch(g);
}
