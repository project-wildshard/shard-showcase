import * as T from 'three';
import {junctionPosition} from './west-junction-approach-walk.mjs';
const P=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),C=x=>new T.Color(x),L=T.MathUtils.lerp,TAU=2*Math.PI;
const q=(i,j)=>{const h=Math.sin(i*123.91547+j*73.17136+57.31)*43872.437;return h-Math.floor(h);};
const stands=[
 {a:[-143.7,-72.1],b:[-169.2,-64.4],focus:11,kind:0},
 {a:[-175.3,-65.9],b:[-202.8,-64.3],focus:12,kind:1},
 {a:[-222.5,-78.8],b:[-240.1,-96.7],focus:13,kind:2},
 {a:[-239.2,-117.7],b:[-224.7,-136.8],focus:13,kind:0},
 {a:[-169.7,-139.2],b:[-147.8,-119.2],focus:12,kind:1},
];
const hue=[
 ['#283f2b','#3d5938','#466743','#5e7541','#7a854d'],
 ['#3c402a','#515936','#657548','#847948','#9b9356'],
 ['#36483e','#496456','#658679','#76937c','#91a78c'],
].map(x=>x.map(C));
function crown(seed,palette,species){
 const xyz=[],rgb=[],ix=[];
 const petal=[[-1,0],[-.26,-.73],[.54,-.51],[1,0],[.37,.61],[-.47,.63]];
 function p(o,c){const n=xyz.length/3;xyz.push(...o.toArray());rgb.push(...c.toArray());return n;}
 for(let i=0;i<133;i++){
  const j=i+seed*223,y=1-2*(i+.42)/133,phi=2.399963*i+.36*q(j,13),
    r=Math.sqrt(1-y*y)*(.51+.49*q(j,13)**.41)*(.81+.14*Math.sin(7.51*phi+3.97*y)),center=P(r*Math.cos(phi),y*.77,r*Math.sin(phi));
  const angle=TAU*q(j,99),f=P(Math.sin(angle),.24+.46*(q(j,3)-.5),Math.cos(angle)).normalize();
  const g=P(-f.z,.38,f.x).normalize(),size=.17+.20*q(j,21);
  const width=size*(species===2?.38:.59),color=palette[(i+seed)%5].clone().multiplyScalar(.82+.25*q(j,29)+.12*y);
  const ids=petal.map(([u,v])=>p(center.clone().addScaledVector(f,size*u).addScaledVector(g,width*v),color));
  const k=p(center.clone().add(P(0,size*.16,0)),color.clone().multiplyScalar(1.12));
  for(let n=0;n<6;n++)ix.push(ids[n],ids[(n+1)%6],k);
 }
 const m=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(xyz,3)).setAttribute('color',new T.Float32BufferAttribute(rgb,3)).setIndex(ix);
 m.computeVertexNormals();m.computeBoundingSphere();return m;
}
export function buildWestReservoirBoundaryWoods(scene,base,floorY){
 const ground=base.getObjectByName('WIP_precinct_ground'),belt=scene.getObjectByName('West Junction · coppice and rolled meadows');
 if(!ground?.isMesh||!belt?.isGroup)throw Error('Original West ground and the rooted shelterbelt are required');
 const source=ground.geometry,down=P(0,-1,0),ray=new T.Raycaster(P(0,9,0),down,0,9.3),occupied=[];
 scene.updateMatrixWorld(true);
 scene.traverseVisible(o=>{
  if(!o.isMesh||o===ground||!/(shed|yard|tank|reservoir|tower|lift|railing|footing|wall|bench|branch|wood|ground mat)/i.test(o.name+' '+o.parent?.name))return;
  const b=new T.Box3().setFromObject(o,true),s=b.getSize(P());
  if(s.x>135||s.z>120||b.min.x> -140||b.max.x< -249||b.min.z> -55||b.max.z< -147||b.max.y<.29)return;
  occupied.push([o,b]);
 });
 const trail=Array.from({length:111},(_,i)=>junctionPosition(i/110));
 const group=new T.Group();group.name='West Reservoir · deep woodland edge in five planted groves';
 const socket=[],boughs=[],crowns=[[],[],[]],sites=[];
 let checked=0,rejected=0,spacing=Infinity;
 for(const [j,{a,b,focus,kind}] of stands.entries()){
  const normal=P(a[1]-b[1],0,b[0]-a[0]).normalize(),s=[];
  for(let k=0;k<focus*28&&s.length<focus;k++){
   const i=j*701+k,t=q(i,1),off=5.2*(q(i,6)-q(i,76));
   const x=L(a[0],b[0],t)+off*normal.x,z=L(a[1],b[1],t)+off*normal.z;
   const y=floorY(x,z),h=4.2+4.5*q(i,32)**1.65,w=1.35+.21*h;
   const clearance=Math.min(...trail.map(([a,b])=>Math.hypot(a-x,b-z)));
   if(!Number.isFinite(y)||y<-.16||y>.22||clearance<7.35+w||socket.some(p=>Math.hypot(p.x-x,p.z-z)<2.5+w*.46)){
    rejected++;continue;
   }
   const alert=occupied.filter(([,box])=>box.min.x<=x+.12&&box.max.x>=x-.12&&box.min.z<=z+.12&&box.max.z>=z-.12&&box.min.y< h+1);
   let bad=false;
   for(const [dx,dz] of [[0,0],[.27,.12],[-.25,.18],[.11,-.24],[-.16,-.27]]){
    checked++;ray.ray.origin.set(x+dx,9,z+dz);
    if(ray.intersectObjects(alert.map(r=>r[0]),false).some(hit=>hit.point.y>y+.14)){bad=true;break;}
   }
   if(bad){rejected++;continue;}
   const root=P(x,y-.014,z),turn=.65*(q(i,37)-.5),bend=root.clone().add(P(turn*.31,h*.43,.24*q(i,67))),fork=root.clone().add(P(turn,h*.76,.37*q(i,71))),tip=root.clone().add(P(turn*1.74,h*.97,-.27));
   const trunk=.106+.019*h;
   boughs.push([root,bend,trunk,i],[bend,fork,trunk*.73,i+1],[fork,tip,trunk*.42,i+2]);
   for(let n=0;n<8;n++){
    const a=n*2.399963+TAU*q(i,41),z=L(.34,1.01,q(i,n+73)),lon=w*(n===0?.11:z*.94),ht=h*(n===0?1.06:.61+.25*q(i,n+33));
    const branch=tip.clone().lerp(fork,.8).add(P(lon*Math.cos(a),ht-h*.802,lon*Math.sin(a)));
    const start=n%3===1?bend.clone().lerp(fork,.51):fork;
    boughs.push([start,branch,trunk*(n===0?.42:.21+.17*q(i,n+19)),i+n]);
    const lw=w*(n===0?.81:.62+.24*q(i,n+67));
    crowns[kind].push([branch,lw*(.86+.26*q(i,n)),lw*(.47+.28*q(i,n+27)),lw,a,i+n]);
   }
   spacing=Math.min(spacing,clearance);s.push([x,y,z,h]);socket.push(root);
  }
  sites.push({stand:j+1,anchoredTrees:s.length});
 }
 if(socket.length<46||sites.some(s=>s.anchoredTrees<6))throw Error('Insufficient seated West grove pattern '+JSON.stringify(sites));
 const tmp=new T.Object3D(),up=P(0,1,0);
 const stem=new T.InstancedMesh(new T.CylinderGeometry(.47,1,1,9),new T.MeshStandardMaterial({color:'#9e937e',roughness:.96}),boughs.length);
 stem.name='Canted old trunk stems and tapered branches';stem.castShadow=true;stem.receiveShadow=true;
 for(const [i,[a,b,r,seed]] of boughs.entries()){
  const axis=b.clone().sub(a);
  tmp.position.copy(a).lerp(b,.5);tmp.quaternion.setFromUnitVectors(up,axis.clone().normalize());tmp.scale.set(r,axis.length(),r);tmp.updateMatrix();
  stem.setMatrixAt(i,tmp.matrix);stem.setColorAt(i,C('#685e4b').lerp(C('#948672'),q(seed,80)));
 }
 stem.computeBoundingSphere();group.add(stem);
 for(const [i,list] of crowns.entries()){
  const mesh=new T.InstancedMesh(crown(i,hue[i],i),new T.MeshStandardMaterial({vertexColors:true,roughness:.86,side:T.DoubleSide}),list.length);
  mesh.name='Layered native grove crown family '+(i+1);mesh.castShadow=true;mesh.receiveShadow=true;
  for(const [j,[p,u,v,w,a,seed]] of list.entries()){
   tmp.position.copy(p);tmp.rotation.set(.18*(q(seed,50)-.5),a,.22*(q(seed,53)-.5));tmp.scale.set(u,v,w);tmp.updateMatrix();mesh.setMatrixAt(j,tmp.matrix);
   mesh.setColorAt(j,C('#ffffff').multiplyScalar(.88+.19*q(seed,3)));
  }
  mesh.computeBoundingSphere();group.add(mesh);
 }
 scene.add(group);
 function toggle(on){if(ground.geometry!==source)throw Error('Native West terrain changed');group.visible=!!on;}
 toggle(true);
 return {toggle,root:group,receipt:{retainedNativeGround:true,groves:sites,rootedTrees:socket.length,rootSeatsChecked:checked,rejectedSites:rejected,
  shortestToSignedWalk:+spacing.toFixed(2),originalWalkRouteProbes:trail.length,simultaneousDraws:group.children.length,addedColliders:0}};
}
