import * as T from 'three';
const routes=[
 {id:'west-to-east',gates:['West','East'],points:[[-131.4,0],[-100,0],[-57,0],[-49,0],[-43,4.65],[-26,4.65],[-18,1.05],[-8,0],[3.02,0],[27.2,0]]},
 {id:'range-to-park',gates:['Range','Park'],points:[[-36,64],[-36,58],[-36,38],[-36,34],[-43,34],[-79,34],[-95,34],[-95,62],[-95,78]]},
 {id:'movers-to-stable',gates:['Movers','Stable'],points:[[-95,-66],[-95,-58],[-95,-34],[-67,-34],[-43,-34],[-36,-34],[-36,-39],[-36,-58],[-36,-65]]}
];
const norm=[-.38,0,.38],heights=[.37,1.1,1.6];
const clip=/^(Clipped existing East road terrain|Verified W0b Range predecessor)$/i;
export function reviewRouteContinuity({scene,base,floorWest,floorEast}){
 if(!floorEast)throw Error('The review route requires the optional East visual donor');
 const down=new T.Vector3(0,-1,0),samplePosition=new T.Vector3(),groundCast=new T.Raycaster();
 const groundBuckets=new Map(),pool=[];
 base.updateMatrixWorld(true);base.traverse(o=>{
  if(!o.isMesh||!o.geometry)return;
  if(o.geometry.boundingBox===null)o.geometry.computeBoundingBox();
  const box=o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld);
  if(box.min.y>.63||box.max.y<-.37)return;
  pool.push({o,box});
 });
 for(const p of pool){
  for(let x=Math.floor(p.box.min.x/5);x<=Math.floor(p.box.max.x/5);x++)for(let z=Math.floor(p.box.min.z/5);z<=Math.floor(p.box.max.z/5);z++){
   const k=x+':'+z; if(!groundBuckets.has(k))groundBuckets.set(k,[]);groundBuckets.get(k).push(p);
  }
 }
 const fastWest=(x,z)=>{
  const k=Math.floor(x/5)+':'+Math.floor(z/5);
  const candidates=(groundBuckets.get(k)??[]).filter(({box:b})=>x>=b.min.x-1e-6&&x<=b.max.x+1e-6&&z>=b.min.z-1e-6&&z<=b.max.z+1e-6).map(p=>p.o);
  groundCast.set(samplePosition.set(x,.63,z),down);groundCast.far=1;
  return groundCast.intersectObjects(candidates,false)[0]?.point.y??floorWest(x,z);
 };
 const rendererGround=scene.getObjectByName('Clipped existing East road terrain'),tb=new Map();
 if(rendererGround){
  const geometry=rendererGround.geometry,vertices=geometry.attributes.position,index=geometry.index;
  for(let i=0;i<index.count;i+=3){
   const v=[0,1,2].map(j=>new T.Vector3().fromBufferAttribute(vertices,index.getX(i+j)).applyMatrix4(rendererGround.matrixWorld));
   const ox=Math.min(...v.map(p=>p.x)),ex=Math.max(...v.map(p=>p.x));
   const oz=Math.min(...v.map(p=>p.z)),ez=Math.max(...v.map(p=>p.z));
   if(ox>38||oz>2||ez< -2)continue;
   for(let k=Math.floor(ox);k<=Math.floor(ex);k++){if(!tb.has(k))tb.set(k,[]);tb.get(k).push(v);}
  }
 }
 const direct=new T.Ray(), intersection=new T.Vector3();
 const fastEast=(x,z)=>{
  const triangles=tb.get(Math.floor(x));if(!triangles)return floorEast(x,z);
  direct.set(samplePosition.set(x,.65,z),down);
  let max=null;
  for(const [a,b,c] of triangles){
   const r=direct.intersectTriangle(a,b,c,true,intersection);
   if(r)max=max===null?r.y:Math.max(max,r.y);
  }
  return max??floorEast(x,z);
 };
 const yFor=(x,z)=>x>3?fastEast(x,z):fastWest(x,z);
 const solids=[];
 scene.updateMatrixWorld(true);scene.traverse(n=>{
  if(n.isMesh&&n.geometry&&!clip.test(n.name)){
   if(n.geometry.boundingBox===null)n.geometry.computeBoundingBox();
   const B=n.geometry.boundingBox.clone().applyMatrix4(n.matrixWorld);
   if(B.max.y-B.min.y<.15||B.max.y<.3||B.min.y>2.25)return;
   if(n.isInstancedMesh)return;
   solids.push({mesh:n,b:B});
  }
 });
 const ray=new T.Raycaster(), a=new T.Vector3(),to=new T.Vector3(), box=new T.Box3();
 const photos={},receipts=[];
 for(const def of routes){
  const spans=[];
  for(let i=1;i<def.points.length;i++){
   const A=def.points[i-1],B=def.points[i],dx=B[0]-A[0],dz=B[1]-A[1],span=Math.hypot(dx,dz);
   spans.push({A,B,dx:dx/span,dz:dz/span,m:span});
  }
  const length=spans.reduce((n,t)=>n+t.m,0);
  const point=(walk)=>{
   let u=walk;for(const s of spans){
    if(u<=s.m)return {x:s.A[0]+s.dx*u,z:s.A[1]+s.dz*u,dx:s.dx,dz:s.dz};
    u-=s.m;
   }
   const last=spans[spans.length-1];return {x:last.B[0],z:last.B[1],dx:last.dx,dz:last.dz};
  };
  const issues=[],stepsAll=[],d=Math.ceil(length/.72);
  let tests=0,rays=0,previousY=null,worstStep=0;
  for(let i=0;i<=d;i++){
   const m=length*i/d,P=point(m),next=point(Math.min(length,m+.72));let y0;
   for(const s of norm){
    tests++;
    const x=P.x+P.dz*s,z=P.z-P.dx*s,y=yFor(x,z);
    if(s===0)y0=y;
    if(y===null||!Number.isFinite(y))issues.push({kind:'ground support missing',m,x,z,offset:s});
    if(y!==null&&i<d){
     for(const h of heights){
      const x2=next.x+P.dz*s,z2=next.z-P.dx*s;a.set(x,y+h,z);to.set(x2,y+h,z2);
      const dir=to.clone().sub(a),r=dir.length();if(r<1e-5)continue;
      ray.set(a,dir.normalize());ray.far=r+.022;
      box.setFromPoints([a,to]).expandByScalar(.025);rays++;
      const candidates=solids.filter(g=>g.b.intersectsBox(box)).map(g=>g.mesh);
      const hit=ray.intersectObjects(candidates,false)[0];
      if(hit)issues.push({kind:'visible geometry crosses ray',m,x,z,h,offset:s,mesh:hit.object.name});
     }
    }
   }
   if(y0!==null&&previousY!==null)worstStep=Math.max(worstStep,Math.abs(y0-previousY));
   if(y0!==null)previousY=y0;
   stepsAll.push([P.x,y0,P.z]);
  }
  const pose=(walk)=>{
   const P=point(Math.max(0,Math.min(length,walk))),n=point(Math.min(length,walk+3.7));
   const y=yFor(P.x,P.z);if(y===null)throw Error('No visual floor near camera');
   const aim=n.x===P.x&&n.z===P.z?[n.x+P.dx*3.5,y+2,n.z+P.dz*3.5]:[n.x,(yFor(n.x,n.z)??y)+1.95,n.z];
   return {eye:[P.x,y+1.70,P.z],aim,f:66};
  };
  for(const [j,t] of [0.04,.32,.65,.94].entries())photos['walk-'+def.id+'-'+(j+1)]=pose(length*t);
  receipts.push({id:def.id,length,gates:def.gates,sourceGroundSamples:tests,visualClearanceRays:rays,worstStep,issues,ignoresInstancedMeshes:true,pathSampler:'Ground rays every .72 m or closer, plus three height rays at each of three offsets. This is not an actor, physics, controller or collision simulation.'});
 }
 return {photos,receipts};
}
