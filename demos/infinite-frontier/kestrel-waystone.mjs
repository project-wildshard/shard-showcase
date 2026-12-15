import * as T from 'three';
import {glassCoilLocal} from './glasscoil-caldera.mjs';
import {kestrelLocalInArc,kestrelCenter,kestrelSeat} from './kestrel-gates.mjs';
import {groundAtWalk,hash} from './world.mjs';
const S=-1110,D=kestrelCenter(S)+28;
const seat=(s,t)=>kestrelSeat(S+s,D+t);
export const KESTREL_WAYSTONE={id:'kestrel-waystone',name:'Kestrel · Mile Arch',...seat(0,0)};
const O=KESTREL_WAYSTONE,tablet=seat(11.2,4.0);
const hues=['#54605c','#77807a','#495955','#686d63','#899188','#3d4a48','#726d53'].map(c=>new T.Color(c));
const P=(s,t)=>{const a=seat(s,t);return groundAtWalk(a.x,a.z);};
export const kestrelWaystoneNear=(x,z)=>Math.hypot(x-O.x,z-O.z)<860;
export const canTraceKestrelWaystone=(x,z)=>Math.hypot(x-tablet.x,z-tablet.z)<4.35;
export function kestrelWaystoneEntry(){
 const a=seat(-28,0),b=seat(8.8,2.9);
 return {...a,yaw:Math.atan2(b.x-a.x,b.z-a.z),pitch:.012};
}
export function clearKestrelWaystone(x,z){
 if(Math.hypot(x-O.x,z-O.z)>22)return true;
 const a=glassCoilLocal(x,z),q=kestrelLocalInArc(a.u,a.v),s=q.s-S,t=q.t-D;
 if(Math.abs(s)<2.21&&(Math.abs(Math.abs(t)-4.78)<1.37))return false;
 return Math.hypot(s-11.2,t-4.0)>.61;
}
export function buildKestrelWaystone(saved=false){
 const root=new T.Group();root.name='Kestrel · the old mile arch';root.position.set(O.x,0,O.z);
 const pos=[],co=[],ix=[],lines=[];
 const tone=(n,i)=>hues[i%7].clone().multiplyScalar(.86+.25*hash(n,i,78719));
 function point(arr,s,t,y){const a=seat(s,t);arr.push(a.x-O.x,y,a.z-O.z);}
 function quad(a,b,c,d,col){
  const n=pos.length/3;for(const p of [a,b,c,d]){point(pos,...p);co.push(...col.toArray());}
  ix.push(n,n+1,n+2,n,n+2,n+3);
 }
 function block(s,t,y,a,b,h,i,k){
  const A=[[s-a,t-b],[s+a,t-b],[s+a,t+b],[s-a,t+b]],p=A.map(([x,z])=>[x,z,y]),q=A.map(([x,z])=>[x,z,y+h]);
  for(let j=0;j<4;j++){const r=(j+1)%4;quad(p[j],p[r],q[r],q[j],tone(k+j,i));}quad(q[0],q[1],q[2],q[3],tone(k,i));
 }
 const level=Math.max(P(0,-4.6),P(0,4.6)),spring=level+4.45,radius=4.05,rise=3.8;
 let masonry=0;
 for(const side of [-1,1]){
  for(let j=0;j<7;j++){
   const y=level-.59+j*.76,t=side*(4.76+.052*Math.cos(j*1.86)),w=1.19-j*.049;
   const s0=.115*Math.sin(j*1.6);block(s0,t,y,1.78-j*.070,w,.73,(j+1)%5,j+36*side);masonry++;
  }
  block(0,side*4.8,level+.26,2.04,1.43,.51,3,30+side);masonry++;
 }
 function on(a,r,d){const t=radius*Math.cos(a)*r;return [d,t,spring+rise*Math.sin(a)*r];}
 for(let j=0;j<25;j++){
  const a=Math.PI*j/25,b=Math.PI*(j+1)/25-.002,r=1.246+.038*Math.sin(j*1.64);
  const front=-1.26-.06*Math.sin(j*1.18),back=1.26;
  quad(on(a,1,front),on(b,1,front),on(b,r,front),on(a,r,front),tone(j,1+(j%5===0?2:0)));
  quad(on(a,1,back),on(b,1,back),on(b,r,back),on(a,r,back),tone(j,2));
  quad(on(a,1,front),on(a,1,back),on(b,1,back),on(b,1,front),tone(j,5));
  quad(on(a,r,front),on(a,r,back),on(b,r,back),on(b,r,front),tone(j,3));masonry++;
 }
 // Individual rooted paving flakes do not raise or substitute player height.
 for(let j=0;j<32;j++)for(let k=0;k<7;k++){
  const s=-17+j*1.04+((k%2)*.17),t=-3.92+k*1.12+.12*(hash(k,j,55137)-.5),z=t+.96,s2=s+.94;
  quad([s,t,P(s,t)+.062],[s2,t,P(s2,t)+.055],[s2,z,P(s2,z)+.057],[s,z,P(s,z)+.049],tone(j*7+k,3+(k%2)));masonry++;
 }
 const floor=P(11.2,4.0);block(11.2,4.0,floor-.08,.62,.44,1.78,5,90);masonry++;
 function glyph(a,b){point(lines,10.559,a[0],floor+a[1]);point(lines,10.559,b[0],floor+b[1]);}
 for(let i=0;i<5;i++){
  const d=3.64+i*.16,y=1.22+.11*Math.sin(i*.8);
  glyph([d,y],[d+.055,y+.28]);glyph([d+.055,y+.28],[d+.11,y+.01]);
 }
 for(const y of [1.14,1.58])glyph([3.58,y],[4.44,y]);
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(pos,3)).setAttribute('color',new T.Float32BufferAttribute(co,3)).setIndex(ix);g.computeVertexNormals();g.computeBoundingSphere();
 const m=new T.MeshStandardMaterial({vertexColors:true,roughness:.91,side:T.DoubleSide});
 const ash=new T.Mesh(g,m);ash.castShadow=ash.receiveShadow=true;root.add(ash);
 const traceGeom=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(lines,3));
 const traceMat=new T.LineBasicMaterial({color:saved?'#e9bb6d':'#687f75',transparent:true,opacity:saved?1:.64});
 const etch=new T.LineSegments(traceGeom,traceMat);root.add(etch);
 let marked=!!saved;
 return {root,receipt:{waystoneSetts:masonry,waystoneArchWedges:25,waystoneEtchStrokes:12},
  trace(){marked=true;traceMat.color.set('#edb564');traceMat.opacity=1;},marked:()=>marked,
  dispose(){g.dispose();m.dispose();traceGeom.dispose();traceMat.dispose();}};
}
