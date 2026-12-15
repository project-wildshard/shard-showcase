import {seedSaltPlanter} from './frostglass-salt-planter.mjs';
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
export function needleBelvedereClear(x,z){
 const p=frostQuayLocal(1,x,z),cap=needleClimbStep(NEEDLE_CLIMB_METRES);
 const w=p.w-cap.w,u=p.u-cap.u;
 if(Math.abs(w)<5.3&&Math.abs(u-3.95)<.38)return false;
 if(u>-.38&&u<4.13&&Math.abs(Math.abs(w)-5.18)<.31&&(w>0||u<.04||u>2.22))return false;
 return true;
}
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
 const root=new T.Group(),pos=[],colors=[],roofP=[],roofC=[],plantP=[],plantC=[],Q=[],obj=new T.Object3D();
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
 // The open pavilion stands on a broad front apron. Its low red
 // balustrade gives an honest sense of height in the player camera.
 let seaFlags=0,balusters=0,plantBeds=0,plantLeaves=0;
 for(let j=0;j<5;j++)for(let i=0;i<14;i++){
  const u=cap.u+1.86+j*.47,x=cap.w-5.16+(i+.4*(j%2))*.738;
  if(x+.68>cap.w+5.18)continue;
  const a=local(x+.022,u+.03),b=local(x+.71,u+.029),c=local(x+.71,u+.437),d=local(x+.022,u+.449);
  for(const v of [a,b,c,d])v.y+=.09;
  const tint=slate[(j*2+i)%6].clone().lerp(weathered,.13).multiplyScalar(.92+.14*r(i,j));
  quad(a,b,c,d,tint);seaFlags++;
 }
 const railU=cap.u+3.95,copper=C('#a27750'),ebon=C('#482e23'),terra=C('#995e46');
 let turnedPosts=0,stoneBasins=0;
 const rise=(p,h)=>p.clone().add(V(0,h,0));
 function spindle(c,heavy,k){
  const rings=heavy?[[.142,.08],[.134,.18],[.104,.29],[.101,.62],[.134,.74],[.142,.83]]:
   [[.056,.19],[.074,.26],[.048,.37],[.094,.50],[.055,.67],[.069,.76],[.048,.82]];
  for(let j=1;j<rings.length;j++)for(let i=0;i<8;i++){
   const d=i*Math.PI/4,e=d+Math.PI/4;
   const at=(r,a)=>c.clone().add(V(Math.cos(a)*r[0],r[1],Math.sin(a)*r[0]));
   const tint=(j===2||j===rings.length-1?cedar:terra).clone().multiplyScalar(.79+.27*r(i+k,j));
   quad(at(rings[j-1],d),at(rings[j-1],e),at(rings[j],e),at(rings[j],d),tint,true);
  }
  turnedPosts++;
 }
 for(let i=0;i<24;i++){
  const w=cap.w-5.18+i*10.36/24,x=w+10.36/24;
  const f=local(w,railU),g=local(x,railU),stone=slate[(i+2)%6].clone().multiplyScalar(.89+.19*r(i,5));
  const lip=(p,y,z)=>p.clone().add(V(0,y,z));
  quad(lip(f,-.89,-.045),lip(g,-.89,-.045),lip(g,.14,-.045),lip(f,.14,-.045),stone);
  quad(lip(f,.145,-.105),lip(g,.145,-.105),lip(g,.17,.102),lip(f,.17,.102),stone.clone().lerp(weathered,.31));
  const steps=[[.81,-.10],[.89,-.128],[.938,-.089],[.950,.077],[.893,.119],[.81,.094]];
  for(let j=0;j<steps.length;j++){
   const [a,b]=steps[j],[c,d]=steps[(j+1)%steps.length],h=j===2?terra:cedar.clone().lerp(ebon,j>0?.29:.18);
   quad(lip(f,a,b),lip(g,a,b),lip(g,c,d),lip(f,c,d),h,true);
  }
  beam(rise(f,.235),rise(g,.235),.089,.113,ebon);
  if(i%6===0){
   box(rise(f,.895),.278,.157,.282,ebon);
   box(rise(f,.99),.318,.065,.315,copper);
   box(rise(f,1.038),.251,.038,.24,weathered,1);
  }
  spindle(f,i%6===0,i);balusters++;
 }
 for(const side of [-1,1]){
  const w=cap.w+side*5.18;
  for(let i=0;i<10;i++){
   const du=-.38+i*.433; if(side<0&&du>-.12&&du<2.22)continue;
   const u=cap.u+du,a=local(w,u),b=local(w,u+.433);
   beam(a.clone().add(V(0,.91,0)),b.clone().add(V(0,.91,0)),.14,.151,cedar);
   beam(a.clone().add(V(0,.30,0)),b.clone().add(V(0,.30,0)),.095,.108,dark);
   spindle(a,i%5===0,i+side*31);balusters++;
  }
  // The side pockets have anchored stone planters and forking, wind-low
  // shrubs. Keep the centre open for movement and the distant skyline.
  for(const u0 of (side<0?[-1.12,3.16]:[-.25,2.22])){
   const x=cap.w+side*4.16,u=cap.u+u0,c=local(x,u),y=c.y+.18;
   const tiers=[[.88,-.08],[.92,.04],[1.01,.10],[1.13,.245],[1.20,.318],[1.170,.362],[.91,.361],[.87,.24]];
   const rim=(v,i)=>{const a=(i+.5)*Math.PI/8;return c.clone().add(V(Math.cos(a)*v[0]*.45,v[1],Math.sin(a)*v[0]*.62));};
   for(let k=0;k+1<tiers.length;k++)for(let i=0;i<16;i++){
    const pigment=k===3?copper:k===4?weathered:k>=6?dark:slate[(i+1)%6].clone().lerp(green,.18);
    quad(rim(tiers[k],i),rim(tiers[k],i+1),rim(tiers[k+1],i+1),rim(tiers[k+1],i),pigment);
   }
   const soil=c.clone().add(V(0,.285,0));
   for(let i=0;i<16;i++)triangle(soil,rim(tiers.at(-1),i),rim(tiers.at(-1),i+1),dark);
   stoneBasins++;
   plantLeaves+=seedSaltPlanter(c.clone().add(V(0,.34,0)),Math.round(u0*100)+side*32,
    (a,b,d,t)=>{for(const v of [a,b,d]){plantP.push(...v.toArray());plantC.push(...t.toArray());}});
   plantBeds++;
  }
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
 const plantMat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.81,emissive:'#465e39',emissiveIntensity:.14});
 const bg=new T.BoxGeometry(),bm=new T.MeshStandardMaterial({roughness:.85});coatFrostglassMarketWood(bm);
 bg.setAttribute('aMarketSurface',new T.InstancedBufferAttribute(Float32Array.from(Q,a=>a.kind),1));
 const geos=[part(pos,colors,ma),part(roofP,roofC,roofMat),part(plantP,plantC,plantMat),bg];
 const out=new T.InstancedMesh(bg,bm,Q.length);Q.forEach((p,i)=>{obj.position.copy(p.p);obj.scale.set(p.w,p.h,p.d);obj.quaternion.copy(p.rot);obj.updateMatrix();out.setMatrixAt(i,obj.matrix);out.setColorAt(i,p.c);});
 out.castShadow=true;out.receiveShadow=true;out.computeBoundingSphere();root.add(out);
 return {root,receipt:{metres:Math.round(NEEDLE_CLIMB_METRES),ascent:30.8,flags,vergeStones:roughSteps,posts,draws:4,roofedLookout:true,seaFlags,balusters,plantBeds,plantLeaves,turnedPosts,stoneBasins},dispose(){out.dispose();[...geos,bm,ma,roofMat,plantMat].forEach(a=>a.dispose());}};
}
