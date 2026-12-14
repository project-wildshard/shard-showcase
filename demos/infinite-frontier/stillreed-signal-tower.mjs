import * as T from 'three';
import {groundAtWalk,hash} from './world.mjs';
import {signalPoint,signalWidth,stillreedSignal as S} from './stillreed-signal-field.mjs';
const V=(x,y,z)=>new T.Vector3(x,y,z),C=x=>new T.Color(x),tau=Math.PI*2;
const drift=C('#877358'),bone=C('#aa9671'),dark=C('#4e4432'),patina=C('#577e77'),metal=C('#ac9864'),weave=C('#6d846f'),cloud=C('#c4b98c');
const materials=[new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.89}),
 new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.55,metalness:.29}),
 new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.46,emissive:'#eab67c',emissiveIntensity:.62})];
function batch(){
 const P=[],N=[],RGB=[],F=[];
 function tri(a,b,c,h){
  const n=b.clone().sub(a).cross(c.clone().sub(a)).normalize(),k=P.length/3;
  for(const x of [a,b,c]){P.push(...x.toArray());N.push(...n.toArray());RGB.push(...h.toArray());}F.push(k,k+1,k+2);
 }
 function quad(a,b,c,d,h){tri(a,b,c,h);tri(a,c,d,h);}
 function spar(a,b,r,R,h,W=8){
  const n=b.clone().sub(a).normalize(),u=(Math.abs(n.y)>.80?V(1,0,0):V(0,1,0)).cross(n).normalize(),v=n.clone().cross(u);
  for(let j=0;j<W;j++){
   const p=j/W*tau,t=(j+1)/W*tau,
    q=(P,r,t)=>P.clone().addScaledVector(u,Math.sin(t)*r).addScaledVector(v,Math.cos(t)*r);
   const A=q(a,r,p),B=q(a,r,t),E=q(b,R,t),D=q(b,R,p);
   quad(A,B,E,D,h.clone().multiplyScalar(.85+.20*Math.cos(p+.33)));tri(a,B,A,h);tri(b,D,E,h);
  }
 }
 function bake(n,m){
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('normal',new T.Float32BufferAttribute(N,3))
   .setAttribute('color',new T.Float32BufferAttribute(RGB,3)).setIndex(F);
  g.computeBoundingSphere();const x=new T.Mesh(g,m);x.name=n;x.receiveShadow=x.castShadow=true;return x;
 }return {quad,tri,spar,bake};
}
export function buildStillreedSignalTower(){
 const base=signalPoint(224.8),root=new T.Group();root.position.set(base.x,0,base.z);root.name='Stillreed raised flood-watch tower';
 const W=batch(),R=batch(),Glass=batch();
 const p=(u,s,y=0)=>{const q=signalPoint(u,s);return V(q.x-base.x,q.y+y,q.z-base.z);};
 const land=(u,s)=>{const a=p(u,s);return V(a.x,groundAtWalk(a.x+base.x,a.z+base.z)-.39,a.z);};
 let boards=0,foundations=0,tiles=0;
 for(let u=S.lo;u<S.end-.12;u+=.43){
  const d=Math.min(u+.409,S.end),r=signalWidth(u),q=signalWidth(d),j=boards++,h=bone.clone().multiplyScalar(.78+.30*hash(j,7,735351));
  const a=p(u,-r),b=p(d,-q),f=p(d,q),e=p(u,r);
  W.quad(a,b,f,e,h);W.quad(a,a.clone().add(V(0,-.137,0)),b.clone().add(V(0,-.137,0)),b,drift);
  W.quad(f,f.clone().add(V(0,-.137,0)),e.clone().add(V(0,-.137,0)),e,drift);
 }
 for(let u=S.lo+2;u<S.end;u+=3.36){
  W.spar(p(u,-signalWidth(u)-.18,-.33),p(u,signalWidth(u)+.18,-.33),.17,.17,dark);
  for(const s of [-1,1]){
   const x=s*(signalWidth(u)-.13),U=Math.min(u+3.36,S.end);
   W.spar(land(u,x),p(u,x,-.16),.20,.15,drift);
   W.spar(p(u,x,-.16),p(u,x,1.25),.094,.08,drift);
   W.spar(p(u,x,1.13),p(U,s*(signalWidth(U)-.13),1.13),.064,.063,dark);
   W.spar(p(u,x,.69),p(U,s*(signalWidth(U)-.13),.67),.033,.031,bone);
  }
 }
 for(const u of [218.9,223.4,228.6,232.3])for(const s of [-4.37,4.37]){
  W.spar(land(u,s),p(u,s,6.0+(u>228?.41:0)),.405,.266,dark,10);
  R.spar(p(u,s,.53),p(u,s,1.24),.318,.312,metal,10);
  R.spar(p(u,s,4.83),p(u,s,5.2),.299,.274,patina,10);
  foundations++;
 }
 for(const s of [-4.4,4.4]){
  for(const [u,d] of [[219,223.4],[223.4,228.6],[228.6,232.3]]){
   W.spar(p(u,s,5.67),p(d,s,5.91),.247,.232,drift);
   W.spar(p(u,s,1.33),p(d,s,5.45),.17,.135,drift);
  }
  for(let i=0;i<8;i++){
   const u=219.5+i*1.7;
   R.spar(p(u,s,.79),p(u+.14,s,2.39+.24*Math.sin(i*.45)),.047,.037,patina);
   R.spar(p(u-.09,s,1.67),p(u+.24,s,1.82),.069,.044,metal);
  }
 }
 const roof=(u,s)=>{
  const mid=225.8,d=(u-mid)/9.1,b=s/6.19;
  const h=6.05+3.96*Math.cos(b*Math.PI/2)**1.19+.71*Math.abs(d)**2+ .22*Math.sin(b*11.0+u*.77)*Math.sin(b*Math.PI/2)**2;
  return p(u,s,h);
 };
 for(let i=0;i<34;i++)for(let j=0;j<25;j++){
  const a=216.7+i*18.2/34,b=216.7+(i+1.021)*18.2/34,x=-6.17+j*12.34/25,z=-6.17+(j+1.019)*12.34/25;
  let h=(j%4===0?patina:weave).clone().lerp(cloud,.19+.20*hash(i,j,329171)).multiplyScalar(.68+.35*hash(j,i,992071));
  R.quad(roof(a,x),roof(b,x),roof(b,z),roof(a,z),h);tiles++;
 }
 for(const u of [216.8,225.8,234.8])for(let j=0;j<15;j++){
  R.spar(roof(u,-6.13+j*.817),roof(u,-6.13+(j+1)*.817),.122,.112,dark);
 }
 for(const side of [-1,1]){
  const x=side*2.58,U=225.4,f=p(U,x,8.13),a=p(U,x,5.65);
  W.spar(f,a,.067,.103,metal);
  const b=a.clone().add(V(0,-.81,0));
  Glass.spar(b,a,.25,.162,C('#d9bf86'),10);
  R.spar(a,a.clone().add(V(0,.20,0)),.246,.083,patina);
  R.spar(b.clone().add(V(0,-.15,0)),b,.290,.24,metal);
 }
 for(let j=0;j<7;j++){
  const p0=p(S.end-.18,-S.deckHalf+j*1.7,.05),q=p(S.end-.20,-S.deckHalf+j*1.7,1.22);
  W.spar(p0,q,.088,.073,dark);if(j<6)W.spar(q,p(S.end-.2,-S.deckHalf+(j+1)*1.7,1.22),.061,.057,dark);
 }
 const a=W.bake('Tower frame, stair ramp and cedar work',materials[0]),b=R.bake('Laminated rain roof and copper ties',materials[1]),d=Glass.bake('Amber glass of the water signal',materials[2]);
 root.add(a,b,d);
 return {root,light(value){materials[2].emissiveIntensity=.11+value*1.54;},receipt:{boards,foundations,tiles,roofHeight:29.6,watchDeckHeight:S.y,batches:3},
  dispose(){for(const q of [a,b,d])q.geometry.dispose();}};
}
