import * as T from 'three';
import {finish} from './garment-finish.mjs';
import {splitSleeveEdges} from './sewn-sleeve-edge.mjs';
export const BLACKBERRY_GLOVE='cinder-witch-blackberry-dress-gloves';
export const BLACKBERRY_HIDE=0x372935;
export function blackberryWrist(x,y,z,s,L,w,axis,turn=0){
 // The soft V closes over the dorsal wrist; the palm edge remains short
 // and less pointed so wrist flex does not fold a tall cuff into the hand.
 const a=x*s/w,b=z/w;
 const scoop=.009*Math.exp(-(((b+.008)/.017)**2))*(.35+.65*Math.max(0,Math.min(1,(a+.004)/.033)));
 return Number.isFinite(axis)?((-.208-turn+scoop)*L-axis):(.005-y/L+scoop)*L;
}
export function blackberryMask(x,y,z,s,L,w,palm,axis=NaN,turn=0){
 const p=y/L,q=z/w,thumb=q>.039&&p>-.067;
 const finger=thumb?-.029:q>.013?-.064:q>-.015?-.067:q>-.038?-.062:-.053;
 return Math.min(blackberryWrist(x,y,z,s,L,w,axis,turn),(p-finger+.002*Math.sin(48*x*s/w+62*q))*L,(palm-.29)*.110);
}
export function bindBlackberrySilk(spine,g,idx,L){
 const distance=g.attributes.blackberryWrist,n=distance.count;
 const field=Float32Array.from({length:n},(_,i)=>.0066*L-distance.getX(i));
 const cut=splitSleeveEdges(field,n),silk=[],skip=[];
 for(let j=0;j<idx.length;j+=3){const t=idx.slice(j,j+3);if(t.some(i=>field[i]>=0))cut.triangle(t,silk,skip);skip.length=0;}
 const refs=[],lookup=new Map();
 const mapped=i=>{
  if(lookup.has(i))return lookup.get(i);
  const id=refs.length;lookup.set(i,id);refs.push(i<n?[i,i,0,distance.getX(i)]:[...cut.points[i-n],.0066*L]);return id;
 };
 const geo=new T.BufferGeometry().setIndex(silk.map(mapped)).setAttribute('position',new T.BufferAttribute(new Float32Array(refs.length*3),3));
 const plum=finish(0xb28c9f,'silk');plum.roughness=.71;plum.sheen=.23;plum.specularIntensity=.30;
 const mesh=new T.Mesh(geo,plum);mesh.name='Blackberry Dress / modelled curved turnover cuff';mesh.frustumCulled=false;mesh.receiveShadow=true;mesh.castShadow=true;spine.add(mesh);
 const point=new T.Vector3(),normal=new T.Vector3(),tmp=new T.Vector3();
 return ()=>{
  const pos=g.attributes.position,N=g.attributes.normal,dst=geo.attributes.position;
  for(let i=0;i<refs.length;i++){
   const [a,b,t,h]=refs[i],bias=Math.max(0,Math.min(1,h/(.0066*L)));
   point.fromBufferAttribute(pos,a).lerp(tmp.fromBufferAttribute(pos,b),t);
   normal.fromBufferAttribute(N,a).lerp(tmp.fromBufferAttribute(N,b),t).normalize();
   point.addScaledVector(normal,.00062+.00105*Math.sin(Math.PI*bias)**.85);
   dst.setXYZ(i,point.x,point.y,point.z);
  }
  dst.needsUpdate=true;geo.computeVertexNormals();
 };
}
