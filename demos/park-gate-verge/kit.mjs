import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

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
  const o=mesh(out,mergeGeometries(a),m);o.castShadow=o.receiveShadow=true;a.forEach(g=>g.dispose());
 }return out;
}
const iron=mat('#28433f',.46,.5), brass=mat('#b88443',.46,.53), cream=mat('#eec97c',.45,.14);
const glaze=mat('#2b7772',.34,.21), joint=mat('#405654',.79), pale=mat('#b9a78c',.90);
const base=mat('#7c7158',.91),soil=mat('#4b492e',.97);
export function wayfinder(){
 const g=new T.Group();g.name='WSC-PROP-087 Juniper Verge enamel wayfinder';
 for(const x of [-.55,.55]){
  box(g,base,x,.055,0,.29,.11,.34);
  box(g,iron,x,.78,0,.11,1.46,.11);
  for(const y of [.20,1.31,1.45])box(g,brass,x,y,0,.132,.036,.135);
 }
 const p=[[-.73,.99],[.44,.99],[.79,1.21],[.44,1.43],[-.73,1.43],[-.82,1.34],[-.82,1.08]];
 extrude(g,iron,p,.10,.034);
 const inner=p.map(([x,y])=>[x*.92,1.21+(y-1.21)*.76]);
 extrude(g,brass,inner,.128,.016);
 extrude(g,glaze,p.map(([x,y])=>[x*.88,1.21+(y-1.21)*.62]),.153,.008);
 // Inlaid chevrons rather than fragile flat decal or unreadable stamped text.
 for(const x of [-.27,.04,.34]){
  const a=extrude(g,cream,[[x-.09,1.11],[x+.028,1.11],[x+.132,1.209],[x+.028,1.31],[x-.09,1.31],[x+.013,1.209]],.173,.004);a.name='Inlaid direction mark';
 }
 for(const [x,y] of [[-.65,1.12],[-.65,1.30],[.52,1.21]])rod(g,brass,[x,y,.151],[x,y,.179],.024,.018,9);
 return batch(g);
}

export function rainCell(){
 const g=new T.Group();g.name='WSC-MODULE-041 recessed Juniper Verge rain garden cell';
 box(g,joint,0,.065,0,3.22,.13,1.22);
 box(g,soil,0,.14,0,2.91,.10,.93);
 for(const side of [-1,1]){
  // Stepped cast lip, one open scupper on each long side.
  for(const x of [-1.11,-.49,.26,1.12]){
   const width=x===.26?.47:.67;
   box(g,pale,x,.17,side*.55,width,.22,.19);
   const stone=mesh(g,new T.CylinderGeometry(1,1,.055,6),pale,x,.297,side*.55);
   stone.scale.set(width*.60,1,.129);
  }
  box(g,pale,side*1.525,.17,0,.17,.22,.96);
  box(g,iron,side*.65,.224,side*.553,.21,.052,.14);
 }
 const stones=[mat('#797554'),mat('#958a68'),mat('#5d6450')];
 for(let i=1;i<=44;i++){
  const x=(seed(i*41)-.5)*2.74,z=(seed(i*31+3)-.5)*.86;
  const o=mesh(g,new T.IcosahedronGeometry(.035+seed(i*2)*.05,0),stones[i%3],x,.196,z);
  o.rotation.y=seed(i*37)*6.28;o.scale.set(1,.36,.72);
 }
 const greens=[mat('#6d7940'),mat('#9d9e53'),mat('#3f632e'),mat('#c1a765')];
 greens.forEach(m=>m.side=T.DoubleSide);
 for(let i=1;i<=31;i++){
  const bx=(seed(i*67)-.5)*2.55,bz=(seed(i*11+77)-.5)*.68;
  for(let j=0;j<5;j++){
   const k=i*19+j*10100,a=seed(k)*6.28,h=.17+seed(k+8)*.46,dx=Math.cos(a),dz=Math.sin(a);
   const v=[], ix=[];
   for(let n=0;n<=4;n++){
    const t=n/4,xx=bx+dx*h*.65*t*t,zz=bz+dz*h*.65*t*t,w=.025*Math.pow(1-t,.8)+.001,y=.19+h*t*(1-.14*t);
    v.push(xx-dz*w,y,zz+dx*w,xx+dz*w,y,zz-dx*w);
    if(n)ix.push(2*n-2,2*n-1,2*n,2*n-1,2*n+1,2*n);
   }
   const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(v,3));
   geo.setAttribute('uv',new T.Float32BufferAttribute([0,0,1,0,0,.25,1,.25,0,.5,1,.5,0,.75,1,.75,0,1,1,1],2));geo.setIndex(ix);geo.computeVertexNormals();
   mesh(g,geo,greens[(i+j)%4]);
  }
 }
 return batch(g);
}
