import * as T from 'three';
import {ringAt} from './garment-cuff.mjs';
import {anchorWeave} from './garment-finish.mjs';
const smooth=T.MathUtils.smoothstep;
// Fit only the vertices meeting moving limb volumes. Move along the
// skirt's outward bind normal, so an advancing thigh doesn't displace
// the waist or balloon the whole silhouette.
export function inkpetalClearance(parent,legs,L,{yoke=false}={}){
 const envelopes=legs.flatMap(leg=>[
  {node:leg.upper,rings:leg.thigh,first:leg.thigh[0][0]-.022*L,last:leg.thigh.at(-1)[0]+.033*L},
  ...(!yoke?[{node:leg.lower,rings:leg.shin,first:leg.shin[0][0],last:leg.shin.at(-1)[0]+.014*L}]:[])
 ].map(x=>({...x,fromParent:new T.Matrix4()})));
 const store=new WeakMap(),v=new T.Vector3(),local=new T.Vector3(),direction=new T.Vector3(),projected=new T.Vector3(),parentPoint=new T.Vector3();
 return ()=>{
  parent.updateWorldMatrix(true,false);
  for(const e of envelopes){e.node.updateWorldMatrix(true,false);e.fromParent.copy(e.node.matrixWorld).invert().multiply(parent.matrixWorld);}
  parent.traverse(mesh=>{
   if(!mesh.isMesh)return;
   const g=mesh.geometry,attr=g.attributes.position;let rest=store.get(g);
   if(!rest){rest=Float32Array.from(attr.array);store.set(g,rest);if(yoke)anchorWeave(mesh,rest);}
   for(let j=0;j<attr.count;j++){
    if(yoke)v.fromArray(rest,j*3);else v.fromBufferAttribute(attr,j);
    parentPoint.fromArray(rest,j*3).add(parent.position);
    direction.set(parentPoint.x,0,parentPoint.z-.014).normalize();
    let delta=0;
    for(const {rings,first,last,fromParent} of envelopes){
     local.copy(v).applyMatrix4(fromParent);
     if(local.y<first||local.y>last)continue;
     projected.copy(direction).transformDirection(fromParent);
     const [rx,rz,zc,xc]=ringAt(rings,local.y);
     const a=rx+(yoke?.015:.017),b=rz+(yoke?.015:.019),x=(local.x-xc)/a,z=(local.z-zc)/b;
     const dx=projected.x/a,dz=projected.z/b,p=x*dx+z*dz,q=dx*dx+dz*dz,c=x*x+z*z-1;
     const discr=p*p-q*c;
     if(q<1e-5||discr<=0||c>=.14)continue;
     const edge=yoke?1-smooth(v.y,-.018*L,.052*L):smooth(-rest[j*3+1]/L,.018,.105);
     const w=(1-smooth(local.y,last-.018*L,last))*smooth(local.y,first,first+.018*L);
     delta=Math.max(delta,Math.max(0,(-p+Math.sqrt(discr))/q)*edge*w);
    }
    v.addScaledVector(direction,Math.min(delta,.119*L));
    attr.setXYZ(j,v.x,v.y,v.z);
   }
   attr.needsUpdate=true;g.computeVertexNormals();g.computeBoundingSphere();
  });
 };
}
