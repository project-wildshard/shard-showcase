import * as T from 'three';
import {mergeGeometries,mergeVertices} from 'three/addons/utils/BufferGeometryUtils.js';

export const seed=n=>{const x=Math.sin(n*127.1+17.3)*43758.5453;return x-Math.floor(x)};
export const mat=(color,roughness=.8,metalness=0)=>new T.MeshStandardMaterial({color,roughness,metalness});
function mesh(group,geometry,material,x=0,y=0,z=0){
 const m=new T.Mesh(geometry,material);m.position.set(x,y,z);group.add(m);return m;
}
export const box=(g,mat,x,y,z,w,h,d)=>mesh(g,new T.BoxGeometry(w,h,d),mat,x,y,z);
export function rod(g,mat,a,b,r,rb=r,n=8){
 const v=new T.Vector3(...b).sub(new T.Vector3(...a));
 const m=mesh(g,new T.CylinderGeometry(rb,r,v.length(),n),mat,...a);
 m.position.addScaledVector(v,.5);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());return m;
}
function extrude(g,mat,points,depth,bevel=.025){
 const s=new T.Shape(points.map(p=>new T.Vector2(...p)));
 return mesh(g,new T.ExtrudeGeometry(s,{depth,bevelEnabled:bevel>0,bevelSize:bevel,bevelThickness:bevel,bevelSegments:2,steps:1,curveSegments:8}),mat);
}
export function batch(g){
 const l=new Map();g.updateMatrixWorld(true);g.traverse(o=>{
  if(!o.isMesh)return;
  const a=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();
  a.applyMatrix4(o.matrixWorld);if(!l.has(o.material))l.set(o.material,[]);l.get(o.material).push(a);
 });
 const out=new T.Group();out.name=g.name;for(const [m,a] of l){
  const o=mesh(out,mergeVertices(mergeGeometries(a),1e-5),m);o.castShadow=o.receiveShadow=true;a.forEach(g=>g.dispose());
 }return out;
}
const old=mat('#5f4339',.87,.26), iron=mat('#323d3c',.65,.55), plate=mat('#7f8170',.81,.27);
const oxide=mat('#9c552e',.69,.43), paint=mat('#bb7841',.76,.42), zinc=mat('#ab9e7d',.62,.49);
const dark=mat('#352a23',.90,.31), aggregate=mat('#8f7b63',.96), stone=mat('#b5a487',.86);
const moss=mat('#776d46',.97), yellow=mat('#d7a65b',.57,.36);
export function divider(){
 const g=new T.Group();g.name='WSC-MODULE-042 Copperline divider bay';
 // A repeatable 3.8 m bay, with chamfered cast foot and folded corrugated top.
 const foot=extrude(g,aggregate,[[-1.90,.01],[-1.90,.22],[-1.76,.46],[1.76,.46],[1.9,.22],[1.9,.01]],.67,.026);foot.position.z=-.335;
 box(g,stone,0,.436,0,3.55,.092,.58);
 const profile=extrude(g,iron,[[-1.9,.48],[-1.9,2.83],[-1.77,2.94],[1.77,2.94],[1.90,2.83],[1.90,.48]],.15,.022);profile.position.z=-.075;
 for(const side of [-1,1]){
   for(let j=0;j<18;j++){
    const x=(j-8.5)*.184, xx=x+.06,z=side*.11;
    const o=extrude(g,j%7===3?plate:j%3===0?oxide:old,[[x-.084,.57],[x+.065,.57],[x+.065,2.83],[x-.084,2.83]],.055,.012);o.position.z=z-.03;
    box(g,j%5===0?paint:oxide,xx,1.70,side*.158,.053,2.252,.032);
   }
   for(const y of [.54,2.02,2.90])box(g,y>2.8?zinc:iron,0,y,side*.19,3.54,.135,.105);
   for(const x of [-1.78,1.78]){
    box(g,oxide,x,1.685,side*.27,.18,2.60,.195);
    box(g,zinc,x,2.973,side*.27,.24,.054,.24);
    for(const y of [.64,1.997,2.844])rod(g,zinc,[x,y,side*.365],[x,y,side*.397],.047,.036,6);
    for(let n=0;n<5;n++)box(g,n%2?dark:yellow,x,.737+n*.103,side*.382,.127,.064,.009).rotation.z=-.39;
   }
 }
 for(let i=0;i<100;i++){
  const side=i%2?1:-1,x=(seed(i*73)-.5)*3.48,y=.094+.22*seed(i*61+1),w=.013+seed(i*79)*.05;
  const chip=mesh(g,new T.IcosahedronGeometry(w,0),i%3?stone:moss,x,y,side*(.347-(y>.22?(y-.22)*.23:0)));chip.scale.set(1,.55,.25);
 }
 return batch(g);
}
export function hoseRack(){
 const g=new T.Group();g.name='WSC-PROP-088 Copperline washdown reel';
 for(const x of [-.48,.48]){
  box(g,aggregate,x,.055,0,.28,.11,.66);
  box(g,oxide,x,.65,0,.086,1.20,.12);
  for(const z of [-.25,.25])rod(g,zinc,[x,.107,z],[x,.143,z],.033,.029,6);
 }
 box(g,iron,0,.25,-.07,1.08,.13,.15);
 box(g,iron,0,1.25,-.07,1.11,.13,.15);
 const drum=(m,x,r,d,rb=r)=>rod(g,m,[x-d/2,.87,.017],[x+d/2,.87,.017],r,rb,32);
 drum(dark,0,.21,.67);
 for(const x of [-.36,.36]){
  drum(oxide,x,.397,.055);drum(zinc,x+Math.sign(x)*.026,.179,.025);
  for(let j=0;j<8;j++){
   const a=j*Math.PI/4, yy=.87+Math.cos(a)*.286,z=.017+Math.sin(a)*.286;
   rod(g,iron,[x+Math.sign(x)*.022,yy,z],[x+Math.sign(x)*.036,yy,z],.035,.028,8);
  }
 }
 const rubber=mat('#282b26',.89), fade=mat('#474439',.92);
 for(let i=0;i<10;i++){
  const ring=mesh(g,new T.TorusGeometry(.216+.021*Math.sin(i*.54),.026,8,36),i%3?rubber:fade,(i-4.5)*.059,.87,.017);
  ring.rotation.y=Math.PI/2;
 }
 const points=[[.255,.85,.263],[.234,.64,.36],[.089,.43,.387],[-.025,.40,.40],[-.23,.51,.378],[-.36,.41,.423],[-.42,.23,.454]].map(v=>new T.Vector3(...v));
 mesh(g,new T.TubeGeometry(new T.CatmullRomCurve3(points),25,.024,7,false),rubber);
 rod(g,zinc,[-.42,.23,.454],[-.425,.151,.49],.033,.038,9);
 rod(g,yellow,[-.425,.151,.49],[-.433,.115,.51],.038,.027,9);
 rod(g,iron,[.37,.87,.017],[.59,.87,.017],.063,.043,12);
 rod(g,oxide,[.59,.87,.017],[.61,1.093,.017],.038,.037,9);
 rod(g,dark,[.61,1.093,.017],[.746,1.093,.017],.046,.043,9);
 return batch(g);
}
