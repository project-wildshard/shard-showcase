import * as T from 'three';
import {groundAtWalk,hash} from './world.mjs';
import {caravanSegments,caravanSeat,caravanShelterSeats} from './dune-caravan-route.mjs';
import {sailWeave,tidalTimber} from './frontier-surface-craft.mjs';
export function coatDuneCaravan(material){
 const old=material.onBeforeCompile.bind(material),key=material.customProgramCacheKey.bind(material),K=caravanSegments.length;
 material.onBeforeCompile=s=>{
  old(s);
  s.uniforms.caravanSegments={value:caravanSegments.map(q=>new T.Vector4(...q.a,...q.b))};
  s.fragmentShader='uniform vec4 caravanSegments['+K+'];\n'+s.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   float caravanDistance=1e5;
   if(pFrontier.x>-19211.&&pFrontier.x<-19106.&&pFrontier.z>-10167.&&pFrontier.z<-9341.){
    for(int i=0;i<${K};i++){
     vec2 A=caravanSegments[i].xy,d=caravanSegments[i].zw-A,u=pFrontier.xz-A;
     caravanDistance=min(caravanDistance,length(u-d*clamp(dot(u,d)/max(.1,dot(d,d)),0.,1.)));
    }
   }`);
  const anchor='roughnessFactor=mix(roughnessFactor,clamp(.94-.18*damp*slope+.12*pitting,.68,.99),.85);';
  if(!s.fragmentShader.includes(anchor))throw Error('Caravan path needs the native ground combiner.');
  s.fragmentShader=s.fragmentShader.replace(anchor,anchor+`
   if(caravanDistance<5.9){
    float worn=1.-smoothstep(1.67,4.12,caravanDistance+(grain-.53)*1.18);
    float wheel=(1.-smoothstep(.21,.58,abs(caravanDistance-1.02)))*worn;
    vec3 tread=mix(vec3(.302,.199,.128),vec3(.515,.352,.229),grain*.67+horizontal*.33);
    diffuseColor.rgb=mix(diffuseColor.rgb,tread*(1.-.17*wheel),worn*.88);
   }`);
 };
 material.customProgramCacheKey=()=>key()+':dune-caravan-1';
}
const wood=tidalTimber(new T.MeshStandardMaterial({color:'#7f5636',roughness:.87}));
const copper=new T.MeshStandardMaterial({color:'#64837d',roughness:.54,metalness:.56});
const flag=sailWeave(new T.MeshStandardMaterial({vertexColors:true,roughness:.94,side:T.DoubleSide}));
const C=x=>new T.Color(x),V=(x,y,z)=>new T.Vector3(x,y,z);
function place(g,m,root,p){const q=new T.Mesh(g,m);root.add(q);q.position.copy(p);q.castShadow=true;q.receiveShadow=true;return q;}
function pole(root,a,b,r,m){const v=b.clone().sub(a);const x=place(new T.CylinderGeometry(r*.81,r,v.length(),9),m,root,a.clone().addScaledVector(v,.5));x.quaternion.setFromUnitVectors(V(0,1,0),v.normalize());return x;}
export function buildDuneCaravan(){
 const root=new T.Group(),f=u=>groundAtWalk(u.x,u.z),u0=C('#a97144'),u1=C('#476a61');let sailPanels=0;
 for(let m=62,j=0;m<800;m+=69,j++){
  const p=caravanSeat(m,j%2?4.46:-4.46),y=f(p),v=V(p.x,y,p.z);
  pole(root,v.clone().add(V(0,-.24,0)),v.clone().add(V(.12,2.77,0)),.129,wood);
  const w=place(new T.ConeGeometry(.24,.64,7),copper,root,v.clone().add(V(.12,2.93,0)));w.rotation.x=Math.PI/2;w.rotation.y=p.yaw;
 }
 for(const [i,a] of caravanShelterSeats.entries()){
  const points=[],corners=[],cols=[u0,u1,u0.clone().lerp(u1,.54)];
  const L=(x,z)=>({x:a.x+Math.cos(a.yaw)*x+Math.sin(a.yaw)*z,z:a.z-Math.sin(a.yaw)*x+Math.cos(a.yaw)*z});
  for(const [j,[x,z]] of [[-7.6,-6.2],[9.5,-7.1],[-8.2,6.6],[8.5,8.0]].entries()){
   const g=L(x,z),y=f(g),base=V(g.x,y-.27,g.z),p=V(g.x+.21,y+(j%3===0?8.3:5.5),g.z+.15);
   pole(root,base,p,.24,wood);corners.push(p);
   const inner=L(x*.80,z*.82);
   pole(root,base.clone().add(V(0,2.1,0)),V(inner.x,groundAtWalk(inner.x,inner.z)-.14,inner.z),.14,wood);
  }
  const n=28,d=16,P=[],UV=[],C0=[],F=[];
  for(let j=0;j<=d;j++)for(let k=0;k<=n;k++){
   const u=k/n,v=j/d,left=corners[0].clone().lerp(corners[2],v),right=corners[1].clone().lerp(corners[3],v),q=left.lerp(right,u);
   q.y-=1.47*Math.sin(u*Math.PI)*Math.sin(v*Math.PI)+.29*Math.sin(u*14+v*3.);
   P.push(...q.toArray());UV.push(u,v);const c=cols[Math.floor(i+j/5.4)%3].clone().multiplyScalar(.8+.22*hash(k,j+47*i,71890));
   C0.push(...c.toArray());
   if(j&&k){const a=j*(n+1)+k,b=a-n-1;F.push(b-1,a-1,b,b,a-1,a);}
  }
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('uv',new T.Float32BufferAttribute(UV,2)).setAttribute('color',new T.Float32BufferAttribute(C0,3)).setIndex(F);
  g.computeVertexNormals();place(g,flag,root,V(0,0,0));sailPanels++;
 }
 return {root,receipt:{wayposts:11,shadeShelters:sailPanels}};
}
