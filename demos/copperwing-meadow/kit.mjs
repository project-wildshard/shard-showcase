import * as T from 'three';
const V=(x,y,z)=>new T.Vector3(x,y,z), C=t=>new T.Color(t);
export function rng(seed){let s=seed>>>0;return ()=>((s=(Math.imul(1664525,s)+1013904223)>>>0)/4294967296);}
export const straw=new T.MeshStandardMaterial({name:'Leaf tissue • olive, silver, straw',vertexColors:true,side:T.DoubleSide,roughness:.88});
export const stone=new T.MeshStandardMaterial({name:'Exposed slate with quartz and moss bands',vertexColors:true,roughness:.96});
function mesh(name,pos,col,index,material){
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.setIndex(index);g.computeVertexNormals();
 const o=new T.Mesh(g,material);o.name=name;o.receiveShadow=true;o.castShadow=true;return o;
}
function builder(){
 const p=[],c=[],ix=[];
 return {p,c,ix,push(o,col){const i=p.length/3;p.push(...o.toArray());c.push(col.r,col.g,col.b);return i;},tri(a,b,c){ix.push(a,b,c);},quad(a,b,c,d){ix.push(a,b,c,a,c,d);},mesh:(n,m)=>mesh(n,p,c,ix,m)};
}
const greens=[0x33472d,0x54633b,0x717d4e,0x8b8e57,0xb5a975,0x909675].map(C), ochre=[0x776443,0xbba477,0xe3c890].map(C);
export function foliage(type=0,seed=23,count=1){
 const a=builder(),r=rng(seed);
 for(let v=0;v<count;v++){
  const sub=count>1?.225:0, angle0=r()*6.283, radius=Math.sqrt(r())*sub;
  const root=V(Math.cos(angle0)*radius,-.009,Math.sin(angle0)*radius);
  for(let i=0;i<19;i++){
   const yaw=r()*6.283, dv=V(Math.cos(yaw),0,Math.sin(yaw)), axis=V(-dv.z,0,dv.x), hr=.18+r()*.40+(type===1?.12:0);
   const length=hr*(.86+r()*.25), curvature=(.28+r()*.43)*hr, w=.015+r()*.024, off=dv.clone().multiplyScalar(.012+r()*.12).add(root), a0=greens[Math.floor(r()*greens.length)];
   const rows=[];
   for(let j=0;j<=5;j++){
    const t=j/5, point=off.clone().addScaledVector(dv,curvature*t*t);point.y+=length*(t-.31*t*t*t);
    const spread=w*(.56+.86*Math.sin(t*Math.PI))*(1-t)**.50+.0006;
    const color=a0.clone().lerp(greens[type===2?5:4],t*t*.58).multiplyScalar(.73+.27*t);
    rows.push([a.push(point.clone().addScaledVector(axis,-spread),color.clone().multiplyScalar(.78)),a.push(point.clone().add(V(0,spread*.24,0)),color),a.push(point.clone().addScaledVector(axis,spread),color.clone().multiplyScalar(.87))]);
   }
   for(let j=0;j<5;j++){const [l,m,rr]=rows[j],[u,n,v]=rows[j+1];a.quad(l,u,n,m);a.quad(m,n,v,rr);}
  }
  if(type!==0){
   const ny=type===1?4:2;
   for(let i=0;i<ny;i++){
    const yaw=r()*6.283,d=V(Math.cos(yaw),0,Math.sin(yaw)),offset=root.clone().addScaledVector(d,.055+r()*.11);
    const h=.52+r()*.51,max=.09+r()*.095,stalk=[];
    for(let j=0;j<=5;j++){
     const t=j/5,p=offset.clone().addScaledVector(d,max*t*t).add(V(0,h*t,0)),ring=[];
     for(let k=0;k<4;k++){const p2=p.clone().add(V(Math.cos(k*Math.PI/2)*.0045*(1-t*.60),0,Math.sin(k*Math.PI/2)*.0045*(1-t*.6)));ring.push(a.push(p2,ochre[0].clone().lerp(ochre[1],t)));}
     stalk.push(ring);
    }
    for(let j=0;j<5;j++)for(let k=0;k<4;k++)a.quad(stalk[j][k],stalk[j][(k+1)%4],stalk[j+1][(k+1)%4],stalk[j+1][k]);
    for(let j=0;j<(type===1?12:8);j++){
     const t=j/11,q=offset.clone().addScaledVector(d,max*(.71+t*.29)).add(V(0,h*(.80+t*.18),0));
     const az=j*2.399+ yaw,ax=V(Math.cos(az),.49,Math.sin(az)),rad=(.046+(1-t)*.025)*(type===1?1:.72),tip=q.clone().addScaledVector(ax,rad);
     const side=V(-Math.sin(az),0,Math.cos(az)).multiplyScalar(.008+(1-t)*.008);
     const x=a.push(q,ochre[0]), y=a.push(q.clone().lerp(tip,.42).add(side),ochre[1]),w=a.push(q.clone().lerp(tip,.48).sub(side),ochre[1]), k=a.push(tip,ochre[2]);a.quad(x,y,k,w);
    }
   }
  }
 }
 return a.mesh(['Low pasture fescue','Gold dry seedheads','Silver-green verge grass'][type],straw);
}
const grays=[0x3e443d,0x64695b,0x7c8070,0xaaa68b,0x959483,0x64764a].map(C);
export function shelves(){
 const build=builder(),random=rng(11861);
 function piece(x,y,z,rx,rz,h,roll,seq){
  const n=11,phase=random()*6.283,rings=[],center=[];
  for(let i=0;i<n;i++)center.push(.84+random()*.26+.05*Math.sin(i*2.2+seq));
  for(const [j,[rv,sy]] of [[.96,-.086],[1,.088],[.984,.152],[.962,.186],[.97,.271],[.956,.312],[.91,.344],[.83,.414],[.69,.505],[.33,.565]].entries()){
   const rr=[];
   for(let i=0;i<n;i++){
    const az=i*Math.PI*2/n+phase, R=center[i]*rv*(.98+.06*random()),px=R*rx*Math.cos(az),pz=R*rz*Math.sin(az),xx=px*Math.cos(roll)-pz*Math.sin(roll),zz=px*Math.sin(roll)+pz*Math.cos(roll);
    const yy=y+h*(sy+.017*Math.cos(az*4+seq)+.013*random())+xx*.10-zz*.12;
    const f=j===3?3:j===5?0:j===6?4:(j>7&&zz<.01&&i%4<3)?5:1+(i%3===0?1:0),color=grays[f].clone().multiplyScalar(.91+random()*.15);
    rr.push(build.push(V(xx+x,yy,zz+z),color));
   }
   rings.push(rr);
  }
  for(let j=0;j<rings.length-1;j++)for(let i=0;i<n;i++)build.quad(rings[j][i],rings[j+1][i],rings[j+1][(i+1)%n],rings[j][(i+1)%n]);
  const tip=build.push(V(x+(random()-.5)*.14,y+h*.62,z),grays[3]);for(let i=0;i<n;i++)build.tri(tip,rings.at(-1)[(i+1)%n],rings.at(-1)[i]);
 }
 for(const [i,q] of [[-.94,-.09,.33,.72,.39,.77,.28],[.04,0,.03,.83,.54,1.04,.38],[1.01,-.08,-.30,.57,.45,.61,.56],[-.33,.13,-.31,.76,.35,1.11,.48],[.54,.014,-.71,.53,.39,.79,.57],[-1.52,-.02,-.11,.29,.27,.40,-.41],[1.33,-.02,.10,.27,.26,.39,.76],[.19,-.017,.48,.28,.34,.39,.17]].entries())piece(...q,i);
 const m=build.mesh('Laminated West verge slate',stone);
 // Triangles retain fine planar changes, not cubes or uniform round stones.
 m.material.flatShading=true;m.material.side=T.DoubleSide;return m;
}
