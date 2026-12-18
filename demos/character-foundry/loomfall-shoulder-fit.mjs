// Sleeveless Loomfall only: cloth anchors retain their authored seam endpoints.
// The strap rides posed shoulder skin at fractional triangle locations, not a
// frozen rest-pose crown, and the side cloth spans shallow depressions softly.
import * as T from 'three';
const smooth=T.MathUtils.smoothstep;
const mix=T.MathUtils.lerp;
export const loomfallMotionFrame=b=>b.valeRunner||b.estuaryFrame;
export function loomfallTension(t,v){
 const side=Math.abs(t);
 const arm=smooth(side,.29,.63)*(1-smooth(side,1.64,2.04));
 const active=smooth(v,.39,.54)*(1-smooth(v,.79,.91));
 return 1-.88*arm*active;
}
const lerp=(p,q,w)=>p.clone().lerp(q,w);
export function fitLoomfallStrap(bare,mesh,draft,U,V,L){
 const source=bare.geometry.attributes.position,positions=mesh.geometry.attributes.position;
 const probe=new T.Mesh(bare.geometry,new T.MeshBasicMaterial({side:T.DoubleSide}));
 const ray=new T.Raycaster(),origin=new T.Vector3(),A=new T.Vector3(),B=new T.Vector3(),C=new T.Vector3(),vtx=new T.Vector3();
 const knots=[],old=[],now=[];
 for(let j=0;j<=V;j++)for(let i=0;i<=U;i++){
  const u=i/U,v=j/V,base=new T.Vector3(...draft(u,v));
  const a=draft(u,0),b=draft(u,1),out=new T.Vector3(0,Math.sin(Math.PI*v),Math.cos(Math.PI*v));
  const fade=smooth(v,0,.147)*(1-smooth(v,.853,1));
  origin.set(base.x,mix(a[1],b[1],v)+.019*L,mix(a[2],b[2],v)*.08).addScaledVector(out,.30);
  ray.set(origin,out.clone().negate());
  const hit=fade>.00001?ray.intersectObject(probe,false)[0]:null;
  const tri=hit?.face?[hit.face.a,hit.face.b,hit.face.c]:null;
  let w=null;
  if(tri){
   A.fromBufferAttribute(source,tri[0]);B.fromBufferAttribute(source,tri[1]);C.fromBufferAttribute(source,tri[2]);
   w=T.Triangle.getBarycoord(hit.point,A,B,C,new T.Vector3());
  }
  const relief=(.00165+.00115*Math.sin(Math.PI*u)**1.5)*L;
  knots.push({base,out,fade,tri,w,relief});
  old.push(new T.Vector3(Infinity,Infinity,Infinity));now.push(new T.Vector3());
 }
 probe.material.dispose();
 const hitAt=({tri,w},p)=>{
  p.set(0,0,0);
  for(let a=0;a<3;a++)p.addScaledVector(vtx.fromBufferAttribute(source,tri[a]),w.getComponent(a));
 };
 const skin=knots.map(()=>new T.Vector3()); let frames=0;
 return ()=>{
  let moved=frames===0;
  for(let k=0;k<knots.length;k++){
   const q=knots[k];
   if(q.tri&&q.w){hitAt(q,skin[k]);if(old[k].distanceToSquared(skin[k])>4e-9)moved=true;}
  }
  if(!moved)return;frames++;
  for(let k=0;k<knots.length;k++){
   const q=knots[k];old[k].copy(skin[k]);
   now[k].copy(q.base);
   if(q.tri&&q.w)now[k].lerp(skin[k].clone().addScaledVector(q.out,q.relief),q.fade);
  }
  const refined=now.map((p,i)=>{
   const j=Math.floor(i/(U+1)),k=i%(U+1);
   if(!j||j===V||!k||k===U)return p;
   const q=knots[i],nearly=smooth(q.fade,.05,.62);
   if(!q.tri||nearly===0)return p;
   const side=lerp(now[i-1],now[i+1],.5),length=lerp(now[i-U-1],now[i+U+1],.5);
   const f=p.clone().lerp(side,.28*nearly).lerp(length,.21*nearly);
   // Smoothing cannot drive the cloth back into its underlying skin.
   const gap=f.clone().sub(skin[i]).dot(q.out),minimum=.00115*L*q.fade;
   if(gap<minimum)f.addScaledVector(q.out,minimum-gap);
   return f;
  });
  for(let i=0;i<refined.length;i++)positions.setXYZ(i,...refined[i]);
  positions.needsUpdate=true;mesh.geometry.computeVertexNormals();mesh.geometry.computeBoundingSphere();
 };
}
