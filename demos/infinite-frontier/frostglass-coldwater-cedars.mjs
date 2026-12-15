import * as T from 'three';
import {FROSTGLASS,frostglassSeat,frostglassLocal,coldwaterAt} from './frostglass-inlet-field.mjs';
import {groundAtWalk,WATER} from './world.mjs';
import {tidalMarketFloor} from './frostglass-tidal-market.mjs';
const V=(x,y,z)=>new T.Vector3(x,y,z),Y=V(0,1,0),Z=V(0,0,1),C=x=>new T.Color(x);
const N=(a,b)=>{const z=Math.sin(a*87.16+b*31.4333)*42155.5913;return z-Math.floor(z);};
const ps=[
 [450,-698,10.2,.32],[455,-704,7.9,.57],[467,-698,6.8,.9],[477,-711,8.4,.2],
 [525,-704,7.5,.21],[536,-706,11.0,.51],[540,-708,5.9,1.1],[557,-710,7.2,.16],
 [565,-703,9.6,.45],[571,-707,8.8,.67],[578,-699,7.2,.73],[582,-725,6.4,.34],
 [600,-681,7.6,.58],[608,-680,8.7,.29],[629,-701,6.5,.22],[655,-702,6.0,.43],
 [668,-691,6.5,.29], [673,-698,8.2,.50]
];
export function cedarBankNear(x,z){const p=frostglassLocal(x,z);return Math.hypot(p.s-577,p.v+701)<1320;}
export function coldwaterCedarSites(){
 return ps.flatMap(([s,v,h,f],i)=>{
  const t=frostglassSeat(s,v),y=groundAtWalk(t.x,t.z),lane=coldwaterAt(s,v);
  if(y<WATER+1.2||lane&&lane.d<8.3||tidalMarketFloor(t.x,t.z,y,y)>y+.15)return [];
  return [{...t,y,s,v,h,f,i}];
 });
}
export function buildColdwaterCedars(){
 const origin=frostglassSeat(576,-699),root=new T.Group();root.position.set(origin.x,0,origin.z);root.rotation.y=FROSTGLASS.yaw;
 const P=[[],[]],A=[[],[]],bark=C('#56443b'),limb=C('#775b47'),dark=C('#1f3d3b'),light=C('#5c7452'),newer=C('#8d9b61');
 function tri(i,a,b,c,q){for(const p of [a,b,c]){P[i].push(...p.toArray());A[i].push(...q.toArray());}}
 function stem(a,b,ra,rb,shade,i){
  const u=b.clone().sub(a).normalize(),n=u.clone().cross(Math.abs(u.y)>.9?Z:Y).normalize(),m=u.clone().cross(n).normalize();
  for(let j=0;j<5;j++){
   const l=j/5*Math.PI*2,h=(j+1)/5*Math.PI*2;
   const dir=t=>n.clone().multiplyScalar(Math.cos(t)).addScaledVector(m,Math.sin(t));
   const d=dir(l),e=dir(h),g=shade.clone().multiplyScalar(.79+.35*N(i,j));
   const p0=a.clone().addScaledVector(d,ra),p1=a.clone().addScaledVector(e,ra),q0=b.clone().addScaledVector(d,rb),q1=b.clone().addScaledVector(e,rb);
   tri(0,p0,p1,q0,g);tri(0,p1,q1,q0,g);
  }
 }
 function spray(a,b,i,k){
  const tangent=b.clone().sub(a).normalize(),cross=V(-tangent.z,0,tangent.x).normalize();
  const tint=dark.clone().lerp(light,.35+N(i,k)*.42).lerp(newer,.11*N(k,i+3));
  const broad=.12+.28*N(k,i),length=.53+.33*N(i+12,k);
  const tip=b.clone().addScaledVector(tangent,length);
  for(let j=0;j<5;j++){
   const u=.21+j*.18,n=a.clone().lerp(b,Math.min(1,u)),sign=j%2===0?1:-1;
   const d=broad*(1-.56*u)*(1+.36*N(j+i,k));
   const off=cross.clone().multiplyScalar(sign*d),tip2=n.clone().add(off).addScaledVector(tangent,length*.8);
   tip2.y+=.16*Math.sin(k+j*2)-.15*u;
   const m=n.clone().addScaledVector(tangent,.07),fold=m.clone().lerp(tip2,.50).addScaledVector(Y,.07);
   tri(1,n,fold,tip2,tint.clone().multiplyScalar(.88+.22*N(i,k+j)));
   tri(1,n,tip2,m,tint);
  }
  tri(1,a,tip,b.clone().addScaledVector(cross,broad*.48),tint.clone().multiplyScalar(.92));
  tri(1,a,b.clone().addScaledVector(cross,-broad*.48),tip,tint);
 }
 const sites=coldwaterCedarSites();
 for(const a of sites){
  const {i,h,f,s,v,y}=a,base=V(s-576,y-.07,v+699),wind=V(.78,0,.43).normalize();
  const trunk=t=>base.clone().addScaledVector(Y,h*t).addScaledVector(wind,h*(.14+.059*f)*t*t).addScaledVector(V(-.2,0,.7),h*.039*Math.sin(t*4.9+f)*t);
  for(let j=0;j<8;j++){
   const rad=t=>.056+(h*.038)*(1-t)**1.36;
   stem(trunk(j/8),trunk((j+1)/8),rad(j/8),rad((j+1)/8),bark.clone().lerp(limb,.13+.38*N(i,j)),i+j*7);
  }
  for(let j=0;j<13;j++){
   const t=.24+j*.055,seat=trunk(t),theta=j*2.3998+f*3.9;
   const dir=V(Math.sin(theta),-.03+.13*N(i,j),Math.cos(theta)).addScaledVector(wind,.24+.37*t).normalize();
   const span=(.21*h)*(1-.71*t)*(1.02+.52*N(j,i));const turn=V(-dir.z,0,dir.x).normalize();
   const elbow=seat.clone().addScaledVector(dir,span*.42).addScaledVector(Y,h*.044);
   const tip=elbow.clone().addScaledVector(dir,span*.62).addScaledVector(Y,h*(.025+.036*t));
   stem(seat,elbow,.16*(1-t)+.07,.09*(1-t)+.04,bark,i+j);stem(elbow,tip,.10,.028,limb,j+3*i);
   for(let k=0;k<7;k++){
    const u=.28+.105*k,start=elbow.clone().lerp(tip,u);
    const len=.66+.76*N(k+i,j),side=k%2?-1:1,twig=start.clone().addScaledVector(turn,side*len*.65)
      .addScaledVector(dir,len*(.32+u*.34)).addScaledVector(Y,.11+len*.20+N(i+j,k)*.29);
    stem(start,twig,.035,.012,limb,k+j);
    for(let x=0;x<3;x++){
     const q=.26+x*.22,from=start.clone().lerp(twig,q),to=from.clone().lerp(twig,.35)
      .addScaledVector(turn,(-1)**x*.41).addScaledVector(Y,.19);
     spray(from,to,i,j*42+k*4+x);
    }
   }
  }
 }
 const res=[],materials=[new T.MeshStandardMaterial({vertexColors:true,roughness:.92}),new T.MeshStandardMaterial({vertexColors:true,roughness:.94,side:T.DoubleSide})];
 for(let i=0;i<2;i++){
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P[i],3)).setAttribute('color',new T.Float32BufferAttribute(A[i],3));
  g.computeVertexNormals();g.computeBoundingSphere();
  const m=new T.Mesh(g,materials[i]);m.castShadow=i===0;m.receiveShadow=i===0;m.name=i?'Salt cedar branchlets':'Salt cedar trunks';root.add(m);res.push(g);
 }
 return {root,receipt:{trees:sites.length,draws:2,triangles:(P[0].length+P[1].length)/9},dispose(){[...materials,...res].forEach(g=>g.dispose());}};
}
