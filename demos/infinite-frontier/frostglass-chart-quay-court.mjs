import * as T from 'three';
import {coldwaterStep} from './frostglass-inlet-field.mjs';
import {groundAtWalk} from './world.mjs';
import {coatColdwaterAshlar} from './frostglass-harbor-stone.mjs';
const w=coldwaterStep(312),n=coldwaterStep(313),L=Math.hypot(n.x-w.x,n.z-w.z),tx=(n.x-w.x)/L,tz=(n.z-w.z)/L;
const C=c=>new T.Color(c),V=(x,y,z)=>new T.Vector3(x,y,z);
const r=(a,b)=>{const z=Math.sin(a*53.761+b*19.2249)*43118.22;return z-Math.floor(z);};
const ash=['#8b8d80','#a59c87','#7e8580','#918977','#9a9586','#767e7b'].map(C);
const center=[-.62,-12.6],rx=13.7,rz=10.35;
const pool=[-8.5,-16.9],pitch=Math.PI/12;
const ground=(x,z)=>{const u=w.x+x*tx+z*tz,v=w.z+x*tz-z*tx;return groundAtWalk(u,v);};
function p(x,z,y=0){return V(x*tx+z*tz,ground(x,z)+y,x*tz-z*tx);}
const world=(x,z)=>({x:w.x+x*tx+z*tz,z:w.z+x*tz-z*tx});
export const chartCourtCentre=world(...center);
export const chartCourtBench=world(-8,-12.0);
export const chartCourtView=world(-3.7,-14.8);
export const chartCourtEntry=world(-13,-1.0);
export const chartCourtNear=(x,z)=>Math.hypot(w.x-x,w.z-z)<970;
export function chartCourtDistance(x,z){const a=x-w.x,b=z-w.z;return Math.hypot((a*tx+b*tz-center[0])/rx,(a*tz-b*tx-center[1])/rz);}
export function chartCourtClear(x,z){
 const a=x-w.x,b=z-w.z,u=a*tx+b*tz,v=a*tz-b*tx;
 const dx=(u-center[0])/rx,dz=(v-center[1])/rz,r=Math.hypot(dx,dz),a0=(Math.atan2(dz,dx)+2*Math.PI)%(2*Math.PI);
 return Math.hypot(u-pool[0],v-pool[1])>1.75&&!(r>.96&&r<1.04&&a0>Math.PI*1.06&&a0<Math.PI*1.06+1.925);
}
export function buildChartCourt(){
 const root=new T.Group(),P=[],A=[],WP=[],WC=[];root.position.set(w.x,0,w.z);
 const dark=C('#4b5958'),light=C('#ada78c'),jester=C('#7c5846'),pond=C('#45746b'),copper=C('#3f7772');
 let slabs=0,steps=0,hatches=0;
 const push=(pos,col,t,a,b,c)=>{for(const p of [a,b,c]){pos.push(...p.toArray());col.push(...t.toArray());}};
 const quad=(a,b,c,d,t)=>{push(P,A,t,a,b,c);push(P,A,t,a,c,d);};
 const base=(u,v)=>[center[0]+Math.cos(u)*rx*v,center[1]+Math.sin(u)*rz*v];
 function disc(u,v,y){const [x,z]=base(u,v);return p(x,z,y);}
 // The entire datum follows the survey-grade terrain. Radial bands are
 // broken into deliberately staggered stone segments, not sliced triangles.
 for(let row=0;row<16;row++){
  const v=row/16,vr=(row+1)/16,n=Math.max(12,Math.floor(76*(vr+.18)));
  for(let k=0;k<n;k++){
   const u=(k+.41*(row%2))*Math.PI*2/n,h=u+Math.PI*2/n,c=(u+h)*.5;
   const a=disc(u+.002,v+.001,.061),b=disc(h-.002,v+.001,.061),d=disc(u+.002,vr-.002,.059),f=disc(h-.002,vr-.002,.059);
   const at=disc(c,(v+vr)*.5,.066+.013*r(k,row));
   const tint=ash[Math.floor(r(k,row+12)*ash.length)].clone().multiplyScalar(.91+.15*r(k+3,row));
   if(row===15||row===11)tint.lerp(copper,.34);
   if(row>3&&row<9&&Math.abs(Math.cos(c*4))>.94)tint.lerp(jester,.53);
   push(P,A,tint,a,b,at);push(P,A,tint,b,f,at);push(P,A,tint,f,d,at);push(P,A,tint,d,a,at);
   slabs++;
  }
 }
 // Walk-in from the previously bare main descent. A fan flares to the
 // circular deck so its shoreline shape reads while retaining floor slope.
 for(let row=0;row<8;row++){
  const v=-.9-row*.81,vr=v-.81,spread=4.2+.38*row;
  for(let k=0;k<9;k++){
   const h=-spread+k*(spread*2/9),j=h+spread*2/9,x=-8.3+h,b=-8.3+j;
   const a=p(x+.021,v-.021,.058),q=p(b-.021,v-.021,.058),e=p(b-.021,vr+.021,.058),d=p(x+.021,vr+.021,.058);
   quad(a,q,e,d,ash[Math.floor(r(row,k+4)*ash.length)].clone().multiplyScalar(.97+.10*r(row+7,k)));
   steps++;
  }
 }
 // Water datum inside the charting basin is truly flat. It never pretends
 // the surrounding terrace is a level rectangle on sloping rock.
 const seat=ground(...pool)+.69;
 function well(theta,radius,h){const x=pool[0]+Math.cos(theta)*radius,z=pool[1]+Math.sin(theta)*radius;const a=p(x,z);a.y=seat+h;return a;}
 function baseWell(theta,radius,b){const x=pool[0]+Math.cos(theta)*radius,z=pool[1]+Math.sin(theta)*radius;return p(x,z,b);}
 const wb=well(0,0,.025);
 for(let j=0;j<24;j++){
  const a=j*pitch,b=(j+1)*pitch,shape=1.63+.07*Math.cos(a*6);
  const one=well(a,shape,.18),two=well(b,shape,.18),aa=baseWell(a,shape,-.13),bb=baseWell(b,shape,-.13);
  quad(aa,bb,two,one,ash[j%ash.length].clone().multiplyScalar(.78+.26*r(j,86)));
  const inner=1.34,outer=1.64;
  quad(well(a,outer,.22),well(b,outer,.22),well(b,inner,.225),well(a,inner,.225),light);
  quad(well(a,inner,.225),well(b,inner,.225),well(b,inner,-.17),well(a,inner,-.17),dark);
  const c=pond.clone().lerp(copper,.3*r(j,3));
  push(WP,WC,c,wb,well(a,inner-.012,.025),well(b,inner-.012,.025));
  hatches++;
 }
 // Sea-facing low coping, interrupted on the two access paths and clear of
 // the compass branches used for normal movement.
 for(let j=0;j<47;j++){
  const a=Math.PI*1.06+j*.041,b=a+.039,outer=1.015,inner=.974;
  const low=disc(a,outer,-.84),l2=disc(b,outer,-.84),a2=disc(a,outer,.51),b2=disc(b,outer,.51);
  const col=ash[(j+2)%ash.length].clone().multiplyScalar(.82+.25*r(j,80));
  quad(low,l2,b2,a2,col);quad(a2,b2,disc(b,inner,.51),disc(a,inner,.51),light);
  quad(disc(a,inner,.51),disc(b,inner,.51),disc(b,inner,-.035),disc(a,inner,-.035),col);
 }
 function geo(p,c){
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)).setAttribute('color',new T.Float32BufferAttribute(c,3));
  g.computeVertexNormals();g.computeBoundingSphere();return g;
 }
 const g=geo(P,A),wg=geo(WP,WC),mat=coatColdwaterAshlar(new T.MeshStandardMaterial({vertexColors:true,roughness:.94,side:T.DoubleSide}),{weight:.62});
 const water=new T.MeshPhysicalMaterial({vertexColors:true,roughness:.32,clearcoat:.59,metalness:.19,side:T.DoubleSide});
 const o=new T.Mesh(g,mat);o.receiveShadow=true;o.castShadow=true;root.add(o);
 const wet=new T.Mesh(wg,water);wet.receiveShadow=true;root.add(wet);
 return {root,receipt:{slabs,approachFlags:steps,basinSegments:hatches,draws:2,openAccess:true},dispose(){[g,wg,mat,water].forEach(g=>g.dispose());}};
}
