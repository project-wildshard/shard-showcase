import * as T from 'three';
import {hash,groundAtWalk,WATER} from './world.mjs';
import {causeway,onCauseway} from './stillreed-causeway-field.mjs';
const V=(x,y,z)=>new T.Vector3(x,y,z),C=x=>new T.Color(x);
const timber=C('#796a51'),planks=C('#9d9172'),dark=C('#4d493a'),bronze=C('#a1814d'),reed=C('#88936a'),cloth=C('#637e78');
const boardMat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.84});
boardMat.onBeforeCompile=s=>{
 s.vertexShader='varying vec3 fenDeckCoord;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nfenDeckCoord=position;');
 s.fragmentShader='varying vec3 fenDeckCoord;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
  vec3 q=fenDeckCoord;
  float damp=.89+.19*sin(q.z*27.6+sin(q.x*1.5)*.53+q.y*.83)*sin(q.x*2.9+q.z*.37);
  float layer=sin(q.y*84.8+q.z*151.8+q.x*11.04);
  float reedDeckDetail=1.-smoothstep(.003,.036,length(dFdx(q))+length(dFdy(q)));
  diffuseColor.rgb*=clamp(damp+.098*reedDeckDetail*layer,.61,1.16);
 `);
};
boardMat.customProgramCacheKey=()=>'stillreed-weathered-timber-2';
const lanternPulse={value:0};
export function stillreedCausewayGlow(pulse){lanternPulse.value=pulse;}
const amber=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.43,emissive:'#ffc278',emissiveIntensity:1.36});
amber.onBeforeCompile=s=>{
 s.uniforms.lanternPulse=lanternPulse;
 s.vertexShader='varying vec3 causewayLampP;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n causewayLampP=position;');
 s.fragmentShader='varying vec3 causewayLampP;uniform float lanternPulse;\n'+s.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
  float east=dot(causewayLampP.xz,vec2(-.219102,.975702))/368.;
  float passed=smoothstep(0.,.076,lanternPulse*1.08+east-1.);
  totalEmissiveRadiance*=.10+.90*passed;
 `);
};
amber.customProgramCacheKey=()=>'stillreed-causeway-lamp-relay-1';
function geometryBuffer(){
 const P=[],F=[],RGB=[],N=[];
 function tri(a,b,c,v){
  const n=b.clone().sub(a).cross(c.clone().sub(a)).normalize(),i=P.length/3;
  P.push(...a.toArray(),...b.toArray(),...c.toArray());N.push(...n.toArray(),...n.toArray(),...n.toArray());
  RGB.push(...v.toArray(),...v.toArray(),...v.toArray());F.push(i,i+1,i+2);
 }
 function quad(a,b,c,d,v){tri(a,b,c,v);tri(a,c,d,v);}
 function beam(a,b,r,R,col,faces=8){
  const n=b.clone().sub(a).normalize(),u=(Math.abs(n.y)>.85?V(1,0,0):V(0,1,0)).cross(n).normalize(),v=n.clone().cross(u);
  for(let i=0;i<faces;i++){
   const t0=i*Math.PI*2/faces,t1=(i+1)*Math.PI*2/faces;
   const pt=(p,w,t)=>p.clone().addScaledVector(u,w*Math.sin(t)).addScaledVector(v,w*Math.cos(t));
   const A=pt(a,r,t0),B=pt(a,r,t1),D=pt(b,R,t0),E=pt(b,R,t1);
   quad(A,B,E,D,col.clone().multiplyScalar(.85+.17*Math.cos(t0+.38)));tri(a,B,A,col);tri(b,D,E,col);
  }
 }
 function mesh(name,material){
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('normal',new T.Float32BufferAttribute(N,3))
  .setAttribute('color',new T.Float32BufferAttribute(RGB,3)).setIndex(F);
  g.computeBoundingSphere();
  const a=new T.Mesh(g,material);a.name=name;a.castShadow=a.receiveShadow=true;return a;
 }
 return {quad,beam,mesh};
}
export function buildStillreedCauseway(){
 const start=onCauseway(causeway.lo),root=new T.Group();root.name='Stillreed causeway · raised reeds and lashed cedar';root.position.set(start.x,0,start.z);
 const W=geometryBuffer(),J=geometryBuffer(),L=geometryBuffer();
 const p=(u,side,dy=0)=>{const t=onCauseway(u,side);return V(t.x-start.x,t.y+dy,t.z-start.z);};
 const q=(u,s)=>{const a=p(u,s);return V(a.x,groundAtWalk(a.x+start.x,a.z+start.z),a.z);};
 let boards=0,piers=0,lights=0,huts=0,wet=0;
 for(let u=causeway.lo;u<causeway.hi-.2;u+=.52){
  const k=boards++,b=Math.min(u+.49,causeway.hi),off=.08*hash(k,15,72814),A=p(u,-causeway.half+off),B=p(b,-causeway.half+off),D=p(b,causeway.half-off),E=p(u,causeway.half-off);
  const hue=planks.clone().multiplyScalar(.73+.31*hash(k,6,78237));
  W.quad(A,B,D,E,hue);
  const low=v=>v.clone().add(V(0,-.12,0));
  W.quad(A,low(A),low(B),B,hue.clone().multiplyScalar(.71));W.quad(D,low(D),low(E),E,hue.clone().multiplyScalar(.74));
  W.quad(B,low(B),low(D),D,hue.clone().multiplyScalar(.66));
 }
 for(let u=causeway.lo+5;u<causeway.hi-4;u+=5.27){
  const i=piers++,delta=.12*Math.sin(i*.79),g0=q(u,-1.61),g1=q(u,1.61);
  if(Math.min(g0.y,g1.y)<WATER)wet++;
  for(const sign of [-1,1]){
   const v=sign*1.56,a=q(u,v),foot=V(a.x,a.y-.30,a.z),b=p(u+delta,sign*1.67,.04);
   W.beam(foot,b,.224,.155,timber);
   J.beam(p(u,sign*1.73,-.12),p(u,sign*1.73,.97),.093,.087,timber,8);
   J.beam(p(u,sign*1.73,.89),p(Math.min(causeway.hi-3,u+5.31),sign*1.73,.89),.054,.062,dark,8);
   J.beam(p(u,sign*1.69,.49),p(Math.min(causeway.hi-3,u+5.31),sign*1.69,.47),.031,.033,timber,6);
  }
  W.beam(p(u,-2.01,-.23),p(u,2.01,-.23),.18,.169,dark);
  if(Math.min(g0.y,g1.y)<WATER-.60){
   W.beam(p(u,-1.58,-1.9),p(u,1.57,-.34),.105,.111,timber);
   W.beam(p(u,1.58,-1.9),p(u,-1.57,-.34),.109,.105,timber);
  }
  if(i%8===0){
   const side=(i%16===0?-1:1)*1.73,b=p(u,side,1.13),t=b.clone().add(V(0,.32,0));
   J.beam(b.clone().add(V(0,-.052,0)),b,.18,.18,dark,8);L.beam(b,t,.138,.126,C('#dabc78'),8);
   J.beam(t,t.clone().add(V(0,.13,0)),.186,.059,bronze,8);lights++;
  }
 }
 for(const u of [-147,-2,104]){
  const a=u-2.7,b=u+2.7;
  for(const s of [-1.66,1.66])for(const x of [a,b])
   J.beam(p(x,s,-.21),p(x,s,2.85),.095,.079,dark,8);
  function R(x,s){
   const f=(x-a)/(b-a),w=s/2.25;
   return p(x,s,2.78+.74*Math.sin(f*Math.PI)*Math.cos(w*.9)+.43*(1-w*w)+.095*Math.sin(f*39));
  }
  for(let k=0;k<20;k++)for(let j=0;j<12;j++){
   const x=a+(b-a)*k/20,n=a+(b-a)*(k+1)/20,C0=-2.25+j*4.5/12,C1=-2.25+(j+1)*4.5/12;
   J.quad(R(x,C0),R(n,C0),R(n,C1),R(x,C1),(j%3===0?cloth:reed).clone().multiplyScalar(.8+.23*hash(k,j,173881)));
  }
  for(const end of [a,b])J.beam(R(end,-2.26),R(end,2.26),.062,.057,timber,8);
  huts++;
 }
 const pack=[W.mesh('Deck, handed piles and X-bracing',boardMat),J.mesh('Hemp rails, bronze fittings and reed shelters',boardMat),L.mesh('Amber causeway marker lights',amber)];
 root.add(...pack);
 return {root,receipt:{length:causeway.hi-causeway.lo,boards,piers,wetPiers:wet,lights,shelters:huts,batches:pack.length},dispose(){for(const m of pack)m.geometry.dispose();}};
}
