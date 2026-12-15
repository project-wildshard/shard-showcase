import * as T from 'three';
import {NACRE} from './nacre-sound-field.mjs';
import {nacreJettyDeck,nacreJettySeat} from './nacre-landing-jetty-field.mjs';
import {groundAtWalk,hash} from './world.mjs';
const colors=['#5b564a','#92795c','#ad9274','#75867e','#786759'].map(c=>new T.Color(c));
const random=(a,b)=>hash(a,b,769081);
export function buildNacreLandingJetty(a){
 const root=new T.Group(),O=nacreJettySeat(a,0),D=a.start-a.end,n=Math.ceil(D/.41),box=new T.BoxGeometry(1,1,1),
  peg=new T.CylinderGeometry(.5,.56,1,8),wire=new T.CylinderGeometry(.5,.5,1,6);
 root.name=a.name;root.position.set(O.x,0,O.z);root.rotation.y=NACRE.yaw;
 const surf=new T.MeshStandardMaterial({roughness:.92}),rail=new T.MeshStandardMaterial({roughness:.90});
 const trees=[],planks=[],lash=[],o=new T.Object3D(),up=new T.Vector3(0,1,0);
 const V=(x,y,z)=>new T.Vector3(x,y,z);
 const q=(d,l=0)=>{const z=nacreJettySeat(a,d,l);return groundAtWalk(z.x,z.z);};
 const tint=(i,j)=>colors[i%colors.length].clone().multiplyScalar(.78+.39*random(i,j));
 function bar(ar,p,r,d,w,c){
  const v=r.clone().sub(p);if(v.length()<.018)return;
  ar.push({p:p.clone().lerp(r,.5),size:V(d,v.length(),w),rot:new T.Quaternion().setFromUnitVectors(up,v.normalize()),c});
 }
 for(let j=0;j<n;j++){
  const d=a.end+D*(j+.5)/n,fullWidth=a.w*2+(d<a.end+21?.22:0);
  planks.push({p:V(0,nacreJettyDeck(a,d)-.117,d),size:V(fullWidth-.04*random(j,3),.234,D/n-.012),rot:new T.Quaternion(),c:tint(1+(j%4===3),j)});
 }
 for(let j=0;j<Math.ceil(D/6.0);j++){
  const d=a.end+2.2+j*6.0;if(d>a.start-3.7)break;
  const y=nacreJettyDeck(a,d);
  for(const s of [-1,1]){
   const x=s*(a.w-.17),y0=Math.min(q(d,x),y)-.19;
   bar(trees,V(x,y0,d),V(x,y+1.14,d),.34,.36,tint(0,2*j+s));
   bar(planks,V(x,y-.52,d),V(s*(a.w-.81),y-.16,Math.min(a.start,d+2.74)),.22,.21,tint(1,j));
   const tail=d+6.0;
   if(tail<a.start-9&&d>a.end+5){
    let p=V(x,y+1.08,d);
    for(let k=1;k<=5;k++){
     const f=k/5,z=d+(tail-d)*f,r=V(x,nacreJettyDeck(a,z)+1.08-.16*Math.sin(f*Math.PI),z);
     bar(lash,p,r,.056,.056,tint(4,j));p=r;
    }
   }
  }
  bar(planks,V(-a.w,y-.28,d),V(a.w,y-.28,d),.32,.25,tint(0,j));
 }
 for(const d of [a.end+10,a.end+25])for(const x of [-a.w+.25,a.w-.25]){
  const y=nacreJettyDeck(a,d);
  bar(trees,V(x,y-.64,d),V(x,y+3.31,d),.24,.22,tint(0,1));
  bar(trees,V(x,y+3.31,d),V(x*.62,y+3.62,d),.18,.18,tint(1,11));
 }
 for(let j=0;j<35;j++)for(const s of [-1,1]){
  const d=a.end+9.4+j*.481,side=s*a.w*.47,rot=new T.Quaternion().setFromAxisAngle(V(0,0,1),s*-.164);
  planks.push({p:V(side,12.40,d),size:V(a.w+1.38,.115,.52),rot,c:tint(3,j)});
 }
 function mesh(g,m,a){
  const out=new T.InstancedMesh(g,m,a.length);
  a.forEach(({p,size,rot,c},i)=>{o.position.copy(p);o.scale.copy(size);o.quaternion.copy(rot);o.updateMatrix();out.setMatrixAt(i,o.matrix);out.setColorAt(i,c);});
  out.castShadow=out.receiveShadow=true;out.computeBoundingSphere();root.add(out);return out;
 }
 const all=[mesh(box,surf,planks),mesh(peg,surf,trees),mesh(wire,rail,lash)];
 return {root,receipt:{id:a.id,length:D,boards:n,supports:trees.length,drawCalls:all.length},
  dispose(){for(const o of all)o.dispose();for(const x of [box,peg,wire,surf,rail])x.dispose();}};
}
