import * as T from 'three';

const V=(x,y,z)=>new T.Vector3(x,y,z);
const rnd=k=>{const a=Math.sin(k*49.178+14.41)*48751.189;return a-Math.floor(a);};
const TAU=Math.PI*2;
const zones=[
 {id:'west road to scramble yard',from:[-151.6,5.9],to:[-183.4,10.9],half:2.12,n:366,seed:39},
 {id:'north counterbank to grapple line',from:[-155.2,-8.44],to:[-200.3,-24.6],half:5.80,n:615,seed:67},
 {id:'second band along the quarry toe',from:[-176,12.46],to:[-207.4,12.28],half:1.59,n:265,seed:212},
];
function fieldScatter({scene,base,floorY}){
 const donorBounds=[],trackNames=[];
 base.traverse(o=>{
  if(!o.isMesh||!/^ZIP_.*West_Gate_exterior_approach|^source_yard_footprint_plus_two_West_Gate_branches/.test(o.name))return;
  o.geometry.computeBoundingBox();
  donorBounds.push([o,o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld)]);
  trackNames.push(o.name);
 });
 if(donorBounds.length!==3)throw Error('Original West asphalt and yard paths missing');
 const ray=new T.Raycaster(V(0,.6,0),V(0,-1,0),0,1.0);
 const rayOrigin=V(0,.6,0);
 function onTrack(x,z,padding=.36){
  for(const [dx,dz] of [[0,0],[-padding,0],[padding,0],[0,-padding],[0,padding]]){
   const X=x+dx,Z=z+dz, q=donorBounds.filter(([,b])=>X>=b.min.x&&X<=b.max.x&&Z>=b.min.z&&Z<=b.max.z).map(([m])=>m);
   if(!q.length)continue;
   ray.set(rayOrigin.set(X,.6,Z),V(0,-1,0));
   if(ray.intersectObjects(q,false).length)return true;
  }
  return false;
 }
 let leaves=0;
 const ps=[],cs=[],is=[],uv=[];
 const moss=new T.Color('#777e4e'),gold=new T.Color('#9d9259'),olive=new T.Color('#53614b'),dry=new T.Color('#8d7652');
 function frond(x,y,z,a,L,w,lean,root,tip){
  const ux=Math.cos(a),uz=Math.sin(a),sx=-uz,sz=ux,i=ps.length/3;
  const sections=[[0,.33,0],[.29,1,.14],[.63,.69,.52],[.86,.33,.84],[1,0,1]];
  for(const [h,k,b] of sections){
   const centerX=x+ux*b*lean,centerZ=z+uz*b*lean,Y=y+L*(h-.29*b*b);
   const c=root.clone().lerp(tip,h);
   ps.push(centerX+sx*k*w,Y,centerZ+sz*k*w, centerX-sx*k*w,Y+(h===0?.006:0),centerZ-sz*k*w);
   cs.push(c.r,c.g,c.b,c.r*.79,c.g*.81,c.b*.77);uv.push(0,h,1,h);
  }
  for(let h=0;h<4;h++){
   const a=i+h*2,b=a+1,c=a+2,d=a+3;
   is.push(a,b,c,b,d,c);
  }
  leaves++;
 }
 const reports=[];
 for(const zone of zones){
  let groundReject=0,trackReject=0,scattered=0,herbs=0;
  const [a,b]=zone.from,[x,z]=zone.to,len=Math.hypot(x-a,z-b),nx=-(z-b)/len,nz=(x-a)/len,grids=new Set();
  for(let i=0;i<zone.n;i++){
   const k=i*73+zone.seed*237,u=(i+rnd(k+5))*1.0/zone.n;
   const s=(rnd(k+8)-.5)*2*zone.half;
   const freq=.49+.46*Math.cos(u*43+zone.seed)+.07*Math.sin(u*17);
   if(rnd(k+64)>freq+.30)continue;
   const X=a+(x-a)*u+nx*s,Z=b+(z-b)*u+nz*s,bin=[Math.floor(X*4.9),Math.floor(Z*4.9)].join('_');
   if(grids.has(bin))continue;
   const tall=rnd(k+91)>.93&&u>.07&&u<.95,pad=tall?.76:.40;
   if((X>-152&&Math.abs(Z)<6.40)||onTrack(X,Z,pad)){trackReject++;continue;}
   const y=floorY(X,Z);
   if(y===null||y<-.095||y>.102){groundReject++;continue;}
   const H=tall?.30+.143*rnd(k+19):.088+.15*rnd(k+19),N=tall?14:4+Math.floor(5*rnd(k+77));
   for(let j=0;j<N;j++){
    const w=k+j*401,offset=Math.sqrt(rnd(w+28))*H*.53,a=rnd(w+43)*TAU,
      L=H*(.61+.47*rnd(w)),shade=olive.clone().lerp(moss,.31+.45*rnd(w+17)),
      color=(tall?shade.clone().lerp(dry,.43):shade.clone().lerp(gold,.25+.37*rnd(w+36))).multiplyScalar(.85+.23*rnd(w+34));
    frond(X+offset*Math.cos(a),y-.009,Z+offset*Math.sin(a),a,L,L*(tall?.061:.048)*(1+.51*rnd(w+9)),L*(.22+.47*rnd(w+81)),shade,color);
   }
   if(tall){
    herbs++;
    for(let n=0;n<4;n++){
     const a=rnd(k+n*57)*TAU,t=H*(.49+.31*rnd(k+n*284)),u=.058+.043*rnd(k+n*11),col=moss.clone().lerp(dry,.18+.48*rnd(k+n*32));
     frond(X+Math.cos(a)*u,y-.009,Z+Math.sin(a)*u,a,t,.032,t*.68,moss,col);
    }
   }
   grids.add(bin);scattered++;
  }
  reports.push({id:zone.id,scattered,herbs,groundReject,trackReject,checkedOriginalTrackMeshes:trackNames.length,maxVisualHeight:.49});
 }
 const geo=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(ps,3))
   .setAttribute('color',new T.Float32BufferAttribute(cs,3)).setAttribute('uv',new T.Float32BufferAttribute(uv,2)).setIndex(is);
 geo.computeVertexNormals();
 const m=new T.Mesh(geo,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.96,metalness:0}));
 m.name='Three short native meadow margins';m.receiveShadow=true;
 scene.add(m);
 if(reports.some(x=>x.scattered<78)||leaves<4400)throw Error('Sparse quarry margins '+JSON.stringify(reports));
 return {reports,leaves,triangles:is.length/3,nonBlockingArt:true,sourceGradeKept:true,tracksRetained:trackNames};
}
function softenCragNormals(base){
 const crag=[];
 base.traverse(o=>{if(o.isMesh&&/^crag_mesh_44m_zone__crown_16m(?:_\d+)?$/.test(o.name))crag.push(o);});
 if(crag.length!==5)throw Error('Five exact original crag primitives required');
 const normals=new Map(),rows=[],p=V(0,0,0),raw=V(0,0,0),world=V(0,0,0);
 let reweighted=0;
 for(const o of crag){
  const pos=o.geometry.getAttribute('position'),n=o.geometry.getAttribute('normal'),nm=new T.Matrix3().getNormalMatrix(o.matrixWorld),inv=nm.clone().invert();
  const rs=[];
  for(let i=0;i<pos.count;i++){
   const k=p.fromBufferAttribute(pos,i).applyMatrix4(o.matrixWorld).toArray().map(v=>Math.round(v*6500)).join('/');
   raw.fromBufferAttribute(n,i);
   const v=world.copy(raw).applyMatrix3(nm).normalize().clone();
   if(!normals.has(k))normals.set(k,[]);
   const group=normals.get(k);
   if(!group.some(n=>n.dot(v)>.99994))group.push(v);
   rs.push([k,v]);
  }
  rows.push([o,inv,rs]);
 }
 for(const [o,inv,rs] of rows){
  const n=new Float32Array(rs.length*3);
  for(const [i,[k,v]] of rs.entries()){
   const sum=v.clone();
   // Keep actual hard angles at climb lips; blend only adjacent gentle
   // slopes. Original position, triangle index and transform are reused.
   const nearby=normals.get(k).filter(q=>q!==v&&q.dot(v)>.74&&q.dot(v)<.99997);
   for(const a of nearby)sum.addScaledVector(a,.82*(a.dot(v)-.74)/.26);
   if(nearby.length)reweighted++;
   sum.normalize().applyMatrix3(inv).normalize().toArray(n,i*3);
  }
  const g=o.geometry.clone();
  g.setAttribute('normal',new T.Float32BufferAttribute(n,3));
  o.geometry=g;
 }
 return {primitives:crag.length,positions:normals.size,reweighted,indicesUnchanged:true,positionsUnchanged:true,retainedHardClimbCorners:true};
}
export function growWestQuarryMargins({scene,base,floorY}){
 return {crag:softenCragNormals(base),margin:fieldScatter({scene,base,floorY})};
}
