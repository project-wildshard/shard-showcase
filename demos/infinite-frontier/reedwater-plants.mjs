import * as T from 'three';
import {WATER,SEED,hash,noise,groundAtWalk} from './world.mjs';
import {onRookery,rookeryWidth,reedwaterEnd} from './reedwater-crossing.mjs';
const waterGreen=[new T.Color('#476846'),new T.Color('#5c864e'),new T.Color('#637e48'),new T.Color('#8b9158')];
const mud=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.92});
const V=(x,y,z)=>new T.Vector3(x,y,z);
function draw(kind){
 const P=[],C=[],I=[],k=(p,t)=>{const x=P.length/3;P.push(...p.toArray());C.push(...t.toArray());return x;};
 if(kind===0){
  for(let j=0;j<12;j++){
   const a=hash(j,7341,SEED+2459)*Math.PI*2,u=Math.cos(a),v=Math.sin(a),
     h=.54+1.22*hash(j,28,SEED+2461),spread=.24+.58*hash(j,33,SEED+2463),w=.038+.044*hash(j,35,SEED+2465),t=waterGreen[j%4];
   const root=V(u*spread*.46,-.03,v*spread*.46),p=root.clone().add(V(u*.17,h*.71,v*.17)),up=p.clone().add(V(u*spread*.59,h*.25,v*spread*.59));
   const a0=k(root.clone().add(V(-v*w,0,u*w)),t.clone().multiplyScalar(.74)),b0=k(root.clone().add(V(v*w,0,-u*w)),t);
   const a1=k(p.clone().add(V(-v*w*.57,0,u*w*.57)),t),b1=k(p.clone().add(V(v*w*.57,0,-u*w*.57)),t.clone().multiplyScalar(1.07)),end=k(up,t.clone().multiplyScalar(1.16));
   I.push(a0,b0,a1,b0,b1,a1,a1,b1,end);
  }
 }else{
  const t=waterGreen[1].clone().multiplyScalar(.78),edge=waterGreen[0],center=k(V(0,.042,0),t);
  const ring=[];
  for(let i=0;i<19;i++){
   const a=i/19*Math.PI*2,r=.82+.18*hash(i,kind,SEED+2469),fork=i===4?.08:i===5?.44:1.;
   ring.push(k(V(r*fork*Math.sin(a),Math.sin(a*3.17)*.032,r*fork*Math.cos(a)),i%2?t:edge));
  }
  for(let i=0;i<ring.length;i++)I.push(center,ring[i],ring[(i+1)%ring.length]);
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('color',new T.Float32BufferAttribute(C,3)).setIndex(I);g.computeVertexNormals();return g;
}
export function growReedwaterBanks(){
 const root=new T.Group(),seeds=[[],[]],N=58,M=69;
 for(let j=0;j<M;j++)for(let i=0;i<N;i++){
  const u=(i+.16+.68*hash(i,j,SEED+2471))/N*352-176,v=(j+.12+.73*hash(i,j,SEED+2473))/M*407-62;
  if(v>-12&&v<reedwaterEnd+2&&Math.abs(u)<rookeryWidth(v)+1.12)continue;
  const k=onRookery(u,v),bed=groundAtWalk(k.x,k.z),cell=noise(u*.061,v*.0341,SEED+2477);
  if(bed<WATER-2.8||bed>WATER+1.4||cell<.32)continue;
  const plant=hash(i,j,SEED+2484),angle=hash(i,j,SEED+2483)*Math.PI*2;
  if(bed>WATER-1.50&&plant<cell*.93){
   seeds[0].push({u,v,y:bed-.06,s:.56+.75*plant,h:1.06+Math.max(0,WATER-bed)*.81,r:angle});
  }else if(bed<WATER-.18&&plant>cell+.10){
   seeds[1].push({u,v,y:WATER+.016,s:.29+.51*plant,h:.79,r:angle});
  }
 }
 const mat=new T.Matrix4(),q=new T.Quaternion(),up=V(0,1,0);
 for(const [i,r] of seeds.entries()){
  const m=new T.InstancedMesh(draw(i),mud,r.length);m.receiveShadow=true;
  r.forEach((a,j)=>{q.setFromAxisAngle(up,a.r);mat.compose(V(a.u,a.y,a.v),q,V(a.s,a.h,a.s));m.setMatrixAt(j,mat);});
  m.computeBoundingSphere();root.add(m);
 }
 return {root,counts:seeds.map(a=>a.length)};
}
