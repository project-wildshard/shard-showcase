import * as T from 'three';
const V=(...p)=>new T.Vector3(...p),C=x=>new T.Color(x),tau=Math.PI*2,S=T.MathUtils.smoothstep;
const start=22.36,end=58.35,home=z=>-40.04+.17*Math.sin((z-24)*.27)+.10*Math.sin(z*.71);
const span=z=>(1.095+.119*Math.sin(z*.29)+.072*Math.sin(z*.87))*Math.min(.84+.42*S(z,start,start+1.1),.84+.42*(1-S(z,end-1.2,end)),1);
const R=(a,b)=>{const n=Math.sin(a*87.417+b*24.981+.342)*37869.312;return n-Math.floor(n);};
const p=['#3f5748','#4c5f43','#637e55','#88956a','#627c63','#987943'].map(C);
function batch(){
 const v=[],l=[],i=[];
 function push(pts,colors,indices){const at=v.length/3;for(const t of pts)v.push(...t.toArray());for(const c of colors)l.push(...c.toArray());i.push(...indices.map(n=>n+at));}
 return {push,points:v,mesh(name,rough){
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(v,3)).setAttribute('color',new T.Float32BufferAttribute(l,3)).setIndex(i);
  g.computeVertexNormals();g.computeBoundingBox();g.computeBoundingSphere();
  const m=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:rough}));
  m.name=name;m.receiveShadow=true;return m;
 }};
}
function excluded(z){
 return (z>24.10&&z<31.48)||(Math.abs(z-34.02)<2.11)||(Math.abs(z-51.85)<1.60)||z<22.92||z>57.78;
}
function ribbon(dst,a,dir,h,w,seed,c){
 const P=[],I=[],Cs=[],u=V(dir.z,0,-dir.x),N=7;
 const wide=R(seed,7),sweep=.115+.35*R(seed,36);
 for(let j=0;j<=N;j++){
  const t=j/N,center=a.clone().addScaledVector(dir,sweep*t**1.37).add(V(0,h*(t-.24*t*t*t),0));
  const width=w*Math.max(.016,Math.sin((.055+.945*t)*Math.PI)**.73),turn=(wide-.5)*.67*t;
  const edge=u.clone().multiplyScalar(Math.cos(turn)*width).add(V(0,Math.sin(turn)*width,0));
  const c0=c.clone().multiplyScalar(.62+.43*t+.17*R(seed,j));
  P.push(center.clone().sub(edge),center.clone().add(V(0,width*.175,0)),center.clone().add(edge));
  Cs.push(c0.clone().multiplyScalar(.92),c0.clone().multiplyScalar(1.08),c0);
  if(j){const n=j*3;I.push(n-3,n,n-2,n-2,n,n+1,n-2,n+1,n-1,n-1,n+1,n+2);}
 }
 dst.push(P,Cs,I);
}
function stem(dst,a,b,r,c){
 const v=b.clone().sub(a).normalize(),s=v.clone().cross(V(0,0,1)).normalize(),t=v.clone().cross(s).normalize();
 const P=[],Cs=[],I=[],N=6;
 for(let j=0;j<2;j++)for(let i=0;i<N;i++){
  const u=i*tau/N,k=i===0?.91:1,r0=r*(j===0?1:.79)*k;
  const p0=(j===0?a:b).clone().addScaledVector(s,Math.cos(u)*r0).addScaledVector(t,Math.sin(u)*r0);
  P.push(p0);Cs.push(c.clone().multiplyScalar(.80+.22*Math.abs(Math.cos(u))));
  if(j){const q=(i+1)%N;I.push(i,q,i+N,q,q+N,i+N);}
 }
 dst.push(P,Cs,I);
}
function iris(dst,o,seed){
 const hue=C(seed%2?'#bfac83':'#a09aa8'),core=C('#cca157');
 for(let j=0;j<5;j++){
  const r=j*tau/5+.53*R(seed,8),along=V(Math.cos(r),0,Math.sin(r)),side=V(-Math.sin(r),0,Math.cos(r));
  const points=[o.clone(),o.clone().addScaledVector(along,.033).addScaledVector(side,.027).add(V(0,.057,0)),
   o.clone().addScaledVector(along,.102).add(V(0,.033+.021*R(seed,j),0)),
   o.clone().addScaledVector(along,.045).addScaledVector(side,-.029).add(V(0,.042,0)),
   o.clone().addScaledVector(along,.046).add(V(0,.057,0))];
  dst.push(points,[core,hue,hue.clone().multiplyScalar(1.10),hue,core.clone().lerp(hue,.40)],[0,1,4,1,2,4,2,3,4,3,0,4]);
 }
}
export function buildWatercourtBankGardens(scene){
 const root0=scene.getObjectByName('Working Watercourt · raised bridge and cut stone basin');
 const water=scene.getObjectByName('Working Watercourt · animated planar reflection');
 if(!root0?.isGroup||!water?.isMesh||Math.abs(water.position.y+.31)>.001)
  throw Error('Expected original working basin and calibrated water level');
 const geometry=water.geometry,leaves=batch(),blossoms=batch(),places=[];
 let shoots=0,flowerHeads=0;
 for(const [j,c] of [23.53,32.05,36.87,38.12,39.16,41.93,43.44,44.73,46.10,47.42,50.07,54.14,56.96].entries())for(const side of [-1,1]){
  if((j+side)%5===2)continue;
  for(let i=0;i<3+Math.floor(4*R(j,side));i++){
   const k=j*173+i*79+side*491,z=c+.53*(R(k,3)-.5)+side*.31;
   if(excluded(z-.37)||excluded(z+.37))continue;
   // The broad direction changes between clear walkable bridges but every
   // planted crown stays submerged inside the signed conduit opening.
   const x=home(z)+side*(span(z)-.20-.085*R(k,5)),y=-.43+.021*(R(k,7)-.5);
   const root=V(x,y,z);places.push([x,y,z]);
   for(let s=0;s<4+Math.floor(4*R(k,8));s++){
    const a=side<0?0:Math.PI,u=a+(R(k+s,19)-.5)*1.55,dir=V(Math.cos(u),0,Math.sin(u));
    const h=.27+.52*R(k+s,25),w=.023+.022*R(k+s,7);
    ribbon(leaves,root,dir,h,w,k+s*31,p[(j+s+4)%p.length].clone().multiplyScalar(.82+.25*R(k,s)));
    shoots++;
   }
   if(i%2===0){
    const b=root.clone().add(V(-side*(.11+.092*R(k,11)),.48+.29*R(k,15),.12*(R(k,19)-.5)));
    stem(leaves,root,b,.008,p[3]);
    if((i+j)%3===1)iris(blossoms,b,k);
    else stem(blossoms,b.clone().add(V(0,-.025,0)),b.clone().add(V(0,.029,0)),.015,C('#766348'));
    flowerHeads++;
   }
  }
 }
 const root=new T.Group();root.name='Watercourt bank gardens · rooted reeds and pale water irises';
 root.add(leaves.mesh('Braided rooted reed ribbons',.92),blossoms.mesh('Iris flowers and ripened seed heads',.85));
 for(let i=0;i<leaves.points.length;i+=3){
  const [x,_,z]=leaves.points.slice(i,i+3);
  if(excluded(z)||Math.abs(x-home(z))>span(z)+.020)throw Error('A plant leaked outside its original working bank '+[x,z].map(v=>v.toFixed(2)));
 }
 if(places.length<55||flowerHeads<15)throw Error('The working water boundary is not adequately covered '+[places.length, flowerHeads]);
 scene.add(root);
 const toggle=on=>{
  if(water.geometry!==geometry)throw Error('Native bank/water geometry changed');
  root.visible=!!on;
 };
 return {root,toggle,receipt:{sceneryOnly:true,originalConduitAndCrossingsUnchanged:true,rootedPockets:places.length,modeledReedBlades:shoots,flowerAndSeedHeads:flowerHeads,
  originalConduitLengthMeters:+(end-start).toFixed(2),twoBridgeSpansClear:true,pumpHouseApronClear:true,nativeTraversalUnchanged:true,addedColliders:0,drawBatches:2}};
}
