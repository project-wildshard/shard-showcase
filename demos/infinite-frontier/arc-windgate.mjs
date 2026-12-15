import {finishArcMasonry} from './arc-worked-stone.mjs';
import * as T from 'three';
import {glassCoilSeat,glassCoilLocal,GLASSCOIL} from './glasscoil-caldera.mjs';
import {groundAtWalk,hash} from './world.mjs';
const aU=19912,aV=5791,site=glassCoilSeat(aU,aV),seed=92643;
const palette=['#5a514a','#716453','#986f4a','#855e34','#c18e49','#535e5b'].map(a=>new T.Color(a));
const terrain=(u,v)=>{const a=glassCoilSeat(aU+u,aV+v);return groundAtWalk(a.x,a.z);};
export const windGateVisible=(x,z)=>Math.hypot(site.x-x,site.z-z)<1380;
export function windGateSeat(){
 const p=glassCoilSeat(aU-65,aV),q=glassCoilSeat(aU+28,aV);
 return {...p,yaw:Math.atan2(q.x-p.x,q.z-p.z),pitch:.035};
}
export function windGateClear(x,z){
 const p=glassCoilLocal(x,z),u=p.u-aU,v=p.v-aV;
 return ![-39,0,41].some(x=>Math.abs(u-x)<4.7&&Math.abs(Math.abs(v)-11.7)<8.05);
}
export function buildWindGate(){
 const root=new T.Group();root.position.set(site.x,0,site.z);root.rotation.y=GLASSCOIL.yaw;
 root.name='Cinderway Saddle · three windcut arches';
 const p=[],c=[],ix=[];let voussoir=0,piers=0,louvres=0;
 function face(a,b,d,e,pigment){
  const k=p.length/3;
  for(const v of [a,b,d,e]){p.push(...v);c.push(...pigment.toArray());}
  ix.push(k,k+1,k+2,k,k+2,k+3);
 }
 const shade=(i,j,k=0)=>palette[k].clone().multiplyScalar(.76+.31*hash(i,j,seed+2));
 const paintMortar=(a,b)=>shade(a,b,0).multiplyScalar(.71);
 for(const [id,u] of [-39,0,41].entries()){
  const width=8.6+id*.46,rise=10.5+id*1.2,depth=2.7+id*.35;
  const spring=Math.max(terrain(u,-11.7),terrain(u,11.7))+5.34;
  // Supporting irregular, tapering dressed-basalt blocks independently
  // seat to both banks. The axial walk stays outside both pillar feet.
  for(const side of [-1,1]){
   const v=11.7*side,base=terrain(u,v)-.42;
   for(let row=0;row<13;row++){
    const y=base+(spring-base)*row/13,z=base+(spring-base)*(row+1)/13,
      w=depth+1.64*(1-row/14),cut=.11*Math.sin(row*1.42+id);
    for(let k=0;k<10;k++){
     const phi=k*Math.PI/5+.034*(row%2),theta=(k+1)*Math.PI/5+.034*(row%2);
     const q=(t,H,f)=>[u+Math.cos(t)*(w+cut)*f,H,v+Math.sin(t)*w*.79*f];
     face(q(phi,y,1),q(theta,y,1),q(theta,z,.993),q(phi,z,.993),shade(k+row,id,row%7===0?2:0));
    }
   }
   const v0=side*width,lo=Math.min(v0-.9,v-1.18),hi=Math.max(v0+.9,v+1.18);
   const t0=spring-.37,t1=spring+.54,left=u-depth-1.15,right=u+depth+1.15;
   for(const k of [lo,hi])face([left,t0,k],[right,t0,k],[right,t1,k],[left,t1,k],shade(id,26,2));
   for(const k of [left,right])face([k,t0,lo],[k,t0,hi],[k,t1,hi],[k,t1,lo],shade(id,26,1));
   face([left,t1,lo],[left,t1,hi],[right,t1,hi],[right,t1,lo],shade(id,27,1));
   piers++;
  }
  const X=(t,r,s)=>[u+s,spring+Math.sin(t)*rise*r,Math.cos(t)*width*r];
  for(let j=0;j<55;j++){
   const a=j*Math.PI/55+.0018,b=(j+1)*Math.PI/55-.0018,thick=1.21+.025*Math.cos(j*.37);
   const color=shade(j,id,j%9===0?2:1);
   const mortar=paintMortar(j,id);
   face(X(j*Math.PI/55,1.025,-depth+.046),X((j+1)*Math.PI/55,1.025,-depth+.046),X((j+1)*Math.PI/55,thick-.015,-depth+.046),X(j*Math.PI/55,thick-.015,-depth+.046),mortar);
   face(X(j*Math.PI/55,thick-.015,depth-.046),X((j+1)*Math.PI/55,thick-.015,depth-.046),X((j+1)*Math.PI/55,1.025,depth-.046),X(j*Math.PI/55,1.025,depth-.046),mortar);
   for(const s of [-depth,depth]){
    face(X(a,1,s),X(b,1,s),X(b,thick,s),X(a,thick,s),color);
   }
   face(X(a,1,-depth),X(b,1,-depth),X(b,1,depth),X(a,1,depth),color.clone().multiplyScalar(.72));
   face(X(a,thick,-depth),X(b,thick,-depth),X(b,thick,depth),X(a,thick,depth),color.clone().multiplyScalar(1.07));
   voussoir++;
  }
  // Oxidized bronze wind baffles hang above standing height; no
  // pseudo-collider or obstruction is placed in the walking axis.
  for(let j=0;j<6;j++){
   const v=(j-2.5)*1.6,top=spring+rise*Math.sqrt(1-(v/width)**2)-.61;
   const dy=2.02+.35*Math.sin(j*1.29+.4*id),angle=Math.sin(j*.81+id)*.29;
   const pt=(x,y,d)=>[u+x,y,v+d];
   face(pt(-.7,top,-.37),pt(.7,top,-.37),pt(.7+angle,top-dy,.32),pt(-.7+angle,top-dy,.32),shade(j,id,3));
   for(let k=0;k<4;k++){
    const x=-.55+k*.37;
    face(pt(x,top-.1,-.343),pt(x+.055,top-.1,-.343),pt(x+.055+angle,top-dy+.1,.29),pt(x+angle,top-dy+.1,.29),shade(k,j,4));
   }
   louvres++;
  }
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)).setAttribute('color',new T.Float32BufferAttribute(c,3)).setIndex(ix);
 g.computeVertexNormals();g.computeBoundingSphere();
 const mat=finishArcMasonry(new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.85}),{patina:.20});
 const m=new T.Mesh(g,mat);m.castShadow=m.receiveShadow=true;root.add(m);
 return {root,receipt:{arches:3,piers,stoneSlices:voussoir,bronzeLouvres:louvres},dispose(){g.dispose();mat.dispose();}};
}
