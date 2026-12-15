import * as T from 'three';
import {FROSTGLASS,FROST_QUAYS,frostQuaySeat,frostQuayLocal} from './frostglass-inlet-field.mjs';
import {needleClimbStep,needleClimbPoint,NEEDLE_CLIMB_METRES} from './frostglass-needle-climb-field.mjs';
import {groundAtWalk} from './world.mjs';
import {coatColdwaterAshlar} from './frostglass-harbor-stone.mjs';
import {coatFrostglassMarketWood} from './frostglass-market-surfaces.mjs';

const C=x=>new T.Color(x),V=(x,y,z)=>new T.Vector3(x,y,z),Y=V(0,1,0);
const direction=FROST_QUAYS[1].dir,origin=frostQuaySeat(1,0,0),r=(x,z)=>{const t=Math.sin(x*67.4+z*39.37)*31469.11;return t-Math.floor(t);};
const slate=['#938e7c','#7d8785','#777768','#a39b86','#878a78','#727d7a'].map(C);
const cedar=C('#764436'),green=C('#4e685d'),dark=C('#56483f'),weathered=C('#b7a987');
export function needleClimbNear(x,z){return Math.hypot(x-origin.x,z-origin.z)<1430;}
export function needleClimbWorld(m){const p=needleClimbStep(m);return frostQuaySeat(1,p.u,p.w);}
export function needleClimbProgress(x,z){const p=frostQuayLocal(1,x,z);return needleClimbPoint(p.w,p.u);}
export const needleClimbEntry=()=>{const a=needleClimbWorld(1.22),b=needleClimbWorld(10.0);return {...a,yaw:Math.atan2(b.x-a.x,b.z-a.z),pitch:-.02};};
function local(w,u,y=null){
 const p=frostQuaySeat(1,u,w);
 return V(w,y??groundAtWalk(p.x,p.z),u*direction);
}
function at(m,x,h=0){
 const p=needleClimbStep(m),a=needleClimbStep(m-.28),b=needleClimbStep(m+.28),dw=b.w-a.w,du=b.u-a.u,z=1/Math.max(.001,Math.hypot(dw,du));
 const point=local(p.w+x*du*z,p.u-x*dw*z);point.y+=h;return point;
}
export function buildNeedleClimb(){
 const root=new T.Group(),pos=[],colors=[],roofP=[],roofC=[],Q=[],obj=new T.Object3D();
 root.position.set(origin.x,0,origin.z);root.rotation.y=FROSTGLASS.yaw;
 function triangle(a,b,c,t,roof=false){const p=roof?roofP:pos,v=roof?roofC:colors;for(const n of [a,b,c]){p.push(...n.toArray());v.push(...t.toArray());}}
 function quad(a,b,c,d,t,e=false){triangle(a,b,c,t,e);triangle(a,c,d,t,e);}
 const box=(p,w,h,d,c,kind=0,rot=new T.Quaternion())=>Q.push({p,w,h,d,c,kind,rot});
 function beam(a,b,w,d,c,kind=0){const u=b.clone().sub(a);box(a.clone().lerp(b,.5),w,u.length(),d,c,kind,new T.Quaternion().setFromUnitVectors(Y,u.normalize()));}
 let flags=0,roughSteps=0,posts=0;
 for(let lane=0;lane<7;lane++)for(let d=(lane%2)*.17,j=1;d<NEEDLE_CLIMB_METRES-.18;j++){
  const l=Math.min(NEEDLE_CLIMB_METRES-d,.49+.76*r(j,lane)),s=(lane-3)*.562,w=.49+.047*r(j+27,lane);
  const a=at(d+.057,s-w*.5,.033),b=at(d+l-.069,s-w*.5,.038),c=at(d+l-.034,s+w*.50,.043),e=at(d+.034,s+w*.50,.040),n=at(d+l*.49,s,.058+.013*r(j+11,lane));
  const t=slate[(j+lane)%6].clone().multiplyScalar(.87+.24*r(j,lane+15));
  triangle(a,b,n,t);triangle(b,c,n,t);triangle(c,e,n,t);triangle(e,a,n,t);
  if(lane===0||lane===6)roughSteps++;else flags++;
  d+=l;
 }
 for(const [side,start,end] of [[-1,11,46],[1,53,94],[-1,97,114]]){
  for(let d=start;d<end;d+=2.8){
   const a=at(d,side*2.22,.88),b=at(Math.min(d+2.8,end),side*2.22,.88);
   if(d+2.8<end)beam(a,b,.105,.13,cedar);
   beam(at(d,side*2.22,-.36),a,.22,.24,weathered,1);
   if(d+2.8<end)beam(at(d,side*2.22,.41),at(d+2.8,side*2.22,.41),.061,.063,dark);
   posts++;
  }
 }
 const cap=needleClimbStep(NEEDLE_CLIMB_METRES),h=cap.y;
 box(local(cap.w-2.85,cap.u-.58,h-.205),2.91,.46,5.47,slate[2],1);
 for(let k=0;k<9;k++)for(let j=0;j<6;j++){
  const w=cap.w-4.38+k*.96,u=cap.u-3.3+j*.91;
  quad(local(w+.03,u+.04,h+.061),local(w+.91,u+.04,h+.061),local(w+.91,u+.87,h+.061),local(w+.03,u+.87,h+.061),slate[(j*3+k)%6]);
 }
 for(const w of [-3.72,3.72])for(const u of [-2.72,1.28]){
  const p=local(cap.w+w,cap.u+u);
  box(p.clone().add(V(0,.10,0)),.68,1.15,.64,weathered,1);
  beam(p.clone().add(V(0,.54,0)),local(cap.w+w,cap.u+u,h+4.2),.24,.25,cedar);
 }
 const arch=(x,z)=>local(cap.w+4.49*x,cap.u-.79+2.75*z,h+4.05+1.52*(1-Math.abs(z)**.76)+.49*Math.abs(x)**5*Math.abs(z)**5);
 for(let i=0;i<30;i++)for(let j=0;j<16;j++){
  const a=-1+i/15,b=-1+j/8,x=a+1/15,y=b+1/8;
  quad(arch(a,b),arch(x,b),arch(x,y),arch(a,y),green.clone().multiplyScalar(.80+.26*r(i,j)),true);
 }
 for(const z of [-1,0,1])for(let j=0;j<18;j++){const a=-1+j/9;beam(arch(a,z),arch(a+1/9,z),.13,.13,z===0?dark:cedar);}
 for(const x of [-1,1])for(let j=0;j<8;j++){const a=-1+j/4;beam(arch(x,a),arch(x,a+.25),.12,.13,cedar);}
 for(const x of [-2.47,0,2.47]){
  box(local(cap.w+x,cap.u-.54,h+2.05),.75,.064,1.32,weathered);
  box(local(cap.w+x,cap.u-.54,h+1.58),.075,.82,1.20,cedar);
 }
 function part(a,b,m){
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(a,3)).setAttribute('color',new T.Float32BufferAttribute(b,3));g.computeVertexNormals();g.computeBoundingSphere();
  const mesh=new T.Mesh(g,m);mesh.receiveShadow=true;mesh.castShadow=true;root.add(mesh);return g;
 }
 const ma=coatColdwaterAshlar(new T.MeshStandardMaterial({vertexColors:true,roughness:.91,side:T.DoubleSide}),{weight:.55});
 const roofMat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.89});
 const bg=new T.BoxGeometry(),bm=new T.MeshStandardMaterial({roughness:.85});coatFrostglassMarketWood(bm);
 bg.setAttribute('aMarketSurface',new T.InstancedBufferAttribute(Float32Array.from(Q,a=>a.kind),1));
 const geos=[part(pos,colors,ma),part(roofP,roofC,roofMat),bg];
 const out=new T.InstancedMesh(bg,bm,Q.length);Q.forEach((p,i)=>{obj.position.copy(p.p);obj.scale.set(p.w,p.h,p.d);obj.quaternion.copy(p.rot);obj.updateMatrix();out.setMatrixAt(i,obj.matrix);out.setColorAt(i,p.c);});
 out.castShadow=true;out.receiveShadow=true;out.computeBoundingSphere();root.add(out);
 return {root,receipt:{metres:Math.round(NEEDLE_CLIMB_METRES),ascent:30.8,flags,vergeStones:roughSteps,posts,draws:3,roofedLookout:true},dispose(){out.dispose();[...geos,bm,ma,roofMat].forEach(a=>a.dispose());}};
}
