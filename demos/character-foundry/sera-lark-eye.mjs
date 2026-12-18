import * as T from 'three';
// Sample the actual new orbital aperture. Roots stay barycentrically bound to
// its skin triangles during any blink or head motion. One ribbon per lash line
// plus individually tapered, outward-fanning triangular lash clumps.
export function larkLashes(parent,g,cx,cy,fit){
 const target=new T.Mesh(g,new T.MeshBasicMaterial({side:T.DoubleSide})),pos=g.attributes.position,
 ray=new T.Raycaster(), dir=new T.Vector3(0,0,-1),v=new T.Vector3(),P=[new T.Vector3(),new T.Vector3(),new T.Vector3()];
 const rx=.01382*fit[0],ry=.0116*fit[1],rz=.01349,all=[];
 function bind(x,y,ox,oy){
  ray.set(v.set(x,y,.145),dir);const hit=ray.intersectObject(target,false)[0];
  const zz=.05845+rz*Math.sqrt(Math.max(0,1-ox*ox/(rx*rx)-oy*oy/(ry*ry)));
  return {hit,visible:!hit||hit.point.z<zz-.0001};
 }
 for(const side of [-1,1])for(const sign of [1,-1]){
  const verts=[],indices=[],base=[],color=sign===1?0x372622:0xb78476;
  for(let j=0;j<=42;j++){
   const t=j/42,dx=side*((t-.5)*rx*1.68),x=side*cx+dx;let last=null,lastY;
   for(let i=0;i<=28;i++){
    let dy=sign*(i-9)*ry*.043,y=cy+dy,o=bind(x,y,dx,dy);
    if(o.visible){lastY=y;last=true;continue;}if(!last||!o.hit)continue;
    let lo=lastY,hi=y,h=o.hit;
    for(let n=0;n<5;n++){const q=(lo+hi)/2,w=bind(x,q,dx,q-cy);if(w.visible)lo=q;else{hi=q;if(w.hit)h=w.hit;}}
    const ids=[h.face.a,h.face.b,h.face.c];ids.forEach((a,k)=>P[k].fromBufferAttribute(pos,a));const w=T.Triangle.getBarycoord(h.point,...P,new T.Vector3());
    if(!w)break;
    const taper=Math.sin(Math.PI*t)**.68,u=verts.length/3,gain=sign===1?.92:.30;
    base.push({u,ids,w,side,t,out:[[0,-sign*.00024,.00043],[0,sign*(.00020+.00077*taper)*gain,.00034]]});
    verts.push(0,0,0,0,0,0);
    if(u>0)indices.push(u-2,u,u-1,u,u+1,u-1);
    break;
   }
  }
  // The group accents are shadows of short curved fibres, not triangular
  // teeth marching uniformly around the entire eye.
  if(sign===1)for(const q of [...base]){
   if(q.t<.08||q.t>.99||Math.round(q.t*42)%2!==0)continue;
   const t=q.t,TIP=(.0014+.0016*t)*(.85+.15*Math.sin(53*t)),w=.00026+.00015*t,side=q.side,u=verts.length/3;
   base.push({...q,u,out:[[-w,0,.00040],[w,0,.00041],[side*TIP*.70,TIP*.48,.0005+TIP*.8]]});
   verts.push(0,0,0,0,0,0,0,0,0);indices.push(u,u+1,u+2);
  }
  if(!verts.length)continue;
  const geo=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(verts,3)).setIndex(indices);
  const m=new T.Mesh(geo,new T.MeshStandardMaterial({color,roughness:.76,side:T.DoubleSide}));m.name=sign===1?'Lark – tapered upper lash line':'Lark – lower tear margin';m.frustumCulled=false;parent.add(m);all.push({base,geo});
 }
 target.material.dispose();const root=new T.Vector3();
 const update=()=>{for(const {geo,base} of all){const a=geo.attributes.position;for(const {u,ids,w,out} of base){
  ids.forEach((i,k)=>P[k].fromBufferAttribute(pos,i));root.copy(P[0]).multiplyScalar(w.x).addScaledVector(P[1],w.y).addScaledVector(P[2],w.z);
  out.forEach(([x,y,z],k)=>a.setXYZ(u+k,root.x+x,root.y+y,root.z+z));
 }a.needsUpdate=true;geo.computeVertexNormals();}};update();return update;
}
