import * as T from 'three';
import {crownTrailAt,nearestCrownTrail} from './arc-crown-rim-trail.mjs';
import {groundAtWalk,hash} from './world.mjs';
// Uneven remnants of a single faulted flow, not an ordered wall of towers.
const groups=[[87,-34,22,27],[173,68,40,49],[249,-61,37,44],[376,49,38,40],[514,-83,55,58],
 [632,61,52,47],[795,-65,47,63],[920,71,48,39],[1075,-70,49,45],[1220,88,69,71]];
const H=(n,k)=>hash(n,k,177984);
const inks=['#414749','#4a4d49','#595752','#504b46','#746052','#8e7760','#726957','#3d3e40'].map(x=>new T.Color(x));
const base=crownTrailAt(0);
export const crownOrganNear=(x,z)=>nearestCrownTrail(x,z).distance<1120;
let sites;
export function crownFaultColumns(){
 if(sites)return sites;
 sites=[];
 for(const [g,[m,side,stretch,range]] of groups.entries()){
  const p=crownTrailAt(m),dx=p.ux,dz=p.uz;
  const count=8+Math.round(H(g,91)*11);
  for(let i=0;i<count;i++){
   const n=23*g+i,along=(H(n,2)-.5)*stretch*2,lateral=side+(H(n,1)-.5)*stretch*.96;
   const x=p.x+dx*along+dz*lateral,z=p.z+dz*along-dx*lateral;
   if(nearestCrownTrail(x,z).distance<17)continue;
   const baseR=1.45+H(n,7)*7.2;
   const rise=4.4+range*Math.pow(H(n,3),1.35)*(1-.38*Math.abs(along)/stretch);
   sites.push({n,g,x,z,y:groundAtWalk(x,z)-.22,r:baseR,rise,lean:(H(n,4)-.5)*.31*rise,v:3+H(n,5)*2.1});
  }
 }
 return sites;
}
export function crownFaultClear(x,z){
 return !crownFaultColumns().some(p=>(p.x-x)**2+(p.z-z)**2<(p.r*.76)**2);
}
export function buildCrownFaultOrgan(){
 const root=new T.Group();root.position.set(base.x,0,base.z);root.name='Crown fractured lava organs';
 const s=crownFaultColumns(),batches=[],mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.88,side:T.DoubleSide});
 for(let g=0;g<groups.length;g++){
  const p=[],c=[],idx=[],items=s.filter(a=>a.g===g);
  const vertex=(x,y,z,t)=>{const n=p.length/3;p.push(x-base.x,y,z-base.z);c.push(...t.toArray());return n;};
  function quad(a,b,c,d,t,u){const k=vertex(...a,t);vertex(...b,t);vertex(...c,u);vertex(...d,u);idx.push(k,k+1,k+2,k,k+2,k+3);}
  for(const f of items){
   const {n,x,y,z,r,rise,lean}=f,sides=5+Math.round(H(n,31)*2),phase=H(n,32)*6.283;
   const bands=[0,.055,.102,.194,.29,.41,.56,.63,.718,.824,.931,1];
   const color=inks[(n+g)%4];
   const smooth=(a,b,x)=>{const q=Math.max(0,Math.min(1,(x-a)/(b-a)));return q*q*(3-2*q);};
   const pigment=(h,k)=>{
    const Y=y+bands[h]*rise,xz=.071*(x-base.x)-.052*(z-base.z),face=H(n,k+53);
    const seam=smooth(.75,.99,.5+.5*Math.sin(Y*.104+xz))*.49;
    const warm=smooth(.44,.86,face)*(.49+.42*H(n,k+69));
    const patina=inks[4].clone().lerp(inks[5],h===2?.21:0);
    return color.clone().lerp(patina,seam*warm).lerp(inks[7],1-smooth(0,.16,bands[h]))
     .lerp(inks[6],smooth(.78,1,bands[h])*.28).multiplyScalar(.86+.18*face+.05*H(n,h+4));
   };
   const seat=(k,step)=>{
    const a=phase+k*Math.PI*2/sides,t=bands[step],h=hyp(n,k),R=r*(.91+.20*h)*(1-.39*t*t);
    const fx=x+Math.cos(a)*R+lean*t*t,fz=z+Math.sin(a)*.77*R+lean*.43*t;
    return [fx,step===0?groundAtWalk(fx,fz)-.11:y+rise*t+rise*.22*(h-.5)*t,fz];
   };
   function hyp(i,k){return H(i,k%sides+42);}
   for(let h=0;h<bands.length-1;h++)for(let k=0;k<sides;k++)quad(seat(k,h),seat(k+1,h),seat(k+1,h+1),seat(k,h+1),pigment(h,k),pigment(h+1,k));
   const top=bands.length-1;
   for(let k=0;k<sides;k++){
    const col=pigment(top,k),a=vertex(...seat(k,top),col),b=vertex(...seat(k+1,top),col);
    const q=vertex(x+lean,y+rise*.98,z+lean*.43,col);idx.push(a,b,q);
   }
  }
  const geo=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)).setAttribute('color',new T.Float32BufferAttribute(c,3)).setIndex(idx);
  geo.computeVertexNormals();geo.computeBoundingSphere();
  const mesh=new T.Mesh(geo,mat);mesh.castShadow=mesh.receiveShadow=true;root.add(mesh);batches.push({mesh,geo,m:groups[g][0]});
 }
 return {root,receipt:{faultClusters:groups.length,faultColumns:s.length,faultHeight:Math.max(...s.map(x=>x.rise))},
  tick(x,z){const p=nearestCrownTrail(x,z);for(const a of batches)a.mesh.visible=p.distance<650&&Math.abs(p.metre-a.m)<730;},
  dispose(){for(const b of batches)b.geo.dispose();mat.dispose();}};
}
