import * as T from 'three';
import {groundAtWalk,hash} from './world.mjs';
export const observatory={x:-151249.2,z:31972.3};
const V=(x,y,z)=>new T.Vector3(x,y,z), tau=Math.PI*2;
const stone=new T.Color('#c6b79a'), dark=new T.Color('#625c59'), bronze=new T.Color('#a87950'), glint=new T.Color('#d1ac75');
const material=new T.MeshStandardMaterial({vertexColors:true,roughness:.85,side:T.DoubleSide});
const conductor=new T.MeshStandardMaterial({vertexColors:true,roughness:.51,metalness:.58,side:T.DoubleSide});
const pillars=[], stages=[];
const h=(x,z)=>groundAtWalk(observatory.x+x,observatory.z+z);
for(let i=0;i<15;i++){
 // Four intervals flanking the western notch are left open for entry and view.
 const angle=-.84+i*.267;
 const A=V(Math.cos(angle)*23,0,Math.sin(angle)*16),B=V(Math.cos(angle+.267)*23,0,Math.sin(angle+.267)*16);
 if(i===4||i===11)continue;
 stages.push([A,B,i]);
 for(const p of [A,B])if(!pillars.some(q=>q.distanceTo(p)<.06))pillars.push(p);
}
export function ivoryObservatoryClear(x,z){
 const X=x-observatory.x,Z=z-observatory.z;
 if(Math.abs(X)>26||Math.abs(Z)>21)return true;
 if(X*X+Z*Z<2.27**2)return false;
 return !pillars.some(p=>Math.hypot(X-p.x,Z-p.z)<.89);
}
export function buildIvoryObservatory(){
 const root=new T.Group(); root.position.set(observatory.x,0,observatory.z);root.name='Sun Rooms · Ivory Gorge high rim';
 const craft=mat=>{
  const pos=[],rgb=[],norm=[];
  function face(a,b,c,t){
   const n=b.clone().sub(a).cross(c.clone().sub(a)).normalize();
   for(const x of [a,b,c]){pos.push(...x.toArray());rgb.push(...t.toArray());norm.push(...n.toArray());}
  }
  const quad=(a,b,c,d,t)=>{face(a,b,c,t);face(a,c,d,t);};
  function mesh(name){
   let G=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(pos,3)).setAttribute('normal',new T.Float32BufferAttribute(norm,3)).setAttribute('color',new T.Float32BufferAttribute(rgb,3));
   G.computeBoundingSphere();const m=new T.Mesh(G,mat);m.name=name;m.castShadow=m.receiveShadow=true;return m;
  }
  return {quad,mesh};
 };
 const wall=craft(material),metal=craft(conductor);let cutStones=0;
 for(const [j,p] of pillars.entries()){
  const G=h(p.x,p.z),layers=11;
  for(let k=0;k<layers;k++){
   const t=k/layers,base=G-.13+k*.323,cap=base+.304,r0=.63-.13*t+.028*Math.sin(k*2.5+j),
    r1=.63-.13*t+.034*Math.sin(k*2.5+j+.6);
   const q=(a,y,r)=>V(p.x+r*Math.cos(a),y,p.z+r*Math.sin(a));
   for(let n=0;n<9;n++){
    const a=n*tau/9+.027*(k%2),b=(n+1)*tau/9+.027*(k%2);
    wall.quad(q(a,base,r0),q(b,base,r0),q(b,cap,r1),q(a,cap,r1),
      stone.clone().multiplyScalar(.70+.26*hash(j+k,n,572672)));
   }
  }
 }
 for(const [A,B,j] of stages){
  const P=A.clone().lerp(B,.5),d=B.clone().sub(A),span=d.length()/2,s=d.normalize(),side=V(-s.z,0,s.x),
   seat=Math.max(h(A.x,A.z),h(B.x,B.z))+3.19;
  // Radial voussoirs give the aperture a real stone arch, not a bent box.
  const arch=(ang,r,th)=>P.clone().addScaledVector(s,Math.cos(ang)*span*r).addScaledVector(side,th)
                           .setY(seat+Math.sin(ang)*(1.27*r));
  for(let k=0;k<12;k++){
   const a=k*Math.PI/12+.007,b=(k+1)*Math.PI/12-.007;
   const off=.30+.046*Math.sin(j*.32+k*.73),R=1.19+(k===5||k===6?.08:0);
   const p=[arch(a,1,-off),arch(b,1,-off),arch(b,R,-off),arch(a,R,-off),arch(a,1,off),arch(b,1,off),arch(b,R,off),arch(a,R,off)];
   const tint=stone.clone().lerp(dark,.06+.20*hash(j,k,106127));
   wall.quad(p[0],p[1],p[2],p[3],tint);wall.quad(p[4],p[7],p[6],p[5],tint);
   wall.quad(p[0],p[4],p[5],p[1],tint.clone().multiplyScalar(.80));
   wall.quad(p[3],p[2],p[6],p[7],tint.clone().multiplyScalar(1.06));cutStones++;
  }
 }
 // Four concentric bronze tracks on the open viewing instrument. Its
 // apertures continue the wall rhythm and frame the western rim in motion.
 const G=h(0,0),center=V(0,G+3.65,0),E=V(.12,0,.993).normalize(),U=V(.36,.924,-.044).normalize(),
  N=V().crossVectors(E,U).normalize();
 const on=(r,a,width)=>center.clone().addScaledVector(E,r*Math.cos(a)).addScaledVector(U,r*Math.sin(a)).addScaledVector(N,width);
 for(const [index,r] of [1.45,1.84,2.14,2.41].entries()){
  for(let i=0;i<104;i++){
   const a=i*tau/104,b=(i+1)*tau/104,w=index===3?.068:.045;
   const color=(i%13===0?glint:bronze).clone().multiplyScalar(.84+.16*Math.sin(i*.57+index)**2);
   for(const s of [-1,1])metal.quad(on(r-w,a,s*w),on(r+w,a,s*w),on(r+w,b,s*w),on(r-w,b,s*w),color);
   for(const s of [-1,1])metal.quad(on(r+s*w,a,-w),on(r+s*w,b,-w),on(r+s*w,b,w),on(r+s*w,a,w),color);
  }
 }
 // Pedestal is open to both walking aisles; the only low solid part is
 // inside the round footprint used by the native collision function.
 for(let k=0;k<16;k++){
  const a=k*tau/16,b=(k+1)*tau/16,seat=(t,y,r)=>V(Math.cos(t)*r,G+y,Math.sin(t)*r);
  wall.quad(seat(a,-.14,2.15),seat(b,-.14,2.15),seat(b,.67,1.88),seat(a,.67,1.88),stone);
  wall.quad(seat(a,.67,1.88),seat(b,.67,1.88),seat(b,1.38,.52),seat(a,1.38,.52),dark);
  metal.quad(seat(a,1.33,.38),seat(b,1.33,.38),seat(b,2.09,.24),seat(a,2.09,.24),bronze);
 }
 const meshes=[wall.mesh('Grounded dolomite sun rooms'),metal.mesh('Bronze rings and index feet')]; root.add(...meshes);
 return {root,receipt:{skywardArches:stages.length,groundSeats:pillars.length,cutStones,bronzeRings:4,draws:2},
  dispose(){meshes.forEach(a=>a.geometry.dispose());}};
}
