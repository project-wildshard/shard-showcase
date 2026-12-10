import * as T from 'three';
import {drafter,prism,surf} from './rebuilt-block.mjs';
const M=new T.Matrix4().makeRotationY(Math.PI/2).setPosition(-128,0,0);
const V=(x,y,z)=>new T.Vector3(x,y,z),world=(u,y,v)=>V(u,y,v).applyMatrix4(M);
const C=x=>new T.Color(x),R=k=>{const a=Math.sin(k*71.443+.621)*39373.719;return a-Math.floor(a);};
const low=5.505;
export function rebuildWestGateGallery({scene,base}){
 let old=null;
 base.traverse(o=>{if(o.isMesh&&o.name.toLowerCase().replace(/[^a-z0-9]/g,'')==='zipwestgatebeam')old=o;});
 if(!old?.isMesh||!/west.?gate.?beam/i.test(old.name))throw Error('Exact West source crossing was not found');
 const ray=new T.Raycaster(),measurements=[];
 for(const u of [-5.98,-3.7,0,3.7,5.98])for(const v of [-.55,0,.55]){
  ray.set(world(u,4.8,v),V(0,1,0));ray.far=1.83;
  const bottom=ray.intersectObject(old,false)[0];
  ray.set(world(u,7.09,v),V(0,-1,0));ray.far=1.18;
  const top=ray.intersectObject(old,false)[0];
  if(!bottom||!top||Math.abs(bottom.point.y-low)>.007||Math.abs(top.point.y-6.155)>.007)throw Error('West original beam envelope moved');
  measurements.push([u,v,bottom.point.y,top.point.y]);
 }
 const d=drafter(),root=new T.Group();
 root.name='West Gate pegged oak box truss and slate weather roof';
 const oak=C('#594635'),newOak=C('#886f4d'),dark=C('#3f382e'),stone=C('#91856e'),slate=C('#545e5a'),iron=C('#53554e');
 let min=Infinity,max=-Infinity,boards=0,braces=0,slates=0,pegs=0;
 const add=(mode,g,c)=>{
  g.computeBoundingBox();
  min=Math.min(min,g.boundingBox.min.y);max=Math.max(max,g.boundingBox.max.y);
  if(g.boundingBox.min.y<low-1e-4)throw Error('West gallery would lower clear headroom');
  d.add(mode,g,c,M,.022);
 };
 const box=(mode,w,h,k,u,y,v,c)=>add(mode,new T.BoxGeometry(w,h,k).translate(u,y,v),c);
 const bar=(p,q,w,h,c)=>{
  const a=V(...p),b=V(...q),v=b.clone().sub(a),m=a.clone().lerp(b,.5);
  const t=new T.Quaternion().setFromUnitVectors(V(0,1,0),v.clone().normalize());
  add('oak',new T.BoxGeometry(w,v.length(),h).applyQuaternion(t).translate(...m),c);braces++;
 };
 // Lower sill supports the visible box truss. The underside remains
 // slightly above the measured source, while the walking space is untouched.
 box('oak',12.084,.251,1.76,0,5.677,0,oak);
 for(const side of [-1,1]){
  const v=side*.806;
  box('oak',12.116,.196,.174,0,5.837,v,oak.clone().lerp(newOak,.27));
  box('oak',12.18,.217,.231,0,7.396,v,oak.clone().lerp(newOak,.45));
  for(const [i,u] of [-5.94,-4.02,-2.02,0,2.02,4.02,5.94].entries()){
   const bearing=i===0||i===6;
   box('oak',bearing?.232:.183,1.48,.265,u,6.592,v,oak.clone().lerp(newOak,(i%4)*.073));
   if(bearing){
    box('limestone',.378,.196,.36,u,5.869,v,stone);
    box('limestone',.401,.136,.344,u,7.327,v,stone.clone().multiplyScalar(.94));
   }
   for(const cy of [5.916,6.073,7.166,7.325]){
    const g=new T.CylinderGeometry(.027,.034,.067,8).rotateX(Math.PI/2).translate(u,cy,v+side*.154);
    add('oak',g,newOak.clone().multiplyScalar(.73+.33*R(i+cy*17)));pegs++;
   }
  }
  for(const [i,a,b] of [[0,-5.85,-4.09],[1,-3.96,-2.10],[2,-1.96,-.06],[3,.05,1.95],[4,2.11,3.93],[5,4.09,5.85]]){
   const sign=i<3?-1:1, l=sign<0?a:b,r=sign<0?b:a;
   const x0=l+sign*-.05,x1=r+sign*.036;
   bar([x0,5.965,v],[x1,7.275,v],.139,.139,oak.clone().lerp(newOak,.31+.21*R(i*733+side)));
   if(i===0||i===5)bar([l,7.131,v-side*.015],[r,5.959,v-side*.015],.104,.105,oak.clone().multiplyScalar(.88));
  }
  for(const z of [-5.99,5.99]){
   box('iron',.119,.305,.056,z,5.793,v+side*.136,iron);
   box('iron',.132,.141,.068,z,7.39,v+side*.164,iron);
  }
 }
 // Through-depth tie rods and rafters read as load-bearing timber, not
 // a plain block. Leave the spaces between the braces genuinely open.
 for(const u of [-5.97,-3.99,-1.99,0,1.99,3.99,5.97]){
  box('oak',.166,.172,1.885,u,7.415,0,oak);
  for(const sign of [-1,1])bar([u,7.479,sign*.957],[u,8.246,0],.112,.132,dark);
 }
 for(let i=0;i<37;i++){
  const step=12.9/37,a=-6.45+i*step,b=a+step-.009,k=i*173;
  for(const side of [-1,1])for(let j=0;j<5;j++){
   const za=j*.218,zb=(j+1)*.218;
   // Small coursing shifts ease the ridge without squaring off the
   // eaves. Geometry is shared in a single material batch.
   const y=v=>8.388-.77*(v/1.09)**.92;
   const p=[a,y(za)+.014,side*za,b,y(za)+.015,side*za,a,y(zb)+.023,side*zb,b,y(zb)+.019,side*zb];
   add('tile',surf(p,side>0?[0,2,1,1,2,3]:[0,1,2,1,3,2]),slate.clone().multiplyScalar(.79+.28*R(k+j*73+side)));slates++;
  }
  box('tile',step-.009,.112,.205,(a+b)/2,8.411,0,slate.clone().multiplyScalar(.81+.28*R(k+7)));
  for(const side of [-1,1]){
   box('oak',step-.008,.142,.182,(a+b)/2,7.594,side*1.079,oak.clone().lerp(newOak,.17+.23*R(k+side)));boards++;
  }
 }
 for(const u of [-6.425,6.425]){
  for(const s of [-1,1])bar([u,7.588,s*1.115],[u,8.415,0],.112,.138,oak.clone().lerp(newOak,.21));
  // Transparent truss ends: just a formed roof closure above the clearance.
  add('oak',prism([[-.65,7.512],[.65,7.512],[0,7.918]],-.035,.036).rotateY(Math.PI/2).translate(u,0,0),dark);
 }
 const batches=d.attach(root);scene.add(root);old.visible=false;
 return {sourceMesh:old.name,measurements,sourceUnder:low,minimumSpanY:min,topY:max,coveredAisleWidth:12,boards,braces,slates,pegs,batches,visualOnly:true,nativeCollisionChanged:false};
}
