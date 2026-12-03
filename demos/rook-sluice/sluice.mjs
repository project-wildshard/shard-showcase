import * as T from 'three';
import {batch,box,mat,rod,seed} from '../rook-parade/kit.mjs';

function mesh(g,geo,m,x=0,y=0,z=0){
 const o=new T.Mesh(geo,m);o.position.set(x,y,z);g.add(o);return o;
}
function poly(g,m,coords,depth,z,bevel=.023){
 const shp=new T.Shape(coords.map(([x,y])=>new T.Vector2(x,y)));
 return mesh(g,new T.ExtrudeGeometry(shp,{depth,steps:1,bevelSize:bevel,bevelThickness:bevel,bevelSegments:1,curveSegments:12}),m,0,0,z);
}
const vertexStone=mat('#fff7ec',.97);vertexStone.vertexColors=true;
function tint(g,src,seedId){
 let s=new T.Color(src),m=g.geometry,w=m.attributes.position,a=new Float32Array(w.count*3);
 for(let i=0;i<w.count;i++){
  let n=.91+.075*Math.sin(w.getY(i)*8.13+seedId)+.036*Math.sin(w.getX(i)*33.74+seedId*4);
  a[i*3]=s.r*n;a[i*3+1]=s.g*n;a[i*3+2]=s.b*n;
 }
 m.setAttribute('color',new T.BufferAttribute(a,3));
 // Three batch requires the same attributes for everything of this material.
}
function stoneMesh(o,i){
 tint(o,['#ada790','#827e6b','#b6a58c','#99907f','#d0bc9e','#a49580'][Math.floor(seed(77*i+5)*6)],i);return o;
}
const walnut=mat('#4b3222',.88), ash=mat('#90603a',.68), brass=mat('#9b6f39',.56,.55);
const carbon=mat('#2b2e2c',.93,.16);
const slate=mat('#507474',.76,.23), edge=mat('#344947',.79,.24);
const lamp=new T.MeshStandardMaterial({color:'#e5a868',emissive:'#b9642b',emissiveIntensity:1.8,roughness:.48});
const agedTeal=mat('#405d56',.88), warmBack=new T.MeshStandardMaterial({color:'#633e29',emissive:'#5d3217',emissiveIntensity:.49,roughness:.95});
export function display(g,x){
 // Inset is in original shop-local coordinates. The lit slat wall is 22 cm behind its sash.
 const k=new T.Group();g.add(k); k.position.x=x;k.position.y=1.64;
 box(k,warmBack,0,.03,-.002,1.71,1.62,.018);
 for(let j=-5;j<=5;j++)box(k,j%3?walnut:ash,j*.151,.03,.019,.021,1.51,.022);
 for(const s of [-1,1]){
  box(k,walnut,s*.872,0,.137,.133,1.79,.24);
  box(k,ash,s*.818,0,.119,.042,1.60,.198);
  box(k,walnut,0,s*.817,.136,1.69,.133,.24);
 }
 for(const y of [-.49,.042]){
  box(k,ash,0,y,.106,1.62,.064,.201);
  box(k,walnut,0,y-.051,.103,1.60,.037,.193);
 }
 for(let j=0;j<5;j++){
  const u=(j-2)*.30, h=.16+.095*seed(43+j*11),y=j%2?.082:-.444;
  mesh(k,new T.CylinderGeometry(.048,.071,.032,11),brass,u,y+h,.117);
  mesh(k,new T.CylinderGeometry(.056,.086,h,11),j%2?carbon:agedTeal,u,y+h/2,.117);
  mesh(k,new T.CylinderGeometry(.079,.075,.031,11),brass,u,y+.014,.117);
 }
 box(k,lamp,0,.739,.054,1.41,.026,.028);
 for(const x0 of [-.443,0,.443])box(k,ash,x0,.018,.234,.034,1.54,.038);
 box(k,ash,0,-.16,.234,1.64,.033,.041);
 k.name='Recessed hardware sample cabinet';
 // Insert its meshes into the existing batch traversal at the same world path.
}
function masonry(g,m,x,y,z,w,h,d,i){
 const geo=new T.BoxGeometry(w,h,d);
 const p=geo.attributes.position;
 for(let a=0;a<p.count;a++){
   const dx=p.getX(a),dy=p.getY(a),dz=p.getZ(a),sx=Math.sign(dx),sy=Math.sign(dy),sz=Math.sign(dz);
   p.setXYZ(a,dx*(.99+.014*seed(i*7+sx+2*sy)),dy*(.98+.03*seed(i*13+sz-3*sx)),dz*(.97+.05*seed(i*43+sy+3*sz)));
 }
 geo.computeVertexNormals();
 return stoneMesh(mesh(g,geo,m,x,y,z),i);
}
function arch(g,depth,off,rz=1.23,base=2.16){
 const width=rz+.31;
 for(let j=0;j<15;j++){
  const a=Math.PI*j/15+.010,b=Math.PI*(j+1)/15-.010;
  const rin=rz+Math.sin(j*11)*.012,rout=width+(j===7?.102:.018*Math.cos(j*10));
  const point=(r,t)=>[r*Math.cos(t),base+r*Math.sin(t)];
  stoneMesh(poly(g,vertexStone,[point(rin,a),point(rout,a),point(rout,b),point(rin,b)],depth,off,.019),j+107);
 }
}
function wing(g,s){
 const z=-.7,x=s*2.13;
 for(let r=0;r<8;r++)for(let j=0;j<3;j++){
  masonry(g,vertexStone,x+s*(j-1)*.385,.201+r*.343,z-.014*(r%2),.38,.337,.56,33+r*41+j*9);
 }
 box(g,ash,x,2.74,z-.10,1.45,.134,1.0);box(g,walnut,x,2.96,z-.15,1.29,.35,.86);
 for(let k=0;k<8;k++){
   const deck=box(g,slate,x+(k-3.5)*.176,3.15,z-.15,.185,.068,1.4); deck.rotation.x=.20;
 }
}
export function buildLandmark(scene){
 const root=new T.Group();root.name='Rook Sluice Court gatehouse';
 // Axial view sees the gate's depth; its back remains open. Kept past the tested walking segment.
 root.position.set(20.9,0,-4.95);root.rotation.y=-1.03;
 const g=new T.Group();
 for(const s of [-1,1]){
  wing(g,s);
  for(let row=0;row<8;row++){
   const y=.148+row*.293;
   for(const back of [0,1]){
    masonry(g,vertexStone,s*1.54,y,back?-1.48:0,.65,.283,.70,row*67+s+back*8);
   }
   masonry(g,vertexStone,s*1.57,y,-.76,.55,.284,1.58,row*13+s);
  }
  for(const y of [.14,2.18])masonry(g,vertexStone,s*1.56,y,-.61,.80,.173,2.04,334+s);
 }
 arch(g,.28,.21);arch(g,.28,-1.96);
 // Roof surface separates the tunnel silhouette from the taller watch room.
 for(let j=0;j<16;j++){
   const angle=Math.PI*(j/16),a=angle+.007,b=angle+Math.PI/16-.007;
   const point=(r,t)=>[r*Math.cos(t),2.16+r*Math.sin(t)];
   stoneMesh(poly(g,vertexStone,[point(1.27,a),point(1.43,a),point(1.43,b),point(1.27,b)],1.62,-1.55,.01),31+j);
 }
 for(let i=0;i<5;i++)masonry(g,vertexStone,(i-2)*.73,3.82,-.70,.728,.30,1.85,228+i);
 const towerBase=3.98;
 for(const s of [-1,1]){
  box(g,walnut,s*1.23,towerBase+.96,-.71,.17,1.96,1.99);
  box(g,walnut,0,towerBase+.96,-.71+s*.98,2.47,1.96,.13);
  for(let row=0;row<6;row++){
   const y=towerBase+.158+row*.317;
   for(const plane of [-1,1]){
    // A band of recessed louver slots on all sides, not a flat colored window.
    for(const x of [-.98,.98])masonry(g,vertexStone,x,y,-.71+plane*1.06,.57,.303,.12,row*17+plane*13+Math.round(x*10));
    if(row===0||row>=4)masonry(g,vertexStone,0,y,-.71+plane*1.05,1.39,.306,.11,row*7+plane);
    else for(let j=-6;j<=6;j++){
     const slat=box(g,ash,j*.10,y,-.71+plane*1.043,.069,.315,.076); slat.rotation.y=.3*plane;
    }
   }
   masonry(g,vertexStone,s*1.28,y,-.71,.13,.303,2.11,71+row*s);
  }
 }
 for(const h of [3.948,5.92])masonry(g,vertexStone,0,h,-.71,2.91,.16,2.31,19+h*3);
 // Octagonal zinc roof, with raised standing seams and two weathered brass trims.
 const roofY=6.01,centerZ=-.71;
 const prof=[[1.95,0],[1.91,.10],[1.74,.30],[1.47,.65],[1.18,1.05],[.92,1.34],[.71,1.59],[.46,1.75],[.21,1.86],[.024,1.93]];
 const roof=mesh(g,new T.LatheGeometry(prof.map(([r,y])=>new T.Vector2(r,y)),8),slate,0,roofY,centerZ);
 for(let k=0;k<8;k++){
   const a=k*Math.PI/4;
   for(let j=1;j<prof.length;j++){
    const [r1,y1]=prof[j-1],[r2,y2]=prof[j];
    rod(g,j<=2?brass:edge,[r1*Math.sin(a),roofY+y1,centerZ+r1*Math.cos(a)],[r2*Math.sin(a),roofY+y2,centerZ+r2*Math.cos(a)],.023,.020,6);
   }
 }
 mesh(g,new T.SphereGeometry(.17,16,10),brass,0,8.01,centerZ);
 rod(g,brass,[0,8.02,centerZ],[0,8.63,centerZ],.046,.019,8);
 box(g,walnut,0,3.681,.255,1.37,.22,.09);
 for(const x of [-1.22,1.22]){
  box(g,carbon,x,2.65,.56,.097,.25,.10);
  mesh(g,new T.CylinderGeometry(.096,.086,.21,8),lamp,x,2.43,.58);
  mesh(g,new T.CylinderGeometry(.134,.074,.065,8),carbon,x,2.568,.58);
 }
 for(const s of [-1,1]){
  for(let j=0;j<3;j++)masonry(g,vertexStone,s*(1.38+.43*j),.164,.95+.39*j,.49,.31,.71,j+422);
 }
 const baked=batch(g);for(const o of baked.children){o.castShadow=false;o.receiveShadow=false}
 root.add(baked);scene.add(root);
 return root;
}

export function instanceBarrelPair(scene,first,second){
 // Exact clones of the same two barrel meshes, bounded together because the
 // placements are less than a meter apart, while retaining old hit-test nodes.
 const slots=[];
 for(const clone of [first,second]){
  clone.updateMatrixWorld(true);const a=[];
  clone.traverse(o=>{if(o.isMesh)a.push(o)});
  slots.push(a);
 }
 if(slots[0].length!==slots[1].length)throw Error('Barrel primitive count mismatch');
 slots[0].forEach((o,i)=>{
  const p=slots[1][i];
  if(o.geometry!==p.geometry||o.material!==p.material)throw Error('Barrel donor mismatch');
  const m=new T.InstancedMesh(o.geometry,o.material,2);
  for(const [j,n] of [o,p].entries())m.setMatrixAt(j,n.matrixWorld);
  m.computeBoundingBox();m.computeBoundingSphere();m.castShadow=o.castShadow;m.receiveShadow=o.receiveShadow;scene.add(m);
 });
 first.visible=second.visible=false;
}

export function reducePaving(scene,floor,materials){
 const layer=new T.Group(),schema=materials[0].clone();schema.color.set('#ffffff');schema.vertexColors=true;
 for(const old of floor.children.filter(o=>materials.includes(o.material))){
  const g=old.geometry.clone(),n=g.attributes.position.count,col=new Float32Array(n*3);
  const {r,g:green,b}=old.material.color;
  for(let i=0;i<n;i++){col[3*i]=r;col[3*i+1]=green;col[3*i+2]=b;}
  g.setAttribute('color',new T.BufferAttribute(col,3));
  const q=new T.Mesh(g,schema);q.position.copy(old.position);q.quaternion.copy(old.quaternion);q.scale.copy(old.scale);
  layer.add(q);old.visible=false;
 }
 // The original objects stay in the original floor group and still answer raycasts.
 const packed=batch(layer);
 if(packed.children.length!==1)throw Error('Paver batching did not retain one shared material.');
 scene.add(packed);
}
