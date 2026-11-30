import * as T from 'three';
import {mergeVertices} from 'three/addons/utils/BufferGeometryUtils.js';
import {batch,box,mat,rod,seed} from '../park-gate-verge/kit.mjs';
const stone=mat('#a3977c',.94), iron=mat('#3e4b47',.52,.56), bronze=mat('#a87745',.53,.55);
const cedar=['#754929','#95663d','#a5754a','#634734'].map(c=>mat(c,.82));
const rope=['#9b7553','#b39160','#bda172'].map(c=>mat(c,.94));
function baked(g){const a=batch(g);for(const m of a.children){const v=mergeVertices(m.geometry);m.geometry.dispose();m.geometry=v;}return a;}
function line(g,m,ps,r=.021,N=15,n=6){
 const path=new T.CatmullRomCurve3(ps.map(a=>new T.Vector3(...a)));
 g.add(new T.Mesh(new T.TubeGeometry(path,N,r,n,false),m));
}
export function catchScreen(){
 const g=new T.Group();g.name='WSC-MODULE-052 Woven Millstone backstop';
 for(const x of [-3.25,3.25]){
  box(g,stone,x,.095,0,.59,.19,.62);
  box(g,iron,x,.24,0,.24,.12,.23);
  rod(g,cedar[0],[x,.24,0],[x,2.54,0],.128,.096,9);
  rod(g,cedar[2],[x,.28,-.91],[x,1.46,-.09],.067,.055,7);
  rod(g,bronze,[x,2.53,0],[x,2.61,0],.133,.122,9);
  for(const y of [.55,.84,1.96,2.24])rod(g,iron,[x-.115,y,0],[x+.115,y,0],.034,.031,7);
 }
 line(g,cedar[1],Array.from({length:9},(_,i)=>{const x=-3.25+i*.8125;return [x,2.42-.19*(1-(x/3.25)**2),0]}),.077,20,8);
 line(g,iron,[[-3.25,.28,.0],[0,.22,-.205],[3.25,.28,.0]],.048,14,8);
 const p=(x,f)=>[x,.33+f*(1.93+.19*(x/3.2)**2),-.16*(1-(x/3.2)**2)*Math.sin(f*Math.PI)];
 for(let i=0;i<=24;i++){
  const x=-3.16+i*6.32/24;
  line(g,rope[i%3],Array.from({length:7},(_,k)=>{const f=k/6;return p(x+.045*Math.sin(Math.PI*f),f)}),.017,10,5);
 }
 for(let j=0;j<=8;j++){
  const f=j/8;
  line(g,rope[j%3],Array.from({length:11},(_,k)=>p(-3.19+k*.638,f)),.019,17,5);
 }
 for(let i=0;i<7;i++){
  const x=-2.75+i*.92;
  rod(g,cedar[i%4],[x,.195,.13],[x+.84,.195,.13],.095,.095,7);
 }
 return baked(g);
}
export function cradle(){
 const g=new T.Group();g.name='WSC-PROP-101 Millstone return cradle';
 // Tile-footed hardwood frame, roller bed and paired cast grips. Not a working conveyor.
 for(const x of [-.89,.89])for(const z of [-.46,.46]){
  box(g,stone,x,.064,z,.31,.128,.29);
  box(g,cedar[0],x,.32,z,.144,.43,.151);
  box(g,iron,x,.48,z,.182,.12,.18);
 }
 for(const z of [-.50,.50]){
  box(g,cedar[1],0,.493,z,2.36,.154,.134);
  box(g,bronze,0,.573,z,2.29,.024,.08);
 }
 for(let j=0;j<9;j++){
  const x=-.98+.244*j;
  rod(g,cedar[j%4],[x,.472,-.425],[x,.472,.425],.073,.073,9);
  for(const z of [-.45,.45])rod(g,iron,[x,.472,z-.038],[x,.472,z+.038],.043,.044,7);
 }
 for(const x of [-1.08,1.08]){
  for(const z of [-.46,.46]){
   rod(g,iron,[x,.521,z],[x,.91,z],.064,.05,8);
   rod(g,bronze,[x,.865,z],[x,.93,z],.061,.051,8);
  }
  line(g,bronze,[[x,.808,-.50],[x+.025,.878,-.39],[x+.04,.89,0],[x+.025,.878,.39],[x,.808,.50]],.046,12,9);
 }
 for(const s of [-1,1])rod(g,cedar[3],[-.83,.235,s*.46],[.85,.235,s*.46],.052,.052,7);
 return baked(g);
}
export {batch,box,mat,rod,seed};
