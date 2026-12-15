import * as T from 'three';
import {nacreSeat,NACRE} from './nacre-sound-field.mjs';
import {STAVEHAVEN,staveTraceAt} from './nacre-stavehaven-field.mjs';
import {groundAtWalk,hash,WATER} from './world.mjs';
const V=(x,y,z)=>new T.Vector3(x,y,z), H=(a,b)=>hash(a,b,404358);
const rock0=new T.Color('#5e5c50'),rock1=new T.Color('#b37e52'),rock2=new T.Color('#8d9180'),under=new T.Color('#3d4641');
const seats=[
 [-248,119,19,11,13],[-238,86,17,11,14],[-220,61,15,9,9],[-212,26,17,12,13],
 [-180,3,16,9,9],[-154,-12,12,7,9],[-131,8,16,9,16],[-103,6,12,9,10],
 [-16,96,20,15,16],[-4,76,22,14,17],[22,54,23,10,12],
 [-77,-86,14,8,5],[-92,-116,17,9,7],[-123,-132,12,11,8],
 [116,-44,19,15,16],[145,-57,21,11,20],[155,-91,17,15,14],[177,-84,18,10,11],
 [206,51,22,12,15],[229,66,12,7,8],[221,98,10,7,6]
];
export const staveStrataNear=(x,z)=>{
 const q=nacreSeat(STAVEHAVEN.s,STAVEHAVEN.v);return Math.hypot(x-q.x,z-q.z)<1960;
};
export function buildStaveStrata(){
 const o=nacreSeat(STAVEHAVEN.s,STAVEHAVEN.v),root=new T.Group(),P=[],C=[],F=[],feet=[];
 root.name='Stavehaven · exposed copper limestone ribs';root.position.set(o.x,0,o.z);root.rotation.y=NACRE.yaw;
 const terrain=(x,z)=>{const q=nacreSeat(STAVEHAVEN.s+x,STAVEHAVEN.v+z);return groundAtWalk(q.x,q.z);};
 for(const [j,[x,z,w,d,h]] of seats.entries()){
  const q=staveTraceAt(STAVEHAVEN.s+x,STAVEHAVEN.v+z);
  if(q&&q.dist<Math.max(w,d)*.77+10)continue;
  const y=terrain(x,z);if(y<WATER+1)continue;
  const at=nacreSeat(STAVEHAVEN.s+x,STAVEHAVEN.v+z),sides=21,rings=11,k=P.length/3;
  const turn=.24+.95*H(j,5),co=Math.cos(turn),si=Math.sin(turn);
  for(let i=0;i<=rings;i++){
   const u=i/rings,tier=.88+.13*Math.sin(7.7*i+.39*j),rim=i===rings?.24:1-u*.65,tilt=(H(j,44)-.49)*h*u*.58;
   for(let a=0;a<sides;a++){
    const f=a*Math.PI*2/sides,slice=.73+.21*Math.sin(f*3+.44*j)+.14*Math.sin(f*6-.38*i);
    const p=Math.cos(f)*w*rim*slice*tier, q0=Math.sin(f)*d*rim*slice*tier;
    const u0=x+p*co-q0*si+tilt,v0=z+p*si+q0*co;
    const floor=terrain(u0,v0)-1.15,y1=floor+h*u+(H(j+i*6,a)-.47)*h*.098*u;
    const contact=T.MathUtils.smoothstep(u,.09,.26),stripe=.5+.5*Math.sin((y1+u0*.17-v0*.11)*.51);
    const rgb=rock0.clone().lerp(rock1,stripe*.68).lerp(rock2,.26*H(i+j,a)).lerp(under,(1-contact)*.63);
    P.push(u0,y1,v0); C.push(...rgb.multiplyScalar(.79+.25*H(i+j*72,a)).toArray());
    if(i){
     const v=k+(i-1)*sides+a,w=k+(i-1)*sides+(a+1)%sides;
     F.push(v,w,v+sides,w,w+sides,v+sides);
    }
   }
  }
  const tip=P.length/3;
  P.push(x+(H(j,44)-.49)*h*.58,y+h*.986,z);C.push(...rock2.toArray());
  for(let a=0;a<sides;a++)F.push(tip,k+rings*sides+a,k+rings*sides+(a+1)%sides);
  feet.push({x:at.x,z:at.z,r:Math.min(w,d)*.45});
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('color',new T.Float32BufferAttribute(C,3)).setIndex(F);
 g.computeVertexNormals();g.computeBoundingSphere();
 const m=new T.MeshStandardMaterial({vertexColors:true,roughness:.96,side:T.DoubleSide});
 const mesh=new T.Mesh(g,m);mesh.castShadow=mesh.receiveShadow=true;root.add(mesh);
 return {root,feet,receipt:{ribs:feet.length,triangles:F.length/3},clear(s,x,z){
  return feet.every(b=>Math.hypot(x-b.x,z-b.z)>=b.r||s.y>groundAtWalk(x,z)+5.8);
 },dispose(){g.dispose();m.dispose();}};
}
