import * as T from 'three';
import {drafter,surf} from './rebuilt-block.mjs';
import {fitStoneToGround} from './market-aprons.mjs';

const C=x=>new T.Color(x);
const rand=n=>{const x=Math.sin(n*31.832+.61)*48019.53;return x-Math.floor(x);};
// The edge was surveyed from the same supported play-height view. Cross
// sections follow the opening between two old paved runs; these are not
// new physics, not a platform, and do not affect the service door.
const sections=[
 [20.98,-77.18,-76.04],
 [21.58,-77.32,-75.48],
 [22.47,-77.17,-75.03],
 [23.71,-77.10,-74.95],
 [24.58,-76.93,-74.87],
 [25.44,-76.70,-75.07],
 [26.18,-76.67,-75.44],
];
function interpolate(z){
 const i=Math.max(0,Math.min(sections.length-2,sections.findIndex(p=>p[0]>=z)-1));
 const a=sections[i],b=sections[i+1],f=T.MathUtils.clamp((z-a[0])/(b[0]-a[0]),0,1);
 return [T.MathUtils.lerp(a[1],b[1],f),T.MathUtils.lerp(a[2],b[2],f)];
}
export function fitJoineryWorkApron({scene,floorY}){
 const d=drafter(),root=new T.Group();root.name='Joinery work apron between original paved tracks';
 scene.updateMatrixWorld(true);
 const live=[],space=new T.Box3(new T.Vector3(-77.52,.020,-.01+20.99),new T.Vector3(-74.73,.12,26.20));
 scene.traverseVisible(node=>{
  if(!node.isMesh||typeof node.raycast!=='function'||!node.geometry?.attributes.position)return;
  const geo=node.geometry;if(!geo.boundingBox)geo.computeBoundingBox();
  const extent=geo.boundingBox.clone().applyMatrix4(node.matrixWorld);
  if(extent.intersectsBox(space)&&extent.min.y<.120&&extent.max.y>.020)live.push(node);
 });
 const ray=new T.Raycaster(),from=new T.Vector3(),down=new T.Vector3(0,-1,0),cache=new Map();
 function alreadyDressed(x,z){
  const key=x.toFixed(4)+'/'+z.toFixed(4);
  if(!cache.has(key)){
   ray.set(from.set(x,.125,z),down);ray.far=.113;
   const existing=ray.intersectObjects(live,false)[0]?.point.y??0;
   cache.set(key,existing>(floorY(x,z)??0)+.0125);
  }
  return cache.get(key);
 }
 const accepted=[],palette=['#a1957b','#958b74','#ada084','#8d8572','#a29780'].map(C);
 const grate=C('#817867'),grout=C('#88806c');
 let count=0,drain=0,edge=0,lifts=0,bed=0,skipped=0,avoided=0,trimmed=0;
 const g=(x,z)=>{const y=floorY(x,z);return y!==null&&y>=.006&&y<.069?y:null;};
 const uv=(u,z)=>{const [a,b]=interpolate(z);return [T.MathUtils.lerp(a,b,u),z];};
 for(let front=sections[0][0],i=0;front<26.10;i++){
  const next=Math.min(26.18,front+.26+.205*rand(i*113));
  const rows=[0,.19,.36,.63,.85,1];
  // Each fitted row moves by a small amount, unlike a stamped paver grid.
  const lines=rows.map((v,j)=>j===0||j===5?v:v+(.029*(rand(i*18+j)-.5)+(i%2?.026:-.026)*Math.sin(j)));
  for(let j=0;j<5;j++){
   const first=lines[j],end=lines[j+1],u1=first+.025,u2=end-.020,z0=front+.012,z1=next-.012;
   const cell=[uv(first,front),uv(end,front),uv(end,next),uv(first,next)];
   const hy=cell.map(([x,z])=>g(x,z));
   if(hy.some(y=>y===null)||Math.max(...hy)-Math.min(...hy)>.027){skipped++;continue;}
   d.add('road',surf(cell.flatMap(([x,z],i)=>[x,hy[i]+.0034,z]),[0,2,1,0,3,2]),grout.clone().multiplyScalar(.93+.12*rand(i*23+j)),null,.022);bed++;
   const r=(u2-u1)*(.12+.10*rand(j*53+i)),e=Math.min(.050,(z1-z0)*.25);
   const cellTrim=[uv(u1+r,z0),uv(u2-r*.71,z0+.002),uv(u2,z0+e),uv(u2-.003,z1-e),uv(u2-r,z1),uv(u1+r*.54,z1-.002),uv(u1,z1-e),uv(u1,z0+e)];
   const yScale=j===1?.018:.020+.009*rand(i*41+j+7);
   const tone=(j===1?grate:palette[Math.floor(rand(i*131+j*7)*palette.length)]).clone().multiplyScalar(.91+.17*rand(i*826+j));
   const [cx,cz]=uv((first+end)*.5,(front+next)*.5);
   if(alreadyDressed(cx,cz)){avoided++;continue;}
   const fit=[1,.84,.67,.50].map(f=>cellTrim.map(([x,z])=>[cx+f*(x-cx),cz+f*(z-cz)]))
                           .find(poly=>!poly.some(p=>alreadyDressed(...p)));
   if(!fit){avoided++;continue;}
   if(fit[0][0]!==cellTrim[0][0])trimmed++;
   if(fitStoneToGround(d,fit,g,yScale,tone,i*31+j,j===1?'limestone':'road')){
    count++;lifts=Math.max(lifts,yScale+.003);
    if(j===1)drain++;if(j===0||j===4)edge++;
    if(i%3===0&&j%2===0)accepted.push(fit.map(([x,z])=>[x,g(x,z),z]));
   }else skipped++;
  }
  front=next;
 }
 if(count<36||drain<7||accepted.length<9||lifts>.034)throw Error('Joinery apron did not fit source grade');
 const geometry=d.attach(root);scene.add(root);
 return {pavers:count,drain,edge,bedding:bed,skipped,avoided,trimmed,measuredExistingMeshes:live.length,maxLift:lifts,accepted,geometry,nativeGroundKept:true,collisionUnchanged:true,doorUnchanged:true};
}
