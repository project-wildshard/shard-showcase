import * as T from 'three';
import {drafter,surf} from './rebuilt-block.mjs';
import {chippedCorners,fitStoneToGround} from './market-aprons.mjs';

const C=h=>new T.Color(h),L=T.MathUtils.lerp;
const rnd=k=>{const v=Math.sin(k*43.27+9.11)*44311.723;return v-Math.floor(v);};
const sides=[
 {name:'cooper foot and loading threshold',length:[-89.45,-80.29],inlet:[-47.632,-47.230],outlet:[-47.620,-47.256],seed:605},
 {name:'stores foot and delivery threshold',length:[-89.35,-80.38],inlet:[-45.639,-45.217],outlet:[-45.624,-45.230],seed:154}
];
// Weathered slabs and a dark stripe at each wall foot; the two original
// approaches remain visible and the entire existing center band is untouched.
export function seatMoversDeliveryRunoff({scene,floorY}){
 const d=drafter(),root=new T.Group();root.name='Two seated edge runnels in the existing Movers passage';
 const stone=C('#8c8574'),ditch=C('#757262'),bed=C('#7c7567'),cedar=C('#69685b');
 scene.updateMatrixWorld(true);
 const already=[],area=new T.Box3(new T.Vector3(-90,.022,-47.60),new T.Vector3(-80,.11,-45.19));
 scene.traverseVisible(o=>{
  if(!o.isMesh||!o.geometry?.attributes.position)return;
  const g=o.geometry;if(!g.boundingBox)g.computeBoundingBox();
  if(g.boundingBox.clone().applyMatrix4(o.matrixWorld).intersectsBox(area))already.push(o);
 });
 const v=new T.Vector3(),ray=new T.Raycaster(v,new T.Vector3(0,-1,0),0,.124);
 const existing=(x,z,y)=>{ray.ray.origin.set(x,.132,z);return (ray.intersectObjects(already,false)[0]?.point.y??0)>y+.014;};
 const reports=[];
 for(const s of sides){
  const [lo,hi]=s.length,from=s.seed,kind=s.seed===605;let setts=0,channel=0,skip=0,rims=0,bedCells=0,occupied=0;
  const checked=[];
  for(let x=lo,i=0;x<hi-.10;i++){
   const e=Math.min(hi,x+.294+.239*rnd(i*71+from)),cx=(x+e)*.5,t=(cx-lo)/(hi-lo);
   const low=L(s.inlet[0],s.outlet[0],t)+.021*Math.sin(t*24+from),high=L(s.inlet[1],s.outlet[1],t)+.012*Math.cos(t*32);
   const split=kind?high-.094:low+.097;
   for(const [j,[z0,z1]] of [[low,split],[split,high]].entries()){
    const verts=[[x,z0],[e,z0],[x,z1],[e,z1]],ys=verts.map(([x,z])=>floorY(x,z));
    if(ys.some(y=>y===null||y<.001||y>.078)||Math.max(...ys)-Math.min(...ys)>.025){skip++;continue;}
    const edge=kind?j===1:j===0,k=from+i*53+j*949;
    d.add('road',surf(verts.flatMap(([x,z],i)=>[x,ys[i]+.0038,z]),[0,2,1,1,2,3]),bed.clone().multiplyScalar(.93+.11*rnd(k)),null,.02);
    bedCells++;
    // The bedding runs underneath the retained pavers. Only seated new
    // caps are omitted when the prior render layer occupies their place.
    if(existing(cx,(z0+z1)*.5,ys[0])){occupied++;continue;}
    const outer=edge?ditch:stone,lift=edge?.014:.023+.006*rnd(k*3);
    if(fitStoneToGround(d,chippedCorners(x+.009,e-.009,z0+.007,z1-.007,k),floorY,lift,outer.clone().lerp(cedar,rnd(k+3)*(edge?.53:.25)).multiplyScalar(.82+.23*rnd(k+9)),k,edge?'road':'limestone')){
     if(edge)channel++;else setts++;
     if(i%4===0&&!edge)checked.push([cx,ys[0],(z0+z1)*.5]);
    }else skip++;
    if(edge&&i%8===3&&e-x>.31){
     const y=floorY(cx,(z0+z1)*.5);
     if(y!==null&&y>.001&&y<.078){
      d.box('iron',.14,.011,.106,cx,y+.019,(z0+z1)*.5,C('#514e40'));
      for(let k=0;k<3;k++)d.box('iron',.009,.009,.107,cx-.044+k*.045,y+.026,(z0+z1)*.5,C('#71705f'));
      rims++;
     }
    }
   }
   x=e;
  }
  if(bedCells<28||setts+channel<5)throw Error('Short original runnel support '+JSON.stringify([s.name,setts,channel,checked.length]));
  reports.push({name:s.name,setts,channel,skip,rims,bedCells,occupied,checked,x:s.length});
 }
 const geometry=d.attach(root);scene.add(root);
 return {reports,geometry,nativeCollisionChanged:false,nativeFloorChanged:false,existingDoorsKept:true,continuousCenterLaneKept:true,existingMeshChecks:already.length,maxLift:.032};
}
