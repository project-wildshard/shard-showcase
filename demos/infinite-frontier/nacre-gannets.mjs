import * as T from 'three';
import {NACRE,nacreSeat,nacreShore} from './nacre-sound-field.mjs';
const PALE=new T.Color('#ebe6d6'),WHITE=new T.Color('#f5f1dd'),INK=new T.Color('#222628'),GOLD=new T.Color('#d6a54a'),ASH=new T.Color('#a9b0a1');
const rows=[
 [-1502,nacreShore(-1502)-27,11,2.0],[-1308,nacreShore(-1308)-169,9,6.0],
 [-760,nacreShore(-760)-327,8,9.0],[-230,nacreShore(-230)-290,11,3.0],
 [865,nacreShore(865)-245,9,5.0],[1600,nacreShore(1600)-321,7,6.0]
];
const phases=rows.flatMap(([s,v,n,wind],group)=>Array.from({length:n},(_,i)=>({s,v,wind,group,i,phase:i/n*Math.PI*2,n})));
export const nacreGannetNear=(x,z)=>Math.hypot(x-NACRE.x,z-NACRE.z)<2950;
function gear(){
 const P=[],C=[],I=[];
 const vertex=(x,y,z,h)=>{P.push(x,y,z);C.push(...h.toArray());return P.length/3-1;};
 const index=(...i)=>I.push(...i);
 function geom(){const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('color',new T.Float32BufferAttribute(C,3)).setIndex(I);g.computeVertexNormals();g.computeBoundingSphere();return g;}
 return {vertex,index,geom};
}
function bodyGeo(){
 const g=gear(),K=14;
 const rings=[[-.57,.01,.017,-.026],[-.43,.094,.038,-.008],[-.16,.155,.121,-.008],[.10,.129,.116,.001],[.28,.083,.066,.021],[.41,.057,.060,.036],[.53,.033,.041,.037],[.68,.006,.010,.029]];
 for(let j=0;j<rings.length;j++)for(let i=0;i<K;i++){
  const [z,w,h,delta]=rings[j],a=i/K*Math.PI*2,k=g.vertex(w*Math.cos(a),delta+h*Math.sin(a),z,j>5?GOLD:j===0?INK:Math.sin(a)<-.39?ASH:PALE);
  if(j){const b=j*K+(i+1)%K;g.index(k-K,b-K,k,k,b-K,b);}
 }
 return g.geom();
}
function bladeGeo(outer,sign){
 const g=gear(),L=8,M=5;
 for(let j=0;j<=L;j++)for(let i=0;i<=M;i++){
  const s=j/L,t=i/M;
  const x=sign*((outer?.46:.59)*s+.012*(1-s)*Math.sin(t*4)),
   span=outer?.185*(1-s)**.69+.027:.295-.14*s,
   camber=.037*Math.sin(Math.PI*t)*(1-.60*s),
   z=(outer?.062:.116)-(outer?.18:.113)*s*s-span*(t-.18)+.021*Math.sin(t*16.5)*s*s,
   y=camber-(outer?.092:.042)*s*s-.021*t*s;
  const mask=outer?Math.max(0,(s-.34)*1.85+.11*Math.sin(i*2.3)):Math.max(0,(s-.93)*t*2.);
  const color=WHITE.clone().lerp(INK,Math.min(1,mask)).lerp(PALE,Math.abs(t-.46)*.19);
  const n=g.vertex(x,y,z,color);
  if(i&&j)g.index(n-M-2,n-1,n,n-M-2,n,n-M-1);
 }
 return g.geom();
}
export function buildNacreGannets(){
 const root=new T.Group(),count=phases.length,mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.89,side:T.DoubleSide});
 root.name='Nacre Sound · gannets';
 root.position.set(NACRE.x,0,NACRE.z);
 const mesh=[bodyGeo(),bladeGeo(false,-1),bladeGeo(false,1),bladeGeo(true,-1),bladeGeo(true,1)]
  .map(g=>new T.InstancedMesh(g,mat,count));
 for(const o of mesh){o.instanceMatrix.setUsage(T.DynamicDrawUsage);o.frustumCulled=false;root.add(o);}
 const body=new T.Object3D(),inside=new T.Object3D(),outside=new T.Object3D(),hinge=new T.Matrix4(),wingMatrix=new T.Matrix4();
 let seaDives=0,alarm=0,hue=0,clock=0;
 function point(q,t,evade){
  const v=q.phase+t*(.071+q.wind*.005)+.28*Math.sin(t*.23+q.i),a=51+4*q.i,b=39+2.4*q.i,
      s=q.s+a*Math.cos(v)+19*Math.sin(v*2+q.phase*.2),w=q.v+b*Math.sin(v)-14*Math.cos(v*2);
  const dive=Math.max(0,Math.sin(t*.24+q.i*.81+q.group*.63))**16;
  const p=nacreSeat(s,w),h=17+q.wind+2.8*Math.sin(v+.7)+1.3*Math.sin(t*.55+q.phase)+12*evade-(11+q.wind*.35)*dive;
  return {x:p.x-NACRE.x,z:p.z-NACRE.z,y:Math.max(7.9,h),dive,v};
 }
 function tick(t,x,z,alive){
  seaDives=0;alarm=0;clock=t;
  for(let i=0;i<count;i++){
   const q=phases[i],a=point(q,t,0),dist=Math.hypot(a.x+NACRE.x-x,a.z+NACRE.z-z),
       flush=alive?Math.max(0,1-dist/135):0;
   const f=point(q,t,flush*.96),g=point(q,t+.075,flush*.96);
   seaDives+=+(f.dive>.82);alarm+=+(flush>.18);
   body.position.set(f.x,f.y,f.z);
   const flap=.46*Math.sin(t*(3.4+q.wind*.101)+q.phase)*(1-f.dive*.74)+.24*flush*Math.sin(t*8.1+q.i);
   const bank=.32*Math.sin(f.v+.91)+.17*Math.sin(f.v*2+q.phase);
   body.rotation.set(-Math.atan2(g.y-f.y,Math.hypot(g.x-f.x,g.z-f.z))*.57,Math.atan2(g.x-f.x,g.z-f.z),bank,'YXZ');
   body.scale.setScalar(.84+.10*Math.cos(q.phase*9)+.08*(q.i%2));body.updateMatrix();
   mesh[0].setMatrixAt(i,body.matrix);
   for(let k=0;k<2;k++){
    const sign=k?1:-1;
    inside.position.set(sign*.081,.042,.008);inside.rotation.set(0,sign*(.12+f.dive*.95),sign*(flap-.042));
    inside.updateMatrix();hinge.multiplyMatrices(body.matrix,inside.matrix);mesh[k+1].setMatrixAt(i,hinge);
    outside.position.set(sign*.575,-.041,.005);outside.rotation.set(0,sign*(.09+f.dive*.26),sign*(flap*-.35+.14));
    outside.updateMatrix();wingMatrix.multiplyMatrices(hinge,outside.matrix);mesh[k+3].setMatrixAt(i,wingMatrix);
   }
   if(i===0)hue=flap;
  }
  for(const m of mesh)m.instanceMatrix.needsUpdate=true;
 }
 return {root,tick,receipt:{gannets:count,gannetFlocks:rows.length,gannetWingPanels:count*4},
  state(){return{seaDives,alarm,clock,wingPhase:hue};},dispose(){for(const m of mesh){m.geometry.dispose();m.dispose();}mat.dispose();}};
}

export function nacreGannetEntry(){
 const s=-1510,v=nacreShore(s)+51,a=nacreSeat(s,v),b=nacreSeat(s+18,v-86);
 return {...a,yaw:Math.atan2(b.x-a.x,b.z-a.z),pitch:.059};
}
