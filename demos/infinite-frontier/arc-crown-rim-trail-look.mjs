import {finishArcMasonry} from './arc-worked-stone.mjs';
import * as T from 'three';
import {crownTrailAt,crownTrailLength,nearestCrownTrail} from './arc-crown-rim-trail.mjs';
import {groundAtWalk,hash} from './world.mjs';
const base=crownTrailAt(0), tones=['#645d52','#817867','#918371','#465353','#ac774c','#483b31'].map(t=>new T.Color(t));
export const crownTrailVisible=(x,z)=>nearestCrownTrail(x,z).distance<980;
export function buildCrownRimTrail(){
 const root=new T.Group();root.position.set(base.x,0,base.z);root.name='Crown Cirque rim track';
 const batches=[];
 for(let from=0;from<crownTrailLength;from+=180){
  const to=Math.min(crownTrailLength,from+180),positions=[],colors=[],indices=[];
  const put=(x,y,z,c)=>{const i=positions.length/3;positions.push(x-base.x,y,z-base.z);colors.push(...c.toArray());return i;};
  const point=(a,lift=0)=>[a.x,groundAtWalk(a.x,a.z)+lift,a.z];
  const tone=(i,k=0)=>tones[k].clone().multiplyScalar(.81+.33*hash(i,k,550872));
  function quad(a,b,c,d,col){const i=put(...a,col);put(...b,col);put(...c,col);put(...d,col);indices.push(i,i+1,i+2,i,i+2,i+3);}
  const edge=(at,s=0)=>{
   const p=crownTrailAt(at);return{x:p.x+s*p.uz,z:p.z-s*p.ux};
  };
  let stone=0,cairns=0;
  const drift=m=>.28*Math.sin(m*.074)+.23*Math.sin(m*.0255+1.1);
  const half=m=>1.72+.22*Math.sin(m*.021+.9)+.15*Math.sin(m*.083);
  // A continuous dirt cut sits behind the broken edges. The exact
  // surveyed centre line and elevation do not move when the path frays.
  for(let m=from;m<to;m+=4.65){
   const end=Math.min(m+4.65,to),dr=drift(m),ed=drift(end),g=half(m),h=half(end);
   for(const side of [-1,1]){
    const low=.017,a=point(edge(m,dr+g*side*.58),low),b=point(edge(m,dr+g*side*1.25),low);
    const c=point(edge(end,ed+h*side*1.25),low),d=point(edge(end,ed+h*side*.58),low);
    quad(a,b,c,d,tone(Math.round(m),side===1?0:5).lerp(tones[2],.34));
   }
  }
  for(let j=0;j<4;j++){
   let i=0;
   for(let m=from+j*.171;m<to;){
    const k=Math.round(m*10)+j*871,dr=drift(m),piece=.64+.85*hash(k,3,550874),g=half(m)*.49;
    const end=Math.min(m+piece-.081,to),ed=drift(end),h=half(end)*.49;
    const cut=(u,o)=>.17*(hash(k,u,550876)-.5)+o;
    const a=point(edge(m+piece*.09,dr+cut(1,(j-2)*g)),.043);
    const b=point(edge(m,dr+cut(2,(j-1)*g)-.035),.047);
    const c=point(edge(end-piece*.067,ed+cut(3,(j-1)*h)-.035),.045);
    const d=point(edge(end,ed+cut(4,(j-2)*h)),.041);
    const col=tone(k+j,i%17===0?3:i%7===0?2:i%4===0?1:0);
    quad(a,b,c,d,col);stone++;m+=piece;i++;
   }
  }
  for(let m=from+11;m<to;m+=26){
   const id=Math.round(m),p=edge(m,(Math.floor(id/26)%2?1:-1)*(3.68+hash(id,3,550872)));
   const y=groundAtWalk(p.x,p.z)-.17;
   const h=1.25+.58*hash(id,4,550872);
   for(let s=0;s<6;s++){
    const a=s*Math.PI/3,b=(s+1)*Math.PI/3; const q=(t,H,R)=>[p.x+Math.cos(t)*R,y+H,p.z+Math.sin(t)*R*.83];
    quad(q(a,0,.99),q(b,0,.99),q(b,h*.69,.61),q(a,h*.69,.61),tone(id+s,3));
    quad(q(a,h*.69,.61),q(b,h*.69,.61),q(b,h*.82,.53),q(a,h*.82,.53),tone(id+s,4));
    quad(q(a,h*.82,.53),q(b,h*.82,.53),q(b,h,.33),q(a,h,.33),tone(id+s,5));
   }cairns++;
  }
  const geo=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(positions,3)).setAttribute('color',new T.Float32BufferAttribute(colors,3)).setIndex(indices);
  geo.computeVertexNormals();geo.computeBoundingSphere();batches.push({from,to,geo,stone,cairns});
 }
 const mat=finishArcMasonry(new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.91}),{patina:.08,weather:.71});
 for(const b of batches){b.mesh=new T.Mesh(b.geo,mat);b.mesh.receiveShadow=true;root.add(b.mesh);}
 return {root,receipt:{rimTrailMetres:crownTrailLength,rimTrailSetts:batches.reduce((s,b)=>s+b.stone,0),rimTrailCairns:batches.reduce((s,b)=>s+b.cairns,0)},
  tick(x,z){const p=nearestCrownTrail(x,z);for(const b of batches)b.mesh.visible=p.distance<400&&p.metre>=b.from-430&&p.metre<=b.to+430;},
  dispose(){for(const b of batches)b.geo.dispose();mat.dispose();}};
}
