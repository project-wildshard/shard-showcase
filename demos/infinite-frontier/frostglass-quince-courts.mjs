import * as T from 'three';
import {coldwaterStep} from './frostglass-inlet-field.mjs';
import {groundAtWalk} from './world.mjs';
const V=(x,y,z)=>new T.Vector3(x,y,z),C=c=>new T.Color(c),Y=V(0,1,0),Z=V(0,0,1);
const origin=coldwaterStep(267);
const rand=(a,b)=>{const c=Math.sin(a*71.292+b*126.98)*41891.809;return c-Math.floor(c);};
const mix=(a,b,q)=>a+(b-a)*q;
const dir=t=>V(Math.cos(t),0,Math.sin(t));
function place(d,off,h,bend,leaf){
 const p=coldwaterStep(d),a=coldwaterStep(d-.4),b=coldwaterStep(d+.4),dx=b.x-a.x,dz=b.z-a.z,n=1/Math.hypot(dx,dz);
 const x=p.x+off*dz*n,z=p.z-off*dx*n;
 return {x,z,y:groundAtWalk(x,z),h,bend,leaf};
}
const sites=[
 place(211,7.8,10.2,1.14,.64),
 place(226,-9.5,6.2,.68,.26),
 place(267,7.25,6.4,.11,.45),
 place(288,8.8,8.0,-.48,.83),
 place(306,-9.7,9.1,-.63,1.0),
 place(343,10.3,8.6,-1.02,.77),
 place(354,-10.3,5.9,.66,.22)
];
export const quinceCourtsNear=(x,z)=>Math.hypot(origin.x-x,origin.z-z)<1000;
export const quinceCourtsClear=(x,z)=>sites.every(p=>Math.hypot(p.x-x,p.z-z)>.52);
export function buildQuinceCourts(){
 const root=new T.Group();root.position.set(origin.x,0,origin.z);
 const P=[[],[]],A=[[],[]],wind=V(.67,0,.74).normalize(),wood=C('#625143'),lift=C('#89745b');
 const leafbase=C('#2f5037'),tipbase=C('#607a43'),ochre=C('#d09c49'),lightgreen=C('#a5a265');
 let totalLeaves=0,branches=0;
 function tri(i,a,b,c,ca,cb=ca,cc=ca){
  for(const [v,t] of [[a,ca],[b,cb],[c,cc]]){P[i].push(...v.toArray());A[i].push(...t.toArray());}
 }
 function tube(a,b,ra,rb,shade,i,sides=6){
  const t=b.clone().sub(a).normalize(),u=t.clone().cross(Math.abs(t.y)>.91?Z:Y).normalize(),v=t.clone().cross(u).normalize();
  for(let j=0;j<sides;j++){
   const e=j*Math.PI*2/sides,f=(j+1)*Math.PI*2/sides;
   const n=u.clone().multiplyScalar(Math.cos(e)).addScaledVector(v,Math.sin(e));
   const m=u.clone().multiplyScalar(Math.cos(f)).addScaledVector(v,Math.sin(f));
   const a0=a.clone().addScaledVector(n,ra),a1=a.clone().addScaledVector(m,ra),b0=b.clone().addScaledVector(n,rb),b1=b.clone().addScaledVector(m,rb);
   const g=shade.clone().multiplyScalar(.88+.23*rand(i,j));tri(0,a0,a1,b1,g);tri(0,a0,b1,b0,g);
  }
 }
 function leaf(a,t,len,width,shade,k){
  const v=t.clone().cross(Math.abs(t.y)>.93?Z:Y).normalize();
  const f=t.clone().cross(v).normalize().multiplyScalar(.06*len);
  const along=(s,w,r=0)=>a.clone().addScaledVector(t,s*len).addScaledVector(v,w*width).addScaledVector(f,r);
  const b=along(.37,1,-.66),c=along(.72,.77,-.5),d=along(1,0,-.72);
  const e=along(.69,-.83,-.65),g=along(.34,-1,-.73),mid=along(.53,0,1.27);
  const dark=shade.clone().multiplyScalar(.84),rim=shade.clone().multiplyScalar(.95+.19*rand(k,2)),ridge=shade.clone().lerp(tipbase,.21).multiplyScalar(1.11);
  tri(1,a,b,mid,dark,rim,ridge);tri(1,b,c,mid,rim,rim,ridge);tri(1,c,d,mid,rim,shade,ridge);
  tri(1,d,e,mid,shade,rim,ridge);tri(1,e,g,mid,rim,dark,ridge);tri(1,g,a,mid,dark,dark,ridge);
  totalLeaves++;
 }
 for(const [i,p] of sites.entries()){
  const base=V(p.x-origin.x,p.y-.14,p.z-origin.z),h=p.h;
  const trunk=t=>base.clone().addScaledVector(Y,t*h).addScaledVector(wind,1.08*p.bend*t**1.5).addScaledVector(dir(i*2.31),.51*Math.sin(5.9*t)*t);
  const rad=t=>.033+h*.053*(1-t)**1.68;
  // Reuse each ring at both sides of its join. Independently capped
  // cylinders opened seams on the inner side of a bent trunk at eye level.
  const spine=[];
  for(let k=0;k<=12;k++){
   const t=k/12,base=trunk(t),axis=trunk(Math.min(1,t+.02)).sub(trunk(Math.max(0,t-.02))).normalize();
   const u=axis.clone().cross(Z).normalize(),v=axis.clone().cross(u).normalize();
   spine.push(Array.from({length:10},(_,j)=>{
    const a=j*Math.PI/5,rr=rad(t)*(.90+.16*rand(i,j)+.03*Math.cos(3*a+t*3));
    return base.clone().addScaledVector(u,rr*Math.cos(a)).addScaledVector(v,rr*Math.sin(a));
   }));
  }
  for(let k=0;k<12;k++)for(let j=0;j<10;j++){
   const m=(j+1)%10,t=wood.clone().lerp(lift,.16+.34*rand(i,j)).multiplyScalar(.92+.16*rand(k,j));
   tri(0,spine[k][j],spine[k][m],spine[k+1][m],t);tri(0,spine[k][j],spine[k+1][m],spine[k+1][j],t);
  }
  for(let j=0;j<17;j++){
   const t=.27+j*.039,i0=i*37+j,theta=j*2.399963+i*1.02;
   const d=dir(theta).addScaledVector(wind,.17*p.bend).normalize(),s=V(-d.z,0,d.x);
   const w=h*(.153+.194*Math.sin(Math.PI*(j+1)/19))*(.78+.33*rand(i,j));
   const a=trunk(t),b=a.clone().addScaledVector(d,w*.47).addScaledVector(Y,w*.25),c=b.clone().addScaledVector(d,w*.39).addScaledVector(Y,w*.24),e=c.clone().addScaledVector(d,w*.23).addScaledVector(Y,w*.18);
   tube(a,b,h*.028*(1-t),.075,wood,i0);tube(b,c,.075,.045,wood.clone().lerp(lift,.28),i0);tube(c,e,.045,.017,lift,i0);
   branches++;
   for(let k=0;k<9;k++){
    const spine=k<4?b.clone().lerp(c,.17+k*.207):c.clone().lerp(e,.13+(k-4)*.183);
    const sign=k%2===0?1:-1,L=.39+.51*rand(i0,k),grow=spine.clone().addScaledVector(s,sign*L).addScaledVector(d,L*.59).addScaledVector(Y,L*(.45+.62*rand(j,k)));
    tube(spine,grow,.026,.008,lift,i0+k,4);
    for(let u=0;u<10;u++){
     const q=.14+.093*u,a=spine.clone().lerp(grow,q),k0=i0*99+k*11+u;
     const theta=u*2.4+i0,fan=dir(theta).addScaledVector(d,.42).addScaledVector(Y,.31+.31*rand(k0,i)).normalize();
     const autumn=Math.max(0,rand(k0,53)-(.74-p.leaf*.29)),temp=(.11+p.leaf*.34)*rand(i0,k0);
     const tint=leafbase.clone().lerp(tipbase,.52+.39*rand(i0,k)).lerp(lightgreen,temp).lerp(ochre,autumn*.89);
     leaf(a,fan,.128+.20*rand(k0,9),.057+.069*rand(k0,10),tint,k0);
    }
   }
  }
 }
 const materials=[
  new T.MeshStandardMaterial({vertexColors:true,roughness:.94}),
  new T.MeshStandardMaterial({vertexColors:true,roughness:.88,side:T.DoubleSide,emissive:'#2b4725',emissiveIntensity:.13})
 ],geos=[];
 for(const i of [0,1]){
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P[i],3)).setAttribute('color',new T.Float32BufferAttribute(A[i],3));
  g.computeVertexNormals();g.computeBoundingSphere();geos.push(g);
  const m=new T.Mesh(g,materials[i]);m.castShadow=true;m.receiveShadow=true;root.add(m);
 }
 return {root,receipt:{trees:sites.length,leaves:totalLeaves,mainBranches:branches,draws:2,allGrounded:true},dispose(){[...geos,...materials].forEach(g=>g.dispose());}};
}
