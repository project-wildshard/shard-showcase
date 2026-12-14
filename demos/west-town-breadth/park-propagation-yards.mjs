import * as T from 'three';
import {drafter} from './rebuilt-block.mjs';
const V=(x,y,z)=>new T.Vector3(x,y,z),C=x=>new T.Color(x);
const {lerp:L,smoothstep:S}=T.MathUtils;
const J=(a,b)=>{const x=Math.sin(a*102.15+b*96.71+6.51)*47919.127;return x-Math.floor(x);};
const short=x=>+x.toFixed(3);
const terra=['#93765f','#a3856b','#997d66','#a88a70','#947860'].map(C);
const chalk=['#a39b86','#aaa188','#aca28a','#a9a085'].map(C);
const shrubs=['#667954','#718561','#8a976c','#7d8857','#9ea071'].map(C);
const oak=C('#604b39'),sills=C('#847d6d'),copper=C('#527971'),water=C('#627e74');
function surface(p,indices){
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)).setIndex(indices);g.computeVertexNormals();return g;
}
function ringWood(g,spread,index){
 g.rotateY(.31*index).scale(1.+spread,.76+J(index,28)*.28,1.-spread*.5);return g;
}
export function buildParkPropagationYards(scene,base,floorY){
 const house=scene.getObjectByName('Park orchard · vaulted propagation house'),ground=base.getObjectByName('WIP_precinct_ground');
 if(!house?.isGroup||!ground?.isMesh)throw Error('Original Park glasshouse and native meadow required');
 const native=ground.geometry,root=new T.Group(),box=new T.Box3();
 root.name='Park glasshouse · outdoor propagation and irrigation courts';
 scene.updateMatrixWorld(true);
 for(const pane of house.children)if(pane.isMesh&&pane.material?.isMeshPhysicalMaterial)box.union(new T.Box3().setFromObject(pane,true));
 const cx=(box.min.x+box.max.x)/2,z0=box.min.z,z1=box.max.z;
 if(!Number.isFinite(cx)||Math.abs(z1-z0-13.82)>.055||Math.abs(box.max.x-cx-4.76)>.035)throw Error('Unrecognized Park glasshouse footprint');
 const candidates=[],d=drafter();
 scene.traverseVisible(o=>{
  if(!o.isMesh||o.isInstancedMesh||!o.geometry||o===ground)return;
  for(let p=o;p;p=p.parent)if(p===house)return;
  const b=new T.Box3().setFromObject(o,true),s=b.getSize(V(0,0,0));
  if(b.min.x<cx+10&&b.max.x>cx-10&&b.min.z<z1+11&&b.max.z>z0-11&&b.min.y<6.2&&s.x<28&&s.z<38&&s.y>.022)
   candidates.push({o,b,route:/path|route|road|ways|footway|tread/i.test(o.name)});
 });
 const ray=new T.Raycaster(),down=V(0,-1,0);
 function contact(x,z,d=0){
  const y=floorY(x,z);
  if(!Number.isFinite(y)||y<-.18||y>.29)return null;
  const targets=candidates.filter(({b})=>x>=b.min.x-.02&&x<=b.max.x+.02&&z>=b.min.z-.02&&z<=b.max.z+.02);
  if(!targets.length)return y;
  ray.set(V(x,6.4,z),down);ray.far=6.61;
  const hits=ray.intersectObjects(targets.map(t=>t.o),false);
  if(hits.some(hit=>hit.point.y>y+.10||d&&targets.find(o=>o.o===hit.object)?.route))return null;
  return y;
 }
 const reports=[];
 let tileCount=0,total=0,benches=0,beds=0,leaves=0,totalArea=0;
 const v=(x,z,h,ys)=>[x,ys+h,z];
 function foliage(x,y,z,k){
  const a=[],b=[],height=.18+.39*J(k,19),span=.19+.19*J(k,17);
  for(let i=0;i<16;i++){
   const p=a.length/3,phi=i*2.3999632+J(k,i)*.34,h=height*(.42+.55*J(k,i+11));
   const dx=Math.cos(phi),dz=Math.sin(phi),sx=Math.sin(phi)*.029,sz=-Math.cos(phi)*.029,hh=.15+.36*J(k,i+20);
   a.push(x,y,z,x+dx*span*.39+sx,y+h*.62,z+dz*span*.64+sz,x+dx*span*.44-sx,y+h*.67,z+dz*span*.50-sz,x+dx*span*hh,y+h,z+dz*span*hh);
   b.push(p,p+1,p+2,p+1,p+3,p+2);leaves++;
  }
  d.add('bed',surface(a,b),shrubs[k%shrubs.length].clone().multiplyScalar(.91+.18*J(k,8)),null,.062);
 }
 for(const side of [-1,1]){
  const origin=side<0?z0:z1,span=side<0?7.6:6.9,bays=[];
  let used=0,opts=0;
  for(let row=0;row<13;row++){
   const dz=(row+.5)*span/13,width=1.29+4.98*Math.pow(Math.sin(Math.PI*(dz/span)*.80),.8)*(1.-.45*S(dz,span*.83,span));
   const rr=side*(dz+.15),z=origin+rr;
   for(let i=-12;i<=12;i++){
    const u=.48*(i+(row%2)*.50);
    if(Math.abs(u)>width)continue;
    const valid=[],cx2=cx+u+.036*Math.sin(row*.75+i*.37);
    const w=.44+.023*J(row,i),dep=span/13-.027,e=.031+.028*J(i,row);
    const outline=[[-w/2+e,-dep/2],[w/2-e,-dep/2],[w/2,-dep/2+e],[w/2,dep/2-e],[w/2-e,dep/2],[-w/2+e,dep/2],[-w/2,dep/2-e],[-w/2,-dep/2+e]];
    for(const [x,z2] of outline){
     const y=contact(cx2+x,z+z2,1);if(y===null)continue;
     valid.push([cx2+x,z+z2,y]);
    }
    opts++;
    if(valid.length!==8)continue;
    const y=contact(cx2,z,1);if(y===null||Math.max(...valid.map(n=>Math.abs(n[2]-y)))>.07)continue;
    const h=.026+.017*Math.sin(Math.PI*dz/span);
    const p=[],ix=[];
    for(const [x,z2,y] of valid)p.push(...v(x,z2,h,y));
    p.push(cx2,y+h+.001,z);
    for(let k=0;k<8;k++)ix.push((k+1)%8,k,8);
    const colors=Math.abs(u)<1.32?chalk:terra;
    const seed=side+253*row+i*7;
    d.add('limestone',surface(p,ix),colors[(row+Math.floor((i+24)/3))%colors.length].clone()
      .lerp(C('#8a826b'),.14+.18*S(Math.abs(u),3.41,6.65)).multiplyScalar(.88+.15*J(seed,45)),null,.019);
    used++;tileCount++;totalArea+=w*dep;
   }
  }
  const tables=side<0?[[-4.98,4.8],[4.92,3.4],[5.07,5.5]]:[[-4.55,3.7],[-5.08,5.6],[3.75,4.6],[5.24,3.44]];
  for(const [j,[off,reach]] of tables.entries()){
   const x=cx+off,z=origin+side*reach,k=(side+1)*173+j*59;
   const support=[];
   for(const u of [-.79,0,.79])for(const v of [-.54,0,.54]){
    const y=contact(x+u,z+v,1);if(y!==null)support.push(y);
   }
   if(support.length!==9||Math.max(...support)-Math.min(...support)>.10||Math.abs(off)<3.20)continue;
   const y=support.reduce((a,b)=>a+b,0)/9;
   if((j+side)%2===0){
    const outline=(u,v,h)=>[x+Math.cos(u)*v,y+h,z+Math.sin(u)*v*.68],points=[],ix=[];
    const rings=[[.73,.06],[.79,.20],[.81,.48],[.75,.66],[.60,.66],[.56,.47]];
    const seg=32;
    for(const [n,[radius,high]] of rings.entries())for(let i=0;i<seg;i++){
     const u=i/seg*2*Math.PI,r=radius*(.976+.023*Math.cos(u*5)+.020*Math.sin(u*8+j));
     points.push(...outline(u,r,high));
     if(n){const a=(n-1)*seg+i,b=(n-1)*seg+(i+1)%seg;ix.push(a,a+seg,b,b,a+seg,b+seg);}
    }
    d.add('limestone',surface(points,ix),chalk[j%4].clone().lerp(sills,.43),null,.039);
    const pool=[x,y+.526,z],h=[];
    for(let k=0;k<seg;k++){
     pool.push(...outline(k/seg*2*Math.PI,.588,.526));h.push(0,(k+1)%seg+1,k+1);
    }
    d.add('glass',surface(pool,h),water.clone().multiplyScalar(.69+.32*J(k,32)),null,.014);
    for(const s of [-1,1]){
     d.bar('iron',[x+.29*s,y+.57,z+.36],[x+.29*s,y+.88,z+.36],.074,.072,copper);
     d.bar('iron',[x+.29*s,y+.88,z+.36],[x+.29*s,y+.88,z+.18],.067,.068,copper);
    }
    beds++;bays.push(['irrigation basin',short(x),short(z)]);
   }else{
    for(const a of [-1,1])for(const b of [-1,1]){
     const x2=x+a*.64,z2=z+b*.43,c=contact(x2,z2,1);
     if(c===null)throw Error('Originally verified nursery table footing changed');
     d.bar('oak',[x2,c+.01,z2],[x2,y+.74,z2],.122,.139,oak);
    }
    for(let u=0;u<6;u++)d.box('oak',1.53,.087,.157,x,y+.748,z+(u-2.5)*.174,oak.clone().lerp(terra[u%terra.length],.17+.30*J(u,k)));
    d.bar('oak',[x-.61,y+.26,z+.37],[x+.60,y+.26,z+.37],.075,.117,oak);
    for(let u=0;u<5;u++){
     const px=x+(u%3-1)*.43,pz=z+(Math.floor(u/3)-.54)*.405;
     const pot=ringWood(new T.CylinderGeometry(.154,.105,.278,10),.15*J(k,u),u);pot.translate(px,y+.927,pz);
     d.add('limestone',pot,terra[(u+j)%terra.length].clone().multiplyScalar(.86+.24*J(k,u)),null,.06);
     foliage(px,y+1.06,pz,k+3*u);
    }
    benches++;bays.push(['potting table',short(x),short(z)]);
   }
   total+=support.length;
  }
  if(used<125||bays.length<1)throw Error('Not enough valid Park court and nursery supports '+[side,used,bays.length]);
  reports.push({door:side<0?'north':'south',pavers:used,candidatePavers:opts,workingBays:bays,minimumClearEntranceMeters:2.6});
 }
 if(ground.geometry!==native||tileCount<265||benches<2||beds<1)throw Error('The complete Park entry courts could not be seated');
 const batches=d.attach(root);
 for(const m of root.children)if(m.name==='Rebuilt block bed')m.material.side=T.DoubleSide;
 scene.add(root);
 const toggle=on=>{root.visible=!!on;};toggle(true);
 return {toggle,receipt:{sceneryOnly:true,originalTerrainUnchanged:true,originalGlasshouseUnchanged:true,courts:reports,
  pavers:tileCount,pavedApproxSquareMeters:short(totalArea),seedlingLeaves:leaves,originalServiceSeats:total,
  propagatedTables:benches,waterBasins:beds,drawBatches:Object.keys(batches).length,paverAndNurseryTriangles:Object.values(batches).reduce((a,b)=>a+b,0),addedColliders:0}};
}
