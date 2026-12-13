import * as T from 'three';
import {drafter,surf} from './rebuilt-block.mjs';

const V=(...p)=>new T.Vector3(...p), C=s=>new T.Color(s);
const R=k=>{const x=Math.sin(k*74.47+1.937)*37823.042;return x-Math.floor(x);};
const mix=T.MathUtils.lerp;
const specs=[
 {id:'Park hall',lot:39,parent:/Park Gate: four civic loggias/,x:-90.60,z:[50.24,58.22],y:4.0,
  depth:1.23,hood:'copper',pairs:[.04,.23,.51,.77,.96],color:'#65817a',seed:211},
 {id:'Range cooperage',lot:44,parent:/Range Yard: cooperage/,x:-29.52,z:[50.04,57.95],y:4.12,
  depth:1.14,hood:'tile',pairs:[.05,.34,.65,.95],color:'#725b4b',seed:771},
];

export function fitGateWorkyardRoofs({scene,lots,floorY}){
 scene.updateMatrixWorld(true);
 const root=new T.Group(),ray=new T.Raycaster(),proof=[],d=drafter();
 const wood=C('#4f4135'),cut=C('#876a4b'),stone=C('#9f947c'),iron=C('#474c42');
 root.name='Park Hall and Range cooperage working shelters';
 for(const q of specs){
  const l=lots[q.lot-1],length=q.z[1]-q.z[0];
  if(!l||q.z[0]<l.z0||q.z[1]>l.z1||Math.abs(q.x-l.x0-(q.lot===39?.4:.48))>1e-4)
   throw Error(q.id+' frontage has moved');
  const donor=scene.children.find(o=>q.parent.test(o.name));
  if(!donor)throw Error(q.id+' original rebuild missing');
  const T0=new T.Matrix4().makeRotationY(-Math.PI/2).setPosition(q.x,0,q.z[0]);
  const support=[],ground=[];
  for(let i=0;i<=12;i++)for(const dx of [.10,q.depth*.71,q.depth]){
   const z=q.z[0]+length*i/12,x=q.x-dx,y=floorY(x,z);
   if(y!==null&&y>=-.17&&y<=.34)ground.push(y);
  }
  if(ground.length<12)throw Error(q.id+' approach is not supported');
  const at=(x,v)=>{
   const u=v/q.depth;
   const pitch=q.hood==='tile'?.55*u+.115*u*u:.24*u+.34*u*u;
   return q.y-pitch+.095*(Math.abs(x-length*.49)/(length*.51))**2;
  };
  const face=(m,verts,c,k,reverse=false)=>{
   const g=surf(verts.flat(),reverse?[0,2,1,0,3,2]:[0,1,2,0,2,3]);
   d.add(m,g,c,T0,.017,k);
  };
  const range=q.hood==='tile';
  const slab=(x,z,under=0)=>[x,at(x,z)+under,z];
  const roof=C(q.color),n=range?29:20,rows=range?5:3;
  for(let j=0;j<rows;j++)for(let i=0;i<n;i++){
   const k=q.seed+i*97+j*383,p=i/n*length,u=Math.min(length,(i+.97)/n*length);
   const a= Math.max(.017,j*q.depth/rows-.024),b=(j+1)*q.depth/rows;
   const l=range?.019*R(k):.013;
   face('tile',[slab(p,a,l),slab(p,b,l),slab(u,b,l),slab(u,a,l)],
    roof.clone().lerp(stone,.035+.19*R(k+41)).multiplyScalar(.81+.27*R(k+19)),k);
  }
  for(let i=0;i<24;i++){
   const x=i/24*length,u=(i+1)/24*length;
   face('oak',[slab(x,.004,-.066),slab(x,q.depth,-.066),slab(u,q.depth,-.066),slab(u,.004,-.066)],
    wood.clone().lerp(cut,.16+.49*R(i*61+q.seed)),i+q.seed,true);
   const k=[x,at(x,q.depth)-.053,q.depth],p=[u,at(u,q.depth)-.053,q.depth];
   d.bar('oak',k,p,.122,.102,wood.clone().lerp(cut,.15+.15*R(i)),T0);
  }
  for(const [i,p] of q.pairs.entries()){
   const x=length*p,z=q.z[0]+x, y=at(x,.08);
   const hits=[];
   for(const dy of [-.078,.089]){
    ray.set(V(q.x-.50,y+dy,z),V(1,0,0));ray.far=.88;
    const hit=ray.intersectObject(donor,true).find(r=>Math.abs(r.point.x-q.x)<.36);
    if(hit)hits.push(hit.point.x);
   }
   if(!hits.length)continue;
   support.push({x,z,y,wall:hits});
   d.bar('oak',[x,y-.074,-.18],[x,at(x,q.depth)-.079,q.depth+.04],.077,.121,cut,T0);
   d.box('limestone',.262,.262,.235,x,y-.255,.018,stone,T0);
   const segment=[[x,y-.372,.008],[x,y-.317,.212],[x,at(x,q.depth*.74)-.244,q.depth*.53],[x,at(x,q.depth*.89)-.085,q.depth*.90]];
   for(let j=1;j<segment.length;j++)d.bar('oak',segment[j-1],segment[j],.113,.113,wood.clone().lerp(cut,.31),T0);
   if(i===q.pairs.length-2){
    const y0=at(x,.97)-.10, z0=q.depth-.20;
    d.bar('iron',[x,y0,z0],[x,y0-.24,z0],.029,.031,iron,T0);
    d.add('oak',new T.CylinderGeometry(.196,.126,.12,10).translate(x,y0-.27,z0),iron,T0,.012,q.seed);
    d.add('glass',new T.CylinderGeometry(.124,.111,.222,10).translate(x,y0-.434,z0),C('#d7a361'),T0,.014,q.seed+1);
    d.add('oak',new T.CylinderGeometry(.117,.153,.055,10).translate(x,y0-.562,z0),iron,T0,.012,q.seed+2);
   }
  }
  if(support.length<3)throw Error(q.id+' cannot seat roof on source wall: '+JSON.stringify(support));
  proof.push({id:q.id,lot:q.lot,face:'west',run:length,depth:q.depth,shedTiles:n*rows,
   material:range?'fired clay':'green copper',footings:ground.length,support});
 }
 const batches=d.attach(root);scene.add(root);
 const bounds=new T.Box3().setFromObject(root,true);
 if(bounds.min.y<2.85)throw Error('Workyard roof enters player movement height');
 return {roofs:proof,batches,lowestPoint:bounds.min.y,visibleOnly:true,collidersChanged:false};
}
