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
const COLOR={sand:new T.Color('#a17b55'),ochre:new T.Color('#c29869'),brown:new T.Color('#65533f'),greys:new T.Color('#88806a'),moss:new T.Color('#77784d')};
const wave=(x,y,z)=>Math.sin(x*2.57+y*3.41+z*.71)*.34+Math.sin(x*.96-y*.87+z*1.79)*.43+Math.cos(x*5.1+y*1.26-z*.83)*.23;
function indexed(v,c,ix,name){
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.setIndex(ix);g.computeVertexNormals();
 const m=new T.MeshStandardMaterial({vertexColors:true,roughness:.92,side:T.DoubleSide});
 const o=new T.Mesh(g,m);o.name=name;o.receiveShadow=true;o.castShadow=true;return o;
}
// Continuous arch, not individual boulders. Local +Z faces outward.
export function mouth(){
 const v=[],c=[],ii=[],n=54,t=new T.Color();
 const rings=[
 // inner bore to weathered face to buried outer flanges
 [1.91,2.67,-2.28],[1.99,2.72,-1.72],[2.01,2.75,-1.03],[2.05,2.79,-.45],
 [2.13,2.84,-.12],[2.20,2.94,.09],[2.31,3.09,.22],[2.46,3.26,.25],
 [2.68,3.39,.228],[2.96,3.57,.13],[3.12,3.76,-.01],[3.36,3.90,-.24],
 [3.68,4.09,-.47],[3.88,4.20,-.86],[4.16,4.36,-1.25],[4.36,4.52,-1.76],[4.51,4.57,-2.34]
 ];
 for(let j=0;j<rings.length;j++)for(let i=0;i<=n;i++){
  const [w,h,z]=rings[j],a=i/n*Math.PI;
  const rr=1+.018*Math.sin(a*12.2)+.017*Math.sin(a*20.1+j*.20)+.029*Math.sin(a*4.75-.6);
  const x=Math.cos(a)*w*rr-.274*Math.sin(a)**2;
  const y=-.075+Math.sin(a)**1.13*h*rr;
  const zz=z+Math.sin(a*4.7)*.057+Math.sin(a*12.5+j*.35)*.077;
  v.push(x,y,zz);
  const meander=wave(x,y,zz);
  t.copy(COLOR.sand).lerp(COLOR.ochre,.4+.21*meander).lerp(COLOR.brown,.19+.18*Math.cos((y+.09*x)*8.9));
  if(j<4)t.lerp(COLOR.brown,(4-j)*.16);
  if(j>7)t.lerp(COLOR.moss,.16+.15*meander);
  t.multiplyScalar((.88+.18*seed(j*n+i*41))*(.86+.19*Math.abs(Math.sin(y*8.2+.19*x))));
  c.push(t.r,t.g,t.b);
  if(i&&j){const k=j*(n+1)+i, a=k-n-2;ii.push(a,a+1,k-1,a+1,k,k-1)}
 }
 const g=new T.Group();g.name='WSC-MODULE-044 Fernlock sandstone mouth liner';
 g.add(indexed(v,c,ii,'Continuous strata and bore'));return g;
}
export function fern(){
 const g=new T.Group();g.name='WSC-PROP-092 copper-tip shield fern';
 const source=new T.Color('#748d47'),t=new T.Color(),deep=new T.Color('#354f2e'),amber=new T.Color('#bca65c');
 const v=[],c=[],ix=[],position=(a,b,k,n)=>{
  const f=n, len=.64+.56*seed(k+15), arch=.73+.41*seed(k+7),x0=(seed(k+30)-.5)*.29,z0=(seed(k+52)-.5)*.29;
  const q=len*f**1.35;
  return new T.Vector3(x0+a*q,.025+arch*Math.sin(f*Math.PI*.76),z0+b*q);
 };
 function add(p,kf,sc){v.push(p.x,p.y,p.z);t.copy(source).lerp(deep,kf).lerp(amber,sc);c.push(t.r,t.g,t.b)}
 for(let k=0;k<13;k++){
  const a=k*2.39996+seed(k*87)*.64, dx=Math.cos(a),dz=Math.sin(a);
  for(let n=0;n<18;n++){
   const b=position(dx,dz,k,n/18),q=position(dx,dz,k,(n+1)/18),side=new T.Vector3(-dz*.009,0,dx*.009),f=v.length/3;
   [b.clone().sub(side),b.clone().add(side),q.clone().sub(side),q.clone().add(side)].forEach(p=>add(p,.48,0));ix.push(f,f+1,f+2,f+1,f+3,f+2);
  }
  for(let n=1;n<=13;n++)for(const s of [-1,1]){
   const f=n/14, w=(.09+.132*Math.sin(Math.PI*f)**.77)*(1-f*.76)*(.74+seed(k*13+n)*.42);
   const p=position(dx,dz,k,f),lo=new T.Vector3(dx,0,dz),side=new T.Vector3(-dz*s,0,dx*s);
   const pi=v.length/3;
   for(const [along,across,y,sc] of [[0,0,0,.1],[-.23,.24,0,.17],[-.12,.64,-.015,.22],[.34,1,-.046,.44],[.49,.67,-.011,.20],[.24,.20,0,.10],[.072,.51,.031,.08]]){
    const q=p.clone().addScaledVector(lo,w*along).addScaledVector(side,w*across);q.y+=y;add(q,.33+.30*seed(k*131+n*11+pi),sc*(.29+seed(k*378+n)*.60));
   }
   for(let m=0;m<6;m++)ix.push(pi+6,pi+m,pi+(m+1)%6);
  }
 }
 const o=indexed(v,c,ix,'Arched leaflets and midribs');o.material.roughness=.82;g.add(o);return g;
}
