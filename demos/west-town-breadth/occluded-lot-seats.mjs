import * as T from 'three';

// Sightline inventory only: all candidates stand on native ground. Trace
// each half of a corner (or face) before accepting a phone frame.
const marks=[.13,.27,.42,.58,.73,.87],step=.58;
const dims={north:[0,-1],east:[1,0],south:[0,1],west:[-1,0]};
const V=(...p)=>new T.Vector3(...p);
const zrange=[-59.55,59.55],xrange=[-127.72,-8.4];
const expand=[-13,13];
const bound=(l,f)=>{
 const [sx,sz]=dims[f],x=sx>0?l.x1-.4:sx<0?l.x0+.4:(l.x0+l.x1)/2;
 const z=sz>0?l.z1-.4:sz<0?l.z0+.4:(l.z0+l.z1)/2;
 const a=sx?l.z1-l.z0:l.x1-l.x0;
 return {x,z,sx,sz,span:a};
};
const flat=(l,f)=>{
 const {span,x,z,sx,sz}=bound(l,f);
 return {normal:V(sx,0,sz),c:V(x,0,z),samples:marks.flatMap((u,j)=>{
  const s=(u-.5)*(span-.82);
  return [1.18,Math.min(5.44,l.h*.54)].map((h,k)=>({v:V(x+sz*s+sx*.025,h,z+sx*s+sz*.025),j,k}));
 })};
};
const targetLot=(node,root)=>{
 for(let p=node;p&&p!==root;p=p.parent){
  const m=/^LOT[^0-9]*([0-9]+)/i.exec(p.name);if(m)return Number(m[1]);
 }
 return null;
};
export function recoverOccludedLotSeats({base,lots,floorY,ids=[10,16,31]}){
 const shapes=[];base.traverse(o=>{if(o.isMesh)shapes.push({o,b:new T.Box3().setFromObject(o,true),lot:targetLot(o,base)});});
 const ray=new T.Raycaster(),camera=new T.PerspectiveCamera(72,390/760,.045,330),pointer=V();
 const free=(x,z)=>x>xrange[0]&&x<xrange[1]&&z>zrange[0]&&z<zrange[1]&&!lots.some(l=>x>l.x0+.11&&x<l.x1-.11&&z>l.z0+.11&&z<l.z1-.11);
 const nearby=new Map();
 const ground=(x,z)=>{
  if(!free(x,z))return null;
  const key=x.toFixed(3)+','+z.toFixed(3);
  if(!nearby.has(key)){
   const y=floorY(x,z);nearby.set(key,y!==null&&y>=-.05&&y<=.19?y:null);
  }
  return nearby.get(key);
 };
 const passes=[];
 for(const id of ids){
  const l=lots[id-1],seats=[];
  const a=Math.max(xrange[0]+.04,l.x0+expand[0]),b=Math.min(xrange[1]-.04,l.x1+expand[1]);
  const c=Math.max(zrange[0]+.04,l.z0+expand[0]),d=Math.min(zrange[1]-.04,l.z1+expand[1]);
  const candidates=shapes.filter(({b:q})=>q.min.x<b+.5&&q.max.x>a-.5&&q.min.z<d+.5&&q.max.z>c-.5&&q.max.y>1.12&&q.min.y<9.7);
  const byMesh=new Map(candidates.map(({o,lot})=>[o,lot]));
  const testHit=(eye,v)=>{
   ray.ray.origin.copy(eye);ray.ray.direction.copy(v).sub(eye);
   const dist=ray.ray.direction.length();ray.ray.direction.multiplyScalar(1/dist);ray.far=dist+.28;
   // The slab filter makes this offline survey practical on the original GLB.
   const possible=candidates.filter(({b})=>ray.ray.intersectsBox(b)).map(r=>r.o);
   return byMesh.get(ray.intersectObjects(possible,false)[0]?.object)===id;
  };
  for(let x=a;x<=b;x+=step)for(let z=c;z<=d;z+=step){
   const y=ground(x,z);if(y===null)continue;
   if([[.19,0],[-.19,0],[0,.19],[0,-.19]].some(([a,b])=>{
    const h=ground(x+a,z+b);return h===null||Math.abs(h-y)>.10;
   }))continue;
   seats.push(V(x,y+1.7,z));
  }
  const faces=Object.fromEntries(Object.keys(dims).map(k=>[k,flat(l,k)]));
  const keys=['north','east','south','west','north-east','south-east','south-west','north-west'];
  for(const facet of keys){
   const use=facet.split('-'),duo=use.length===2,fs=use.map(k=>faces[k]);
   let best=null,bestScore=-Infinity;
   const center=duo?V(fs.find(f=>f.normal.x).c.x,0,fs.find(f=>f.normal.z).c.z):fs[0].c.clone();
   for(const eye of seats){
    const radial=Math.hypot(eye.x-center.x,eye.z-center.z);
    if(radial<2.34||radial>17)continue;
    const incidence=fs.map(f=>f.normal.dot(eye.clone().sub(center))/radial);
    if(incidence.some(x=>x<(duo?.137:.105)))continue;
    const points=fs.map(f=>{
     if(!duo)return f.samples;
     return f.samples.filter(({v})=>v.distanceTo(V(center.x,v.y,center.z))<Math.min(5.6,l.h*.76));
    });
    const aim=center.clone();aim.y=duo?3:3.26;
    for(const f of [64,76,88]){
     camera.position.copy(eye);camera.lookAt(aim);camera.fov=f;camera.updateProjectionMatrix();camera.updateMatrixWorld(true);
     const frame=points.map(x=>x.filter(({v})=>{pointer.copy(v).project(camera);return Math.abs(pointer.x)<.92&&Math.abs(pointer.y)<.91&&pointer.z>0&&pointer.z<1;}));
     if(frame.some(q=>q.length<(duo?4:7)))continue;
     const hits=frame.map(q=>q.filter(({v})=>testHit(eye,v)));
     if(hits.some(q=>q.filter(p=>p.k===0).length<(duo?2:4)||q.filter(p=>p.k===1).length<(duo?2:3)))continue;
     const relevant=hits.map(q=>{
      const xp=q.map(({v})=>pointer.copy(v).project(camera).x);
      return Math.max(...xp)-Math.min(...xp);
     });
     if(relevant.some(q=>q<(duo?.13:.58)))continue;
     const score=hits.flat().length+.7*Math.min(...incidence)+Math.min(...relevant)*1.5-.04*f+.037*radial;
     if(score<=bestScore)continue;
     bestScore=score;
     best={id,facet,key:'w290-'+id+'-'+facet,eye:eye.toArray(),aim:aim.toArray(),f,ground:eye.y-1.7,
      supportOffsets:4,matchedByFace:hits.map((p,i)=>({face:use[i],lower:p.filter(t=>t.k===0).length,upper:p.filter(t=>t.k===1).length,projectedWidth:relevant[i]}))};
    }
   }
   passes.push({id,facet,pose:best});
  }
 }
 return passes;
}
