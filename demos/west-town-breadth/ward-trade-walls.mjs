import * as T from 'three';

const C=s=>new T.Color(s),V=([x,y])=>new T.Vector2(x,y);
const R=n=>{const v=Math.sin(n*43.919+1.057)*43738.43;return v-Math.floor(v);};
const shops={
 26:{height:2.43,seam:'#757367',stone:['#97917b','#8e8874','#a79e86'],upper:'#a69b87',bays:.29,trade:'weighing room',faces:['west','south']},
 34:{height:2.76,seam:'#686f63',stone:['#838979','#969b8a','#8b906f'],upper:'#a6a493',bays:.31,trade:'pump house',faces:['west','south']},
 33:{height:2.42,seam:'#777365',stone:['#9b9984','#8a8977','#a59e87'],upper:'#a8a68f',bays:.288,trade:'lace hall',faces:['east','south']},
 35:{height:2.55,seam:'#786b59',stone:['#a09985','#948572','#aa9e82'],upper:'#ac9e89',bays:.292,trade:'dye hall',faces:['north','east']},
};
const makeArch=(u,r,lo,spring,n=13)=>{
 const pts=[[u-r,lo],[u-r,spring]];
 for(let i=1;i<=n;i++){
  const a=Math.PI*(1-i/n);
  pts.push([u+r*Math.cos(a),spring+r*Math.sin(a)]);
 }
 pts.push([u+r,lo]);return pts;
};
const rect=(u,w,b,h)=>[[u-w/2,b],[u-w/2,h],[u+w/2,h],[u+w/2,b]];
function crop(poly,axis,value,positive){
 const clipped=[],inside=p=>(p[axis]-value)*(positive?1:-1)>=-1e-9;
 for(let i=0;i<poly.length;i++){
  const p=poly[i],q=poly[(i+1)%poly.length],a=inside(p),b=inside(q);
  if(a)clipped.push(p);
  if(a!==b){const t=(value-p[axis])/(q[axis]-p[axis]);clipped.push(p.map((v,j)=>j===axis?value:v+t*(q[j]-v)));}
 }
 return clipped;
}
function timberShutter(d,t,x,w,y0,y1,z,c,metal,k) {
 const n=Math.ceil(w/.124),cell=w/n;
 for(let j=0;j<n;j++)d.box('oak',cell-.011,y1-y0,.079,x+(j+.5-n/2)*cell,(y0+y1)/2,z,c.clone().multiplyScalar(.79+.27*R(k+j*177)),t);
 for(const f of [.26,.78])d.box('iron',w-.07,.053,.04,x,y0+f*(y1-y0),z+.05,metal,t);
}
function portal(d,t,q,trim,wood,iron,seed,prism){
 const {u,r,base,spring}=q,n=14,outer=r+.196;
 d.add('oak',prism(q.shape,-.65,-.59),wood.clone().multiplyScalar(.48),t);
 for(const s of [-1,1]){
  for(let j=0;j<Math.ceil((spring-base)/.25);j++){
   const count=Math.ceil((spring-base)/.25),dy=(spring-base)/count,lo=base+j*dy,v=u+s*(r+.099);
   d.add('limestone',prism([[v-.094,lo+.01],[v+.094,lo],[v+.098,lo+dy-.008],[v-.10,lo+dy-.018]],-.21,.081+.014*R(seed+37*j)),trim.clone().multiplyScalar(.84+.25*R(seed+77*j+s)),t);
  }
 }
 for(let i=0;i<n;i++){
  const a=Math.PI*i/n+.009,b=Math.PI*(i+1)/n-.009,o=i===6?outer+.04:outer;
  d.add('limestone',prism([[u+r*Math.cos(a),spring+r*Math.sin(a)],[u+o*Math.cos(a),spring+o*Math.sin(a)],[u+o*Math.cos(b),spring+o*Math.sin(b)],[u+r*Math.cos(b),spring+r*Math.sin(b)]],-.179,.103),trim.clone().multiplyScalar(.87+.22*R(seed+i*97)),t);
 }
 for(let j=0;j<Math.ceil(r*2/.12);j++){
  const count=Math.ceil(r*2/.12),w=r*2/count,x=(j+.5-count*.5)*w;
  const a=spring+Math.sqrt(Math.max(0,r*r-(Math.abs(x)+w/2)**2));
  d.box('oak',w*.922,a-base-.043,.083,u+x,(a+base-.043)*.5,-.388,wood.clone().multiplyScalar(.81+.28*R(seed+j*31)),t);
 }
 for(const y of q.door?[.75,1.26]:[base+.17,spring-.094])d.box('iron',r*1.74,.048,.031,u,y,-.331,iron,t);
 d.box('limestone',r*2+.29,.103,.39,u,base+.006,-.05,trim.clone().multiplyScalar(.86),t);
}
export function tradeWall(d,w,h,t,house,face,prism,upper=null){
 const cfg=shops[house.id];
 if(!cfg?.faces.includes(face))return null;
 const door=face==='north'||face==='south',back=face==='north',seed=house.id*619+(face==='west'?337:617);
 const wood=C(house.oak),trim=C(house.trim),plaster=C(cfg.upper),mortar=C(cfg.seam),iron=C('#524d41');
 const low=door?[[0,.90,.05,1.74,true],...[-1,1].map(s=>[s*w*cfg.bays,.56,.91,1.52,false])]
   :[[-w*.253,.64,.81,1.59,false],[w*.272,.64,.81,1.59,false]];
 const portals=low.map(([u,r,base,spring,isDoor])=>({u,r,base,spring,door:isDoor,shape:makeArch(u,r,base,spring)}));
 const windowPos=upper?[]:house.sets.flatMap((y,k)=>[-w*.265,w*.265].map((u,n)=>({u:u+(back?(n?.06:-.09):0),y,w:k===0?1.10:.91,h:k===0?1.26:1.13})));
 const limit=upper?3.39:h;
 const shape=new T.Shape(rect(0,w,0,limit).map(V));
 for(const hole of [...portals.map(q=>q.shape),...windowPos.map(q=>rect(q.u,q.w,q.y-q.h/2,q.y+q.h/2))])shape.holes.push(new T.Path(hole.map(V)));
 d.add('plaster',new T.ExtrudeGeometry(shape,{depth:.35,steps:1,bevelEnabled:false}).translate(0,0,-.35),plaster,t,.008);
 // The bed and cliff-cut blocks are two real meshes with open doorway cuts.
 // Cut each masonry course around the measured opening rather than masking it.
 let count=0;
 const height=cfg.height,colors=cfg.stone.map(C),rows=Math.ceil(height/.285);
 for(let j=0;j<rows;j++){
  const b=j*height/rows+.018,e=(j+1)*height/rows-.013;
  const cuts=portals.filter(q=>e>=q.base-.018&&b<q.spring+q.r+.145).map(q=>{
   const radius=q.r+.10,level=Math.max(0,b-q.spring);
   const qR=(level<radius?Math.sqrt(radius*radius-level*level):0)+.066;
   return [q.u-qR,q.u+qR];
  }).sort((a,b)=>a[0]-b[0]);
  const spans=[],margin=w/2-.024;let l=-margin;
  for(const [a,b] of cuts){if(a>l)spans.push([l,a]);l=Math.max(l,b);}
  if(l<margin)spans.push([l,margin]);
  for(const [a,b] of spans){
   d.add('limestone',prism([[a,j*height/rows],[b,j*height/rows],[b,(j+1)*height/rows],[a,(j+1)*height/rows]],-.018,.011),mortar,t,.007);
   for(let x=a+(j%2)*.037,i=0;x<b-.073;i++){
    const k=seed+j*736+i*51+Math.floor(a*89),right=Math.min(b,x+.31+.50*R(k)),q=Math.min((right-x)*.24,.04+.066*R(k+5));
    if(right-x>=.075){
     const y=j*height/rows+.023;
     let p=[[x+q,y+.010],[right-q*.58,y],[right,y+.058],[right-.010,e-.048],[right-q,e],[x+q*.63,e-.008],[x+.003,e-.053],[x,y+.072]];
     p=crop(crop(p,0,a,true),0,b,false);
     if(p.length>=3){
      const c=colors[Math.floor(R(k+887)*colors.length)].clone().multiplyScalar(.86+.25*R(k+719));
      d.add('limestone',prism(p,-.023,.040+.037*R(k+925)),c,t,.033);count++;
     }
    }
    x=right+.014;
   }
  }
 }
 for(const [i,q] of portals.entries())portal(d,t,q,trim,wood,iron,seed+101*i,prism);
 for(const [i,q] of windowPos.entries()){
  const y0=q.y-q.h/2,y1=q.y+q.h/2;
  d.box('glass',q.w+.055,q.h+.044,.043,q.u,q.y,-.315,C('#30352d'),t);
  d.box('limestone',q.w+.26,.123,.262,q.u,y0-.041,.031,trim,t);
  for(const k of [-1,1])d.box('oak',.087,q.h,.176,q.u+k*q.w*.483,q.y,-.058,wood,t);
  if(i%2===0)timberShutter(d,t,q.u,q.w*.85,y0+.06,y1-.069,-.19,wood,iron,seed+i*47);
  else for(const k of [-1,0,1])d.box('oak',.049,q.h-.09,.061,q.u+k*q.w*.237,q.y,-.206,wood,t);
 }
 // Tie the head course into the upper plaster, avoiding protrusions at the door peak.
 const beamY=Math.max(height,door?2.90:height)+.063;
 d.box('oak',w+.009,.126,.168,0,beamY,.053,wood,t);
 if(!upper){for(const u of [-w*.48,w*.48])d.box('oak',.118,h-beamY-.14,.148,u,(h+beamY-.125)*.5,.038,wood,t);
 d.box('oak',w+.012,.174,.184,0,h-.106,.046,wood,t);}
 const gallery=upper?.({d,t,w,h,face,prism,split:limit});
 return {...(gallery?{gallery}:{}),lot:house.id,face,trade:cfg.trade,lowerOpenings:portals.length,upperOpenings:windowPos.length,masonryBlocks:count,centerDoor:door,wallPlane:t.elements.slice(12,15),maximumProjection:.245};
}
