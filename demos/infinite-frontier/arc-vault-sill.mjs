import {finishArcMasonry} from './arc-worked-stone.mjs';
import {buildSillNeedlefield} from './arc-sill-needlefield.mjs';
import {SILL_U as U,SILL_V as V,SILL_SITE as site,sillMapPin} from './arc-vault-sill-site.mjs';
export {sillMapPin};
import * as T from 'three';
import {glassCoilSeat,glassCoilLocal,GLASSCOIL} from './glasscoil-caldera.mjs';
import {groundAtWalk,hash} from './world.mjs';
const seed=941920,M=Math.PI*2;
const C=['#595a5e','#726d6a','#90897a','#585f61','#a27746','#bf9652','#506f77','#94b8ae'].map(v=>new T.Color(v));
const tol=(u,v)=>{const p=glassCoilSeat(U+u,V+v);return groundAtWalk(p.x,p.z);};
export const sillVisible=(x,z)=>Math.hypot(x-site.x,z-site.z)<1785;
const outer=[[-26,-21],[22,-24],[29,18],[-24,23]];
export function sillAllows(x,z){
 const p=glassCoilLocal(x,z),u=p.u-U,v=p.v-V;
 if((u-7)**2+(v+16)**2<5.5**2)return false;
 return !outer.some(([p,q])=>(u-p)**2+(v-q)**2<3.25**2);
}
export function sillControlNear(x,z){
 const p=glassCoilLocal(x,z);
 return Math.hypot(p.u-U-6,p.v-V+7)<11.3;
}
export function sillReviewSeat(){
 const a=glassCoilSeat(U-61,V),b=glassCoilSeat(U+23,V);
 return {...a,yaw:Math.atan2(b.x-a.x,b.z-a.z),pitch:-.036};
}
export function buildVaultSill(){
 const root=new T.Group();root.name='First Arc Survey Sill';root.position.set(site.x,0,site.z);root.rotation.y=GLASSCOIL.yaw;
 const P=[],C0=[],I=[];let setts=0,grades=0,openFrames=0,ticks=0;
 function face(a,b,c,d,m){const n=P.length/3;for(const q of [a,b,c,d]){P.push(...q);C0.push(...m.toArray());}I.push(n,n+1,n+2,n,n+2,n+3);}
 const paint=(i,j,k=0)=>C[k].clone().multiplyScalar(.81+.29*hash(i,j,seed));
 const press=(a,R,lift=0)=>{const x=R*Math.cos(a),z=R*Math.sin(a);return[x,tol(x,z)+lift,z];};
 // Eight angular courses define a real survey circle, continuously
 // supported by the native saddle, and keep the west/east route open.
 for(let i=0;i<160;i++){
  const a=i*M/160,b=(i+1)*M/160;
  for(let j=0;j<8;j++){
   const r=12.5+j*3.31,R=12.5+(j+.973)*3.31;
   face(press(a,r,.047),press(b-.0006,r,.047),press(b-.0006,R,.049),press(a,R,.049),paint(i,j,(i+j)%13===0?6:j%5===0?2:0));
   setts++;
  }
  if(Math.abs(Math.sin((a+b)*.5))>.30){
   const c=paint(i,12,1);
   face(press(a,38.8,-.1),press(b,38.8,-.1),press(b,38.8,.94),press(a,38.8,.94),c);
   face(press(a,39.3,.94),press(b,39.3,.94),press(b,38.8,.94),press(a,38.8,.94),paint(i,11,2));grades++;
  }
 }
 // Standalone arched stone brackets with angled fan brackets. They are
 // deliberately off the central pedestrian and landing lane.
 for(const [k,[u,v]] of outer.entries()){
  const b=tol(u,v)-.47,h=10.8+k*1.0,twist=k*.54;
  const foot=(a,y,w)=>[u+Math.cos(a)*w,y,v+Math.sin(a)*w];
  for(let j=0;j<10;j++){
   const y=b+h*j/10,z=b+h*(j+1)/10,w=3.15*(1-j*.030);
   for(let i=0;i<11;i++){
    const a=i*M/11+twist,d=(i+1)*M/11+twist;
    face(foot(a,y,w),foot(d,y,w),foot(d,z,w*.974),foot(a,z,w*.974),paint(i+k,j,j%7===0?4:1));openFrames++;
   }
  }
  for(let i=0;i<13;i++){
   const a=i*M/13+twist,d=(i+1)*M/13+twist;
   face(foot(a,b+h,2.13),foot(d,b+h,2.13),foot(d,b+h+.38,2.76),foot(a,b+h+.38,2.76),paint(k,i,2));
  }
 }
 const X=7,Z=-16,y=tol(X,Z)-.28,head=y+8.9;
 for(let row=0;row<7;row++)for(let i=0;i<24;i++){
  const a=i*M/24,b=(i+1)*M/24, p=(a,h,r)=>[X+Math.cos(a)*r,h,Z+Math.sin(a)*r];
  const w=2.8-.095*row,t=y+1.13*row,t1=t+1.13;
  face(p(a,t,w),p(b,t,w),p(b,t1,w-.11),p(a,t1,w-.11),paint(i,row,row===5?4:3));
 }
 const ringParts=[];
 const ringMaterial=finishArcMasonry(new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.53,metalness:.21}),{patina:.62,weather:.54});
 for(let k=0;k<3;k++){
  const start=P.length/3,startIndex=I.length;
  const tilt=.23+k*.64,yaw=.62+k*.81,a0=Math.cos(yaw),a1=Math.sin(yaw),s0=Math.sin(tilt),s1=Math.cos(tilt);
  const ring=(a,r,v)=>[X+r*(Math.cos(a)*a0+Math.sin(a)*s0*a1)+v*a1,head+r*Math.sin(a)*s1,Z+r*(Math.cos(a)*a1-Math.sin(a)*s0*a0)-v*a0];
  for(let i=0;i<96;i++){
   const a=i*M/96,b=(i+1)*M/96,w=6.6-k*1.08,d=.18+k*.024,col=paint(k,i,i%8===0?7:k===1?6:4);
   face(ring(a,w,-d),ring(b,w,-d),ring(b,w+.39,-d),ring(a,w+.39,-d),col);
   face(ring(a,w,d),ring(b,w,d),ring(b,w+.39,d),ring(a,w+.39,d),col);
   face(ring(a,w+.39,-d),ring(b,w+.39,-d),ring(b,w+.39,d),ring(a,w+.39,d),col);
   if(i%4===0){face(ring(a,w+.39,-d-.03),ring(a+.027,w+.39,-d-.03),ring(a+.027,w+.81,-d-.03),ring(a,w+.81,-d-.03),paint(i,k,5));ticks++;}
  }
  const points=P.splice(start*3),pigment=C0.splice(start*3),indices=I.splice(startIndex).map(n=>n-start);
  for(let i=0;i<points.length;i+=3){points[i]-=X;points[i+1]-=head;points[i+2]-=Z;}
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(points,3)).setAttribute('color',new T.Float32BufferAttribute(pigment,3)).setIndex(indices);
  g.computeVertexNormals();g.computeBoundingSphere();
  const m=new T.Mesh(g,ringMaterial);m.position.set(X,head,Z);m.castShadow=m.receiveShadow=true;root.add(m);ringParts.push(m);
 }
 const glowMat=new T.MeshBasicMaterial({color:'#84e5dd',transparent:true,opacity:.14,depthWrite:false});
 const beamGeo=new T.CylinderGeometry(.039,.21,18,14,1,true);
 const beam=new T.Mesh(beamGeo,glowMat);beam.position.set(X,head+7.3,Z);beam.visible=false;root.add(beam);
 let armed=false,phase=0;
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('color',new T.Float32BufferAttribute(C0,3)).setIndex(I);
 g.computeVertexNormals();g.computeBoundingSphere();
 const mat=finishArcMasonry(new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.78,metalness:.04}),{patina:.12});
 const m=new T.Mesh(g,mat);m.castShadow=m.receiveShadow=true;root.add(m);
 const field=buildSillNeedlefield();root.add(field.mesh);
 return {root,receipt:{setts,stoneSeats:grades,raisedBlocks:openFrames,surveyRings:3,azimuthTicks:ticks,...field.receipt},
  engage(immediate=false){if(armed)return false;armed=true;if(immediate)phase=1;return true;},
  tick(t,dt,x,z){
   field.mesh.visible=Math.hypot(x-site.x,z-site.z)<560;field.tick(t);
   if(armed)phase=Math.min(1,phase+Math.max(0,dt)*.32);
   for(let k=0;k<ringParts.length;k++){
    const m=ringParts[k],p=phase*phase*(3-2*phase),w=(1-p);
    m.rotation.set((.63-k*.17)*Math.PI*p+.067*Math.sin(t*.57+k)*w,
      (k-1)*1.3*p+.09*Math.sin(t*.46+k)*w,(2-k)*.54*p);
   }
   beam.visible=phase>.72;glowMat.opacity=.12*Math.max(0,(phase-.72)/.28);
  },
  state(){return {engaged:armed,phase,complete:phase>=1};},
  dispose(){field.dispose();g.dispose();mat.dispose();for(const m of ringParts)m.geometry.dispose();ringMaterial.dispose();beamGeo.dispose();glowMat.dispose();}
 };
}
