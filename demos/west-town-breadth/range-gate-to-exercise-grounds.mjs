import * as T from 'three';
const V=(x,y,z)=>new T.Vector3(x,y,z),L=T.MathUtils.lerp,S=T.MathUtils.smoothstep;
const inherited=[
 [[-36.2,52.4],[-36.2,61.1],[-36.4,74.6],[-38.8,91.9],[-42.15,109.4],[-44.5,125.8],[-48.0,137.8],[-50.7,148.9]],
 [[-36.1,52.1],[-36.19,59.9],[-36.7,70.7],[-41.3,87.5],[-43.8,102.1],[-43.4,122.4],[-47,135.1],[-48.9,149.1]],
 [[-36.4,52.3],[-36.4,60.2],[-37.85,66.6],[-39.5,81.6],[-39.7,98.1],[-42.9,115.7],[-46.2,134.8],[-49.4,148.8]]
];
const gaze=[
 [0,[-36.8,3.74,66.4],64],
 [.12,[-36.9,2.94,77.1],64],
 [.26,[-45.9,3.65,103.5],67],
 [.43,[-51.6,2.84,118.5],64],
 [.59,[-55.2,4.39,158.7],66],
 [.77,[-58.4,6.17,159.6],62],
 [1,[-61.3,7.61,171.1],67]
];
export function planRangeGateToExerciseGrounds(scene,base,floorY){
 const native=base.getObjectByName('WIP_precinct_ground');if(!native?.isMesh)throw Error('The signed Range precinct is required');
 const old=native.geometry,down=V(0,-1,0),ray=new T.Raycaster(V(0,2.8,0),down,0,3.1),hazards=[];
 scene.updateMatrixWorld(true);
 scene.traverseVisible(o=>{
  if(!o.isMesh||o===native||o.isInstancedMesh||!/^(?!.*(sky|relief outside|original tree proxy)).*(arch|pillar|gate|wall|curtain|support|threshold|kerb|fence|border|bench|planter|stone|terrain|shelter|stair|rebuilt block)/i.test(o.name+' '+o.parent?.name))return;
  const b=new T.Box3().setFromObject(o,true),delta=b.getSize(V(0,0,0));
  if(b.min.x> -33||b.max.x< -57||b.min.z>151||b.max.z<51||b.min.y>2.45||b.max.y<.065||delta.x>125||delta.z>155)return;
  hazards.push([o,b]);
 });
 let checks=0,blocked=0,best=null;
 for(const [i,route] of inherited.entries()){
  const c=new T.CatmullRomCurve3(route.map(([x,z])=>V(x,0,z)),false,'centripetal',.36);
  c.arcLengthDivisions=768;
  const count=Math.ceil(c.getLength()/.27),levels=[],raw=[];
  let peak=0,preceding=null,okay=true,clear=0,touches=0;
  outer:for(let n=0;n<=count;n++){
   const p=c.getPointAt(n/count),d=c.getTangentAt(n/count);
   for(const offset of [-.47,0,.47]){
    const x=p.x-d.z*offset,z=p.z+d.x*offset, y=floorY(x,z);
    checks++;
    if(!Number.isFinite(y)||y<-.42||y>1.08){blocked++;okay=false;break outer;}
    const list=hazards.filter(([,b])=>x>=b.min.x-.003&&x<=b.max.x+.003&&z>=b.min.z-.003&&z<=b.max.z+.003).map(a=>a[0]);
    ray.ray.origin.set(x,2.8,z);const hit=ray.intersectObjects(list,false);
    const over=hit.find(h=>h.point.y>y+.275&&h.point.y<y+2.22);
    if(over){blocked++;okay=false;break outer;}
    clear++;
    if(offset===0){
     const top=Math.max(y,...hit.filter(h=>h.point.y>=y-.025&&h.point.y<y+.275).map(h=>h.point.y));
     if(top>y+.024)touches++;
     if(preceding!==null)peak=Math.max(peak,Math.abs(top-preceding));
     if(peak>.23){blocked++;okay=false;break outer;}
     preceding=top;levels.push(top);
    }
   }
   raw.push(p);
  }
  if(okay){best={i,c,count,levels,raw,clear,peak,touches};break;}
 }
 if(!best)throw Error('No continuously clear native Range promenade '+[checks,blocked,hazards.length]);
 const {c,count,levels}=best;
 const h=n=>levels[T.MathUtils.clamp(n,0,count)],blend=n=>(h(n-2)+4*h(n-1)+6*h(n)+4*h(n+1)+h(n+2))/16;
 const view=t=>{
  if(!Number.isFinite(t))throw Error('Finite Range walk progress required');
  t=T.MathUtils.clamp(t,0,1);
  const u=t*count,j=Math.floor(u),p=c.getPointAt(t),y=L(blend(j),blend(j+1),u-j);
  const k=Math.max(0,gaze.findIndex(row=>row[0]>=t)-1),a=gaze[k],b=gaze[k+1],w=S(t,a[0],b[0]);
  return {eye:[p.x,y+1.72+.012*Math.sin(t*Math.PI*38),p.z],aim:a[1].map((n,i)=>L(n,b[1][i],w)),fov:L(a[2],b[2],w)};
 };
 if(native.geometry!==old)throw Error('Native Range floor moved');
 return {view,receipt:{mode:'staged eye-height Three.js camera; not a new playable route',meters:+c.getLength().toFixed(2),
  chosenSourceSeat:best.i,sourceGroundSamples:checks,clearedSideAndCenterRays:best.clear,rejectedRouteCandidates:blocked,
  terrainChanged:false,collisionChanged:false,eyeHeight:1.72,nativeSettsSeated:best.touches,largestNativeStep:+best.peak.toFixed(3),connectedHandoffs:gaze.length}};
}
