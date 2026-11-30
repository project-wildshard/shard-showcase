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
const steel=mat('#344146',.53,.52), navy=mat('#202f35',.62,.46), brass=mat('#aa7845',.52,.57), oxide=mat('#705041',.72,.44);
const porcelain=mat('#b7ac8c',.42,.15), ink=mat('#342d22',.75,.09), copper=mat('#a96642',.56,.54);
const glass=new T.MeshPhysicalMaterial({color:'#c3ddcc',roughness:.23,metalness:.11,clearcoat:.8,transparent:true,opacity:.19,depthWrite:false});
const glow=new T.MeshStandardMaterial({color:'#dfb16d',emissive:'#c77728',emissiveIntensity:1.5,roughness:.52});
export function pressureBank(){
 const g=new T.Group();g.name='WSC-PROP-090 twin pressure station';
 const body=[[-.63,.08],[.63,.08],[.63,1.48],[.50,1.62],[-.50,1.62],[-.63,1.48]];
 const hull=extrude(g,navy,body,.313,.029);hull.position.z=-.23;
 const back=extrude(g,steel,body.map(([x,y])=>[x*.90,y*.91+.08]),.047,.021);back.position.z=.071;
 for(const x of [-.51,.51]){
  box(g,brass,x,.17,.130,.108,.083,.053);
  box(g,brass,x,1.515,.130,.108,.083,.053);
 }
 for(const [i,x] of [-.288,.288].entries()){
  const y=1.258;
  rod(g,oxide,[x,y,.105],[x,y,.189],.212,.211,28);
  rod(g,brass,[x,y,.187],[x,y,.224],.213,.193,28);
  rod(g,porcelain,[x,y,.224],[x,y,.231],.169,.162,28);
  for(let n=0;n<=14;n++){
   const a=-Math.PI*.71+n*(Math.PI*1.42/14), r=n%3===0?.109:.124;
   const x0=x+Math.sin(a)*r,y0=y+Math.cos(a)*r;
   rod(g,ink,[x0,y0,.233],[x+Math.sin(a)*.150,y+Math.cos(a)*.150,.233],n%3===0?.007:.004,undefined,5);
  }
  const a=i===0?-.47:.83;
  rod(g,i?copper:ink,[x- Math.sin(a)*.023,y- Math.cos(a)*.023,.241],[x+Math.sin(a)*.122,y+Math.cos(a)*.122,.241],.012,.004,6);
  rod(g,ink,[x,y,.239],[x,y,.252],.018,.014,9);
  mesh(g,new T.CircleGeometry(.164,28),glass,x,y,.263);
  const points=[[x,.99,.12],[x,.84,.21],[x*.91,.69,.32],[x*.47,.57,.30],[x*.47,.26,.24]].map(p=>new T.Vector3(...p));
  mesh(g,new T.TubeGeometry(new T.CatmullRomCurve3(points),20,.046,9,false),copper);
  for(const by of [.933,.321])rod(g,steel,[x*(by>.5?1:.47),by-.031,.18],[x*(by>.5?1:.47),by+.031,.18],.069,.063,8);
 }
 box(g,brass,0,.805,.15,.157,.087,.083);
 mesh(g,new T.TorusGeometry(.118,.017,8,26),oxide,0,.798,.246);
 for(let j=0;j<4;j++){
  const a=j*Math.PI/2;rod(g,brass,[0,.798,.244],[Math.cos(a)*.111,.798+Math.sin(a)*.111,.244],.014,.012,7);
 }
 return batch(g);
}
export function inspectionLamp(){
 const g=new T.Group();g.name='WSC-PROP-091 caged amber inspection sconce';
 const pts=[[-.19,.01],[.19,.01],[.235,.09],[.235,.50],[.17,.59],[-.17,.59],[-.235,.50],[-.235,.09]];
 extrude(g,steel,pts,.108,.019);
 for(const y of [.066,.493]){
  const a=extrude(g,brass,[[ -.204,0],[.204,0],[.204,.069],[.161,.11],[-.161,.11],[-.204,.069]],.22,.017);
  a.position.set(0,y,.067);
 }
 rod(g,glow,[0,.112,.194],[0,.505,.194],.126,.138,20);
 for(const [x,z] of [[-.19,.195],[.19,.195],[-.145,.29],[.145,.29],[-.051,.332],[.051,.332]])
  rod(g,oxide,[x,.127,z],[x*.89,.502,z*.95],.018,.015,9);
 for(const x of [-.077,.077])rod(g,brass,[x,.553,.263],[x,.553,.296],.023,.023,7);
 return batch(g);
}
