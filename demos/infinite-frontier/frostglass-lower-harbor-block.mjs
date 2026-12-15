import * as T from 'three';
import {coldwaterStep} from './frostglass-inlet-field.mjs';
import {groundAtWalk} from './world.mjs';
import {coatFrostglassMarketWood} from './frostglass-market-surfaces.mjs';
import {coatColdwaterAshlar} from './frostglass-harbor-stone.mjs';

const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),Y=V(0,1,0),C=v=>new T.Color(v),o=coldwaterStep(385);
const palette=['#9a503a','#486e66','#7a5c44','#745949','#5d6659'].map(C);
const cloth=[C('#8e4533'),C('#57817a'),C('#b4ad84')],paper=C('#dac394'),wood=C('#78503d'),dark=C('#3c3933'),stone=C('#85877a'),lime=C('#bcb093');
const r=(a,b)=>{const c=Math.sin(a*42.93+b*77.13)*53753.017;return c-Math.floor(c);};
const sites=[
 [344,12.1,11.3,8.1,6.7,0],[359,-13.9,11.6,8.9,7.1,1],
 [369,13.7,13.5,8.8,8.0,2],[379,26.5,12.6,9.8,7.2,1],
 [387,-14.8,13.6,8.3,6.7,3],[398,12.2,14.4,8.0,7.8,4],
 [413,-13.9,12.0,8.4,8.7,0],[428,13.7,15.0,8.8,7.2,1]
];
function axes(d){
 const a=coldwaterStep(d),p=coldwaterStep(d-.4),n=coldwaterStep(d+.4),v=V(n.x-p.x,0,n.z-p.z).normalize(),q=V(v.z,0,-v.x);
 return {a,v,q};
}
function spot(d,w){
 const {a,q}=axes(d),x=a.x+q.x*w,z=a.z+q.z*w;return V(x-o.x,groundAtWalk(x,z),z-o.z);
}
const footprints=sites.map(([d,w,wide,deep,high,kind])=>{const {v,q}=axes(d);return {d,w,wide,deep,high,kind,v,q,p:spot(d,w)};});
export function lowerHarborNear(x,z){return Math.hypot(x-o.x,z-o.z)<1300;}
export function lowerHarborClear(x,z){
 const p=V(x-o.x,0,z-o.z);
 return footprints.every(({p:a,v,q,wide,deep})=>{const d=p.clone().sub(a);return Math.abs(d.dot(v))>wide*.52||Math.abs(d.dot(q))>deep*.52;});
}
export function lowerHarborEntry(){const a=coldwaterStep(319),b=coldwaterStep(338);return {...a,yaw:Math.atan2(b.x-a.x,b.z-a.z),pitch:-.075};}
export function buildLowerHarborBlock(){
 const root=new T.Group(),P=[[],[]],Tints=[[],[]],inst=[],staticRoot=new T.Object3D();
 root.position.set(o.x,0,o.z);
 let slateFlags=0,bays=0,liveWindows=0,panels=0;
 function f(a,b,c,t,layer=0){for(const v of [a,b,c]){P[layer].push(...v.toArray());Tints[layer].push(...t.toArray());}}
 function quad(a,b,c,d,t,i=0){f(a,b,c,t,i);f(a,c,d,t,i);}
 const box=(p,w,h,d,t,k=0,q=new T.Quaternion())=>inst.push({p,w,h,d,t,k,q});
 function beam(a,b,w,d,t,k=0){const delta=b.clone().sub(a);box(a.clone().lerp(b,.5),w,delta.length(),d,t,k,new T.Quaternion().setFromUnitVectors(Y,delta.normalize()));}
 for(let j=0;j<footprints.length;j++){
  const {p,v,q,wide,deep,high:h,w:offset,kind}=footprints[j],W=wide*.5,D=deep*.5;
  const s=offset>0?-1:1;
  const orient=new T.Quaternion().setFromAxisAngle(Y,Math.atan2(-v.z,v.x));
  const local=(x,y,z)=>p.clone().addScaledVector(v,x).addScaledVector(q,z*s).add(V(0,y,0));
  const put=(x,y,z,w,h,d,c,k=0)=>box(local(x,y,z),w,h,d,c,k,orient);
  const colors=palette[kind],paint=lime.clone().lerp(colors,.09+.16*r(kind,j));
  let lowest=-.71;
  for(const x of [-W,W])for(const z of [-D,D]){const a=local(x,0,z);lowest=Math.min(lowest,groundAtWalk(a.x+o.x,a.z+o.z)-a.y-.27);}
  put(0,(lowest+.35)/2,0,wide+.53,.35-lowest,deep+.57,stone,1);
  put(0,h*.55,-D,wide,h*.914,.37,paint,1);
  const h0=h*.45;
  for(const side of [-1,1]){
   put(side*W,h*.55,0,.35,h*.92,deep,paint,1);
   put(side*W,h*.54,D+.07,.235,h*.96,.29,wood);
   put(side*W,h*.54,-D-.12,.235,h*.96,.29,wood);
  }
  put(0,(h+h0)/2,D-.12,wide,h-h0,.30,paint,1);
  put(0,h0+.13,D+.04,wide+.30,.23,.22,wood);
  for(const x of [-W/3,W/3])put(x,h0*.58,D+.08,.25,h0,.26,wood);
  const n=j%3===0?3:4;
  for(let i=0;i<n;i++){
   const x=-W+wide*(i+.5)/n,y=h*.69,half=wide/(n*3.0),shut=(i+j)%4===0;
   put(x,y,D+.075,half*2,.99,.18,dark);
   if(shut){
    for(let k=0;k<6;k++)put(x-half+.08+k*half*.34,y,D+.20,.108,.94,.075,colors);
   }else{
    const t=i%2===j%2?paper:paper.clone().lerp(C('#6c7770'),.58);
    quad(local(x-half+.04,y-.449,D+.179),local(x+half-.04,y-.449,D+.179),local(x+half-.04,y+.449,D+.179),local(x-half+.04,y+.449,D+.179),t,1);liveWindows++;
    for(let k=0;k<=4;k++)put(x-half+k*half*.50,y,D+.225,.047,.96,.071,wood);
   }
   put(x,y-.51,D+.265,half*2.23,.079,.27,wood);
  }
  for(let i=0;i<3;i++){
   const x=(i-1)*wide/3,half=wide*.134;
   put(x,h0*.55,D-.89,half*2,h0*.77,.16,dark);
   put(x,h0*.18,D-.39,half*1.96,.54,.90,i%2===0?wood:colors);
   if(i===1||j%4===0){
    put(x,h0*.59,D+.02,half*1.94,h0*.69,.14,colors);
    for(let b=0;b<6;b++)put(x+(b-2.5)*half*.29,h0*.59,D+.12,.055,h0*.66,.077,dark);
   }else{bays++;
    for(let k=0;k<5;k++){
     const at=local(x-half*.83+k*half*.35,h0*.18+.38,D-.31),t=cloth[(k+j)%3],s=.12+.14*r(k,j);
     for(let b=0;b<8;b++){
      const a=b*Math.PI/4,c=(b+1)*Math.PI/4,z=.30+.16*r(k,j+41);
      quad(at.clone().add(V(.78*s*Math.cos(a),0,.78*s*Math.sin(a))),at.clone().add(V(.78*s*Math.cos(c),0,.78*s*Math.sin(c))),at.clone().add(V(s*Math.cos(c),z,s*Math.sin(c))),at.clone().add(V(s*Math.cos(a),z,s*Math.sin(a))),t);
     }
    }
   }
  }
  const flap=(a,b)=>local(a*W*.88,h0+.01-b*.72+.10*Math.cos(a*13+j)*b**1.8,D+.22+b*(j%3===0?1.56:1.16));
  for(let i=0;i<16;i++)for(let j0=0;j0<8;j0++){
   const a=-1+i*.125,b=j0/8;
   quad(flap(a,b),flap(a+.125,b),flap(a+.125,b+.125),flap(a,b+.125),cloth[(Math.floor(i/3)+j)%3]);
  }
  const ridge=(a,b)=>{
   const e=Math.abs(a),k=Math.abs(b),knee=kind%3===2?.50:.71,hip=Math.max(0,e-knee)*(kind%3===2?1.37:1.1);
   return local((W+1.14)*a,h-.21+(1-k**.84)*(1-hip)*(2.0+.69*r(kind,j))+.54*e**5*k**4,
    (D+1.09)*b*(1-.086*e**3)+.30*Math.sin(a*Math.PI)*k);
  };
  for(let i=0;i<32;i++)for(let j0=0;j0<17;j0++){
   const a=-1+i/16,b=-1+j0*2/17,t=colors.clone().multiplyScalar(.85+.23*r(i,j0+j*17));
   quad(ridge(a,b),ridge(a+1/16,b),ridge(a+1/16,b+2/17),ridge(a,b+2/17),t);panels++;
  }
  for(const b of [-1,0,1])for(let j0=0;j0<18;j0++){
   const a=-1+j0/9;beam(ridge(a,b),ridge(a+1/9,b),.116,.18,b===0?dark:colors);
  }
 }
 for(let k=0;k<7;k++)for(let d=318+(k%3)*.28,j=0;d<447;j++){
  const a=d,b=Math.min(d+.62+.53*r(j,k),447),w=(k-3)*.736,hw=.345;
  const lift=(p,y)=>{p.y+=y;return p;};
  const x=lift(spot(a+.025,w-hw),.065),y=lift(spot(b-.026,w-hw),.067),z=lift(spot(b-.026,w+hw),.058),v=lift(spot(a+.027,w+hw),.065);
  quad(x,y,z,v,stone.clone().lerp(lime,.24+.31*r(j,18)).multiplyScalar(.83+.16*r(j+k,k)));d=b;slateFlags++;
 }
 const m=[
  coatColdwaterAshlar(new T.MeshStandardMaterial({vertexColors:true,roughness:.89,side:T.DoubleSide}),{weight:.50}),
  new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}),
  new T.MeshStandardMaterial({roughness:.78})
 ];
 coatFrostglassMarketWood(m[2]);
 const geos=[];
 for(const i of [0,1]){
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P[i],3)).setAttribute('color',new T.Float32BufferAttribute(Tints[i],3));g.computeVertexNormals();g.computeBoundingSphere();
  const node=new T.Mesh(g,m[i]);node.castShadow=i===0;node.receiveShadow=i===0;root.add(node);geos.push(g);
 }
 const bg=new T.BoxGeometry();bg.setAttribute('aMarketSurface',new T.InstancedBufferAttribute(Float32Array.from(inst,a=>a.k),1));geos.push(bg);
 const boxBatch=new T.InstancedMesh(bg,m[2],inst.length);
 inst.forEach((a,i)=>{staticRoot.position.copy(a.p);staticRoot.scale.set(a.w,a.h,a.d);staticRoot.quaternion.copy(a.q);staticRoot.updateMatrix();boxBatch.setMatrixAt(i,staticRoot.matrix);boxBatch.setColorAt(i,a.t);});
 boxBatch.castShadow=true;boxBatch.receiveShadow=true;boxBatch.computeBoundingSphere();root.add(boxBatch);
 return {root,receipt:{houses:sites.length,workingBays:bays,loftWindows:liveWindows,roofPanels:panels,slateFlags,draws:3},dispose(){boxBatch.dispose();[...geos,...m].forEach(a=>a.dispose());}};
}
