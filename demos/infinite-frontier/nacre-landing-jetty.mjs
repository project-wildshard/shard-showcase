import * as T from 'three';
import {NACRE} from './nacre-sound-field.mjs';
import {nacreJettyDeck,nacreJettySeat} from './nacre-landing-jetty-field.mjs';
import {groundAtWalk,hash} from './world.mjs';
const colors=['#5b564a','#92795c','#ad9274','#75867e','#786759'].map(c=>new T.Color(c));
const random=(a,b)=>hash(a,b,769081);
export function buildNacreLandingJetty(a){
 const root=new T.Group(),O=nacreJettySeat(a,0),D=a.start-a.end,n=Math.ceil(D/.41),box=new T.BoxGeometry(1,1,1),
  peg=new T.CylinderGeometry(.5,.56,1,8),wire=new T.CylinderGeometry(.5,.5,1,6);
 root.name=a.name;root.position.set(O.x,0,O.z);root.rotation.y=NACRE.yaw+(a.axis===-1?Math.PI:0);
 const surf=new T.MeshStandardMaterial({roughness:.92}),rail=new T.MeshStandardMaterial({roughness:.90});
 const copper=new T.MeshStandardMaterial({roughness:.68,metalness:.24,side:T.DoubleSide,vertexColors:true});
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
 // The roof is a roll-formed copper shell, not a row of boards. Its
 // bowed profile and flared corners are shared by skin, ribs and gutters.
 const z0=a.end+8.6,z1=a.end+26.5,xEdge=a.w+.74,bays=28,ribs=20;
 const roof=(u,z)=>V(u*xEdge,11.79+1.02*(1-u*u)+.27*Math.pow(Math.abs(u),5)
   +.16*Math.pow(Math.abs((2*z-z0-z1)/(z1-z0)),4)*Math.abs(u)**2,z);
 const gverts=[],gcols=[],gidx=[];
 const green=['#315a4b','#417262','#608477','#305c57','#7a8f6c'].map(c=>new T.Color(c));
 for(let j=0;j<bays;j++){
  const za=z0+(z1-z0)*j/bays,zb=z0+(z1-z0)*(j+1)/bays;
  for(let k=0;k<ribs;k++){
   const ua=2*k/ribs-1,ub=2*(k+1)/ribs-1,base=gverts.length/3;
   for(const [u,z,edge] of [[ua,za,0],[ub,za,0],[ub,zb,1],[ua,zb,1]]){
    const v=roof(u,z);
    gverts.push(v.x,v.y,v.z);
    const c=green[(j+Math.round(random(j,35)*5))%green.length].clone()
     .lerp(green[4],Math.abs(u)**5*.32).multiplyScalar(.80+.15*random(j,83)+.14*edge);
    gcols.push(c.r,c.g,c.b);
   }
   gidx.push(base,base+2,base+1,base,base+3,base+2);
  }
  let before=roof(-1,za).add(V(0,.025,0));
  for(let k=1;k<=ribs;k++){
   const after=roof(2*k/ribs-1,za).add(V(0,.025,0));
   bar(lash,before,after,.044,.045,green[1]);before=after;
  }
 }
 for(const dir of [-1,1]){
  for(let j=0;j<10;j++){
   const f=j/10,b=(j+1)/10;
   bar(lash,roof(dir,z0+(z1-z0)*f),roof(dir,z0+(z1-z0)*b),.101,.095,green[0]);
  }
  for(const d of [z0+.93,(z0+z1)*.5,z1-.82]){
   const x=dir*(a.w-.27),y=nacreJettyDeck(a,d),top=roof(x/xEdge,d).y-.08;
   bar(trees,V(x,y-.31,d),V(x,top,d),.25,.23,tint(0,1));
   for(const sign of [-1,1]){
    bar(planks,V(x,y+2.25,d),V(x,top-.14,d+sign*.89),.113,.13,tint(1,11));
   }
   bar(planks,V(x,top-.61,d),V(x*.66,roof(x*.66/xEdge,d).y-.18,d),.166,.17,tint(0,3));
  }
 }
 for(const d of [z0+.93,(z0+z1)*.5,z1-.82]){
  let before=roof(-.98,d).add(V(0,-.108,0));
  for(let k=1;k<=ribs;k++){
   const after=roof(-.98+1.96*k/ribs,d).add(V(0,-.108,0));
   bar(planks,before,after,.135,.146,tint(0,k));before=after;
  }
 }
 const shell=new T.BufferGeometry();
 shell.setAttribute('position',new T.Float32BufferAttribute(gverts,3));
 shell.setAttribute('color',new T.Float32BufferAttribute(gcols,3));
 shell.setIndex(gidx);shell.computeVertexNormals();
 const canopy=new T.Mesh(shell,copper);canopy.castShadow=canopy.receiveShadow=true;root.add(canopy);
 function mesh(g,m,a){
  const out=new T.InstancedMesh(g,m,a.length);
  a.forEach(({p,size,rot,c},i)=>{o.position.copy(p);o.scale.copy(size);o.quaternion.copy(rot);o.updateMatrix();out.setMatrixAt(i,o.matrix);out.setColorAt(i,c);});
  out.castShadow=out.receiveShadow=true;out.computeBoundingSphere();root.add(out);return out;
 }
 const all=[mesh(box,surf,planks),mesh(peg,surf,trees),mesh(wire,rail,lash)];
 return {root,receipt:{id:a.id,length:D,boards:n,supports:trees.length,copperBays:bays,roofClearSpan:2*xEdge,drawCalls:all.length+1},
  dispose(){for(const o of all)o.dispose();for(const x of [box,peg,wire,surf,rail,shell,copper])x.dispose();}};
}
