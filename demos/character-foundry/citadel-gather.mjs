import * as T from 'three';
import {finish} from './garment-finish.mjs';
export const CITADEL_GATHER='ironward-robe-citadel-gather';
export const CITADEL_SERGE=0x32404a;
const S=Math.sin,C=Math.cos,A=2*Math.PI,{smoothstep:H}=T.MathUtils;

export function citadelPanel(u,v,L){
 const mid=.093-.173*v+.029*S(Math.PI*v);
 const width=.045+.055*S(Math.PI*v*.88)**.75;
 const across=2*u-1,y=(.356-.331*v-.019*across**2*(1-v))*L;
 // Three folded ridges run into the same pinned shoulder. The fold height
 // swells across the load rather than reciting muscle relief underneath.
 const free=S(Math.PI*v)**.80*S(Math.PI*u)**.53;
 const wave=.5+.5*C(A*(2.7*u-.54*v+.18*S(A*v)));
 const strut=.0045+.004*(1-across*across)+free*(.014+.014*wave**2.1);
 return [(mid+width*across)*L,y,strut,free];
}
export function bindCitadelGather(parent,skin,L,arms){
 const base=skin.attributes.position,normal=()=>skin.getAttribute('normal');
 const probe=new T.Mesh(skin,new T.MeshBasicMaterial({side:T.DoubleSide}));probe.updateMatrixWorld(true);
 const c=new T.Vector3(),q=new T.Vector3(),n=new T.Vector3(),tmp=new T.Vector3(),a=new T.Vector3(),b=new T.Vector3();
 const origin=new T.Vector3(),dir=new T.Vector3(0,0,-1),ray=new T.Raycaster(),hitUVW=new T.Vector3();
 const wool=finish(0x956944,'wool'),sateen=finish(0x384b56,'silk'),silkStitch=finish(0xbca189,'linen'),
  tab=finish(0x463a32,'hide'),bronze=finish(0x997b59,'bronze');
 const pieces=[];
 const p=(u,v,d=0)=>{const point=citadelPanel(u,v,L);point[2]+=d;return point;};
 function make(name,mat,chart,U=46,V=48){
  const points=new Float32Array((U+1)*(V+1)*3),idx=[],records=[];
  for(let j=0;j<=V;j++)for(let i=0;i<=U;i++){
   const [x,y,offset,flutter=0,side=1]=chart(i/U,j/V);records.push({x,y,offset,flutter,side,pin:null});
   if(i<U&&j<V){const k=j*(U+1)+i,n=k+U+1;idx.push(k,n,k+1,n,n+1,k+1);}
  }
  const geometry=new T.BufferGeometry().setIndex(idx).setAttribute('position',new T.BufferAttribute(points,3).setUsage(T.DynamicDrawUsage));
  const o=new T.Mesh(geometry,mat);o.name='Citadel / '+name;o.castShadow=true;o.receiveShadow=true;o.frustumCulled=false;parent.add(o);
  pieces.push({points,records,geometry});
 }
 // Folded wool runs shoulder-to-hip; its contrast lining emerges from the
 // turned edge. Both are actual shells and their folded edge moves with them.
 make('folded camel wool diagonal',wool,(u,v)=>p(u,v));
 make('turned silk lapel and lining',sateen,(u,v)=>p(.798+.199*u,v,.0018+.0021*S(Math.PI*u)),22,49);
 make('reversed silk lower fold',sateen,(u,v)=>p(.06+.89*u,.869+.126*v,.0032+.0018*S(Math.PI*v)),50,12);
 for(const side of [.026,.965])make('turnback pipe '+side,silkStitch,(u,v)=>{
  const [x,y,z,flex]=p(side,.026+.945*v,.00115),a=A*u,r=.0011;
  return [x+r*C(a),y,z+r*S(a),flex];
 },7,53);
 // The front crosses over the actual right shoulder to a short charcoal
 // back drop. It is not a discrete bag or rigid shoulder armor panel.
 make('shoulder return in blued sateen',sateen,(u,v)=>{
  const w=.030+.032*S(Math.PI*v)**.72,mid=.094-.073*v;
  const y=(.355-.158*v-.015*(2*u-1)**2*(1-v))*L;
  return [(mid+(2*u-1)*w)*L,y,.0039+.012*S(Math.PI*u)*S(Math.PI*v),S(Math.PI*v)*.55,-1];
 },41,40);
 make('guardcloth nape turnover',wool,(u,v)=>{
  const a=2*u-1;return [(.092+a*(.038+.010*v))*L,(.347-.044*v-.015*a*a)*L,.0081+.007*S(Math.PI*u)*S(Math.PI*v),.42*v,-1];
 },39,18);
 const v=.885;
 make('pressed waist anchor',bronze,(u,w)=>p(.527+.081*w*C(A*u),v+.017*w*S(A*u),.0034+.0012*(1-w*w)),24,10);
 let ready=false;
 function frame(){
  const ns=normal();
  if(!ready){
   skin.computeBoundingSphere();
   for(const piece of pieces)for(const w of piece.records){
    origin.set(w.x,w.y,.66*w.side);dir.z=-w.side;ray.set(origin,dir);
    let hit=ray.intersectObject(probe,false)[0];
    for(const k of [.98,.95,.91,.86,.80,.70])if(!hit?.face){
     origin.x=w.x*k;ray.set(origin,dir);hit=ray.intersectObject(probe,false)[0];
    }
    if(!hit?.face)return false;
    const ids=[hit.face.a,hit.face.b,hit.face.c];
    a.fromBufferAttribute(base,ids[0]);b.fromBufferAttribute(base,ids[1]);c.fromBufferAttribute(base,ids[2]);
    T.Triangle.getBarycoord(hit.point,a,b,c,hitUVW);w.pin={ids,bary:hitUVW.toArray()};
   }
   ready=true;
  }
  const motion=((arms[0]?.arm.rotation.x??0)-(arms[1]?.arm.rotation.x??0))*.0048;
  for(const {geometry,points,records} of pieces){
   for(let i=0;i<records.length;i++){
    const {pin:{ids,bary},offset,flutter,side}=records[i];q.set(0,0,0);n.set(0,0,0);
    for(let j=0;j<3;j++){
     q.addScaledVector(tmp.fromBufferAttribute(base,ids[j]),bary[j]);
     n.addScaledVector(tmp.fromBufferAttribute(ns,ids[j]),bary[j]);
    }
    n.normalize();if(n.z*side<0)n.negate();
    q.addScaledVector(n,offset+motion*flutter).toArray(points,3*i);
   }
   geometry.attributes.position.needsUpdate=true;geometry.computeVertexNormals();geometry.computeBoundingSphere();
  }
  return true;
 }
 return {frame,pieces};
}
