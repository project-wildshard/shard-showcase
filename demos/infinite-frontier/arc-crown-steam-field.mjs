import * as T from 'three';
import {crownSeat} from './arc-crown-cirque.mjs';
import {buildCinderVapour} from './cinder-basin-vapour.mjs';
import {groundAtWalk,hash} from './world.mjs';
// Steam follows a ragged fault, offset from the lakeward slope, not a
// regular grid. These are rooted features shared by air and ground views.
const fields=[[-.185,.075,.91],[-.113,.049,.80],[-.081,-.073,1.15],[-.017,-.096,.92],[.044,-.052,.73],
 [.094,.043,1.38],[.154,.030,.91],[.211,.104,1.13],[.215,.166,.82],[.279,.179,1.24],
 [.328,.207,1.02],[.366,.243,.76],[.407,.246,1.04],[.442,.295,.75]];
const base=crownSeat(.09,.04);
export const crownSteamVisible=(x,z)=>Math.hypot(x-base.x,z-base.z)<4420;
export function crownSteamReviewSeat(){
 const p=crownSeat(-.244,.067),focus=crownSeat(-.155,.063);
 return {...p,yaw:Math.atan2(focus.x-p.x,focus.z-p.z),pitch:.08};
}
export function crownSteamSources(){
 return fields.map(([u,v,sigma],i)=>{
  const p=crownSeat(u,v);return {...p,y:groundAtWalk(p.x,p.z),seed:i+80,size:1.35+sigma*.93,
   pace:.044+.029*hash(i,9,890663),plumeRise:62+48*sigma,drift:1.15+.53*sigma,opacity:1.08+.2*sigma};
 });
}
export function buildCrownSteamField(){
 const vents=crownSteamSources();
 const r=buildCinderVapour({sources:vents,origin:base,layers:10,visibleRange:[1600,4650],name:'Crown distant westbound steam'});
 const parent=new T.Group(),P=[],C=[],I=[];parent.name='Crown steam and mineral crusts';parent.add(r.root);
 const slate=['#596050','#6b684d','#8b7851','#aba072','#544b3e','#363c37','#c2aa70'].map(x=>new T.Color(x));
 const Q=Math.PI*2,profile=[[0,0,0],[.06,.42,0],[.13,.99,.16],[.24,1.20,.65],[.45,.86,.30],[.70,.34,-.01],[1.00,.025,-.024]];
 for(const v of vents){
  const slices=29,origin=P.length/3,b=9.3*v.size;
  for(const [j,[fra,h,arc]] of profile.entries())for(let i=0;i<slices;i++){
   const a=i*Q/slices,R=b*fra*(.81+.26*hash(i,v.seed,890333)+.20*Math.sin(a*2+v.seed*.3));
   const x=v.x+Math.cos(a)*R,z=v.z+Math.sin(a)*R*.74,y=groundAtWalk(x,z)+h*.69+arc*(hash(v.seed,j+i,890332)-.5);
   const ink=slate[Math.min(6,j)].clone().multiplyScalar(.78+.34*hash(v.seed,i+j*5,890334));
   P.push(x-base.x,y,z-base.z);C.push(...ink.toArray());
   if(j>0){
    const A=origin+(j-1)*slices+i,B=origin+(j-1)*slices+(i+1)%slices,K=A+slices,L=B+slices;
    I.push(A,K,L,A,L,B);
   }
  }
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('color',new T.Float32BufferAttribute(C,3)).setIndex(I);
 g.computeVertexNormals();g.computeBoundingSphere();
 const mat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.94});
 const mesh=new T.Mesh(g,mat);mesh.position.set(base.x,0,base.z);mesh.receiveShadow=true;parent.add(mesh);
 return {root:parent,update:r.update,status:()=>({...r.status(),ventCollars:vents.length}),dispose(){r.dispose();g.dispose();mat.dispose();}};
}
