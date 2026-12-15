import * as T from 'three';
import {groundAtWalk} from './world.mjs';
import {EMBERBRAID,emberSeat,emberLocal,chalkBench,chalkReachSeat} from './emberbraid-fan-field.mjs';

const V=(x,y,z)=>new T.Vector3(x,y,z),TAU=2*Math.PI;
export const WINDOW_S=9248;
export const WINDOW_V=chalkBench(WINDOW_S);
const FLOOR=groundAtWalk(...Object.values(chalkReachSeat(WINDOW_S)));
const foot=(s,v)=>{const p=emberSeat(s,v);return groundAtWalk(p.x,p.z);};
const A={s:WINDOW_S-5.2,v:WINDOW_V-20.1},B={s:WINDOW_S+7.5,v:WINDOW_V+17.8};
const yA=foot(A.s,A.v)-8.4,yB=foot(B.s,B.v)-8.7;
const mix=(a,b,t)=>a+(b-a)*t;
export const chalkWindowReviewEntry=()=>{const a=chalkReachSeat(9118),b=chalkReachSeat(9158);return {...a,yaw:Math.atan2(b.x-a.x,b.z-a.z),pitch:-.01};};
export const chalkWindowNear=(x,z)=>{const a=emberLocal(x,z);return Math.hypot(a.s-WINDOW_S,a.v-WINDOW_V)<1180;};

export function chalkWindowSection(t){
 const u=Math.sin(Math.PI*t);
 const p=V(mix(A.s,B.s,t)-3.7*u+1.28*Math.sin(TAU*t),mix(yA,yB,t)+35.2*u**.85+1.64*Math.sin(TAU*t)*u,
  mix(A.v,B.v,t)-2.3*u+1.14*Math.sin(TAU*t));
 const broad=4.5+1.86*Math.cos(Math.PI*t*2)+.72*Math.sin(t*12+.42)+1.04*Math.exp(-(((t-.34)*13)**2));
 return {p,a:broad*1.18,b:broad*.93};
}
function windowFrame(t){
 const {p,a,b}=chalkWindowSection(t),start=chalkWindowSection(Math.max(0,t-.0006)).p,
  end=chalkWindowSection(Math.min(1,t+.0006)).p, tangent=end.sub(start).normalize();
 const side=V(1,0,0);side.addScaledVector(tangent,-side.dot(tangent)).normalize();
 const normal=new T.Vector3().crossVectors(tangent,side).normalize();
 return {p,a,b,side,normal};
}
export function chalkSurface(t,angle){
 const {p,a,b,side,normal}=windowFrame(t),u=Math.sin(Math.PI*t);
 const f=.92+.074*Math.cos(angle*3+.26+u)+.041*Math.sin(angle*5+2.91*t)+.052*Math.cos(angle*9+.21*Math.sin(t*83));
 const beds=1+.073*Math.sin(p.y*1.34+.19*p.x+.41*Math.sin(angle))+ .024*Math.cos(p.y*4.49+angle*4);
 return p.addScaledVector(side,a*Math.cos(angle)*f*beds).addScaledVector(normal,b*Math.sin(angle)*f*beds);
}
export function chalkWindowGeometry(){
 const p=[],color=[],f=[],linear=92,around=47;
 const shades=['#767167','#b9ad93','#d8cdb5','#79736e','#a39981'].map(c=>new T.Color(c));
 for(let i=0;i<=linear;i++)for(let j=0;j<around;j++){
  const t=i/linear,a=j*TAU/around,q=chalkSurface(t,a),s=q.x-WINDOW_S,v=q.z-WINDOW_V;
  p.push(s,q.y-FLOOR,v);
  const sediment=q.y*1.39+s*.22-v*.096+Math.sin(v*.18)*1.24+Math.sin(s*.28+.19*v)*.88;
  const bands=.5+.5*Math.sin(sediment),chips=Math.sin(a*11+q.y*2.41)*Math.cos(v*1.7+s*1.22);
  const heavy=Math.max(0,Math.cos(.464*sediment+.58))**10;
  const c=shades[1].clone().lerp(shades[2],bands*.67).lerp(shades[3],heavy*.63).lerp(shades[0],Math.max(0,chips)*.25);
  c.lerp(shades[4],.36*Math.max(0,Math.cos(a*7+2.1*t)));
  color.push(...c.toArray());
  if(i>0){const k=i*around+j,n=i*around+(j+1)%around;f.push(k-around,n-around,k,n-around,n,k);}
 }
 const geo=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3))
   .setAttribute('color',new T.Float32BufferAttribute(color,3)).setIndex(f);
 geo.computeVertexNormals();geo.computeBoundingSphere();return geo;
}
export function buildChalkWindow(){
 const root=new T.Group();root.name='Emberbraid · Chalk Window';
 const where=emberSeat(WINDOW_S,WINDOW_V);root.position.set(where.x,FLOOR,where.z);root.rotation.y=EMBERBRAID.yaw;
 const geometry=chalkWindowGeometry(),material=new T.MeshStandardMaterial({roughness:.92,side:T.DoubleSide,vertexColors:true});
 const window=new T.Mesh(geometry,material);window.castShadow=true;window.receiveShadow=true;root.add(window);
 return {root,receipt:{name:'Chalk Window',baseSpan:Math.hypot(A.s-B.s,A.v-B.v),drawCalls:1,crown:chalkWindowSection(.49).p.y-FLOOR},
 clear(state,x,z){
  if(state.y>FLOOR+8)return true;
  const p=emberLocal(x,z);
  return Math.hypot(p.s-A.s,p.v-(A.v+1.3))>6.5&&Math.hypot(p.s-B.s,p.v-(B.v-.7))>6.6;
 },dispose(){material.dispose();geometry.dispose();}};
}
