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
const brass=mat('#bc925a',.55,.62), aged=mat('#79543b',.71,.47), iron=mat('#263130',.75,.56);
const ink=mat('#172a28',.64,.22), clay=mat('#95502d',.83), wood=mat('#4e2d21',.72);
const teal=mat('#187d70',.87), light=mat('#d1aa75',.89), saffron=mat('#b76c36',.89);
const V=([x,y,z])=>new T.Vector3(x,y,z);
export function pipe(g,m,points,r=.034,steps=21){
 return mesh(g,new T.TubeGeometry(new T.CatmullRomCurve3(points.map(V),false,'centripetal'),steps,r,8,false),m);
}
export function rookSign(){
 const g=new T.Group();g.name='WSC-PROP-094 Rook trade sign';
 const outline=[[-.58,-.31],[-.48,-.51],[0,-.68],[.48,-.51],[.58,-.31],[.58,.45],[.42,.55],[-.42,.55],[-.58,.45]];
 g.add(extrude(g,iron,outline,.076,.021));
 const back=extrude(g,brass,outline.map(([x,y])=>[x*.93,y*.93]),.085,.013);back.position.z=.01;
 const face=extrude(g,ink,outline.map(([x,y])=>[x*.83,y*.83]),.071,.008);face.position.z=.035;
 const silhouette=[[-.27,-.36],[.27,-.36],[.27,-.28],[.18,-.23],[.13,.08],[.22,.13],[.25,.21],[.25,.36],[.14,.36],[.14,.27],[.058,.27],[.058,.36],[-.058,.36],[-.058,.27],[-.14,.27],[-.14,.36],[-.25,.36],[-.25,.21],[-.22,.13],[-.13,.08],[-.18,-.23],[-.27,-.28]];
 const crest=extrude(g,brass,silhouette,.033,.012);crest.position.z=.104;
 for(const x of [-.38,.38]){
  const joint=mesh(g,new T.TorusGeometry(.045,.012,8,14),aged,x,.64,.046);
  joint.rotation.y=.3*Math.sign(x);
  box(g,iron,x,.568,.046,.052,.11,.069);
 }
 for(const x of [-.414,.414])for(const y of [-.29,.341])rod(g,brass,[x,y,.107],[x,y,.128],.019,.017,7);
 return batch(g);
}
export function shopMarquee(){
 const g=new T.Group();g.name='WSC-MODULE-046 ribbed shop canopy'; // anchor: rear, bottom of the fascia.
 box(g,wood,0,.233,.012,4.82,.17,.12);
 box(g,iron,0,-.213,1.17,4.94,.111,.10);
 for(let i=0;i<18;i++){
  const p=[],ids=[],uv=[];
  for(let j=0;j<11;j++){
   const u=j/10, center=(i-8.5)*.268;
   const z=.052+1.16*u,y=.285-.41*u-.091*u*u;
   p.push(center-.144,y-.004*Math.sin(Math.PI*u),z,center+.144,y+.013,z);
   uv.push(0,u,1,u);
   if(j>0){const a=j*2;ids.push(a-2,a,a-1,a-1,a,a+1)}
  }
  const geo=new T.BufferGeometry().setIndex(ids).setAttribute('position',new T.Float32BufferAttribute(p,3)).setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  geo.computeVertexNormals();
  mesh(g,geo,teal);
  const valance=extrude(g,i%4===0||i%4===3?light:saffron,[[-.135,-.025],[.135,-.026],[.127,-.112],[.086,-.158],[.025,-.173],[-.077,-.172],[-.133,-.138]],.024,.008);
  valance.position.set((i-8.5)*.268,-.229,1.225);
 }
 const skin=teal.clone();skin.side=T.DoubleSide;
 g.traverse(o=>{if(o.isMesh&&o.material===teal)o.material=skin;});
 for(const x of [-2.32,-1.16,0,1.16,2.32]){
  pipe(g,iron,[[x,-.054,.011],[x,-.44,.080],[x,-.53,.30],[x,-.406,.69],[x,-.244,1.13]],.029,17);
  for(const y of [-.105,-.342])rod(g,brass,[x,y,.013],[x,y,.068],.024,.020,8);
 }
 for(const x of [-2.29,2.29])pipe(g,brass,[[x,.29,.04],[x,.191,.38],[x,.024,.81],[x,-.21,1.22]],.016,14);
 return batch(g);
}
