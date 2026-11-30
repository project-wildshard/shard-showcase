import * as T from 'three';
import {mergeGeometries,mergeVertices} from 'three/addons/utils/BufferGeometryUtils.js';

export const seed=n=>{const x=Math.sin(n*127.1+17.3)*43758.5453;return x-Math.floor(x)};
export const mat=(color,roughness=.8,metalness=0)=>new T.MeshStandardMaterial({color,roughness,metalness});
export function mesh(group,geometry,material,x=0,y=0,z=0){
 const m=new T.Mesh(geometry,material);m.position.set(x,y,z);group.add(m);return m;
}
export const box=(g,mat,x,y,z,w,h,d)=>mesh(g,new T.BoxGeometry(w,h,d),mat,x,y,z);
export function rod(g,mat,a,b,r,rb=r,n=8){
 const v=new T.Vector3(...b).sub(new T.Vector3(...a));
 const m=mesh(g,new T.CylinderGeometry(rb,r,v.length(),n),mat,...a);
 m.position.addScaledVector(v,.5);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());return m;
}
export function extrude(g,mat,points,depth,bevel=.025){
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

const basalt=mat('#2f2b30',.79,.18), iron=mat('#4b4544',.55,.57);
const brown=mat('#794731',.52,.65), copper=mat('#bc7850',.43,.61);
const ceramic=mat('#b3a797',.64,.10), dark=mat('#231f24',.9,.12);
const emerald=new T.MeshStandardMaterial({color:'#70b6aa',emissive:'#319b87',emissiveIntensity:1.4,roughness:.38});
const amber=new T.MeshStandardMaterial({color:'#e4c288',emissive:'#ed952e',emissiveIntensity:2,roughness:.46});
function sweep(g,m,pts,r){return mesh(g,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))),24,r,9,false),m)}
const shield=[[-1.42,0],[1.42,0],[1.42,1.98],[1.19,2.38],[-1.19,2.38],[-1.42,1.98]];
export function relay(){
 const g=new T.Group();g.name='WSC-MODULE-053 Copper Relay inset';
 extrude(g,basalt,shield,.18,.04);extrude(g,iron,shield.map(([x,y])=>[x*.90,y*.87+.16]),.05,.048).position.z=.172;
 extrude(g,dark,shield.map(([x,y])=>[x*.77,y*.71+.37]),.018,.028).position.z=.245;
 for(const s of [-1,1]){
  for(let i=0;i<3;i++){
   const x=s*(.26+i*.22);
   sweep(g,i===1?copper:brown,[[s*1.21,.58+i*.13,.295],[s*.99,.58+i*.13,.34],[x,.92,.35],[x,1.58,.36],[s*.07,1.91+i*.04,.33]],.037-i*.004);
   rod(g,ceramic,[s*1.22,.58+i*.13,.29],[s*1.07,.58+i*.13,.29],.055,.055,12);
  }
  for(const y of [.14,1.13,2.01])rod(g,copper,[s*1.27,y,.20],[s*1.27,y,.257],.037,.034,8);
  for(let i=0;i<6;i++)box(g,brown,s*.85+(i-2.5)*.08,.31,.25,.035,.13,.034);
 }
 const ring=mesh(g,new T.TorusGeometry(.273,.044,10,42),copper,0,1.62,.36);
 rod(g,ceramic,[0,1.62,.27],[0,1.62,.343],.218,.218,36);
 rod(g,dark,[0,1.62,.341],[0,1.62,.355],.193,.193,36);
 for(let i=0;i<10;i++){
  const a=(i/9-.5)*3.9, x=Math.sin(a), y=Math.cos(a);
  rod(g,i<6?emerald:ceramic,[x*.137,1.62+y*.137,.360],[x*.163,1.62+y*.163,.36],.008,.006,6);
 }
 rod(g,copper,[.034,1.596,.369],[-.105,1.720,.373],.015,.005,8);
 rod(g,iron,[0,1.62,.368],[0,1.62,.386],.033,.025,12);
 box(g,amber,0,.312,.339,.21,.025,.038);
 return batch(g);
}
export function lantern(){
 const g=new T.Group();g.name='WSC-PROP-102 Vault prism lantern';
 extrude(g,basalt,[[-.21,0],[.21,0],[.21,.72],[.12,.9],[-.12,.9],[-.21,.72]],.13,.035);
 sweep(g,brown,[[0,.8,.10],[0,.85,.22],[0,.78,.43],[0,.62,.47]],.052);
 rod(g,copper,[0,.59,.45],[0,.69,.45],.203,.093,12);
 rod(g,amber,[0,.29,.45],[0,.59,.45],.123,.157,8);
 rod(g,iron,[0,.20,.45],[0,.29,.45],.086,.177,12);
 for(let i=0;i<8;i++){
  const a=i*Math.PI/4,x=Math.sin(a),z=Math.cos(a);
  sweep(g,i%2?iron:copper,[[x*.08,.22,.45+z*.08],[x*.15,.29,.45+z*.15],[x*.186,.51,.45+z*.186],[x*.164,.60,.45+z*.164]],.014);
 }
 const ring=mesh(g,new T.TorusGeometry(.170,.012,8,32),iron,0,.442,.45);ring.rotation.x=Math.PI/2;
 return batch(g);
}
