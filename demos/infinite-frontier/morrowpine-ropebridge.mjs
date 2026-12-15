import * as T from 'three';
import {MORROW_SPAN,morrowSpanLength,morrowSpanSeat,morrowSpanLocal} from './morrowpine-ropebridge-field.mjs';
import {groundAtWalk,WATER,hash,clip} from './world.mjs';
const L=morrowSpanLength,O=MORROW_SPAN, R=(a,b)=>hash(a,b,783891);
const Cedar=['#a48764','#896d52','#75503b','#aa997c','#6e6b55'].map(c=>new T.Color(c));
const Reeds=['#a08a68','#90795c','#787663'].map(c=>new T.Color(c));
let endpoints;
export function morrowBridgeY(s){
 if(!endpoints){const a=morrowSpanSeat(0),b=morrowSpanSeat(L);endpoints=[groundAtWalk(a.x,a.z)+.11,groundAtWalk(b.x,b.z)+.11];}
 const q=clip(s/L),height=endpoints[0]*(1-q)+endpoints[1]*q;
 return Math.max(WATER+2.65,height-3.4*Math.sin(q*Math.PI));
}
function edge(s){return 2.92+.39*Math.sin(clip(s/L)*Math.PI);}
export const morrowBridgeNear=(x,z)=>Math.hypot(x-O.x,z-O.z)<790;
export function morrowBridgeFloor(x,z,natural,current=Infinity){
 if(Math.hypot(x-O.x,z-O.z)>L*.64+20)return natural;
 const p=morrowSpanLocal(x,z),height=morrowBridgeY(p.s);
 if(p.s<-.17||p.s>L+.22||Math.abs(p.v)>edge(p.s)||current<height-.63)return natural;
 return Math.max(natural,height);
}
export function morrowBridgeClear(state,x,z){
 if(Math.hypot(x-O.x,z-O.z)>L*.65+20)return true;
 const a=morrowSpanLocal(state.x,state.z),b=morrowSpanLocal(x,z);
 if(a.s<6||a.s>L-6||Math.abs(a.v)>edge(a.s)+.06||Math.abs(state.y-morrowBridgeY(a.s))>.54)return true;
 return b.s<1||b.s>L-1||Math.abs(b.v)<edge(b.s)-.087;
}
export function buildMorrowBridge(){
 const root=new T.Group();root.position.set(O.x,0,O.z);root.name='Morrowpine · Rainsong Bridge';
 const V=[],C=[],F=[];
 function put(P,s,v,y){const q=morrowSpanSeat(s,v);P.push(q.x-O.x,y,q.z-O.z);}
 function face(a,b,c,d,ink){const n=V.length/3;for(const p of [a,b,c,d]){put(V,...p);C.push(...ink.toArray());}F.push(n,n+1,n+2,n,n+2,n+3);}
 function beam(s,v,base,halfA,halfB,top,id){
  const S=[[s-halfA,v-halfB],[s+halfA,v-halfB],[s+halfA,v+halfB],[s-halfA,v+halfB]],
   low=S.map(p=>[...p,base]),high=S.map(p=>[...p,top]);
  for(let i=0;i<4;i++){const k=(i+1)%4;face(low[i],low[k],high[k],high[i],Cedar[(id+i)%Cedar.length].clone().multiplyScalar(.74+.25*R(id,i)));}
  face(high[0],high[1],high[2],high[3],Cedar[(id+3)%Cedar.length]);
 }
 const N=Math.ceil(L/.66);let planks=0,risers=0,stays=0;
 for(let i=0;i<N;i++){
  const a=i/N*L,b=(i+ .966)/N*L,l=edge(a)-.055,g=edge(b)-.055,y=morrowBridgeY(a),w=morrowBridgeY(b),ink=Cedar[i%7===0?3:0].clone().multiplyScalar(.67+.40*R(i,6));
  face([a,-l,y],[b,-g,w],[b,g,w],[a,l,y],ink);planks++;
  for(const k of [-1,1])face([a,k*l,y],[b,k*g,w],[b,k*g,w-.15],[a,k*l,y-.15],Cedar[2]);
 }
 const cable=(s,low=0)=>{
  const q=s/L;
  return morrowBridgeY(s)+ (2.85-1.17*Math.sin(Math.PI*q))-low;
 };
 const bands=[new T.Color('#64523d'),new T.Color('#7e694b'),new T.Color('#8d7959')];
 let ropeFaces=0;
 function strand(a,b,r,id){
  const ds=b[0]-a[0],dv=b[1]-a[1],dy=b[2]-a[2],ln=Math.hypot(ds,dv,dy);
  if(ln<.02)return;
  const d=new T.Vector3(ds,dv,dy).multiplyScalar(1/ln),u=d.clone().cross(Math.abs(d.z)>.92?new T.Vector3(1,0,0):new T.Vector3(0,0,1)).normalize(),w=d.clone().cross(u);
  const K=7;
  // Tie each span to the same world-space frame so adjacent sections share orientation.
  const ring=(v,n)=>{
   const f=n*Math.PI*2/K+w.lengthSq()*.13;
   return [v[0]+r*(u.x*Math.cos(f)+w.x*Math.sin(f)),v[1]+r*(u.y*Math.cos(f)+w.y*Math.sin(f)),v[2]+r*(u.z*Math.cos(f)+w.z*Math.sin(f))];
  };
  for(let i=0;i<K;i++){
   const colour=bands[i%bands.length].clone().multiplyScalar(.87+.17*R(id,i));
   face(ring(a,i),ring(a,i+1),ring(b,i+1),ring(b,i),colour);ropeFaces++;
  }
 }
 for(const k of [-1,1]){
  const guide=s=>k*(edge(s)-.095);
  const point=(s,h)=>[s,guide(s),cable(s,h)];
  for(let s=0;s<L;s+=2.15){
   const next=Math.min(L,s+2.15);
   for(const h of [0,.61,1.08])strand(point(s,h),point(next,h),h===0?.058:.034,Math.floor(s)*3+Math.floor(h*20));
  }
  for(let s=3.1;s<L-2.8;s+=3.1){
   strand(point(s,0),[s,guide(s),morrowBridgeY(s)-.16],.029,Math.floor(s)*11);stays++;
   for(const h of [0,.61,1.08]){
    const [x,v,y]=point(s,h);
    for(let turn=0;turn<3;turn++){
     const major=h===0?.071:.045,th=turn*2*Math.PI/3,th2=(turn+1)*2*Math.PI/3;
     strand([x-.06+turn*.027,v+major*Math.cos(th),y+major*Math.sin(th)],[x-.033+turn*.027,v+major*Math.cos(th2),y+major*Math.sin(th2)],.019,turn+Math.floor(x));
    }
   }
  }
  for(const s of [1.35,5.86,L-5.86,L-1.35]){
   const v=k*(edge(s)-.12),q=morrowSpanSeat(s,v),y=morrowBridgeY(s);
   beam(s,v,Math.min(groundAtWalk(q.x,q.z)-.44,y-.63),.256,.264,cable(s)+.29,2+Math.floor(s%4));risers++;
  }
  for(let s=22.6;s<L-12;s+=26.3){
   const v=k*(edge(s)-.21),q=morrowSpanSeat(s,v),y=morrowBridgeY(s);
   beam(s,v,groundAtWalk(q.x,q.z)-.61,.196,.19,y+.85,1+Math.floor(s%4));risers++;
  }
 }
 const deck=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(V,3)).setAttribute('color',new T.Float32BufferAttribute(C,3)).setIndex(F);
 deck.computeVertexNormals();
 const matt=new T.MeshStandardMaterial({vertexColors:true,roughness:.92,side:T.DoubleSide});
 matt.onBeforeCompile=sh=>{
  sh.vertexShader='varying vec3 morrowDeck;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n morrowDeck=position;');
  sh.fragmentShader='varying vec3 morrowDeck;\n'+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   vec3 p=morrowDeck;float footprint=max(length(dFdx(p)),length(dFdy(p)));
   float trail=sin(p.x*9.+p.z*78.+1.8*sin(p.x*.75+p.z*2.));
   float ribbon=sin(.4+p.x*21.2+p.z*17.7);
   diffuseColor.rgb *= .94 + (.07*trail+.08*ribbon)*(1.-smoothstep(.079,1.55,footprint));
  `);
 };
 const wood=new T.Mesh(deck,matt);wood.receiveShadow=true;root.add(wood);
 return {root,receipt:{span:L,planks,risers,ropeStays:stays,ropeFaces},dispose(){deck.dispose();matt.dispose();}};
}
