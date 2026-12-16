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

export function joinNeck(head,upper,pairs){
 if(!head||!head.userData.neckSurface||!pairs.length)return null;
 const headGeometry=head.userData.neckSurface,headPos=headGeometry.getAttribute('position'),bodyPos=upper.getAttribute('position'),
  a=new T.Vector3(),b=new T.Vector3(),q=new T.Quaternion();
 return {
  seal(){
   head.updateMatrix();
   for(const [h,u] of pairs){
    a.fromBufferAttribute(headPos,h).applyMatrix4(head.matrix);
    bodyPos.setXYZ(u,a.x,a.y,a.z);
   }
  },
  shade(){
   const hn=headGeometry.getAttribute('normal'),un=upper.getAttribute('normal');
   q.copy(head.quaternion).invert();
   for(const [h,u] of pairs){
    a.fromBufferAttribute(hn,h).applyQuaternion(head.quaternion);
    b.fromBufferAttribute(un,u).add(a).normalize();
    un.setXYZ(u,b.x,b.y,b.z);
    b.applyQuaternion(q);
    hn.setXYZ(h,b.x,b.y,b.z);
   }
   hn.needsUpdate=true;un.needsUpdate=true;
  }
 };
}
