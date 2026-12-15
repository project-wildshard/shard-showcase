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
  for(let m=from;m<to;m+=1.22){
   const k=Math.round(m*10),end=Math.min(m+1.205,to),bias=.37*Math.sin(m*.077);
   for(let j=0;j<4;j++){
    const l=(j-2)*1.19+bias,r=l+1.15-.091*hash(k,j,550873),lift=.055;
    const a=point(edge(m,l),lift),b=point(edge(m,r),lift),c=point(edge(end,r),lift),d=point(edge(end,l),lift);
    quad(a,b,c,d,tone(k+j,j%3===1?1:0));stone++;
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
 const mat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.91});
 for(const b of batches){b.mesh=new T.Mesh(b.geo,mat);b.mesh.receiveShadow=true;root.add(b.mesh);}
 return {root,receipt:{rimTrailMetres:crownTrailLength,rimTrailSetts:batches.reduce((s,b)=>s+b.stone,0),rimTrailCairns:batches.reduce((s,b)=>s+b.cairns,0)},
  tick(x,z){const p=nearestCrownTrail(x,z);for(const b of batches)b.mesh.visible=p.distance<400&&p.metre>=b.from-430&&p.metre<=b.to+430;},
  dispose(){for(const b of batches)b.geo.dispose();mat.dispose();}};
}
