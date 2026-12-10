import * as T from 'three';
import {drafter} from './rebuilt-block.mjs';

const approachBeds=[
 [-89.982,80.949,1.121,1.063,1.25],[-87.943,75.992,1.229,1.128,.83],[-72.994,75.946,1.019,1.132,.84],
 [-63.942,85.983,1.147,1.233,1.32],[-56.979,87.038,1.219,1.468,1.09],[-43.986,86.080,.976,1.184,1.32],
 [-28.982,84.886,1.181,1.352,1.19],[-17.903,82.951,.984,1.102,.90],
];
const R=k=>{const q=Math.sin(k*51.973+1.82)*37516.19;return q-Math.floor(q);};
const C=x=>new T.Color(x),V=(...x)=>new T.Vector3(...x);
export function restoreRangeShrubs({scene,base,floorY},beds=approachBeds){
 const donor=[],discarded=Array(beds.length).fill(0);
 base.traverse(o=>{
  if(o.isMesh&&/range.*land.*low.*profile.*ornamental.*planting/i.test(o.parent?.name??'')&&
    /^(RANGE LAND (olive|shrub|verdigris))$/i.test(o.material.name))donor.push(o);
 });
 if(donor.length!==3)throw Error('Range shrub survey is missing one of the original donor surfaces');
 const ground=[];
 for(const [x,z,rx,rz] of beds){
  // Test around, not inside, the original clump so the stem is not seated
  // at the top of a proxy. The meadow grade should be nearly flat here.
  const y=[[-1,0],[1,0],[0,-1],[0,1]].map(([a,b])=>floorY(x+a*(rx+.06),z+b*(rz+.06)));
  if(y.some(h=>h===null||h<-.10||h>.145)||Math.max(...y)-Math.min(...y)>.052)throw Error('Range shrub support differs from survey: '+[x,z,...y]);
  ground.push(Math.min(...y));
 }
 for(const o of donor){
  const old=o.geometry,p=old.attributes.position,idx=old.index,keep=[];
  for(let j=0;j<(idx?.count??p.count);j+=3){
   const tri=[0,1,2].map(k=>idx?idx.getX(j+k):j+k),pts=tri.map(k=>V().fromBufferAttribute(p,k).applyMatrix4(o.matrixWorld));
   const key=beds.findIndex(([x,z,rx,rz])=>pts.every(a=>Math.abs(a.x-x)<rx+.011&&Math.abs(a.z-z)<rz+.011));
   if(key>=0)discarded[key]++;else keep.push(...tri);
  }
  const q=old.clone();q.setIndex(keep);o.geometry=q;
 }
 if(!discarded.every(n=>n===47))throw Error('Original Range shrub part counts changed: '+discarded);
 const root=new T.Group(),d=drafter(),positions=[],colors=[];
 root.name=beds===approachBeds?'Eight organically branched Range garden shrubs':'Eight restored Range berm-toe shrubs';
 const ps=(a,b,c,col)=>{
  for(const x of [a,b,c]){
   positions.push(x.x,x.y,x.z);colors.push(col.r,col.g,col.b);
  }
 };
 const leaf=(p,a,l,w,raise,col)=>{
  const f=V(Math.cos(a),raise,Math.sin(a)).normalize().multiplyScalar(l),
  cross=V(-Math.sin(a),.12,Math.cos(a)).normalize().multiplyScalar(w);
  const top=p.clone().add(V(0,l*.21,0)),tip=p.clone().add(f),bottom=p.clone().sub(f);
  const left=p.clone().add(cross),right=p.clone().sub(cross);
  ps(bottom,left,top,col);ps(left,tip,top,col.clone().multiplyScalar(1.03));
  ps(tip,right,top,col.clone().multiplyScalar(.92));ps(right,bottom,top,col.clone().multiplyScalar(.89));
 };
 const twig=(a,b,r0,r1,tint)=>{
  const dir=b.clone().sub(a),len=dir.length(),cen=a.clone().addScaledVector(dir,.5);
  const g=new T.CylinderGeometry(r1,r0,len,7,1);
  g.applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0,1,0),dir.normalize()));
  d.add('oak',g.translate(...cen.toArray()),tint,null,.025);
 };
 const species=['#3b492d','#505238','#62714a','#7b7955','#435b40','#596947','#546546','#73764b'].map(C);
 let leaves=0;
 for(const [i,[x,z,rx,rz,h]] of beds.entries()){
  const y=ground[i],tint=species[i],s=i*739+806,bark=C('#5b4b36'),start=V(x,y-.014,z);
  // Retain foliage down to the shoulders of the clump. Staggered
  // basal sprays make a continuous shrub, not a topiary on bare sticks.
  for(let stem=0;stem<11;stem++){
   const k=s*39+stem*179,a=stem*2.399963+R(k)*.56,reach=.56+.20*R(k+23);
   const rise=.35+.23*R(k+10),elbow=V(x+Math.cos(a)*rx*.27,y+h*.27,z+Math.sin(a)*rz*.27),
   tip=V(x+Math.cos(a)*rx*reach,y+h*rise,z+Math.sin(a)*rz*reach);
   twig(start,elbow,.013,.008,bark);twig(elbow,tip,.010,.003,bark);
   for(let j=0;j<42;j++){
    const seed=k*131+j*91,b=j*2.399963+.49*R(seed),dist=.09+.15*R(seed+31),
    f=.38+.61*R(seed+12),dye=.16+.25*R(seed+17);
    const p=elbow.clone().lerp(tip,f).add(V(Math.cos(b)*rx*dist,(R(seed+7)-.27)*h*.28,Math.sin(b)*rz*dist));
    if(Math.abs(p.x-x)>rx-.120||Math.abs(p.z-z)>rz-.120||p.y>y+h-.064)continue;
    const c=tint.clone().lerp(C('#9d995f'),dye).multiplyScalar(.75+.41*R(seed+9));
    leaf(p,b+.41*R(seed+117),.061+.041*R(seed+34),.032+.030*R(seed+36),(R(seed+78)-.42)*1.38,c);leaves++;
   }
  }
  for(let stem=0;stem<10;stem++){
   const k=s+stem*117,a=stem*2.399963+R(k)*.72;
   const radius=(.25+.28*R(k+3)),crest=.62+.26*R(k+53);
   const shaft=V(x+Math.cos(a)*rx*radius*.57,y+h*crest*.60,z+Math.sin(a)*rz*radius*.57),
   tip=V(x+Math.cos(a)*rx*radius,y+h*crest,z+Math.sin(a)*rz*radius);
   twig(start,shaft,.031,.016,bark.clone().multiplyScalar(.88+.24*R(k+2)));twig(shaft,tip,.017,.007,bark);
   for(let c=0;c<3;c++){
    const q=k+c*509,g=a+(c-1)*.95,len=.22+.11*R(q+12);
    const from=shaft.clone().lerp(tip,.48+.27*R(q+73));
    const branch=V(tip.x+Math.cos(g)*rx*len,tip.y+h*(.01+.12*R(q+57)),tip.z+Math.sin(g)*rz*len);
    twig(from,branch,.010,.003,bark);
    for(let j=0;j<26;j++){
     const u=q*91+j*127,f=(j+.5)/26,b=j*2.399963+R(u)*.68;
     const dist=(.074+.165*Math.sqrt(R(u+3)))*(1-f*.33);
     const p=from.clone().lerp(branch,f*.73+.27).add(V(Math.cos(b)*rx*dist,(R(u+51)-.44)*h*.19,Math.sin(b)*rz*dist));
     if(Math.abs(p.x-x)>rx-.09||Math.abs(p.z-z)>rz-.09||p.y>y+h-.05)continue;
     const c=tint.clone().lerp(C('#949260'),.13+.29*R(u+1)).multiplyScalar(.62+.50*R(u+9));
     leaf(p,b+R(u+111)*1.55,.052+.043*R(u+14),.025+.021*R(u+63),(R(u+48)-.5)*1.22,c);leaves++;
    }
   }
  }
 }
 if(leaves<8500)throw Error('Thin Range shrub cover: '+leaves);
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(positions,3));g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
 g.computeVertexNormals();
 const m=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:.91,side:T.DoubleSide}));
 m.castShadow=true;m.receiveShadow=true;
 m.name='Range clustered leaf canopies';root.add(m);const branches=d.attach(root);
 scene.add(root);
 return {sites:beds.map(([x,z,rx,rz,h],i)=>({x,z,height:h,rx,rz,floor:ground[i],originalFaces:discarded[i]})),
  leaves,branches,visualOnly:true,newFootprints:0,nativeFloorChanged:false,nativeCollisionChanged:false};
}
