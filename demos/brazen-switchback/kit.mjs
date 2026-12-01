import * as T from 'three';
import {batch,box,extrude,mat,mesh,rod,seed} from '../bracken-deck/kit.mjs';
export {batch,box,extrude,mat,mesh,rod,seed};
const slate=['#555956','#626661','#4f5756','#6b6e62','#5a6564'].map(c=>mat(c,.86));
const mortar=mat('#454946',.94),edge=mat('#8d8574',.86), ochre=mat('#b89959',.61,.25);
const iron=mat('#303935',.56,.63), bronze=mat('#917046',.56,.59),rubber=mat('#272d29',.87);
const oak=['#79553b','#8f6545','#886043'].map(c=>mat(c,.88));
export function apron(){
 const g=new T.Group();g.name='WSC-MODULE-064 Switchback queuing apron';
 box(g,mortar,0,.041,0,5.80,.082,2.58);
 for(let iz=0;iz<5;iz++)for(let ix=0;ix<10;ix++){
  const x=-2.46+ix*.547,z=-1.04+iz*.52;
  const o=extrude(g,slate[(iz*3+ix*2)%5],[[-.25,-.22],[.22,-.23],[.25,-.19],[.25,.23],[-.21,.23],[-.25,.18]],.045,.007);
  o.rotation.x=-Math.PI/2;o.position.set(x,.089,z);o.rotation.z=(seed(iz*30+ix)-.5)*.031;
 }
 for(const s of [-1,1])for(let ix=0;ix<10;ix++)
  box(g,edge,-2.55+ix*.566,.093,s*1.306,.55,.185,.155);
 for(const side of [-1,1])for(let step=0;step<3;step++){
  const o=box(g,ochre,side*(2.36-step*.37),.145,1.07,.18,.014,.055);
  o.rotation.y=-.46*side;
 }
 return batch(g);
}
export function rack(){
 const g=new T.Group();g.name='WSC-PROP-113 Switchback hoverboard rack';
 for(const s of [-1,1]){
  box(g,iron,s*1.24,.045,0,.31,.09,.69);
  rod(g,iron,[s*1.24,.086,.18],[s*1.18,1.01,-.175],.059,.077,10);
  rod(g,iron,[s*1.24,.087,-.245],[s*1.18,.62,-.034],.03,.042,9);
  for(const z of [-.25,.24])rod(g,bronze,[s*1.24,.09,z],[s*1.24,.116,z],.034,.034,7);
 }
 for(let i=0;i<4;i++){
  const o=extrude(g,oak[i%3],[[-1.32,-.046],[1.32,-.046],[1.36,.009],[1.29,.046],[-1.29,.046],[-1.36,.009]],.066,.016);
  o.position.set(0,.63+i*.105,-.065-i*.033);
  for(const s of [-1,1]){
   rod(g,bronze,[s*1.09,o.position.y,.013-i*.033],[s*1.09,o.position.y,.035-i*.033],.027,.025,8);
  }
 }
 rod(g,iron,[-1.21,.29,-.032],[1.21,.29,-.032],.048,.048,10);
 for(let i=0;i<7;i++){
  const x=(i-3)*.36;
  rod(g,iron,[x,.45,-.04],[x,.45,.27],.026,.03,9);
  rod(g,rubber,[x,.45,.14],[x,.45,.274],.035,.035,10);
 }
 return batch(g);
}
