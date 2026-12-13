import * as T from 'three';
import {drafter,prism,surf} from './rebuilt-block.mjs';

const wallName='east_south_walls_and_three_gates', face=-8.6;
const R=k=>{const n=Math.sin(k*82.901+.19)*59267.43;return n-Math.floor(n);};
const C=s=>new T.Color(s),V=(...p)=>new T.Vector3(...p);

// Two wall-backed catchments at the ends of the sheltered walks. No hole
// is cut in the native curtain, and the run stays away from the gate mouth.
export function fitEastShoulderDrains({scene,base,floorY}){
 const wall=base.getObjectByName(wallName);
 if(!wall?.isMesh)throw Error('East shoulder curtain mesh missing');
 const ray=new T.Raycaster(),d=drafter(),root=new T.Group(),rows=[];
 root.name='East shoulder blind rain drains';
 for(const side of [-1,1]){
  const n=side===-1,nz=side*(n?19.26:19.43),span=n?1.68:1.89;
  const M=new T.Matrix4().makeRotationY(-Math.PI/2).setPosition(face,0,nz);
  const coord=(x,y,z)=>V(x,y,z).applyMatrix4(M);
  const code=n?19:73,sidewall=n?'#9a9681':'#918377';
  const stone=C(sidewall),moss=C('#697565'),deep=C('#4e554e'),slate=C('#526360'),umber=C('#726759');
  const solid=[];
  for(let u=-span*.47;u<=span*.47;u+=.15)for(const y of [.32,.94,1.78,2.61,3.64,4.32]){
   ray.set(coord(u,y,1.45),V(1,0,0));ray.far=1.6;
   const hit=ray.intersectObject(wall,false)[0];
   if(!hit||Math.abs(hit.point.x-face)>.004)throw Error('East drain lost curtain face');
   solid.push([u,y,hit.point.x]);
  }
  let blockCount=0,paving=0,maxPave=0,bounds=[Infinity,-Infinity];
  const add=(m,g,col,k)=>{
   g.computeBoundingBox();const b=g.boundingBox;
   if(b.min.z<-.03||b.max.z>.32||(b.min.y<.80&&b.max.z>.19))
    throw Error('East drain projection escaped protected terminal');
   bounds[0]=Math.min(bounds[0],b.min.z);bounds[1]=Math.max(bounds[1],b.max.z);
   d.add(m,g,col,M,.023,k);
  };
  const poly=(p,a,b,c,k)=>add('limestone',prism(p,a,b),c,k);
  const rect=(a,b,l,h)=>[[a,l],[b,l],[b,h],[a,h]];
  const box=(m,w,h,b,x,y,z,c,k)=>add(m,new T.BoxGeometry(w,h,b).translate(x,y,z),c,k);
  const half=span*.5,ledge=2.11,top=4.47;
  poly(rect(-half,half,.039,top),-.012,.035,umber,code);
  const lo=n?.64:.77,hi=n?1.68:1.91;
  const throats=n?[{x:.05,w:.39}]:[{x:-.31,w:.27},{x:.32,w:.24}];
  for(let j=0;j<15;j++){
   const b=.048+j*.291,h=Math.min(top,b+.276);
   const ranges=b<hi+.146&&h>lo-.11?
    [-half,...throats.flatMap(v=>[v.x-v.w*.5-.083,v.x+v.w*.5+.083]),half]:[-half,half];
   for(let q=0;q<ranges.length;q+=2){
    for(let a=ranges[q],i=0;a<ranges[q+1]-.051;i++){
     const k=code+j*81+i*149+q*53,end=Math.min(ranges[q+1],a+.273+.263*R(k));
     const w=end-a;if(w<.049)break;
     poly([[a+.014,b+.008],[end-.022,b],[end-.007,b+.037],[end-.016,h-.008],[a+.021,h],[a,b+.031]],
      .021,.146+R(k+117)*.021,stone.clone().lerp(moss,(1-j/15)*(.25+.25*R(k+12))).multiplyScalar(.81+.30*R(k+138)),k);
     blockCount++;
     a=end+.012;
    }
   }
  }
  // Slotted oxidised covers mark the drains; they are backed, not doors.
  for(const [i,q] of throats.entries()){
   const a=q.x-q.w*.5,b=q.x+q.w*.5;
   poly(rect(a-.069,b+.075,lo-.09,hi+.076),.034,.057,deep,i+code);
   const trim=stone.clone().lerp(C('#b0a68e'),.31);
   for(const x of [a-.043,b+.043])box('limestone',.106,hi-lo+.166,.135,x,(lo+hi)*.5,.110,trim,code+i*81);
   for(const y of [lo-.047,hi+.041])box('limestone',q.w+.207,.128,.142,q.x,y,.106,trim,code+i*51);
   for(let j=0;j<10;j++){
    const y=lo+(j+.55)*(hi-lo)/10;
    box('iron',q.w+.008,.041,.053,q.x,y,.105,slate.clone().multiplyScalar(.77+.29*R(code+i*73+j)),code+j*2);
   }
  }
  // Thin stone string course below the rebuilt wet face and a copper
  // kick near the top make it read as drainage, not a blocked passage.
  box('limestone',span+.027,.152,.207,0,ledge,.148,stone,code+671);
  box('limestone',span+.04,.142,.197,0,top-.013,.107,stone.clone().lerp(umber,.18),code+371);
  box('iron',.105,1.84,.095,n?-.53:.62,3.17,.179,slate,code+817);
  for(const y of [2.31,2.91,3.54,4.03])box('iron',.153,.051,.127,n?-.53:.62,y,.168,deep,code+y);
  const samples=[];
  // Local staggered damp heel, flush with the old sidewalk. All levels
  // come from underneath each stone and stay within 27 mm.
  for(let j=0;j<8;j++)for(let k=0;k<4;k++){
   const u=-half+.025+j*(span-.05)/8,v=u+(span-.05)/8-.013;
   const x=face-.09-.188*k+.023*(j%2),b=x-.17-.015*R(j*17+k*43);
   const p=[[b+.025,nz+u],[x,nz+u+.014],[x-.014,nz+v-.013],[b,nz+v]];
   const levels=p.map(([a,z])=>floorY(a,z));
   if(levels.some(y=>y===null||y<-.06||y>.22)||Math.max(...levels)-Math.min(...levels)>.075)
    throw Error('East terminal lost its sidewalk support '+[nz,x,levels]);
   samples.push(...levels);maxPave=Math.max(maxPave,.021);
   const g=surf(p.flatMap(([x,z],i)=>[x,levels[i]+.021,z]),[0,2,1,0,3,2]);
   d.add('road',g,stone.clone().lerp(moss,.35+.35*R(code+j*81+k)),null,.021);
   paving++;
  }
  rows.push({side,centreZ:nz,wallX:face,backingHits:solid.length,groundHits:samples.length,slottedDrains:throats.length,
   blockCount,paving,maxPave,maximumProjection:bounds[1]});
 }
 const batches=d.attach(root);scene.add(root);
 return {source:wallName,rows,batches,wallClosed:true,nativeCollisionChanged:false};
}
