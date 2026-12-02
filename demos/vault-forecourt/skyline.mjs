import * as T from 'three';
import {batch,box,mat,pipe,rod,seed} from './kit.mjs';

const bronze=mat('#9c5d33',.57,.67), iron=mat('#303f43',.65,.57),
  teal=mat('#36635d',.67,.48), brass=mat('#c1a565',.42,.68),
  clay=[mat('#a4583b'),mat('#91553e'),mat('#b37150')], stone=mat('#a08a6c');
const lens=(color,e)=>new T.MeshStandardMaterial({color,emissive:e,emissiveIntensity:1.45,metalness:.08,roughness:.25});
const amber=lens('#f2bb5d','#d47a22'), cyan=lens('#7defdc','#118f78');
export const mount=Object.freeze([3.98,4.60,-3.22]);
export const crowns=Object.freeze([[-.78,4.48,.283],[.78,4.48,.283]]);

export function signalMast(){
 const g=new T.Group();g.name='WSC-MODULE-090 · Vault roof signal mast';
 box(g,stone,0,.11,0,1.16,.22,1.02);
 box(g,iron,0,.24,0,1.04,.085,.92);
 // Offset terracotta courses narrow toward the ferrule. Fastened corners read separately from the finish.
 for(let i=0;i<9;i++){
  const w=.842-i*.054,y=.30+i*.199;
  box(g,clay[i%3],0,y+.094,0,w,.192,w*.90);
  for(const s of [-1,1]){
   box(g,clay[(i+1)%3],s*(w*.25),y+.096,w*.45,w*.489,.179,.014);
   for(let k=0;k<5;k++){
    const x=s*w*(.059+k*.086),h=.015+seed(k+71*i)*.018;
    box(g,clay[(i+2)%3],x,y+.045+seed(k+91*i)*.10,w*.456,.014,h,.010);
   }
  }
 }
 for(const [y,a,b] of [[.30,.47,.44],[1.12,.38,.37],[2.06,.26,.30],[2.18,.30,.22],[2.36,.22,.17],[3.81,.15,.18],[4.95,.16,.085],[5.18,.083,.012]]){
  rod(g,y===1.12||y===4.95?bronze:iron,[0,y,0],[0,y+.119,0],a,b,12);
 }
 rod(g,teal,[0,2.29,0],[0,5.02,0],.165,.100,12);
 for(const s of [-1,1]){
  pipe(g,bronze,[[s*.32,.23,.37],[s*.37,.57,.37],[s*.33,1.73,.24],[s*.19,2.18,.08],[s*.15,2.76,.035],[s*.13,3.82,0],[s*.44,4.72,0],[s*.78,4.93,0]],.027,33);
  pipe(g,iron,[[0,3.37,0],[s*.27,3.50,0],[s*.65,3.79,0],[s*.78,4.05,0]],.043,21);
  rod(g,brass,[s*.34,.28,.34],[s*.34,.309,.34],.034,.034,6);
  rod(g,iron,[s*.34,.28,-.34],[s*.34,.309,-.34],.034,.034,6);
 }
 return batch(g);
}
export function signalLamp(){
 const g=new T.Group();g.name='WSC-PROP-147 · Dual Vault signal heads';
 for(const [i,[x,y]] of crowns.entries()){
  rod(g,teal,[x,y-.42,0],[x,y-.30,0],.14,.33,8);
  rod(g,iron,[x,y-.30,0],[x,y+.23,0],.33,.34,8);
  rod(g,teal,[x,y+.23,0],[x,y+.40,0],.40,.22,8);
  rod(g,bronze,[x,y+.40,0],[x,y+.49,0],.20,.13,8);
  for(const s of [-1,1]){
   rod(g,bronze,[x,y,s*.248],[x,y,s*.283],.232,.225,16);
   rod(g,i===0?amber:cyan,[x,y,s*.286],[x,y,s*.304],.188,.174,20);
   for(let j=-3;j<=3;j++)box(g,brass,x+j*.043,y,s*(.309+(.004*(3-Math.abs(j)))),.009,.323-Math.abs(j)*.036,.014);
   for(const d of [-1,1])rod(g,iron,[x+d*.264,y+.143,s*.165],[x+d*.224,y+.183,s*.354],.023,.021,7);
  }
 }
 return batch(g);
}
