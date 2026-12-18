import * as T from 'three';
export const GARNET_NECK_CUT=-.105;
const cut=GARNET_NECK_CUT,center=-.037,TAU=Math.PI*2;
const angle=(x,z)=>.5+Math.atan2(x,z-center)/TAU;

// Clip the original BIND neck exactly once. Each new edge remembers how to
// reconstruct its intersection from the two original, pose-updated vertices.
export function clipGarnetNeck(source){
 const ps=source.attributes.position,ns=source.attributes.normal,uv=source.attributes.headAtlas,ix=source.index.array;
 const ids=[],bindings=[],originals=new Map(),edges=new Map(),rings=[];
 const original=k=>{if(!originals.has(k)){originals.set(k,bindings.length);bindings.push([k,k,0]);}return originals.get(k);};
 const edge=(l,r)=>{const a=Math.min(l,r),b=Math.max(l,r),key=a*ps.count+b;
  if(!edges.has(key)){const t=(cut-ps.getY(a))/(ps.getY(b)-ps.getY(a)),id=bindings.length,x=T.MathUtils.lerp(ps.getX(a),ps.getX(b),t),z=T.MathUtils.lerp(ps.getZ(a),ps.getZ(b),t);
   edges.set(key,id);bindings.push([a,b,t]);rings.push({id,u:angle(x,z),x,z});}return edges.get(key);};
 for(let k=0;k<ix.length;k+=3){
  const tri=[ix[k],ix[k+1],ix[k+2]],poly=[];
  for(let i=0;i<3;i++){const a=tri[i],b=tri[(i+1)%3],inA=ps.getY(a)<=cut,inB=ps.getY(b)<=cut;
   if(inA)poly.push(original(a));if(inA!==inB)poly.push(edge(a,b));}
  for(let i=1;i<poly.length-1;i++)ids.push(poly[0],poly[i],poly[i+1]);
 }
 rings.sort((a,b)=>a.u-b.u);
 const pos=new T.Float32BufferAttribute(new Float32Array(3*bindings.length),3),norm=new T.Float32BufferAttribute(new Float32Array(3*bindings.length),3),atlas=new T.Float32BufferAttribute(new Float32Array(3*bindings.length),3);
 const geometry=new T.BufferGeometry().setAttribute('position',pos).setAttribute('normal',norm).setAttribute('headAtlas',atlas).setIndex(ids);
 const a=new T.Vector3(),b=new T.Vector3(),v=new T.Vector3();
 for(let i=0;i<bindings.length;i++){const [l,r,t]=bindings[i];a.fromBufferAttribute(uv,l).lerp(b.fromBufferAttribute(uv,r),t);atlas.setXYZ(i,a.x,a.y,a.z);}
 let revision=-1,normalRevision=-1;
 function update(){
  if(ps.version===revision&&ns.version===normalRevision)return false;
  revision=ps.version;normalRevision=ns.version;
  for(let i=0;i<bindings.length;i++){const [l,r,t]=bindings[i];a.fromBufferAttribute(ps,l).lerp(b.fromBufferAttribute(ps,r),t);pos.setXYZ(i,a.x,a.y,a.z);a.fromBufferAttribute(ns,l).lerp(b.fromBufferAttribute(ns,r),t).normalize();norm.setXYZ(i,a.x,a.y,a.z);}
  pos.needsUpdate=true;norm.needsUpdate=true;return true;
 }
 function bind(u){
  u=u===1?0:u;const n=rings.length;
  let k=rings.findIndex(p=>p.u>=u);if(k<0)k=0;
  const a=rings[(k+n-1)%n],b=rings[k],dx=Math.sin((u-.5)*TAU),dz=Math.cos((u-.5)*TAU),ax=a.x,az=a.z-center,ex=b.x-a.x,ez=b.z-a.z;
  const t=T.MathUtils.clamp((az*dx-ax*dz)/(ex*dz-ez*dx),0,1);
  return [a.id,b.id,t];
 }
 function sample([l,r,t],P,N){
  P.fromBufferAttribute(pos,l).lerp(v.fromBufferAttribute(pos,r),t);
  if(N)N.fromBufferAttribute(norm,l).lerp(v.fromBufferAttribute(norm,r),t).normalize();
  return P;
 }
 update();geometry.computeBoundingSphere();
 return {geometry,rings,bind,sample,update};
}
