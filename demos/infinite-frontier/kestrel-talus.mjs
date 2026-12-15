import {kestrelRoadSideDistance} from './kestrel-road-field.mjs';
// Rooted scree from the local slate banks. Continuous fractured rocks
// use four shared contours; barren valley colours are no longer the only
// cue for distance from the path to the large cliff faces.
import * as T from 'three';
import {kestrelCenter,kestrelSeat} from './kestrel-gates.mjs';
import {groundAtWalk,hash} from './world.mjs';
const O=kestrelSeat(0,0),L=-3220,STEP=395,H=(a,b)=>hash(a,b,536127),R=Math.PI*2;
const colors=['#79796d','#5b6967','#6a7062','#868170','#5c6664','#4c5c59','#a29b80'].map(x=>new T.Color(x));
const from=(s,d)=>kestrelSeat(s,kestrelCenter(s)+d);
export const kestrelTalusNear=(x,z)=>Math.hypot(x-O.x,z-O.z)<4100;
export function kestrelTalusSites(){
 const groups=[];
 for(let k=0;k<17;k++){
  const s0=L+k*STEP,o=from(s0+STEP*.5,0),stones=[];
  for(let j=0;j<173;j++){
   const n=k*179+j,s=s0+H(n,9)*STEP,side=j%2?-1:1;
   const d=side*(24+188*H(n,5)**1.4+9*Math.sin(s*.057));
   if(Math.abs(d)<24||kestrelRoadSideDistance(s,kestrelCenter(s)+d)<5.7||Math.abs(s+1110)<52&&Math.abs(d-28)<20||H(n,8)>.56+.31*Math.sin(s*.18+d*.10))continue;
   const q=from(s,d),y=groundAtWalk(q.x,q.z),dx=groundAtWalk(q.x+1,q.z)-y,dz=groundAtWalk(q.x,q.z+1)-y;
   if(Math.hypot(dx,dz)>1.42||y<55||y>540)continue;
   const margin=Math.max(0,Math.min(1,(Math.abs(d)-31)/100));
   const width=.29+(2.6+4.6*margin)*H(n,12)**2.9;
   stones.push({...q,n,y,s,d,width});
  }
  groups.push({...o,stones});
 }
 return groups;
}
export function buildKestrelTalus(){
 const root=new T.Group();root.name='Kestrel · loose slate splinters';root.position.set(O.x,0,O.z);
 const m=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.95});
 const set=[];let stones=0,facets=0;
 for(const s of kestrelTalusSites()){
  const P=[],C=[],I=[];
  for(const a of s.stones){
   const w=a.width,depth=w*(.36+.19*H(a.n,15)),rise=w*(.27+.51*H(a.n,22));
   const heading=.17+1.86*H(a.n,29)+.21*Math.sin(a.s*.008),cs=Math.cos(heading),sn=Math.sin(heading),sides=7,base=P.length/3;
   for(let b=0;b<4;b++)for(let i=0;i<sides;i++){
    const t=b/3,k=i*15+a.n,angle=(i+.48*H(k,37))*R/sides,f=(.72+.39*H(k,41))*(1-.61*t**2.35);
    const u=w*f*Math.cos(angle)+.41*w*t*t,v=depth*f*Math.sin(angle)-.15*depth*t;
    const x=a.x+u*cs-v*sn,z=a.z+u*sn+v*cs;
    const y=b===0?groundAtWalk(x,z)-.113:a.y+rise*(.08+.84*t)+(.18*u-.35*v)+rise*.27*(H(k,b+41)-.5);
    P.push(x-O.x,y,z-O.z);
    const baseHue=colors[(a.n+i+b*2)%colors.length].clone()
     .lerp(colors[1],.26+.35*Math.sin(i*.77+t*3.9)**2).multiplyScalar(.90+.23*H(k,b+3));
    C.push(...baseHue.toArray());
    if(b){const t=base+b*sides+i,r=base+b*sides+(i+1)%sides;I.push(t-sides,r-sides,r,t-sides,r,t);facets+=2;}
   }
   const cap=P.length/3;P.push(a.x+.39*w*cs-O.x,a.y+rise,a.z+.39*w*sn-O.z);C.push(...colors[(a.n+3)%colors.length].toArray());
   for(let i=0;i<sides;i++){I.push(cap-sides+i,cap-sides+(i+1)%sides,cap);facets++;}
   stones++;
  }
  if(!P.length)continue;
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('color',new T.Float32BufferAttribute(C,3)).setIndex(I);
  g.computeVertexNormals();g.computeBoundingSphere();
  const mesh=new T.Mesh(g,m);mesh.receiveShadow=true;root.add(mesh);set.push({...s,mesh,g});
 }
 let showing=0;
 return {root,receipt:{kestrelTalusStones:stones,kestrelTalusFacets:facets,kestrelTalusBands:set.length},
  tick(x,z){showing=0;for(const s of set){s.mesh.visible=Math.hypot(s.x-x,s.z-z)<940;if(s.mesh.visible)showing++;}},
  state:()=>({talusLive:showing}),dispose(){for(const s of set)s.g.dispose();m.dispose();}};
}
