import {rainwoodBridgePlantBuffer} from './rainwood-thread-route.mjs';
import {rainwoodTrailDistance} from './rainwood-trail-math.mjs';
import * as T from 'three';
import {TILE,SEED,hash,noise,renderedHeight} from './world.mjs';
import {fogrootStrength,forestPathAt} from './fogroot-field.mjs';
const C=x=>new T.Color(x),V=(a,b,c)=>new T.Vector3(a,b,c);
const eco=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.89});
function fronds(kind,detail){
 const P=[],C=[],I=[],rgb=[new T.Color('#2e6945'),new T.Color('#819050'),new T.Color('#9d9d51')];
 const add=(p,c)=>{const q=P.length/3;P.push(...p.toArray());C.push(...c.toArray());return q;};
 const fans=detail?9:5,steps=detail?10:6;
 for(let i=0;i<fans;i++){
  const a=(i+.31)*Math.PI*2/fans+(hash(i,kind,188684)-.5)*.36,L=.62+.51*hash(i,kind+1,188687),z=Math.sin(a),x=Math.cos(a);
  const height=.37+.41*hash(i,kind+2,188689);
  const at=t=>V(x*(.24*t+.73*t*t)*L,Math.sin(t*2.18)*height+.14*t,z*(.24*t+.73*t*t)*L);
  let last=null;
  for(let j=0;j<=steps;j++){
   const t=j/steps,p=at(t),w=.020*(1-.67*t),a1=V(-z*w,0,x*w);
   const col=rgb[kind].clone().multiplyScalar(.57+.42*t);
   const l=add(p.clone().add(a1),col),r=add(p.clone().sub(a1),col);
   if(last)I.push(last[0],last[1],l,last[1],r,l);
   last=[l,r];
   if(j<1||j>=steps)continue;
   const s=at(t+.74/steps),f=p.clone().lerp(s,.52);
   for(const k of [-1,1]){
    const span=(.11+.13*Math.sin(Math.PI*t))*(1.19-.71*t)*L;
    const tip=f.clone().add(V(-z*k*span+x*span*.24,.027- .26*t*span,x*k*span+z*span*.24));
    const mid=f.clone().lerp(tip,.43).add(V(0,.035,0));
    const r=[add(p,col),add(mid,rgb[kind].clone().multiplyScalar(.93+.25*t)),add(tip,rgb[kind]),add(s,col)];
    I.push(r[0],r[1],r[2],r[1],r[3],r[2]);
   }
  }
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('color', new T.Float32BufferAttribute(C,3)).setIndex(I);g.computeVertexNormals();return g;
}
const assets=[0,1,2].map(k=>[fronds(k,false),fronds(k,true)]);
export function forestFloor(cx,cz,n,ring,ground=null){
 const root=new T.Group(),N=40,rows=[[],[],[]];
 if(ring>1||fogrootStrength((cx+.5)*TILE,(cz+.5)*TILE)<.14)return {root,count:0};
 const y=ground??((x,z)=>renderedHeight(cx,cz,x,z,n));
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){
  const J=cx*N+i,K=cz*N+j,z=(cz+(j+.10+.80*hash(J,K,SEED+1733))/N)*TILE,x=(cx+(i+.11+.78*hash(J,K,SEED+1735))/N)*TILE;
  const edge=forestPathAt(x,z),f=fogrootStrength(x,z),h=y(x,z);
  if(edge<3.9||h<12||f<.17)continue;
  if(rainwoodTrailDistance(x,z)<2.87||rainwoodBridgePlantBuffer(x,z)<2.8)continue;
  const slope=Math.max(Math.abs(y(x+.81,z)-h),Math.abs(y(x,z+.81)-h));
  if(slope>.49)continue;
  const r=hash(J,K,SEED+1741),t=noise(x*.017,z*.014,SEED+1745);
  if(r>(edge<18?.84:.17)*f||t<.32)continue;
  const kind=hash(K,J,SEED+1746)>.80?2:hash(J,K,SEED+1746)>.53?0:1;
  rows[kind].push({x,z,h,s:.60+1.06*hash(J,K,SEED+1747),r:r*Math.PI*2});
 }
 const up=V(0,1,0),M=new T.Matrix4(),q=new T.Quaternion();
 let count=0;
 rows.forEach((a,k)=>{
  if(!a.length)return;
  const g=new T.InstancedMesh(assets[k][ring===0?1:0],eco,a.length);a.forEach((p,i)=>{
   q.setFromAxisAngle(up,p.r);
   M.compose(V(p.x-cx*TILE,p.h-.028,p.z-cz*TILE),q,V(p.s,p.s*.94,p.s));
   g.setMatrixAt(i,M);
  });
  g.computeBoundingSphere();g.receiveShadow=true;root.add(g);count+=a.length;
 });
 return {root,count};
}
