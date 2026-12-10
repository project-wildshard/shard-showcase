import * as T from 'three';
import {drafter,surf,prism} from './rebuilt-block.mjs';
const C=x=>new T.Color(x);
const R=k=>{const h=Math.sin(k*61.4+.43)*41673.35;return h-Math.floor(h);};
const shade=(c,k)=>c.clone().multiplyScalar(.83+.30*R(k));
const plans=[
 {name:'Pump House rolled copper hood',lot:34,wall:20.4,center:-49,side:-1,width:3.86,depth:1.62,minY:2.76,style:'copper'},
 {name:'Cloth Yard suspended loading sail',lot:27,wall:31.6,center:-115.6376,side:1,width:4.20,depth:1.64,minY:2.74,style:'cloth'},
];
function shelter(d,p,lots,floorY){
 const l=lots[p.lot-1],wall=p.side===1?l.z1-.4:l.z0+.4;
 if(Math.abs(wall-p.wall)>.001||p.center-p.width/2<l.x0+.65||p.center+p.width/2>l.x1-.65)throw Error('Loading shelter bound changed '+p.name);
 const t=new T.Matrix4().makeRotationY(p.side>0?0:Math.PI).setPosition(p.center,0,p.wall),half=p.width/2;
 const V=(x,y,z)=>new T.Vector3(x,y,z).applyMatrix4(t),support=[];
 const supports=(x,z)=>{
  const pt=V(x,0,z),y=floorY(pt.x,pt.z);
  if(y===null||y<-.087||y>.221)throw Error('Original court surface gone '+p.name);
  support.push([pt.x,y,pt.z]);return y;
 };
 for(const x of [-half,-half*.5,0,half*.5,half])
  for(const z of [.35,.83,p.depth,p.depth+.365])supports(x,z);
 const box=(m,x,y,z,w,h,k,c)=>d.box(m,w,h,k,x,y,z,c,t);
 const bar=(m,a,b,w,k,c)=>d.bar(m,a,b,w,k,c,t);
 const face=(m,a,b,c,e,h,c2=h)=>{
  // Independent back-facing vertices preserve the two normals.
  d.add(m,surf([...a,...b,...c,...e],[0,2,1,0,3,2]),h,t,.012);
  d.add(m,surf([...a,...b,...c,...e],[0,1,2,0,2,3]),c2,t,.012);
 };
 let lowest=Infinity,maxProjection=0,panels=0;
 const reach=(x,y,z)=>{lowest=Math.min(lowest,y);maxProjection=Math.max(maxProjection,z);return [x,y,z];};
 const oak=C('#4f4434'),iron=C('#454946'),edge=C('#726b53');
 if(p.style==='copper'){
  const metal=C('#60716a'),patina=C('#718279'),under=C('#474941');
  // A rolled laminar sheet has shallow ribs across the fall, then empties
  // into a short drip at the bent lip. Stone corbels transfer the load.
  const point=(x,v,b=0)=>{
   const z=.025+p.depth*v;
   const y=3.88-.65*Math.pow(v,.74)-.14*v*v+.11*(1-(x/half)**2)*(1-.40*v)+b;
   return reach(x,y,z);
  };
  const N=13,M=12;
  for(let i=0;i<N;i++)for(let j=0;j<M;j++){
   const x=-half+p.width*i/N,y=-half+p.width*(i+1)/N,v=j/M,w=(j+1)/M;
   face('iron',point(x,v),point(y,v),point(y,w),point(x,w),
      shade(metal.clone().lerp(patina,.21+.53*R(i*17+j)),i*87+j*13),under);
   panels++;
  }
  for(let i=0;i<=N;i++){
   const x=-half+i*p.width/N;
   for(let j=0;j<M;j++)bar('iron',point(x,j/M,.021),point(x,(j+1)/M,.021),.019,.021,shade(edge,i*31+j));
   if(i<N)bar('iron',point(x,1,-.020),point(x+p.width/N,1,-.020),.043,.036,edge);
  }
  for(const x of [-1.46,1.46]){
   box('limestone',x,3.005,.089,.31,.44,.238,C('#95846d'));
   const span=[[x-.21,p.minY],[x+.20,p.minY],[x+.16,3.288],[x-.18,3.288]];
   d.add('limestone',prism(span,-.035,.270),C('#a19178'),t,.022);
   bar('oak',[x,2.94,.195],[x,3.23,1.41],.138,.156,oak);
  }
  box('oak',0,3.20,1.25,p.width-.18,.090,.12,oak);
 }else{
  // Load comes from the rear ledger and three iron ties above the opening.
  // The outer corners are held higher; gravity pulls the cloth between them.
  const flax=C('#9c926a'),crease=C('#6c674e'),back=C('#736b53'),seam=C('#b7a777');
  const point=(u,v,add=0)=>{
   const edgePull=Math.pow(Math.abs(u),2);
   const x=half*u*(.98-.11*v),z=.024+p.depth*v*(1-.085*Math.abs(u));
   const sag=.17*Math.sin(Math.PI*v)*(.69+.31*(1-u*u));
   const y=3.52-.33*v-sag+.142*v*edgePull+.017*Math.sin(u*19.4+v*9.1)*Math.sin(v*Math.PI)+add;
   return reach(x,y,z);
  };
  const N=24,M=10;
  for(let i=0;i<N;i++)for(let j=0;j<M;j++){
   const u=-1+2*i/N,k=u+2/N,v=j/M,w=(j+1)/M;
   const fade=flax.clone().lerp(crease,.14+.29*R(i*99)+.18*v).multiplyScalar(.96+.06*R(i*19+j*72));
   face('linen',point(u,v),point(k,v),point(k,w),point(u,w),fade,back);
   panels++;
  }
  for(let i=0;i<=N;i++){
   const u=-1+2*i/N;
   if(i%4===0)for(let j=0;j<M;j++)bar('linen',point(u,j/M,.006),point(u,(j+1)/M,.006),.011,.014,seam);
   if(i<N)bar('linen',point(u,1,-.012),point(u+2/N,1,-.012),.032,.022,seam);
  }
  for(const u of [-.88,0,.88]){
   const end=point(u,1,-.045),anchor=[half*u*.97,4.16,.057];
   box('iron',anchor[0],anchor[1],.046,.092,.153,.107,iron);
   bar('iron',anchor,end,.026,.027,iron);
  }
  box('oak',0,3.515,.047,p.width,.126,.171,oak);
 }
 return {name:p.name,lot:p.lot,style:p.style,span:p.width,projectedDepth:maxProjection,minimumCover:Math.min(p.minY,lowest)-Math.max(...support.map(v=>v[1])),panels,support,groundPosts:0};
}

export function fitTradeWeatherShelters({scene,lots,floorY}){
 const root=new T.Group(),d=drafter();root.name='Pump House hood and Cloth Yard loading sail';
 const sections=plans.map(p=>shelter(d,p,lots,floorY));
 if(sections.some(p=>p.minimumCover<2.50||p.projectedDepth>1.68))throw Error('Covered passage clearance changed');
 const batches=d.attach(root);scene.add(root);
 return {sections,batches,originalDoorsUnchanged:true,originalTerrainUnchanged:true,nativeCollisionUnchanged:true};
}
