import * as T from 'three';

function boundary(positions,indices){
 const n=positions.length/3,uses=new Map(),edgeSet=new Set();
 const edge=(i,j)=>{const lo=Math.min(i,j),hi=Math.max(i,j),key=lo*n+hi;uses.set(key,(uses.get(key)||0)+1);};
 for(let k=0;k<indices.length;k+=3){const a=indices[k],b=indices[k+1],c=indices[k+2];edge(a,b);edge(b,c);edge(c,a);}
 for(const [key,count] of uses)if(count===1){edgeSet.add(Math.floor(key/n));edgeSet.add(key%n);}
 return [...edgeSet];
}

export function matchNeckBoundary(head,headIndex,upper,upperIndex){
 const hd=boundary(head,headIndex).filter(i=>head[i*3+1]<-.103);
 const up=boundary(upper,upperIndex).filter(i=>{
  const x=upper[i*3],y=upper[i*3+1];
  return Math.abs(x)<.15&&y>-.178&&y<-.10;
 });
 const pairs=[];
 for(const i of hd){
  let best=-1,dist=.00022**2;
  for(const j of up){
   const dx=head[i*3]-upper[j*3],dy=head[i*3+1]-upper[j*3+1],dz=head[i*3+2]-upper[j*3+2],d=dx*dx+dy*dy+dz*dz;
   if(d<dist){dist=d;best=j;}
  }
  if(best>=0)pairs.push([i,best]);
 }
 return pairs;
}

// Adjacent skin needs to follow the edge, not just the 50 seam
// vertices. Use topological distance so the correction never jumps
// across the hollow of the neck or into the collar of a garment.
function seamFeather(upper,pairs){
 const indices=upper.index?.array;if(!indices)return [];
 const n=upper.getAttribute('position').count,links=Array.from({length:n},()=>new Set());
 for(let k=0;k<indices.length;k+=3)for(const [a,b] of [[indices[k],indices[k+1]],[indices[k],indices[k+2]],[indices[k+1],indices[k+2]]]){
  links[a].add(b);links[b].add(a);
 }
 const edge=new Set(pairs.map(([,u])=>u)),weights=new Map();
 for(const [,root] of pairs){
  const seen=new Set([root]);let layer=[root];
  for(let ring=1;ring<=3;ring++){
   const next=[];
   for(const a of layer)for(const b of links[a])if(!seen.has(b)&&!edge.has(b)){
    seen.add(b);next.push(b);
    let q=weights.get(b);if(!q){q={near:ring,roots:[]};weights.set(b,q);}
    q.near=Math.min(q.near,ring);q.roots.push([root,1/(ring*ring)]);
   }
   layer=next;
  }
 }
 return [...weights].map(([j,{near,roots}])=>{
  const sum=roots.reduce((n,[,w])=>n+w,0);
  return [j,[.0,.65,.33,.13][near],roots.map(([r,w])=>[r,w/sum])];
 });
}
export function joinNeck(head,upper,pairs){
 if(!head||!head.userData.neckSurface||!pairs.length)return null;
 const headGeometry=head.userData.neckSurface,headPos=headGeometry.getAttribute('position'),bodyPos=upper.getAttribute('position'),
  a=new T.Vector3(),b=new T.Vector3(),t=new T.Vector3(),radial=new T.Vector3(),q=new T.Quaternion(),delta=new Map();
 const feather=seamFeather(upper,pairs),headFeather=seamFeather(headGeometry,pairs.map(([h,u])=>[u,h]));
 return {
  seal(){
   head.updateMatrix();
   for(const [h,u] of pairs){
    a.fromBufferAttribute(headPos,h).applyMatrix4(head.matrix);
    const change=delta.get(u)??new T.Vector3();
    change.copy(a).sub(b.fromBufferAttribute(bodyPos,u)).clampLength(0,.022);
    delta.set(u,change);
    bodyPos.setXYZ(u,a.x,a.y,a.z);
   }
   for(const [j,falloff,w] of feather){
    a.fromBufferAttribute(bodyPos,j);
    for(const [u,weight] of w)a.addScaledVector(delta.get(u),weight*falloff);
    bodyPos.setXYZ(j,a.x,a.y,a.z);
   }
  },
  shade(){
   const hn=headGeometry.getAttribute('normal'),un=upper.getAttribute('normal');
   q.copy(head.quaternion).invert();
   for(const [h,u] of pairs){
    a.fromBufferAttribute(hn,h).applyQuaternion(head.quaternion);
    b.fromBufferAttribute(un,u).add(a).normalize();
    // The last ring turns into the back/chest, rather than buckling
    // into a downward-facing crease. Radial normal comes from the
    // physical neck surface on this pose, not from a light angle.
    radial.fromBufferAttribute(headPos,h);
    radial.set(radial.x/.063,.31,(radial.z+.030)/.055).normalize().applyQuaternion(head.quaternion);
    b.lerp(radial,head.userData.softNeckJoin?.24:.79).normalize();
    un.setXYZ(u,b.x,b.y,b.z);
    b.applyQuaternion(q);
    hn.setXYZ(h,b.x,b.y,b.z);
   }
   for(const [j,falloff,w] of feather){
    a.fromBufferAttribute(un,j);
    b.set(0,0,0);
    for(const [u,weight] of w)b.addScaledVector(t.fromBufferAttribute(un,u),weight);
    a.lerp(b,falloff*(head.userData.softNeckJoin?.57:.31)).normalize();
    un.setXYZ(j,a.x,a.y,a.z);
   }
   for(const [j,falloff,w] of headFeather){
    a.fromBufferAttribute(hn,j);
    b.set(0,0,0);
    for(const [h,weight] of w)b.addScaledVector(t.fromBufferAttribute(hn,h),weight);
    a.lerp(b,falloff*.76).normalize();hn.setXYZ(j,a.x,a.y,a.z);
   }
   hn.needsUpdate=true;un.needsUpdate=true;
  }
 };
}
