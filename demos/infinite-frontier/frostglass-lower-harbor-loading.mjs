import * as T from 'three';
import {coldwaterStep} from './frostglass-inlet-field.mjs';
import {groundAtWalk} from './world.mjs';
const o=coldwaterStep(385),V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),tints=['#714934','#513528','#966441','#535f62','#7d603d','#d1af71','#777c58','#88463d','#436968','#9b8c66'].map(s=>new T.Color(s));
const sites=[
 [346,-6.35,'baskets',.19],[363,6.25,'ropes',-.24],[381,-6.18,'cart',.12],
 [397,6.35,'cart',-.20],[408,-6.05,'baskets',.29],[419,6.5,'ropes',-.14]
];
const seed=(j,k)=>{const p=Math.sin(j*74.31+k*123.51)*45057.214;return p-Math.floor(p);};
function ground(s,v,a){
 const p=coldwaterStep(s),b=coldwaterStep(s+.4),f=coldwaterStep(s-.4);
 const tangent=V(b.x-f.x,0,b.z-f.z).normalize();
 const normal=V(tangent.z,0,-tangent.x),u=tangent.clone().multiplyScalar(Math.cos(a)).addScaledVector(normal,Math.sin(a));
 const w=V(u.z,0,-u.x),x=p.x+normal.x*v,z=p.z+normal.z*v;
 return {x,z,u,w,y:groundAtWalk(x,z)+.035};
}
const loads=sites.map(([a,b,kind,turn])=>({...ground(a,b,turn),kind,side:b}));
export function harborLoadingNear(x,z){return Math.hypot(x-o.x,z-o.z)<430;}
export function harborLoadingClear(x,z){
 return loads.every(({x:a,z:b,u,w,kind})=>{
  const dx=x-a,dz=z-b,s=kind==='cart'?1.86:kind==='baskets'?1.16:1.24;
  return Math.abs(dx*u.x+dz*u.z)>s||Math.abs(dx*w.x+dz*w.z)>1.05;
 });
}
export function buildHarborLoading(){
 const root=new T.Group(),P=[],C=[];root.position.set(o.x,0,o.z);
 let baskets=0,ropeCoils=0,loadingCarts=0,cartSpokes=0;
 const f=(a,b,c,t)=>{for(const v of [a,b,c]){P.push(...v.toArray());C.push(...t.toArray());}};
 const quad=(a,b,c,d,t)=>{f(a,b,c,t);f(a,c,d,t);};
 for(let k=0;k<loads.length;k++){
  const {x,z,u,w,y,kind}=loads[k],O=V(x-o.x,y,z-o.z);
  const p=(s,h,t)=>O.clone().addScaledVector(u,s).addScaledVector(w,t).add(V(0,h,0));
  const wood=j=>tints[0].clone().lerp(tints[2],.14+.45*seed(j,k));
  function box(s,h,t,a,b,c,paint){
   const rs=s-a/2,re=s+a/2,ts=t-c/2,te=t+c/2,lo=h-b/2,hi=h+b/2;
   const A=p(rs,lo,ts),B=p(re,lo,ts),D=p(rs,lo,te),E=p(re,lo,te);
   const F=p(rs,hi,ts),G=p(re,hi,ts),H=p(rs,hi,te),I=p(re,hi,te);
   quad(F,G,I,H,paint);quad(A,B,G,F,paint.clone().multiplyScalar(.92));quad(B,E,I,G,paint);
   quad(D,A,F,H,paint.clone().multiplyScalar(.84));quad(E,D,H,I,paint);
  }
  function rod(a,b,r,t,sides=7){
   const d=b.clone().sub(a).normalize(),ref=Math.abs(d.y)>.92?w:V(0,1,0),s=d.clone().cross(ref).normalize(),q=d.clone().cross(s);
   const pt=(v,angle)=>v.clone().addScaledVector(s,Math.cos(angle)*r).addScaledVector(q,Math.sin(angle)*r);
   for(let j=0;j<sides;j++){const j0=(j/sides)*Math.PI*2,j1=((j+1)/sides)*Math.PI*2;quad(pt(a,j0),pt(a,j1),pt(b,j1),pt(b,j0),t.clone().multiplyScalar(.81+.22*seed(j,k)));}
  }
  function coil(s,h,t,r){
   const steps=96;
   const turn=(j)=>{
    const a=j/steps*8.5*Math.PI,sz=r*(.18+.78*j/steps);return p(s+Math.cos(a)*sz,h+.022*j/steps,t+Math.sin(a)*sz*.91);
   };
   for(let j=0;j<steps;j++)rod(turn(j),turn(j+1),.025,tints[5].clone().lerp(tints[4],.28+.35*seed(j,k)),5);
   ropeCoils++;
  }
  function basket(s,h,t,r,seedId){
   const levels=10,round=20;
   const ring=(a,j,g=0)=>{
    const v=j/levels,wide=r*(.74+.34*Math.sin(v*1.42))+(j%2===0?.009:0)-g;
    return p(s+Math.cos(a)*wide,h+v*r*1.13,t+Math.sin(a)*wide);
   };
   for(let j=0;j<levels;j++)for(let i=0;i<round;i++){
    const a=i*2*Math.PI/round,b=(i+1)*2*Math.PI/round;
    const paint=tints[5].clone().lerp(tints[4],.27+.59*seed(seedId+j%3,i%4));
    if(j===5||j===6)paint.lerp(tints[7+seedId%2],.58);
    quad(ring(a,j),ring(b,j),ring(b,j+1),ring(a,j+1),paint);
    if(j===levels-1){const inset=.035;quad(ring(a,j+1),ring(b,j+1),ring(b,j+1,inset),ring(a,j+1,inset),tints[4]);}
   }
   const bottom=p(s,h+.021,t);
   for(let i=0;i<round;i++){const a=i*Math.PI*2/round,b=(i+1)*Math.PI*2/round;f(bottom,ring(a,1),ring(b,1),tints[4].clone().multiplyScalar(.65));}
   baskets++;
  }
  if(kind==='cart'){
   loadingCarts++;
   for(let j=0;j<8;j++)box(-.12,.74,(j-3.5)*.164,2.14,.10,.156,wood(j));
   for(const j of [-1,1]){
    box(-.10,.67,j*.68,2.25,.15,.09,wood(j+9));box(.72,.91,j*.67,.13,.39,.089,tints[1]);
    box(-.97,.92,j*.67,.13,.39,.09,tints[1]);
    rod(p(-1.10,.73,j*.51),p(-1.89,.64,j*.45),.051,tints[1],7);
    const a=j*.78,R=.443, center=p(.13,R,a);
    for(let i=0;i<18;i++){
     const q=i*Math.PI/9,s=(i+1)*Math.PI/9;
     const at=(t,r)=>p(.13+Math.sin(t)*r,R+Math.cos(t)*r,a);
     rod(at(q,R-.024),at(s,R-.024),.024,tints[3],5);
     rod(at(q,R-.08),at(s,R-.08),.033,wood(i),6);
     if(i%2===0){rod(center,at(q,R-.069),.035,tints[2],5);cartSpokes++;}
    }
    rod(p(.13,R,a-.12),p(.13,R,a+.12),.091,tints[1],10);
   }
   basket(-.25,.79,-.19,.35,k); basket(.50,.79,.19,.30,k+1);
   coil(.02,.80,.35,.22);
  }else if(kind==='baskets'){
   for(let j=0;j<7;j++)box(0,.091,(j-3)*.258,1.94,.11,.247,wood(j));
   basket(-.52,.158,-.38,.39,k);basket(.48,.160,.25,.52,k+4);basket(.55,.155,-.49,.24,k);
   coil(-.28,.158,.52,.24);
  }else{
   for(let j=0;j<6;j++)box(-.04,.093,(j-2.5)*.274,2.24,.12,.268,wood(j));
   coil(-.57,.158,0,.57);coil(.62,.158,-.1,.43);basket(.63,.15,.63,.22,k+2);
  }
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('color',new T.Float32BufferAttribute(C,3));
 g.computeVertexNormals();g.computeBoundingSphere();
 const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.88,side:T.DoubleSide});
 const mesh=new T.Mesh(g,mat);mesh.castShadow=true;mesh.receiveShadow=true;root.add(mesh);
 return {root,receipt:{loadingCarts,cartSpokes,baskets,ropeCoils,stagingBays:sites.length,offLane:true,draws:1},dispose(){mat.dispose();g.dispose();}};
}
