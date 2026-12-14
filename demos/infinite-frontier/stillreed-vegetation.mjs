import * as T from 'three';
import {hash,groundAtWalk,WATER} from './world.mjs';
import {stillreedSeat} from './stillreed-floodplain.mjs';
const tau=Math.PI*2,C=x=>new T.Color(x),wind={value:0};

export function stillreedReedSeats(){
 const bins=[[],[]],base=256772;
 const put=(u,v,k)=>{
  const p=stillreedSeat(u,v),y=groundAtWalk(p.x,p.z);
  if(y<WATER-1.18||y>WATER+1.91)return;
  const q=stillreedSeat(u+1.1,v+.93),rise=Math.abs(y-groundAtWalk(q.x,q.z));
  if(rise>.73)return;
  const kind=(hash(k,8,base)>.51)?1:0,size=.67+hash(k,11,base)*1.05;
  bins[kind].push({...p,y,kind,size,yaw:hash(k,18,base)*tau,tint:hash(k,25,base)});
 };
 for(let k=0;k<4210;k++){
  const u=(hash(k,1,base)-.5)*916,v=176+854*hash(k,3,base);
  const fan=.5+.5*Math.sin(u*.078+Math.sin(v*.055)*3.9)*Math.cos(v*.081+Math.sin(u*.053)*3.7);
  if(hash(k,6,base)>.53+.30*fan)continue;
  put(u,v,k);
 }
 for(let k=0;k<300;k++)put(-183+324*hash(k,41,base),632+(hash(k,42,base)-.5)*69,k+4801);
 return bins;
}
function asset(type,lite=false){
 const blades=lite?8:14,curveSteps=lite?4:7,nHeads=lite?3:5,headSides=lite?5:7,rings=lite?3:5;
 const P=[],F=[],K=[];
 const add=(x,y,z,col)=>{const j=P.length/3;P.push(x,y,z);K.push(...col.toArray());return j;};
 const shades=['#536844','#77864e','#929d5e','#b49161'].map(C);
 const T0=(k)=>hash(k,type+38,50359);
 for(let j=0;j<blades;j++){
  const a=j*2.399963,x=Math.sin(a),z=Math.cos(a),r=.03+.32*T0(j),h=.91+.87*T0(j+48),
   wx=.073+.039*T0(j+93),curve=.30+.29*T0(j+18),col=shades[(j+type)%shades.length];
  const bank=.91+.23*hash(j,type,199717);let row=[];
  for(let k=0;k<=curveSteps;k++){
   const t=k/curveSteps,lean=curve*t*t,Y=h*t*(1.-.078*t*t),n=.09+.86*Math.sin(Math.PI*t*.95),
    span=wx*n*(1.-t*.97),X=x*(r+lean)+Math.sin(a*1.7+t)*t*.11,Z=z*(r+lean),
    tint=col.clone().multiplyScalar(bank*(.67+.57*t));
   const A=add(X-z*span,Y,Z+x*span,tint),B=add(X,Y+.021*Math.sin(t*Math.PI),Z,tint.clone().multiplyScalar(1.15)),D=add(X+z*span,Y,Z-x*span,tint);
   if(k)F.push(row[0],A,B,row[0],B,row[1],row[1],B,D,row[1],D,row[2]);row=[A,B,D];
  }
 }
 if(type){
  const stalk=C('#7d7250'),tips=C('#766144');
  for(let i=0;i<nHeads;i++){
   const a=i*tau/nHeads,h=1.8+T0(15+i)*.53,rx=Math.cos(a)*(.16+.12*T0(i+60)),rz=Math.sin(a)*(.16+.12*T0(i+60));
   for(let s=0;s<headSides;s++){
    const q=s*tau/headSides,b=(s+1)*tau/headSides;
    const point=(r,v,k,col)=>add(rx+Math.cos(k)*r+rx*v*.111,v,rz+Math.sin(k)*r+rz*v*.11,col);
    const A=point(.022,0,q,stalk),B=point(.022,0,b,stalk),E=point(.017,h,b,stalk),D=point(.017,h,q,stalk);
    F.push(A,B,E,A,E,D);
    for(let k=0;k<rings;k++){
     const end=.38,wa=.066*Math.sin((k+.38)/(rings+.47)*Math.PI),wb=.066*Math.sin((k+1.4)/(rings+.47)*Math.PI),
      a0=point(wa,h+k/rings*end,q,tips),a1=point(wa,h+k/rings*end,b,tips),b0=point(wb,h+(k+1)/rings*end,q,tips),b1=point(wb,h+(k+1)/rings*end,b,tips);
     F.push(a0,a1,b1,a0,b1,b0);
    }
   }
  }
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('color',new T.Float32BufferAttribute(K,3)).setIndex(F);
 g.computeVertexNormals();g.computeBoundingSphere();return g;
}
const m=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.92});
m.onBeforeCompile=s=>{
 s.uniforms.stillreedBreeze=wind;
 s.vertexShader='uniform float stillreedBreeze;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
   vec2 reedSeat=instanceMatrix[3].xz;
   float gust=.58*sin(stillreedBreeze*1.20+reedSeat.x*.121+reedSeat.y*.064)+.32*sin(stillreedBreeze*1.71+reedSeat.y*.211);
   float tip=clamp(position.y*.47,0.,1.);
   transformed.x+=gust*.32*tip*tip;
   transformed.z+=gust*.083*tip;
 `);
};
m.customProgramCacheKey=()=>'stillreed-instanced-wind-1';
const reedMeshes=[asset(0),asset(1)],liteMeshes=[asset(0,true),asset(1,true)];
export function makeStillreedVegetation(){
 const root=new T.Group(),seats=stillreedReedSeats(),origin=stillreedSeat(0,632);
 root.position.set(origin.x,0,origin.z);root.name='Stillreed native shore reed colonies';
 const obj=new T.Object3D(),h=new T.Color(),from=C('#afba8a'),to=C('#eee0b7');
 for(const [k,rows] of seats.entries()){
  const inst=new T.InstancedMesh(reedMeshes[k],m,rows.length);
  rows.forEach((r,i)=>{
   obj.position.set(r.x-origin.x,r.y-.055,r.z-origin.z);
   obj.rotation.set(.057*Math.sin(r.yaw),r.yaw,.062*Math.cos(r.yaw));
   obj.scale.set(r.size*.93,r.size,r.size*1.07);obj.updateMatrix();
   inst.setMatrixAt(i,obj.matrix);inst.setColorAt(i,h.copy(from).lerp(to,r.tint*.83).multiplyScalar(.87+.25*r.tint));
  });
  inst.computeBoundingSphere();inst.receiveShadow=true;root.add(inst);
 }
 const count=()=>root.children.reduce((a,b)=>a+b.geometry.index.count/3*b.count,0);
 const status={shorelineClumps:seats[0].length,seedHeadClumps:seats[1].length,drawBatches:2,quality:'full',drawnClumps:seats[0].length+seats[1].length,foliageTriangles:count()};
 return {root,status,update(t,lite=false,aerial=false){
  wind.value=t;
  const q=aerial?'aerial':lite?'simple':'full';if(status.quality===q)return;
  for(const [i,inst] of root.children.entries()){
   inst.geometry=(lite||aerial?liteMeshes:reedMeshes)[i];
   inst.count=aerial?Math.floor(seats[i].length*.42):seats[i].length;
   inst.computeBoundingSphere();
  }
  status.quality=q;status.drawnClumps=root.children.reduce((a,x)=>a+x.count,0);status.foliageTriangles=count();
 },dispose(){root.children.forEach(x=>x.dispose());}};
}
