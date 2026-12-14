import * as T from 'three';
import {refugeWorld,refugeDeckFloor} from './skyrime-refuge-field.mjs';
import {groundAtWalk,hash} from './world.mjs';
const V=(x,y,z)=>new T.Vector3(x,y,z),C=x=>new T.Color(x);
const cedar=C('#725c4b'),smoke=C('#3d453e'),stone=C('#7d8685'),lightStone=C('#aaaeb2'),glass=C('#d39c61'),roof=C('#535c65'),frost=C('#c1d0d1');
const mat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.88}),windowMat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.45,emissive:'#a66e37',emissiveIntensity:.53});
function meshBuffer(){
 const P=[],N=[],F=[],RGB=[];
 function tri(a,b,c,h){
  const g=b.clone().sub(a).cross(c.clone().sub(a)).normalize(),i=P.length/3;
  for(const v of [a,b,c]){P.push(...v.toArray());N.push(...g.toArray());RGB.push(...h.toArray());}F.push(i,i+1,i+2);
 }
 const quad=(a,b,c,d,h)=>{tri(a,b,c,h);tri(a,c,d,h);};
 function box(x,y,z,w,h,d,m){
  const a=[V(x-w/2,y,z-d/2),V(x+w/2,y,z-d/2),V(x+w/2,y,z+d/2),V(x-w/2,y,z+d/2)],
   b=a.map(p=>p.clone().add(V(0,h,0)));
  for(let i=0;i<4;i++)quad(a[i],a[(i+1)%4],b[(i+1)%4],b[i],m.clone().multiplyScalar(.89+.06*i));
  quad(b[0],b[1],b[2],b[3],m);
 }
 function bake(n,m){
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('normal',new T.Float32BufferAttribute(N,3))
   .setAttribute('color',new T.Float32BufferAttribute(RGB,3)).setIndex(F);g.computeBoundingSphere();const a=new T.Mesh(g,m);a.name=n;a.castShadow=a.receiveShadow=true;return a;
 }
 return {quad,box,bake};
}
export function buildSkyrimeRefuge(a){
 const root=new T.Group();root.position.set(a.x,0,a.z);root.rotation.y=a.yaw;root.name='Skyrime Morainelight Refuge';
 const B=meshBuffer(),G=meshBuffer(),Y=a.floor,R=Y+3.8;
 const terrain=(u,v)=>{const q=refugeWorld(a,u,v);return groundAtWalk(q.x,q.z);};
 for(let j=0;j<24;j++){
  const z=-a.l+(j+.5)*2*a.l/24;
  B.box(0,Y-.103,z,a.w*2.04,.107,2*a.l/24-.019,cedar.clone().multiplyScalar(.81+.23*hash(j,1,754322)));
 }
 for(let j=0;j<12;j++){
  const b=-a.l-4+j/3,c=b+1/3.05,q=refugeWorld(a,0,b),r=refugeWorld(a,0,c),by=refugeDeckFloor(a,q.x,q.z,terrain(0,b),Y),ey=refugeDeckFloor(a,r.x,r.z,terrain(0,c),Y);
  B.quad(V(-1.68,by,b),V(1.68,by,b),V(1.68,ey,c),V(-1.68,ey,c),cedar);
 }
 for(const s of [-1,1]){
  for(let j=0;j<21;j++){
   const z=-a.l+(j+.5)*2*a.l/21,x=s*(a.w-.06),bottom=terrain(x,z)-.15;
   B.box(x,bottom,z,.37,Y-bottom+.43,.453,stone.clone().lerp(lightStone,hash(j,s,932525)*.55));
   for(let k=0;k<9;k++){
    if(j>=7&&j<=12&&k>=3&&k<=6)continue;
    B.box(x,Y+.39+k*.316,z,.196,.303,.459,cedar.clone().multiplyScalar(.84+.23*hash(j,k,94243)));
   }
   if(j>=7&&j<=12){
    G.box(x,Y+1.32,z,.192,1.25,.464,glass);
    B.box(x+s*.13,Y+1.31,z,.137,.12,.488,smoke);
   }
  }
  for(let k=0;k<7;k++){
   const u=s*(1.73+(k+.5)*(a.w-1.73)/7);
   B.box(u,Y,-a.l+.073,(a.w-1.73)/7*.96,2.97,.274,cedar.clone().multiplyScalar(.77+.24*hash(k,31,84989)));
  }
  for(const z of [-a.l,a.l])B.box(s*a.w,Y-.09,z,.28,4.34,.28,smoke);
 }
 for(let k=0;k<34;k++)B.box(-a.w+(k+.5)*a.w/17,Y,a.l,a.w/17*.92,3.15,.21,cedar.clone().multiplyScalar(.8+.24*hash(k,7,58803)));
 B.box(0,Y+2.90,-a.l,a.w*2.06,.30,.32,smoke);
 for(const z of [-a.l-.04,a.l+.06])for(let j=1;j<12;j++){
  const u=(j/12-.5)*2*a.w,h=1.77*(1-Math.abs(u)/a.w)+.46;
  B.box(u,Y+3.0,z,a.w/6*.90,h,.14,cedar.clone().multiplyScalar(.82+.16*hash(j,2,774318)));
 }
 const cap=(u,v)=>V(u,R+2.42*(1-(Math.abs(u)/4.08)**.82)+.37*(Math.abs(v)/5.43)**2+.06*Math.sin(v*4.5+u*1.1),v);
 for(let i=0;i<31;i++)for(let j=0;j<27;j++){
  const x=-4.04+i*8.08/31,u=-4.04+(i+1.026)*8.08/31,v=-5.41+j*10.82/27,w=-5.41+(j+1.023)*10.82/27;
  const c=roof.clone().lerp(frost,.28+.53*hash(i>>1,j,177914));
  B.quad(cap(x,v),cap(u,v),cap(u,w),cap(x,w),c);
 }
 for(const s of [-1,1])B.box(s*2.83,Y+.13,1.77,.39,.55,4.99,cedar);
 const objects=[B.bake('Insulated larch and frost roof',mat),G.bake('Amber windows of the refuge',windowMat)];
 root.add(...objects);
 return {root,site:a,stats:{floorY:Y,entryWidth:3.22,roofPeakY:R+2.42,roofTiles:837,batches:2},
  dispose(){objects.forEach(o=>o.geometry.dispose());}};
}
