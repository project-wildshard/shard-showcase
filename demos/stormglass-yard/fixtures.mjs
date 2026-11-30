import * as T from 'three';
import {mergeVertices} from 'three/addons/utils/BufferGeometryUtils.js';
import {batch,box,mat,rod,seed} from '../park-gate-verge/kit.mjs';

const iron=mat('#313f43',.5,.62),edge=mat('#65736c',.43,.67),dark=mat('#20272a',.74,.32);
const copper=mat('#8a6143',.47,.62),grout=mat('#544e48',.91),sand=mat('#85827a',.86),paint=mat('#b77a36',.76);
const lamp=new T.MeshStandardMaterial({color:'#ffe0ad',emissive:'#ed9356',emissiveIntensity:2.4,roughness:.26});
function compact(g){const r=batch(g);for(const o of r.children){const m=mergeVertices(o.geometry,1e-5);o.geometry.dispose();o.geometry=m;}return r;}
function tube(group,material,p,r,samples=22){
 const path=new T.CatmullRomCurve3(p.map(x=>new T.Vector3(...x)));
 group.add(new T.Mesh(new T.TubeGeometry(path,samples,r,9,false),material));
}
export function serviceLamp(){
 const g=new T.Group();g.name='WSC-PROP-100 Stormglass gooseneck lamp';
 box(g,sand,0,.083,0,.76,.166,.69);box(g,iron,0,.19,0,.55,.075,.52);
 for(const x of [-.185,.185])for(const z of [-.185,.185])rod(g,copper,[x,.20,z],[x,.27,z],.047,.037,6);
 rod(g,iron,[0,.215,0],[0,2.44,0],.103,.079,10);
 for(const y of [.44,.69,2.22])rod(g,edge,[0,y-.037,0],[0,y+.037,0],.119,.119,12);
 tube(g,iron,[[0,2.19,0],[0,2.76,0],[0,3.14,.19],[0,3.20,.51],[0,2.99,.88],[0,2.82,.93]],.071);
 tube(g,copper,[[.119,.35,.018],[.096,1.10,.01],[.085,2.18,.01],[.058,2.97,.08],[.054,3.111,.47],[.048,2.89,.88]],.016);
 rod(g,dark,[0,2.63,.93],[0,2.88,.93],.29,.089,12);
 rod(g,edge,[0,2.606,.93],[0,2.654,.93],.30,.285,12);
 rod(g,lamp,[0,2.548,.93],[0,2.621,.93],.235,.261,16);
 for(let i=0;i<5;i++){
  const a=i*Math.PI*2/5,c=.247*Math.cos(a),s=.247*Math.sin(a);
  rod(g,iron,[c,2.64,.93+s],[c*.86,2.530,.93+s*.86],.013,.012,5);
 }
 rod(g,iron,[0,2.523,.93],[0,2.553,.93],.222,.235,14);
 // The emitter in the GLB is a material only; runtime lights are positioned by scene.
 return compact(g);
}
export function drain(){
 const g=new T.Group();g.name='WSC-MODULE-051 flush Stormglass drain cassette';
 box(g,grout,0,-.091,0,2.46,.15,1.16);
 box(g,dark,0,-.051,0,1.99,.044,.752);
 for(const side of [-1,1]){
  box(g,sand,0,-.022,side*.482,2.46,.055,.164);
  box(g,iron,0,-.015,side*.379,2.24,.055,.05);
  box(g,iron,side*1.102,-.012,0,.055,.057,.789);
  for(const x of [-.96,.96])rod(g,copper,[x,-.011,side*.38],[x,.022,side*.38],.025,.023,6);
 }
 for(let j=0;j<23;j++){
  let o=box(g,j%6===0?edge:iron,-1.02+j*.093,-.007,0,.030,.037,.760);o.rotation.y=-.12;
 }
 for(const x of [-.61,0,.61])box(g,edge,x,-.005,0,.036,.036,.774);
 for(const x of [-.94,.94])for(const z of [-.30,.30]){
  for(let j=0;j<3;j++)box(g,paint,x+j*.055,.023,z,.04,.004,.061).rotation.y=-.28;
 }
 return compact(g);
}
export const random=seed;
