import * as T from 'three';
import {coldwaterStep} from './frostglass-inlet-field.mjs';
import {groundAtWalk} from './world.mjs';
import {coatColdwaterAshlar} from './frostglass-harbor-stone.mjs';
import {coatFrostglassMarketWood} from './frostglass-market-surfaces.mjs';
const P=coldwaterStep(324),D=coldwaterStep(325),n=new T.Vector2(D.x-P.x,D.z-P.z).normalize();
const landmark={x:P.x-13.3*n.y,z:P.z+13.3*n.x};
const y=groundAtWalk(landmark.x,landmark.z)+.34,a0=Math.atan2(n.x,n.y)-.391;
const V=(x,y,z)=>new T.Vector3(x,y,z),C=c=>new T.Color(c),Y=V(0,1,0),N=8;
const rng=(i,j)=>{const z=Math.sin(i*37.29+j*117.82)*53146.6;return z-Math.floor(z);};
export const chartRelayNear=(x,z)=>Math.hypot(x-landmark.x,z-landmark.z)<1550;
export const chartRelayClear=(x,z)=>Math.hypot(x-landmark.x,z-landmark.z)>7.9;
export const CHART_RELAY=Object.freeze({...landmark,y,roofTip:y+26.8});
export function buildChartRelay(){
 const root=new T.Group();root.position.set(landmark.x,0,landmark.z);
 const positions=[],colors=[],stones=[],cl=[],panes=[],pc=[],boxes=[],q=new T.Object3D();
 const lacquer=C('#893e34'),dark=C('#4b352c'),wood=C('#673f32'),green=C('#536e66'),copper=C('#745f44'),trim=C('#ab9169');
 const stone=C('#8b8270'),plaster=C('#c9b48e'),glass=C('#f7bf75');
 const radial=(i,r,height)=>V(r*Math.cos(a0+i*2*Math.PI/N),y+height,r*Math.sin(a0+i*2*Math.PI/N));
 function face(P,A,a,b,c,t){for(const p of [a,b,c]){P.push(...p.toArray());A.push(...t.toArray());}}
 function qd(P,A,a,b,c,d,t){face(P,A,a,b,c,t);face(P,A,a,c,d,t);}
 const surface=(a,b,c,d,t)=>qd(positions,colors,a,b,c,d,t);
 const footing=(a,b,c,d,t)=>qd(stones,cl,a,b,c,d,t);
 const paper=(a,b,c,d,t)=>qd(panes,pc,a,b,c,d,t);
 function add(p,s,c,r=new T.Quaternion(),kind=0){boxes.push({p,s,c,r,kind});}
 function beam(a,b,w,d,c,kind=0){
  const k=b.clone().sub(a);add(a.clone().lerp(b,.5),V(w,k.length(),d),c,new T.Quaternion().setFromUnitVectors(Y,k.normalize()),kind);
 }
 function edge(i,r,h,t){return radial(i,r,h).lerp(radial(i+1,r,h),t);}
 function ring(r,h,width,c){
  for(let i=0;i<N;i++)beam(radial(i,r,h),radial(i+1,r,h),width,width,c);
 }
 let base=-.8;
 for(let i=0;i<N;i++){
  const p=radial(i,8.2,0);base=Math.min(base,groundAtWalk(p.x+landmark.x,p.z+landmark.z)-y-.23);
 }
 const tiers=[[8.05,base],[8.01,-.34],[7.86,.17],[7.51,.62],[7.32,1.13],[7.11,1.31]];
 for(let k=0;k<tiers.length-1;k++){
  const [r,h]=tiers[k],[rr,hh]=tiers[k+1],rows=Math.max(1,Math.ceil((hh-h)/.44));
  for(let j=0;j<rows;j++)for(let i=0;i<N;i++){
   const l=j/rows,m=(j+1)/rows,loR=r+(rr-r)*l,hiR=r+(rr-r)*m,a=h+(hh-h)*l,b=h+(hh-h)*m;
   for(let u=0;u<10;u++){
    const lo=u/10+.0015,hi=(u+1)/10-.0015;
    footing(edge(i,loR,a+.007,lo),edge(i,loR,a+.007,hi),edge(i,hiR,b-.007,hi),edge(i,hiR,b-.007,lo),stone.clone().multiplyScalar(.64+.43*rng(i*9+u,j+k*17)));
   }
  }
 }
 for(let i=0;i<N;i++){
  footing(radial(i,7.11,1.31),radial(i+1,7.11,1.31),radial(i+1,6.30,1.32),radial(i,6.30,1.32),trim);
  const wall=plaster.clone().multiplyScalar(.80+.20*rng(i,3));
  // The lower drum uses inset open alcoves between leaning buttresses.
  surface(edge(i,5.34,1.31,0),edge(i,5.34,1.31,1),edge(i,5.34,8.9,1),edge(i,5.34,8.9,0),dark);
  for(const j of [0,1]){
   const u=j===0?0:.74,v=j===0?.26:1;
   surface(edge(i,6.14,1.32,u),edge(i,6.14,1.32,v),edge(i,6.06,8.83,v),edge(i,6.06,8.83,u),wall);
   for(const t of [u,v])beam(edge(i,6.22,1.33,t),edge(i,6.11,8.93,t),.22,.24,lacquer);
  }
  surface(edge(i,6.10,6.13,.26),edge(i,6.10,6.13,.74),edge(i,6.06,8.84,.74),edge(i,6.06,8.84,.26),wall);
  for(const t of [.35,.43,.50,.57,.65]){
   beam(edge(i,5.56,2.,t),edge(i,5.56,5.97,t),.071,.09,wood);
  }
  beam(radial(i,6.27,1.24),radial(i,6.18,9.59),.42,.43,lacquer);
  beam(radial(i,6.24,7.43),radial(i+1,6.24,7.43),.23,.23,wood);
  // Continuous fascia meets the lower roof at its eave instead of leaving
  // literal daylight through the column bay beneath the copper profile.
  surface(radial(i,6.11,8.79),radial(i+1,6.11,8.79),radial(i+1,6.71,10.43),radial(i,6.71,10.43),dark);
 }
 ring(6.26,8.68,.25,lacquer);ring(6.27,6.12,.31,dark);
 ring(5.19,13.01,.24,lacquer);ring(5.06,18.45,.22,copper);
 for(let i=0;i<N;i++){
  // The chart chamber is surrounded on all eight sides by translucent
  // lattice panes, not a bright painted box. Corners rise into the roof.
  const lower=13.1,top=18.38,r=4.48;
  beam(radial(i,4.91,12.),radial(i,4.89,18.75),.36,.39,lacquer);
  for(let j=0;j<12;j++){
   const t=.079+j*.0705,u=t+.062;
   const tint=glass.clone().multiplyScalar(.59+.22*rng(i,j));
   paper(edge(i,r,lower,t),edge(i,r,lower,u),edge(i,r,top,u),edge(i,r,top,t),tint);
   beam(edge(i,r+.080,lower,t),edge(i,r+.080,top,t),.050,.060,wood);
  }
  for(let k=1;k<4;k++){
   const h=lower+k*(top-lower)/4;
   beam(edge(i,r+.14,h,.05),edge(i,r+.14,h,.95),.080,.076,lacquer);
  }
  for(let k=0;k<=7;k++){
   const t=k/7;
   beam(edge(i,5.53,12.10,t),edge(i,5.53,13.24,t),.095,.105,lacquer);
  }
  beam(radial(i,5.55,13.24),radial(i+1,5.55,13.24),.14,.14,lacquer);
  beam(radial(i,5.59,12.28),radial(i+1,5.59,12.28),.16,.15,wood);
 }
 let shinglePanels=0;
 for(const [r,h,span,nose,age] of [[7.16,9.56,2.69,4.74,0],[6.32,18.60,5.63,1.04,1]]){
  function roof(i,t,v){
   const radius=r+(nose-r)*v,hgt=h+span*v**.66+.43*(1-v)**4*(Math.abs(t-.5)*2)**3;
   return edge(i,radius,hgt,t);
  }
  for(let i=0;i<N;i++){
   for(let j=0;j<18;j++)for(let k=0;k<12;k++){
    const a=j/18,b=k/12,u=(j+1)/18,v=(k+1)/12;
    const tone=green.clone().lerp(copper,.44*age+.30*rng(i*17+j,k+39)).multiplyScalar(.76+.32*rng(j+i*3,k));
    surface(roof(i,a,b),roof(i,u,b),roof(i,u,v),roof(i,a,v),tone);
    shinglePanels++;
   }
   for(let j=0;j<23;j++)beam(roof(i,j/23,0),roof(i,(j+1)/23,0),.14,.16,copper);
   for(let j=0;j<10;j++)beam(roof(i,0,j/10),roof(i,0,(j+1)/10),.18,.17,copper);
  }
 }
 for(let i=0;i<N;i++){
  surface(radial(i,.95,24.11),radial(i+1,.95,24.11),radial(i+1,.54,25.07),radial(i,.54,25.07),copper);
  surface(radial(i,.54,25.07),radial(i+1,.54,25.07),radial(i+1,.24,26.62),radial(i,.24,26.62),trim);
 }
 ring(.67,24.89,.15,copper);ring(.47,25.28,.15,trim);
 beam(V(0,y+25.3,0),V(0,y+26.8,0),.139,.14,dark);
 function mesh(P,A,material,shade){
  const geo=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('color',new T.Float32BufferAttribute(A,3));geo.computeVertexNormals();geo.computeBoundingSphere();
  const m=new T.Mesh(geo,material);m.castShadow=shade;m.receiveShadow=shade;root.add(m);return geo;
 }
 const materials=[
  new T.MeshStandardMaterial({vertexColors:true,roughness:.87,side:T.DoubleSide}),
  coatColdwaterAshlar(new T.MeshStandardMaterial({vertexColors:true,roughness:.92,side:T.DoubleSide}),{weight:.74}),
  new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}),
  new T.MeshStandardMaterial({roughness:.85})
 ];
 coatFrostglassMarketWood(materials[3]);
 const bbox=new T.BoxGeometry();bbox.setAttribute('aMarketSurface',new T.InstancedBufferAttribute(Float32Array.from(boxes,a=>a.kind),1));
 const parts=[mesh(positions,colors,materials[0],true),mesh(stones,cl,materials[1],true),mesh(panes,pc,materials[2],false),bbox];
 const out=new T.InstancedMesh(bbox,materials[3],boxes.length);
 boxes.forEach((p,i)=>{q.scale.copy(p.s);q.position.copy(p.p);q.quaternion.copy(p.r);q.updateMatrix();out.setMatrixAt(i,q.matrix);out.setColorAt(i,p.c);});
 out.castShadow=true;out.receiveShadow=true;out.computeBoundingSphere();root.add(out);
 return {root,receipt:{heightMetres:26.8,tiers:2,faces:8,litPanes:96,shinglePanels,draws:4,groundSocketDepth:-base},dispose(){out.dispose();[...parts,...materials].forEach(g=>g.dispose());}};
}
