import {exchangeRoof,exchangeRoofName} from './frontier-regional-exchange-roofs.mjs';
import {seatStreetSetts} from './frontier-street-setts.mjs';
import * as T from 'three';
import {hash} from './world.mjs';
import {marketGateV,marketStalls,marketGround} from './frontier-market-field.mjs';

const V=(x,y,z)=>new T.Vector3(x,y,z);
const ink=x=>new T.Color(x);
const lerp=T.MathUtils.lerp,tau=Math.PI*2;
const clothSets=[
 ['#52616a','#7d9499','#c7b696','#ac483b'],
 ['#ad6531','#cc9957','#e2b983','#437572'],
 ['#466f68','#70978a','#dac7a0','#ba653d'],
 ['#7c4940','#af6653','#d8af7d','#497c7b']
];
const rockSets=[['#657078','#abb1af'],['#8c6250','#b8956c'],['#5d6762','#9eada3'],['#665657','#ae8f80']];
const timber=ink('#5c3d32'),brass=ink('#ae885a'),coal=ink('#302b2b'),sack=ink('#976d4e');
function shade(col,g){return col.clone().multiplyScalar(g);}
function batch(){
 const p=[],f=[],c=[],norm=[];
 function tri(a,b,d,k,q=k,r=k){
  const n=b.clone().sub(a).cross(d.clone().sub(a)).normalize(),i=p.length/3;
  p.push(...a.toArray(),...b.toArray(),...d.toArray());norm.push(...n.toArray(),...n.toArray(),...n.toArray());
  c.push(...k.toArray(),...q.toArray(),...r.toArray());f.push(i,i+1,i+2);
 }
 function quad(a,b,d,e,k,q=k,r=k,s=k){tri(a,b,d,k,q,r);tri(a,d,e,k,r,s);}
 function tube(a,b,r0,r1,col,caps=true,N=10){
  const n=b.clone().sub(a).normalize(),U=Math.abs(n.y)>.89?V(0,0,1).cross(n).normalize():V(0,1,0).cross(n).normalize(),W=n.clone().cross(U);
  const corner=(ctr,r,t)=>ctr.clone().addScaledVector(U,Math.cos(t)*r).addScaledVector(W,Math.sin(t)*r);
  for(let i=0;i<N;i++){
   const q=tau*i/N,t=tau*(i+1)/N,A=corner(a,r0,q),B=corner(a,r0,t),C=corner(b,r1,t),D=corner(b,r1,q);
   const ka=shade(col,.92+.13*Math.cos(q+.4)),kb=shade(col,.92+.13*Math.cos(t+.4));
   quad(A,B,C,D,ka,kb,kb,ka);if(caps){tri(a,B,A,col);tri(b,D,C,col);}
  }
 }
 function slab(x,y,z,w,h,d,col){
  const low=[V(x-w/2,y,z-d/2),V(x+w/2,y,z-d/2),V(x+w/2,y,z+d/2),V(x-w/2,y,z+d/2)];
  const high=low.map(q=>q.clone().add(V(0,h,0)));
  for(let i=0;i<4;i++)quad(low[i],low[(i+1)%4],high[(i+1)%4],high[i],shade(col,.89+i*.04));
  quad(high[3],high[2],high[1],high[0],col);
 }
 function vessel(x,y,z,r,profile,col,seed){
  for(let j=0;j<profile.length-1;j++){
   const [h,a]=profile[j],[g,b]=profile[j+1];
   for(let i=0;i<14;i++){
    const q=tau*i/14,t=tau*(i+1)/14;
    const at=(n,k,d)=>V(x+Math.cos(n)*r*k,y+d,z+Math.sin(n)*r*k);
    const tint=shade(col,.84+.24*hash(i,seed,833243)+.055*j);
    quad(at(q,a,h),at(t,a,h),at(t,b,g),at(q,b,g),tint);
   }
  }
 }
 function finish(name,mat){
  const g=new T.BufferGeometry()
   .setAttribute('position',new T.Float32BufferAttribute(p,3))
   .setAttribute('normal',new T.Float32BufferAttribute(norm,3))
   .setAttribute('color',new T.Float32BufferAttribute(c,3)).setIndex(f);
  g.computeBoundingSphere();
  const m=new T.Mesh(g,mat);m.name=name;m.receiveShadow=true;m.castShadow=true;return m;
 }
 return {tri,quad,tube,slab,vessel,finish};
}
const formMaterial=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.87});
const clothMaterial=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.88,emissive:'#8b6442',emissiveIntensity:.18});
clothMaterial.onBeforeCompile=s=>{
 s.vertexShader='varying vec3 marketWeave;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nmarketWeave=position;');
 s.fragmentShader='varying vec3 marketWeave;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
  float warps=sin(marketWeave.x*168.1+marketWeave.y*4.5);
  float fills=sin(marketWeave.z*193.6+marketWeave.y*3.6);
  float band=1.-smoothstep(.001,.030,length(dFdx(marketWeave))+length(dFdy(marketWeave)));
  diffuseColor.rgb*=.93+.11*band*warps*fills;
 `);
};
clothMaterial.customProgramCacheKey=()=>'outland-market-weave-1';
const lanternMaterial=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.41,emissive:'#e68533',emissiveIntensity:.42});

export function buildMarketExchange(m,legacySetts=false,legacyRoofs=false,legacyWear=false){
 const root=new T.Group();root.name=m.name+' · dry-ground salt road market';root.position.set(m.x,m.y,m.z);root.rotation.y=m.yaw;
 const S=batch(),R=batch(),F=batch(),G=batch(),cloth=clothSets[m.kind].map(ink),stone=rockSets[m.kind].map(ink);
 const floor=(u,v)=>marketGround(m,u,v)-m.y;
 let nativeSeats=0,stones=0,panels=0,wares=0;
 const yAt=(u,v)=>{nativeSeats++;return floor(u,v);};
 function flagstone(x,z,w,d,j,C=stone[1]){
  const ring=[],inner=[],c=shade(C,.72+.31*hash(x*4,z*4,m.seed+j));
  for(let i=0;i<7;i++){
   const a=i*tau/7+j*.13,scale=.85+.15*hash(i,j,m.seed+4),X=x+Math.cos(a)*scale*w*.53,Z=z+Math.sin(a)*scale*d*.53,y=yAt(X,Z);
   ring.push(V(X,y+.043,Z));inner.push(V(lerp(X,x,.16),y+.085,lerp(Z,z,.16)));
  }
  const top=V(x,yAt(x,z)+.094,z);
  for(let i=0;i<7;i++){const k=(i+1)%7;S.quad(ring[i],ring[k],inner[k],inner[i],shade(c,.8));S.tri(inner[i],inner[k],top,c);}
  stones++;
 }
 if(legacySetts)for(let j=0;j<40;j++){
  const z=-22.5+j*1.19;
  for(let i=-2;i<=2;i++){
   const u=i*.81+(hash(j,i,m.seed)-.5)*.30,k=z+(hash(i,j,m.seed+3)-.5)*.30;
   flagstone(u,k,.64+.71*hash(i,j,m.seed+5),.82+.53*hash(j,i,m.seed+8),j+i);
  }
 }
 if(!legacySetts)for(const q of seatStreetSetts(m.seed)){
  const [x,z]=q.centre,c=shade(stone[1],.64+q.colour*.48).lerp(stone[0],.08+.19*q.bury);
  const rockShade=q.bury*.058;
  // Edge rows sink into the sediment irregularly, rather than stopping
  // like a flat board laid across the dirt. This is purely surface art.
  const wear=(u,v)=>{
   if(legacyWear)return 0;
   const a=Math.max(0,1-(v+22.93)/4.8),b=Math.max(0,1-(25.10-v)/3.9);
   const noise=.49+.36*Math.sin(u*.81+v*.73+.17)+.15*Math.cos(u*3.61-v*.205);
   const edge=Math.max(0,(Math.abs(u)-1.49)/1.07);
   return .19*(a*a+b*b)*(.47+noise*.71)+.082*edge*edge*noise+.016*q.bury;
  };
  const top=V(x,yAt(x,z)+.026+rockShade-wear(x,z),z);
  const ring=q.vertices.map(([a,b])=>V(a,yAt(a,b)-.009-wear(a,b),b));
  const crown=q.vertices.map(([a,b],i)=>{
   const U=lerp(a,x,.04),V0=lerp(b,z,.04),relief=.027+rockShade*.45+.018*hash(i,q.i,m.seed+q.j);
   return V(U,yAt(U,V0)+relief-wear(U,V0),V0);
  });
  for(let j=0;j<ring.length;j++){
   const k=(j+1)%ring.length;
   const stain=shade(c,.95+.11*hash(q.i,j,m.seed+41*q.j));
   S.quad(ring[j],ring[k],crown[k],crown[j],shade(stain,.68));
   S.tri(crown[j],crown[k],top,stain,shade(stain,1.025),c);
  }
  stones++;
 }
 function post(x,z,t,r=.13){const y=yAt(x,z);S.tube(V(x,y-.10,z),V(x,t,z),r,r*.86,timber,true,9);S.tube(V(x,y-.11,z),V(x,y+.35,z),r*1.7,r*1.5,stone[0]);return y;}
 function lite(x,y,z,j){
  const c=ink('#ddbd76'),p=(h,r)=>V(x,y+h,z);
  G.tube(p(0,.10),p(.34,.10),.126,.129,c,true,8);
  S.tube(p(-.034),p(.032),.148,.159,coal,true,8);S.tube(p(.31),p(.38),.151,.125,coal,true,8);
  S.tube(p(.38),p(.53),.14,.025,brass,true,8);
  for(let k=0;k<4;k++){const a=k*tau/4+k*.04,dx=Math.sin(a)*.126,dz=Math.cos(a)*.126;S.tube(V(x+dx,y+.02,z+dz),V(x+dx,y+.34,z+dz),.016,.013,coal,true,5);}
  wares+=j>=0?1:0;
 }
 const gv=marketGateV,gBase=Math.max(yAt(-3.55,gv),yAt(3.55,gv));
 // Forked stone and wood gate. The upper span is segmented and carries a
 // colored open-work sign; the full central corridor stays walkable.
 for(const sign of [-1,1]){
  const u=sign*3.55,y=yAt(u,gv);
  for(let k=0;k<8;k++)S.tube(V(u,y+k*.235,gv),V(u+sign*.025,y+k*.235+.225,gv),.68-k*.032,.66-k*.032,shade(stone[k%2],.76+.21*hash(k,sign,m.seed)),true,9);
  const out=V(u,y+1.79,gv);
  for(const dir of [-1,1])S.tube(out,V(sign*(2.65+.96*dir),gBase+4.6+.33*dir,gv-.06*dir),.20,.095,timber,true,9);
  lite(sign*2.68,gBase+3.0,gv-.28,-1);
 }
 const lintel=u=>V(u,gBase+4.65+.73*(1-(u/3.56)**2),gv);
 for(let k=0;k<20;k++){
  S.tube(lintel(-3.62+7.24*k/20),lintel(-3.62+7.24*(k+1)/20),.181,.177,timber,true,8);
 }
 for(let i=0;i<13;i++){
  const x=lerp(-1.66,1.66,i/12),y=lintel(x).y-.11,h=.35+.5*(1-Math.abs(x/1.7));
  const c=cloth[(i+1)%2?2:3];
  F.quad(V(x-.119,y,gv-.15),V(x+.119,y,gv-.15),V(x+.111,y-h,gv-.27),V(x-.113,y-h-.08,gv-.22),c);
 }
 for(const [j,b] of marketStalls.entries()){
  const {u,v,w,l}=b,s=Math.sign(u),near=u-s*w*.59,far=u+s*w*.55;
  const bedH=Math.max(yAt(near,v-l*.5),yAt(near,v+l*.5),yAt(far,v));const crown=bedH+3.9+.21*j;
  // Crosswise saddle-cut canopy. The visible edge folds above a clear bay.
  function skin(a,b){
   const x=lerp(near,far,a),[y,z]=exchangeRoof(m.kind,a,b,l,crown,j,legacyRoofs);
   return V(x,y,v+z);
  }
  for(let row=0;row<22;row++)for(let k=0;k<27;k++){
   const a=row/22,b=(row+1)/22,s0=lerp(-1,1,k/27),s1=lerp(-1,1,(k+1)/27),edge=k<1||k>25||row<1;
   const q=edge?cloth[2]:(k+j*2)%12<3?cloth[3]:cloth[j%2];
   const c=shade(q,.88+.15*hash(row,k,m.seed)+.07*Math.sin(s0*13*Math.PI));
   const hard=!legacyRoofs&&(m.kind===0||m.kind===3),sheet=hard?R:F;
   const hue=m.kind===0&&!legacyRoofs?c.clone().lerp(stone[1],.46+.27*Math.sin(a*Math.PI)) :c;
   const faces=[skin(a,s0),skin(a,s1),skin(b,s1),skin(b,s0)];
   if(hard){
    faces[0].y-=.027;faces[1].y-=.026;faces[2].y+=.027;faces[3].y+=.027;
    if((row%5===0&&m.kind===0)||(row%4===0&&m.kind===3))
     S.tube(faces[0],faces[1],.037,.035,m.kind===0?stone[0]:brass,false,5);
   }
   sheet.quad(...faces,hue);panels++;
  }
  for(const end of [-1,1]){
   let last=skin(0,end);
   for(let k=1;k<=12;k++){
    let q=skin(k/12,end);R.tube(last,q,.055,.052,cloth[2],true,6);last=q;
   }
  }
  for(const side of [-1,1]){
   const Z=v+side*l*.50,A=skin(.018,side*.85),B=skin(.97,side*.85);
   const y=post(near,Z,A.y,.15),y1=post(far,Z,B.y,.19);
   S.tube(A,B,.065,.061,timber,true,8);
   S.tube(V(near,y+.63,Z),V(near+s*.82,A.y-.18,Z),.066,.055,timber,true,8);
   S.tube(V(far,y1+.51,Z),V(far-s*.72,B.y-.16,Z),.091,.051,timber,true,8);
   lite(near+s*.38,A.y-.87,Z,-1);
  }
  if(!legacyRoofs&&m.kind===0){
   for(const side of [-1,1]){
    const z=v+side*l*.504,collar=skin(.42,side*.8);
    S.tube(V(near,yAt(near,z)+1.6,z),collar,.106,.081,timber,true,8);
    S.tube(V(far,yAt(far,z)+1.5,z),collar,.108,.085,timber,true,8);
   }
  }
  if(!legacyRoofs&&m.kind===2){
   for(const side of [-1,1])for(let k=0;k<18;k++){
    const b=lerp(-.96,.96,(k+.5)/18),a=side>0?.04:.96,h=skin(a,b),end=h.clone().add(V(side*.14,-.22-.32*hash(k,j,m.seed),.06));
    R.tube(h,end,.023,.009,shade(cloth[2],.83+.32*hash(j,k,m.seed)),true,5);
   }
  }
  // Boarded rear wall, low counter and display: not a solid box behind a facade.
  const back=far-s*.16,len=l*.995,h=1.77+.15*j;
  for(let k=0;k<Math.ceil(l*6.2);k++){
   const z=v-len*.5+(k+.5)*len/Math.ceil(l*6.2),y=yAt(back,z);
   S.slab(back,y+.06,z,.145,h+.095*hash(k,j,m.seed),len/Math.ceil(l*6.2)*.93,shade(timber,.81+.26*hash(j,k,m.seed+7)));
  }
  const d=u-s*.20*w;
  for(let k=-2;k<=2;k++){const z=v+k*l*.148,y=yAt(d,z);
   S.slab(d,y+.04,z,.98,.73,.56,shade(brass,.61+.11*hash(k,j,m.seed)));
   S.slab(d,y+.78,z,1.18,.087,.62,shade(timber,1.12));
   for(let o=0;o<3;o++){
    const a=d+(o-1)*.285,Z=z+(hash(k,o,m.seed+j)-.5)*.21,color=cloth[(j+o)%4],r=.095+.073*hash(o,k,m.seed);
    R.vessel(a,y+.86,Z,r,[[0,.63],[.04,1.0],[.16+.08*o,.94],[.23+.09*o,.50],[.25+.09*o,.54],[.26+.09*o,.45],[.22+.09*o,.42]],shade(color,.70+.15*o),j*19+k*3+o);wares++;
   }
  }
  for(let k=0;k<8;k++){const shift=(k/7-.5)*l*.9,z=v+shift,x=lerp(near,far,.87)+Math.sin(k*3)*.19,yy=yAt(x,z);
   R.vessel(x,yy,z,.38+.17*hash(k,j,m.seed),[[0,.66],[.11,.93],[.30,1],[.51,.82],[.58,.56],[.63,.60]],shade(sack,.86+.21*hash(j,k,m.seed)),k+j*8);wares++;
  }
 }
 // Split-level cistern with no invisible floor in the lane.
 const ux=2.98,vz=19.40,y=yAt(ux,vz);
 for(let j=0;j<12;j++){
  const a=j*tau/12,b=(j+1)*tau/12;
  const q=(a,r,y)=>V(ux+Math.cos(a)*r,y,vz+Math.sin(a)*r);
  for(let k=0;k<5;k++){
   const h=y+k*.205,r=1.20-.014*k,c=shade(stone[k%2],.75+.36*hash(j,k,m.seed+5));
   S.quad(q(a+.018,r,h),q(b-.018,r,h),q(b-.018,r,h+.195),q(a+.018,r,h+.195),c);
  }
  S.quad(q(a,1.19,y+1.1),q(b,1.19,y+1.1),q(b,.83,y+1.1),q(a,.83,y+1.1),stone[1]);
  G.tri(q(a,.85,y+.92),q(b,.85,y+.92),V(ux,y+.92,vz),ink('#5e8282'));
 }
 root.add(S.finish('Terrain-seated slate, cedar, cast fittings',formMaterial),R.finish('Hem rods, ceramics and sacks',formMaterial),F.finish('Saddle-cut woven canopies',clothMaterial),G.finish('Amber glass and cistern basin',lanternMaterial));
 return {root,site:m,receipt:{nativeSeats,stones,panels,wares,stalls:marketStalls.length,drawBatches:root.children.length,roofProfile:legacyRoofs?'saddle-cut shade sail':exchangeRoofName[m.kind]}};
}
