import * as T from 'three';
import {WoodlandSurface,plantWoodlandCrown,makeWoodlandBranch} from './stable-field-windbreak.mjs';
const V=(a=0,b=0,c=0)=>new T.Vector3(a,b,c),C=c=>new T.Color(c);
const {lerp:L}=T.MathUtils;
const palettes=[
 ['#374b38','#576547','#778158','#a5a373'],
 ['#354c42','#536b54','#7a8c6a','#97a780'],
 ['#484f37','#616f43','#888c56','#b3a16a'],
].map(p=>p.map(C));
const units=[
 // Tree groups are offset beyond the whole reserved road envelope, not
 // simply from the center camera. Spaces between groups reveal the ridge.
 [-55.5,-46.5,72,96,10,7.8,1],
 [-22.8,-9.5,83,110,13,6.5,0],
 [-66.5,-53.5,101,142,15,6.4,2],
 [-17.8,-4.6,119,145,13,7.5,1],
];
const R=(seed,k)=>{const v=Math.sin(seed*81.219+k*47.113+.33)*41912.761;return v-Math.floor(v);};
export function buildRangeQuayWoodedAvenue(scene,base,floorY){
 const terrain=base.getObjectByName('WIP_precinct_ground');
 if(!terrain?.isMesh)throw Error('Need original Range land');
 const native=terrain.geometry,obstacles=[],bounds=new T.Box3();
 scene.updateMatrixWorld(true);
 scene.traverseVisible(o=>{
  if(!o.isMesh||!o.geometry||o===terrain)return;
  if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();
  const a=bounds.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld),s=a.getSize(V());
  // Mesh batches larger than the entire ward are not physical obstacles.
  if(a.max.x>-70&&a.min.x<0&&a.max.z>69&&a.min.z<148&&s.x<39&&s.z<34&&s.y>.21&&a.max.y>.34&&a.min.y<10)
   obstacles.push({a:a.clone(),mesh:o});
 });
 const ground=new T.Raycaster(),down=V(0,-1,0),trees=[],branches=new WoodlandSurface(),leaves=new WoodlandSurface(),undergrowth=new WoodlandSurface();
 let rays=0,leafCount=0,clearance=Infinity,probes=0;
 function find(x,z,r){
  if(Math.abs(x+36)<8+r||trees.some(t=>Math.hypot(t.x-x,t.z-z)<.79*(t.r+r)))return null;
  const y=floorY(x,z);
  if(!Number.isFinite(y)||y<-.08||y>2.3)return null;
  const checks=[[0,0],[-.76,0],[.76,0],[0,.76],[0,-.76],[-.43,-.53],[.43,.53]];
  for(const [dx,dz] of checks){
   const px=x+dx,pz=z+dz,t=floorY(px,pz);probes++;
   if(!Number.isFinite(t)||Math.abs(t-y)>.32)return null;
   const xs=obstacles.filter(({a})=>px>a.min.x&&px<a.max.x&&pz>a.min.z&&pz<a.max.z).map(o=>o.mesh);
   if(xs.length){
    ground.set(V(px,11,pz),down);ground.far=11.2;rays++;
    if(ground.intersectObjects(xs,false).some(h=>h.point.y>t+.10))return null;
   }
  }
  return y;
 }
 for(const [k,[a,b,z0,z1,count,max,kind]] of units.entries()){
  let done=0;
  for(let i=0;done<count&&i<144;i++){
   const q=k*1009+i*41,x=L(a,b,R(q,12)),z=L(z0,z1,R(q,26)),ht=2.4+(max-2.4)*R(q,16);
   const r=ht*(.28+.08*R(q,13)),y=find(x,z,r);
   if(y===null)continue;
   const side=x< -36?-1:1,wind=V(side*.12,0,-.035),p=V(x,y-.09,z);
   const from=(h,drift=0)=>p.clone().add(V(0,ht*h,0)).addScaledVector(wind,ht*drift);
   const c=palettes[(kind+(i%6===0?1:0))%palettes.length];
   makeWoodlandBranch(branches,[from(0),from(.27,.10),from(.55,.33),from(.91,.62)],[.10+ht*.027,.089+ht*.019,.071,.013],q,9);
   for(let j=0;j<9;j++){
    const angle=j*2.3999+.55*R(q,j),rr=r*(.33+.51*R(q,55+j)),hh=.47+.041*j;
    const start=from(hh- .10,.37),end=from(hh,.44).add(V(Math.sin(angle)*rr,.35+.27*R(q,j),Math.cos(angle)*rr));
    const root=start.clone().lerp(end,.5).add(V(.015,.20,0));
    makeWoodlandBranch(branches,[start,root,end],[.058,.038,.011],q+j*61,6);
    for(let u=0;u<3;u++){
     const h=r*(.36+.24*R(q,j*3+u)),tip=end.clone().add(V(h*(R(q+u,j+13)-.5),.23+.31*R(q,j*7+u),h*(R(q+u,j+17)-.5)));
     plantWoodlandCrown(leaves,tip,V(h*1.06,h*(.68+.18*R(q+u,j)),h),c,q+j*67+u*13,45);leafCount+=45;
    }
   }
   if(i%3!==0)for(let u=0;u<3;u++){
    const sx=x+side*(.7+u*.37),sz=z+.80*(R(q,7+u)-.5),h=floorY(sx,sz);
    if(!Number.isFinite(h)||Math.abs(y-h)>.26)continue;
    const r0=.48+.29*R(q,33+u);
    plantWoodlandCrown(undergrowth,V(sx,h+.25,sz),V(r0,.49,r0*.82),c,q+404+u*7,39);
   }
   trees.push({x,y,z,r,belt:k});clearance=Math.min(clearance,Math.abs(x+36)-r);
   done++;
  }
  if(done<count-2)throw Error('Range avenue planting band lost too many lawful seats '+[k,done,count]);
 }
 if(native!==terrain.geometry||clearance<8||trees.length<43)throw Error('Range avenue affected the original road');
 const root=new T.Group();root.name='Watercourt to Range · four woodland groups';
 const material=new T.MeshStandardMaterial({vertexColors:true,roughness:.90,side:T.DoubleSide});
 const wood=branches.mesh(material,'Wind-leaning avenue trunks',false),crown=leaves.mesh(material,'Woodland mats with open route-facing crowns',false),low=undergrowth.mesh(material,'Rooted scrub on open shoulders',false);
 for(const o of [wood,crown,low]){o.receiveShadow=true;root.add(o);}
 // No extra shadow-map render for broad distant scenery. The baked colour
 // variation in the individual foliage triangles preserves depth.
 scene.add(root);
 return {root,toggle(on){if(terrain.geometry!==native)throw Error('Original terrain changed');root.visible=on;},
  receipt:{newTreeCount:trees.length,drawBatches:3,leafCount,groundProbes:probes,occupancyRays:rays,
   farthestZ:+Math.max(...trees.map(o=>o.z)).toFixed(2),minOriginalRoadAxisReserve:+clearance.toFixed(2),
   originalGeometryChanged:false,addedColliders:0,belts:units.length}};
}
